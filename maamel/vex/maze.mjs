// Page 390. Grid vertices are counted from the upper-left corner.
const segments=[
 [0,1,2,1],[2,1,2,3],[1,2,1,3],[1,3,2,3],[2,2,3,2],
 [3,0,3,1],[3,1,6,1],[6,1,6,2],[7,0,7,1],
 [4,2,7,2],[7,2,7,5],[4,2,4,3],[3,3,4,3],
 [0,4,1,4],[1,4,1,7],[1,5,2,5],[1,7,2,7],[2,6,2,7],
 [2,4,3,4],[3,4,3,5],[3,5,4,5],[4,4,4,6],
 [5,3,5,5],[5,3,6,3],[6,3,6,6],[4,6,8,6],
 [5,6,5,7],[3,6,3,8],[4,7,4,8],[6,7,6,8],[6,7,7,7]
];
export const mazeWalls=segments.map(([x1,y1,x2,y2])=>[x1*250-1000,1000-y1*250,x2*250-1000,1000-y2*250]);
export function crossesWall([x,y],[u,v]){
 const eps=.00001;
 return mazeWalls.some(([a,b,c,d])=>{
  const vertical=a===c,start=vertical?x:y,finish=vertical?u:v,line=vertical?a:b;
  const min=Math.min(vertical?b:a,vertical?d:c),max=Math.max(vertical?b:a,vertical?d:c);
  const other=vertical?y:x,last=vertical?v:u;
  if(Math.abs(finish-start)<eps)return Math.abs(start-line)<eps&&Math.max(other,last)>=min-eps&&Math.min(other,last)<=max+eps;
  const t=(line-start)/(finish-start),p=other+t*(last-other);
  return t>=-eps&&t<=1+eps&&p>=min-eps&&p<=max+eps;
 });
}
export const mazeStart=[125,-875];
export function drawMaze(ctx,px,py){
 ctx.fillStyle='#f6f5e9';ctx.fillRect(0,0,500,500);
 ctx.strokeStyle='#d5cbb2';ctx.lineWidth=1;
 for(let i=0;i<=8;i++){const d=i*62.5;ctx.beginPath();ctx.moveTo(d,0);ctx.lineTo(d,500);ctx.moveTo(0,d);ctx.lineTo(500,d);ctx.stroke();}
 ctx.strokeStyle='#a54d39';ctx.lineWidth=3;ctx.strokeRect(1,1,498,498);
 for(const [a,b,c,d] of mazeWalls){ctx.beginPath();ctx.moveTo(px(a),py(b));ctx.lineTo(px(c),py(d));ctx.stroke();}
 for(const [col,row,n] of [[1,6,2],[1,2,3],[7,0,4],[6,7,1]]){
  ctx.fillStyle='#258345';ctx.fillRect(col*62.5+7,row*62.5+7,48,48);
  ctx.fillStyle='white';ctx.font='bold 19px sans-serif';ctx.fillText(String(n),col*62.5+25,row*62.5+37);
 }
 ctx.textAlign='center';ctx.font='bold 20px sans-serif';
 for(const [col,row,label] of [[0,0,'C'],[5,3,'D'],[0,4,'B'],[3,7,'A'],[4,7,'بدء']]){
  ctx.fillStyle=label==='بدء'?'#287548':'#286b9c';ctx.fillText(label,(col+.5)*62.5,(row+.5)*62.5+6);
 }
 ctx.textAlign='start';
}
