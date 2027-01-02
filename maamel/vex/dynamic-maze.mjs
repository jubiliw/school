// A four-by-four spanning tree with one opening at the northern boundary.
export const dynamicStart=[-375,-375];
export function mazeLayout(seed=0){
 let random=(Number(seed)>>>0)+1;
 const key=(a,b)=>Math.min(a,b)+':'+Math.max(a,b);
 const seen=new Set([0]),stack=[0],openings=new Set();
 while(stack.length){
  const cell=stack.at(-1),col=cell%4,row=Math.floor(cell/4);
  const options=[[col-1,row],[col+1,row],[col,row-1],[col,row+1]]
   .filter(([x,y])=>x>=0&&x<4&&y>=0&&y<4)
   .map(([x,y])=>y*4+x).filter(n=>!seen.has(n));
  if(!options.length){stack.pop();continue;}
  random=(Math.imul(random,1664525)+1013904223)>>>0;
  const next=options[Math.floor(random/4294967296*options.length)];
  openings.add(key(cell,next));stack.push(next);seen.add(next);
 }
 const walls=[[-500,-500,500,-500],[-500,-500,-500,500],[500,-500,500,500],[-500,500,250,500]];
 for(let cell=0;cell<16;cell++){
  const col=cell%4,row=Math.floor(cell/4),x=-500+col*250,y=-500+row*250;
  if(col<3&&!openings.has(key(cell,cell+1)))walls.push([x+250,y,x+250,y+250]);
  if(row<3&&!openings.has(key(cell,cell+4)))walls.push([x,y+250,x+250,y+250]);
 }
 return walls;
}
export function drawDynamic(ctx,px,py,seed){
 ctx.fillStyle='#fff9df';ctx.fillRect(px(-500),py(500),250,250);
 ctx.strokeStyle='#e2c971';ctx.lineWidth=1;
 for(let i=-250;i<=250;i+=250){ctx.beginPath();ctx.moveTo(px(i),py(500));ctx.lineTo(px(i),py(-500));ctx.moveTo(px(-500),py(i));ctx.lineTo(px(500),py(i));ctx.stroke();}
 ctx.strokeStyle='#695342';ctx.lineWidth=3;
 for(const [a,b,c,d] of mazeLayout(seed)){ctx.beginPath();ctx.moveTo(px(a),py(b));ctx.lineTo(px(c),py(d));ctx.stroke();}
 ctx.fillStyle='#177052';ctx.fillText('المخرج',px(305),py(540));
}
