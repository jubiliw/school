import {partBytes,partCount,validFilm} from '../video/film-parts.mjs';
import {adminApi} from './admin.mjs';
const encoder = new TextEncoder();
const MAX_BODY = 640 * 1024;
const SESSION_SECONDS = 7 * 24 * 3600;
const COOKIE = '__Host-maamel';
const today = () => new Date().toISOString();
const id = () => crypto.randomUUID();
const hex = bytes => Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, '0')).join('');
const randomHex = length => hex(crypto.getRandomValues(new Uint8Array(length)));
const digest = async value => hex(await crypto.subtle.digest('SHA-256', encoder.encode(value)));
const sessionCookie = (token, age) => `${COOKIE}=${token}; Max-Age=${age}; Path=/; HttpOnly; Secure; SameSite=Lax`;
const safeHeaders = {
 'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff',
 'Referrer-Policy':'no-referrer', 'Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'"
};
const json = (body, status=200, headers={}) => Response.json(body, {status,headers:{...safeHeaders,...headers}});
class ApiError extends Error {
 constructor(status,message){ super(message); this.status=status; }
}
function fail(status,message){throw new ApiError(status,message);}
function field(value,min,max,message) {
 if(typeof value!=='string' || value.trim().length<min || value.trim().length>max) fail(400,message);
 return value.trim();
}
function iso(value) {
 if(value==null || value==='') return null;
 if(typeof value!=='string' || !/T/.test(value) || !Number.isFinite(Date.parse(value))) fail(400,'موعد التسليم غير صالح.');
 return new Date(value).toISOString();
}
async function readBody(request){
 if(!/^application\/json(?:\s*;|$)/i.test(request.headers.get('Content-Type')||'')) fail(415,'أرسل البيانات بصيغة JSON.');
 if(Number(request.headers.get('Content-Length'))>MAX_BODY) fail(413,'تجاوز حجم العمل الحد المسموح.');
 const reader=request.body?.getReader();
 if(!reader) return {};
 const decoder=new TextDecoder();
 let size=0, body='';
 for(;;){
  const {done,value}=await reader.read();
  if(done)break;
  size+=value.byteLength;
  if(size>MAX_BODY){await reader.cancel(); fail(413,'تجاوز حجم العمل الحد المسموح.');}
  body+=decoder.decode(value,{stream:true});
 }
 try{
  const result=JSON.parse(body+decoder.decode());
  if(!result || typeof result!=='object' || Array.isArray(result))throw new Error();
  return result;
 }catch{fail(400,'تعذر قراءة البيانات.');}
}
async function passwordHash(password,salt){
 const key=await crypto.subtle.importKey('raw',encoder.encode(password),'PBKDF2',false,['deriveBits']);
 return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:encoder.encode(salt),iterations:100000,hash:'SHA-512'},key,256));
}
function equal(a,b){
 if(a.length!==b.length)return false;
 let diff=0; for(let i=0;i<a.length;i++)diff|=a.charCodeAt(i)^b.charCodeAt(i);
 return diff===0;
}
function dbAccess(db){
 const query=(sql,...args)=>db.prepare(sql).bind(...args);
 return {query,one:(sql,...args)=>query(sql,...args).first(),list:async(sql,...args)=>(await query(sql,...args).all()).results};
}
async function rateLimit(db,key,max,period){
 const now=Date.now();
 const bucket=await digest(key+':'+Math.floor(now/period));
 const result=await db.prepare('INSERT INTO auth_limits VALUES(?,1,?) ON CONFLICT(bucket) DO UPDATE SET count=count+1 WHERE count<? RETURNING count')
 .bind(bucket,now+period,max).first();
 if(!result)fail(429,'محاولات كثيرة. حاول لاحقًا.');
}
function cleanUser(u){return {id:u.id,name:u.name,username:u.username,role:u.role};}
function role(u,name){if(u.role!==name)fail(403,'لا تملك صلاحية تنفيذ هذا الإجراء.');}
function csvCell(value){
 let text=String(value??'');
 if(/^[\s]*[=+@\-\t\r]/.test(text))text="'"+text;
 return '"'+text.replace(/"/g,'""')+'"';
}
function workView(row,defaultState){
 if(!row)return {state:defaultState,version:0,status:'draft',score:null,feedback:null};
 return {state:JSON.parse(row.state),version:row.version,status:row.status,score:row.score,
 feedback:row.feedback==null?null:(JSON.parse(row.feedback)?.automatic??JSON.parse(row.feedback)),teacherPoints:row.feedback==null?null:JSON.parse(row.feedback)?.teacherPoints??null,updatedAt:row.updatedAt};
}
function parseAssignment(row){
 const saved=JSON.parse(row.task);
 if(saved?.format==='course-v1')return {...row,task:saved.task,grade:saved.grade,term:saved.term,page:saved.page,startsAt:saved.startsAt??null,manualMax:saved.manualMax??100};
 return {...row,task:saved};
}
const unrecognized=()=>fail(404,'لم يُعثر على المورد المطلوب.');

export function createApi({grade,initial,validateLab,isAssigned}){
 async function handle(request,env){
 const url=new URL(request.url);
 const path=url.pathname.replace(/\/$/,'');
 const method=request.method.toUpperCase();
 if(!path.startsWith('/api/'))return unrecognized();
 if(!['HEAD','GET'].includes(method)){
  const origin=request.headers.get('Origin');
  if((origin && origin!==url.origin) || request.headers.get('Sec-Fetch-Site')==='cross-site')fail(403,'مصدر الطلب غير معتمد.');
 }
 const db=env.DB || env.STORAGE;
 if(!db)fail(503,'قاعدة البيانات غير متاحة.');
 const {one,list,query}=dbAccess(db);
 const audit=(actor,action,target)=>query('INSERT INTO audit(actor,action,target,createdAt) VALUES(?,?,?,?)',actor,action,target,today());
 const token=(request.headers.get('Cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(COOKIE+'='))?.slice(COOKIE.length+1);
 const tokenHash=token && /^[0-9a-f]{64}$/.test(token)?await digest(token):null;
 const user=tokenHash?await one('SELECT u.id,u.name,u.username,u.role FROM sessions s JOIN users u ON u.id=s.userId WHERE s.token=? AND s.expires>? AND u.suspended=0',tokenHash,Date.now()):null;
 const paidOwner="SELECT p.ownerId FROM subscriptions p JOIN users owner ON owner.id=p.ownerId WHERE p.plan='teacher' AND p.status='active' AND owner.suspended=0 AND (p.validUntil IS NULL OR julianday(p.validUntil)>julianday('now'))";
 const device=user?.role==='student'?await one('SELECT d.classId,EXISTS(SELECT 1 FROM members m WHERE m.classId=d.classId AND m.studentId=d.studentId) AS approved,EXISTS(SELECT 1 FROM join_requests j WHERE j.classId=d.classId AND j.studentId=d.studentId) AS pending FROM class_devices d WHERE studentId=?',user.id):null;
 if(device)user.device=device;
 const input=()=>readBody(request);
 if(method==='POST' && path==='/api/enter-class'){
  if(user)fail(409,'سجّل الخروج أولًا لتغيير الفصل.');
  await rateLimit(db,'class-entry:'+(request.headers.get('CF-Connecting-IP')||'development'),180,900000);
  const code=field((await input()).code,1,64,'أدخل رمز الفصل.').toUpperCase();
  const classroom=await one('SELECT id FROM classes WHERE code=? AND teacherId IN ('+paidOwner+')',code);
  if(!classroom)fail(404,'تحقق من رمز الفصل وتفعيل اشتراك المعلم.');
  const student=id(),session=randomHex(32),age=30*86400;
  await db.batch([query("INSERT INTO users(id,username,name,role,passwordHash,salt,createdAt) VALUES(?,?,?,'student',?,?,?)",student,'device-'+student,'طالب','!',randomHex(16),today()),
   query('INSERT INTO class_devices VALUES(?,?)',student,classroom.id),query('INSERT INTO sessions VALUES(?,?,?)',await digest(session),student,Date.now()+age*1000)]);
  return json({user:{id:student,name:'طالب',role:'student',device:{classId:classroom.id,approved:0,pending:0}}},201,{'Set-Cookie':sessionCookie(session,age)});
 }
 if(method==='GET' && path==='/api/me')return json({user});

 if(method==='POST' && (path==='/api/register' || path==='/api/login')){
  const body=await input();
  const username=field(body.username,3,60,'استخدم اسم دخول من ٣ إلى ٦٠ حرفًا.').normalize('NFKC').toLowerCase();
  if(!/^[\p{L}\p{N}_.-]{3,60}$/u.test(username))fail(400,'اسم الدخول يقبل الحروف والأرقام والشرطة والنقطة.');
  const password=body.password;
  if(typeof password!=='string'||password.length<1||password.length>256)fail(400,'كلمة المرور غير صالحة.');
  const ip=request.headers.get('CF-Connecting-IP')||'development';
  await rateLimit(db,path+':'+ip,path.endsWith('register')?20:100,3600000);
  const registering=path.endsWith('register');
  const session=randomHex(32);
  const sessionHash=await digest(session);
  const statements=[];
  let account;
  if(registering){
   if(password.length<10)fail(400,'استخدم كلمة مرور من عشرة أحرف أو أكثر.');
   if(body.role!=='teacher')fail(400,'صفة الحساب غير صالحة.');
   const salt=randomHex(16);
   account={id:id(),name:field(body.name,1,80,'أدخل اسم العرض.'),username,role:body.role};
   statements.push(query('INSERT INTO users(id,username,name,role,passwordHash,salt,createdAt) VALUES(?,?,?,?,?,?,?)',
    account.id,username,account.name,account.role,await passwordHash(password,salt),salt,today()));
   if(account.role==='teacher')statements.push(query('INSERT INTO subscriptions(id,ownerId,plan,status,validUntil,classLimit) VALUES(?,?,\'teacher\',\'expired\',?,?)',id(),account.id,null,6));
  }else{
   await rateLimit(db,'login:'+ip+':'+username,15,900000);
   account=await one('SELECT * FROM users WHERE username=?',username);
   const calculated=await passwordHash(password,account?.salt||'a1d903c987431ff62b37365205f06e68');
   if(!equal(calculated,account?.passwordHash||'0'.repeat(64)) || !account || account.suspended)fail(401,'اسم الدخول أو كلمة المرور غير صحيحة.');
  }
  statements.push(query('INSERT INTO sessions VALUES(?,?,?)',sessionHash,account.id,Date.now()+SESSION_SECONDS*1000),audit(account.id,registering?'register':'login',account.id));
  if(tokenHash)statements.push(query('DELETE FROM sessions WHERE token=?',tokenHash));
  try{await db.batch(statements);}catch(error){
   if(registering && String(error).includes('UNIQUE constraint failed: users.username'))fail(409,'اسم الدخول مستخدم.');
   throw error;
  }
  return json({user:cleanUser(account)},registering?201:200,{'Set-Cookie':sessionCookie(session,SESSION_SECONDS)});
 }
 if(!user)fail(401,'سجّل الدخول أولًا.');
 if(method==='POST' && path==='/api/logout'){
  await db.batch([query('DELETE FROM sessions WHERE token=?',tokenHash),audit(user.id,'logout',user.id)]);
  return json({ok:true},200,{'Set-Cookie':sessionCookie('',0)});
 }
 if(user.role==='teacher' && path!=='/api/account' && !await one('SELECT 1 WHERE ? IN ('+paidOwner+')',user.id))fail(402,'حساب المعلم بانتظار تفعيل الاشتراك.');
 if(path==='/api/device-name' && method==='POST'){
  if(!device||device.pending||device.approved)fail(409,'سبق طلب اعتماد الاسم.');
  const name=field((await input()).name,2,80,'أدخل اسمك لدى المعلم.');
  await db.batch([query('INSERT INTO join_requests(classId,studentId) VALUES(?,?)',device.classId,user.id),query('UPDATE users SET name=? WHERE id=?',name,user.id)]);
  return json({ok:true});
 }
 if(method==='GET' && path==='/api/classes'){
  const classes=user.role==='teacher'?await list('SELECT id,name,code,createdAt FROM classes WHERE teacherId=? ORDER BY createdAt DESC',user.id):
   await list('SELECT c.id,c.name,c.createdAt FROM classes c JOIN members m ON c.id=m.classId WHERE m.studentId=? ORDER BY c.createdAt DESC',user.id);
  return json({classes});
 }
 const programIds=['erp','imagecreator','inventor','diagram','gantt','campaign','inkscape','ml','microbit','network','scribus','pencil2d','gimp','notebook','freeplane','logic','gdrive','localwp','access','forms','canva','vex','mail','kodu','siteslab','cad','clipchamp','blog','cloud','teams','audacity','windows','word','slides','sheets','scratch','robot','media','ai','web','av','python','html','video'];
 if(method==='GET' && path==='/api/programs'){
  if(user.role!=='student')return json({programs:programIds});
  const rows=await list('SELECT s.programs FROM classes c LEFT JOIN class_settings s ON s.classId=c.id WHERE c.teacherId IN ('+paidOwner+') AND c.id IN (SELECT classId FROM members WHERE studentId=? UNION SELECT classId FROM class_devices WHERE studentId=?)',user.id,user.id);
  return json({programs:[...new Set(rows.flatMap(row=>row.programs===null?programIds:JSON.parse(row.programs)))]});
 }
 const classRoute=path.match(/^\/api\/classes\/([a-f0-9-]{36})(?:\/(approve))?$/);
 if(classRoute){
  role(user,'teacher');
  const classId=classRoute[1],c=await one('SELECT id,name,code FROM classes WHERE id=? AND teacherId=?',classId,user.id);
  if(!c)return unrecognized();
  if(method==='GET'&&!classRoute[2]){
   const settings=await one('SELECT programs FROM class_settings WHERE classId=?',classId);
   const pending=await list('SELECT u.id,u.name,u.username FROM users u JOIN join_requests j ON j.studentId=u.id WHERE j.classId=? ORDER BY u.name',classId);
   return json({...c,programs:JSON.parse(settings?.programs??'null'),pending});
  }
  if(method==='POST'&&classRoute[2]==='approve'){
   const {students}=await input();
   if(!Array.isArray(students)||!students.length||students.length>500||students.some(id=>typeof id!=='string'))fail(400,'اختر الطلاب المراد اعتمادهم.');
   const selection=JSON.stringify(students);
   await db.batch([query('INSERT OR IGNORE INTO members SELECT classId,studentId FROM join_requests WHERE classId=? AND studentId IN (SELECT value FROM json_each(?))',classId,selection),query('DELETE FROM join_requests WHERE classId=? AND studentId IN (SELECT value FROM json_each(?))',classId,selection),audit(user.id,'class.approve',classId)]);
   return json({ok:true});
  }
  if(method==='PUT'&&!classRoute[2]){
   const b=await input(),name=field(b.name,1,100,'أدخل اسم الفصل.');
   if(b.programs!==null&&(!Array.isArray(b.programs)||b.programs.some(id=>!programIds.includes(id))))fail(400,'اختيار البرامج غير صالح.');
   await db.batch([query('UPDATE classes SET name=? WHERE id=? AND teacherId=?',name,classId,user.id),query('INSERT INTO class_settings VALUES(?,?) ON CONFLICT(classId) DO UPDATE SET programs=excluded.programs',classId,b.programs===null?null:JSON.stringify([...new Set(b.programs)])),audit(user.id,'class.edit',classId)]);
   return json({ok:true});
  }
 }
 if(method==='POST' && path==='/api/classes'){
  role(user,'teacher');
  const body=await input(),name=field(body.name,1,100,'أدخل اسم الفصل.'),classId=id(),code=randomHex(5).toUpperCase();
  const inserted=await query(`INSERT INTO classes SELECT ?,?,?,?,? FROM subscriptions p WHERE ownerId=? AND ownerId IN (${paidOwner}) AND (SELECT count(*) FROM classes WHERE teacherId=p.ownerId)<p.classLimit`,classId,user.id,name,code,today(),user.id).run();
  if(!inserted.meta.changes)fail(403,'بلغت حد الفصول المتاح أو انتهت صلاحية الباقة.');
  return json({id:classId,name,code},201);
 }
 if(method==='POST' && path==='/api/join'){
  role(user,'student'); if(device)fail(403,'هذا الجهاز مرتبط بفصله.'); const body=await input();
  await rateLimit(db,'join:'+user.id,40,3600000);
  const code=field(body.code,1,64,'أدخل رمز الفصل.').toUpperCase();
  const found=await one('SELECT id,name FROM classes WHERE code=?',code);
  if(!found)fail(404,'تعذر العثور على الفصل.');
  await db.batch([query('INSERT OR IGNORE INTO join_requests SELECT ?,? WHERE NOT EXISTS(SELECT 1 FROM members WHERE classId=? AND studentId=?)',found.id,user.id,found.id,user.id),audit(user.id,'class.join',found.id)]);
  return json(found);
 }
 const teacher=user.role==='teacher';
 const scope=teacher?'c.teacherId=?':`c.teacherId IN (${paidOwner}) AND EXISTS(SELECT 1 FROM members m WHERE m.studentId=? AND m.classId=c.id) AND NOT EXISTS(SELECT 1 FROM class_settings s WHERE s.classId=c.id AND s.programs IS NOT NULL AND NOT EXISTS(SELECT 1 FROM json_each(s.programs) WHERE value=a.lab))`;
 const select=`SELECT a.*,c.name AS className FROM assignments a JOIN classes c ON c.id=a.classId WHERE ${scope}`;
 if(method==='GET' && path==='/api/assignments'){
  const rows=teacher?await list(select+' ORDER BY a.createdAt DESC',user.id):
   await list(`SELECT a.*,w.extendedUntil,c.name AS className,w.score,json_extract(w.feedback,'$.teacherPoints') AS teacherPoints,coalesce(w.status,'draft') AS status FROM assignments a JOIN classes c ON c.id=a.classId LEFT JOIN work w ON w.assignmentId=a.id AND w.studentId=? WHERE ${scope} ORDER BY a.createdAt DESC`,user.id,user.id);
  return json({assignments:rows.map(row=>parseAssignment({...row,dueAt:row.extendedUntil??row.dueAt}))});
 }
 if(method==='POST' && path==='/api/assignments'){
  role(user,'teacher');
  const b=await input();
  const c=await one('SELECT id FROM classes WHERE id=? AND teacherId=?',String(b.classId||''),user.id);
  if(!c)return unrecognized();
  const title=field(b.title,1,150,'أدخل عنوان الواجب.'),lab=field(b.lab,1,80,'اختر المختبر.');
  const task=b.task??null;
  if(JSON.stringify(task).length>4000)fail(400,'وصف النشاط طويل.');
  try{if((validateLab && !validateLab(lab,task)) || !initial(lab,task))throw Error();}catch{fail(400,'المختبر أو النشاط غير متاح.');}
  const scoped=b.grade!==undefined||b.term!==undefined;
  if(scoped&&!isAssigned?.(lab,task,b.grade,b.term,b.page))fail(400,'التدريب غير موجود في الصف والفصل المختارين.');
  const startsAt=iso(b.startsAt),due=iso(b.dueAt),manualMax=b.manualMax??100;
  if(startsAt&&(!due||startsAt>=due))fail(400,'يجب أن تكون النهاية بعد البداية.');
  if(!Number.isInteger(manualMax)||manualMax<0||manualMax>100)fail(400,'حصة المعلم من الدرجة غير صالحة.');
  const persisted=scoped?{format:'course-v1',task,grade:b.grade,term:b.term,page:b.page,startsAt,manualMax}:task;
  const assignment={id:id(),title,classId:c.id,lab,task,...(scoped?{grade:b.grade,term:b.term,page:b.page}:{}),dueAt:iso(b.dueAt),createdAt:today()};
  await db.batch([query('INSERT INTO assignments VALUES(?,?,?,?,?,?,?)',assignment.id,c.id,title,lab,JSON.stringify(persisted),assignment.dueAt,assignment.createdAt),query("UPDATE class_settings SET programs=json_insert(programs,'$[#]',?) WHERE classId=? AND programs IS NOT NULL AND NOT EXISTS(SELECT 1 FROM json_each(programs) WHERE value=?)",lab,c.id,lab),audit(user.id,'assignment.create',assignment.id)]);
  return json({assignment,id:assignment.id},201);
 }
 const match=path.match(/^\/api\/assignments\/([\da-f-]{36})(?:\/(work|submit|results|export|reopen|attempts|film|grade|discussion|pages|broadcast))?$/);
 if(match){
  const [,assignmentId,action]=match;
  const record=await one(select+' AND a.id=?',user.id,assignmentId);
  if(!record)return unrecognized();
  const assignment=parseAssignment(record);
  if(!teacher){
   const extension=await one('SELECT extendedUntil FROM work WHERE assignmentId=? AND studentId=?',assignmentId,user.id);
   assignment.dueAt=extension?.extendedUntil??assignment.dueAt;
  }
  if(!teacher && assignment.startsAt>today())fail(403,'لم يبدأ وقت الواجب.');
  if(action==='film'){
   if(assignment.lab!=='video')return unrecognized();
   if(method==='GET'){
    role(user,'teacher');
    const student=url.searchParams.get('studentId'),version=Number(url.searchParams.get('version')),part=Number(url.searchParams.get('part'));
    const row=await one("SELECT p.data FROM attempts a JOIN film_parts p ON p.assignmentId=a.assignmentId AND p.studentId=a.studentId AND p.filmId=json_extract(a.state,'$.lastExport.file.id') WHERE a.assignmentId=? AND a.studentId=? AND a.version=? AND p.part=?",assignmentId,student,version,part);
    if(!row)return unrecognized();
    return json(row);
   }
   if(method==='PUT'){
    role(user,'student');
    if(assignment.dueAt&&assignment.dueAt<today())fail(403,'انتهى وقت التسليم.');
    const current=await one('SELECT status FROM work WHERE assignmentId=? AND studentId=?',assignmentId,user.id);
    if(current?.status==='submitted'&&!(assignment.startsAt&&assignment.dueAt>=today()))fail(409,'سُلّم الواجب.');
    const {file,part,data}=await input();
    if(!validFilm(file)||!Number.isSafeInteger(part)||part<0||part>=partCount(file)||typeof data!=='string')fail(400,'جزء فيلم غير صالح.');
    const bytes=Math.min(partBytes,file.size-part*partBytes);
    const padding=(3-bytes%3)%3;
    if(data.length!==4*Math.ceil(bytes/3)||!(/^[A-Za-z0-9+/]+={0,2}$/.test(data))||!data.endsWith('='.repeat(padding))||data[data.length-padding-1]==='=')fail(400,'حجم جزء الفيلم غير صالح.');
    const keys=[assignmentId,user.id,file.id,part];
    const cutoff=new Date(Date.now()-86400000).toISOString();
    if(!part)await query("DELETE FROM film_parts AS p WHERE assignmentId=? AND studentId=? AND createdAt<? AND NOT EXISTS (SELECT 1 FROM attempts a WHERE a.assignmentId=p.assignmentId AND a.studentId=p.studentId AND json_extract(a.state,'$.lastExport.file.id')=p.filmId) AND NOT EXISTS (SELECT 1 FROM work w WHERE w.assignmentId=p.assignmentId AND w.studentId=p.studentId AND json_extract(w.state,'$.lastExport.file.id')=p.filmId)",assignmentId,user.id,cutoff).run();
    await query('INSERT OR IGNORE INTO film_parts SELECT ?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM film_parts WHERE assignmentId=? AND studentId=?)<256',...keys,data,today(),assignmentId,user.id).run();
    const existing=await one('SELECT data=? AS matches FROM film_parts WHERE assignmentId=? AND studentId=? AND filmId=? AND part=?',data,...keys);
    if(!existing)fail(413,'بلغت الأفلام مساحة التخزين لهذا الواجب.');
    if(!existing.matches)fail(409,'تعارض جزء الفيلم مع نسخة محفوظة.');
    return json({ok:true});
   }
  }
  if(action==='broadcast'){
   if(assignment.lab!=='teams'||assignment.task!=='class-broadcast')return unrecognized();
   if(method==='GET'){
    const streams=await list("SELECT title, body, version, pageId=? AS mine FROM assignment_pages WHERE assignmentId=? ORDER BY pageId",user.id,assignmentId);
    return json({streams});
   }
   if(method==='PUT'){
    role(user,'student');
    if(assignment.dueAt&&assignment.dueAt<today())fail(403,'انتهى وقت العرض.');
    const b=await input(),title=field(b.title,1,160,'أدخل عنوانًا للشريحة.');
    if(typeof b.body!=='string'||b.body.length>1800||!Number.isSafeInteger(b.version)||b.version<0)fail(400,'شريحة غير صالحة.');
    const write=b.version===0?
     query("INSERT OR IGNORE INTO assignment_pages VALUES(?,?,1,'broadcast',?,?)",assignmentId,user.id,title,b.body):
     query("UPDATE assignment_pages SET title=?,body=?,version=version+1 WHERE assignmentId=? AND pageId=? AND version=?",title,b.body,assignmentId,user.id,b.version);
    if(!(await write.run()).meta.changes)fail(409,'تغيرت نسخة العرض، حدّث القائمة قبل البث.');
    return json({version:b.version+1});
   }
  }
  if(action==='pages'){
   const document=assignment.lab==='gdrive'&&assignment.task==='national-day-planning';
   if(!document&&!(assignment.lab==='notebook'&&['school-project','holiday-book'].includes(assignment.task)))return unrecognized();
   if(method==='GET')return json({pages:await list('SELECT pageId,version,section,title,body FROM assignment_pages WHERE assignmentId=? ORDER BY section,title,pageId',assignmentId)});
   if(method==='PUT'){
    role(user,'student');
    if(assignment.dueAt&&assignment.dueAt<today())fail(403,'انتهت فترة التحرير.');
    const b=await input();
    if(!Number.isSafeInteger(b.version)||b.version<0||typeof b.pageId!=='string'||!(document?b.pageId==='national-day':/^[0-9a-f-]{36}$/i.test(b.pageId)))fail(400,'صفحة غير صالحة.');
    const title=field(b.title,1,100,'أدخل عنوان الصفحة.'),section=field(b.section,1,100,'أدخل اسم القسم.');
    if(typeof b.body!=='string'||b.body.length>6000)fail(400,'تجاوز النص مساحة الصفحة.');
    const result=b.version===0?
     await query('INSERT OR IGNORE INTO assignment_pages SELECT ?,?,1,?,?,? WHERE (SELECT count(*) FROM assignment_pages WHERE assignmentId=?)<80',assignmentId,b.pageId,section,title,b.body,assignmentId).run():
     await query('UPDATE assignment_pages SET version=version+1,section=?,title=?,body=? WHERE assignmentId=? AND pageId=? AND version=?',section,title,b.body,assignmentId,b.pageId,b.version).run();
    if(!result.meta.changes)fail(409,'تعذر اعتماد الصفحة. حدّث الصفحات لمراجعة آخر نسخة أو اختر صفحة موجودة.');
    return json({version:b.version+1});
   }
  }
  if(action==='discussion'){
   const supported=(assignment.lab==='gdrive'&&assignment.task==='national-day-planning')||
    (assignment.lab==='teams'&&['online-meeting','national-day-meeting'].includes(assignment.task));
   if(!supported)return unrecognized();
   if(method==='GET'){
    const rows=await list('SELECT messageId,body,authorId=? AS mine,createdAt FROM assignment_messages WHERE assignmentId=? ORDER BY createdAt DESC,rowid DESC LIMIT 100',user.id,assignmentId);
    return json({messages:rows.reverse()});
   }
   if(method==='POST'){
    role(user,'student');
    if(assignment.dueAt&&assignment.dueAt<today())fail(403,'انتهى وقت النقاش.');
    const b=await input(),body=field(b.body,1,1200,'اكتب مساهمة حتى ١٢٠٠ حرف.');
    if(typeof b.messageId!=='string'||!(/^[0-9a-f-]{36}$/i).test(b.messageId))fail(400,'معرف الرسالة غير صالح.');
    const prior=await one('SELECT body FROM assignment_messages WHERE assignmentId=? AND authorId=? AND messageId=?',assignmentId,user.id,b.messageId);
    if(prior&&prior.body!==body)fail(409,'تعارضت نسختا الرسالة.');
    if(!prior){
     await rateLimit(db,'discussion:'+assignmentId+':'+user.id,60,3600000);
     await query('INSERT OR IGNORE INTO assignment_messages VALUES(?,?,?,?,?)',assignmentId,user.id,b.messageId,body,today()).run();
     const saved=await one('SELECT body FROM assignment_messages WHERE assignmentId=? AND authorId=? AND messageId=?',assignmentId,user.id,b.messageId);
     if(saved?.body!==body)fail(409,'تعارضت نسختا الرسالة.');
    }
    return json({ok:true});
   }
  }
  if(!action && method==='GET'){
   const row=teacher?null:await one('SELECT * FROM work WHERE assignmentId=? AND studentId=?',assignmentId,user.id);
   const attempts=teacher?[]:await list('SELECT score,version,submittedAt,feedback FROM attempts WHERE assignmentId=? AND studentId=? ORDER BY version DESC',assignmentId,user.id);
   return json({assignment,work:workView(row,initial(assignment.lab,assignment.task)),attempts:attempts.map(a=>({...a,feedback:JSON.parse(a.feedback)}))});
  }
  if(action==='work' && method==='PUT' || action==='submit' && method==='POST'){
   role(user,'student');
   const b=await input();
   if(!Number.isSafeInteger(b.version)||b.version<0 || !b.state || typeof b.state!=='object'||Array.isArray(b.state))fail(400,'نسخة العمل غير صالحة.');
   if(assignment.lab==='video'&&b.state.lastExport?.file){
    const file=b.state.lastExport.file;
    if(!validFilm(file))fail(400,'مرجع الفيلم غير صالح.');
    const parts=await list('SELECT part,length(data) AS size FROM film_parts WHERE assignmentId=? AND studentId=? AND filmId=? ORDER BY part',assignmentId,user.id,file.id);
    if(parts.length!==partCount(file)||parts.some((p,i)=>p.part!==i||p.size!==4*Math.ceil(Math.min(partBytes,file.size-i*partBytes)/3)))fail(422,'لم يكتمل رفع الفيلم.');
   }
   const current=await one('SELECT version,status,reopened FROM work WHERE assignmentId=? AND studentId=?',assignmentId,user.id);
   if((current?.version||0)!==b.version)fail(409,'تغيرت النسخة المحفوظة. أعد فتح العمل قبل الحفظ.');
   if(assignment.dueAt && assignment.dueAt<today())fail(403,'انتهى وقت التسليم.');
   const resubmitting=action==='submit' && assignment.startsAt && assignment.dueAt>=today();
   if(current?.status==='submitted'&&!resubmitting)fail(409,'سُلّم الواجب. يمكن للمعلم إعادة فتحه.');
   const submitting=action==='submit';
   let assessment;
   if(submitting){
    try {assessment=await grade(assignment.lab,b.state,assignment.task);}
    catch{fail(422,'تعذر تصحيح العمل. راجع محتواه.');}
    if(!assessment||!Number.isFinite(assessment.score)||assessment.score<0||assessment.score>100)fail(422,'تعذر حساب درجة صحيحة.');
   }
   const status=submitting?'submitted':(current?.status||'draft');
   const score=assessment?.score??null, feedback=submitting?JSON.stringify(assessment.feedback??[]):null;
   const timestamp=today(),state=JSON.stringify(b.state);
   const replacement=b.version===0?
    query('INSERT INTO work(assignmentId,studentId,state,version,status,score,feedback,updatedAt) VALUES(?,?,?,1,?,?,?,?) ON CONFLICT DO NOTHING',assignmentId,user.id,state,status,score,feedback,timestamp):
    query("UPDATE work SET state=?,version=version+1,status=?,score=?,feedback=?,updatedAt=? WHERE assignmentId=? AND studentId=? AND version=? AND (status!='submitted' OR ?)",state,status,score,feedback,timestamp,assignmentId,user.id,b.version,resubmitting?1:0);
   const result=await replacement.run();
   if(!result.meta.changes)fail(409,'سبق تعديل النسخة. أعد فتح العمل.');
   return json({version:b.version+1,status,score,feedback:assessment?.feedback??null,updatedAt:timestamp});
  }
  if(['results','export','attempts'].includes(action) && method==='GET'){
   role(user,'teacher');
   if(action==='attempts'){
    const studentId=url.searchParams.get('studentId')||'';
    const records=await list('SELECT version,score,submittedAt,feedback,state FROM attempts WHERE assignmentId=? AND studentId=? ORDER BY version DESC LIMIT 20',assignmentId,studentId);
    return json({attempts:records.map(r=>({...r,state:JSON.parse(r.state),feedback:JSON.parse(r.feedback)}))});
   }
   const results=await list(`SELECT u.id AS studentId,u.name,COALESCE(w.status,'pending') AS status,w.score,json_extract(w.feedback,'$.teacherPoints') AS teacherPoints,w.version,w.updatedAt,(SELECT h.score FROM attempts h WHERE h.assignmentId=w.assignmentId AND h.studentId=u.id ORDER BY version DESC LIMIT 1) AS autoScore,
    (SELECT count(*) FROM attempts h WHERE h.studentId=u.id AND h.assignmentId=?) AS attempts
    FROM members m JOIN users u ON u.id=m.studentId LEFT JOIN work w ON w.studentId=u.id AND w.assignmentId=?
    WHERE m.classId=? ORDER BY u.name,u.id`,assignmentId,assignmentId,assignment.classId);
   if(action==='results')return json({results});
   const lines=[['الطالب','الحالة','الدرجة','عدد المحاولات'],...results.map(r=>[r.name,r.status==='submitted' && (assignment.manualMax??100)>0 && r.teacherPoints==null?'بانتظار درجة المعلم':r.status,r.status==='submitted' && ((assignment.manualMax??100)===0||r.teacherPoints!=null)?r.score:null,r.attempts])];
   return new Response('\uFEFF'+lines.map(row=>row.map(csvCell).join(',')).join('\r\n'),{headers:{...safeHeaders,'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename="maamel-results.csv"'}});
  }
  if(action==='grade'&&method==='PUT'){
   role(user,'teacher');const {studentId,points,version}=await input();
   const max=assignment.manualMax??100;
   if(typeof studentId!=='string'||!Number.isFinite(points)||points<0||points>max||!Number.isInteger(version))fail(400,'الدرجة أو نسخة التسليم غير صالحة.');
   const attempt=await one('SELECT score,feedback FROM attempts WHERE assignmentId=? AND studentId=? AND version=?',assignmentId,studentId,version);
   if(!attempt)fail(409,'أعد فتح نتائج آخر تسليم.');
   const score=Math.round((attempt.score*(100-max)/100+points)*100)/100;
   const result=await db.batch([query("UPDATE work SET score=?,feedback=? WHERE assignmentId=? AND studentId=? AND version=? AND status='submitted'",score,JSON.stringify({teacherPoints:points,automatic:JSON.parse(attempt.feedback)}),assignmentId,studentId,version),
    query("INSERT INTO audit(actor,action,target,createdAt) SELECT ?,'assignment.grade',?,? WHERE changes()>0",user.id,assignmentId+':'+studentId+':'+score,today())]);
   if(!result[0].meta.changes)fail(409,'تغيّر التسليم. حدّث النتائج.');
   return json({score});
  }
  if(action==='reopen' && method==='POST'){
   role(user,'teacher'); const {studentId,untilAt}=await input();
   const extension=iso(untilAt);
   if((extension||assignment.dueAt) && (extension||assignment.dueAt)<=today())fail(400,'حدد نهاية جديدة بعد الوقت الحالي.');
   const result=await query("UPDATE work SET status='reopened',reopened=1,extendedUntil=?,version=version+1,updatedAt=? WHERE assignmentId=? AND studentId=? AND status='submitted'",extension,today(),assignmentId,String(studentId||'')).run();
   if(!result.meta.changes)fail(409,'لا يوجد تسليم يمكن إعادة فتحه.');
   return json({ok:true});
  }
 }
 if(path==='/api/account' && method==='DELETE'){
  const {password}=await input(),record=await one('SELECT passwordHash,salt FROM users WHERE id=?',user.id);
  if(typeof password!=='string'||password.length>256||!equal(await passwordHash(password,record.salt),record.passwordHash))fail(403,'تأكيد كلمة المرور مطلوب.');
  await db.batch([audit(user.id,'account.delete',user.id),query('DELETE FROM users WHERE id=?',user.id)]);
  return json({ok:true},200,{'Set-Cookie':sessionCookie('',0)});
 }
 if(path.startsWith('/api/admin/'))return adminApi({user,db,method,path,url,input,one,list,query,audit,json,fail,id,field,iso});
 return unrecognized();
 }
 return {async fetch(request,env){
  try{return await handle(request,env);}
  catch(error){
   if(error instanceof ApiError)return json({error:error.message},error.status);
   const reference=id();
   console.error(JSON.stringify({event:'request.failed',reference,category:error?.name||'Error'}));
   return json({error:'تعذر إتمام الطلب.',reference},500);
  }
 },async scheduled(_event,env){
  const db=env.DB||env.STORAGE;
  // Only schools with an operator-selected retention period qualify.
  // Limit each batch to keep the scheduled operation bounded.
  const selected=`SELECT w.rowid FROM work w
   JOIN assignments a ON w.assignmentId=a.id JOIN classes c ON a.classId=c.id
   JOIN school_staff m ON c.teacherId=m.teacherId JOIN schools s ON s.id=m.schoolId
   WHERE w.status='submitted' AND s.retentionDays IS NOT NULL
   AND julianday('now')-julianday(w.updatedAt)>=s.retentionDays LIMIT 1000`;
  await db.batch([db.prepare('DELETE FROM work WHERE rowid IN ('+selected+')'),
   db.prepare("INSERT INTO audit(action,target,createdAt) SELECT 'retention.purge',CAST(changes() AS TEXT),? WHERE changes()>0").bind(today()),
   db.prepare('DELETE FROM sessions WHERE expires<=?').bind(Date.now()),db.prepare('DELETE FROM auth_limits WHERE untilTime<=?').bind(Date.now()),
   db.prepare('DELETE FROM audit WHERE createdAt<?').bind(new Date(Date.now()-90*86400000).toISOString())]);
 }};
}
