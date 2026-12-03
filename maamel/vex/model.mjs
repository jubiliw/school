import {result,taskId} from '../office-common/model.mjs';
export const tasks=[
 ['accelerate','التسارع على أربع مراحل',318,'قد الروبوت أربع مرات لمسافة ٤٠٠ مم، بسرعات ٢٥ ثم ٥٠ ثم ٧٥ ثم ١٠٠ بالمئة.'],
 ['reverse','حركة الروبوت على الشبكة',318,'اضبط سرعة القيادة على ٢٠٪، وتقدّم خمسة مربعات. اضبط سرعة الانعطاف على ٥٠٪، وانعطف يسارًا ٩٠ درجة ثم ارجع خمسة مربعات. طول المربع ٢٠٠ مم.'],
 ['circles','دوائر بأحجام مختلفة',331,'ارسم الدائرتين الحمراء والخضراء كما في الدرس، وأضف دائرة أصغر من الحمراء ودائرة أكبر من الخضراء. استخدم التكرار لضبط الحركة والانعطاف.'],
 ['square-diagonal','مشروع المربع والقطر',343,'ارسم على قماش الفن مربعًا طول ضلعه ٤٠٠ مم بأربعة ألوان. اطبع رسالة في كل دورة. اخفض سرعة القيادة والانعطاف ثم اقسم الشكل بقطر يصل زاويتين متقابلتين مستخدمًا مستشعر الموضع. اطبع رسالة النهاية.'],
 ['octagon','مثمن بلونين',331,'اختر قماش الفن وانتقل إلى (٠، ٣٠٠). ارسم ثمانية أضلاع متساوية، نصف كل ضلع بالأحمر والنصف الآخر بالأزرق.'],
 ['center','الوصول إلى منتصف الساحة',342,'ابدأ من (−٩٠٠، −٩٠٠) على شبكة الخريطة واستخدم مستشعر الموضع وزاوية الروبوت للوصول إلى (٠، ٠).'],
 ['rectangle','رسم مستطيل على قماش الفن',342,'اختر قماش الفن وأنزل القلم وارسم مستطيلاً. تأكد من أن كل ضلعين متقابلين متساويان.']
].map(([id,title,page,instructions])=>({id,title,page,instructions}));
export const commands={
 speed:['اضبط سرعة القيادة ٪',50],turnSpeed:['اضبط سرعة الانعطاف ٪',50],
 drive:['قد للأمام (مم)',200],back:['قد للخلف (مم)',200],left:['انعطف يسارًا (درجة)',90],right:['انعطف يمينًا (درجة)',90],
 untilX:['قد حتى يصل موضع X إلى (مم)',0],untilY:['قد حتى يصل موضع Y إلى (مم)',0],heading:['اضبط زاوية المواجهة',0],penDown:['أنزل القلم'],penUp:['ارفع القلم'],color:['لون القلم','#d02a3b'],
 ifX:['إذا كان موضع X يساوي (مم)',0],ifY:['إذا كان موضع Y يساوي (مم)',0],ifAngle:['إذا كانت زاوية المواجهة تساوي (درجة)',0],endif:['نهاية الشرط'],
 print:['اطبع في وحدة العرض',''],repeat:['كرر',4],end:['نهاية التكرار']
};
export const initial=()=>({field:'grid',name:'مشروع جديد',blocks:[]});
export function execute(s){
 const start=s?.field==='art'?0:-900;
 let x=start,y=start,angle=0,speed=50,turnSpeed=50,pen=false,color='#262626',pc=0,steps=0,error='';
 const trace=[],loops=[],messages=[],ends=new Map(),open=[],blocks=s?.blocks;
 if(!Array.isArray(blocks)||blocks.length>160)return {error:'برنامج غير صالح',trace:[],messages:[]};
 for(const [i,b] of blocks.entries()){
  if(!b||!Object.hasOwn(commands,b.op)){error='لبنة غير معروفة';break}
  if(['repeat','ifX','ifY','ifAngle'].includes(b.op))open.push(i);
  if(b.op==='end'||b.op==='endif'){const begin=open.pop();if(begin===undefined||(blocks[begin].op==='repeat')!==(b.op==='end')){error='تحقق من إغلاق لبنات الشرط والتكرار';break}ends.set(begin,i)}
 }
 if(open.length)error='أكمل حلقة التكرار';
 while(!error&&pc<blocks.length){
  if(++steps>3000){error='تجاوز البرنامج حد خطوات التشغيل';break}
  const {op,value}=blocks[pc++],v=Number(value);
  if(typeof commands[op][1]==='number'&&(!Number.isFinite(v)||Math.abs(v)>10000)){error='تحقق من قيمة اللبنة';break}
  if(op==='speed'||op==='turnSpeed'){if(v<=0||v>100){error='السرعة بين ١ و١٠٠';break}if(op==='speed')speed=v;else turnSpeed=v;}
  if(op==='penDown'||op==='penUp')pen=op==='penDown';
  if(op==='color'&&/^#[a-f0-9]{6}$/i.test(value))color=value;
  if(['ifX','ifY','ifAngle'].includes(op)){
   const observed=op==='ifX'?x:op==='ifY'?y:(angle%360+360)%360;
   if(!close(observed,v))pc=ends.get(pc-1)+1;
  }
  if(op==='print')messages.push(String(value).slice(0,120));
  if(op==='repeat'){if(!Number.isInteger(v)||v<0||v>100){error='عدد التكرارات بين ٠ و١٠٠';break}if(v===0)pc=ends.get(pc-1)+1;else loops.push({pc,n:v});}
  if(op==='end'){const loop=loops.at(-1);if(--loop.n)pc=loop.pc;else loops.pop()}
  if(['drive','back','left','right','heading','untilX','untilY'].includes(op)){
   const from=[x,y],a=angle*Math.PI/180;
   if(op==='drive'||op==='back'){const d=op==='drive'?v:-v;x+=Math.sin(a)*d;y+=Math.cos(a)*d}
   else if(op==='untilX'||op==='untilY'){
    const axis=op==='untilX'?x:y,direction=op==='untilX'?Math.sin(a):Math.cos(a);
    if(!close(axis,v)){
     const distance=(v-axis)/direction;
     if(Math.abs(direction)<1e-8||distance<0){error='لن يصل الروبوت إلى الإحداثي المطلوب في هذا الاتجاه';break}
     x+=Math.sin(a)*distance;y+=Math.cos(a)*distance;
    }
   }
   else angle=op==='heading'?v:angle+(op==='right'?v:-v);
   if(Math.max(Math.abs(x),Math.abs(y))>1000.01){error='وصل الروبوت إلى حدود الساحة';break}
   trace.push({op,v,from,to:[x,y],angle,speed,turnSpeed,ink:pen?color:null});
  }
 }
 return {trace,messages,error,x,y,angle};
}
const close=(a,b)=>Math.abs(a-b)<.01;
export function grade(s,task){
 const id=taskId(task),{trace,messages,error}=execute(s);
 if(error)return {score:0,feedback:error};
 const moves=trace.filter(v=>['drive','back','untilX','untilY'].includes(v.op)),turns=trace.filter(v=>v.op==='left'||v.op==='right');
 if(id==='accelerate')return result([[moves.length===4,'أربع حركات'],[moves.length===4&&moves.every(m=>m.op==='drive'&&m.v===400),'٤٠٠ مم للأمام كل مرة'],[moves.length===4&&moves.every((m,i)=>m.speed===25*(i+1)),'تدرّج سرعات القيادة']]);
 if(id==='reverse')return result([[moves[0]?.op==='drive'&&moves[0].v===1000&&moves[0].speed===20,'التقدم خمسة مربعات بسرعة ٢٠٪'],[turns.length===1&&turns[0].op==='left'&&turns[0].v===90&&turns[0].turnSpeed===50,'الانعطاف يسارًا بسرعة ٥٠٪'],[trace.length===3&&trace[1]===turns[0]&&moves[1]?.op==='back'&&moves[1].v===1000&&moves[1].speed===20,'الرجوع خمسة مربعات بعد الانعطاف']]);
 if(id==='center'){
  const end=trace.at(-1);
  return result([[s.field==='grid'&&moves.length>0,'الحركة على شبكة الخريطة'],[moves.some(m=>['untilX','untilY'].includes(m.op)),'استخدام مستشعر الموضع'],[s.field==='grid'&&end&&end.to.every(n=>close(n,0)),'وصول الروبوت إلى المركز']]);
 }
 if(id==='circles'){
  const rings=[];let path=[];
  for(const m of moves){
   if(!m.ink||path[0]?.ink!==m.ink)path=[];
   if(!m.ink)continue;
   path.push(m);
   if(path.length>=8&&path[0].from.every((v,i)=>close(v,m.to[i]))){
    const origin=path[0].from,lengths=path.map(p=>Math.hypot(p.to[0]-p.from[0],p.to[1]-p.from[1]));
    const directions=path.map(p=>Math.atan2(p.to[1]-p.from[1],p.to[0]-p.from[0]));
    const turns=directions.map((v,i)=>Math.atan2(Math.sin(directions[(i+1)%path.length]-v),Math.cos(directions[(i+1)%path.length]-v)));
    if(lengths[0]>0&&lengths.every(v=>close(v,lengths[0]))&&turns.every(v=>close(v,turns[0]))&&close(Math.abs(turns[0])*path.length,Math.PI*2))rings.push({ink:m.ink,size:Math.max(...path.map(p=>Math.hypot(p.to[0]-origin[0],p.to[1]-origin[1])))});
    path=[];
   }
  }
  const dominant=(hex,i)=>{const rgb=[1,3,5].map(k=>parseInt(hex.slice(k,k+2),16));return rgb.every((v,j)=>i===j||v<rgb[i])};
  const ordered=rings.sort((a,b)=>a.size-b.size);
  return result([[s.field==='art'&&rings.length>=4,'أربع دوائر مكتملة على قماش الفن'],[ordered.some((r,i)=>i>0&&dominant(r.ink,0)&&ordered[0].size<r.size),'دائرة أصغر من الحمراء'],[ordered.some((r,i)=>i<ordered.length-1&&dominant(r.ink,1)&&ordered.at(-1).size>r.size),'دائرة أكبر من الخضراء']]);
 }
 if(id==='square-diagonal'){
  const lines=moves.filter(m=>m.ink),sides=lines.slice(0,4),diagonal=lines[4];
  const same=(a,b)=>a&&b&&a.every((n,j)=>close(n,b[j])),vectors=sides.map(m=>m.to.map((n,j)=>n-m.from[j]));
  const square=sides.length===4&&sides.every((m,i)=>same(m.to,sides[(i+1)%4].from))&&vectors.every(([x,y],i)=>{const [dx,dy]=vectors[(i+1)%4];return close(Math.hypot(x,y),400)&&close(x*dx+y*dy,0)});
  return result([[s.field==='art'&&square,'مربع بأضلاع ٤٠٠ مم'],[square&&new Set(sides.map(m=>m.ink)).size===4,'لون لكل ضلع'],[square&&lines.length===5&&sides.some((m,i)=>same(diagonal.from,m.from)&&same(diagonal.to,sides[(i+2)%4].from)),'قطر يصل رأسين متقابلين'],[diagonal&&diagonal.speed<sides[0].speed&&diagonal.turnSpeed<sides[0].turnSpeed,'خفض سرعتي القيادة والانعطاف'],[messages.length>=5&&messages.every(v=>v.trim()),'رسائل الأضلاع والنهاية']]);
 }
 if(id==='octagon'){
  const ink=moves.filter(m=>m.ink),parts=ink.map(m=>m.to.map((v,i)=>v-m.from[i])),lengths=parts.map(([x,y])=>Math.hypot(x,y));
  const full=ink.length===16,connected=full&&ink.every((m,i)=>m.to.every((n,j)=>close(n,ink[(i+1)%16].from[j])));
  const colors=full&&ink.every((m,i)=>{const [r,g,b]=[1,3,5].map(k=>parseInt(m.ink.slice(k,k+2),16));return i%2?b>r&&b>g:r>b&&r>g});
  const angle=(a,b)=>Math.atan2(a[0]*b[1]-a[1]*b[0],a[0]*b[0]+a[1]*b[1]);
  const turn=full?angle(parts[1],parts[2]):0;
  const regular=connected&&lengths[0]>0&&lengths.every(v=>close(v,lengths[0]))&&close(Math.abs(turn),Math.PI/4)&&parts.every((a,i)=>close(angle(a,parts[(i+1)%16]),i%2?turn:0));
  return result([[s.field==='art'&&ink.length&&close(ink[0].from[0],0)&&close(ink[0].from[1],300),'بداية الرسم في الموضع المطلوب'],[regular,'مثمن مغلق منتظم بأنصاف متساوية'],[colors,'ترتيب اللونين على الأضلاع']]);
 }
 const lines=moves.filter(m=>m.ink&&m.to.some((v,i)=>!close(v,m.from[i]))),vectors=lines.map(m=>m.to.map((n,j)=>n-m.from[j]));
 const closed=lines.length===4&&lines.every((m,i)=>m.to.every((n,j)=>close(n,lines[(i+1)%4].from[j])));
 const right=closed&&vectors.every(([x,y],i)=>{const [dx,dy]=vectors[(i+1)%4];return close(x*dx+y*dy,0)});
 return result([[s?.field==='art'&&lines.length>0,'الرسم على قماش الفن'],[closed,'أربعة أضلاع متصلة ومغلقة'],[right,'أربع زوايا قائمة']]);
}
