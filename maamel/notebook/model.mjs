import {lessonNotes} from './lesson-notes.mjs';
export const tasks=[
 ...lessonNotes.map(item=>({...item,instructions:(item.instructions||'أجب عن محاور النشاط في صفحات الدفتر.')+' افتح قالب النشاط ثم اكتب إجاباتك واحفظ الدفتر.'})),
 {id:'future-city',page:74,title:'وصف مدينة المستقبل',instructions:'أنشئ صفحة «مدينة المستقبل». صف خدمة تستخدم الذكاء الاصطناعي، وفي فقرة أخرى اشرح أثرها في حياة سكان المدينة. سمّ الدفتر واحفظه.'},
 {id:'social-safety',page:325,title:'دليل حماية البيانات الشخصية',instructions:'اكتب في صفحة «الخصوصية» إجراءً يحمي بياناتك وفسّر فائدته. في صفحة «قواعد الأمان» اكتب أربع قواعد مختلفة، كل قاعدة في سطر. سمّ الدفتر واحفظه.'},
 {id:'learning-types',page:73,title:'مقارنة طرائق تعلم الآلة',instructions:'أنشئ ثلاث صفحات بعنوان التعلم الموجّه وغير الموجّه والمعزز. اكتب في كل صفحة كيف يتعلم النموذج ومثالًا عليه. أضف صفحة رابعة بعنوان «اتخاذ القرار» واشرح متى تستعين بنتائج النموذج. احفظ الدفتر.'},
 {id:'organize-notes',page:100,title:'تنظيم أقسام الدفتر وصفحاته',instructions:'أنشئ دفترًا باسم «ملاحظات التقنية» وأضف قسمين مختلفين. أنشئ صفحة بعنوان واضح داخل كل قسم ودوّن ملاحظة ثم احفظ الدفتر.'},
 {id:'devices-book',page:104,title:'دفتر عن أجهزة الحاسب',instructions:'أنشئ دفترًا للأجهزة. ضع التخزين والطابعات وأجهزة الالتقاط وأجهزة التفاعل في أقسام مستقلة. خصّص صفحة لكل جهاز، واكتب معلوماته ثم احفظ الدفتر.'},
 {id:'holiday-book',page:105,title:'وجهات العطلات',instructions:'سمّ الدفتر «وجهات العطلات». أنشئ قسمًا للمدينة المقترحة وثلاث صفحات على الأقل تتناول جوانب مختلفة من الرحلة، وأدرج صورة مناسبة.'},
 {id:'school-project',page:103,title:'توزيع مهمات مشروع مدرسي',instructions:'نظّم مشروعك في دفتر، وحدد أدوار فريقك ومهامه. استخدم قائمة المهام لتسجيل المسؤول عن كل مهمة ومتابعة إنجازها.'}
];
export const initial=()=>({name:'',sections:[],saved:null});
export function validBook(b){
 return b&&typeof b.name==='string'&&b.name.length<=100&&Array.isArray(b.sections)&&b.sections.length<=40&&b.sections.every(s=>s&&typeof s.title==='string'&&s.title.length<=100&&Array.isArray(s.pages)&&s.pages.length<=80&&s.pages.every(p=>p&&typeof p.title==='string'&&p.title.length<=100&&typeof p.text==='string'&&p.text.length<=6000&&Array.isArray(p.jobs)&&p.jobs.length<=60&&p.jobs.every(j=>j&&typeof j.task==='string'&&typeof j.owner==='string'&&typeof j.done==='boolean')&&(!p.image||/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(p.image))));
}
const norm=s=>String(s||'').trim().replace(/[إأآ]/g,'ا').replace(/[ـًٌٍَُِّْ]/g,'');
export function grade(book,id){
 if(!validBook(book))return {score:0,feedback:'تعذرت قراءة دفتر الملاحظات.'};
 const pages=book.sections.flatMap(s=>s.pages),named=p=>p.title.trim()&&p.text.trim();
 const saved=book.name.trim()&&book.saved===JSON.stringify([book.name,book.sections]);
 const activity=lessonNotes.find(item=>item.id===id);
 if(activity){
  const filled=activity.prompts.filter(title=>pages.some(p=>norm(p.title)===norm(title)&&p.text.trim()));
  return {score:Math.round(100*(filled.length+Number(Boolean(saved)))/(activity.prompts.length+1)),feedback:'اكتملت '+filled.length+' من '+activity.prompts.length+' صفحات. يراجع المعلم مضمون الإجابات.'};
 }
 let marks=[];
 if(id==='future-city'){
  const city=pages.find(p=>norm(p.title)==='مدينة المستقبل');
  marks=[city?.text.trim(),new Set((city?.text||'').split(/\n/).map(norm).filter(Boolean)).size>=2,saved];
 }else if(id==='social-safety'){
  const privacy=pages.find(p=>norm(p.title).includes('خصوصية'));
  const rules=pages.find(p=>norm(p.title).includes('قواعد'));
  const lines=new Set((rules?.text||'').split(/\n/).map(norm).filter(Boolean));
  marks=[privacy?.text.trim(),lines.size>=4,saved];
 }else if(id==='learning-types'){
  const filled=pages.filter(named);
  marks=[filled.some(p=>/موجه|اشراف/.test(norm(p.title))&&!/غير|دون/.test(norm(p.title))),
   filled.some(p=>/غير|دون/.test(norm(p.title))),filled.some(p=>/معزز|تعزيز/.test(norm(p.title))),
   filled.some(p=>/قرار/.test(norm(p.title))),saved];
 }else if(id==='organize-notes'){
  const sections=book.sections.filter(s=>s.title.trim()&&s.pages.some(named));
  marks=[norm(book.name)==='ملاحظات التقنية',new Set(sections.map(s=>norm(s.title))).size>=2,saved];
 }else if(id==='devices-book'){
  for(const rx of [/تخزين/,/طابع/,/التقاط/,/تفاعل/])marks.push(book.sections.some(s=>rx.test(norm(s.title))&&s.pages.some(named)));
  marks.push(saved);
 }else if(id==='holiday-book'){
  marks=[norm(book.name)==='وجهات العطلات',book.sections.some(s=>s.title.trim()&&new Set(s.pages.filter(named).map(p=>norm(p.title))).size>=3),pages.some(p=>p.image),saved];
 }else{
  const jobs=pages.flatMap(p=>p.jobs).filter(j=>j.task.trim()&&j.owner.trim());
  marks=[book.name.trim(),pages.some(named),new Set(jobs.map(j=>norm(j.owner))).size>=2,new Set(jobs.map(j=>norm(j.task))).size>=2,saved];
 }
 return {score:Math.round(100*marks.filter(Boolean).length/marks.length),feedback:'تُفحص بنية الدفتر ومحتوياته المحفوظة. يراجع المعلم دقة المعلومات وتوزيع العمل.'};
}
