import {el,button,field,select} from '../office-common/ui.mjs';

export function guideTools(sheet,page,save){
 const panel=el('div'),rows=el('div'),position=el('input'),message=el('output');
 const axis=select('اتجاه الدليل',[['x','رأسي'],['y','أفقي']],limits);
 position.type='number';position.min=0;position.step=.1;position.value=20;
 function limits(){position.max=axis.value==='x'?210:297;}
 function add(axis,mm){
  const guides=page().guides??=[];
  if(guides.length>=30||guides.some(g=>g.axis===axis&&g.mm===mm))return;
  guides.push({axis,mm});save();refresh();
 }
 function ruler(direction,label){
  const n=el('button',label);n.type='button';n.style.touchAction='none';
  n.onpointerdown=e=>{if(e.button===0)n.setPointerCapture(e.pointerId);};
  n.onpointerup=e=>{
   if(!n.hasPointerCapture(e.pointerId))return;
   const r=sheet.getBoundingClientRect();
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return;
   const pos=direction==='x'?(e.clientX-r.left)*210/r.width:(e.clientY-r.top)*297/r.height;
   add(direction,Math.round(pos*10)/10);
  };return n;
 }
 function refresh(){rows.replaceChildren();for(const g of page().guides||[])rows.append(button('حذف دليل '+(g.axis==='x'?'رأسي':'أفقي')+' '+g.mm+' مم',()=>{
  page().guides=page().guides.filter(v=>v!==g);save();refresh();
 }));}
 limits();panel.append(ruler('x','اسحب من المسطرة لدليل رأسي'),ruler('y','اسحب من المسطرة لدليل أفقي'),field('اتجاه الدليل',axis),field('موضع الدليل (مم)',position),button('إضافة دليل',()=>{
  if(!position.checkValidity()||!Number.isFinite(position.valueAsNumber)){message.textContent='أدخل موضعًا داخل الصفحة.';return;}
  message.textContent='';add(axis.value,position.valueAsNumber);
 }),rows,message);
 return {panel,refresh};
}

export function paintGuides(sheet,guides){
 for(const {axis,mm} of guides||[]){
  const n=el('div');n.dataset.guide=axis;n.style.cssText='position:absolute;pointer-events:none;z-index:2';
  if(axis==='x'){n.style.left=mm/210*100+'%';n.style.top=0;n.style.bottom=0;n.style.borderLeft='1px dashed #148282';}
  else{n.style.top=mm/297*100+'%';n.style.left=0;n.style.right=0;n.style.borderTop='1px dashed #148282';}sheet.append(n);
 }
}
