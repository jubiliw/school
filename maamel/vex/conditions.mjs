import {numberValue} from './values.mjs';

export function conditionValue(expression,lookup){
 const source=String(expression).trim();
 if(!source||source.length>240)throw Error('اكتب شرطًا عدديًا قصيرًا');
 const groups=source.split(/\s+or\s+/i).map(group=>group.split(/\s+and\s+/i).map(term=>{
  const parts=/^([^<>=!]+)(<=|>=|==|!=|=|<|>)([^<>=!]+)$/.exec(term);
  if(!parts)throw Error('اكتب مقارنة عددية، واربط المقارنات باستخدام and أو or');
  const left=numberValue(parts[1],lookup),right=numberValue(parts[3],lookup);
  return {'<':left<right,'>':left>right,'=':left===right,'==':left===right,'!=':left!==right,'<=':left<=right,'>=':left>=right}[parts[2]];
 }));
 return groups.some(group=>group.every(Boolean));
}
