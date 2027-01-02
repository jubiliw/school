import {day} from './model.mjs';
const iso=d=>new Date(d*86400000).toISOString().slice(0,10);

export function chartImage(project,spans){
 const canvas=document.createElement('canvas');
 const deadlines=project.rows.map(r=>day(r.deadline)).filter(Number.isFinite);
 const scheduled=[...spans.values()],first=Math.min(...scheduled.map(s=>s.start),...deadlines);
 const last=Math.max(first+1,...scheduled.map(s=>s.end),...deadlines);
 const x=d=>810-750*(d-first)/(last-first);
 canvas.width=1200;canvas.height=112+project.rows.length*62;
 const ctx=canvas.getContext('2d');
 ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);
 function text(value,right,y,width,small=false){
  ctx.direction='rtl';ctx.textAlign='right';ctx.font=(small?'15':'19')+'px sans-serif';ctx.fillStyle='#203436';ctx.fillText(value,right,y,width);
 }
 text(project.name,1180,31,340);
 text('◆ معلم رئيس     | موعد نهائي     ▬ تقدم المهمة',808,31,740,true);
 text(iso(first),810,63,150,true);text(iso(last),155,63,150,true);
 ctx.strokeStyle='#aebfc2';ctx.beginPath();ctx.moveTo(60,72);ctx.lineTo(810,72);ctx.stroke();
 project.rows.forEach((r,i)=>{
  const span=spans.get(r.id),y=102+i*62,from=x(span.start),to=x(span.end);
  text(r.name,1180,y,340);
  const people=[...new Set([r.owner,...(r.resources||[]).map(a=>a.name)].filter(Boolean))];
  text(people.join('، ')+'   '+(r.progress||0)+'٪',1180,y+21,340,true);
  ctx.fillStyle='#17786f';
  if(r.milestone){ctx.beginPath();ctx.moveTo(from,y-14);ctx.lineTo(from+8,y-6);ctx.lineTo(from,y+2);ctx.lineTo(from-8,y-6);ctx.closePath();ctx.fill();}
  else{
   const width=Math.max(2,from-to);ctx.fillRect(from-width,y-13,width,14);
   const done=width*Math.max(0,Math.min(100,r.progress||0))/100;
   ctx.fillStyle='#152e4d';ctx.fillRect(from-done,y-9,done,6);
  }
  const due=day(r.deadline);
  if(Number.isFinite(due)){ctx.fillStyle='#a33c19';ctx.fillRect(x(due)-1,y-18,3,25);}
  const details=[iso(span.start)];if(!r.milestone)details.push(iso(Math.max(span.start,span.end-1)));
  if(Number.isFinite(due))details.push('الموعد النهائي '+iso(due));
  text(details.join(' · '),810,y+23,750,true);
 });
 return canvas;
}
