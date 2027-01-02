export const physicalAddresses=[123,124,125,126,127,534,535,536,537,538,539,876,877,878,879,880];
export const available=physicalAddresses.filter(address=>![123,126,535,536,878,880].includes(address));
export function validMapping(mapping,index){
 const address=mapping?.[index];
 return available.includes(address)&&mapping.filter(value=>value===address).length===1&&(index!==0||address===124);
}
export function drawMemory(body,mapping,change,h){
 const rows=Array.from({length:10},(_,i)=>i===0?124:mapping?.[i]??null);
 const table=h('table'),output=h('output');
 body.append(h('h3','ترجمة عناوين الذاكرة'),h('p','اربط كل عنوان منطقي بموقع متاح مختلف. يوضح الصف الأول التعيين المعطى في الكتاب.'),table,output);
 const head=h('tr');head.append(h('th','العنوان المنطقي'),h('th','العنوان الفيزيائي'));table.append(head);
 const refresh=()=>{output.textContent='العناوين المعيّنة دون تعارض: '+rows.filter((_,i)=>validMapping(rows,i)).length+' / 10';};
 rows.forEach((value,i)=>{
  const row=h('tr'),cell=h('td'),picker=h('select');picker.setAttribute('aria-label','العنوان الفيزيائي المقابل لـ LA '+i);
  picker.add(new Option('اختر عنوانًا',''));
  for(const address of physicalAddresses){
   const usable=available.includes(address),choice=new Option(address+(usable?'':' · غير متاح'),String(address));choice.disabled=!usable;picker.add(choice);
  }
  picker.value=value===null?'':String(value);picker.disabled=i===0;
  picker.onchange=()=>{rows[i]=picker.value?Number(picker.value):null;change([...rows]);refresh();};
  cell.append(picker);row.append(h('th','LA '+i),cell);table.append(row);
 });refresh();
}
