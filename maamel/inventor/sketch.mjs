import {el,button} from '../office-common/ui.mjs';

export function storyboard(plan,save){
 const panel=el('section'),canvas=el('canvas'),points=plan.strokes||[];
 canvas.width=800;canvas.height=440;
 canvas.setAttribute('aria-label','لوحة رسم مخطط شاشات التطبيق');
 canvas.style.cssText='display:block;width:min(100%,800px);height:auto;background:white;border:1px solid #829992;touch-action:none';
 const context=canvas.getContext('2d');
 let drawing=null;
 function repaint(){
  context.clearRect(0,0,800,440);
  context.strokeStyle='#203c37';context.lineWidth=3;context.lineCap='round';context.lineJoin='round';
  for(const stroke of drawing?[...points,drawing]:points){
   context.beginPath();stroke.forEach(([x,y],i)=>i?context.lineTo(x,y):context.moveTo(x,y));context.stroke();
  }
 }
 function coordinate(e){const r=canvas.getBoundingClientRect();return [Math.max(0,Math.min(800,Math.round((e.clientX-r.left)*800/r.width))),Math.max(0,Math.min(440,Math.round((e.clientY-r.top)*440/r.height)))];}
 canvas.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||points.length>=64)return;
  canvas.setPointerCapture(e.pointerId);drawing=[coordinate(e)];
 };
 canvas.onpointermove=e=>{
  if(!drawing||!e.isPrimary||drawing.length>=120)return;
  const p=coordinate(e),last=drawing[drawing.length-1];
  if(Math.hypot(p[0]-last[0],p[1]-last[1])>=4){drawing.push(p);repaint();}
 };
 canvas.onpointerup=e=>{
  if(!drawing||!e.isPrimary)return;
  if(drawing.length===1)drawing.push(coordinate(e));
  points.push(drawing);drawing=null;plan.strokes=points;repaint();save();
 };
 canvas.onpointercancel=()=>{drawing=null;repaint();};
 panel.append(el('h3','مخطط الشاشات'),el('p','ارسم الشاشات ومسارات الانتقال بينها باللمس أو القلم أو الفأرة.'),canvas,button('تراجع عن آخر خط',()=>{points.pop();plan.strokes=points;repaint();save();}));
 repaint();return panel;
}
