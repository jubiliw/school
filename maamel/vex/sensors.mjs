import {mazeWalls} from './maze.mjs';
const border=[[-1000,-1000,1000,-1000],[1000,-1000,1000,1000],[1000,1000,-1000,1000],[-1000,1000,-1000,-1000]];
export const encodedColumns=['01101010','10100010','00011010','00000000','00000000'];
export function distance(field,x,y,angle){
 const rad=angle*Math.PI/180,dx=Math.sin(rad),dy=Math.cos(rad);
 let nearest=Infinity;
 for(const [a,b,c,d] of field==='maze'?[...border,...mazeWalls]:border){
  const vertical=a===c,component=vertical?dx:dy;
  if(Math.abs(component)<1e-9)continue;
  const t=((vertical?a:b)-(vertical?x:y))/component;
  const cross=vertical?y+dy*t:x+dx*t;
  if(t>=0&&cross>=Math.min(vertical?b:a,vertical?d:c)-1e-7&&cross<=Math.max(vertical?b:a,vertical?d:c)+1e-7)nearest=Math.min(nearest,t);
 }
 return nearest;
}
export function floorBit(x,y){
 const c=Math.round((x+700)/400),r=Math.round((y+700)/200);
 return c>=0&&c<5&&r>=0&&r<8&&Math.abs(x-(-700+400*c))<92&&Math.abs(y-(-700+200*r))<72?encodedColumns[c][r]:null;
}
export function drawEncoded(ctx,px,py){
 for(const [c,bits] of encodedColumns.entries())for(const [r,bit] of [...bits].entries()){
  const x=px(-700+400*c),y=py(-700+200*r);
  ctx.fillStyle=bit==='1'?'#157245':'#194470';ctx.fillRect(x-22,y-15,44,30);ctx.fillStyle='white';ctx.fillText(bit,x-3,y+4);
 }
}
