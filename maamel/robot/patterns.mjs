// Fifth-grade p407. The baseline can be drawn forwards, backwards or in sections.
export function patternChecks(trace,origin,trail,triangles){
 const drawn=trace.filter(e=>e.op!=='turn'&&Math.hypot(e.toX-e.x,e.toY-e.y)>.1);
 const line=(x,y,toX,toY)=>({x,y,toX,toY});
 const required=[];
 for(let i=0;i<(triangles?4:2);i++){
  const x=triangles?-20*i:-20-40*i;
  if(triangles)required.push(line(x,0,x-20,-20));
  else required.push(line(x,0,x,-20),line(x,-20,x-20,-20));
  required.push(line(x-20,-20,x-20,0));
 }
 const baseline=line(0,0,-80,0);
 const distance=(p,x,y)=>{
  const dx=p.toX-p.x,dy=p.toY-p.y;
  const t=Math.max(0,Math.min(1,((x-p.x)*dx+(y-p.y)*dy)/(dx*dx+dy*dy)));
  return Math.hypot(x-p.x-t*dx,y-p.y-t*dy);
 };
 const covered=(segment,others)=>{
  const steps=Math.ceil(Math.hypot(segment.toX-segment.x,segment.toY-segment.y)/2);
  for(let i=0;i<=steps;i++){
   const t=i/steps,x=segment.x+t*(segment.toX-segment.x),y=segment.y+t*(segment.toY-segment.y);
   if(!others.some(p=>distance(p,x,y)<1))return false;
  }
  return true;
 };
 const straight=drawn.filter(e=>e.left===e.right);
 return [['بدء الرسم من الأصل وتشغيل المسار',origin.x===0&&origin.y===0&&trail===true],
  ['اكتمال الأضلاع في مواقعها',required.every(segment=>covered(segment,straight))],
  ['حصر الحركة في النمط المطلوب',straight.length>0&&straight.length===drawn.length&&straight.every(segment=>covered(segment,[baseline,...required]))]];
}
