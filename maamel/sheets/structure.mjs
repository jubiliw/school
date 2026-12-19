// Excel copies relative components while retaining absolute components and string literals.
export function copyFormula(raw,dx,dy){
 return raw.replace(/"(?:[^"]|"")*"|(?<![A-Z0-9_])(\$?)([A-Z])(\$?)([1-9]\d*)\b/gi,(match,colLock,col,rowLock,row)=>{
  if(!col)return match;
  const c=col.toUpperCase().charCodeAt(0)+(colLock?0:dx),r=Number(row)+(rowLock?0:dy);
  return c<65||c>90||r<1||r>10000?'#REF!':colLock+String.fromCharCode(c)+rowLock+r;
 });
}
// Source ranges are inclusive, including when a deleted row or column is an endpoint.
export function shiftSheet(body,axis,at,insert){
 const row=axis==='row',limit=row?10000:26,delta=insert?1:-1;
 function coordinate(ref){return row?Number(ref.slice(1)):ref.charCodeAt(0)-64;}
 function address(ref,n){return row?ref[0]+n:String.fromCharCode(64+n)+ref.slice(1);}
 function shift(n){return n<at?n:n===at&&!insert?null:n+delta;}
 function reference(ref){const n=shift(coordinate(ref));return n===null||n>limit?null:address(ref,n);}
 function span(first,last){
  let a=coordinate(first),b=coordinate(last);
  if(!insert&&a===at&&b===at)return null;
  const forward=a<=b;
  if(!insert&&a===at)a+=forward?1:-1;
  if(!insert&&b===at)b+=forward?-1:1;
  a=shift(a);b=shift(b);
  if(a>limit||b>limit)return null;
  return address(first,a)+':'+address(last,b);
 }
 function rewrite(text){
  const plain=ref=>ref.replaceAll('$','').toUpperCase();
  const flags=(ref,old)=>(old.startsWith('$')?'$':'')+ref[0]+(/\$\d/.test(old)?'$':'')+ref.slice(1);
  return text.replace(/"(?:[^"]|"")*"|(?<![A-Z0-9_])(\$?[A-Z]\$?[1-9]\d*)(?:\s*:\s*(\$?[A-Z]\$?[1-9]\d*))?\b/gi,(match,a,b)=>{
   if(!a)return match;
   const moved=b?span(plain(a),plain(b)):reference(plain(a));
   if(!moved)return '#REF!';
   return moved.split(':').map((ref,i)=>flags(ref,i?b:a)).join(':');
  });
 }
 const cells={};
 for(const [key,cell] of Object.entries(body.cells)){
  const dest=reference(key);
  if(!dest&&insert)throw Error('الإدراج يتجاوز آخر خلية مستخدمة.');
  if(dest)cells[dest]=cell.raw?.startsWith('=')?{...cell,raw:rewrite(cell.raw)}:cell;
 }
 const dimensions={};
 for(const [key,v] of Object.entries((row?body.heights:body.widths)||{})){
  const n=shift(row?Number(key):key.charCodeAt(0)-64);
  if(n!==null&&n<=limit)dimensions[row?n:String.fromCharCode(64+n)]=v;
 }
 const merges=(body.merges||[]).map(r=>rewrite(r)).filter(r=>r!=='#REF!'&&r.split(':')[0]!==r.split(':')[1]);
 const charts=(body.charts||[]).map(c=>({...c,source:rewrite(c.source)}));
 let table=body.table;
 if(table){
  const source=rewrite(table.source),filters={};
  for(const [col,v] of Object.entries(table.filters||{})){const key=row?col:reference(col+'1')?.[0];if(key)filters[key]=v;}
  table=source.includes('#REF!')?undefined:{source,filters};
 }
 return {...body,...(body.table?{table}:{}),cells,[row?'heights':'widths']:dimensions,merges,charts};
}
export function mergedRow(body,start,end){
 if(start.slice(1)!==end.slice(1)||start===end)throw Error('حدّد خليتين أو أكثر في الصف نفسه.');
 const [first,last]=[start,end].sort();
 for(const span of body.merges||[]){
  const [lo,hi]=span.split(':');
  if(lo.slice(1)===first.slice(1)&&lo[0]<=last[0]&&hi[0]>=first[0])throw Error('ألغِ الدمج السابق أولًا.');
 }
 for(let i=first.charCodeAt(0)+1;i<=last.charCodeAt(0);i++){
  if(body.cells[String.fromCharCode(i)+first.slice(1)]?.raw)throw Error('انقل القيم الأخرى قبل دمج الخلايا.');
 }
 return {...body,merges:[...(body.merges||[]),first+':'+last],cells:{...body.cells,[first]:{...body.cells[first],raw:body.cells[first]?.raw||'',align:'center'}}};
}
export function fillDown(cells,top,bottom){
 const next={...cells},first=Math.min(+top.slice(1),+bottom.slice(1)),last=Math.max(+top.slice(1),+bottom.slice(1));
 for(let c=Math.min(top.charCodeAt(0),bottom.charCodeAt(0));c<=Math.max(top.charCodeAt(0),bottom.charCodeAt(0));c++){
  const col=String.fromCharCode(c),source=cells[col+first];
  for(let row=first+1;row<=last;row++){
   const key=col+row;
   if(!source){delete next[key];continue;}
   const cell={...source};
   if(cell.raw?.startsWith('='))cell.raw=copyFormula(cell.raw,0,row-first);
   next[key]=cell;
  }
 }
 return next;
}

export function fillAcross(cells,start,end){
 const first=Math.min(start.charCodeAt(0),end.charCodeAt(0)),last=Math.max(start.charCodeAt(0),end.charCodeAt(0));
 const next={...cells};
 for(let r=Math.min(+start.slice(1),+end.slice(1));r<=Math.max(+start.slice(1),+end.slice(1));r++){
  const source=cells[String.fromCharCode(first)+r];
  for(let c=first+1;c<=last;c++){
   const addr=String.fromCharCode(c)+r;
   if(!source){delete next[addr];continue;}
   next[addr]={...source,raw:source.raw?.startsWith('=')?copyFormula(source.raw,c-first,0):source.raw};
  }
 }
 return next;
}
