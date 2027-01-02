import {replay} from './check-program.mjs';

export const dictionaryTasks=[
 ['input-map','بناء قاموس من المدخلات',186,'اقرأ ثلاثة أزواج من المفاتيح والقيم النصية بحلقة. خزّن كل زوج في القاموس ثم اطبع القاموس.'],
 ['gulf-capitals','الوصول إلى عاصمتين',187,'أنشئ قاموس الدول الثلاث كما في الكتاب. اطبع عاصمة السعودية بفهرسة المفتاح SaudiArabia، ثم عاصمة عمان باستخدام get.'],
 ['student-subjects','تعديل مادة طالب',188,'ابدأ بقاموس مواد Khalid وSara وAli في الكتاب. غيّر مادة Ali إلى Social Studies باستخدام المفتاح ثم اطبع القاموس.'],
 ['update-ids','دمج قاموس المعرّفات',189,'اطبع قاموس المعرّفات الأصلي ص189. استخدم update لإضافة Ahmed ورقمه 174527 ثم اطبع القاموس. حدّث رقم Saad إلى 154651 واطبع القاموس مرة أخرى.'],
 ['gulf-views','عرض مفاتيح وقيم القاموس',189,'أدخل SaudiArabia وOman وBahrain بهذا الترتيب مع عواصمها Riyadh وMuscat وManama. اطبع المفاتيح باستخدام keys ثم القيم باستخدام values.'],
 ['delete-country','حذف عنصر ثم تفريغ القاموس',190,'من قاموس دول الخليج الثلاث احذف Oman باستخدام del، واطبع القاموس ثم أفرغه باستخدام clear واطبعه مرة أخرى.'],
 ['deposit-demo','إيداع افتراضي في قاموس الحسابات',192,'أنشئ قاموس bankInfo ببيانات المثال ص192 واطبعه. اقرأ رقم الحساب ومبلغ الإيداع، واستخرج قائمة الحساب باستخدام get ثم حدّث رصيدها واطبع القاموس بعد التعديل.']
];
const cities={SaudiArabia:'Riyadh',Oman:'Muscat',Bahrain:'Manama'};
const ids={Khalid:154327,Saad:154876,Hamad:164523};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function mapMatches(map,entries){
 return map instanceof Map&&map.size===entries.length&&entries.every(([key,value])=>same(map.get(key),value));
}
function checksFor(id,source){
 const inputs=id==='input-map'?['pen','red','book','blue','desk','green']:[];
 if(id==='deposit-demo'){
  return [[123,2000],[444,50.5],[888,0]].map(([account,amount])=>{
   const balances=[[123,['Ali',15000]],[444,['Fahd',13000]],[888,['Khalid',11000]]];
   const r=replay(source,[account,amount]),printed=r.lines.map(row=>row.at(-1));
   return r.trace.has('dict.get')&&r.consumed===2&&mapMatches(printed[0],balances)&&mapMatches(printed.at(-1),balances.map(([k,[name,b]])=>[k,[name,b+(k===account?amount:0)]]));
  });
 }
 const r=replay(source,inputs),out=r.lines.map(row=>row.at(-1)),has=op=>r.trace.has(op);
 switch(id){
  case 'input-map':return [has('for')&&r.consumed===6,mapMatches(out.at(-1),[['pen','red'],['book','blue'],['desk','green']])];
  case 'gulf-capitals':return [has('dict-index')&&out[0]==='Riyadh',has('dict.get')&&out[1]==='Muscat',Array.from(r.vars.values()).some(v=>mapMatches(v,Object.entries(cities)))];
  case 'student-subjects':return [has('dict.set'),mapMatches(out.at(-1),Object.entries({Khalid:'Science',Sara:'Maths',Ali:'Social Studies'}))];
  case 'update-ids':return [has('dict.update'),...[ids,{...ids,Ahmed:174527},{...ids,Ahmed:174527,Saad:154651}].map((v,i)=>mapMatches(out[i],Object.entries(v)))];
  case 'gulf-views':return [has('dict.keys')&&same(out[0],Object.keys(cities)),has('dict.values')&&same(out[1],Object.values(cities))];
  case 'delete-country':return [has('dict.delete')&&mapMatches(out[0],[['SaudiArabia','Riyadh'],['Bahrain','Manama']]),has('dict.clear')&&mapMatches(out[1],[])];
 }
}
export function gradeDictionary(source,id){
 if(!dictionaryTasks.some(task=>task[0]===id))return;
 try{
  const checks=checksFor(id,source);
  return {score:Math.round(100*checks.filter(Boolean).length/checks.length),feedback:checks.every(Boolean)?'تطابقت عمليات القاموس ونتائجه.':'راجع المفاتيح والقيم المطبوعة قبل التعديل وبعده.'};
 }catch{return {score:0,feedback:'راجع تعريف القاموس وطريقة الوصول إلى عناصره.'};}
}
