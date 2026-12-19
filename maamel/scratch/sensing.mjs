import {paintBackdrop,paintSprite} from './stage.mjs';

const rgb=hex=>/^#[0-9a-f]{6}$/i.test(hex)?[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)):null;
const matches=(data,index,color)=>color&&data[index+3]>200&&color.every((value,k)=>Math.abs(data[index+k]-value)<=8);
export function overlapPixels(own,other,source,target){
 const from=source?rgb(source):null,to=target?rgb(target):null;
 for(let i=0;i<own.length;i+=4){
  if(own[i+3]<200||other[i+3]<200)continue;
  if(source&&!matches(own,i,from))continue;
  if(target&&!matches(other,i,to))continue;
  return true;
 }
 return false;
}
export function createSensing(scene,drawing){
 const make=()=>{const canvas=document.createElement('canvas');canvas.width=480;canvas.height=360;return canvas.getContext('2d',{willReadFrequently:true});};
 const own=make(),other=make();
 function prepare(ctx){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,480,360);ctx.translate(240,180);}
 function actor(ctx,sprite){paintSprite(ctx,'scratch',sprite.x,sprite.y,sprite.angle,1,sprite.costume??sprite.actor.costume);}
 return (sprite,sprites,block)=>{
  if(sprite.hidden)return false;prepare(own);actor(own,sprite);prepare(other);
  if(block.op!=='ifTouch')paintBackdrop(other,'scratch',scene,drawing);
  for(const candidate of sprites)if(!candidate.hidden&&candidate!==sprite&&(block.op!=='ifTouch'||block.target==='sprite'||((candidate.costume??candidate.actor.costume)===block.target||candidate.actor.costume===block.target)))actor(other,candidate);
  return overlapPixels(own.getImageData(0,0,480,360).data,other.getImageData(0,0,480,360).data,block.op==='ifColorPair'?block.source:null,block.op==='ifColor'||block.op==='ifColorPair'?block.color:null);
 };
}
