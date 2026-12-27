import {readCSV} from '../sheets/csv.mjs';
import {el,field,button,select} from '../office-common/ui.mjs';

export function importContacts(current,cells,emailColumn,nameColumn,status,tag){
 if(emailColumn===nameColumn||!cells[emailColumn+'1']||!cells[nameColumn+'1'])throw Error('حدّد عمودين مختلفين للبريد والاسم.');
 const contacts=new Map(current.map(c=>[c.email,c]));
 const rows=new Set(Object.keys(cells).map(key=>Number(key.slice(1))).filter(r=>r>1));
 if(!rows.size)throw Error('الملف فارغ بعد صف العناوين.');
 for(const row of rows){
  const email=(cells[emailColumn+row]?.raw||'').trim().toLowerCase(),name=(cells[nameColumn+row]?.raw||'').trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!name)throw Error('راجع البريد والاسم في الصف '+row);
  contacts.set(email,{name,email,status,tag:tag.trim()});
 }
 if(contacts.size>150)throw Error('يتسع دفتر التدريب لـ150 جهة.');
 return [...contacts.values()];
}

export function audience(body,state,save,redraw){
 const file=el('input'),mapping=el('fieldset'),notice=el('output');file.type='file';file.accept='.csv,text/csv';
 function prepare(text){
  mapping.replaceChildren();notice.textContent='';
  const cells=readCSV(text),headers=Object.keys(cells).filter(k=>/^[A-Z]1$/.test(k)).map(k=>[k[0],cells[k].raw]);
  if(headers.length<2)throw Error('يحتاج الملف إلى عمود للبريد وآخر للاسم.');
  const email=select('عمود البريد',headers,()=>{}),name=select('عمود الاسم',headers,()=>{}),tag=el('input');tag.maxLength=60;
  email.value=(headers.find(([,h])=>/بريد|mail/i.test(h))||headers[0])[0];
  name.value=(headers.find(([,h])=>/اسم|name/i.test(h))||headers.find(([k])=>k!==email.value))[0];
  const status=select('حالة الاشتراك',[['pending','معلّق'],['subscribed','مشترك']],()=>{});
  mapping.append(el('legend','مطابقة الحقول'),field('عمود البريد',email),field('عمود الاسم',name),field('الحالة',status),field('وسم المجموعة',tag),button('إكمال الاستيراد',()=>{
   try{state.contacts=importContacts(state.contacts||[],cells,email.value,name.value,status.value,tag.value);save();redraw();}catch(e){notice.textContent=e.message;}
  }));
 }
 file.onchange=async()=>{try{const f=file.files[0];if(!f)return;if(f.size>100000)throw Error('اختر ملفًا دون 100 كيلوبايت.');const text=await f.text();if(file.isConnected)prepare(text);}catch(e){mapping.replaceChildren();notice.textContent=e.message;}};
 body.append(field('استيراد جهات تدريبية من CSV',file),button('استخدام ملف تدريب',()=>prepare('الاسم,البريد\nندى,nada@example.test\nسالم,salem@example.test')),mapping,notice);
 const table=el('table'),header=el('tr');for(const title of ['الاسم','البريد','الحالة','الوسم'])header.append(el('th',title));table.append(header);
 for(const c of state.contacts||[]){const row=el('tr');for(const value of [c.name,c.email,c.status==='subscribed'?'مشترك':'معلّق',c.tag])row.append(el('td',value));table.append(row);}body.append(table);
}
