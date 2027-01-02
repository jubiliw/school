import {numberValue} from './values.mjs';

export function conditionValue(expression,lookup){
 const source=String(expression).trim();
 if(!source||source.length>240)throw Error('اكتب شرطًا عدديًا قصيرًا');
 const tokens=source.match(/\(|\)|<=|>=|!=|==|[<>=!]|[^\s()<>!=]+/gu)||[];
 let depth=0;
 for(const token of tokens){
  if(token==='(')depth++;
  if(token===')'&&--depth<0)throw Error('راجع أقواس الشرط');
 }
 if(depth)throw Error('راجع أقواس الشرط');
 function read(start,end){
  let level=0,firstClose=-1,and=-1,or=-1;
  for(let i=start;i<end;i++){
   const token=tokens[i].toLowerCase();
   if(token==='(')level++;
   else if(token===')'){level--;if(level===0&&firstClose<0)firstClose=i;}
   else if(level===0&&token==='or')or=i;
   else if(level===0&&token==='and')and=i;
  }
  const split=or>=0?or:and;
  if(split>=0){
   const left=read(start,split),right=read(split+1,end);
   return or>=0?left||right:left&&right;
  }
  if(start>=end)throw Error('أكمل طرفي الشرط');
  if(tokens[start].toLowerCase()==='not')return !read(start+1,end);
  if(tokens[start]==='('&&firstClose===end-1)return read(start+1,end-1);
  const term=tokens.slice(start,end).join(' ');
  const parts=/^([^<>=!]+)(<=|>=|==|!=|=|<|>)([^<>=!]+)$/.exec(term);
  if(!parts)throw Error('اكتب مقارنة بين قيمتين واستخدم and أو or أو not لربط الشروط');
  const left=numberValue(parts[1],lookup),right=numberValue(parts[3],lookup);
  return {'<':left<right,'>':left>right,'=':left===right,'==':left===right,'!=':left!==right,'<=':left<=right,'>=':left>=right}[parts[2]];
 }
 return read(0,tokens.length);
}
