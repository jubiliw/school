import test from 'node:test';
import assert from 'node:assert/strict';
import {saveProgram,openProgram} from './programs.mjs';
import {tasks,initial,grade} from './model.mjs';
import {run} from '../scratch/runtime.mjs';
const drive=(distance,speed=50,direction='forward')=>({op:'drive',distance,speed,direction});
const steer=(left,right,distance)=>({op:'steer',left,right,distance,direction:'forward'});
const circle=(left,right)=>steer(left,right,Math.PI*2*18.5*((left+right)/2)/Math.abs(left-right));
const square=Array.from({length:4},()=>[drive(60),{op:'turn',n:90,direction:'right',speed:30}]).flat();
const corner=n=>({op:'turn',n,direction:'right',speed:30});
const loop=(n,...body)=>[{op:'repeat',n,body}];
const tone={op:'tone',hz:300,ms:100},message=text=>({op:'lcd',text}),pause=ms=>({op:'pauseMs',ms});
const polygon=(sides,name)=>[message(name),pause(3000),...loop(sides,drive(30),corner(360/sides),tone)];
const slow=n=>drive(n,25),left=n=>({...corner(n),direction:'left'});
const house=[message('السطح'),slow(40),left(120),slow(40),left(120),slow(40),left(120),message('المبنى'),corner(90),slow(60),left(90),slow(40),left(90),slow(60),corner(180),slow(60),left(90),message('الأرض'),slow(40),message('جذع الشجرة'),left(90),slow(60),corner(90),message('أوراق الشجرة'),circle(10,30)];
const sense=block=>[{op:'motorsOn',speed:40},block,{op:'motorsOff'}];
const light=lamp=>({op:'evLight',lamp,mode:'flash'});
const monitor=body=>[{op:'motorsOn',speed:30},{op:'monitor',body}];
const ring=circle(60,20);
const diamond=[corner(135),...loop(4,drive(ring.distance/Math.PI/Math.SQRT2),corner(90))];
const road=lights=>[{op:'monitor',body:[
 {op:'motorsOn',speed:30},
 ...(lights?[{op:'ifSurface',target:'#808080',body:[{op:'evLight',lamp:'green',mode:'on'}],otherwise:[light('red')]}]:[]),
 {op:'ifSurface',target:'#ffffff',body:[{...corner(90),speed:10}]},
 {op:'ifSurface',target:'#ff0000',body:[{op:'motorsOff'},pause(1000)]},
 {op:'ifRange',limit:lights?20:10,body:[corner(180)]}
]}];
const mazeScene=[
 ...[[-60,0,6,100],[60,0,6,100],[0,50,120,6],[-40,-50,40,6],[40,-50,40,6]].map(([x,y,width,height])=>({shape:'box',color:'#40aeba',x,y,width,height})),
 {shape:'area',color:'#ff0000',x:-20,y:0},{shape:'area',color:'#ffff00',x:0,y:-85}
];
const examples={'junction-map':road(true),'red-route':[{op:'motorsOn',speed:30},{op:'waitRangeAtMost',limit:30},drive(20,30),corner(90),{op:'motorsOn',speed:30},{op:'waitColor',target:'#ff0000'}],'exit-maze':[{op:'motorsOn',speed:30},{op:'waitRange',limit:44},{op:'motorsOff'},left(90),...sense({op:'waitColor',target:'#ffff00'})],'road-decisions':road(false),'road-lights':road(true),
 'nearest-parking':[drive(120),corner(90),drive(80),corner(90),drive(80),corner(90),drive(35)],
 'small-rectangle':loop(2,drive(70),corner(90),drive(40),corner(90)),
 'large-rectangle':loop(2,drive(140),corner(90),drive(80),corner(90)),
 'house-blocks':[...loop(3,drive(40,30),left(120)),corner(90),...loop(2,drive(80,30),left(90),drive(40,30),left(90))],
 'square-pattern':[corner(180),...loop(2,drive(20),corner(90),drive(20),left(90),drive(20),left(90),drive(20),corner(90))],
 'triangle-pattern':[corner(180),...loop(4,corner(45),drive(Math.sqrt(800)),left(135),drive(20),corner(90))],
 'diamond-path':diamond,'diamond-circle':[...diamond,left(45),ring],
 'backward-30':[drive(30,60,'back')],
 'draw-first-path':[drive(100),steer(10,50,60)],
 'draw-angle-path':[drive(30),{op:'turn',speed:50,direction:'right',n:45},drive(30,30,'back')],
 'draw-loop-path':[drive(30),steer(25,50,125),drive(30)],
 'compare-motors':[drive(20,30),steer(10,30,20)],
 'sense-15':[{op:'motorsOn',speed:30},{op:'waitRange',limit:15}],'sense-red':[{op:'motorsOn',speed:30},{op:'waitColor',target:'#ff0000'}],
 'stop-25':sense({op:'waitRange',limit:25}),'stop-red':sense({op:'waitColor',target:'#ff0000'}),'stop-green':[{op:'motorsOn',speed:30},{op:'waitColor',target:'#00ff00'}],'obstacle-turn':monitor([{op:'ifRange',limit:10,body:[corner(90)]}]),guard:[light('green'),...monitor([{op:'ifRange',limit:10,body:[{op:'motorsOff'},light('red')]}])],'avoid-wall':monitor([{op:'ifRange',limit:25,body:[{op:'motorsOff'},pause(1000),corner(180)]}]),'signal-brown':monitor([{op:'ifSurface',target:'#a52a2a',body:[light('red')],otherwise:[]},{op:'ifSurface',target:'#000000',body:[{op:'motorsOff'}],otherwise:[]}]),'green-signal':[{op:'motorsOn',speed:30},{op:'monitor',body:[{op:'ifSurface',target:'#00ff00',body:[light('green')],otherwise:[light('orange')]}]}],'stop-before-rock':sense({op:'waitRange',limit:20}),'stop-on-yellow':sense({op:'waitColor',target:'#ffff00'}),'house-tree':house,pentagon:polygon(5,'مضلع خماسي'),octagon:polygon(8,'مضلع ثماني'),cube:[corner(30),...loop(6,drive(40),corner(60),tone),message('اكتمل المضلع السداسي'),pause(2000),{op:'clearLCD'},...loop(2,drive(40),corner(120),drive(40),corner(60),tone),message('اكتمل المكعب')],'wheel-circle':[circle(60,28)],'loop-triangle':loop(3,drive(80),corner(120)),'loop-rectangle':loop(2,drive(100),corner(90),drive(50),corner(90)),'loop-hexagon':loop(6,drive(40),corner(60),{op:'tone',hz:300,ms:100}),return:[drive(100,30),drive(100,30,'back')],speed:[drive(50),drive(50,100)],steering:[drive(80),steer(100,40,68),steer(50,50,80),steer(65,20,50)],circle:[circle(70,20)],'two-circles':[drive(20),circle(90,15),drive(40),circle(70,25),drive(20)],square};
examples['reopen-program']=[drive(100,30)];
examples['hexagon-step-order']=loop(6,drive(40,30),corner(60));
examples['hexagon-message-order']=[message('المضلع السداسي'),pause(2000),{op:'clearLCD'},...loop(6,drive(40,30),corner(60)),tone];
examples['square-right-diagonal']=[{...corner(45),direction:'left'},...loop(4,drive(56.5,30),corner(90))];
examples['opposite-wheel-arcs']=[corner(90),steer(75,47,246),steer(47,75,246)];
for(const t of tasks)test('EV3 textbook p'+t.page+' '+t.id,()=>{const s={...initial(t.id),blocks:examples[t.id]};if(t.id==='reopen-program'){s.title='حركة';s.programs=saveProgram(s);Object.assign(s,openProgram(s,s.title));}if(t.id==='exit-maze')s.objects=mazeScene;if(t.id.endsWith('-pattern')||['small-rectangle','large-rectangle'].includes(t.id))s.trail=true;if(['guard','obstacle-turn'].includes(t.id)){s.trail=true;s.objects=['box','area','triangle','box'].map((shape,i)=>({shape,color:'#808080',x:90,y:i*30}));}if(t.id==='signal-brown')s.objects=['#a52a2a','#000000'].map((color,i)=>({shape:'area',color,x:40+40*i,y:0}));assert.equal(grade(JSON.parse(JSON.stringify(s)),t.id).score,100);assert.equal(grade(initial(),t.id).score,0);});
test('unequal speeds produce curvature, reverse restores pose, zero speed is stationary',()=>{
 const a=steer(75,25,50);const r=run({...initial(),blocks:[a,{...a,direction:'back'},drive(50,0)]},'robot');assert.ok(r.valid);assert.ok(Math.abs(r.x)+Math.abs(r.y)+Math.abs(r.angle)<1e-6);assert.ok(r.frames.some(f=>Math.abs(f.y)>20));
});
test('partial credit rejects drill with correct endpoint but wrong speeds',()=>{
 assert.equal(grade({...initial(),blocks:[drive(50,75),drive(50,75)]},'speed').score,33);
 assert.ok(grade({...initial(),blocks:square.map((b,i)=>i===1?{...b,n:70}:b)},'square').score<100);
});
import {sensors,validObjects} from './scene.mjs';
test('EV3 virtual ultrasonic, contact, surface and yaw readings respond to scene state',()=>{
 const objects=[{shape:'box',x:80,y:0,color:'#152617'},{shape:'area',x:0,y:0,color:'#ff0000'}];
 assert.equal(validObjects(objects),true);assert.deepEqual(sensors(objects,{x:0,y:0,angle:0}),{range:53,touch:false,color:'#ff0000',gyro:0});
 assert.equal(sensors(objects,{x:53,y:0,angle:0}).touch,true);assert.equal(sensors(objects,{x:0,y:0,angle:90}).range,null);
 assert.equal(sensors(objects.slice(1),{x:0,y:0,angle:0}).range,null);
 assert.equal(validObjects([{...objects[0],shape:'invalid'}]),false);
});

test('House project rejects missing geometry even with all display messages',()=>{const blocks=house.filter(b=>b.op!=='steer');assert.ok(grade({...initial(),blocks},'house-tree').score<100);});
test('resized map geometry is shared by range and colour sensors',()=>{
 const pose={x:0,y:0,angle:0};
 const world=[{shape:'disc',x:100,y:0,width:60,height:20,color:'#000000'},{shape:'areaDisc',x:10,y:0,width:40,height:10,color:'#a52a2a'}];
 assert.ok(validObjects(world));assert.equal(sensors(world,pose).range,56);assert.equal(sensors(world,pose).color,'#a52a2a');assert.equal(sensors(world,{...pose,y:12}).color,'#ffffff');
});

test('road sensors distinguish the two stopping distances',()=>{
 assert.ok(grade({...initial('road-lights'),blocks:road(false)},'road-lights').score<100);
});

test('page 393 templates require the student to correct both sensor settings',()=>{
 for(const id of ['stop-25','stop-green']){
  const state=initial(id);assert.ok(grade(state,id).score<100);
  if(id==='stop-25')state.blocks[0].body[0].limit=25;
  else state.blocks[1].target='#00ff00';
  assert.equal(grade(state,id).score,100);
 }
});
