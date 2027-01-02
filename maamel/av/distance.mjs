import {pack,rate,unpack,wav} from './model.mjs';
export const positions=[['near','قريب'],['far','بعيد'],['covered','مغطى بالقماش']];
export function distancePanel(root,read,change,latest,notify){
 const panel=document.createElement('details'),heading=document.createElement('summary');
 heading.textContent='مقارنة مواضع الميكروفون';panel.append(heading);root.append(panel);
 const urls=[];
 for(const [key,label] of positions){
  const row=document.createElement('fieldset'),legend=document.createElement('legend'),save=document.createElement('button'),player=document.createElement('audio');
  legend.textContent=label;save.textContent='احتفظ بالتسجيل الحالي';player.controls=true;
  const index=urls.length;urls.push(null);
  function update(){
   if(urls[index])URL.revokeObjectURL(urls[index]);
   const pcm=unpack(read().samples?.[key]);
   player.hidden=!pcm;if(!pcm)return;
   urls[index]=URL.createObjectURL(new Blob([wav(pcm)],{type:'audio/wav'}));player.src=urls[index];
  }
  save.onclick=()=>{
   const pcm=latest();
   if(!pcm||pcm.length<rate/4)return notify('سجّل صوتًا بالميكروفون ثم أوقف التسجيل أولًا.');
   const sample=pack(pcm.slice(0,rate*3)),state=read();
   change({...state,samples:{...state.samples,[key]:sample}});update();
  };
  row.append(legend,save,player);panel.append(row);update();
 }
 const label=document.createElement('label'),notes=document.createElement('textarea');label.textContent='ما الفرق في وضوح الصوت وشدته؟';notes.value=read().distanceNotes||'';notes.maxLength=500;
 notes.oninput=()=>change({...read(),distanceNotes:notes.value});label.append(notes);panel.append(label);
 return {open(){panel.open=true;},close(){panel.querySelectorAll('audio').forEach(a=>a.pause());urls.filter(Boolean).forEach(url=>URL.revokeObjectURL(url));}};
}
