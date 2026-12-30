import {el,field,button,select} from '../office-common/ui.mjs';
import {mount as sheetEditor} from '../sheets/index.mjs';
import {initial as newSheet} from '../sheets/model.mjs';
import {mount as slidesEditor} from '../slides/index.mjs';
import {initial as newSlides} from '../slides/model.mjs';
import {initial,peers,permission} from './model.mjs';
export function mount(host,input,onChange){
 const s=structuredClone(input||initial());let user='المالك',folder=null,file=null,sharing=false,sharedView=false,copiedLink='',closeEditor=null;
 const root=el('section'),bar=el('header'),area=el('article'),status=el('output');root.dir='rtl';host.replaceChildren(root);root.append(bar,area,status);
 const style=el('style');style.textContent='.drive-lab{background:#f5f8fc;color:#22354a;padding:1rem;border:1px solid #ccd7e2;border-radius:1rem}.drive-lab header,.drive-lab article{display:flex;align-items:center;gap:.6rem;flex-wrap:wrap;padding:.7rem}.drive-lab article{background:white}.drive-lab img{max-width:140px}.drive-lab label{display:inline-grid}.drive-lab h2{width:100%}';root.className='drive-lab';root.append(style);
 const save=()=>{onChange(structuredClone(s));draw();};
 function navigate(dir,doc){folder=dir;file=doc;sharing=false;status.textContent='';draw();}
 function upload(label,accept,commit){
  const input=el('input');input.type='file';input.accept=accept;area.append(field(label,input));
  const acceptFile=async f=>{const actor=user,targetFolder=folder,targetFile=file;if(!f)return;
   try{if(!f.size||f.size>220000||JSON.stringify(s).length+f.size*1.4>350000)throw Error('اختر ملفًا أصغر ضمن مساحة النشاط.');
    if(!accept.split(',').some(ext=>f.name.toLowerCase().endsWith(ext)))throw Error('نوع ملف غير مدعوم.');
    const bytes=new Uint8Array(await f.arrayBuffer());if(user!==actor||folder!==targetFolder||file!==targetFile||!input.isConnected)return;let raw='';for(const b of bytes)raw+=String.fromCharCode(b);commit(f,btoa(raw));save();
   }catch(e){status.textContent=e.message;}
  };
  input.onchange=()=>acceptFile(input.files[0]);
  const zone=input.parentElement;
  zone.ondragover=e=>{e.preventDefault();};
  zone.ondrop=e=>{e.preventDefault();acceptFile(e.dataTransfer?.files[0]);};
 }
 function draw(){
  closeEditor?.();closeEditor=null;
  bar.replaceChildren(el('strong','Drive'));area.replaceChildren();
  const actor=select('الدور التدريبي',['المالك',...peers].map(p=>[p,p]),v=>{user=v;sharedView=false;navigate(null,null);});actor.value=user;
  bar.append(field('معاينة بصفة',actor),button(user==='المالك'?'ملفاتي':'تمت مشاركتها معي',()=>{sharedView=false;navigate(null,null);}));
  if(user==='المالك')bar.append(button('تمت مشاركتها معي',()=>{sharedView=true;navigate(null,null);}));
  const entry=el('input');entry.value=copiedLink;entry.placeholder='drive-lab/…';entry.dir='ltr';
  bar.append(field('رابط داخل المعمل',entry),button('فتح الرابط',()=>{
   const path=entry.value.trim(),target=s.files.find(f=>'drive-lab/'+f.id===path);
   if(!target||!permission(s,target,user)){status.textContent='لا يمكن فتح هذا المستند بهذه الصلاحية.';return;}
   copiedLink=path;target.linkVisits=[...new Set([...(target.linkVisits||[]),user])];onChange(structuredClone(s));navigate(null,target);
  }));
  const item=file||folder,rights=item?permission(s,item,user):user==='المالك'?'محرر':'';
  if(item){area.append(el('h2',item.name));if(user==='المالك'&&!item.shared)area.append(button('مشاركة',()=>{sharing=!sharing;draw();}));}
  if(sharing&&item&&user==='المالك'){
   for(const p of peers){const sel=select(p,['','مشاهد','معلّق','محرر'].map(r=>[r,r||'بدون إذن']),v=>{item.access[p]=v;save();});sel.value=item.access[p]||'';area.append(field(p,sel));}
   const note=el('textarea');note.maxLength=500;note.value=item.shareMessage||'';
   area.append(field('رسالة المشاركة التدريبية',note),button('تم',()=>{item.shareMessage=note.value.trim();sharing=false;save();}));return;
  }
  if(file){
   area.append(button('نسخ الرابط داخل المعمل',()=>{copiedLink='drive-lab/'+file.id;entry.value=copiedLink;status.textContent='نُسخ الرابط إلى حافظة المعمل.';}));
   if(file.kind==='sheets'||file.kind==='slides'){
    const panel=el('section'),doc=file,editor=user;
    panel.style.width='100%';area.append(panel);
    const mount=doc.kind==='sheets'?sheetEditor:slidesEditor;
    closeEditor=mount(panel,doc.content,updated=>{
     if(file!==doc||user!==editor||permission(s,doc,user)!=='محرر')return;
     doc.content=updated;doc.edited=true;onChange(structuredClone(s));
    });
    if(rights!=='محرر')panel.inert=true;
   }else if(typeof file.body==='string'){
    const editor=el('textarea');editor.value=file.body;editor.readOnly=rights!=='محرر';editor.maxLength=6000;
    editor.oninput=()=>{file.body=editor.value;onChange(structuredClone(s));};area.append(field('نص المستند',editor));
   }
   const download=el('a','تنزيل المستند الأصلي');download.href='data:application/octet-stream;base64,'+file.data;download.download=file.name;download.onclick=()=>{file.downloaded=true;onChange(structuredClone(s));};if(file.data)area.append(download);
   if(rights==='محرر')upload('إضافة صورة للمراجعة','.jpg,.jpeg,.png,.webp',(f,data)=>{
    if(file.images.some(img=>img.data===data))throw Error('هذه الصورة موجودة في المستند.');file.images.push({author:user,name:f.name,mime:f.name.toLowerCase().endsWith('.png')?'png':f.name.toLowerCase().endsWith('.webp')?'webp':'jpeg',data});
   });
   for(const im of file.images){const img=el('img');img.alt=im.name;img.src='data:image/'+im.mime+';base64,'+im.data;area.append(img,el('span',im.author));}
   if(file.native&&['محرر','معلّق'].includes(rights)){
    const chat=el('details'),history=el('div'),message=el('input');message.maxLength=400;
    chat.append(el('summary','محادثة داخل الملف التدريبي'),history,field('رسالة قصيرة',message),button('إضافة إلى المحادثة',()=>{
     if(!message.value.trim()||(file.chat||[]).length>=40)return;
     const entry={author:user,text:message.value.trim()};(file.chat||=[]).push(entry);history.append(el('p',entry.author+' · '+entry.text));message.value='';onChange(structuredClone(s));
    }));
    for(const entry of file.chat||[])history.append(el('p',entry.author+' · '+entry.text));area.append(chat);
   }
   for(const c of file.comments)area.append(el('p',c.author+' · '+c.text));
   if(['محرر','معلّق'].includes(rights)){const box=el('textarea');box.maxLength=500;area.append(field('تعليق',box),button('إرسال التعليق',()=>{if(box.value.trim()&&file.comments.length<40){file.comments.push({author:user,text:box.value.trim()});save();}}));}return;
  }
  if(!folder&&!(sharedView&&user==='المالك')){
   if(user==='المالك'){const name=el('input');name.maxLength=100;area.append(field('اسم المجلد',name),button('مجلد جديد',()=>{if(name.value.trim()&&s.folders.length<40){s.folders.push({id:crypto.randomUUID(),name:name.value.trim(),access:{}});save();}}));}
   for(const f of s.folders.filter(f=>permission(s,f,user)))area.append(button('▣ '+f.name,()=>navigate(f,null)));
  }
  if(rights==='محرر'&&!sharedView){
   const title=el('input');title.maxLength=100;
   function create(kind){

    const name=title.value.trim();if(!name||s.files.length>=40){status.textContent='اكتب اسمًا وتحقق من مساحة الملفات.';return;}
    const doc={id:crypto.randomUUID(),native:true,name,body:'',parent:folder?.id||null,access:{},author:user,comments:[],images:[]};
    if(kind!=='document'){delete doc.body;doc.kind=kind;doc.content=kind==='sheets'?newSheet('drive-blank'):newSlides();}
    s.files.push(doc);file=doc;save();
   }
   area.append(field('اسم المستند الجديد',title),button('إنشاء مستند',()=>create('document')),button('إنشاء جدول بيانات',()=>create('sheets')),button('إنشاء عرض تقديمي',()=>create('slides')));
  }
  if(rights==='محرر'&&!sharedView)upload('اختر ملفًا أو أسقطه هنا','.docx,.doc,.txt,.odt',(f,data)=>{if(s.files.length>=40)throw Error('بلغت حد الملفات.');s.files.push({id:crypto.randomUUID(),name:f.name,data,parent:folder?.id||null,access:{},author:user,comments:[],images:[]});});
  for(const f of s.files.filter(f=>permission(s,f,user)&&(user!=='المالك'||Boolean(f.shared)===sharedView)&&(folder?f.parent===folder.id:!f.parent||user!=='المالك'&&!permission(s,s.folders.find(d=>d.id===f.parent)||{},user)))){
   area.append(button(f.name,()=>navigate(folder,f)));if(rights==='محرر'&&!f.shared)area.append(button('حذف '+f.name,()=>{if(confirm('حذف هذا الملف من المجلد؟')){s.files=s.files.filter(x=>x!==f);save();}}));
  }
 }
 draw();return ()=>closeEditor?.();
}
