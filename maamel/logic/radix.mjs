const examples=[{base:2,value:'1101'},{base:10,value:'85'},{base:16,value:'3F8'}];
const columns=[[2,'ثنائي'],[10,'عشري'],[16,'ستة عشري']];
const digits={2:/^[01]+$/,10:/^[0-9]+$/,16:/^[0-9a-f]+$/i};
export function conversionChecks(entries={}){
 return examples.flatMap(({value,base},row)=>columns.filter(([b])=>b!==base).map(([b,label])=>{
  const text=String(entries[row+'-'+b]??'').trim();
  return [digits[b].test(text)&&parseInt(text,b)===parseInt(value,base),'تحويل '+value+' إلى '+label];
 }));
}
export function conversionTable(state,changed){
 const table=document.createElement('table');table.createCaption().textContent='جدول تمثيل الأعداد';
 const head=table.createTHead().insertRow();
 for(const [,name] of columns){const th=document.createElement('th');th.scope='col';th.textContent=name;head.append(th);}
 examples.forEach(({base,value},i)=>{
  const row=table.insertRow();
  for(const [b,label] of columns){
   const cell=row.insertCell();cell.dir='ltr';
   if(b===base){cell.textContent=value;continue;}
   const input=document.createElement('input'),key=i+'-'+b;input.maxLength=16;input.size=12;
   input.setAttribute('aria-label',value+' إلى '+label);input.value=state.entries?.[key]??'';
   input.oninput=()=>{(state.entries||={})[key]=input.value;changed();};cell.append(input);
  }
 });return table;
}
