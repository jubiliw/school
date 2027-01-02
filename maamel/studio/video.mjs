import {rate,wav} from '../av/model.mjs';
import {uploadFilm} from '../video/film-parts.mjs';
import {attachExport} from '../video/export-copy.mjs';
import {positionAt,editFrame} from './title-motion.mjs';
import {emptyBoard,showBoard} from './storyboard.mjs';
import {audioLevel,drawOverlay} from './film-effects.mjs';
import {colorFrame} from './film-color.mjs';
export function initial(){return {files:[],clips:[],selected:null}}
export function trim(clip,start,end){
 if(!Number.isFinite(start)||!Number.isFinite(end)||start<0||(clip.kind!=='image'&&end>clip.duration+.001)||end-start<.05)throw Error('اختر بداية ونهاية داخل مدة المقطع.');
 return {...clip,start,end};
}
function openMedia(){
 return new Promise((resolve,reject)=>{const req=indexedDB.open('maamel-film-media',1);req.onupgradeneeded=()=>req.result.createObjectStore('files');req.onerror=()=>reject(req.error);req.onsuccess=()=>resolve(req.result)});
}
async function media(id,blob){
 const db=await openMedia();
 try{return await new Promise((resolve,reject)=>{const tx=db.transaction('files',blob?'readwrite':'readonly');const files=tx.objectStore('files');const req=blob?files.put(blob,id):files.get(id);tx.oncomplete=()=>resolve(req.result);tx.onabort=()=>reject(tx.error)})}finally{db.close()}
}
function metadata(url){
 return new Promise((resolve,reject)=>{const probe=document.createElement('video');probe.preload='metadata';probe.onloadedmetadata=()=>{const duration=probe.duration;probe.removeAttribute('src');probe.load();Number.isFinite(duration)&&duration>.05?resolve(duration):reject(Error('مدة غير مدعومة'))};probe.onerror=()=>reject(Error('تعذر قراءة صيغة الفيديو'));probe.src=url});
}
export function mount(host,state,change,task,putFilm){
 host.innerHTML='<section class="cut-studio"><header><label>اسم المشروع <input data-name maxlength="80"></label><button data-save>حفظ في المستندات</button><label>المستندات <select data-projects></select></label><button data-open>فتح المشروع</button><button data-import>فتح صور وملفات فيديو</button><input hidden type="file" multiple accept="video/*,image/png,image/jpeg,image/webp"><button data-export>تصدير الفيلم</button></header><details><summary>السيناريو ومخطط القصة</summary><div data-board></div></details><div class="cut-panels"><section><h3>قائمة التشغيل</h3><div data-bin></div></section><section><h3>المصدر</h3><canvas data-preview width="640" height="360" style="width:100%" aria-label="معاينة المرشحات"></canvas><video controls playsinline style="width:100%;height:4rem"></video></section></div><h3>المخطط الزمني</h3><div class="track"></div><div class="cut-controls"><label>من <input data-start type="number" step=".01" min="0"></label><label>إلى <input data-end type="number" step=".01"></label><button data-trim>قص</button><button data-split>تقسيم عند موضع التشغيل</button><button data-extract>استخراج صوت المقطع WAV</button><button data-before>تقديم</button><button data-after>تأخير</button><button data-remove>إزالة</button></div><fieldset data-filters><legend>مرشحات الفيديو</legend></fieldset><fieldset data-titles><legend>النص والحركة</legend><label>النص <input data-caption maxlength="120"></label><label><input type="checkbox" data-motion>تحريك من اليمين إلى اليسار</label><label><input type="checkbox" data-slide>انتقال انزلاق للداخل</label><input data-position type="range" min="0" max="100" value="0" aria-label="موضع معاينة الحركة"><label>موضع النص الأفقي <input type="range" min="0" max="100" data-title-x></label><label>موضع النص الرأسي <input type="range" min="0" max="100" data-title-y></label><label><input type="checkbox" data-smooth>حركة سلسة حتى الإطار التالي</label><button data-add-frame>حفظ الإطار المفتاحي عند المؤشر</button><button data-remove-frame>حذف الإطار الحالي</button><span data-frame-list></span></fieldset><fieldset><legend>مسار الصوت</legend><button data-import-audio>إضافة صوت</button><input hidden type="file" data-audio-file accept="audio/*"><audio controls data-audio></audio><label>مستوى الصوت <input type="range" min="0" max="100" data-volume></label><label>الكسب بالديسيبل <input type="number" step="0.1" min="-60" max="0" data-gain-db></label><label>تلاشٍ للداخل (ث) <input type="number" min="0" max="30" data-fade-in></label><label>تلاشٍ للخارج (ث) <input type="number" min="0" max="30" data-fade-out></label><button data-clear-audio>إزالة الصوت</button></fieldset><label>اسم الفيلم عند التصدير <input data-export-name maxlength="80"></label><output role="status"></output></section>';
 state.files??=state.clips.map(c=>({...c}));
 const $=s=>host.querySelector(s),player=$('video'),file=$('[type=file]'),note=$('output');
 let dead=false,busy=false,epoch=0,cancelExport;
 const urls=new Map();
 state.projects??=[];
 $('[data-name]').value=state.projectName||'';
 function listProjects(){
  const menu=$('[data-projects]');menu.replaceChildren(...state.projects.map((p,i)=>new Option(p.name,String(i),false,p.name===state.projectName)));$('[data-open]').disabled=!state.projects.length;
 }
 $('[data-save]').onclick=()=>{
  const name=$('[data-name]').value.trim();if(!name){message('أدخل اسمًا للمشروع');return}
  const existing=state.projects.find(p=>p.name===name);
  if(!existing&&state.projects.length>=8){message('يمكن حفظ ثمانية مشاريع في مساحة العمل');return}
  const copy={name,clips:structuredClone(state.clips),files:structuredClone(state.files),audio:structuredClone(state.audio||null),storyboard:structuredClone(state.storyboard)};
  if(existing)Object.assign(existing,copy);else state.projects.push(copy);
  state.projectName=name;save();listProjects();message('حُفظ المشروع في المستندات')
 };
 $('[data-open]').onclick=()=>{
  const p=state.projects[Number($('[data-projects]').value)];if(!p)return;
  state.clips=structuredClone(p.clips);state.files=structuredClone(p.files);state.selected=state.clips[0]?.id??null;
  state.storyboard=structuredClone(p.storyboard||emptyBoard());renderBoard();state.audio=structuredClone(p.audio||null);syncAudio();state.projectName=p.name;$('[data-name]').value=p.name;save();draw();
 };
 listProjects();
 const selected=()=>state.clips.find(c=>c.id===state.selected);
 const message=e=>{if(!dead)note.textContent=e.message||e};
 const save=()=>change(structuredClone(state));
 state.storyboard??=emptyBoard();
 function renderBoard(){showBoard($('[data-board]'),state.storyboard,save)}
 renderBoard();
 async function urlFor(id){if(!urls.has(id)){const file=await media(id);if(!file)throw Error('ملف الفيديو غير موجود على الجهاز');if(dead)throw Error('أُغلق المشروع');if(!urls.has(id))urls.set(id,URL.createObjectURL(file))}return urls.get(id)}
 const preview=$('[data-preview]'),previewCtx=preview.getContext('2d',{willReadFrequently:true});
 let still=null,previewFrame,previewTime=0;
 const audio=$('[data-audio]');let audioTicket=0;
 async function syncAudio(){
  const ticket=++audioTicket;audio.pause();audio.removeAttribute('src');audio.load();
  const track=state.audio;
  const db=$('[data-gain-db]');
  function displayGain(){
   db.disabled=!track;db.value=track?.volume>0?(20*Math.log10(track.volume/100)).toFixed(1):'';
   db.placeholder=track?'صامت':'';
  }
  displayGain();
  db.onchange=()=>{
   if(!track||!db.value||!db.validity.valid){displayGain();return;}
   track.volume=100*10**(db.valueAsNumber/20);$('[data-volume]').value=track.volume;
   audio.volume=audioLevel(track,audio.currentTime,track.duration);save();displayGain();
  };
  for(const [key,selector] of [['volume','volume'],['fadeIn','fade-in'],['fadeOut','fade-out']]){
   const n=$('[data-'+selector+']');n.disabled=!track;n.value=track?.[key]??(key==='volume'?100:0);
   n.oninput=()=>{if(!track)return;track[key]=Math.max(0,Math.min(key==='volume'?100:30,n.valueAsNumber||0));if(key==='volume')displayGain();audio.volume=audioLevel(track,audio.currentTime,track.duration);save()};
  }
  if(!track)return;
  try{const url=await urlFor(track.id);if(!dead&&ticket===audioTicket){audio.src=url;audio.ontimeupdate=()=>{audio.volume=audioLevel(track,audio.currentTime,track.duration)};audio.volume=audioLevel(track,0,track.duration)}}catch(e){message(e)}
 }
 $('[data-import-audio]').onclick=()=>$('[data-audio-file]').click();
 $('[data-audio-file]').onchange=async e=>{
  const input=e.target,f=input.files[0];if(!f)return;const url=URL.createObjectURL(f);
  try{const duration=await metadata(url);if(dead)return;const id=crypto.randomUUID();await media(id,f);if(dead)return;
   state.audio={id,name:f.name,duration,volume:100,fadeIn:0,fadeOut:0};save();syncAudio()
  }catch(e){message(e)}finally{URL.revokeObjectURL(url);input.value=''}
 };
 $('[data-clear-audio]').onclick=()=>{state.audio=null;save();syncAudio()};
 syncAudio();
 for(const [key,selector] of [['caption','caption'],['motion','motion'],['slideIn','slide']]){
  const n=$('[data-'+selector+']');n.oninput=()=>{const c=selected();if(c){c[key]=key==='caption'?n.value:n.checked;if(key==='motion'){delete c.titleFrames;syncFrame(c)}save();previewTick()}}
 }
 function syncFrame(c){
  const t=Number($('[data-position]').value),pos=positionAt(c,t),frames=c?.titleFrames||[];
  $('[data-title-x]').value=pos.x;$('[data-title-y]').value=pos.y;
  $('[data-smooth]').checked=frames.find(f=>f.at===t)?.smooth||false;
  $('[data-remove-frame]').disabled=!frames.some(f=>f.at===t);
  $('[data-frame-list]').textContent=frames.map(f=>f.at+'٪').join(' · ');
 }
 $('[data-add-frame]').onclick=()=>{
  const c=selected();if(!c)return;
  editFrame(c,{at:Number($('[data-position]').value),x:Number($('[data-title-x]').value),y:Number($('[data-title-y]').value),smooth:$('[data-smooth]').checked});
  syncFrame(c);save();previewTick();
 };
 $('[data-remove-frame]').onclick=()=>{
  const c=selected();if(!c)return;c.titleFrames=c.titleFrames.filter(f=>f.at!==Number($('[data-position]').value));
  syncFrame(c);save();previewTick();
 };
 $('[data-position]').oninput=e=>{const c=selected();if(!c)return;syncFrame(c);previewTime=(c.end-c.start)*e.target.value/100;if(c.kind!=='image'&&player.readyState)player.currentTime=c.start+previewTime;previewTick()};

 function paint(ctx,source,c,time=0,previous=null){
  const w=ctx.canvas.width,h=ctx.canvas.height;ctx.fillStyle='black';ctx.fillRect(0,0,w,h);
  const sw=source?.videoWidth||source?.naturalWidth,sh=source?.videoHeight||source?.naturalHeight;
  if(!sw||!sh)return;
  const scale=Math.min(w/sw,h/sh);ctx.drawImage(source,(w-sw*scale)/2,(h-sh*scale)/2,sw*scale,sh*scale);
  colorFrame(ctx,c?.colors);drawOverlay(ctx,c,time);
  if(c?.slideIn&&time<.7){
   const offset=Math.floor(w*(1-Math.max(0,time/.7)));
   if(offset>0){ctx.drawImage(ctx.canvas,offset,0);if(previous)ctx.drawImage(previous,0,0,offset,h,0,0,offset,h);else ctx.fillRect(0,0,offset,h)}
  }
 }
 function previewTick(){
  cancelAnimationFrame(previewFrame);if(dead)return;
  paint(previewCtx,selected()?.kind==='image'?still:player,selected(),selected()?.kind==='image'?previewTime:Math.max(0,player.currentTime-(selected()?.start||0)));
  if(!player.paused)previewFrame=requestAnimationFrame(previewTick);
 }
 const sliders={temperature:'موازنة اللون الأبيض · الحرارة',shadows:'تدريج الألوان · الظلال',midtones:'الدرجات الوسطى',highlights:'الإضاءات',sepia:'البني الداكن'};
 for(const [key,title] of Object.entries(sliders)){
  const label=document.createElement('label'),input=document.createElement('input');
  label.textContent=title;input.type='range';input.min=key==='sepia'?0:-100;input.max=100;input.dataset.color=key;
  input.oninput=()=>{const clip=selected();if(!clip)return;clip.colors??={};clip.colors[key]=Number(input.value);save();previewTick()};
  label.append(input);$('[data-filters]').append(label);
 }
 player.addEventListener('seeked',previewTick);player.addEventListener('loadeddata',previewTick);player.addEventListener('playing',previewTick);
 function draw(){
  const ticket=++epoch,c=selected(),index=state.clips.indexOf(c);
  $('.track').replaceChildren();$('[data-bin]').replaceChildren();
  for(const asset of state.files){
   const row=document.createElement('p'),add=document.createElement('button');
   add.textContent='＋';add.title=add.ariaLabel='إضافة '+asset.name+' إلى المخطط الزمني';
   add.onclick=()=>{const clip={...asset,id:crypto.randomUUID(),fileId:asset.id,start:0,end:asset.duration};state.clips.push(clip);state.selected=clip.id;save();draw()};
   row.append(add,document.createTextNode(' '+asset.name));$('[data-bin]').append(row);
  }
  for(const [i,clip] of state.clips.entries()){
   const b=document.createElement('button');b.textContent=(i+1)+' · '+clip.name+' ('+(clip.end-clip.start).toFixed(1)+' ث)';b.setAttribute('aria-pressed',String(c===clip));b.onclick=()=>{state.selected=clip.id;save();draw()};$('.track').append(b);

   if(clip.kind==='image'){
    const grip=document.createElement('button');grip.type='button';grip.textContent='↔';
    grip.setAttribute('aria-label','مدة عرض '+clip.name);grip.title='اسحب يمينًا لزيادة المدة أو يسارًا لتقليلها';grip.style.touchAction='none';
    grip.onpointerdown=e=>{
     if(e.button!==0)return;
     const x=e.clientX,original=clip.end;
     const endAt=ev=>Math.max(clip.start+.1,Math.round((original+(ev.clientX-x)/30)*10)/10);
     grip.setPointerCapture(e.pointerId);grip.onpointermove=ev=>{grip.textContent=(endAt(ev)-clip.start).toFixed(1)+' ث';};
     grip.onpointercancel=()=>{grip.textContent='↔';grip.onpointermove=grip.onpointerup=null;};
     grip.onpointerup=ev=>{grip.onpointermove=grip.onpointerup=null;clip.end=endAt(ev);state.selected=clip.id;save();draw();};
    };
    grip.onkeydown=e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();clip.end=Math.max(clip.start+.1,clip.end+(e.key==='ArrowRight'?.5:-.5));state.selected=clip.id;save();draw();$('.track').querySelectorAll('[data-duration]')[state.clips.filter(c=>c.kind==='image').indexOf(clip)]?.focus();};
    grip.dataset.duration='';$('.track').append(grip);
   }
  }
  for(const op of ['trim','before','after','remove','export'])$('[data-'+op+']').disabled=!c;
  for(const key of ['split','extract'])$('[data-'+key+']').disabled=!c||c.kind==='image';
  $('[data-before]').disabled=index<1;$('[data-after]').disabled=!c||index===state.clips.length-1;
  $('[data-start]').value=c?.start??0;$('[data-end]').value=c?.end??0;
  player.pause();still=null;previewTime=0;$('[data-position]').value=0;syncFrame(c);$('[data-titles]').disabled=!c;
  $('[data-caption]').value=c?.caption||'';$('[data-motion]').checked=!!c?.motion;$('[data-slide]').checked=!!c?.slideIn;player.hidden=c?.kind==='image';$('[data-filters]').disabled=!c;
  for(const slider of host.querySelectorAll('[data-color]'))slider.value=c?.colors?.[slider.dataset.color]||0;
  paint(previewCtx,null);if(!c){player.removeAttribute('src');player.load();return}
  urlFor(c.fileId??c.id).then(async url=>{if(ticket!==epoch||dead)return;
   if(c.kind==='image'){const img=new Image();img.src=url;await img.decode();if(ticket===epoch&&!dead){still=img;previewTick()}return}
   player.src=url;player.onloadedmetadata=()=>{player.currentTime=c.start}}).catch(message);
 }
 player.ontimeupdate=()=>{const c=selected();if(c&&!player.paused&&player.currentTime>=c.end)player.pause()};
 player.onplay=()=>{const c=selected();if(c&&(player.currentTime>=c.end||player.currentTime<c.start))player.currentTime=c.start};
 $('[data-import]').onclick=()=>file.click();file.onchange=async()=>{
  try{for(const f of file.files){const url=URL.createObjectURL(f);try{const kind=f.type.startsWith('image/')?'image':'video';
    if(kind==='image'){const img=new Image();img.src=url;await img.decode()}
    const duration=kind==='image'?4:await metadata(url),id=crypto.randomUUID();if(dead)return;await media(id,f);if(dead)return;state.files.push({id,name:f.name,duration,kind});save();message('أُضيف الملف إلى قائمة التشغيل. اضغط ＋ لإضافته إلى المخطط الزمني.')}finally{URL.revokeObjectURL(url)}}}catch(e){message(e)}finally{if(!dead){file.value='';draw()}}
 };
 $('[data-split]').onclick=()=>{
  const clip=selected(),time=player.currentTime;
  if(!clip||time-clip.start<.05||clip.end-time<.05){message('حرّك مؤشر الفيديو إلى داخل المقطع قبل تقسيمه.');return;}
  const right={...structuredClone(clip),fileId:clip.fileId??clip.id,id:crypto.randomUUID(),start:time};
  state.clips.splice(state.clips.indexOf(clip),1,{...clip,end:time},right);
  state.selected=right.id;save();draw();
 };
 $('[data-extract]').onclick=async()=>{
  const clip=selected();if(!clip||clip.kind==='image')return;
  const source=clip.fileId??clip.id,start=clip.start,end=clip.end;
  if(end-start>120){message('حدّد مقطعًا لا يتجاوز دقيقتين لاستخراج صوته.');return;}
  let ctx;
  try{
   const file=await media(source);
   if(!file||file.size>32*1024*1024)throw Error('اختر ملف فيديو محليًا لا يتجاوز ٣٢ ميغابايت.');
   ctx=new AudioContext();const decoded=await ctx.decodeAudioData(await file.arrayBuffer());
   const count=Math.floor((Math.min(end,decoded.duration)-start)*rate);
   if(count<1)throw Error();
   const channels=Array.from({length:decoded.numberOfChannels},(_,i)=>decoded.getChannelData(i));
   const pcm=Uint8Array.from({length:count},(_,i)=>{
    const index=Math.floor((start+i/rate)*decoded.sampleRate);
    const sample=channels.reduce((sum,c)=>sum+c[index],0)/channels.length;
    return Math.round(128+127*Math.min(1,Math.max(-1,sample)));
   });
   if(dead||!state.clips.includes(clip))return;
   const url=URL.createObjectURL(new Blob([wav(pcm)],{type:'audio/wav'})),link=document.createElement('a');
   link.href=url;link.download=clip.name.replace(/\.[^.]+$/,'')+'.wav';link.click();setTimeout(()=>URL.revokeObjectURL(url),60000);
   state.extractedAudio={source,start,end,samples:count};save();message('جُهّز ملف WAV من صوت المقطع المحدد.');
  }catch(error){message(error.message?.includes('٣٢')?error:'تعذرت قراءة الصوت. اختر فيديو يحتوي على مسار صوتي بصيغة يدعمها المتصفح.');}
  finally{if(ctx)await ctx.close().catch(()=>{});}
 };
 $('[data-trim]').onclick=()=>{try{const c=selected();state.clips[state.clips.indexOf(c)]=trim(c,$('[data-start]').valueAsNumber,$('[data-end]').valueAsNumber);save();draw()}catch(e){message(e)}};
 for(const [op,step] of [['before',-1],['after',1]])$('[data-'+op+']').onclick=()=>{const i=state.clips.indexOf(selected());const [clip]=state.clips.splice(i,1);state.clips.splice(i+step,0,clip);save();draw()};
 $('[data-remove]').onclick=()=>{state.clips=state.clips.filter(c=>c!==selected());state.selected=state.clips[0]?.id??null;save();draw()};
 $('[data-export]').onclick=async()=>{
  if(busy)return;const canvas=document.createElement('canvas'),clipPlayer=document.createElement('video');clipPlayer.playsInline=true;
  if(!window.MediaRecorder||!canvas.captureStream){message('تصدير الفيديو غير متاح في هذا المتصفح.');return}
  player.pause();busy=true;const editor=host.querySelector('.cut-studio');editor.inert=true;
  let ctx,stream,recorder,frame,stopClip;const soundtrack=new Audio();const chunks=[];
  cancelExport=()=>{stopClip?.();clipPlayer.pause();if(recorder?.state==='recording')recorder.stop()};
  try{
   const clips=structuredClone(state.clips),track=structuredClone(state.audio||null),length=clips.reduce((sum,c)=>sum+c.end-c.start,0);
   let elapsed=0;const last=document.createElement('canvas');last.width=1280;last.height=720;
   canvas.width=1280;canvas.height=720;const g=canvas.getContext('2d');stream=canvas.captureStream(30);
   ctx=new AudioContext();await ctx.resume();const out=ctx.createMediaStreamDestination();ctx.createMediaElementSource(clipPlayer).connect(out);stream.addTrack(out.stream.getAudioTracks()[0]);
   const gain=ctx.createGain();
   if(track){soundtrack.src=await urlFor(track.id);ctx.createMediaElementSource(soundtrack).connect(gain);gain.connect(out)}
   const mime=['video/mp4','video/webm'].find(type=>MediaRecorder.isTypeSupported(type));
   recorder=new MediaRecorder(stream,mime?{mimeType:mime}:{});recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
   const finished=new Promise(resolve=>recorder.onstop=resolve);recorder.start();recorder.pause();
   for(const [i,c] of clips.entries()){
    if(dead)break;message('تصدير المقطع '+(i+1)+' من '+clips.length);
    const url=await urlFor(c.fileId??c.id);
    if(c.kind==='image'){
     const img=new Image();img.src=url;await img.decode();if(dead)break;
     const start=performance.now();if(track&&elapsed<track.duration){soundtrack.currentTime=elapsed;gain.gain.value=audioLevel(track,elapsed,Math.min(length,track.duration));await soundtrack.play()}if(dead)break;
     paint(g,img,c,0,i?last:null);recorder.resume();await new Promise(resolve=>{stopClip=resolve;const until=performance.now()+(c.end-c.start)*1000;
      function tick(){if(dead||performance.now()>=until)return resolve();const t=(performance.now()-start)/1000;gain.gain.value=audioLevel(track,elapsed+t,Math.min(length,track?.duration||length));paint(g,img,c,t,i?last:null);frame=requestAnimationFrame(tick)}tick()});
     cancelAnimationFrame(frame);soundtrack.pause();elapsed+=c.end-c.start;last.getContext('2d').drawImage(canvas,0,0);if(recorder.state==='recording')recorder.pause();continue;
    }
    await new Promise((resolve,reject)=>{stopClip=resolve;clipPlayer.onloadedmetadata=resolve;clipPlayer.onerror=()=>reject(Error('تعذرت قراءة المقطع'));clipPlayer.src=url});
    if(dead)break;
    if(c.start){await new Promise(resolve=>{stopClip=resolve;clipPlayer.onseeked=resolve;clipPlayer.currentTime=c.start})}
    if(dead)break;
    if(track&&elapsed<track.duration){soundtrack.currentTime=elapsed;gain.gain.value=audioLevel(track,elapsed,Math.min(length,track.duration));await soundtrack.play()}
    await clipPlayer.play();if(dead)break;recorder.resume();
    await new Promise(resolve=>{stopClip=resolve;clipPlayer.onended=resolve;const tick=()=>{if(dead||clipPlayer.currentTime>=c.end)return resolve();const t=clipPlayer.currentTime-c.start;gain.gain.value=audioLevel(track,elapsed+t,Math.min(length,track?.duration||length));paint(g,clipPlayer,c,t,i?last:null);frame=requestAnimationFrame(tick)};tick()});
    cancelAnimationFrame(frame);soundtrack.pause();last.getContext('2d').drawImage(canvas,0,0);elapsed+=c.end-c.start;clipPlayer.pause();if(recorder.state==='recording')recorder.pause();
   }
   if(recorder.state!=='inactive')recorder.stop();await finished;if(dead)return;
   const blob=new Blob(chunks,{type:recorder.mimeType});if(!blob.size)throw Error('التصدير فارغ');
   const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;const name=$('[data-export-name]').value.trim()||state.projectName||'فيلمي';a.download=name+'.'+(blob.type.includes('mp4')?'mp4':'webm');a.click();state.lastExport={name,type:blob.type,clips:structuredClone(clips),audio:track};
   setTimeout(()=>URL.revokeObjectURL(url),2000);
   let attached=await attachExport(state,blob).catch(()=>false);
   let uploadError='';
   if(!attached&&putFilm){
    message('جارٍ إرفاق الفيلم بالواجب…');
    try{
     const file=await uploadFilm(blob,putFilm,()=>!dead);
     if(file){state.lastExport.file=file;attached=true;}
     else uploadError='يتجاوز الفيلم حد المرفق (12 ميبيبايت).';
    }catch(error){uploadError=error.message;}
   }
   if(dead)return;
   save();message(attached?'صُدّر الفيلم وأُرفقت نسخة قابلة للتشغيل مع العمل.':'صُدّر الفيلم إلى جهازك. ستُحفظ قرارات المونتاج فقط مع هذا العمل. '+uploadError);
  }catch(e){message(e)}finally{soundtrack.pause();if(recorder&&recorder.state!=='inactive')recorder.stop();cancelAnimationFrame(frame);clipPlayer.pause();clipPlayer.removeAttribute('src');clipPlayer.load();stream?.getTracks().forEach(t=>t.stop());await ctx?.close();busy=false;cancelExport=null;editor.inert=false}
 };
 draw();return ()=>{dead=true;epoch++;audio.pause();cancelAnimationFrame(previewFrame);cancelExport?.();player.pause();for(const url of urls.values())URL.revokeObjectURL(url)};
}
