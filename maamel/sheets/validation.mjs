export function listOptions(text){
 return [...new Set(text.split(/[,،;؛\n]/).map(x=>x.trim()).filter(Boolean))].slice(0,64);
}
export function accepts(body,address,value){
 const cell=body.cells[address];
 if(body.protected&&cell?.locked)return false;
 if(value===''||value==null)return true;
 const rule=cell?.validation;
 if(!rule)return !cell?.choices?.length||cell.choices.includes(value);
 const text=String(value).trim().replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace('٫','.');
 if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text))return false;
 const n=Number(text);
 return Number.isFinite(n)&&(rule.kind!=='integer'||Number.isInteger(n))&&(rule.min==null||(rule.strictMin?n>rule.min:n>=rule.min))&&(rule.max==null||(rule.strictMax?n<rule.max:n<=rule.max));
}
export function keepRule(target,next){
 if(target?.validation){next.validation=target.validation;next.choices=[];}
 else if(target?.choices?.length){next.choices=target.choices;delete next.validation;}
 if(target?.validation||target?.choices?.length){
  if(target.inputHint)next.inputHint=target.inputHint;else delete next.inputHint;
 }
 return next;
}
