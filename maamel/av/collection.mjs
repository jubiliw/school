import {rate,pack,unpack,wav} from './model.mjs';

export function collectionPanel(root,read,update,playIntro){
 const box=document.createElement('details'),summary=document.createElement('summary');
 summary.textContent='مجلد الفريق وبطاقة الاستماع';box.append(summary);root.append(box);
 const make=(tag,label)=>{const e=document.createElement(tag);if(label)e.textContent=label;return e;};
 const file=make('input');file.type='file';file.accept='audio/*';
 const player=make('audio');player.controls=true;
 const status=make('output'),list=make('div'),table=make('table');
 const play=make('button','تشغيل المقدمة ثم المقاطع الأربعة');
 box.append(make('p','اكتب اسم الفريق في خانة المجلد. اختر أربعة ملفات صوتية. يحفظ المعمل أول ثماني ثوانٍ من كل ملف للاستماع والمقارنة.'),file,list,play,player,table,status);
 let url=null,dead=false,queue=[];
 function clear(){player.pause();if(url)URL.revokeObjectURL(url);url=null;}
 function listen(pcm){clear();url=URL.createObjectURL(new Blob([wav(pcm)],{type:'audio/wav'}));player.src=url;player.play().catch(()=>{status.textContent='استخدم زر التشغيل للاستماع.';});}
 function next(){const pcm=queue.shift();if(pcm)listen(pcm);}
 player.onended=next;
 play.onclick=()=>{const s=read(),intro=unpack(s.clip?.pcm),tracks=(s.tracks||[]).map(t=>unpack(t.pcm)).filter(Boolean);
  if(!intro||!tracks.length){status.textContent='احفظ المقدمة وأضف ملفات الفريق أولًا.';return;}
  playIntro();queue=[intro,...tracks];next();};
 function draw(){
  list.replaceChildren();const tracks=read().tracks||[];file.disabled=tracks.length>=4;
  tracks.forEach((t,i)=>{
   const row=make('div'),name=make('input');name.value=t.name;name.maxLength=60;name.setAttribute('aria-label','اسم الملف '+(i+1));
   name.oninput=()=>update({...read(),tracks:read().tracks.map((old,j)=>j===i?{...old,name:name.value}:old)});
   const start=make('button','استمع'),del=make('button','إزالة');start.onclick=()=>{queue=[];playIntro();const pcm=unpack(t.pcm);if(pcm)listen(pcm);};
   del.onclick=()=>{queue=[];clear();update({...read(),tracks:read().tracks.filter((_,j)=>j!==i)});draw();};
   row.append(name,start,del);list.append(row);
  });
 }
 file.onchange=async()=>{
  const f=file.files[0];if(!f)return;
  let ctx;try{
   if(f.size>12*1024*1024)throw Error('اختر ملفًا أصغر من ١٢ ميغابايت.');
   file.disabled=true;ctx=new (window.AudioContext||window.webkitAudioContext)();
   const audio=await ctx.decodeAudioData(await f.arrayBuffer());if(dead)return;
   const data=audio.getChannelData(0),size=Math.floor(Math.min(8,audio.duration)*rate);
   const pcm=Uint8Array.from({length:size},(_,i)=>Math.max(0,Math.min(255,Math.round(128+127*data[Math.floor(i*audio.sampleRate/rate)]))));
   const tracks=read().tracks||[];if(tracks.length<4)update({...read(),tracks:[...tracks,{name:f.name.replace(/\.[^.]+$/,''),pcm:pack(pcm)}]});
   status.textContent='تمت إضافة المقطع.';
  }catch(err){status.textContent=err.message||'تعذرت قراءة الصوت.';}finally{ctx?.close().catch(()=>{});file.value='';if(!dead)draw();}
 };
 const labels=['اسم المجموعة','الصوت الأول','الصوت الثاني','الصوت الثالث','الصوت الرابع'];
 const head=make('tr');labels.forEach(label=>head.append(make('th',label)));table.append(head);
 for(let r=0;r<5;r++){
  const row=make('tr');table.append(row);
  labels.forEach((label,c)=>{const td=make('td'),input=make('input');input.maxLength=60;input.style.width='min(12vw,8em)';input.setAttribute('aria-label',label+'، المجموعة '+(r+1));
   input.value=read().listening?.[r]?.[c]||'';input.oninput=()=>{const s=read(),rows=structuredClone(s.listening||[]);rows[r]??=[];rows[r][c]=input.value;update({...s,listening:rows});};td.append(input);row.append(td);
  });
 }
 draw();return {open:()=>{box.open=true;},close:()=>{dead=true;queue=[];clear();}};
}
