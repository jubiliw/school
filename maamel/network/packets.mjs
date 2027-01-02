import {el,field,button,select} from '../office-common/ui.mjs';
import {result} from '../office-common/model.mjs';

export function packets(text,size){
 const characters=Array.from(text);
 if(characters.length>160||!Number.isInteger(size)||size<1||size>32)return [];
 const parts=[];
 for(let i=0;i<characters.length;i+=size)parts.push({sequence:parts.length+1,payload:characters.slice(i,i+size).join('')});
 return parts;
}
export function gradePackets(record){
 const parts=packets(typeof record?.message==='string'?record.message:'',record?.size);
 const order=record?.order;
 const sent=parts.length>1&&Array.isArray(order)&&order.length===parts.length&&new Set(order).size===parts.length&&order.every(n=>Number.isInteger(n)&&n>=1&&n<=parts.length);
 return result([[sent,'إرسال رسالة في أكثر من حزمة'],[sent&&record.protocol==='SMTP','اختيار بروتوكول البريد'],[sent&&record.assembled===true&&order.every((n,i)=>n===i+1),'إعادة ترتيب الأجزاء وتجميع الرسالة']]);
}
export function packetPanel(state,change){
 const box=el('details'),summary=el('summary','إرسال الحزم وإعادة تجميعها'),display=el('section');box.open=!!state.packetTask;
 const r=state.packet??={message:'',size:4,protocol:'HTTP',order:[]};
 const save=()=>change(structuredClone(state));
 const reset=()=>{r.order=[];r.assembled=false;save();draw();};
 const input=el('input');input.maxLength=160;input.value=r.message;input.oninput=()=>{r.message=input.value;reset()};
 const size=select('طول الجزء',[2,4,8,16].map(n=>[n,n]),v=>{r.size=Number(v);reset()});size.value=r.size;
 const protocol=select('البروتوكول',['HTTP','FTP','SMTP'].map(v=>[v,v]),v=>{r.protocol=v;reset()});protocol.value=r.protocol;
 box.append(summary,field('نص الرسالة',input),field('عدد الأحرف في الجزء التدريبي',size),field('البروتوكول',protocol),button('إرسال داخل المحاكي',()=>{
  r.order=packets(r.message,r.size).map(p=>p.sequence).reverse();r.assembled=false;save();draw();
 }),display);
 function draw(){
  display.replaceChildren();if(!r.order?.length)return;
  const parts=packets(r.message,r.size);if(parts.length!==r.order.length)return;
  const table=el('table'),headers=table.createTHead().insertRow();
  for(const title of ['المرسل ← المستلم','البروتوكول','رقم الحزمة','الحمولة','الذيل','ترتيب الاستلام'])headers.append(el('th',title));
  for(const [i,n] of r.order.entries()){
   const row=table.insertRow();for(const value of ['جهاز ١ ← جهاز ٢',r.protocol,n,parts[n-1]?.payload,'نهاية الحزمة'])row.insertCell().textContent=value;
   const up=button('تقديم الحزمة '+n,()=>{[r.order[i-1],r.order[i]]=[r.order[i],r.order[i-1]];r.assembled=false;save();draw()});up.disabled=i===0;row.insertCell().append(up);
  }
  const output=el('output');display.append(table,button('تجميع الرسالة',()=>{r.assembled=r.order.every((n,i)=>n===i+1);save();output.textContent=r.assembled?r.message:'راجع أرقام الحزم ورتبها تصاعديًا.'}),output);
  if(r.assembled)output.textContent=r.message;
 }
 draw();return box;
}
