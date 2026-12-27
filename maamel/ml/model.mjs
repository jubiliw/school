import {result} from '../office-common/model.mjs';
export const tasks=[
 {id:'collect-images',page:82,title:'جمع عينات الصور وتصنيفها',instructions:'أنشئ فئتي سيارات وطائرات. افتح مكتبة الصور وانسخ رابط صورة ثم الصقه في الفئة المناسبة. أضف صورًا أخرى بالرابط أو بالسحب من جهازك حتى تصبح لكل فئة عينتان مختلفتان على الأقل. يمكنك تنزيل عينات لاستخدامها في سكراتش.'},
 {id:'transport-project',page:78,title:'إنشاء مشروع المواصـلات بالصور',instructions:'سمّ مشروع الصور «المواصلات» أو Transportation وأضف فئتي سيارات وطائرات.'},
 {id:'cars-planes',page:85,title:'تدريب مصنّف السيارات والطائرات واختباره',instructions:'أضف فئتي سيارات وطائرات واجمع صورًا مختلفة لكل فئة. درّب النموذج، ثم اختبر صورة مستقلة وقارن التصنيف المتوقع بالنتيجة ومؤشر الثقة.'},
 {id:'transport',page:86,title:'تعليم النموذج فئة القطار',instructions:'اجمع صور سيارات وطائرات وقطارات، وصنّفها في ثلاث تسميات. درّب النموذج واختبره بصورة قطار جديدة.'},
 {id:'wildlife',page:93,title:'تدريب نموذج للحيوانات',instructions:'اختر حيوانين يعيشان في المملكة، وأضف لكل تسمية صورًا مختلفة يسمح لك باستخدامها. درّب النموذج ثم اختبره بصور أخرى قبل مرحلة الفرز في سكراتش.'}
];
export const initial=()=>({groups:[],model:null,tests:[]});
// Each observation is a 4×4 spatial RGB descriptor extracted from decoded pixels.
export const validVector=v=>Array.isArray(v)&&v.length===48&&v.every(n=>Number.isInteger(n)&&n>=0&&n<=255);
export function train(groups){
 if(!Array.isArray(groups)||groups.length<2||groups.length>8)throw Error('أضف فئتين على الأقل');
 const labels=new Set(),seen=new Set();
 return groups.map(g=>{
  const name=String(g.label||'').trim();if(!name||labels.has(name))throw Error('تحتاج كل فئة إلى اسم مختلف');labels.add(name);
  const samples=g.samples;if(!Array.isArray(samples)||!samples.length||samples.length>24)throw Error('أضف صور تدريب لكل فئة');
  const center=Array(48).fill(0);for(const sample of samples){
   if(!validVector(sample.vector))throw Error('صورة غير صالحة');
   const key=sample.vector.join(',');if(seen.has(key))throw Error('احذف الصورة المكررة من مجموعة التدريب');seen.add(key);
   sample.vector.forEach((v,i)=>center[i]+=v/samples.length);
  }return {label:name,center};
 });
}
export function classify(model,vector){
 if(!Array.isArray(model)||!model.length||!validVector(vector))throw Error('درّب النموذج واختر صورة للاختبار');
 const distances=model.map(g=>({label:g.label,d:g.center.reduce((sum,x,i)=>sum+(x-vector[i])**2,0)})).sort((a,b)=>a.d-b.d);
 const first=distances[0],next=distances[1];
 const confidence=next&&next.d+first.d>0?next.d/(next.d+first.d):0.5;
 return {label:first.label,confidence:Math.round(100*confidence)};
}
export function predict(model,vector){
 return classify(model,vector).label;
}
export function grade(s,id){
 const groups=Array.isArray(s?.groups)?s.groups:[],labels=groups.map(g=>String(g?.label||'').trim());
 const vehicleNames=[/^(cars?|سيارات|السيارات|سيارة)$/i,/^(planes?|طائرات|الطائرات|طائرة)$/i].every(re=>labels.some(label=>re.test(label)));
 if(id==='collect-images'){
  const samples=groups.flatMap(g=>g.samples||[]);
  const distinct=new Set(samples.filter(p=>validVector(p?.vector)).map(p=>p.vector.join(',')));
  return result([[vehicleNames&&groups.length===2,'فئتا المركبات'],[groups.length===2&&groups.every(g=>g.samples?.length>=2)&&distinct.size===samples.length,'عينات صالحة ومختلفة لكل فئة']]);
 }
 if(id==='transport-project')return result([[/^(المواصلات|مواصلات|transportation)$/i.test(String(s?.projectName||'').trim()),'اسم المشروع'],[vehicleNames&&groups.length===2,'فئتا السيارات والطائرات']]);
 const transport=id==='transport',expected=transport?3:2;
 const correctLabels=transport?[/cars?|سيار/i,/planes?|طائر|طيران/i,/trains?|قطار/i].every(re=>labels.some(n=>re.test(n))):id==='cars-planes'?vehicleNames:new Set(labels.filter(Boolean)).size===2;
 let model=null;try{model=train(groups);}catch{}
 const trained=!!model&&JSON.stringify(model)===JSON.stringify(s?.model);
 const different=Array.isArray(s?.tests)?s.tests.filter(t=>validVector(t.vector)&&!groups.some(g=>g.samples?.some(p=>String(p.vector)===String(t.vector)))):[];
 const tested=trained&&different.some(t=>labels.includes(t.expected)&&(!transport||/trains?|قطار/i.test(t.expected))&&predict(model,t.vector)===t.expected);
 return result([[correctLabels,'التسميات المطلوبة'],[groups.length===expected&&groups.every(g=>g.samples?.length>=2),'تنوع أمثلة التدريب'],[trained,'تدريب النموذج على البيانات الحالية'],[tested,'اختبار صحيح بصورة مستقلة']]);
}
