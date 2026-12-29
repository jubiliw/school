import {conversionChecks} from './radix.mjs';
import {result,taskId} from '../office-common/model.mjs';
export const tasks=[
 {id:'cascade-output',page:19,title:'خرج دارة من ثلاث بوابات',instructions:'صل AND وOR بالمدخلين A وB ثم اجمع مخرجيهما ببوابة OR نهائية F. بدّل المدخلين وسجّل النتائج الأربع.'},
 {id:'convert-bases',title:'تمثيل العدد بثلاثة أنظمة',page:19,instructions:'أكمل الخانات الست. اقرأ العدد المعطى في كل صف واكتب تمثيله في النظامين الآخرين.'},
 {id:'invert-input',title:'عكس الإشارة المنطقية',page:17,instructions:'صِل بوابة NOT بالمخرج C1. بدّل المدخل A وسجّل قراءة لكل من الصفر والواحد. لاحظ أن المدخل B لا يغيّر ناتج هذه البوابة.'},
 {id:'and-or',title:'مقارنة بوابتي AND وOR',page:17,instructions:'صِل AND بالمخرج C1 وOR بالمخرج C2. جرّب حالات المدخلين الأربع وسجّل القراءات، ثم حدّد متى تختلف النتيجتان.'},
 {id:'or-xor',title:'مقارنة الجمع المنطقي والاختيار المقصور',page:18,instructions:'صِل OR بالمخرج C1 وXOR بالمخرج C2. جرّب 00 و01 و10 و11 وسجّل كل قراءة. راقب ما يحدث عند تشغيل المدخلين معًا.'},
{id:'half-adder',title:'دارة جمع بتّين',page:25,instructions:'صِل المدخلين A وB ببوابتين. اختر بوابة ناتج الجمع C1 وبوابة الحمل C2 ثم اختبر القيم الأربع الممكنة.'}];
export const initial=()=>({a:0,b:0,gates:['','']});
const ops={AND:(a,b)=>a&b,OR:(a,b)=>a|b,XOR:(a,b)=>a^b,NOT:a=>1-a};
export function signal(name,a,b){return Object.hasOwn(ops,name)?ops[name](a,b):null;}
export function combinedSignal(gates,finalGate,a,b){
 const [left,right]=gates.map(g=>signal(g,a,b));
 if(left===null||(right===null&&finalGate!=='NOT'))return null;
 return signal(finalGate,left,right);
}
export function recordSignal(state){
 const {a,b,gates}=state;
 if(!gates.some(g=>Object.hasOwn(ops,g)))return false;
 const key=[...gates,a,b].join(':');
 state.samples={...state.samples,[key]:gates.map(g=>signal(g,a,b))};
 if(state.finalGate){
  const output=combinedSignal(gates,state.finalGate,a,b);
  if(output!==null)state.finalSamples={...state.finalSamples,[[...gates,state.finalGate,a,b].join(':')]:output};
 }
 return true;
}
export function grade(s,task){
 const id=taskId(task);
 if(id==='cascade-output'){
  const gates=s?.gates||[];
  const connected=gates.length===2&&gates.includes('AND')&&gates.includes('OR')&&s.finalGate==='OR';
  return result([0,1,2,3].map(n=>{
   const a=n>>1,b=n%2,key=[...gates,'OR',a,b].join(':');
   return [connected&&s.finalSamples?.[key]===(a|b),'اختبار الحالة '+a+b];
  }));
 }
 if(id==='convert-bases')return result(conversionChecks(s?.entries));
 if(['invert-input','and-or','or-xor'].includes(id)){
  const pair=id==='and-or'?['AND','OR']:['OR','XOR'];
  const unary=id==='invert-input';
  const readings=Object.entries(s?.samples||{});
  return result((unary?[0,1]:[0,1,2,3]).map(n=>{
   const a=unary?n:n>>1,b=n%2;
   const observed=readings.some(([key,outputs])=>{
    const [g1,g2,sa,sb]=key.split(':');
    if(!Array.isArray(outputs)||sa!==String(a))return false;
    if(unary)return g1==='NOT'&&outputs[0]===1-a;
    return sb===String(b)&&g1===pair[0]&&g2===pair[1]&&pair.every((g,i)=>outputs[i]===signal(g,a,b));
   });
   return [observed,'تسجيل الحالة '+(unary?a:String(a)+b)];
  }));
 }

 const checks=[(a,b)=>a^b,(a,b)=>a&b].map((expected,i)=>[0,1,2,3].every(n=>signal(s?.gates?.[i],n>>1,n%2)===expected(n>>1,n%2)));
 return {score:checks.filter(Boolean).length*50,feedback:'اختُبرت التوصيلة عند 00 و01 و10 و11. '+(checks.every(Boolean)?'تطابق الجمع والحمل.':'راجع بوابة '+(!checks[0]?'الجمع C1':'الحمل C2')+'.')};
}
