import {mazeWalls} from './maze.mjs';
const border=[[-1000,-1000,1000,-1000],[1000,-1000,1000,1000],[1000,1000,-1000,1000],[-1000,1000,-1000,-1000]];
export const encodedColumns=['01101010','10100010','00011010','00000000','00000000'];
export const transportWalls=[[-850,0,-850,800],[-850,800,-150,800],[-150,800,-150,0]];
export const redDisks=[[-650,250],[-650,540]];
export function inDepot(x,y){return Math.abs(x)<=105&&Math.abs(y+800)<=105}
export const towerWalls=[[-120,0,120,0],[120,0,120,240],[120,240,-120,240],[-120,240,-120,0]];
export function towerEye(x,y,angle){
 const castle=rayDistance(towerWalls,x,y,angle),edge=rayDistance(border,x,y,angle);
 if(castle<=200&&castle<edge)return 'castle';
 return edge<=180?'red':null;
}
export function distance(field,x,y,angle){
 const walls=field==='maze'?[...border,...mazeWalls]:field==='tower'?[...border,...towerWalls]:field==='transport'?[...border,...transportWalls]:border;
 return rayDistance(walls,x,y,angle);
}
export function rayDistance(walls,x,y,angle){
 const rad=angle*Math.PI/180,dx=Math.sin(rad),dy=Math.cos(rad);
 let nearest=Infinity;
 for(const [a,b,c,d] of walls){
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

export function marker(x,y){
 const c=Math.floor((x+1000)/250),r=Math.floor((1000-y)/250);
 const number=({'1,6':2,'1,2':3,'7,0':4,'6,7':1})[c+','+r];
 const dx=x-(c*250-875),dy=y-(875-r*250);
 return number&&Math.abs(dx)<=96&&Math.abs(dy)<=96?number:0;
}

// Training lane E: each strip occupies a band beneath the downward-facing eye.
export const laneStrips=['green','blue','red','blue','green','red'];
export function laneBlue(x,y){
 const index=Math.round((y+650)/260);
 return Math.abs(x-700)<=120&&Math.abs(y-(-650+260*index))<=42&&laneStrips[index]==='blue'?index:-1;
}
