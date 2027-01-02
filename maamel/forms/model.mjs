import {result,taskId} from '../office-common/model.mjs';
import {column} from '../studio/workbook-write.mjs';
export const tasks=[
 {id:'system-requirements',page:62,title:'استبانة احتياجات مستخدمي النظام',instructions:'اختر نظامًا واكتب اسمه في عنوان الاستبانة. أضف سؤال اختيار عن مهمة يحتاجها المستخدم وسؤال نص عن تحسين يقترحه. استخدم المعاينة لإرسال رد تجريبي ثم راجعه.'},
 {id:'export-diet',title:'تصدير ردود استطلاع التغذية',page:214,instructions:'افتح استطلاع التغذية، وسجّل ردًا تدريبيًا باستخدام المعاينة. اعرض الردود ثم افتحها في Excel. يقارن التصحيح نسخة التصدير بآخر نسخة من النموذج.'},
 {id:'diet-survey',title:'استطلاع النظام الغذائي',page:212,instructions:'أنشئ نموذج «ما مدى صحة نظامك الغذائي؟» بالأسئلة الستة في الصفحات 206–211. قيّد العمر بأن يكون أكبر من 12، واختر أربع نجوم لسؤال الماء. عاين النموذج وأرسل ردًا ببيانات تدريبية.'},
 {id:'awareness',title:'حملة التوعية المدرسية',page:217,instructions:'صمّم استطلاع حملة التوعية المدرسية بالأسئلة الخمسة في ص٢١٧. عاينه وأجب ببيانات تدريبية، ثم صدّر الردود إلى إكسل.'},
 {id:'library-needs',title:'استطلاع احتياجات المكتبة',page:226,instructions:'صمّم مع فريقك أسئلة تساعد في تحديد بيانات الكتب والطلاب والاستعارة اللازمة لمكتبة المدرسة. اجمع ردودًا تدريبية وراجعها قبل تصميم الجداول.'}
];
export const initial=()=>({title:'',questions:[],responses:[]});
export function capture(s,answers){
 const values={};
 for(const q of s.questions){
  const a=answers[q.id],optional=q.required===false;
  if(q.kind==='likert'){
   const entered=q.rows.map((_,i)=>a?.[i]??'');
   if(optional&&entered.every(value=>value===''))continue;
   if(!entered.length||entered.some(value=>!value||!q.options.includes(value)))throw Error('أكمل جميع صفوف مقياس ليكرت');
   values[q.id]=entered;continue;
  }
  const value=String(a??'').trim();
  if(!value){if(optional)continue;throw Error('أجب عن السؤال المطلوب: '+q.title);}
  if(q.kind==='rating'){
   const n=Number(value);
   if(!Number.isInteger(n)||n<1||n>(q.levels??5))throw Error('اختر تقييمًا ضمن المستويات المعروضة');
   values[q.id]=n;
  }else if(q.kind==='number'){
   const n=Number(value);
   if(!Number.isFinite(n))throw Error('أدخل رقمًا صالحًا');
   if(q.above!=null&&q.above!==''&&!(n>Number(q.above)))throw Error('يجب أن تكون قيمة '+q.title+' أكبر من '+q.above);
   values[q.id]=n;
  }else{
   if(q.kind==='choice'&&!q.options.includes(value))throw Error('اختر إجابة من القائمة');
   values[q.id]=value;
  }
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
 const words=qs.map(q=>norm(q.title)).join(' '),reply=s?.responses?.some(r=>{try{return Object.keys(capture(s,r)).length>0}catch{return false}});
 if(taskId(task)==='system-requirements'){
  const choice=qs.find(q=>q.kind==='choice'&&q.title?.trim()&&new Set(q.options.filter(v=>v.trim())).size>=2);
  const free=qs.find(q=>q.kind==='text'&&q.title?.trim()&&q.title.trim()!==choice?.title.trim());
  const complete=choice&&free&&s.responses?.some(r=>{try{const answer=capture(s,r);return choice.options.includes(answer[choice.id])&&Boolean(answer[free.id]?.trim());}catch{return false;}});
  return result([[s?.title?.trim(),'عنوان يحدد النظام'],[!!choice,'سؤال اختيار بخيارين مختلفين'],[!!free,'سؤال نصي مستقل'],[complete,'رد تجريبي يشمل الإجابتين']]);
 }
 if(taskId(task)==='export-diet'){
  const receipt=s?.lastExport;
  return result([
   [norm(s?.title).includes('نظامك الغذائي')&&qs.length>0,'استطلاع التغذية وأسئلته'],
   [reply,'رد تدريبي صالح'],
   [reply&&receipt?.responses===s.responses.length&&receipt?.revision===s.revision&&s.revision>0,'تصدير آخر الردود إلى مصنف']
  ]);
 }
 if(taskId(task)==='diet-survey'){
  const water=qs[5];
  return result([
   [qs.length===6&&norm(s.title).includes('صحة نظامك الغذائي'),'عنوان الاستطلاع وستة أسئلة'],
   [a?.kind==='text'&&/اسم/.test(norm(a.title))&&a.subtitle?.trim()&&a.required!==false,'الاسم مع التعليمات'],
   [b?.kind==='choice'&&b.required!==false&&b.options.includes('ذكر')&&b.options.some(v=>norm(v)==='انثى'),'خيارات النوع'],
   [c?.kind==='number'&&/عمر/.test(norm(c.title))&&Number(c.above)===12&&c.required!==false,'قيد العمر أكبر من 12'],
   [d?.kind==='choice'&&/وجب/.test(d.title)&&new Set(d.options.filter(Boolean)).size===4,'أربع فئات لتكرار الوجبات'],
   [e?.kind==='likert'&&/طعام/.test(e.title)&&e.required!==false&&new Set(e.rows.filter(Boolean)).size===5&&new Set(e.options.filter(Boolean)).size===4,'خمسة أصناف طعام وأربع فئات تكرار'],
   [water?.kind==='rating'&&/ماء/.test(water.title)&&water.levels===4&&water.symbol==='stars'&&water.required!==false,'تقييم الماء بأربع نجوم'],
   [reply,'رد صالح محفوظ']
  ]);
 }
 if(taskId(task)==='library-needs')return result([[/مكتب/.test(s?.title),'عنوان المكتبة'],[/كتاب|كتب/.test(words),'بيانات الكتب'],[/طالب|طلاب|طلبة/.test(words),'احتياجات الطلاب'],[/استعار|اعار/.test(words),'قواعد الاستعارة'],[reply,'رد محفوظ']]);
 const canonical=value=>norm(value).replace(/[ًٌٍَُِّْـ]/g,'').replace(/[–—−]/g,'-').replace(/\s+/g,' ').trim();
 const cover=(items,patterns)=>Array.isArray(items)&&items.length===patterns.length&&patterns.every(pattern=>items.some(value=>pattern.test(canonical(value))));
 const durations=cover(c?.options,[/اقل من ساعتين/,/(?:2\s*-\s*4|4\s*-\s*2|ساعتين الى اربع)/,/(?:5|خمس) ساعات (?:او )?اكثر/]);
 const breaks=cover(d?.options,[/كل نصف ساعة/,/^كل ساعة$/,/اكثر من ساعة/]);
 const symptoms=cover(e?.rows,[/صداع/,/احمرار.*العي/,/رؤية.*مشوشة|تشوش.*الرؤية/,/(?:عنق|رقبة).*كت/]);
 const severity=cover(e?.options,[/توجد اعراض/,/متوسط/,/شديد/]);
 return result([[qs.length===5&&s?.title?.trim()==='حملة التوعية المدرسية','عنوان النموذج وخمسة أسئلة'],
  [a?.kind==='text'&&/اسم/.test(norm(a.title))&&a.subtitle?.trim(),'سؤال الاسم مع عنوان فرعي'],
  [b?.kind==='number'&&/عمر|اعمار/.test(norm(b.title)),'تقييد العمر برقم'],
  [c?.kind==='choice'&&durations&&/ساع/.test(norm(c.title)),'فئات ساعات الاستخدام اليومية الواردة في الكتاب'],
  [d?.kind==='choice'&&breaks&&/استراح/.test(norm(d.title)),'فترات الاستراحة الثلاث'],
  [e?.kind==='likert'&&symptoms&&severity,'الأعراض الأربعة ودرجات الشدة الثلاث'],
  [reply,'رد تدريبي محفوظ'],[reply&&s.revision>0&&s.exportRevision===s.revision,'تصدير آخر الردود إلى إكسل']]);
}
