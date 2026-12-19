const start=[-190,-120],junction=[-70,-120],crossing=[-70,-40],entry=[-150,-40],bay=[-150,-75];
const route=[start,junction,crossing,entry,bay];
export const parkingStart={x:start[0],y:start[1]};
export function paintParking(c){
 c.save();c.fillStyle='#dfefdc';c.fillRect(-240,-180,480,360);
 c.lineWidth=28;c.lineJoin='round';c.lineCap='round';c.strokeStyle='#818c90';
 const road=points=>{c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();};
 road(route);road([[-230,-40],[225,-40]]);road([junction,[-70,132],[80,132],[80,95]]);
 c.font='bold 18px sans-serif';c.textAlign='center';
 for(const [x,y] of [bay,[80,95]]){c.fillStyle='#205e89';c.fillRect(x-14,y-13,28,26);c.fillStyle='white';c.fillText('P',x,y+6);}
 c.restore();
}
export function parkingChecks(state,result){
 const near=(p,q,r)=>Math.hypot(p.x-q[0],p.y-q[1])<=r;
 const positions=[result.origin,...result.frames];
 let checkpoint=0,onRoad=true;
 const onRoute=(x,y)=>route.slice(1).some(([x2,y2],i)=>{
  const [x1,y1]=route[i],dx=x2-x1,dy=y2-y1;
  const t=Math.max(0,Math.min(1,((x-x1)*dx+(y-y1)*dy)/(dx*dx+dy*dy)));
  return Math.hypot(x-x1-t*dx,y-y1-t*dy)<=14;
 });
 for(let i=0;i<positions.length;i++){
  const a=positions[Math.max(i-1,0)],b=positions[i],steps=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/5));
  for(let j=1;j<=steps;j++){
   const p={x:a.x+(b.x-a.x)*j/steps,y:a.y+(b.y-a.y)*j/steps};
   if(checkpoint<route.length&&near(p,route[checkpoint],12))checkpoint++;
   if(!onRoute(p.x,p.y))onRoad=false;
  }
 }
 return [['الانطلاق من بداية طريق المواقف',state.scene==='parking'&&near(result.origin,start,10)],['اتباع الطريق عبر المنعطفات',onRoad&&checkpoint>=4],['الوقوف داخل الموقف الأقرب',onRoad&&checkpoint===5&&near(result,bay,11)]];
}
