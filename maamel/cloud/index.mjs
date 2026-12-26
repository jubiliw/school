import {initial,imageType,rotatePhoto} from './model.mjs';
export function mount(host,state,onChange){
 let s={...initial(),...state},mode='files',busy=false,viewName='',shareName=null,timer=null;
 const root=document.createElement('section');root.dir='rtl';root.className='mx-cloud';
 root.innerHTML='<style>.mx-cloud header{background:#17639a;color:white;padding:14px}.mx-cloud nav,.mx-cloud article{display:flex;flex-wrap:wrap;gap:10px;padding:14px;align-items:center}.mx-cloud label{display:inline-grid;gap:4px}.mx-cloud output{display:block;padding:6px}.mx-cloud article{min-height:130px;align-content:start}</style><header>محرك الملفات · مساحة تدريبية</header><nav></nav><article></article><output role="status"></output>';
 host.replaceChildren(root);const nav=root.querySelector('nav'),area=root.querySelector('article'),status=root.querySelector('output');
 function node(parent,tag,text){const el=document.createElement(tag);el.textContent=text||'';parent.append(el);return el;}
 function btn(parent,title,action){const b=node(parent,'button',title);b.type='button';b.onclick=action;return b;}
 function save(next){s=next;onChange(s);draw();}
 function update(id,patch){save({...s,folders:s.folders.map(f=>f.id===id?{...f,...patch}:f)});}
 function stop(){if(timer!==null){clearInterval(timer);timer=null;}}
 function draw(){if(mode!=='photo')stop();nav.replaceChildren();area.replaceChildren();
 const f=s.folders.find(f=>f.id===s.current);
 btn(nav,'ملفاتي',()=>{mode='files';save({...s,current:null});});
 if(!f){
  btn(nav,'جديد · مجلد',()=>{mode='new';draw();});
  if(mode==='new'){const l=node(area,'label','اسم المجلد'),input=node(l,'input');input.maxLength=80;btn(area,'إنشاء',()=>{const name=input.value.trim();if(!name||s.folders.some(f=>f.name===name)){status.textContent='أدخل اسمًا جديدًا.';return;}mode='files';save({...s,folders:[...s.folders,{id:crypto.randomUUID(),name,files:[],share:null}]});});}
  for(const folder of s.folders)btn(area,'▣ '+folder.name,()=>{mode='files';save({...s,current:folder.id});});return;
 }
 node(nav,'strong',f.name);btn(nav,'مشاركة',()=>{shareName=null;mode='share';draw();});btn(nav,'الملفات',()=>{mode='files';draw();});
 if(mode==='photo'){
  const photos=f.files.filter(imageType),index=photos.findIndex(file=>file.name===viewName),file=photos[index];
  if(!file){stop();mode='files';draw();return;}
  const advance=delta=>{viewName=photos[(index+delta+photos.length)%photos.length].name;draw();};
  const frame=node(area,'figure'),image=node(frame,'img');image.alt=file.name;
  image.style.cssText='display:block;width:240px;height:240px;max-width:100%;object-fit:contain';
  image.style.transform='rotate('+90*(file.turns??0)+'deg)';image.src='data:'+imageType(file)+';base64,'+file.data;
  node(frame,'figcaption',file.name+' · '+(index+1)+' / '+photos.length);
  btn(area,'الصورة السابقة',()=>advance(-1)).disabled=photos.length<2;
  btn(area,'الصورة التالية',()=>advance(1)).disabled=photos.length<2;
  btn(area,'تدوير الصورة',()=>update(f.id,{files:f.files.map(item=>item===file?rotatePhoto(item):item)}));
  btn(area,timer===null?'تشغيل عرض الشرائح':'إيقاف عرض الشرائح',()=>{
   if(timer!==null)stop();else timer=setInterval(()=>{
    if(!root.isConnected){stop();return;}
    const n=photos.findIndex(item=>item.name===viewName);
    viewName=photos[(n+1)%photos.length].name;draw();
   },2500);draw();
  }).disabled=photos.length<2;
  const link=node(area,'a','تنزيل الصورة الأصلية');link.href=image.src;link.download=file.name;
  btn(area,'حذف الصورة',()=>{
   stop();nav.replaceChildren();area.replaceChildren();
   node(area,'p','حذف '+file.name+' من هذا المجلد؟');
   btn(area,'إلغاء',draw);btn(area,'تأكيد الحذف',()=>{mode='files';update(f.id,{files:f.files.filter(item=>item!==file)});});
  });
  return;
 }
 if(mode==='share'){
  const target=shareName===null?f:f.files.find(file=>file.name===shareName);
  if(!target){mode='files';draw();return;}
  node(area,'strong','مشاركة '+target.name);
  const recipients=['science@example.test','arts@example.test','tech@example.test'].map(email=>{const l=node(area,'label',email),input=node(l,'input');input.type='checkbox';input.checked=target.share?.recipients.includes(email)||false;return {email,input};});
  const label=node(area,'label','رسالة المشاركة'),msg=node(label,'textarea');msg.maxLength=400;msg.value=target.share?.message||'';
  const access=node(area,'label','السماح بالتحرير'),edit=node(access,'input');edit.type='checkbox';edit.checked=!!target.share?.edit;
  btn(area,'إرسال',()=>{const ids=recipients.filter(v=>v.input.checked).map(v=>v.email);if(!ids.length){status.textContent='اختر مستلمًا من دليل التدريب.';return;}mode='files';const share={recipients:ids,message:msg.value,edit:edit.checked};update(f.id,target===f?{share}:{files:f.files.map(file=>file===target?{...file,share}:file)});status.textContent='حُفظت المشاركة داخل المحاكاة.';});return;
 }
 const l=node(area,'label','تحميل ملفات من جهازك'),pick=node(l,'input');pick.type='file';pick.multiple=true;pick.accept='.csv,.xlsx,.doc,.docx,.odt,.txt,.json,.png,.jpg,.jpeg,.webp';
 pick.onchange=async()=>{if(busy)return;busy=true;const chosen=[...pick.files];try{
 const total=s.folders.flatMap(f=>f.files).reduce((n,x)=>n+x.data.length,0);
 if(total+chosen.reduce((n,x)=>n+4*Math.ceil(x.size/3),0)>360000)throw Error('يتجاوز الاختيار مساحة النشاط. اختر صورًا أصغر.');
 const files=[];for(const file of chosen){if(!file.size||!(/\.(csv|xlsx|docx?|odt|txt|json|png|jpe?g|webp)$/i).test(file.name))throw Error('نوع ملف غير مدعوم أو ملف فارغ.');
 if(files.some(x=>x.name===file.name)||f.files.some(x=>x.name===file.name))throw Error('اسم الملف مستخدم بالفعل.');
 const bytes=new Uint8Array(await file.arrayBuffer());let raw='';for(const byte of bytes)raw+=String.fromCharCode(byte);files.push({name:file.name,data:btoa(raw)});}
 if(!root.isConnected)return;
 const latest=s.folders.find(folder=>folder.id===f.id);
 if(!latest||files.some(file=>latest.files.some(existing=>existing.name===file.name)))throw Error('تغيّر المجلد أثناء التحميل. أعد اختيار الملفات.');
 update(f.id,{files:[...latest.files,...files]});status.textContent='اكتمل التحميل.';
 }catch(e){status.textContent=e.message;}finally{busy=false;}};
 for(const file of f.files){btn(area,'مشاركة '+file.name,()=>{shareName=file.name;mode='share';draw();});if(imageType(file)){btn(area,file.name,()=>{viewName=file.name;mode='photo';draw();});continue;}const link=node(area,'a',file.name);link.href='data:application/octet-stream;base64,'+file.data;link.download=file.name;link.onclick=()=>{file.downloaded=true;onChange(structuredClone(s));};}
 if(f.share)node(area,'p','تمت المشاركة مع '+f.share.recipients.join('، ')+(f.share.edit?' · يمكن التحرير':' · عرض فقط'));
 }
 draw();return stop;
}
