import {copyFormula} from './structure.mjs';
import {evaluate} from './model.mjs';
export const headers=['الاسم','اسم العائلة','الصف','رقم الفصل','العنوان الوطني','تاريخ الميلاد هـ','تاريخ الميلاد م'];
export const rows=['نورا','بدر','فهد','أمل','هند','رائد'].map((name,i)=>[name,'عائلة '+(i+1),6,[2,1,3,2,1,3][i],'TEST-'+(100+i),'١٤٣٣/٠١/٠'+(i+1),'2012-01-0'+(i+1)]);
export function bounds(source){
 const m=/^([A-Z])([1-9]\d*):([A-Z])([1-9]\d*)$/.exec(source||'');
 if(!m)return null;
 const [left,right]=[m[1],m[3]].sort(),[top,bottom]=[+m[2],+m[4]].sort((a,b)=>a-b);
 if(top===bottom||bottom>10000)return null;
 return {left,right,top,bottom};
}
export function expandTable(body,address,value){
 const b=bounds(body.table?.source);if(!b||!String(value).trim())return;
 const col=address[0],row=Number(address.slice(1));
 if(row===b.bottom+1&&col>=b.left&&col<=b.right)b.bottom=row;
 else if(row===b.top&&col.charCodeAt(0)===b.right.charCodeAt(0)+1)b.right=col;
 else return;
 body.table.source=b.left+b.top+':'+b.right+b.bottom;
}
function matches(value,rule){
 if(rule?.operator==='contains')return String(value).toLocaleLowerCase().includes(String(rule.value).toLocaleLowerCase());
 if(rule?.operator==='greater')return typeof value==='number'&&value>rule.value;
 if(rule?.operator==='less')return typeof value==='number'&&value<rule.value;
 if(rule?.operator==='atLeast')return typeof value==='number'&&value>=rule.value;
 return String(value)===rule;
}
export function rowVisible(body,row){
 const t=body.table,b=bounds(t?.source);
 if(!b||row<=b.top||row>b.bottom)return true;
 return Object.entries(t.filters||{}).every(([col,criterion])=>{
  const v=evaluate(body.cells,col+row);
  if(Array.isArray(criterion))return criterion.includes(String(v));
  if(criterion?.rules?.length===2){
   const [first,second]=criterion.rules;
   return criterion.join==='or'?matches(v,first)||matches(v,second):matches(v,first)&&matches(v,second);
  }
  return matches(v,criterion);
 });
}
export function visibleTableValues(body){
 const range=bounds(body.table?.source),rows=[];
 if(!range)return rows;
 for(let row=range.top;row<=range.bottom;row++){
  if(!rowVisible(body,row))continue;
  const values=[];
  for(let code=range.left.charCodeAt(0);code<=range.right.charCodeAt(0);code++){
   const address=String.fromCharCode(code)+row;
   values.push(body.cells[address]?.raw?String(evaluate(body.cells,address)):'');
  }
  rows.push(values);
 }
 return rows;
}
export function sortRecords(body,col,descending,secondary){
 const b=bounds(body.table?.source);
 if(!b||col<b.left||col>b.right)return;
 const levels=[{col,descending}];
 if(secondary&&secondary.col!==col&&secondary.col>=b.left&&secondary.col<=b.right)levels.push(secondary);
 const sorted=Array.from({length:b.bottom-b.top},(_,i)=>{const row=b.top+1+i;return {row,values:levels.map(l=>evaluate(body.cells,l.col+row))}});
 const collator=new Intl.Collator('ar',{numeric:true});
 sorted.sort((a,b)=>{
  for(const [i,l] of levels.entries()){
   const x=a.values[i],y=b.values[i];if(x===y)continue;
   if(x==='')return 1;if(y==='')return -1;
   const cmp=typeof x==='number'&&typeof y==='number'?x-y:collator.compare(String(x),String(y));
   if(cmp)return l.descending?-cmp:cmp;
  }return 0;
 });
 body.table.sortLevels=levels;
 const cells={...body.cells};
 sorted.forEach(({row},i)=>{
  const dest=b.top+i+1;
  for(let k=b.left.charCodeAt(0);k<=b.right.charCodeAt(0);k++){
   const c=String.fromCharCode(k),v=body.cells[c+row];
   if(!v){delete cells[c+dest];continue;}
   const raw=v.raw?.startsWith('=')?copyFormula(v.raw,0,dest-row):v.raw;
   cells[c+dest]={...v,raw};
  }
 });body.cells=cells;
}

// Preserve the record returned by a completed lookup before clearing its filter.
export function completedLookup(body){
 const b=bounds(body.table?.source),filter=body.table?.filters;
 if(!b||b.bottom-b.top>100||Object.keys(filter||{}).length!==1||typeof filter.A!=='string')return;
 const matches=[];
 for(let r=b.top+1;r<=b.bottom;r++){
  if(rowVisible(body,r))matches.push([String(evaluate(body.cells,'A'+r)),String(evaluate(body.cells,'B'+r))]);
 }
 if(matches.length!==1||!matches[0].every(Boolean))return;
 const record=matches[0],other=(body.lookups||[]).filter(pair=>pair[0]!==record[0]);
 body.lookups=[...other,record].slice(-4);
}
