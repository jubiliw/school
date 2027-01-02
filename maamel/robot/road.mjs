import {assess,run} from '../scratch/runtime.mjs';

export function roadScene(){
 return [
  {shape:'area',color:'#808080',x:0,y:0,width:270,height:40},
  {shape:'area',color:'#808080',x:75,y:75,width:35,height:150},
  {shape:'area',color:'#ffffff',x:75,y:0,width:4,height:4},
  {shape:'area',color:'#ff0000',x:75,y:70,width:35,height:8},
  {shape:'disc',color:'#705849',x:75,y:130}
 ];
}

export const mapStart={x:-162,y:-84};
export function junctionMap(){
 const area=(x,y,width,height,color='#808080')=>({shape:'area',x,y,width,height,color});
 const corners=[[144,-84],[144,96],[-108,96],[-108,12],[12,12]];
 return [
  area(-9,-84,330,22),area(144,6,22,202),area(18,96,274,22),
  area(-108,54,22,106),area(-48,12,142,22),area(12,-30,22,130),
  area(-162,-84,24,24,'#00ff00'),
  ...corners.map(([x,y])=>area(x,y,4,4,'#ffffff')),
  area(-3,-84,4,20,'#ff0000'),area(27,-84,4,20,'#ff0000'),
  area(12,-69,20,4,'#ff0000'),area(12,30,20,4,'#ff0000'),
  {shape:'triangle',color:'#99552e',x:12,y:65,width:24,height:28}
 ];
}

export function gradeRoad(state,lights,checkMap=false){
 const limit=lights?20:10;
 function probe(color,range){
  const objects=[{shape:'area',color,x:0,y:0}];
  if(range!==undefined)objects.push({shape:'box',color:'#705849',x:range+27,y:0});
  const result=run({...state,x:0,y:0,objects},'robot');
  const loop=result.trace.find(entry=>entry.op==='monitor');
  if(!result.valid||!loop)return [];
  return result.trace.slice(result.trace.indexOf(loop)+1,loop.firstCycleEnd);
 }
 const grey=probe('#808080'),white=probe('#ffffff'),red=probe('#ff0000');
 const close=probe('#808080',limit),far=probe('#808080',limit+1);
 const turn=(trace,degrees,speed)=>trace.some(e=>e.op==='turn'&&e.direction==='right'&&e.speed===speed&&Math.abs(e.toAngle-e.angle-degrees)<0.01);
 const stop=red.findIndex(e=>e.op==='motorsOff');
 const checks=[
  ['قيادة مستمرة بسرعة ٣٠٪ على الطريق',grey.some(e=>e.op==='motorsOn'&&e.speed===30)&&!grey.some(e=>['turn','motorsOff'].includes(e.op))],
  ['انعطاف يمينًا ٩٠ درجة على الأبيض',turn(white,90,10)&&!turn(grey,90,10)],
  ['التوقف على الأحمر لمدة ثانية',stop>=0&&red.slice(stop+1).some(e=>e.op==='pauseMs'&&e.end-e.start===1000)&&!grey.some(e=>e.op==='motorsOff')],
  ['انعطاف يمينًا ١٨٠ درجة عند مسافة العائق المحددة',turn(close,180,30)&&!turn(far,180,30)]
 ];
 if(lights){
  const lamp=trace=>trace.filter(e=>e.op==='evLight').at(-1);
  checks.push(['الضوء الأخضر المستمر على الرمادي',lamp(grey)?.lamp==='green'&&lamp(grey).mode==='on'],['الوميض الأحمر خارج الرمادي',[red,white].every(t=>lamp(t)?.lamp==='red'&&lamp(t).mode==='flash')]);
 }
 if(checkMap){
  const world=run(state,'robot');
  const hasStart=state.objects?.some(o=>o.shape==='area'&&o.color==='#00ff00'&&Math.abs(o.x-state.x)<=o.width/2&&Math.abs(o.y-state.y)<=o.height/2);
  checks.push(['الانطلاق من المربع الأخضر',hasStart&&world.frames.length>0],['السير على الطريق والتوقف عند التقاطع',world.valid&&world.trace.some(e=>e.op==='evLight'&&e.lamp==='green')&&world.trace.some(e=>e.op==='motorsOff'&&e.x>world.origin.x+20)]);
 }
 return assess(checks);
}
