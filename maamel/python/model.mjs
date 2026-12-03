import {replay} from './check-program.mjs';
export const tasks=[
 ['math-mark','متغير درجة الرياضيات',139,'ضع درجة تدريبية في myGrade ثم اطبع قيمتها.'],
 ['day-weather','اليوم ودرجة الحرارة',145,'اقرأ اليوم ودرجة الحرارة باستخدام input ثم اطبعهما في رسالة توضح اليوم ودرجة الحرارة.'],
 ['sum-inputs','مجموع عددين',145,'اقرأ عددين صحيحين باستخدام input ثم اطبع مجموعهما.'],
 ['sales-average','متوسط مبيعات أربعة أيام',151,'اقرأ أربع كميات ثم احسب متوسطها واطبعه.'],
 ['marks-average','متوسط درجات ثلاث مواد',151,'اقرأ ثلاث درجات ثم اطبع المتوسط الحسابي.'],
 ['device-payments','مشروع أقساط الجهاز',161,'اقرأ سعري الجهاز والملحقات، ثم اطبع المجموع والدفعة المقدمة (٣٠٪) وقيمة كل قسط من الأقساط الستة.']
].map(([id,title,page,instructions])=>({id,title,page,instructions}));
export const initial=()=>({name:'main.py',source:'',stdin:''});
const cases={'math-mark':[[],[]],'day-weather':[['الأحد',26],['الثلاثاء',17]],'sum-inputs':[[4,9],[22,-5]],'sales-average':[[2,4,9,5],[72,12,13,1]],'marks-average':[[70,90,80],[30,33,51]],'device-payments':[[400,200],[2000,400]]};
export function grade(s,id){
 let passed=0,unsupported=false;
 for(const inputs of cases[id]||[])try{
  const {vars,lines,consumed}=replay(s?.source,inputs);
  const out=lines.flat().join(' '),nums=(out.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number),sum=inputs.reduce((a,b)=>a+b,0);
  let ok=false;
  if(id==='math-mark')ok=typeof vars.get('myGrade')==='number'&&nums.includes(vars.get('myGrade'))&&/\bprint\s*\([^\n#]*\bmyGrade\b/.test(s.source);
  else if(id==='day-weather')ok=out.includes(inputs[0])&&nums.includes(inputs[1]);
  else{
   const want=id==='device-payments'?[sum,sum*.3,sum*.7/6]:[id==='sum-inputs'?sum:sum/inputs.length];
   let index=-1;ok=want.every(n=>{index=nums.findIndex((v,j)=>j>index&&Math.abs(n-v)<.011);return index>=0;});
  }
  if(consumed===inputs.length&&ok)passed++;
 }catch{unsupported=true;}
 return {score:passed*50,feedback:unsupported?'لم يستطع المصحح تقييم البرنامج ضمن أوامر هذا الدرس. شغّله في المحرر وراجع النتيجة مع المعلم.':passed===2?'طابقت المخرجات معايير المهمة.':'راجع قراءة القيم وترتيب النتائج ثم جرّب البرنامج.'};
}
