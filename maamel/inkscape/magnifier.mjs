import {el,button,field,select} from '../office-common/ui.mjs';

export function magnifier(state,selected,paint,change){
 const panel=el('details'),preview=el('div'),response=el('textarea');
 panel.append(el('summary','فحص حواف العنصر عند التكبير'));
 const scale=select('معامل التكبير',[1,2,4,8].map(n=>[String(n),n+'×']),refresh);
 scale.value='4';response.maxLength=500;response.value=state.edgeNote||'';
 response.oninput=()=>{state.edgeNote=response.value;change(structuredClone(state));};
 function refresh(){
  const obj=selected();preview.replaceChildren();
  if(!obj){preview.append(el('p','اختر عنصرًا من الصفحة.'));return;}
  const factor=Number(scale.value),ns='http://www.w3.org/2000/svg',frame=document.createElementNS(ns,'svg');
  const w=Math.max(1,obj.w/factor),h=Math.max(1,obj.h/factor);
  // Center the upper contour in the inspection window.
  frame.setAttribute('viewBox',[obj.x+(obj.w-w)/2,obj.y-h/2,w,h].join(' '));
  frame.setAttribute('width','320');frame.setAttribute('height','180');frame.setAttribute('aria-label','تفصيل الحافة عند تكبير '+factor);
  frame.append(paint(obj));preview.append(frame);
  if(factor>=4){
   const key=obj.kind==='image'?'raster':['path','rect','ellipse'].includes(obj.kind)?'vector':'';
   if(key&&!state.edgeViews?.[key]){state.edgeViews={...state.edgeViews,[key]:true};change(structuredClone(state));}
  }
 }
 panel.append(field('معامل التكبير',scale),button('افحص العنصر المحدد',refresh),preview,field('ما الفرق بين الحافتين؟',response));
 return panel;
}
