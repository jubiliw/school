export const tasks=[
 {id:'park',title:'مراجعة مستند حديقة الملك سلمان',page:308,instructions:'ارفع مستند الحديقة، وشاركه مع زميلين بدور محرر. أدرج صورًا مختلفة وأضف تعليقات داخل مساحة العمل التدريبية.'},
 {id:'network',title:'مجلد مشكلات الاتصال بالإنترنت',page:309,instructions:'أنشئ مجلد مشكلات الاتصال بالإنترنت. شاركه للتحرير وارفع إليه التقارير. راجع الملفات واحتفظ بثلاثة مستندات عن المشكلات وحلولها.'}
];
tasks.push({id:'national-day-planning',title:'التخطيط لملفات اليوم الوطني',page:78,instructions:'افتح المستند في «تمت مشاركتها معي». دوّن اقتراحك للصور والملفات، ثم جرّب دور مجموعة أخرى لإضافة تعليق على الاقتراح.'});
export function initial(task){
 const files=task==='national-day-planning'?[{
  id:'national-day',name:'G10.S1.2.1_Saudi_Unification_day',shared:true,body:'',author:'المعلم',parent:null,
  access:Object.fromEntries(peers.map(p=>[p,'محرر'])),comments:[],images:[]
 }]:[];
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
