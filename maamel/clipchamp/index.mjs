import {createLoop} from './soundtrack.mjs';
import {initial} from './model.mjs';
export function mount(host,input,onChange){
 const s=structuredClone(input||initial()),root=document.createElement('section');root.dir='rtl';host.replaceChildren(root);
 root.innerHTML='<style>.mx-film{background:#f6f4fb;padding:16px;color:#211f30}.mx-film nav,.mx-film footer{display:flex;gap:8px;flex-wrap:wrap}.mx-film article{display:grid;gap:12px;margin:12px 0}.mx-film canvas{width:min(100%,580px);max-height:430px;object-fit:contain;background:#211f30}.mx-film label{display:grid;gap:4px}</style><nav></nav><article></article><footer></footer><output role="status"></output>';root.className='mx-film';
 const nav=root.querySelector('nav'),area=root.querySelector('article'),actions=root.querySelector('footer'),note=root.querySelector('output');
 const names=['تحميل الوسائط','النمط','الطول والاتجاه','التصدير'];let busy=false,dead=false,frame,record,stream,audio;
 function release(){stream?.getTracks().forEach(t=>t.stop());stream=null;if(audio){audio.close().catch(()=>{});audio=null;}}
 function node(p,tag,text){const el=document.createElement(tag);el.textContent=text||'';p.append(el);return el;}
 function button(p,text,fn){const b=node(p,'button',text);b.type='button';b.onclick=fn;return b;}
 function save(edit=true){if(edit)s.exported=null;onChange(structuredClone(s));}
 function choice(key,title,options){const select=node(node(area,'label',title),'select');for(const [v,t] of options)node(select,'option',t).value=v;select.value=s[key]??options[0][0];select.onchange=()=>{s[key]=select.value;save();};}
 async function read(src){const img=new Image();img.src=src;await img.decode();return img;}
 async function importImages(files){
  if(busy)return;busy=true;root.setAttribute('aria-busy','true');
  try{const additions=[];for(const file of files){
   if(!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error('اختر صورة PNG أو JPEG أو WebP.');
   const url=URL.createObjectURL(file);try{const img=await read(url),factor=Math.min(1,720/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.width*factor));c.height=Math.max(1,Math.round(img.height*factor));const g=c.getContext('2d');g.fillStyle='white';g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0,c.width,c.height);additions.push({name:file.name,data:c.toDataURL('image/jpeg',.72)});}finally{URL.revokeObjectURL(url);}
   if(JSON.stringify([...s.images,...additions]).length>390000)throw Error('مساحة المشروع ممتلئة. اختر صورًا أصغر.');
  }if(!dead){s.images.push(...additions);save();draw();}
  }catch(err){note.textContent=err.message;}finally{busy=false;root.removeAttribute('aria-busy');}
 }
 function draw(){
  nav.replaceChildren();area.replaceChildren();actions.replaceChildren();names.forEach((name,i)=>{const b=button(nav,name,()=>{if(!busy&&i<s.step){s.step=i;save(false);draw();}});b.disabled=i>=s.step;b.setAttribute('aria-current',i===s.step?'step':'false');});
  if(s.step===0){
   const name=node(node(area,'label','عنوان الفيديو'),'input');name.maxLength=90;name.value=s.name;name.oninput=()=>{s.name=name.value;save();};
   const picker=node(node(area,'label','إضافة صور أو إسقاطها هنا'),'input');picker.type='file';picker.accept='image/png,image/jpeg,image/webp';picker.multiple=true;picker.onchange=()=>importImages([...picker.files]);
   area.ondragover=e=>e.preventDefault();area.ondrop=e=>{e.preventDefault();if(s.step===0)importImages([...e.dataTransfer.files]);};
   s.images.forEach((im,i)=>{const row=node(area,'div');node(row,'span',im.name);button(row,'إزالة',()=>{if(!busy){s.images.splice(i,1);save();draw();}});});
  }else if(s.step===1)choice('style','نمط الفيديو',[['','اختر النمط'],['editorial','تحريري'],['simple','بسيط']]);
  else if(s.step===2){choice('orientation','نسبة العرض إلى الارتفاع',[['landscape','أفقي'],['portrait','عمودي']]);choice('length','مدة الفيديو',[['full','الطول الكامل'],['short','مختصر']]);}
  else{choice('track','مسار الخلفية',[['none','بدون صوت'],['calm','لحن هادئ'],['upbeat','لحن نشيط']]);choice('font','خط العنوان',[['Tahoma','Tahoma'],['Arial','Arial'],['serif','Serif']]);const canvas=node(area,'canvas');canvas.width=s.orientation==='landscape'?960:540;canvas.height=s.orientation==='landscape'?540:960;
   button(actions,'معاينة',()=>play(canvas,false));button(actions,'تصدير',()=>play(canvas,true));}
  if(s.step<3)button(actions,'التالي',()=>{if(busy)return;if(s.step===0&&(!s.name.trim()||!s.images.length)||s.step===1&&!s.style){note.textContent='أكمل خيارات هذه الخطوة أولًا.';return;}s.step++;save(false);note.textContent='';draw();});
 }
 async function play(canvas,exporting){
  if(busy)return;busy=true;root.inert=true;
  try{const track=s.track||'none';let source;
   if(track!=='none'){
    const Context=globalThis.AudioContext||globalThis.webkitAudioContext;
    if(!Context)throw Error('تشغيل الخلفية الصوتية غير متاح في هذا المتصفح.');
    audio=new Context();await audio.resume();if(dead)return;source=createLoop(audio,track);
   }
   const images=await Promise.all(s.images.map(im=>read(im.data)));if(dead)return;
   const g=canvas.getContext('2d'),w=canvas.width,h=canvas.height,ms=s.length==='full'?3000:1200;
   function paint(t){const i=Math.min(images.length-1,Math.floor(t/ms)),img=images[i],k=Math.min(w/img.width,h/img.height);
    g.fillStyle=s.style==='editorial'?'#292133':'#f3f0f6';g.fillRect(0,0,w,h);g.drawImage(img,(w-img.width*k)/2,(h-img.height*k)/2,img.width*k,img.height*k);
    g.fillStyle='#20182bcd';g.fillRect(0,h-68,w,68);g.fillStyle='white';g.font='30px '+s.font;g.textAlign='center';g.fillText(s.name,w/2,h-24,w-32);}
   paint(0);if(exporting){
    if(!globalThis.MediaRecorder||!canvas.captureStream)throw Error('تصدير الفيديو غير متاح في هذا المتصفح.');
    stream=canvas.captureStream(25);
    if(source){const mix=audio.createMediaStreamDestination();source.connect(mix);stream.addTrack(mix.stream.getAudioTracks()[0]);}
    record=new MediaRecorder(stream);const chunks=[];record.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};record.onstop=()=>{release();if(dead)return;const type=chunks[0]?.type||record.mimeType,blob=new Blob(chunks,{type});if(blob.size){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=s.name+(type.includes('mp4')?'.mp4':'.webm');a.click();setTimeout(()=>URL.revokeObjectURL(url),60000);s.exported={bytes:blob.size,frames:images.length,track,font:s.font};save(false);note.textContent='اكتمل تصدير الفيلم.';}else note.textContent='تعذّر إنشاء ملف الفيديو.';busy=false;root.inert=false;};record.start();}
   if(source){if(!exporting)source.connect(audio.destination);source.start();}
   const start=performance.now();function tick(now){if(dead)return;paint(now-start);if(now-start<images.length*ms)frame=requestAnimationFrame(tick);else if(exporting)record.stop();else{release();busy=false;root.inert=false;note.textContent='انتهت المعاينة.';}}frame=requestAnimationFrame(tick);
  }catch(err){note.textContent=err.message;release();busy=false;root.inert=false;}
 }
 draw();return ()=>{dead=true;cancelAnimationFrame(frame);if(record?.state==='recording')record.stop();release();};
}
