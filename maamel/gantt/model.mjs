import {result,taskId} from '../office-common/model.mjs';
export const linkTypes=[['FS','نهاية ثم بداية'],['FF','نهايتان'],['SS','بدايتان'],['SF','بداية ثم نهاية']];
export const priorities=[['lowest','الأدنى'],['low','منخفضة'],['normal','عادية'],['high','مرتفعة'],['highest','الأعلى']];
export const tasks=[
 {id:'review-resource-estimate',page:173,title:'تقدير تكلفة مورد بشري',instructions:'تدرّب على تقدير تكلفة العمل بالريال. أضف عضوًا بدور مسمّى وتكلفة يومية 400 ريال. أسنده إلى مهمة مدتها ثلاثة أيام بنسبة 50٪. راجع تكلفة مساهمته في مخطط الموارد.'},
 {id:'review-schedule-deadline',page:174,title:'متابعة تبعية مهمتين وموعد التسليم',instructions:'خطط لمهمتين مسمّاتين مختلفتين. اجعل الثانية تبدأ بعد نهاية الأولى، وأدخل لها موعدًا نهائيًا يتيح إتمامها. عدّل مدة الأولى ولاحظ أثر ذلك في تاريخ نهاية الثانية.'},
 {id:'schedule-workbook',page:49,title:'تصدير خطة المشروع إلى جدول بيانات',instructions:'سمّ مشروعك وأضف مهمتين بتواريخ صالحة. أسند مهمة إلى عضو فريق ثم صدّر جدول المشروع بصيغة XLSX. افتح المصنف وراجع تاريخي البداية والنهاية وتوزيع الموارد.'},
 {id:'resource-task-list',page:44,title:'استعراض مهام عضو الفريق',instructions:'أضف وليد إلى فريق مشروع المسرحية، وأسند إليه مهمتين مختلفتين. افتح اسمه في مخطط الموارد واقرأ قائمة المهام ونسبة مشاركته في كل مهمة.'},
 {id:'project-calendar',page:26,title:'تقويم خطة المسرحية',instructions:'سمّ المشروع والمؤسسة وحدد تاريخ البدء. اختر الجمعة والسبت عطلة أسبوعية ثم أضف مهمة وراجع تاريخها واحفظ الخطة.'},
 {id:'restore-task',page:31,title:'استعادة مهمة محذوفة وعلاقتها',instructions:'في خطة التدريب احذف مهمة التجهيز، ثم تراجع عن حذفها. تحقق من عودة مهمة العرض إلى الاعتماد على التجهيز واحفظ الخطة.'},
 {id:'production-date',page:30,title:'تاريخ الإنتاج ومدته',instructions:'أنشئ خطة للمسرحية، وأضف مهمة الإنتاج بتاريخ بدء من اختيارك ومدتها يوم واحد. احفظ الخطة.'},
 {id:'production-subtasks',page:32,title:'تقسيم الإنتاج إلى ثلاث مهام فرعية',instructions:'أضف مهمة الإنتاج في خطة المسرحية. سمّ ثلاث مهام فرعية بأسماء مختلفة واختر الإنتاج مهمةً رئيسة لكل منها. رتّبها بالأسهم حسب خطتك واحفظ المشروع.'},
 {id:'premiere-team',page:43,title:'توزيع الموارد على العرض الأول',instructions:'أضف شخصين إلى الفريق. كلّفهما بمهمة العرض الأول وحدّد نسبة وقت كل منهما، بحيث يشارك أحدهما بدوام جزئي.'},
 {id:'print-project',page:49,title:'إعداد تقرير المشروع بصيغة PDF',instructions:'سمّ المشروع وجدول مهمتين بعناوين مختلفة. افتح تقرير الطباعة وراجعه ثم استخدم نافذة الطباعة لحفظه بصيغة PDF.'},
 {id:'linked-rehearsals',page:45,title:'تغيير نوع العلاقة بين مهمتين',instructions:'جدول ثلاث مهام في خطة المسرحية. اربط اثنتين بعلاقة بداية لبداية، ثم اربط المهمة الثالثة بإحداهما بعلاقة نهاية لنهاية.'},
 {id:'update-progress',page:47,title:'متابعة إنجاز المهام',instructions:'سمّ مهام مشروعك وأدخل إنجاز إحدى المهام بنسبة 75% وحدد مهمة أخرى مكتملة. راجع مقدار الإنجاز على أشرطة المخطط واحفظه.'},
 {id:'production-roles',page:40,title:'إعداد أدوار فريق المسرحية',instructions:'أضف إلى قائمة أدوار المشروع مدير المشروع ومدير الإنتاج والمخرج. احفظ خطة المسرحية بهذه الأدوار.'},
 {id:'assign-director',page:42,title:'تعيين مدير المشروع',instructions:'أنشئ دور مدير المشروع وأضف عضوًا مسمّى. عيّن له الدور من مخطط الموارد واربطه بمهمة من مهام المسرحية واحفظ المشروع.'},
 {id:'dependent-milestone',page:38,title:'معلم يعتمد على اكتمال مهمتين',instructions:'أنشئ مهمتين مسمّاتين بمدتين مختلفتين. أضف معلمًا للفحص النهائي واجعله يعتمد على اكتمال المهمتين ثم راقب موقعه الزمني.'},
 {id:'task-priority',page:34,title:'ضبط أولوية المهمة',instructions:'أنشئ مشروعًا بمهمتين مختلفتين. عيّن الأولوية الأعلى للمهمة العاجلة واترك الأخرى بأولوية عادية. احفظ الخطة.'},
 {id:'robot-plan',page:35,title:'خطة مسابقة الروبوت',instructions:'سمّ المشروع، وجدول مهامه وحدد المهام الفرعية.'},
 {id:'website-plan',page:36,title:'خطة تصميم موقع',instructions:'جدول إعداد المحتوى والتصميم والبرمجة والاختبار والإطلاق، وعيّن الموارد وحدّث التقدم.'},
 {id:'recycling-plan',page:36,title:'خطة منصة إعادة التدوير',instructions:'أنشئ ثلاث مهام رئيسة لكل منها مهام فرعية. احفظ باسم مشروع منصة إعادة التدوير ثم أغلق الملف.'},
 {id:'robot-finish',page:50,title:'إتمام خطة مسابقة الروبوت',instructions:'افتح خطة المسابقة وحدد مواعيدها النهائية ومعالمها والأدوار. صف التحديات وصدّر المخطط كصورة.'},
 {id:'recycling-team',page:51,title:'فريق منصة إعادة التدوير',instructions:'افتح خطة المنصة، وأضف أعضاء الفريق وأدوارهم وعيّن المهام والتبعيات. أجّل المشروع عامًا واحفظه.'},
 {id:'infrastructure',page:52,title:'خطة مشروع تنموي',instructions:'اختر محطات الشحن أو شبكة النقل أو المستشفى. اكتب المتطلبات وحدد المهام والأدوار والمعالم والتتابع والتزامن.'}
];
export const initial=task=>({name:taskId(task)==='restore-task'?'خطة العرض':'',requirements:'',organization:'',startDate:'',weekend:[],rows:taskId(task)==='restore-task'?['التجهيز','العرض'].map((name,i)=>({id:i?'show':'setup',name,start:'2026-12-01',days:1,parent:'',after:i?'setup':'',owner:'',progress:0,milestone:false})):[],members:[],shift:null,image:null,file:null,closed:false});
export const day=date=>/^\d{4}-\d{2}-\d{2}$/.test(date)?Date.parse(date+'T00:00:00Z')/86400000:NaN;
export const snapshot=s=>structuredClone({name:s.name,requirements:s.requirements,...(s.organization?{organization:s.organization}:{}),...(s.startDate?{startDate:s.startDate}:{}),...(s.weekend?.length?{weekend:s.weekend}:{}),rows:s.rows,members:s.members||[],shift:s.shift||null,...(s.roles?.length?{roles:s.roles}:{})});
export function schedule(rows,project={}){
 const days=project.weekend??[];
 if(!Array.isArray(days)||days.some(n=>!Number.isInteger(n)||n<0||n>6)||new Set(days).size>=7)throw Error('يجب أن يتضمن الأسبوع يوم عمل');
 const off=new Set(days),first=project.startDate?day(project.startDate):-Infinity;
 if(Number.isNaN(first))throw Error('راجع تاريخ بدء المشروع');
 const workday=(date,step=1)=>{
  while(off.has(((date+4)%7+7)%7))date+=step;
  return date;
 };
 function advance(date,steps,direction){
  const week=7-off.size;
  date+=direction*7*Math.floor(steps/week);
  for(let remaining=steps%week;remaining>0;remaining--)date=workday(date+direction,direction);
  return date;
 }
 const map=new Map(rows.map(r=>[r.id,r])),dates=new Map();
 function visit(r,path){
  if(dates.has(r.id))return dates.get(r.id);
  if(path.has(r.id))throw Error('توجد حلقة بين المهام');
  let start=Math.max(first,day(r.start));
  if(!Number.isFinite(start)||!Number.isInteger(r.days)||r.days<1||r.days>3650)throw Error('راجع تاريخ البداية والمدة');
  if(r.alsoAfter!==undefined&&!Array.isArray(r.alsoAfter))throw Error('قائمة تبعيات غير صالحة');
  for(const predecessor of new Set([r.after,...(r.alsoAfter||[])].filter(Boolean))){
   if(!map.has(predecessor))throw Error('المهمة السابقة غير موجودة');
   const type=r.linkTypes?.[predecessor]??'FS';
   if(!linkTypes.some(([key])=>key===type))throw Error('نوع علاقة غير صالح');
   const previous=visit(map.get(predecessor),new Set([...path,r.id]));
   const boundary=type[0]==='F'?previous.end:previous.start;
   const earliest=type[1]==='F'&&!r.milestone?advance(workday(boundary-1),r.days-1,-1):boundary;
   start=Math.max(start,earliest);
  }
  start=workday(start);
  const span={start,end:r.milestone?start:advance(start,r.days-1,1)+1};dates.set(r.id,span);return span;
 }
 for(const r of rows)visit(r,new Set());return dates;
}
export function memberCosts(rows,member){
 const parents=new Set(rows.map(row=>row.parent).filter(Boolean));
 const assignments=[];
 for(const row of rows){
  if(row.milestone||parents.has(row.id))continue;
  const units=row.resources?.find(a=>a.name===member.name)?.units??(row.owner===member.name?100:0);
  if(!units||!Number.isFinite(row.days)||row.days<=0)continue;
  const cost=Math.round(row.days*units*(member.dailyRate||0))/100;
  assignments.push({row,units,cost});
 }
 return assignments;
}
export function grade(s,task){
 const rows=Array.isArray(s?.rows)?s.rows:[],id=taskId(task);
 let spans;try{spans=schedule(rows,s)}catch{spans=new Map()}
 const named=rows.filter(r=>r.name?.trim()&&spans.has(r.id)),parents=named.filter(r=>!r.parent),sub=parents.filter(p=>named.some(r=>r.parent===p.id)),title=s?.name||'';
 const checks=[[!!title.trim(),'تسمية المشروع'],[named.length>=2,'جدولة المهام']];
 if(id==='review-resource-estimate'){
  const team=(s?.members||[]).filter(m=>m.name?.trim()&&m.role?.trim()&&m.dailyRate===400);
  const matched=team.filter(m=>memberCosts(named,m).some(({row,units,cost})=>row.name.trim()!=='مهمة جديدة'&&row.days===3&&units===50&&cost===600));
  return result([[team.length>0,'التكلفة اليومية للعضو'],[matched.length>0,'توزيع نصف الوقت لمدة ثلاثة أيام'],[matched.some(m=>s.openResources?.includes(m.name)),'مراجعة التكلفة المحسوبة في مخطط الموارد']]);
 }
 if(id==='review-schedule-deadline'){
  const work=named.filter(r=>!r.milestone&&r.name.trim()!=='مهمة جديدة');
  const dependent=work.filter(r=>work.some(previous=>previous.name.trim()!==r.name.trim()&&[r.after,...(r.alsoAfter||[])].includes(previous.id)&&(r.linkTypes?.[previous.id]??'FS')==='FS'&&spans.get(previous.id).end<=spans.get(r.id).start));
  return result([[new Set(work.map(r=>r.name.trim())).size>=2,'مهمتان مختلفتان'],[dependent.length>0,'تبعية من النهاية إلى البداية'],[dependent.some(r=>day(r.deadline)>=spans.get(r.id).end-1),'موعد نهائي يكفي لإنجاز المهمة التابعة']]);
 }
 if(id==='schedule-workbook')return result([...checks,[named.some(r=>r.owner||r.resources?.some(a=>a.name&&a.units>0)),'تعيين مسؤول أو مورد'],[named.length>=2&&s.spreadsheet===JSON.stringify(snapshot(s)),'تصدير النسخة الحالية من الخطة']]);
 if(id==='resource-task-list'){
  const assigned=named.filter(r=>r.name!=='مهمة جديدة'&&(r.owner==='وليد'||r.resources?.some(a=>a.name==='وليد'&&a.units>0)));
  const member=s.members?.some(m=>m.name==='وليد');
  return result([[member,'إضافة وليد إلى الفريق'],[member&&new Set(assigned.map(r=>r.name.trim())).size>=2,'مهمتان مسندتان إلى وليد'],[member&&assigned.length>0&&s.openResources?.includes('وليد'),'استعراض مهام وليد']]);
 }
 if(id==='project-calendar')return result([[title.trim()&&s.organization?.trim(),'اسم المشروع والمؤسسة'],[Number.isFinite(day(s.startDate)),'تاريخ بدء المشروع'],[s.weekend?.length===2&&s.weekend.includes(5)&&s.weekend.includes(6),'عطلة الجمعة والسبت'],[named.length>0&&s.file&&JSON.stringify(s.file)===JSON.stringify(snapshot(s)),'جدولة المهمة وحفظ الخطة']]);
 if(id==='restore-task'){
  const restored=s?.restoredTasks?.includes('setup')&&rows.some(r=>r.id==='setup'&&r.name==='التجهيز');
  return result([[restored,'استعادة مهمة التجهيز'],[restored&&rows.some(r=>r.id==='show'&&r.after==='setup'),'استعادة علاقة التبعية'],[restored&&s.file&&JSON.stringify(s.file)===JSON.stringify(snapshot(s)),'حفظ الخطة بعد الاستعادة']]);
 }
 if(id==='production-date'||id==='production-subtasks'){
  const production=parents.find(r=>/إنتاج|انتاج/.test(r.name)),saved=s?.file&&JSON.stringify(s.file)===JSON.stringify(snapshot(s));
  if(id==='production-date')return result([[!!production,'مهمة الإنتاج بتاريخ صالح'],[production?.days===1&&!production.milestone,'مدة الإنتاج يوم واحد'],[!!title.trim()&&saved,'حفظ الخطة باسم']]);
  const children=production?named.filter(r=>r.parent===production.id&&r.name.trim()!=='مهمة جديدة'):[];
  return result([[!!production,'مهمة الإنتاج الرئيسة'],[new Set(children.map(r=>r.name.trim())).size>=3,'ثلاث مهام مسمّاة مرتبطة بالإنتاج'],[!!title.trim()&&saved,'حفظ هيكل المهام']]);
 }
 if(id==='premiere-team'){
  const members=new Set((s?.members||[]).map(m=>m.name));
  const scores=named.filter(r=>/العرض الا?ول/.test(r.name.replace(/[أإآ]/g,'ا'))).map(r=>{
   const team=(r.resources||[]).filter(a=>members.has(a.name)&&a.units>0&&a.units<=100);
   return result([[true,'العرض الأول'],[new Set(team.map(a=>a.name)).size>=2,'شخصان مكلّفان'],[team.some(a=>a.units<100),'تخصيص جزئي']]);
  });return scores.sort((a,b)=>b.score-a.score)[0]||result([[false,'إضافة مهمة العرض الأول وتوزيع الموارد']]);
 }
 if(id==='print-project')return result([[title.trim(),'اسم المشروع'],[new Set(named.filter(r=>r.name!=='مهمة جديدة').map(r=>r.name.trim())).size>=2,'مهمتان مسمّاتان'],[s?.printRequested===JSON.stringify(snapshot(s)),'فتح الطباعة للخطة الحالية']]);
 if(id==='linked-rehearsals'){
  const types=named.flatMap(r=>[r.after,...(r.alsoAfter||[])].filter(key=>named.some(p=>p.id===key)).map(key=>r.linkTypes?.[key]||'FS'));
  return result([[new Set(named.map(r=>r.name.trim()).filter(name=>name!=='مهمة جديدة')).size>=3,'ثلاث مهام مسمّاة'],[types.includes('SS'),'بداية لبداية'],[types.includes('FF'),'نهاية لنهاية']]);
 }
 if(id==='update-progress'){
  const tasks=named.filter(r=>!r.milestone&&r.name!=='مهمة جديدة');
  return result([[tasks.some(r=>r.progress===75),'مهمة منجزة بنسبة 75٪'],[tasks.some(r=>r.progress===100),'مهمة مكتملة'],[s?.file&&JSON.stringify(s.file)===JSON.stringify(snapshot(s)),'حفظ المخطط الحالي']]);
 }
 if(id==='production-roles'||id==='assign-director'){
  const normalize=v=>String(v||'').trim().replace(/[أإآ]/g,'ا'),roles=(s?.roles||[]).map(normalize);
  const saved=!!s?.file&&JSON.stringify(s.file)===JSON.stringify(snapshot(s));
  if(id==='premiere-team'){
  const members=new Set((s?.members||[]).map(m=>m.name));
  const scores=named.filter(r=>/العرض الا?ول/.test(r.name.replace(/[أإآ]/g,'ا'))).map(r=>{
   const team=(r.resources||[]).filter(a=>members.has(a.name)&&a.units>0&&a.units<=100);
   return result([[true,'العرض الأول'],[new Set(team.map(a=>a.name)).size>=2,'شخصان مكلّفان'],[team.some(a=>a.units<100),'تخصيص جزئي']]);
  });return scores.sort((a,b)=>b.score-a.score)[0]||result([[false,'إضافة مهمة العرض الأول وتوزيع الموارد']]);
 }
 if(id==='print-project')return result([[title.trim(),'اسم المشروع'],[new Set(named.filter(r=>r.name!=='مهمة جديدة').map(r=>r.name.trim())).size>=2,'مهمتان مسمّاتان'],[s?.printRequested===JSON.stringify(snapshot(s)),'فتح الطباعة للخطة الحالية']]);
 if(id==='linked-rehearsals'){
  const types=named.flatMap(r=>[r.after,...(r.alsoAfter||[])].filter(key=>named.some(p=>p.id===key)).map(key=>r.linkTypes?.[key]||'FS'));
  return result([[new Set(named.map(r=>r.name.trim()).filter(name=>name!=='مهمة جديدة')).size>=3,'ثلاث مهام مسمّاة'],[types.includes('SS'),'بداية لبداية'],[types.includes('FF'),'نهاية لنهاية']]);
 }
 if(id==='update-progress'){
  const tasks=named.filter(r=>!r.milestone&&r.name!=='مهمة جديدة');
  return result([[tasks.some(r=>r.progress===75),'مهمة منجزة بنسبة 75٪'],[tasks.some(r=>r.progress===100),'مهمة مكتملة'],[s?.file&&JSON.stringify(s.file)===JSON.stringify(snapshot(s)),'حفظ المخطط الحالي']]);
 }
 if(id==='production-roles')return result([[title.trim(),'اسم المشروع'],...['مدير المشروع','مدير الانتاج','المخرج'].map(role=>[roles.includes(role),role]),[saved,'حفظ الخطة']]);
  const manager=(s?.members||[]).filter(m=>m.name?.trim()&&normalize(m.role)==='مدير المشروع');
  return result([[roles.includes('مدير المشروع'),'دور مدير المشروع'],[manager.length>0,'تعيين مدير'],[manager.some(m=>named.some(r=>r.owner===m.name&&r.name!=='مهمة جديدة')),'مهمة مسندة للمدير'],[saved,'حفظ المشروع']]);
 }
 if(id==='dependent-milestone'){
  const milestones=named.filter(r=>r.milestone&&r.name!=='مهمة جديدة');
  const linked=milestones.map(r=>named.filter(q=>!q.milestone&&q.name!=='مهمة جديدة'&&[r.after,...(r.alsoAfter||[])].includes(q.id)));
  checks.push([milestones.length>0,'معلم الفحص'],[linked.some(tasks=>new Set(tasks.map(q=>q.name.trim())).size>=2),'مهمتان سابقتان للمعلم'],[linked.some(tasks=>new Set(tasks.map(q=>q.days)).size>=2),'مدتان مختلفتان']);
 }else if(id==='task-priority'){
  const tasks=named.filter(r=>r.name.trim()!=='مهمة جديدة');
  checks.push([tasks.some(r=>r.priority==='highest'&&tasks.some(q=>q.name.trim()!==r.name.trim()&&(q.priority||'normal')==='normal')),'مهمتان بأولويتين مختلفتين'],[JSON.stringify(s.file)===JSON.stringify(snapshot(s)),'حفظ الأولويات']);
 }else if(id==='website-plan'){
  for(const [re,label] of [[/محتوى/,'المحتوى'],[/تصميم|تخطيط/,'التصميم'],[/برمجة|ترميز|كود/,'البرمجة'],[/اختبار|فحص/,'الاختبار'],[/إطلاق|اطلاق|نشر/,'الإطلاق']])checks.push([named.some(r=>re.test(r.name)),label]);
  checks.push([named.every(r=>r.owner?.trim())&&named.length>0,'تعيين الموارد'],[named.some(r=>r.progress>0),'متابعة التقدم']);
 }else if(id==='recycling-plan')checks.push([parents.length===3&&sub.length===3,'ثلاث مهام رئيسة تتفرع منها مهام'],[title.trim()==='مشروع منصة إعادة التدوير'&&s.closed&&JSON.stringify(s.file)===JSON.stringify(snapshot(s)),'الحفظ بالاسم المطلوب والإغلاق']);
 else if(id==='robot-finish')checks.push([/روبوت/.test(title),'خطة مسابقة الروبوت'],[named.some(r=>Number.isFinite(day(r.deadline))),'موعد نهائي'],[named.some(r=>r.milestone),'معلم رئيس'],[named.some(r=>r.owner?.trim()),'تعيين الأدوار'],[s.requirements?.trim(),'تحديات المشروع'],[s.image===JSON.stringify(snapshot(s)),'تصدير المخطط الحالي']);
 else if(id==='recycling-team'){
  const team=s.members||[];
  checks.push([title.trim()==='مشروع منصة إعادة التدوير','ملف المنصة'],[team.length>=2&&team.every(m=>m.name.trim()&&m.role.trim()&&named.some(r=>r.owner===m.name)),'الأعضاء والأدوار وتعيين المهام'],[named.some(r=>r.after),'التبعيات'],[named.length&&named.every(r=>s.shift?.[r.id]&&nextYear(s.shift[r.id])===r.start),'تأجيل الجدول عامًا'],[JSON.stringify(s.file)===JSON.stringify(snapshot(s)),'حفظ الخطة المحدثة']);
 }
 else if(id==='infrastructure')checks.push([/شحن|نقل|مستشفى/.test(title)&&s.requirements?.trim(),'اختيار المشروع ومتطلباته'],[sub.length>0,'مهام رئيسة وفرعية'],[named.some(r=>r.after),'تتابع المهام'],[named.some(r=>r.milestone),'معلم رئيس'],[named.length&&named.every(r=>r.owner?.trim()),'تعيين الأدوار'],[named.some((r,i)=>named.slice(i+1).some(q=>!r.milestone&&!q.milestone&&r.parent!==q.id&&q.parent!==r.id&&spans.get(r.id).start<spans.get(q.id).end&&spans.get(q.id).start<spans.get(r.id).end)),'تزامن المهام']);
 else checks.push([/روبوت/.test(title),'مسابقة الروبوت'],[sub.length>0,'تقسيم مهمة رئيسة']);
 return result(checks);
}

export function nextYear(date){
 const d=new Date(day(date)*86400000),month=d.getUTCMonth();
 d.setUTCFullYear(d.getUTCFullYear()+1);if(month!==d.getUTCMonth())d.setUTCDate(0);
 return d.toISOString().slice(0,10);
}
