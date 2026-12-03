export function showTurtle(canvas,events){
 const g=canvas.getContext('2d'),items=[],cursors=new Map();
 for(const event of events){
  const [kind,id]=event;
  if(kind==='reset'){for(let i=items.length-1;i>=0;i--)if(items[i][1]===id)items.splice(i,1);}
  else if(kind==='cursor')cursors.set(id,event);
  else items.push(event);
 }
 const points=[];
 for(const [kind,,x,y,a,b] of [...items,...cursors.values()]){
  if(kind==='fill'){for(const p of x)points.push(p);}
  else{points.push([x,y]);if(kind==='line')points.push([a,b]);}
 }
 const bound=points.reduce((v,[x,y])=>Math.max(v,Math.abs(x)/280,Math.abs(y)/180),1);
 g.setTransform(1,0,0,1,0,0);g.fillStyle='white';g.fillRect(0,0,600,400);g.translate(300,200);g.scale(1/bound,1/bound);
 for(const [kind,,x,y,a,b,color,width,pointSize] of items){
  if(kind==='line'){g.strokeStyle=color;g.lineWidth=Math.min(80,Math.max(1,width));g.beginPath();g.moveTo(x,-y);g.lineTo(a,-b);g.stroke();}
  if(kind==='fill'){g.fillStyle=y;g.beginPath();x.forEach(([px,py],i)=>i?g.lineTo(px,-py):g.moveTo(px,-py));g.closePath();g.fill();}
  if(kind==='text'){g.save();g.fillStyle=b;g.textAlign=['left','center','right'].includes(color)?color:'left';g.font=(Math.min(80,Math.abs(Number(pointSize))||12))+'px '+(width||'Arial');g.fillText(a,x,-y);g.restore();}
 }
 for(const [,,x,y,heading,shape,size,color,visible] of cursors.values()){
  if(!visible)continue;g.save();g.translate(x,-y);g.rotate(-heading*Math.PI/180);const n=Math.max(.2,Math.min(12,size));g.scale(n,n);g.fillStyle=color;g.beginPath();
  if(shape==='circle')g.arc(0,0,6,0,2*Math.PI);else if(shape==='square')g.rect(-5,-5,10,10);else if(shape==='turtle'){g.ellipse(0,0,8,5,0,0,2*Math.PI);g.moveTo(11,0);g.arc(8,0,3,0,2*Math.PI);}else{g.moveTo(9,0);g.lineTo(-6,-5);g.lineTo(-6,5);g.closePath();}g.fill();g.restore();
 }
}
