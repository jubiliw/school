import {button,el,field} from '../office-common/ui.mjs';
import {safeSource} from '../word/picture.mjs';

export function playbackDialog(ui,object,save){
 const volume=el('input');volume.type='range';volume.min=0;volume.max=100;volume.step=5;volume.value=object.volume??100;
 const flags=[['loop','تكرار حتى الانتقال'],['rewind','إرجاع إلى البداية عند الانتهاء'],['auto','بدء تلقائي في العرض']].map(([key,label])=>{
  const input=el('input');input.type='checkbox';input.checked=!!object[key];return {key,input,node:field(label,input)};
 });
 const times=[['start','بداية المقطع بالثواني'],['end','نهاية المقطع بالثواني (صفر حتى النهاية)'],['fadeIn','مدة التلاشي عند البداية'],['fadeOut','مدة التلاشي عند النهاية']].map(([key,label])=>{
  const input=el('input');input.type='number';input.min=0;input.step='any';input.value=object[key]||0;return {key,input,node:field(label,input)};
 });
 const notice=el('output'),sample=el('div');
 let player=soundPlayer({...object,icon:null,auto:false},{});
 let duration=NaN;
 sample.append(player);
 function readSettings(){
  const values=Object.fromEntries(times.map(t=>[t.key,t.input.valueAsNumber]));
  if(Object.values(values).some(n=>!Number.isFinite(n)||n<0)||(values.end&&values.end<=values.start)){
   notice.textContent='أدخل مددًا موجبة أو صفرًا ونهاية بعد البداية.';return null;
  }
  if(Number.isFinite(player.duration))duration=player.duration;
  if((values.start||values.end)&&!Number.isFinite(duration)){
   notice.textContent='انتظر تحميل مدة المقطع قبل الاقتطاع.';return null;
  }
  if(Number.isFinite(duration)&&(values.start>=duration||values.end>duration)){
   notice.textContent='يجب أن تقع بداية الاقتطاع ونهايته داخل مدة الملف.';return null;
  }
  notice.textContent='';
  return {...values,volume:Number(volume.value),...Object.fromEntries(flags.map(({key,input})=>[key,input.checked])),...(Number.isFinite(duration)?{audioDuration:duration}:{})};
 }
 const preview=button('معاينة الإعدادات',()=>{
  const values=readSettings();if(!values)return;
  player.pause();player=soundPlayer({...object,...values,icon:null,auto:false},{});
  sample.replaceChildren(player);player.play().catch(()=>{notice.textContent='تعذرت المعاينة. تحقق من صيغة الملف.';});
 });
 const dialog=ui.dialog('تشغيل الصوت',[field('مستوى الصوت ٪',volume),...flags.map(f=>f.node),...times.map(t=>t.node),preview,sample,notice],[['تطبيق',()=>{
  const values=readSettings();if(!values)return false;
  Object.assign(object,values);save();
 }]]);
 dialog.addEventListener('close',()=>player.pause(),{once:true});
}

export function soundPlayer(object,options){
 const audio=el('audio');audio.controls=true;audio.preload='metadata';audio.style.maxWidth='100%';
 if(typeof object.src==='string'&&object.src.startsWith('data:audio/'))audio.src=object.src;
 audio.title=object.title||'مقطع صوتي';audio.loop=!!object.loop;audio.muted=!!options.noAudio;
 const level=Math.min(100,Math.max(0,Number(object.volume??100)||0))/100;
 audio.autoplay=!!options.presenting&&!!object.auto;
 audio.volume=level;
 const limits=()=>{const duration=Number.isFinite(audio.duration)?audio.duration:Infinity;
  const end=Math.min(Number(object.end)||Infinity,duration);
  return {start:object.start<end?Math.max(0,object.start||0):0,end};
 };
 if(object.start||object.end||object.fadeIn||object.fadeOut){
  audio.loop=false;
  const adjust=()=>{
   const {start,end}=limits(),time=audio.currentTime;
   const rise=object.fadeIn?(time-start)/object.fadeIn:1,fall=object.fadeOut?(end-time)/object.fadeOut:1;
   audio.volume=level*Math.max(0,Math.min(1,rise,fall));
  };
  audio.onloadedmetadata=()=>{audio.currentTime=limits().start;adjust();};
  audio.onplay=()=>{const {start,end}=limits();if(audio.currentTime<start||audio.currentTime>=end)audio.currentTime=start;adjust();};
  audio.ontimeupdate=()=>{const {start,end}=limits();
   if(!audio.paused&&audio.currentTime>=end){
    if(!object.loop)audio.pause();
    if(object.loop||object.rewind)audio.currentTime=start;
   }
   adjust();
  };
 }
 audio.onended=()=>{if(object.rewind||object.loop)audio.currentTime=limits().start;if(object.loop)audio.play().catch(()=>{});};
 if(!safeSource(object.icon))return audio;
 const player=el('div'),image=el('img');image.src=object.icon;image.alt='';image.style.cssText='display:block;max-width:100%;max-height:7em';
 if(options.static){player.append(image,audio);return player;}
 const toggle=button('',()=>{if(audio.paused)audio.play().catch(()=>{audio.controls=true;});else audio.pause();});
 toggle.setAttribute('aria-label','تشغيل المقطع أو إيقافه مؤقتًا');toggle.append(image);player.append(toggle,audio);
 player.onclick=e=>e.stopPropagation();return player;
}
