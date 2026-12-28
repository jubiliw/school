import {drawBackground} from './backdrop.mjs';
import {paintParking} from '../robot/parking.mjs';
import {paintScene} from '../robot/scene.mjs';
const TAU=2*Math.PI;
const circle=(c,x,y,r,fill)=>{c.beginPath();c.arc(x,y,r,0,TAU);fill?c.fill():c.stroke();};
const path=(c,points,fill=false)=>{c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(fill)c.fill();else c.stroke();};
export function paintBackdrop(c,kind,scene,drawing) {
 if(scene==='drawing'){drawBackground(c,drawing);return;}
 const colors={plain:'#fff',grid:'#f1f7f6',grass:'#d1eff9',castle:'#f5ddbd',basketball:'#dda96a',football:'#319469',space:'#172953'};
 c.fillStyle=colors[scene]||'#fff';c.fillRect(-240,-180,480,360);
 c.lineWidth=2;c.strokeStyle='#fffa';
 if(scene==='hen-maze'){
  c.fillStyle='#397a41';c.fillRect(-240,-180,480,360);
  c.strokeStyle='#182d20';c.lineWidth=5;
  for(const wall of [[[-175,-180],[-175,-100],[-90,-100]],[[-60,-180],[-60,-130],[50,-130],[50,0]],[[140,-180],[140,-72],[220,-72]],[[-240,-15],[-120,-15],[-120,90],[-45,90],[-45,180]],[[0,38],[96,38],[96,120],[178,120]],[[165,0],[240,0]]])path(c,wall);
 }
 if(scene==='rays'){c.fillStyle='#fff5b4';c.fillRect(-240,-180,480,360);c.fillStyle='#ffe988';for(let i=0;i<12;i++){const a=i*TAU/12;path(c,[[0,0],[400*Math.cos(a),400*Math.sin(a)],[400*Math.cos(a+.22),400*Math.sin(a+.22)]],true);}}
 if(scene==='tunnel'){
  c.fillStyle='#19486b';c.fillRect(-240,-180,480,360);c.strokeStyle='#8ccdd1';
  for(const zoom of [1,.73,.5,.32])c.strokeRect(-235*zoom,-175*zoom,470*zoom,350*zoom);
  for(const [x,y] of [[-235,-175],[235,-175],[-235,175],[235,175]])path(c,[[x,y],[x*.32,y*.32]]);
  c.fillStyle='#172943';c.fillRect(-74,-54,148,108);
 }
 if(scene==='night-city'){
  c.fillStyle='#253357';c.fillRect(-240,-180,480,360);
  for(let i=0;i<35;i++){c.fillStyle='#ffefc9';circle(c,(i*67)%480-240,(i*41)%110-172,1.3,true);}
  for(let i=0;i<12;i++){
   const x=-240+40*i,top=-90+(i*23)%100;
   c.fillStyle=i%2?'#424c72':'#52648a';c.fillRect(x,top,37,130-top);
   c.fillStyle='#fee8a9';for(let y=top+10;y<110;y+=20)for(let dx=6;dx<32;dx+=12)c.fillRect(x+dx,y,6,8);
  }
  c.fillStyle='#697589';c.fillRect(-240,120,480,60);
 }
 if(scene==='spaceship'){c.fillStyle='#447969';c.fillRect(-240,-180,480,360);c.fillStyle='#173657';c.beginPath();c.ellipse(0,-50,165,90,0,0,TAU);c.fill();for(let i=0;i<24;i++){c.fillStyle='#f5ce6a';circle(c,(i*23)%205-103,(i*13)%75-90,2,true);}c.fillStyle='#254d46';c.fillRect(-200,90,400,49);}
 if(scene==='space'){for(let i=0;i<90;i++){c.fillStyle=i%3?'white':'#ffd680';circle(c,(i*263%479)-240,(i*197%357)-180,(i%3+1)*.65,true);}c.fillStyle='#8587cc';circle(c,-135,-86,28,true);c.strokeStyle='#d1c3ef';c.beginPath();c.ellipse(-135,-86,42,9,-.3,0,TAU);c.stroke();}
 if(scene==='grass'){c.fillStyle='#72b986';c.beginPath();c.ellipse(100,160,310,110,0,0,TAU);c.fill();c.fillStyle='#437f68';c.beginPath();c.ellipse(-160,180,300,80,0,0,TAU);c.fill();}
 if(scene==='light'){c.fillStyle='#ffe4bb';c.fillRect(-240,-180,480,360);c.fillStyle='#fff';circle(c,0,0,135,true);}
 if(scene==='sea'){
  const water=c.createLinearGradient(0,-180,0,180);water.addColorStop(0,'#278ac0');water.addColorStop(1,'#10496b');c.fillStyle=water;c.fillRect(-240,-180,480,360);
  c.fillStyle='#dbc58e';c.fillRect(-240,148,480,32);c.strokeStyle='#68ad80';c.lineWidth=5;
  for(let i=0;i<22;i++){const x=i*47%470-235;path(c,[[x,150],[x+6,139],[x-2,124-i%9],[x+4,110-i%15]]);}
 }
 if(scene==='farm'){
  c.fillStyle='#bce9f3';c.fillRect(-240,-180,480,360);c.fillStyle='#eebd70';c.fillRect(-240,-25,480,205);
  c.fillStyle='#ba6040';c.fillRect(-175,-52,82,74);c.fillStyle='#753c30';path(c,[[-185,-52],[-136,-95],[-82,-52]],true);c.fillRect(-148,-20,23,42);
  c.fillStyle='#a47742';for(let x=62;x<235;x+=26)c.fillRect(x,-42,5,32);c.fillRect(62,-36,161,4);
  for(let i=0;i<24;i++){c.fillStyle='#a16f29';circle(c,(i*17)%54-14,16+(i*13)%17,1.6,true);}
 }
 if(scene==='castle'){c.fillStyle='#9d6958';for(let i=-2;i<3;i++){c.fillRect(i*70,30,55,150);path(c,[[i*70-5,30],[i*70+27,-20],[i*70+60,30]],true);}}
 if(scene==='basketball'||scene==='football'){
  if(scene==='football'){for(let i=-240;i<240;i+=80){c.fillStyle='#ffffff0e';c.fillRect(i,-180,40,360);}}
  c.strokeRect(-218,-150,436,300);path(c,[[0,-150],[0,150]]);circle(c,0,0,42,false);
  for(const side of [-1,1]){c.save();c.scale(side,1);c.strokeRect(155,-68,63,136);if(scene==='basketball'){c.beginPath();c.arc(218,0,110,Math.PI/2,3*Math.PI/2);c.stroke();}c.restore();}
 }
 if(scene==='blue-sky'){c.fillStyle='#d5f3fc';c.fillRect(-240,-180,480,360);}
 if(scene==='xy'){
  c.fillStyle='white';c.fillRect(-240,-180,480,360);c.strokeStyle='#d9e5ea';c.lineWidth=1;
  for(let x=-240;x<=240;x+=20)path(c,[[x,-180],[x,180]]);
  for(let y=-180;y<=180;y+=20)path(c,[[-240,y],[240,y]]);
  c.strokeStyle='#587286';path(c,[[-240,0],[240,0]]);path(c,[[0,-180],[0,180]]);
  c.fillStyle='#334c60';c.font='10px sans-serif';for(const n of [-100,0,100]){c.fillText(String(n),n+2,12);if(n)c.fillText(String(n),4,-n-2);}
 }
 if(kind==='robot'&&scene==='grid'){c.strokeStyle='#8eb5ab45';c.lineWidth=.8;for(let x=-240;x<=240;x+=20)path(c,[[x,-180],[x,180]]);for(let y=-180;y<=180;y+=20)path(c,[[-240,y],[240,y]]);}
}
export function paintSprite(c,kind,x,y,angle,scale=1,costume){
 c.save();c.translate(x,y);c.scale(scale,scale);c.rotate(angle*Math.PI/180);c.lineJoin='round';
 if(kind==='robot'){
  c.fillStyle='#293a45';c.fillRect(-14,-13,25,5);c.fillRect(-14,8,25,5);
  c.fillStyle='#ffbc53';c.fillRect(-15,-8,30,16);c.fillStyle='#344950';c.fillRect(-7,-6,12,12);
  c.fillStyle='#f1fffa';circle(c,12,-4,2,true);circle(c,12,4,2,true);
 }else if(['gobo-a','gobo-b','gobo-c'].includes(costume)){
  c.fillStyle='#f5b743';c.beginPath();c.ellipse(0,0,16,14,0,0,TAU);c.fill();
  path(c,[[-12,-7],[-12,-22],[-3,-13],[3,-20],[8,-11]],true);
  c.fillStyle='#4e3731';circle(c,6,-4,2,true);circle(c,-4,-4,2,true);
  if(costume==='gobo-b')circle(c,2,5,4,true);
  else{c.strokeStyle='#4e3731';path(c,[[-3,5],[2,costume==='gobo-c'?7:5],[7,4]]);}
 }else if(costume==='flying-bird'){
  c.fillStyle='#4a89af';circle(c,0,0,11,true);circle(c,10,-6,8,true);
  path(c,[[-6,-3],[-22,-14],[-15,1],[-4,6]],true);
  c.fillStyle='#e4a744';path(c,[[16,-7],[25,-5],[16,-3]],true);c.fillStyle='#243442';circle(c,12,-8,1.5,true);
 }else if(costume==='tree-obstacle'){
  c.fillStyle='#906343';c.fillRect(-5,-8,10,42);c.fillStyle='#387953';
  for(const [x,y,r] of [[-9,-8,12],[10,-8,13],[0,-21,14]])circle(c,x,y,r,true);
 }else if(costume==='diver'){
  c.fillStyle='#304863';c.fillRect(-14,-5,24,11);c.fillStyle='#ecc296';circle(c,13,-3,8,true);c.fillStyle='#88d6da';c.fillRect(9,-7,12,5);
  c.fillStyle='#e5b245';c.fillRect(-10,-12,17,6);c.strokeStyle='#327783';c.lineWidth=4;path(c,[[-12,1],[-22,-5],[-29,-3]]);path(c,[[-12,4],[-21,10],[-29,9]]);
 }else if(costume==='key-blue'||costume==='key-tilt'){
  if(costume==='key-tilt')c.rotate(.3);c.strokeStyle='#af7a09';c.lineWidth=4;circle(c,-9,0,6,false);path(c,[[-2,0],[17,0],[17,6]]);path(c,[[10,0],[10,5]]);
 }else if(['rocket-a','rocket-b'].includes(costume)){
  c.rotate(costume==='rocket-a'?-.12:.12);c.fillStyle='#ffaf42';path(c,[[-16,-4],[-30,0],[-16,4]],true);
  c.fillStyle='#bf466a';path(c,[[-13,-6],[-20,-16],[0,-8],[9,0],[0,8],[-20,16],[-13,6]],true);
  c.fillStyle='#c5d9ed';c.beginPath();c.ellipse(0,0,21,9,0,0,TAU);c.fill();c.fillStyle='#286993';circle(c,9,0,5,true);
 }else if(['cloud-a','cloud-b'].includes(costume)){
  c.fillStyle=costume==='cloud-a'?'#fafaff':'#e8edf7';for(const [cx,cy,r] of [[-17,1,9],[-4,-3,14],[12,-1,11],[21,3,7]])circle(c,cx,cy,r,true);
 }else if(['building-a','building-b'].includes(costume)){
  const h=costume==='building-a'?78:56;c.fillStyle='#508e99';c.fillRect(-16,-h/2,32,h);c.fillStyle='#cbf5e9';for(let y=-h/2+5;y<h/2-4;y+=10)for(let x=-12;x<13;x+=9)c.fillRect(x,y,5,5);
 }else if(costume==='star'){
  c.fillStyle='#ffc42b';path(c,Array.from({length:10},(_,i)=>{const t=i*Math.PI/5-Math.PI/2,r=i%2?7:15;return [r*Math.cos(t),r*Math.sin(t)];}),true);
 }else if(costume==='egg'){
  c.fillStyle='#fff0c7';c.beginPath();c.ellipse(0,0,9,14,0,0,TAU);c.fill();
 }else if(costume==='bowl'){
  c.fillStyle='#af5d2e';c.beginPath();c.ellipse(0,0,20,13,0,0,Math.PI);c.fill();c.fillStyle='#783f26';c.fillRect(-20,-2,40,4);
 }else if(costume==='glove'){
  c.fillStyle='#c25371';c.fillRect(-13,-4,26,23);for(let i=0;i<4;i++){c.beginPath();c.ellipse(-10+i*7,-13,4,14-i%2*3,0,0,TAU);c.fill();}c.beginPath();c.ellipse(17,2,5,12,.7,0,TAU);c.fill();c.strokeStyle='#743c52';c.lineWidth=2;c.strokeRect(-10,10,20,8);
 }else if(costume==='ball-a'){
  c.fillStyle='#f0a948';circle(c,0,0,14,true);c.strokeStyle='#aa6435';c.lineWidth=2;path(c,[[-13,0],[13,0]]);circle(c,0,0,14,false);
 }else if(costume==='cat2'){
  c.fillStyle='#e8a14c';c.beginPath();c.ellipse(0,0,19,11,0,0,TAU);c.fill();circle(c,16,0,10,true);path(c,[[10,-6],[10,-15],[18,-8]],true);path(c,[[19,-7],[26,-12],[25,-1]],true);c.strokeStyle='#9d602f';c.lineWidth=4;path(c,[[-17,0],[-26,-3],[-29,-12]]);c.fillStyle='#263743';circle(c,20,-3,1.7,true);circle(c,20,3,1.7,true);
 }else if(costume==='greenButton'){
  c.fillStyle='#50ad65';circle(c,0,0,19,true);c.strokeStyle='#286f44';c.lineWidth=3;circle(c,0,0,16,false);c.fillStyle='#e4f7ce';path(c,[[-5,-8],[9,0],[-5,8]],true);
 }else if(costume==='mouse1'){
  c.fillStyle='#919ca7';c.beginPath();c.ellipse(0,0,18,11,0,0,TAU);c.fill();circle(c,8,-9,7,true);c.fillStyle='#efb6bd';circle(c,8,-9,4,true);c.fillStyle='#263743';circle(c,13,-2,2,true);c.strokeStyle='#d599a3';c.lineWidth=3;path(c,[[-17,0],[-25,5],[-30,0]]);
 }else if(costume==='soccer'){
  c.fillStyle='#fff6dc';circle(c,0,0,13,true);c.fillStyle='#263a3d';for(let i=0;i<5;i++)circle(c,8*Math.cos(i*TAU/5),8*Math.sin(i*TAU/5),3.5,true);circle(c,0,0,4,true);
 }else if(['ben-a','ben-b','giga-a','giga-b'].includes(costume)){
  const giga=costume.startsWith('giga');
  c.fillStyle=giga?'#bc4f68':'#cf4942';c.fillRect(-7,-1,14,16);c.fillStyle=giga?'#f7d9ce':'#855331';circle(c,0,-9,10,true);
  c.strokeStyle='#283a42';c.lineWidth=4;path(c,[[-4,13],[-8,23]]);path(c,[[4,13],[costume==='ben-b'?18:8, costume==='ben-b'?12:23]]);
  c.fillStyle='#263743';circle(c,-3,-11,1.2,true);circle(c,3,-11,1.2,true);
  if(costume==='giga-b')circle(c,0,-5,3,true);else{c.lineWidth=1;path(c,[[-3,-5],[3,-5]]);}
 }else if(['greenBottle','blueBottle','purpleBottle'].includes(costume)){
  c.fillStyle='#b9dcd7';path(c,[[-4,-23],[4,-23],[4,-10],[11,18],[-11,18],[-4,-10]],true);
  c.fillStyle=({greenBottle:'#70c657',blueBottle:'#459bc9',purpleBottle:'#7653aa'})[costume];
  path(c,[[-6,-2],[6,-2],[9,15],[-9,15]],true);
  c.fillStyle='#eaf6f0';c.fillRect(-5,-24,10,4);
 }else if(costume==='pico'||costume==='nano'){
  c.fillStyle=costume==='pico'?'#c86242':'#687c90';c.fillRect(-8,0,16,16);c.fillRect(-9,12,5,9);c.fillRect(4,12,5,9);circle(c,0,-7,14,true);
  c.fillStyle='#e4f6ed';c.beginPath();c.ellipse(0,-7,10,7,0,0,TAU);c.fill();c.fillStyle='#374957';circle(c,3,-7,1.7,true);circle(c,-3,-7,1.7,true);
 }else if(['beachBall','baseball','basketBall'].includes(costume)){
  c.fillStyle=costume==='basketBall'?'#e69245':'#fff6dc';circle(c,0,0,13,true);c.strokeStyle='#835751';circle(c,0,0,13,false);
  if(costume==='beachBall'){for(let i=0;i<4;i++){c.fillStyle=['#c84c44','#478bba','#e6b543','#51a977'][i];circle(c,7*Math.cos(i*Math.PI/2),7*Math.sin(i*Math.PI/2),4,true);}}
  else{c.beginPath();c.ellipse(0,0,6,13,.4,0,TAU);c.stroke();}
 }else if(['blueBalloon','yellowBalloon','purpleBalloon'].includes(costume)){
  c.fillStyle=({blueBalloon:'#279bd2',yellowBalloon:'#f2ac18',purpleBalloon:'#9160b5'})[costume];
  c.beginPath();c.ellipse(0,-4,12,16,0,0,TAU);c.fill();path(c,[[0,10],[-2,15],[2,15]],true);c.strokeStyle='#806f70';c.lineWidth=1;
  c.beginPath();c.moveTo(0,15);c.bezierCurveTo(7,20,-6,24,1,29);c.stroke();
 }else if(['fish','fish-swim','puffer','jelly','jelly-pulse'].includes(costume)){
  if(costume==='fish-swim'){c.scale(1,.84);costume='fish';}if(costume==='jelly-pulse'){c.scale(1.12,.8);costume='jelly';}
  c.fillStyle=costume==='fish'?'#ff8945':costume==='jelly'?'#e996b4':'#f6c974';
  if(costume==='jelly'){
   c.beginPath();c.arc(0,1,13,Math.PI,TAU);c.fill();c.strokeStyle='#ebaac8';c.lineWidth=2;
   for(let x=-10;x<11;x+=5){c.beginPath();c.moveTo(x,0);c.bezierCurveTo(x-8,6,x+8,12,x-1,19);c.stroke();}
  }else{
   path(c,[[-8,0],[-21,-8],[-19,9]],true);
   if(costume==='puffer'){for(let i=0;i<12;i++){c.save();c.rotate(i*TAU/12);path(c,[[10,-2],[17,0],[11,3]],true);c.restore();}circle(c,0,0,13,true);}
   else{c.beginPath();c.ellipse(0,0,15,9,0,0,TAU);c.fill();c.fillStyle='white';c.fillRect(-4,-8,3,16);}
   c.fillStyle='#253946';circle(c,8,-3,1.8,true);
  }
 }else if(costume==='hen-c'||costume==='hen-d'){
  const peck=costume==='hen-d',hx=peck?18:12,hy=peck?9:-13;
  c.strokeStyle='#b87829';c.lineWidth=2;for(const lx of [-6,4])path(c,[[lx,4],[lx,14],[lx+4,14]]);
  c.fillStyle='#fff1ce';path(c,[[-8,0],[-25,-15],[-19,2],[-9,7]],true);c.beginPath();c.ellipse(-2,1,15,10,0,0,TAU);c.fill();
  circle(c,hx,hy,8,true);c.fillStyle='#b94539';circle(c,hx,hy-8,3,true);
  c.fillStyle='#db9d35';path(c,[[hx+6,hy],[hx+14,hy+3],[hx+6,hy+4]],true);c.fillStyle='#392d29';circle(c,hx+3,hy-2,1.4,true);
 }else{
  c.strokeStyle='#98512b';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(-9,3);c.bezierCurveTo(-24,-12,-23,12,-28,3);c.stroke();
  c.fillStyle=({slate:'#82939b',sand:'#dabe87'})[costume]||'#e69256';c.beginPath();c.ellipse(-3,3,13,9,0,0,TAU);c.fill();
  path(c,[[0,-6],[1,-20],[9,-14],[16,-19],[19,-6]],true);circle(c,10,-5,11,true);
  c.fillStyle='#fff3da';c.beginPath();c.ellipse(13,-2,7,4,0,0,TAU);c.fill();c.fillStyle='#283941';circle(c,11,-7,1.3,true);circle(c,17,-7,1.3,true);
  c.strokeStyle='#98512b';c.lineWidth=3;
  if(costume==='orange-walk'){path(c,[[-7,6],[-3,13],[0,13]]);path(c,[[3,7],[1,13],[-2,13]]);}
  else{path(c,[[-7,6],[-9,13],[-12,13]]);path(c,[[3,7],[6,13],[10,13]]);}
 }
 c.restore();
}
export function renderStage(canvas,state,kind,result,t=0,onPose,layer=false){
 const c=canvas.getContext('2d');if(!c)return;
 c.save();c.scale(canvas.width/480,canvas.height/360);c.translate(240,180);if(!layer)paintBackdrop(c,kind,state.scene,state.drawing);
 const origin=result?.origin??{x:state.x||0,y:state.y||0,angle:0};
 const frames=result?.frames||[];
 const scale=kind==='robot'&&frames.length?Math.min(1,220/Math.max(220,...frames.map(p=>Math.abs(p.x))),155/Math.max(155,...frames.map(p=>Math.abs(p.y)))):1;
 c.scale(scale,scale);if(kind==='robot'){if(state.scene==='parking')paintParking(c);paintScene(c,state.objects);}c.lineCap='round';let end=origin;
 for(const f of frames){
  if(f.time<=t){end=f;continue;}
  // A pause between motions must leave the sprite at its last pose.
  const motionStart=f.startTime??end.time??0;
  const k=t<=motionStart?0:(t-motionStart)/(f.time-motionStart||1);
  end={x:end.x+(f.x-end.x)*k,y:end.y+(f.y-end.y)*k,angle:end.angle+(f.angle-end.angle)*k};break;
 }
 for(const dot of result?.dots||[])if(dot.time<=t){
  c.fillStyle='hsl('+dot.color*3.6+' 78% 43%)';c.beginPath();c.arc(dot.x,dot.y,dot.width/2,0,2*Math.PI);c.fill();
 }
 for(const l of ((kind==='robot'&&state.trail===false)?[]:(result?.segments||[]))){
  if((l.start??l.time)>t)continue;
  const k=l.time<=t?1:(t-l.start)/(l.time-l.start||1);
  c.strokeStyle=kind==='robot'?'#1e4248':'hsl('+l.color*3.6+' 78% 43%)';c.lineWidth=kind==='robot'?2:l.width;path(c,[[l.from.x,l.from.y],[l.from.x+(l.to.x-l.from.x)*k,l.from.y+(l.to.y-l.from.y)*k]]);
 }
 for(const s of result?.stamps||[])if(s.time<=t)paintSprite(c,kind,s.x,s.y,s.angle,1,s.costume??state.costume);
 if(!result?.hidden)paintSprite(c,kind,end.x,end.y,end.angle,1,result?.trace?.findLast(e=>e.op==='costume'&&e.start<=t)?.costume??state.costume);c.restore();onPose?.(end);
 let text=result?.trace?.find(e=>e.op==='say'&&t>=e.start&&t<e.end)?.text||'';
 if(!layer&&kind==='scratch')for(const [i,actor] of (state.others??[]).entries()){
  const speech=renderStage(canvas,actor,kind,result?.others?.[i],t,null,true);if(speech)text+=(text?' · ':'')+speech;
 }
 return text;
}
export function playSound(ctx,name){
 if(!ctx||ctx.state!=='running')return;
 const table={cat:[760,380,'sine'],bird:[1100,2400,'sine'],bounce:[145,48,'triangle'],door:[300,90,'sawtooth']};
 const [from,to,wave]=table[name]||table.cat;
 const osc=ctx.createOscillator(),gain=ctx.createGain(),at=ctx.currentTime;osc.type=wave;osc.frequency.setValueAtTime(from,at);osc.frequency.exponentialRampToValueAtTime(to,at+.19);gain.gain.setValueAtTime(.06,at);gain.gain.exponentialRampToValueAtTime(.001,at+.23);osc.connect(gain);gain.connect(ctx.destination);osc.start(at);osc.stop(at+.25);
}
