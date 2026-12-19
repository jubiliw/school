export const tasks=[{id:'half-adder',title:'دارة جمع بتّين',page:25,instructions:'صِل المدخلين A وB ببوابتين. اختر بوابة ناتج الجمع C1 وبوابة الحمل C2 ثم اختبر القيم الأربع الممكنة.'}];
export const initial=()=>({a:0,b:0,gates:['','']});
const ops={AND:(a,b)=>a&b,OR:(a,b)=>a|b,XOR:(a,b)=>a^b,NOT:a=>1-a};
export function signal(name,a,b){return Object.hasOwn(ops,name)?ops[name](a,b):null;}
export function grade(s){
 const checks=[(a,b)=>a^b,(a,b)=>a&b].map((expected,i)=>[0,1,2,3].every(n=>signal(s?.gates?.[i],n>>1,n%2)===expected(n>>1,n%2)));
 return {score:checks.filter(Boolean).length*50,feedback:'اختُبرت التوصيلة عند 00 و01 و10 و11. '+(checks.every(Boolean)?'تطابق الجمع والحمل.':'راجع بوابة '+(!checks[0]?'الجمع C1':'الحمل C2')+'.')};
}
