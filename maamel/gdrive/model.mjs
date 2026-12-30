export const tasks=[
 {"id": "peer-permission-comparison", "page": 307, "title": "اختبار دور المعلّق والمشاهد", "instructions": "أنشئ مستندًا تجريبيًا واكتب فيه نصًا. شاركه مع الزميل الأول كمعلّق والثاني كمشاهد. انتقل إلى حساب الزميل الأول وأضف تعليقًا، ثم افتح رابط المستند بالزميل الثاني لمعاينة النتيجة."},
 {id:'drive-team-formats',page:77,title:'ملفات الفريق ومحادثته',instructions:'أنشئ مستندًا واكتب فيه هدف الفريق. أنشئ جدول بيانات وسجّل قيمة، ثم أنشئ عرضًا واكتب عنوان شريحة. شارك أحد الملفات مع زميل كمحرر. أضف رسالة في محادثة الملف وردّ عليها من حساب الزميل التدريبي.'},
 {id:'create-drive-doc',page:75,title:'إنشاء مستند في Drive',instructions:'أنشئ مستندًا جديدًا باسم «خطة المجموعة»، واكتب فيه جملة توضّح هدف الفريق. ارجع إلى ملفاتي ثم افتحه لمراجعة النص المحفوظ.'},
 {id:'review-drive-link',page:76,title:'مراجعة مستند من رابط تدريبي',instructions:'افتح مستند الفريق وامنح الزميل الأول دور معلّق. انسخ الرابط داخل المعمل، وانتقل إلى معاينة الزميل الأول وافتح الرابط وأضف تعليقًا على الخطة.'},
 {id:'drive-upload-download',page:296,title:'رفع مستند وتنزيل نسخة منه',instructions:'أنشئ مجلدًا وارفع داخله مستندًا باستخدام اختيار الملف أو إسقاطه. افتح المستند ونزّل نسخة من الملف الأصلي.'},
 {id:'drive-share-folder',page:300,title:'تحديد دور كل مستلم',instructions:'أنشئ مجلدًا، وشاركه داخل المعمل مع الزميل الأول بدور مشاهد والثاني بدور معلّق. احفظ رسالة توضّح الغرض من المشاركة.'},
 {id:'drive-remove-access',page:304,title:'إزالة الوصول من مستند مشترك',instructions:'افتح ملف خطة الفريق وراجع صلاحياته. أزل وصول الزميل الأول فقط، واحتفظ بدور الزميل الثاني كمحرر.'},
 {id:'park',title:'مراجعة مستند حديقة الملك سلمان',page:308,instructions:'ارفع مستند الحديقة، وشاركه مع زميلين بدور محرر. أدرج صورًا مختلفة وأضف تعليقات داخل مساحة العمل التدريبية.'},
 {id:'network',title:'مجلد مشكلات الاتصال بالإنترنت',page:309,instructions:'أنشئ مجلد مشكلات الاتصال بالإنترنت. شاركه للتحرير وارفع إليه التقارير. راجع الملفات واحتفظ بثلاثة مستندات عن المشكلات وحلولها.'}
];
tasks.push({id:'national-day-planning',title:'التخطيط لملفات اليوم الوطني',page:78,instructions:'افتح المستند في «تمت مشاركتها معي». دوّن اقتراحك للصور والملفات، ثم جرّب دور مجموعة أخرى لإضافة تعليق على الاقتراح.'});
export function initial(task){
 const files=task==='national-day-planning'?[{
  id:'national-day',name:'G10.S1.2.1_Saudi_Unification_day',shared:true,body:'',author:'المعلم',parent:null,
  access:Object.fromEntries(peers.map(p=>[p,'محرر'])),comments:[],images:[]
 }]:[];
 if(task==='review-drive-link')files.push({id:'group-plan',name:'خطة المجموعة',body:'نقسّم مهام المشروع بين أعضاء المجموعة.',access:{},parent:null,author:'المالك',comments:[],images:[]});
 if(task==='drive-remove-access')files.push({id:'team-plan',name:'خطة الفريق.txt',body:'خطة عمل الفريق',parent:null,access:{[peers[0]]:'محرر',[peers[1]]:'محرر'},author:'المالك',comments:[],images:[]});
 return {folders:[],files};
}
export const peers=['زميل ١','زميل ٢','زميل ٣'];
export function permission(s,item,user){
 if(user==='المالك')return 'محرر';
 const inherited=s.folders.find(f=>f.id===item.parent)?.access?.[user];
 return ['محرر','معلّق','مشاهد'].find(r=>r===item.access?.[user]||r===inherited)||'';
}
export function grade(s,id){
 const files=Array.isArray(s?.files)?s.files:[],folders=Array.isArray(s?.folders)?s.folders:[];
 if(id==='peer-permission-comparison'){
  const scores=files.filter(f=>f.native&&f.body?.trim()).map(f=>[
   permission(s,f,peers[0])==='معلّق',permission(s,f,peers[1])==='مشاهد',
   f.comments?.some(c=>c.author===peers[0]&&c.text?.trim()),f.linkVisits?.includes(peers[1])
  ].filter(Boolean).length);
  return {score:25*Math.max(0,...scores),feedback:'راجع دور كل زميل والتعليق وزيارة الرابط من حساب المشاهد.'};
 }
 if(id==='drive-team-formats'){
  const checks=[files.some(f=>f.native&&f.body?.trim()),files.some(f=>f.kind==='sheets'&&f.edited&&Object.values(f.content?.body?.cells||{}).some(cell=>String(cell.raw??'').trim())),files.some(f=>f.kind==='slides'&&f.edited&&f.content?.body?.slides?.some(slide=>slide.title?.trim())),files.some(f=>f.chat?.some(e=>e.author==='المالك'&&e.text?.trim())&&f.chat.some(e=>peers.includes(e.author)&&permission(s,f,e.author)==='محرر'&&e.text?.trim()))];
  return {score:checks.filter(Boolean).length*25,feedback:'تُفحص محتويات الملفات الثلاثة ورسالتان من دورين مختلفين في المحادثة نفسها.'};
 }
 if(id==='create-drive-doc'){
  const file=files.find(f=>f.name==='خطة المجموعة'&&f.native);
  return {score:file?.body?.trim()?100:file?50:0,feedback:'تحقق من اسم المستند والنص المحفوظ فيه.'};
 }
 if(id==='review-drive-link'){
  const f=files.find(f=>f.id==='group-plan');
  const checks=[f?.access?.[peers[0]]==='معلّق',f?.linkVisits?.includes(peers[0]),f?.comments?.some(c=>c.author===peers[0]&&c.text.trim())];
  return {score:Math.round(100*checks.filter(Boolean).length/3),feedback:'تحقق من صلاحية التعليق وفتح الرابط وإضافة تعليق.'};
 }
 if(id==='drive-remove-access'){
  const item=files.find(f=>f.id==='team-plan');
  return {score:item&&!permission(s,item,peers[0])&&permission(s,item,peers[1])==='محرر'?100:0,feedback:'راجع الوصول الفعلي للزميلين بعد التعديل.'};
 }
 if(id==='drive-upload-download'){
  const matches=files.filter(f=>f.data&&folders.some(dir=>dir.id===f.parent));
  return {score:matches.some(f=>f.downloaded)?100:matches.length?50:0,feedback:'ارفع مستندًا داخل المجلد ثم نزّل الأصل.'};
 }
 if(id==='drive-share-folder'){
  const scores=folders.map(f=>[f.access?.[peers[0]]==='مشاهد',f.access?.[peers[1]]==='معلّق',Boolean(f.shareMessage?.trim())].filter(Boolean).length);
  return {score:Math.round(100*Math.max(0,...scores)/3),feedback:'راجع دور كل مستلم ورسالة المشاركة.'};
 }
 if(id==='national-day-planning'){
  const shared=files.find(f=>f?.id==='national-day'&&f.shared);
  const proposed=typeof shared?.body==='string'&&Boolean(shared.body.trim());
  const reviewed=shared?.comments?.some(c=>peers.includes(c?.author)&&typeof c.text==='string'&&c.text.trim());
  return {score:(proposed?60:0)+(reviewed?40:0),feedback:'يُفحص نص الاقتراح وتعليق المجموعة التدريبية، ويراجع المعلم ملاءمة المحتوى.'};
 }
 const document=f=>/\.(docx?|odt|txt)$/i.test(f.name)&&!!f.data;
 const marks=id==='park'?files.filter(document).map(f=>{
  const editors=peers.filter(p=>permission(s,f,p)==='محرر'),images=f.images||[],authors=new Set(images.map(i=>i.author));
  return [/king.salman.park|حديقة.*سلمان/i.test(f.name),editors.length>=2,editors.filter(p=>authors.has(p)).length>=2&&new Set(images.map(i=>i.data)).size>=2,!!f.comments?.some(c=>c.text?.trim())];
 }):folders.map(f=>{
  const docs=files.filter(x=>x.parent===f.id);return [/مشكل.*الاتصال.*الإنترنت/.test(f.name),peers.some(p=>permission(s,f,p)==='محرر'),docs.length===3&&docs.every(document),new Set(docs.map(x=>x.author)).size>=2];
 });
 return {score:Math.max(0,...marks.map(c=>25*c.filter(Boolean).length)),feedback:'تُفحص الملفات والأذونات والمساهمات المحفوظة. يراجع المعلم موضوع المستندات والصور.'};
}
