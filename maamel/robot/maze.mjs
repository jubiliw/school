import {assess} from '../scratch/runtime.mjs';
import {sensors,validObjects} from './scene.mjs';

export function gradeMaze(state,result){
 const objects=state.objects??[];
 if(!validObjects(objects))return assess([['خريطة قابلة للتشغيل',false]]);
 const walls=objects.filter(o=>o.shape==='box'&&!['#ff0000','#ffff00'].includes(o.color));
 const wide=walls.filter(o=>o.width>2*o.height);
 const tall=walls.filter(o=>o.height>2*o.width);
 const yellow=objects.find(o=>o.shape==='area'&&o.color.toLowerCase()==='#ffff00');
 const red=objects.find(o=>o.shape==='area'&&o.color.toLowerCase()==='#ff0000');
 const inside=(p,l,r,b)=>p&&p.x>l.x&&p.x<r.x&&p.y>Math.max(l.y-l.height/2,r.y-r.height/2)&&p.y<b.y;
 let enclosure=false;
 for(const l of tall)for(const r of tall)for(const b of wide){
  if(r.x-l.x<30||Math.abs(b.y-l.y-l.height/2)>12||Math.abs(b.y-r.y-r.height/2)>12)continue;
  if(Math.abs(b.x-b.width/2-l.x)>14||Math.abs(b.x+b.width/2-r.x)>14)continue;
  const top=wide.filter(w=>w!==b&&Math.abs(w.y-(l.y-l.height/2))<12);
  const gap=top.some(a=>Math.abs(a.x-a.width/2-l.x)<14&&top.some(z=>Math.abs(z.x+z.width/2-r.x)<14&&z.x-z.width/2-a.x-a.width/2>12));
  if(gap&&inside(result.origin,l,r,b)&&inside(red,l,r,b)&&yellow&&!inside(yellow,l,r,b))enclosure=true;
 }
 let clear=true,previous=result.origin;
 for(const frame of result.frames){
  const length=Math.hypot(frame.x-previous.x,frame.y-previous.y);
  const steps=Math.max(1,Math.ceil(length/2));
  for(let i=1;i<=steps;i++){
   const x=previous.x+(frame.x-previous.x)*i/steps,y=previous.y+(frame.y-previous.y)*i/steps;
   if(walls.some(w=>Math.abs(x-w.x)<=w.width/2&&Math.abs(y-w.y)<=w.height/2))clear=false;
  }
  previous=frame;
 }
 const stopped=result.trace.filter(e=>e.op==='motorsOff').at(-1);
 const atYellow=!!stopped&&sensors(objects,result).color==='#ffff00'&&Math.hypot(result.x-stopped.x,result.y-stopped.y)<0.01;
 const travelled=result.frames.some(f=>Math.hypot(f.x-result.origin.x,f.y-result.origin.y)>10);
 return assess([['متاهة بجدران وفتحة خروج ومنطقتين داخلها وخارجها',enclosure],['استشعار عائق أثناء السير',result.trace.some(e=>e.op==='waitRange'&&e.reached||e.op==='ifRange'&&e.condition)],['اكتشاف اللون الأصفر',result.trace.some(e=>e.op==='waitColor'&&e.target==='#ffff00'&&e.reached||e.op==='ifSurface'&&e.condition&&sensors(objects,e).color==='#ffff00')],['الخروج دون اختراق الجدران والتوقف على الأصفر',result.valid&&enclosure&&clear&&travelled&&atYellow]]);
}
