import {verifyAttachment} from '../diagram/pdf.mjs';
import {accounts,draft,deliver,initial,contactLists,includeList} from './model.mjs';
export function mount(host,input,onChange){
 const s=structuredClone(input||initial()),root=document.createElement('section');root.dir='rtl';root.className='training-mail';host.replaceChildren(root);
 let view='البريد',folder='الوارد',active=null,query='',flaggedOnly=false;
 function el(p,t,text){const n=document.createElement(t);n.textContent=text||'';p.append(n);return n;}
 function btn(p,t,fn){const b=el(p,'button',t);b.type='button';b.onclick=fn;return b;}
 function select(p,title,items,value,cb){const n=el(el(p,'label',title),'select');for(const item of items)el(n,'option',item);n.value=value;n.onchange=()=>cb(n.value);return n;}
 function field(p,title,value,cb,tag='input'){const n=el(el(p,'label',title),tag);n.value=value||'';n.maxLength=tag==='textarea'?5000:240;if(cb)n.oninput=()=>{cb(n.value);save();};return n;}
 function save(){onChange(structuredClone(s));}
 function redraw(fn){fn();save();draw();}
 function compose(d){s.drafts[s.account]=d;view='إنشاء';save();draw();}
 function draw(){
  root.replaceChildren();el(root,'style').textContent='.training-mail{border:1px solid #c9d8e6;background:#fff;color:#182f43}.training-mail header,.training-mail nav,.training-mail main,.training-mail aside{padding:10px}.training-mail header{background:#15578c;color:#fff;display:flex;align-items:center;gap:14px;flex-wrap:wrap}.training-mail nav{background:#edf4fa;display:flex;flex-wrap:wrap;gap:5px}.training-mail .panes{display:grid;grid-template-columns:minmax(140px,1fr) minmax(200px,3fr)}.training-mail aside{background:#f5f8fa}.training-mail label{display:grid;margin:7px 0}.training-mail input,.training-mail textarea,.training-mail select{font:inherit;max-width:100%}.training-mail textarea{min-height:110px}.training-mail figure img{max-height:150px;max-width:100%}.training-mail p{white-space:pre-wrap}@media(max-width:620px){.training-mail .panes{display:block}}';
  const top=el(root,'header');el(top,'strong','بريد المعمل');select(top,'صندوق التدريب',accounts,s.account,a=>redraw(()=>{s.account=a;active=null;view='البريد';folder='الوارد';query='';flaggedOnly=false;}));
  const nav=el(root,'nav');for(const label of ['البريد','الأشخاص','التقويم'])btn(nav,label,()=>{view=label;draw();});
  btn(nav,'بريد جديد',()=>{if(s.drafts[s.account]){view='إنشاء';draw();}else compose(draft());});
  const panes=el(root,'div');panes.className='panes';const side=el(panes,'aside'),main=el(panes,'main'),status=el(root,'output');status.setAttribute('role','status');
  const who=s.account,folders=s.folders[who]||=[],contacts=s.contacts[who]||[],events=s.events[who]||[];
  for(const f of ['الوارد','المرسلة','البريد غير المرغوب فيه',...folders])btn(side,f,()=>{folder=f;active=null;view='البريد';query='';flaggedOnly=false;draw();});
  const folderName=field(side,'اسم المجلد الجديد','');btn(side,'إنشاء مجلد',()=>{const n=folderName.value.trim();if(n&&!['الوارد','المرسلة','البريد غير المرغوب فيه',...folders].includes(n))redraw(()=>{(s.folders[who]??=[]).push(n);});});
  if(view==='البريد'&&folders.includes(folder)){
   const name=field(side,'الاسم الجديد للمجلد',folder);
   btn(side,'إعادة تسمية المجلد',()=>{
    const next=name.value.trim();
    if(!next||['الوارد','المرسلة','البريد غير المرغوب فيه',...folders].includes(next)){status.textContent='اختر اسمًا مميزًا للمجلد.';return;}
    redraw(()=>{
     folders[folders.indexOf(folder)]=next;
     for(const m of s.mail)if(m.owner===who&&m.folder===folder)m.folder=next;
     (s.lastFolderRename??={})[who]={from:folder,to:next};folder=next;
    });
   });
  }
  if(view==='الأشخاص'){
   const name=field(main,'اسم جهة الاتصال',''),addr=select(main,'العنوان',accounts.filter(a=>a!==who),accounts.find(a=>a!==who),()=>{});
   const group=select(main,'قائمة جهات الاتصال',['بلا قائمة',...contactLists],'بلا قائمة',()=>{});
   btn(main,'حفظ جهة الاتصال',()=>{if(name.value.trim())redraw(()=>{s.contacts[who]=[...contacts.filter(c=>c.address!==addr.value),{name:name.value.trim(),address:addr.value,list:group.value}];});});
   for(const c of contacts){const p=el(main,'p',[c.name,c.address,c.list].filter(Boolean).join(' · '));btn(p,'تعديل',()=>{name.value=c.name;addr.value=c.address;group.value=c.list||'بلا قائمة';name.focus();});btn(p,'رسالة',()=>compose({...draft(),to:c.address}));btn(p,'حذف',()=>redraw(()=>s.contacts[who]=contacts.filter(x=>x!==c)));}return;
  }
  if(view==='التقويم'){
   const title=field(main,'عنوان الحدث',''),date=field(main,'اليوم','');date.type='date';
   btn(main,'حفظ الحدث',()=>{if(title.value.trim()&&date.value)redraw(()=>{(s.events[who]??=[]).push({title:title.value.trim(),date:date.value});});});
   for(const e of [...events].sort((a,b)=>a.date.localeCompare(b.date))){const p=el(main,'p',e.date+' · '+e.title);btn(p,'حذف',()=>redraw(()=>s.events[who]=events.filter(x=>x!==e)));}return;
  }
  if(view==='إنشاء'){
   const d=s.drafts[who]??=draft();
   const possibles=el(main,'details');el(possibles,'summary','عناوين التدريب');el(possibles,'p',accounts.join(' ، '));
   for(const [k,label] of [['to','إلى'],['cc','نسخة'],['bcc','نسخة مخفية'],['subject','الموضوع'],['body','نص الرسالة']])field(main,label,d[k],v=>d[k]=v,k==='body'?'textarea':'input');
   for(const list of contactLists){
    if(contacts.some(c=>c.list===list))btn(main,'نسخة مخفية إلى '+list,()=>redraw(()=>includeList(d,contacts,list)));
   }
   const pdf=el(el(main,'label','إرفاق مخطط PDF من معامل'),'input');pdf.type='file';pdf.accept='.pdf';
   pdf.onchange=async()=>{try{const f=pdf.files[0];if(!f)return;if(f.size>150000)throw Error('حجم المرفق يتجاوز 150 كيلوبايت');const data=new Uint8Array(await f.arrayBuffer());verifyAttachment(data);
    const attachment={name:f.name.slice(0,160),data:btoa(Array.from(data,b=>String.fromCharCode(b)).join(''))};d.attachment=attachment;save();draw();
   }catch(e){status.textContent=e.message;pdf.value='';}};
   if(d.attachment)btn(main,'إزالة '+d.attachment.name,()=>redraw(()=>delete d.attachment));
   const images=el(el(main,'label','إرفاق صور من الجهاز'),'input');images.type='file';images.accept='image/png,image/jpeg,image/webp';images.multiple=true;
   images.onchange=async()=>{try{for(const f of images.files){if(!images.accept.split(',').includes(f.type)||f.size>8000000||d.photos.length>=6)throw Error('اختر حتى ست صور بصيغة مدعومة.');const img=new Image(),url=URL.createObjectURL(f);try{img.src=url;await img.decode();const cv=document.createElement('canvas'),scale=Math.min(1,240/Math.max(img.width,img.height));cv.width=Math.max(1,Math.round(img.width*scale));cv.height=Math.max(1,Math.round(img.height*scale));cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);d.photos.push({name:f.name,data:cv.toDataURL('image/jpeg',.6)});}finally{URL.revokeObjectURL(url);}}save();draw();}catch(e){save();status.textContent=e.message;}};
   for(const p of d.photos)btn(main,'إزالة '+p.name,()=>redraw(()=>d.photos=d.photos.filter(x=>x!==p)));
   btn(main,'إرسال داخل المعمل',()=>{try{const next=structuredClone(s);deliver(next,next.drafts[who],crypto.randomUUID());if(new Blob([JSON.stringify(next)]).size>450000)throw Error('قلّل صور الرسالة أو احذف رسائل قديمة قبل الإرسال.');Object.assign(s,next);view='البريد';folder='المرسلة';active=null;save();draw();}catch(e){status.textContent=e.message;}});return;
  }
  const filter=field(main,'بحث في المجلد',query),list=el(main,'section');function messages(){list.replaceChildren();for(const m of s.mail.filter(m=>m.owner===who&&m.folder===folder&&(!flaggedOnly||m.flag)&&[m.subject,m.body,m.from].some(v=>v.includes(query))).reverse())btn(list,(m.flag?'⚑ ':'')+m.subject+' · '+m.from,()=>{active=m.id;if(flaggedOnly){(s.openedFlagged??={})[who]=m.id;save();}draw();});}
  select(main,'تصفية الرسائل',['الكل','المعلّمة'],flaggedOnly?'المعلّمة':'الكل',v=>{flaggedOnly=v==='المعلّمة';active=null;draw();});
  filter.oninput=()=>{query=filter.value;messages();};messages();
  const m=s.mail.find(m=>m.owner===who&&m.folder===folder&&m.id===active);if(!m)return;
  el(main,'h3',m.subject);el(main,'small','إلى '+m.to.join('، ')+' · نسخة '+m.cc.join('، ')+(m.bcc?.length?' · مخفية '+m.bcc.join('، '):''));el(main,'p',m.body);
  if(m.attachment)btn(main,'تنزيل '+m.attachment.name,()=>{try{const data=Uint8Array.from(atob(m.attachment.data),c=>c.charCodeAt(0));verifyAttachment(data);const url=URL.createObjectURL(new Blob([data],{type:'application/pdf'})),a=document.createElement('a');a.href=url;a.download=m.attachment.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);}catch{status.textContent='تعذر فتح المرفق';}});
  for(const p of m.photos||[]){const figure=el(main,'figure'),img=el(figure,'img');img.src=p.data;img.alt=p.name;const a=el(figure,'a','تنزيل '+p.name);a.href=p.data;a.download=p.name.replace(/\.[^.]+$/,'')+'.jpg';}
  btn(main,'رد',()=>compose({...draft(),parent:m.id,to:m.from,subject:'رد: '+m.subject}));
  btn(main,'رد على الكل',()=>compose({...draft(),parent:m.id,to:[...new Set([m.from,...m.to,...m.cc])].filter(a=>a!==who).join(', '),subject:'رد: '+m.subject}));
  btn(main,'إعادة توجيه',()=>compose({...draft(),parent:m.id,subject:'إعادة توجيه: '+m.subject,body:m.body,photos:structuredClone(m.photos)}));
  btn(main,'علامة للمتابعة',()=>redraw(()=>{m.flag=!m.flag;if(!m.flag&&flaggedOnly)active=null;}));btn(main,'حذف الرسالة',()=>redraw(()=>s.mail=s.mail.filter(x=>x!==m)));
  select(main,'نقل إلى',[folder,...['الوارد','المرسلة','البريد غير المرغوب فيه',...folders].filter(f=>f!==folder)],folder,v=>redraw(()=>{m.folder=v;active=null;}));
 }
 draw();
}
