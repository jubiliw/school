export const tasks=[
 {id:'microphone-distance',title:'مقارنة وضوح الصوت',page:246,instructions:'اختر الميكروفون وسجّل العبارة نفسها من قرب، ثم من بعيد، ثم مع تغطية الميكروفون بالقماش. أوقف التسجيل في كل مرة واحفظه تحت موضعه. استمع إلى العينات واكتب الفرق الذي سمعته.'},
 {id:'sound-folder',title:'مجلد مقاطعي الصوتية',page:247,instructions:'اكتب اسم الفريق ثم افتح مجلد الفريق في المعمل. أضف أربعة مقاطع مختلفة من جهازك وسمّ كل ملف باسم يعبّر عنه.'},
 {id:'listening-table',title:'بطاقة الاستماع إلى الفرق',page:249,instructions:'مع زملائك شغّلوا مقدمة كل فريق ثم ملفاته الأربعة. سجّل اسم كل مجموعة والأصوات التي تعرفت عليها في صف مستقل. يراجع المعلم صحة التعرّف وفق ملفات الصف.'},
 {id:'record',title:'تسجيل مقدمة صوتية',instructions:'اختر مصدر الصوت. ابدأ التسجيل ثم أوقفه، واحفظ المقطع باسم «مقدمة» داخل مجلد باسم الفريق. شغّل الملف للتحقق منه.',page:248},
 {id:'watch',title:'ملاحظة تفاصيل مقطع',instructions:'شغّل مقطع التدريب، واستخدم التوقف وشريط التقديم لتعدّ الطيور وتحدد أين تظهر. اكتب إجاباتك ثم احفظها.',page:255}
];
export const rate=8000;
export function initial(){return {folder:'',name:'',sample:null,clip:null,birds:'',place:'',answers:null};}
export function pack(pcm){let out='';for(let i=0;i<pcm.length;i+=2048)out+=String.fromCharCode(...pcm.subarray(i,i+2048));return btoa(out);}
export function unpack(packed){if(typeof packed!=='string'||packed.length>160000||!packed.length)return null;try{return Uint8Array.from(atob(packed),v=>v.charCodeAt(0));}catch{return null;}}
export function testTone(seconds){const v=new Uint8Array(Math.max(1,Math.min(120000,Math.round(rate*seconds))));for(let i=0;i<v.length;i++){const t=i/rate;v[i]=128+Math.round(65*Math.sin(2*Math.PI*(t%1>.5?440:330)*t)*Math.min(1,t*24,(v.length-i)/rate*24));}return v;}
export function wav(pcm){const a=new Uint8Array(44+pcm.length),dv=new DataView(a.buffer);const str=(offset,s)=>{for(let i=0;i<s.length;i++)a[offset+i]=s.charCodeAt(i);};str(0,'RIFF');dv.setUint32(4,36+pcm.length,true);str(8,'WAVEfmt ');dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,1,true);dv.setUint32(24,rate,true);dv.setUint32(28,rate,true);dv.setUint16(32,1,true);dv.setUint16(34,8,true);str(36,'data');dv.setUint32(40,pcm.length,true);a.set(pcm,44);return a;}
export function grade(s,id){let checks;
 if(id==='microphone-distance'){
  const samples=['near','far','covered'].map(key=>s?.samples?.[key]).filter(raw=>{
   const pcm=unpack(raw);return pcm&&pcm.length>=rate/4&&pcm.some(v=>Math.abs(v-128)>3);
  });
  const count=new Set(samples).size,notes=Boolean(s?.distanceNotes?.trim());
  return {score:25*(count+Number(notes)),feedback:'عينات صوتية مختلفة: '+count+' من ٣. يراجع المعلم وصف الفروق بعد الاستماع.'};
 }
 if(id==='sound-folder'){
  const tracks=s?.tracks||[],audible=tracks.filter(t=>unpack(t.pcm)?.some(v=>Math.abs(v-128)>4));
  checks=[Boolean(s?.folder?.trim()),new Set(audible.map(t=>t.pcm)).size===4,new Set(audible.map(t=>t.name.trim()).filter(Boolean)).size===4];
  const score=Math.round(100*checks.filter(Boolean).length/3);return {score,feedback:score===100?'اكتمل مجلد الفريق.':'تحقق من اسم المجلد ووجود أربعة ملفات صوتية مختلفة ذات أسماء مميزة.'};
 }
 if(id==='listening-table'){
  const rows=(s?.listening||[]).filter(row=>row?.[0]?.trim());
  const completed=new Set(rows.filter(row=>[1,2,3,4].every(i=>row[i]?.trim())).map(row=>row[0].trim()));
  return {score:Math.round(100*Math.min(5,completed.size)/5),feedback:'مجموعات ببطاقات مكتملة: '+completed.size+' من ٥. يراجع المعلم أسماء الأصوات وفق تسجيلات الصف.'};
 }
 if(id==='watch')checks=[s?.answers?.birds==='3',s?.answers?.place==='sky'];else{const pcm=unpack(s?.clip?.pcm);const audible=pcm&&pcm.length>=rate/4&&pcm.some(v=>Math.abs(v-128)>4);checks=[Boolean(audible),Boolean(s?.clip?.folder?.trim()),s?.clip?.name==='مقدمة'];}
 const score=Math.round(100*checks.filter(Boolean).length/checks.length);return {score,feedback:score===100?'تحققت معايير النشاط.':id==='watch'?'راجع عدد الطيور وموضعها في المقطع.':'راجع محتوى التسجيل ومجلده واسمه ثم احفظ المقطع.'};}
