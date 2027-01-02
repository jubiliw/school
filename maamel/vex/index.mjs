import {sensorPanel} from './sensor-review.mjs';
import {routePanel} from './route-rules.mjs';
import {codeView} from './code-view.mjs';
import {drawCamera} from './camera.mjs';
import {benchReadings,markers,referenceMarker} from './sensor-bench.mjs';
import {drawEncoded,laneStrips,redDisks,transportWalls} from './sensors.mjs';
import {dynamicStart,drawDynamic} from './dynamic-maze.mjs';
import {mazeStart,drawMaze} from './maze.mjs';
import {initial,commands,execute,routeDisks} from './model.mjs';
import {el,button,field,select} from '../office-common/ui.mjs';
export function mount(host,input,onChange,task){
 const state=structuredClone(input||initial()),root=el('section'),bar=el('div'),panels=el('div'),palette=el('aside'),script=el('section'),board=el('section'),canvas=el('canvas'),out=el('output');
 let timer,version=0,lastTrace=[],lastMessage='';
 const scene=el('canvas'),oriented=el('canvas');
 scene.width=scene.height=500;oriented.width=oriented.height=1000;
 const camera=select('الكاميرا',[['top','الكاميرا العلوية'],['chase','كاميرا التتبع'],['first','كاميرا الشخص الأول']],mode=>{
  state.camera=mode;onChange(structuredClone(state));draw(lastTrace,lastMessage);
 });
 camera.value=state.camera||'top';
 root.dir='rtl';panels.style.cssText='display:flex;flex-wrap:wrap;gap:1rem';palette.style.cssText='display:grid;align-content:start;gap:.25rem;flex:1 1 9rem';
 script.style.flex='2 1 16rem';board.style.flex='2 1 17rem';canvas.width=500;canvas.height=500;canvas.style.width='100%';canvas.setAttribute('aria-label','ساحة الروبوت');
 routePanel(root,state.routeRules,r=>{state.routeRules=structuredClone(r);onChange(structuredClone(state));},['route-rules','route-counter'].includes(task));
 sensorPanel(root,state,onChange,task==='sensor-program-review');
 root.append(bar,panels);panels.append(palette,script,board);board.append(canvas,out);host.replaceChildren(root);
 const monitor=el('details'),values=el('pre');monitor.append(el('summary','مراقبة المتغيرات'),values);board.append(monitor);
 const viewer=el('details'),code=el('pre');code.dir='ltr';viewer.append(el('summary','عارض كود بايثون'),code);board.append(viewer);
 let stepped=null,stepIndex=0;
 function stop(){clearTimeout(timer);version++;stepped=null;stepIndex=0;}
 function step(){
  if(!stepped||stepIndex>=stepped.trace.length){stop();stepped=execute(state);}
  stepIndex=Math.min(stepIndex+1,stepped.trace.length);
  const trace=stepped.trace.slice(0,stepIndex),current=new Map();
  for(const change of stepped.changes||[]){if(change.frame>stepIndex)break;current.set(change.name,change.value);}
  values.textContent=Array.from(current,([name,value])=>name+' = '+value).join('\n');
  draw(trace,stepIndex===stepped.trace.length?[...stepped.messages,stepped.error].filter(Boolean).join(' · '):'الحركة '+stepIndex);
  if(task==='review-step-run'&&stepIndex){
   state.steppedActions=trace.map(m=>[m.op,m.v]);
   onChange(structuredClone(state));
  }
 }
 function save(){delete state.steppedActions;code.textContent=codeView(state.blocks);stop();onChange(structuredClone(state));draw([]);values.textContent=''}
 const name=el('input');name.maxLength=80;name.value=state.name;name.oninput=()=>{state.name=name.value;save()};
 const playground=select('ساحة اللعب',[['grid','شبكة خريطة'],['bench','منصة المستشعرين'],['art','قماش الفن'],['encoded','رسالة مشفرة'],['lineE','كاشف الخطوط E'],['disk','متاهة القرص'],['colors','مسار الألوان'],['transport','ساحة نقل القرصين'],['tower','ساحة القلعة التدريبية'],['maze','جدار المتاهة'],['dynamic','متاهة متغيرة']],v=>{state.field=v;save()});playground.value=state.field;
 const regenerate=button('متاهة جديدة',()=>{state.mazeSeed=((Number(state.mazeSeed)||0)+1)>>>0;save();});
 const readings=el('output');
 function showReadings(){
  readings.textContent=Array.from(camera.options).flatMap(option=>{
   const reading=state.cameraReadings?.[option.value];
   return reading?[option.text+' (X '+reading.x+'، Y '+reading.y+')']:[];
  }).join(' · ');
 }
 const recordCamera=button('سجّل قراءة الكاميرا',()=>{
  const point=lastTrace.at(-1)?.to;
  if(!point){readings.textContent='شغّل مسار الروبوت أولًا.';return;}
  state.cameraReadings={...state.cameraReadings,[camera.value]:{field:state.field,x:Math.round(point[0]),y:Math.round(point[1])}};
  onChange(structuredClone(state));showReadings();
 });
 showReadings();bar.append(regenerate,recordCamera,readings);
 bar.append(field('الكاميرا',camera),field('اسم المشروع',name),field('ساحة اللعب',playground),button('تشغيل',play),button('تنفيذ الحركة التالية',step),button('إيقاف',stop),button('إعادة ضبط',()=>{stop();draw([]);values.textContent=''}));
 const custom=el('div');palette.prepend(custom);
 function customPalette(){
  custom.replaceChildren();const names=new Set(state.blocks.filter(b=>b.op==='define'&&b.name).map(b=>b.name));
  if(names.size)custom.append(el('strong','لبناتي'));
  for(const name of names)custom.append(button('استدعِ '+name,()=>insert('call',state.blocks.length,{name})));
 }
 function insert(op,index,props={}){if(state.blocks.length>=160)return;state.blocks.splice(index,0,{op,value:commands[op][1]??'',...props});save();render()}
 for(const [op,[title]] of Object.entries(commands)){
  const b=button(title,()=>insert(op,state.blocks.length));b.draggable=true;b.ondragstart=e=>e.dataTransfer.setData('text/plain',op);palette.append(b);
 }
 function render(){
  customPalette();script.replaceChildren(el('h3','عند بدء التشغيل'));
  function drop(node,i){node.ondragover=e=>e.preventDefault();node.ondrop=e=>{e.preventDefault();e.stopPropagation();const op=e.dataTransfer.getData('text/plain');if(Object.hasOwn(commands,op))insert(op,i)}}
  drop(script,state.blocks.length);
  state.blocks.forEach((b,i)=>{
   const row=el('div'),[label,def]=commands[b.op];row.style.cssText='padding:.35rem;margin:.15rem;background:#e0eefb;border-inline-start:4px solid #2767a0';row.append(el('span',label));drop(row,i);
   if(['set','change','distance','distanceInches','define','call'].includes(b.op)){
    const label=['set','change','distance','distanceInches'].includes(b.op)?'اسم المتغير':'اسم اللبنة';
    const inp=el('input');inp.placeholder=label;inp.setAttribute('aria-label',label);inp.maxLength=32;inp.value=b.name||'';inp.oninput=()=>{b.name=inp.value.trim();if(b.op==='define')customPalette();save();};row.append(inp);
    if(b.op==='define'){const param=el('input');param.placeholder='معامل اختياري';param.setAttribute('aria-label','اسم المعامل');param.maxLength=32;param.value=b.param||'';param.oninput=()=>{b.param=param.value.trim();save();};row.append(param);}
   }
   if(b.op==='ifEye'){
    const colors=select(label,[['green','أخضر'],['blue','أزرق'],['red','أحمر'],...(state.field==='tower'?[['castle','القلعة']]:[])],v=>{b.value=v;save()});colors.value=b.value;row.append(colors);
   }else if(b.op==='penWidth'){
    const widths=select('عرض خط القلم',[['extraThin','نحيف للغاية'],['thin','نحيف'],['medium','متوسط'],['wide','عريض'],['extraWide','عريض للغاية']],v=>{b.value=v;save()});widths.value=b.value;row.append(widths);
   }else if(def!==undefined){const val=el('input');val.type=b.op==='color'?'color':'text';val.style.width='5rem';val.value=b.value;val.maxLength=120;val.setAttribute('aria-label',label);val.oninput=()=>{b.value=val.value;save()};row.append(val)}
   for(const [title,d] of [['أعلى',-1],['أسفل',1]]){const j=i+d,btn=button(title,()=>{[state.blocks[i],state.blocks[j]]=[state.blocks[j],state.blocks[i]];save();render()});btn.disabled=j<0||j>=state.blocks.length;row.append(btn)}
   row.append(button('حذف',()=>{state.blocks.splice(i,1);save();render()}));script.append(row);
  });
 }
 function draw(trace,message=''){
  regenerate.hidden=state.field!=='dynamic';lastTrace=trace;lastMessage=message;
  const ctx=scene.getContext('2d'),px=n=>250+n/4,py=n=>250-n/4,origin=['grid','colors'].includes(state.field)?-900:0;
  ctx.fillStyle='#fff';ctx.fillRect(0,0,500,500);ctx.strokeStyle='#ccd4d9';ctx.lineWidth=1;ctx.strokeRect(0,0,500,500);
  if(state.field==='grid')for(let i=0;i<=500;i+=50){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,500);ctx.moveTo(0,i);ctx.lineTo(500,i);ctx.stroke()}
  if(state.field==='transport'){
   ctx.fillStyle='#ffdad7';ctx.fillRect(px(-105),py(-695),52.5,52.5);
   ctx.strokeStyle='#56514e';ctx.lineWidth=4;
   for(const [a,b,c,d] of transportWalls){ctx.beginPath();ctx.moveTo(px(a),py(b));ctx.lineTo(px(c),py(d));ctx.stroke();}
   for(const [x,y] of trace.findLast(m=>m.freight)?.freight||redDisks){ctx.fillStyle='#b52431';ctx.beginPath();ctx.arc(px(x),py(y),8,0,2*Math.PI);ctx.fill();}
  }
  if(state.field==='bench'){
   ctx.fillStyle='#395969';ctx.fillRect(px(referenceMarker[0])-6,py(referenceMarker[1])-6,12,12);
   for(const m of markers){ctx.fillStyle='#007b63';ctx.beginPath();ctx.arc(px(m.x),py(m.y),10,0,Math.PI*2);ctx.fill();ctx.fillStyle='white';ctx.fillText(m.key,px(m.x)-3,py(m.y)+3);}
  }
  if(state.field==='colors')for(const d of routeDisks){ctx.fillStyle=d.color;ctx.beginPath();ctx.arc(px(d.x),py(d.y),12,0,2*Math.PI);ctx.fill();}
  if(state.field==='tower'){ctx.strokeStyle='#bd352d';ctx.lineWidth=4;ctx.strokeRect(2,2,496,496);ctx.fillStyle='#976642';ctx.fillRect(px(-120),py(240),px(120)-px(-120),py(0)-py(240));}
  if(state.field==='disk'){const disk=trace.findLast(m=>m.disk)?.disk||[0,200];ctx.fillStyle='#17743e';ctx.beginPath();ctx.arc(px(disk[0]),py(disk[1]),15,0,2*Math.PI);ctx.fill();}
  if(state.field==='lineE'){
   ctx.fillStyle='#263947';ctx.fillText('E',px(700),py(-960));
   laneStrips.forEach((color,i)=>{ctx.fillStyle=color;ctx.fillRect(px(580),py(-608+260*i),60,21);});
  }
  if(state.field==='encoded')drawEncoded(ctx,px,py);
  if(state.field==='dynamic')drawDynamic(ctx,px,py,state.mazeSeed);
  if(state.field==='maze')drawMaze(ctx,px,py);
  for(const m of trace)if(m.ink){ctx.strokeStyle=m.ink;ctx.lineWidth=({extraThin:1,thin:2,medium:3,wide:5,extraWide:8})[m.width]||3;ctx.beginPath();ctx.moveTo(px(m.from[0]),py(m.from[1]));ctx.lineTo(px(m.to[0]),py(m.to[1]));ctx.stroke()}
  const last=trace.at(-1),[x,y]=last?.to||(state.field==='dynamic'?dynamicStart:state.field==='tower'?[0,-450]:state.field==='maze'?mazeStart:state.field==='lineE'?[700,-900]:state.field==='encoded'?[-700,-900]:['disk','transport'].includes(state.field)?[0,-800]:[origin,origin]),angle=last?.angle||0;
  if(camera.value!=='first'){ctx.save();ctx.translate(px(x),py(y));ctx.rotate(angle*Math.PI/180);ctx.fillStyle='#274b57';ctx.fillRect(-9,-9,18,21);ctx.fillStyle='#f4802e';ctx.beginPath();ctx.moveTo(0,-15);ctx.lineTo(7,-4);ctx.lineTo(-7,-4);ctx.fill();ctx.restore();}
  const display=canvas.getContext('2d');
  if(camera.value==='top')display.drawImage(scene,0,0);
  else drawCamera(display,scene,oriented,camera.value,px(x),py(y),angle);
  if(state.field==='bench'){
   const {eyeNear,rangeHit}=benchReadings(x,y,angle);
   message+=' · العين الأمامية '+eyeNear+' · مستشعر المسافة '+rangeHit;
  }
  out.textContent='X '+Math.round(x)+' مم · Y '+Math.round(y)+' مم · المواجهة '+(last?.heading??0)+'° · الدوران '+(last?.rotation??0)+'° '+message;
 }
 function play(){
  stop();const token=version,r=execute(state);let i=0,event=0;const current=new Map(),changes=r.changes||[];
  function next(){if(token!==version||!root.isConnected)return;
   while(event<changes.length&&changes[event].frame<=i){const change=changes[event++];current.set(change.name,change.value);}
   values.textContent=Array.from(current,([name,value])=>name+' = '+value).join('\n');
   draw(r.trace.slice(0,i),i===r.trace.length?[...r.messages,r.error].filter(Boolean).join(' · '):'');if(i<r.trace.length){const m=r.trace[i++],speed=['drive','back'].includes(m.op)?m.speed:m.turnSpeed;timer=setTimeout(next,m.op==='wait'?m.v*1000:Math.max(20,Math.min(450,Math.abs(m.v)/speed*15)))}}
  next();
 }
 render();code.textContent=codeView(state.blocks);draw([]);return stop;
}
