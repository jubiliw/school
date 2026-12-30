import {rate,pack,unpack} from '../av/model.mjs'
export const tasks=[
 {id:'mp3-mix',page:124,title:'تصدير ملف MP3',instructions:'استورد تسجيلًا أو أضف عينة تدريبية. اكتب اسم الملف ثم جهّز نسخة MP3 واضغط رابط تنزيلها. افتح الملف في مشغل الصوت للمقارنة.'},
 {id:'balance-two-tracks',page:121,title:'مزج مسارين وضبط مستواهما',instructions:'أضف صوتين مختلفين في مسارين متداخلين زمنيًا. استمع إلى المزيج ثم خفّض مستوى أحد المسارين مقارنة بالآخر.'},
 ...[['pitch',118,'تغيير نغمة جزء من الصوت'],['speed',120,'تغيير سرعة جزء من الصوت'],['delete',117,'حذف جزء من الصوت']].map(([effect,page,title])=>({id:'selection-'+effect,page,title,instructions:'أضف عينة تدريبية، وحدد جزءًا داخليًا من شكلها الموجي بإدخال زمن البداية والنهاية. اختر «'+title+'» وعاين الصوت ثم طبّق التعديل.'})),

 {id:'school-podcast',page:131,title:'البودكاست المدرسي',instructions:'سجّل فقرة قصيرة للإذاعة المدرسية أو استورد تسجيلك. استمع إليها واضبط مستواها وصدّر نسخة WAV باسم تختاره. ناقش وضوح الصوت مع زميلك.'},{id:'forest',title:'إنشاء مشهد صوتي للغابة',page:131,instructions:'استورد مقاطع صوتية من جهازك أو استخدم العينات التدريبية. غيّر نغمة مقطع وسرعته، وأضف خمسة أصوات مختلفة في مسارات مستقلة. قصّ نهايات المسارات لتنتهي معًا. استمع للمزيج وصدّره باسم G5.S2.2.1_Sample2.wav.'}]
export function initial(){return {tracks:[],exported:null}}
export function sample(kind){
 const freq=[245,610,125,380,780,92][kind]||245
 return Uint8Array.from({length:rate*2},(_,i)=>{
  const t=i/rate,pulse=Math.max(0,Math.sin(t*(kind===1?14:8)))
  return 128+Math.round(68*pulse*Math.sin(2*Math.PI*freq*t+4*Math.sin(t*18)))
 })
}
export function endTime(track){
 const length=unpack(track.pcm)?.length||0
 return track.offset+length/(rate*track.speed)
}
export function trimEnd(track,seconds){
 const pcm=unpack(track.pcm),count=Math.round((seconds-track.offset)*track.speed*rate)
 if(!pcm||!Number.isFinite(count)||count<1||count>=pcm.length)throw Error('حدد نهاية بعد بداية المسار وقبل نهايته.')
 return {...track,pcm:pack(pcm.slice(0,count)),trimmed:true}
}
// Overlap adjacent short grains so transposition preserves the track duration.
function transpose(pcm,semitones){
 if(!semitones)return pcm
 const factor=2**(semitones/12),hop=128
 const out=new Uint8Array(pcm.length)
 for(let i=0;i<out.length;i++){
  const phase=i%hop,start=i-phase,blend=(1-Math.cos(Math.PI*phase/hop))/2
  const at=index=>pcm[Math.min(pcm.length-1,Math.max(0,Math.round(index)))]
  out[i]=Math.round(blend*at(start+phase*factor)+(1-blend)*at(start-hop+(phase+hop)*factor))
 }
 return out
}
export function editSelection(track,start,end,mode,value){
 const pcm=unpack(track.pcm),first=Math.round(start*rate),last=Math.round(end*rate);
 if(!pcm||!Number.isFinite(first)||!Number.isFinite(last)||first<0||last>pcm.length||last<=first)throw Error('حدد فترة داخل المقطع قبل تطبيق التعديل.');
 const part=pcm.slice(first,last);
 let edited;
 if(mode==='delete')edited=new Uint8Array();
 else if(mode==='pitch'&&Number.isInteger(value)&&value!==0&&Math.abs(value)<=12)edited=transpose(part,value);
 else if(mode==='speed'&&Number.isFinite(value)&&value>=.5&&value<=2&&value!==1){
  edited=Uint8Array.from({length:Math.max(1,Math.round(part.length/value))},(_,i)=>part[Math.min(part.length-1,Math.floor(i*value))]);
 }else throw Error('اختر قيمة تغير النغمة أو السرعة ضمن النطاق.');
 const length=pcm.length-part.length+edited.length;
 if(!length||length>rate*15)throw Error('يجب أن يكون طول المقطع بعد التعديل أكبر من صفر وحتى 15 ثانية.');
 const output=new Uint8Array(length);
 output.set(pcm.subarray(0,first));output.set(edited,first);output.set(pcm.subarray(last),first+edited.length);
 return {...track,pcm:pack(output),selectionEdit:{mode,first,last,value}};
}
export function readProject(text){
 if(text.length>395000)throw Error('حجم المشروع يتجاوز مساحة المعمل.')
 const data=JSON.parse(text)
 if(data.format!=='maamel-audio-1'||!Array.isArray(data.tracks)||data.tracks.length>8)throw Error('صيغة مشروع غير صالحة.')
 return data.tracks.map(t=>{
  if(!t||typeof t.name!=='string'||t.name.length>80||!unpack(t.pcm)?.length||
   !Number.isFinite(t.speed)||t.speed<.5||t.speed>2||!Number.isFinite(t.offset)||t.offset<0||t.offset>10||
   !Number.isFinite(t.gain)||t.gain<0||t.gain>2||!Number.isInteger(t.pitch??0)||Math.abs(t.pitch??0)>12)throw Error('بيانات المسار غير صالحة.')
  return {name:t.name,pcm:t.pcm,source:['microphone','import'].includes(t.source)?t.source:'sample',gain:t.gain,speed:t.speed,offset:t.offset,pitch:t.pitch??0,trimmed:t.trimmed===true,...(t.selectionEdit&&['speed','pitch','delete'].includes(t.selectionEdit.mode)?{selectionEdit:{mode:t.selectionEdit.mode,first:Number(t.selectionEdit.first),last:Number(t.selectionEdit.last),value:Number(t.selectionEdit.value)}}:{})}
 })
}
export function mix(tracks){
 const parts=tracks.slice(0,8).map(t=>({t,pcm:unpack(t.pcm)})).filter(({pcm})=>pcm?.length)
 for(const part of parts)part.pcm=transpose(part.pcm,Math.min(12,Math.max(-12,Number(part.t.pitch)||0)))
 const size=Math.min(rate*15,Math.max(0,...parts.map(({t,pcm})=>Math.ceil(pcm.length/t.speed)+Math.round(t.offset*rate))))
 const sum=new Float32Array(size)
 for(const {t,pcm} of parts){
  const start=Math.round(t.offset*rate),end=Math.min(size,start+Math.ceil(pcm.length/t.speed))
  for(let i=start;i<end;i++)sum[i]+=(pcm[Math.floor((i-start)*t.speed)]-128)*t.gain
 }
 return Uint8Array.from(sum,v=>Math.max(0,Math.min(255,Math.round(128+v))))
}
export function grade(state,task='forest'){
 const tracks=(state?.tracks??[]).filter(t=>Number.isFinite(t.speed)&&t.speed>=.5&&t.speed<=2&&t.gain>0&&t.gain<=2&&t.offset>=0&&t.offset<=10&&unpack(t.pcm)?.some(v=>Math.abs(v-128)>3))
 if(task==='mp3-mix'){
  const exported=state?.exported;
  const done=tracks.length&&exported?.format==='mp3'&&/\.mp3$/i.test(exported.name)&&exported.bytes>0;
  return {score:done?100:tracks.length?50:0,feedback:done?'تم تجهيز وتنزيل ملف MP3.':'أضف مقطعًا ثم جهّز نسخة MP3 ونزّلها.'};
 }
 if(task==='balance-two-tracks'){
  const overlap=tracks.some((a,i)=>tracks.slice(i+1).some(b=>a.pcm!==b.pcm&&a.gain!==b.gain&&Math.min(a.gain,b.gain)<1&&Math.max(a.offset,b.offset)<Math.min(endTime(a),endTime(b))));
  return {score:overlap?100:new Set(tracks.map(t=>t.pcm)).size>=2?50:0,feedback:overlap?'يمتزج الصوتان بمستويين مختلفين.':'أضف صوتين مختلفين واضبط المستوى والتداخل الزمني.'};
 }
 if(['selection-pitch','selection-speed','selection-delete'].includes(task)){
  const mode=task.slice(10);
  const correct=tracks.some(t=>{
   const e=t.selectionEdit;
   if(!e||e.mode!==mode||e.first<=0||e.last>=rate*2)return false;
   return Array.from({length:6},(_,i)=>i).some(i=>{
    try{return editSelection({pcm:pack(sample(i))},e.first/rate,e.last/rate,mode,e.value).pcm===t.pcm}catch{return false}
   });
  });
  return {score:correct?100:0,feedback:correct?'تغير الجزء المحدد وبقي طرفا العينة كما هما.':'اختر عينة تدريبية وطبّق التعديل داخلها مع إبقاء الصوت قبل التحديد وبعده.'};
 }
 if(task==='school-podcast'){
  const voice=tracks.some(t=>['microphone','import'].includes(t.source))
  const exported=voice&&!!state.exported?.name?.trim()&&state.exported.pcm===pack(mix(tracks))
  return {score:voice?(exported?100:50):0,feedback:exported?'حُفظت النسخة الصوتية للتشغيل ومراجعة المعلم.':'أضف تسجيلك وصدّر النسخة الحالية.'}
 }
 const exportOK=state?.exported?.name==='G5.S2.2.1_Sample2.wav'&&tracks.length>0&&state.exported.pcm===pack(mix(tracks))
 const criteria=[[new Set(tracks.map(t=>t.pcm)).size>=5,'خمسة أصوات مختلفة'],[tracks.some(t=>t.speed!==1),'تغيير سرعة مقطع'],[tracks.some(t=>t.pitch&&Math.abs(t.pitch)<=12),'تغيير النغمة'],[tracks.length>=2&&tracks.some(t=>t.trimmed)&&Math.max(...tracks.map(endTime))-Math.min(...tracks.map(endTime))<=.025,'قص النهايات إلى توقيت واحد'],[exportOK,'تصدير المزيج الحالي بصيغة WAV بالاسم المطلوب']]
 return {score:Math.round(100*criteria.filter(([ok])=>ok).length/criteria.length),feedback:criteria.filter(([ok])=>!ok).map(([,label])=>label).join('، ')||'اكتمل المشهد الصوتي.'}
}
