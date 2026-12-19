// The visible worksheet on printed/PDF page 242, first intermediate.
const columns='BCDEFG';
const rows=[
 ['اللغة العربية',88,78,90,98,80,84],
 ['اللغة الإنجليزية',75,82,92,99,79,95],
 ['المهارات الرقمية',90,95,91,100,85,87],
 ['العلوم',92,87,90,95,86,93],
 ['الرياضيات',85,94,95,95,92,98],
 ['الدراسات الاجتماعية',93,92,96,96,90,89]
];
export function seedGradebook(cells){
 const table=[['','محمد','سعد','سلمان','عبد الله','فهد','ريان','الحد الأدنى','الحد الأقصى'],...rows,['المعدل'],['الحد الأدنى'],['الحد الأقصى'],['الدرجة']];
 table.forEach((row,i)=>row.forEach((value,j)=>{cells['ABCDEFGHI'[j]+(i+1)]={raw:String(value)};}));
}
export function gradebookChecks(cells,evaluate){
 function responds(address,refs,stat){
  if(!cells[address]?.raw?.trim().startsWith('='))return false;
  const values=refs.map(ref=>evaluate(cells,ref));
  if(!values.every(Number.isFinite))return false;
  const match=(sheet,vals)=>Math.abs(evaluate(sheet,address)-stat(...vals))<1e-8;
  if(!match(cells,values))return false;
  return refs.every((ref,i)=>{
   const change=stat===Math.min?Math.min(...values)-1:Math.max(...values)+1;
   const next=[...values];next[i]=change;
   return match({...cells,[ref]:{raw:String(change)}},next);
  });
 }
 const checks=[];
 for(let row=2;row<=7;row++){
  const refs=[...columns].map(c=>c+row);
  checks.push([responds('H'+row,refs,Math.min),'أدنى درجة في '+rows[row-2][0]],[responds('I'+row,refs,Math.max),'أعلى درجة في '+rows[row-2][0]]);
 }
 for(const c of columns){
  const refs=rows.map((_,i)=>c+(i+2));
  for(const [row,stat,label] of [[8,(...ns)=>ns.reduce((a,b)=>a+b,0)/ns.length,'المعدل'],[9,Math.min,'الحد الأدنى'],[10,Math.max,'الحد الأقصى']]){
   checks.push([responds(c+row,refs,stat),label+' في '+c+row]);
  }
  const addr=c+'11',works=cells[addr]?.raw?.trim().startsWith('=')&&[89,90,91].every(n=>evaluate({...cells,[c+'8']:{raw:String(n)}},addr)===(n>=90?'أ':'ب'));
  checks.push([works,'التقدير عند حد 90 في '+addr]);
 }
 return checks;
}
