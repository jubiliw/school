export const validName=name=>typeof name==='string'&&/^[\p{L}_][\p{L}\p{N}_]{0,31}$/u.test(name);
export function numberValue(value,lookup){
 const src=String(value??'').trim().replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-1632)).replace(/٫/g,'.');
 if(!src||src.length>100)throw Error('أدخل قيمة أو تعبيرًا عدديًا قصيرًا');
 const parts=src.match(/[\p{L}_][\p{L}\p{N}_]*|(?:\d+(?:\.\d*)?|\.\d+)|\*\*|[^\s]/gu)||[];
 let i=0;
 function atom(){
  const t=parts[i++];
  if(t==='('){const v=add();if(parts[i++]!==')')throw Error('أغلق القوس');return v;}
  if(validName(t)){const n=lookup(t);if(n===undefined)throw Error('متغير غير معرّف: '+t);return n;}
  if(!t||!/^\d*\.?\d+$/.test(t))throw Error('تعبير عددي غير صالح');return Number(t);
 }
 function power(){
  const base=atom();
  if(parts[i]!=='**')return base;
  i++;return base**unary();
 }
 function unary(){
  if(parts[i]==='-'){i++;return -unary();}
  if(parts[i]==='+'){i++;return unary();}
  return power();
 }
 function multiply(){let n=unary();while(['*','/','%'].includes(parts[i])){const op=parts[i++],b=unary();n=op==='*'?n*b:op==='/'?n/b:n%b;}return n;}
 function add(){let n=multiply();while(['+','-'].includes(parts[i])){const op=parts[i++],b=multiply();n+=op==='+'?b:-b;}return n;}
 const n=add();if(i!==parts.length||!Number.isFinite(n))throw Error('تعذر حساب التعبير');return n;
}
