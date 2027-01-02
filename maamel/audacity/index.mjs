import {initial,mix,sample,endTime,trimEnd,readProject,editSelection} from './model.mjs'
import {rate,pack,unpack,wav} from '../av/model.mjs'
import {displayWave} from '../av/window.mjs'
import {el,button,field} from '../office-common/ui.mjs'
export function mount(host,previous,onChange){
 let state=structuredClone(previous||initial()),url='',disposed=false
 const history=[],root=el('section'),link=el('link'),audio=el('audio'),status=el('output'),list=el('div'),name=el('input')
 root.dir='rtl';root.className='audio-editor';link.rel='stylesheet';link.href=new URL('style.css',import.meta.url).href
 audio.controls=true;name.value=state.exported?.name||'مشهد.wav';name.maxLength=90
 let previewUrl='';const previewAudio=el('audio');previewAudio.controls=true;previewAudio.setAttribute('aria-label','معاينة تعديل المسار');
 const toolbar=el('div'),samples=el('select')
 for(const [i,title] of ['نداء منخفض','تغريد','نبض الغابة','نداء متقطع','صفير','نبض منخفض'].entries())samples.add(new Option(title,i))
 function message(s){status.textContent=s}
 function render(){
  previewAudio.hidden=true;previewAudio.pause();previewAudio.removeAttribute('src');previewAudio.load();
  if(previewUrl){URL.revokeObjectURL(previewUrl);previewUrl='';}
  clearExport();list.replaceChildren()
  state.tracks.forEach((track,i)=>{
   const row=el('section'),canvas=el('canvas'),title=el('strong',track.name);canvas.width=600;canvas.height=60
   displayWave(canvas,unpack(track.pcm))
   function slider(label,key,min,max,step){
    const input=el('input');input.type='number';input.min=min;input.max=max;input.step=step;input.value=track[key]??0
    input.onchange=()=>{if(!input.reportValidity()||!Number.isFinite(input.valueAsNumber))return;change(next=>{next.tracks[i][key]=input.valueAsNumber})}
    return field(label,input)
   }
   const end=el('input');end.type='number';end.min=0;end.step='any';end.value=endTime(track).toFixed(3)
   row.append(title,canvas,field('نهاية المقطع بالثواني',end),button('قص النهاية',()=>{
    try{const trimmed=trimEnd(track,end.valueAsNumber);change(next=>{next.tracks[i]=trimmed})}catch(e){message(e.message)}
   }),slider('النغمة بأنصاف الدرجات','pitch',-12,12,1),slider('السرعة','speed',.5,2,.1),slider('مستوى الصوت','gain',0,2,.1),slider('بداية المسار بالثواني','offset',0,10,.1),button('حذف المسار',()=>change(next=>next.tracks.splice(i,1))))
   const panel=el('details'),mode=el('select'),start=el('input'),finish=el('input'),amount=el('input');
   for(const [id,label] of [['pitch','تغيير نغمة جزء من الصوت'],['speed','تغيير سرعة جزء من الصوت'],['delete','حذف جزء من الصوت']])mode.add(new Option(label,id));
   const duration=unpack(track.pcm).length/rate;
   for(const [control,value] of [[start,0],[finish,duration]]){
    control.type='number';control.min=0;control.max=duration;control.step='any';control.value=value;
   }
   amount.type='number';
   function configure(){const pitch=mode.value==='pitch';amount.disabled=mode.value==='delete';amount.min=pitch?-12:.5;amount.max=pitch?12:2;amount.step=pitch?1:.1;amount.value=pitch?2:1.5;}
   mode.onchange=configure;configure();
   function apply(preview){
    try{
     const edited=editSelection(track,start.valueAsNumber,finish.valueAsNumber,mode.value,amount.valueAsNumber);
     if(!preview){change(next=>{next.tracks[i]=edited});return;}
     if(previewUrl)URL.revokeObjectURL(previewUrl);
     previewUrl=URL.createObjectURL(new Blob([wav(mix([edited]))],{type:'audio/wav'}));
     previewAudio.hidden=false;previewAudio.src=previewUrl;audio.pause();previewAudio.play().catch(()=>message('اضغط تشغيل لسماع المعاينة.'));
    }catch(e){message(e.message);}
   }
   panel.append(el('summary','تحرير جزء محدد'),field('من ثانية في التسجيل الأصلي',start),field('إلى ثانية',finish),field('التأثير',mode),field('أنصاف درجات للنغمة أو معامل السرعة',amount),button('معاينة التعديل',()=>apply(true)),button('تطبيق على التحديد',()=>apply(false)));
   row.append(panel);list.append(row)
  })
  if(url)URL.revokeObjectURL(url);url=''
  if(state.tracks.length){url=URL.createObjectURL(new Blob([wav(mix(state.tracks))],{type:'audio/wav'}));audio.src=url}
  else{audio.removeAttribute('src');audio.load()}
 }
 function change(edit){
  const next=structuredClone(state);edit(next);next.exported=null
  if(new Blob([JSON.stringify(next)]).size>395000)return message('مساحة المشروع ممتلئة. قصّر الصوت المستورد.')
  history.push(state);if(history.length>8)history.shift();state=next;onChange(state);render()
 }
 function add(trackName,pcm,source='sample'){
  if(state.tracks.length>=8)return message('يمكن إضافة ثمانية مسارات.')
  change(next=>next.tracks.push({name:trackName.slice(0,80),source,pcm:pack(pcm),speed:1,gain:1,offset:0}))
 }
 const file=el('input');file.type='file';file.accept='audio/*';file.hidden=true
 async function decodeSource(blob,label,source){
  if(blob.size>20*1024*1024)return message('اختر ملفًا أصغر من ٢٠ ميغابايت.')
  let ctx
  try{ctx=new (window.AudioContext||window.webkitAudioContext)();const data=await ctx.decodeAudioData(await blob.arrayBuffer());if(disposed)return
   const channel=data.getChannelData(0),size=Math.min(rate*15,Math.floor(data.duration*rate));if(!size)return message('المقطع فارغ.')
   add(label,Uint8Array.from({length:size},(_,i)=>Math.round(128+Math.max(-1,Math.min(1,channel[Math.floor(i*data.sampleRate/rate)]))*127)),source)
   if(data.duration>15)message('استُوردت أول ١٥ ثانية.')
  }catch{message('تعذرت قراءة التسجيل الصوتي.')}finally{await ctx?.close()}
 }
 file.onchange=()=>{const source=file.files[0];file.value='';if(source)decodeSource(source,source.name,'import')}
 let stream=null,recorder=null,timer
 function release(){clearTimeout(timer);stream?.getTracks().forEach(t=>t.stop());stream=null;recorder=null}
 const record=button('تسجيل بالميكروفون',async()=>{
  if(recorder?.state==='recording'){recorder.stop();return}
  record.disabled=true
  try{
   stream=await navigator.mediaDevices.getUserMedia({audio:true})
   if(disposed){release();return}
   recorder=new MediaRecorder(stream);const chunks=[]
   recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   recorder.onstop=()=>{const blob=new Blob(chunks,{type:recorder.mimeType});release();record.textContent='تسجيل بالميكروفون';if(!disposed)decodeSource(blob,'تسجيل صوتي','microphone')}
   recorder.start();record.textContent='إيقاف التسجيل';timer=setTimeout(()=>{if(recorder?.state==='recording')recorder.stop()},15000)
  }catch{release();message('تعذر تشغيل الميكروفون. يمكنك استيراد تسجيل من جهازك.')}finally{record.disabled=false}
 })
 function exportFile(){
  if(!state.tracks.length||!name.value.trim())return message('أضف مسارًا واكتب اسم الملف.')
  const filename=name.value.trim().replace(/\.wav$/i,'')+'.wav',anchor=el('a');anchor.href=url;anchor.download=filename;anchor.click()
  state={...state,exported:{name:filename,pcm:pack(mix(state.tracks))}};onChange(state);message('صُدّر المزيج بصيغة WAV.')
 }
 const downloadArea=el('span');let mp3Url='',worker=null;
 function clearExport(){
  worker?.terminate();worker=null;downloadArea.replaceChildren();
  if(mp3Url)URL.revokeObjectURL(mp3Url);mp3Url='';
 }
 function prepareMp3(){
  if(!state.tracks.length||!name.value.trim())return message('أضف مسارًا واكتب اسم الملف.');
  clearExport();
  const filename=name.value.trim().replace(/\.(?:wav|mp3)$/i,'')+'.mp3';
  try{
   worker=new Worker(new URL('mp3-worker.mjs',import.meta.url));
   worker.onerror=()=>{clearExport();message('تعذر ترميز الصوت. أعد المحاولة.');};
   worker.onmessage=({data})=>{
    worker.terminate();worker=null;
    if(!(data instanceof Blob)||!data.size)return message('تعذر إنشاء MP3.');
    mp3Url=URL.createObjectURL(data);const link=el('a','تنزيل '+filename);link.href=mp3Url;link.download=filename;
    link.onclick=()=>{state={...state,exported:{format:'mp3',name:filename,bytes:data.size}};onChange(state);};
    downloadArea.append(link);message('نسخة MP3 جاهزة للتنزيل.');
   };
   message('جارٍ ترميز المزيج على الجهاز…');const pcm=mix(state.tracks);worker.postMessage({pcm,rate},[pcm.buffer]);
  }catch{clearExport();message('تعذر تشغيل مرمّز الصوت.');}
 }
 const project=el('input');project.type='file';project.accept='.json';project.hidden=true
 project.onchange=async()=>{const f=project.files[0];project.value='';if(!f)return
  try{if(f.size>395000)throw Error('المشروع أكبر من مساحة المعمل.');const tracks=readProject(await f.text());if(!disposed)change(next=>{next.tracks=tracks})}catch{message('تعذر فتح مشروع الصوت.')}
 }
 function saveProject(){
  const blob=new Blob([JSON.stringify({format:'maamel-audio-1',tracks:state.tracks})],{type:'application/json'})
  const link=el('a'),objectUrl=URL.createObjectURL(blob);link.href=objectUrl;link.download=(name.value.trim().replace(/\.wav$/i,'')||'مشروع')+'.maamel-audio.json';link.click();setTimeout(()=>URL.revokeObjectURL(objectUrl),1000)
 }
 root.tabIndex=0;root.onkeydown=e=>{if(e.code==='Space'&&!['INPUT','BUTTON','SELECT','AUDIO'].includes(e.target.tagName)){e.preventDefault();if(audio.paused&&url)audio.play().catch(()=>message('تعذر التشغيل.'));else audio.pause()}}
 toolbar.append(button('فتح مشروع',()=>project.click()),project,button('حفظ المشروع على الجهاز',saveProject),record,button('استيراد صوت',()=>file.click()),file,field('عينة تدريبية',samples),button('إضافة مسار',()=>add(samples.selectedOptions[0].text,sample(Number(samples.value)))),button('تراجع',()=>{if(history.length){state=history.pop();onChange(state);render()}}))
 root.append(el('h2','محرر الصوت متعدد المسارات'),toolbar,list,previewAudio,audio,field('اسم ملف التصدير',name),button('تصدير WAV',exportFile),button('تجهيز MP3',prepareMp3),downloadArea,status);const credits=el('details'),license=el('a','ترخيص LAME'),source=el('a','شفرة المرمّز'),upstream=el('a','مشروع LAME');license.href='/vendor/lamejs/COPYING';source.href='/vendor/lamejs/lame.all.js';upstream.href='https://lame.sourceforge.net/';upstream.rel='noreferrer';credits.append(el('summary','مرمّز MP3'),el('p','يستخدم المعمل LAME عبر lamejs 1.2.1. يعمل الترميز داخل الجهاز.'),license,' · ',source,' · ',upstream);root.append(credits);host.replaceChildren(link,root);render()
 return ()=>{disposed=true;clearExport();previewAudio.pause();if(previewUrl)URL.revokeObjectURL(previewUrl);if(recorder?.state==='recording')recorder.stop();else release();audio.pause();if(url)URL.revokeObjectURL(url)}
}
