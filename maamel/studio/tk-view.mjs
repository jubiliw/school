export function showTk(canvas,events){
 const ctx=canvas.getContext('2d');
 for(const [kind,coords,fill,outline,width,dash] of events){
  if(kind==='bind')continue;
  if(kind==='title'){canvas.setAttribute('aria-label',coords);canvas.title=coords;continue;}
  if(kind==='canvas'){
   canvas.width=coords;canvas.height=fill;ctx.fillStyle=outline;ctx.fillRect(0,0,canvas.width,canvas.height);continue;
  }
  const [x,y,x2,y2]=coords;
  ctx.save();ctx.beginPath();
  if(kind==='rectangle')ctx.rect(x,y,x2-x,y2-y);
  else if(kind==='oval')ctx.ellipse((x+x2)/2,(y+y2)/2,Math.abs(x2-x)/2,Math.abs(y2-y)/2,0,0,Math.PI*2);
  else{
   ctx.moveTo(x,y);for(let i=2;i<coords.length;i+=2)ctx.lineTo(coords[i],coords[i+1]);
   if(kind==='polygon')ctx.closePath();
  }
  if(kind!=='line'&&fill){ctx.fillStyle=fill;ctx.fill();}
  const stroke=kind==='line'?fill:outline;
  if(stroke&&width>0){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.setLineDash(Array.isArray(dash)?dash:[dash,dash]);ctx.stroke();}
  ctx.restore();
 }
}
