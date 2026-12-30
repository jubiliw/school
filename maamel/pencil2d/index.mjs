import {el,button,field,select} from '../office-common/ui.mjs';
import {drawingLayers,framesOf,addLayer,insertFrame} from './layers.mjs';
import {initial} from './model.mjs';
export function mount(host,input,change){
 const s=structuredClone(input||initial()),root=el('section'),bar=el('header'),timeline=el('nav'),stage=el('canvas'),status=el('output');
 const layerBar=el('nav');layerBar.setAttribute('aria-label','طبقات الرسم');s.layers??=drawingLayers(s);let selectedLayer=s.layers[0];
 const activeFrames=()=>framesOf(s,selectedLayer);
 let index=0,timer=null,drag=null,mode='pen',ghost=false,bg=null,dead=false,rec=null,stream=null,version=0;
 root.dir='rtl';root.append(el('h2','الرسم والتحريك ثنائي الأبعاد'),bar,layerBar,stage,timeline,status);host.replaceChildren(root);
 for(const row of [bar,layerBar,timeline])row.style.cssText='display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;padding:.6rem 0';
 stage.style.cssText='max-width:100%;height:auto;background:#fff;border:1px solid #abbac3;touch-action:none';stage.width=s.width;stage.height=s.height;
 const ctx=stage.getContext('2d'),ink=el('input');ink.type='color';ink.value='#243e51';const touch=()=>change(structuredClone(s));
 function lines(f,alpha){ctx.save();ctx.translate(f.x,f.y);ctx.globalAlpha=alpha;ctx.lineCap='round';ctx.lineJoin='round';for(const l of f.strokes){ctx.strokeStyle=l.color;ctx.lineWidth=l.size;ctx.beginPath();l.points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();}ctx.restore();}
 function paint(){
  ctx.fillStyle='#fff';ctx.fillRect(0,0,s.width,s.height);if(bg)ctx.drawImage(bg,0,0,s.width,s.height);
  for(const layer of s.layers){
   if(layer.visible===false)continue;
   const frames=framesOf(s,layer);
   if(layer===selectedLayer&&!timer&&!rec&&ghost&&index>0)lines(frames[index-1],.2);
   lines(frames[index],1);
  }
 }
 function layerControls(){
  layerBar.replaceChildren();const i=s.layers.indexOf(selectedLayer);
  const chooser=select('طبقة الرسم',s.layers.map((layer,n)=>[String(n),layer.name]),v=>{stop();selectedLayer=s.layers[Number(v)];layerControls();paint();});chooser.value=String(i);
  const name=el('input');name.value=selectedLayer.name;name.maxLength=40;name.onchange=()=>{selectedLayer.name=name.value.trim()||selectedLayer.name;touch();layerControls();};
  const move=delta=>{const target=i+delta;if(target<0||target>=s.layers.length)return;stop();[s.layers[i],s.layers[target]]=[s.layers[target],s.layers[i]];touch();layerControls();paint();};
  const front=button('نقل للأمام',()=>move(1)),back=button('نقل للخلف',()=>move(-1));
  front.disabled=i===s.layers.length-1;back.disabled=i===0;
  layerBar.append(field('طبقة الرسم',chooser),field('اسم الطبقة',name),button('إضافة طبقة رسم',()=>{stop();if(!addLayer(s)){status.textContent='الحد ثماني طبقات.';return;}selectedLayer=s.layers.at(-1);touch();layerControls();paint();}),button(selectedLayer.visible===false?'إظهار الطبقة':'إخفاء الطبقة',()=>{stop();selectedLayer.visible=selectedLayer.visible===false;touch();layerControls();paint();}),front,back);
 }
 function tabs(){timeline.replaceChildren();s.frames.forEach((f,i)=>{const b=button(String(i+1),()=>{stop();index=i;tabs();paint();});b.title='إطار '+(i+1);b.setAttribute('aria-pressed',String(i===index));timeline.append(b);});status.textContent='المدة '+(s.frames.length/s.fps).toFixed(2)+' ثانية';}
 function stop(){clearInterval(timer);timer=null;if(rec?.state==='recording')rec.stop();}
 function play(recording=false){index=0;paint();tabs();timer=setInterval(()=>{if(index+1>=s.frames.length){stop();return;}index++;paint();tabs();},1000/s.fps);}
 async function loadBg(src){const v=++version;const img=new Image();img.src=src;await img.decode();if(dead||v!==version)return;bg=img;s.background=src;touch();paint();}
 if(s.background)loadBg(s.background).catch(()=>status.textContent='تعذر استعادة الخلفية.');
 const file=el('input');file.type='file';file.accept='image/png,image/jpeg,image/webp';file.onchange=()=>{const f=file.files[0];if(!f)return;if(!file.accept.split(',').includes(f.type)||f.size>140000){status.textContent='اختر صورة أصغر من ١٤٠ كيلوبايت.';return;}const r=new FileReader();r.onload=()=>loadBg(r.result).catch(()=>status.textContent='تعذر فتح الصورة.');r.readAsDataURL(f);};
 function numeric(label,value,min,max,fn){const n=el('input');n.type='number';n.min=min;n.max=max;n.value=value;n.onchange=()=>{stop();const v=Math.max(min,Math.min(max,Math.round(+n.value)||min));n.value=v;fn(v);touch();paint();tabs();};return field(label,n);}
 function add(copy){stop();if(!insertFrame(s,index,copy)){status.textContent='بلغت مساحة الحركة المتاحة.';return;}index++;touch();paint();tabs();}
 function point(e){const r=stage.getBoundingClientRect();return [Math.round((e.clientX-r.left)*s.width/r.width),Math.round((e.clientY-r.top)*s.height/r.height)];}
 stage.onpointerdown=e=>{if(rec||selectedLayer.visible===false)return;stop();const [x,y]=point(e),f=activeFrames()[index];drag={x,y,ox:f.x,oy:f.y};if(mode==='pen'){if(JSON.stringify(s).length>420000){drag=null;return;}f.strokes.push({color:ink.value,size:4,points:[[x-f.x,y-f.y]]});}stage.setPointerCapture(e.pointerId);};
 stage.onpointermove=e=>{if(!drag)return;const [x,y]=point(e),f=activeFrames()[index];if(mode==='pen'){const pts=f.strokes.at(-1).points;if(pts.length<1200)pts.push([x-f.x,y-f.y]);}else{f.x=drag.ox+x-drag.x;f.y=drag.oy+y-drag.y;}paint();};
 stage.onpointerup=stage.onpointercancel=()=>{if(drag){drag=null;touch();}};
 function video(){
  stop();if(rec||!stage.captureStream||!globalThis.MediaRecorder){status.textContent='تصدير الفيديو غير متاح في هذا المتصفح.';return;}
  try{stream=stage.captureStream(s.fps);rec=new MediaRecorder(stream);const chunks=[];rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};rec.onstop=()=>{const mime=rec.mimeType;rec=null;stream.getTracks().forEach(t=>t.stop());stream=null;bar.inert=layerBar.inert=timeline.inert=false;if(dead||!chunks.length)return;const url=URL.createObjectURL(new Blob(chunks,{type:mime})),a=el('a');a.href=url;a.download='حركة.'+(mime.includes('mp4')?'mp4':'webm');a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};bar.inert=layerBar.inert=timeline.inert=true;rec.start();play(true);}catch{stream?.getTracks().forEach(t=>t.stop());rec=null;bar.inert=layerBar.inert=timeline.inert=false;status.textContent='تعذّر إنشاء الفيديو.';}
 }
 bar.append(numeric('عرض الكاميرا',s.width,80,1600,v=>stage.width=s.width=v),numeric('الارتفاع',s.height,80,1200,v=>stage.height=s.height=v),numeric('إطار/ثانية',s.fps,1,30,v=>s.fps=v),field('خلفية',file),field('لون القلم',ink),select('أداة',[['pen','قلم'],['move','نقل الشخصية']],v=>mode=v),button('إطار جديد',()=>add(false)),button('نسخ الإطار',()=>add(true)),button('تراجع عن آخر خط',()=>{stop();activeFrames()[index].strokes.pop();touch();paint();}),button('قشرة البصل',()=>{ghost=!ghost;paint();}),button('تشغيل',()=>{stop();play();}),button('إيقاف',stop),button('تصدير فيديو',video));layerControls();tabs();paint();return ()=>{dead=true;stop();};
}
