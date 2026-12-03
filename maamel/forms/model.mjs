import {result,taskId} from '../office-common/model.mjs';
import {column} from '../studio/workbook-write.mjs';
export const tasks=[
 {id:'awareness',title:'حملة التوعية المدرسية',page:217,instructions:'صمّم استطلاع حملة التوعية المدرسية بالأسئلة الخمسة في ص٢١٧. عاينه وأجب ببيانات تدريبية، ثم صدّر الردود إلى إكسل.'},
 {id:'library-needs',title:'استطلاع احتياجات المكتبة',page:226,instructions:'صمّم مع فريقك أسئلة تساعد في تحديد بيانات الكتب والطلاب والاستعارة اللازمة لمكتبة المدرسة. اجمع ردودًا تدريبية وراجعها قبل تصميم الجداول.'}
];
export const initial=()=>({title:'',questions:[],responses:[]});
export function capture(s,answers){
 const values={};
 for(const q of s.questions){
  const a=answers[q.id];if(q.kind==='likert'){if(!q.rows.length||q.rows.some((_,i)=>!q.options.includes(a?.[i])))throw Error('أكمل جميع صفوف مقياس ليكرت');values[q.id]=[...a]}
  else{const value=String(a??'').trim();if(!value)throw Error('أكمل الأسئلة قبل الإرسال');if(q.kind==='number'&&!Number.isFinite(Number(value)))throw Error('أدخل رقمًا صالحًا');if(q.kind==='choice'&&!q.options.includes(value))throw Error('اختر إجابة من القائمة');values[q.id]=q.kind==='number'?Number(value):value}
 }
 if(!s.questions.length)throw Error('أضف سؤالًا أولًا');return values;
}
export function responseSheet(s){
 const cells={};let n=0;
 for(const q of s.questions){for(const [j,row] of (q.kind==='likert'?q.rows:['']).entries()){
  const col=column(++n);cells[col+'1']=q.title+(row?' · '+row:'');s.responses.forEach((r,i)=>{const v=r[q.id];cells[col+(i+2)]=Array.isArray(v)?v[j]:v});
 }}return [['الردود',cells]];
}
export function grade(s,task){
 const qs=Array.isArray(s?.questions)?s.questions:[],[a,b,c,d,e]=qs;
 const norm=v=>String(v||'').replace(/[أإآ]/g,'ا').replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632));
 const words=qs.map(q=>norm(q.title)).join(' '),reply=s?.responses?.some(r=>{try{capture(s,r);return true}catch{return false}});
 if(taskId(task)==='library-needs')return result([[/مكتب/.test(s?.title),'عنوان المكتبة'],[/كتاب|كتب/.test(words),'بيانات الكتب'],[/طالب|طلاب|طلبة/.test(words),'احتياجات الطلاب'],[/استعار|اعار/.test(words),'قواعد الاستعارة'],[reply,'رد محفوظ']]);
 return result([[qs.length===5&&s?.title?.trim()==='حملة التوعية المدرسية','عنوان النموذج وخمسة أسئلة'],[a?.kind==='text'&&/اسم/.test(norm(a.title))&&a.subtitle?.trim(),'سؤال الاسم مع عنوان فرعي'],[b?.kind==='number'&&/عمر|اعمار/.test(norm(b.title)),'تقييد العمر برقم'],[c?.kind==='choice'&&c.options?.length===3&&/ساع/.test(norm(c.title)),'اختيارات مدة الاستخدام'],[d?.kind==='choice'&&d.options?.length===3&&/استراح/.test(norm(d.title)),'اختيارات فترات الاستراحة'],[e?.kind==='likert'&&e.rows?.length===4&&e.options?.length===3,'مقياس الأعراض'],[reply,'رد صالح'],[reply&&s.exportRevision===s.revision,'تصدير آخر الردود إلى إكسل']]);
}
