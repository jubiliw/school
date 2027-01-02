import {pageScript} from './page-script.mjs';
import {el,field,button} from '../office-common/ui.mjs';
import {localPath,resolveFile} from './project-path.mjs';
export const pageName=k=>localPath(k)&&/\.html?$/i.test(k);
export const cssName=k=>localPath(k)&&/\.css$/i.test(k);
export const jsName=k=>localPath(k)&&/\.js$/i.test(k);
export function projectTools(header,getState,update,open){
 const group=el('details'),head=el('summary','ملفات المشروع'),pages=el('div'),status=el('output'),asset=el('input');
 const rootName=el('input'),directory=el('input'),folder=el('input');rootName.maxLength=70;rootName.value=getState().projectName||'';rootName.onchange=()=>update({projectName:rootName.value.trim()});directory.placeholder='images';
 asset.type='file';asset.accept='image/png,image/jpeg,image/webp,video/mp4,video/webm';
 function conflict(path,kind){
  const state=getState(),pages=Object.keys(state.pages||{}),assets=Object.keys(state.assets||{}),files=[...pages,...assets],dirs=state.folders||[];
  if(files.some(file=>path.startsWith(file+'/')))return true;
  if(kind==='dir')return files.includes(path);
  return dirs.includes(path)||[...dirs,...files].some(entry=>entry.startsWith(path+'/'))||(kind==='page'?assets:pages).includes(path);
 }
 function save(){const s=getState(),key=s.name.trim(),files={...s.pages,[key]:s.source};if(conflict(key,'page')||!(pageName(key)||cssName(key)||jsName(key))||Object.keys(files).length>16||JSON.stringify(files).length>125000){status.textContent='تحقق من اسم ملف HTML أو CSS أو مساحة المشروع.';return false;}update({pages:files});draw();status.textContent='حُفظت '+key;return true;}
 function addFolder(){
  const name=folder.value.trim(),state=getState(),folders=state.folders||[];
  if(!localPath(name)||folders.length>=32||conflict(name,'dir')){status.textContent='تحقق من اسم المجلد ومساحة المشروع.';return;}
  if(!folders.includes(name))update({folders:[...folders,name]});
  folder.value='';draw();status.textContent='المجلد متاح لحفظ الملفات داخله.';
 }
 function draw(){pages.replaceChildren();for(const dir of getState().folders||[])pages.append(el('span',dir+'/'));for(const key of Object.keys(getState().pages||{}))pages.append(button(key,()=>{if(save()){const s=getState();open(key,s.pages[key]);}}));for(const key of Object.keys(getState().assets||{}))pages.append(el('span',key));}
 asset.onchange=async()=>{const f=asset.files[0];if(!f)return;try{if(!asset.accept.split(',').includes(f.type)||!f.size||f.size>160000||/[\/\\:#%?]/.test(f.name))throw Error();const data=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(f);});if(!asset.isConnected)return;const path=[directory.value.trim(),f.name].filter(Boolean).join('/');if(!localPath(path)||conflict(path,'asset'))throw Error();const assets={...getState().assets,[path]:data};if(JSON.stringify(assets).length>240000)throw Error();update({assets});draw();status.textContent='اكتب اسم الملف في الخاصية src.';}catch{status.textContent='اختر صورة أو فيديو أصغر يناسب مساحة المشروع.';}finally{asset.value='';}};
 group.append(head,field('اسم مجلد المشروع',rootName),field('اسم المجلد الفرعي',folder),button('إنشاء مجلد',addFolder),field('مجلد استيراد الوسائط',directory),button('حفظ الصفحة في المشروع',save),button('ملف JavaScript جديد',()=>{if(!save())return;let key='script.js',i=1;while(Object.hasOwn(getState().pages,key))key='script'+(i++)+'.js';open(key,'');}),button('ملف CSS جديد',()=>{if(!save())return;let key='mystyle.css',i=1;while(Object.hasOwn(getState().pages,key))key='style'+(i++)+'.css';open(key,'');}),button('صفحة جديدة',()=>{if(!save())return;let n=1;while(Object.hasOwn(getState().pages,'page'+n+'.html'))n++;open('page'+n+'.html','');}),field('إضافة صورة أو فيديو',asset),pages,status);header.after(group);draw();return save;
}
export function previewPage(frame,state,start){
 // Construct the display from an inert template. Navigation stays inside the private project.
 const allowed=new Set('style mark small big font sub sup del ins article section header footer main nav aside h1 h2 h3 h4 h5 h6 p br hr div span strong em b i u ul ol li a img video source form fieldset legend label input textarea button select option table tr td th thead tbody dl dt dd blockquote pre code'.split(' '));
 const files={...state.pages,[start]:state.source};
 if(cssName(start)||jsName(start))start=Object.keys(files).find(k=>pageName(k)&&files[k].includes(state.name))||Object.keys(files).find(pageName)||'';
 const openers=[];
 const render=(name,anchor='')=>{
  const doc=frame.contentDocument;if(!doc)return;
  const tpl=document.createElement('template');tpl.innerHTML=files[name]||'';const out=doc.createDocumentFragment(),scripts=[];
  function note(message,alert){const box=doc.createElement('aside');box.setAttribute('role',alert?'alert':'status');box.textContent=message;if(alert){const close=doc.createElement('button');close.textContent='موافق';close.onclick=()=>box.remove();box.append(close);}doc.body.append(box);}
  const execute=pageScript({now:()=>new Date(),byId:id=>doc.getElementById(id),alert:t=>note(t,true),write:t=>doc.body.append(doc.createTextNode(t))});
  const run=code=>{try{execute(code);}catch(e){note(e.message,false);}};
  function copy(n,parent){
   if(n.nodeType===3){parent.append(doc.createTextNode(n.data));return;}
   const tag=n.localName;
   if(tag==='script'){const key=(n.getAttribute('src')||'');if(!key)scripts.push(n.textContent);else {const path=resolveFile(name,key);if(jsName(path)&&Object.hasOwn(files,path))scripts.push(files[path]);}return;}
   if(!tag||['title','template','iframe','object','svg','math'].includes(tag))return;
   if(tag==='link'){
    const key=resolveFile(name,n.getAttribute('href')||'');
    if(n.getAttribute('rel')?.toLowerCase().split(/\s+/).includes('stylesheet')&&cssName(key)&&Object.hasOwn(files,key)){
     const style=doc.createElement('style');style.textContent=files[key];parent.append(style);
    }return;
   }
   const node=allowed.has(tag)?doc.createElement(tag):parent;
   if(node!==parent){
    for(const attr of ['class','style','id','dir','lang','title','alt','width','height','placeholder','for','rows','cols','value','required','checked','controls','name','type','multiple','selected'])if(n.hasAttribute(attr))node.setAttribute(attr,n.getAttribute(attr));
    if(tag==='font')for(const attr of ['face','color','size'])if(n.hasAttribute(attr))node.setAttribute(attr,n.getAttribute(attr));
    if(tag==='img'&&/^\d{1,2}$/.test(n.getAttribute('border')||''))node.setAttribute('border',n.getAttribute('border'));
    if(tag==='video'&&n.hasAttribute('muted')){
     node.defaultMuted=true;node.muted=true;node.playsInline=true;node.autoplay=n.hasAttribute('autoplay');
    }
    if(tag==='img'||tag==='video'||tag==='source'){const raw=n.getAttribute('src')||'',key=resolveFile(name,raw);const src=Object.hasOwn(state.assets||{},key)?state.assets[key]:raw;if(/^data:(?:image\/(?:png|jpeg|webp)|video\/(?:mp4|webm));base64,/i.test(src))node.setAttribute('src',src);}
    if(tag==='a'&&n.hasAttribute('href')){node.href='#';node.onclick=e=>{e.preventDefault();const [target,fragment]=n.getAttribute('href').replace(/^\.\//,'').split('#');if(!target)doc.getElementById(fragment)?.scrollIntoView();else {const key=resolveFile(name,target);if(pageName(key)&&Object.hasOwn(files,key)){
      if(n.getAttribute('target')?.toLowerCase()==='_blank')openers.push(name);
      render(key,fragment);
     }else if(/^(https?:\/\/|mailto:)/i.test(target))note('وجهة الرابط: '+n.getAttribute('href'),true);
     else note('ملف المشروع غير موجود: '+target,true);}};}
    if(['button','input'].includes(tag)&&n.hasAttribute('onclick'))node.onclick=()=>run(n.getAttribute('onclick'));
    if(tag==='form')node.onsubmit=e=>{
     e.preventDefault();
     const values=[];
     for(const control of node.elements){
      if(!control.name||control.disabled||['password','hidden','file','submit','button','reset','fieldset'].includes(control.type))continue;
      if(['checkbox','radio'].includes(control.type)&&!control.checked)continue;
      if(control.tagName==='SELECT'){for(const option of control.selectedOptions)values.push(control.name+' = '+option.value);}
      else values.push(control.name+' = '+control.value);
     }
     note('معاينة الإرسال المحلي: '+(values.join('، ')||'لا توجد حقول مسمّاة للعرض.'),true);
    };parent.append(node);
   }
   for(const child of n.childNodes)copy(child,node);
  }
  for(const n of tpl.content.childNodes)copy(n,out);doc.body.replaceChildren(out);scripts.forEach(run);doc.title=name;if(openers.length){const close=doc.createElement('button');close.textContent='إغلاق تبويب المعاينة والعودة';close.onclick=()=>render(openers.pop());doc.body.prepend(close);}if(anchor)doc.getElementById(anchor)?.scrollIntoView();
 };
 frame.setAttribute('sandbox','allow-same-origin');frame.onload=()=>render(start);frame.srcdoc='<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src &apos;none&apos;; img-src data:; media-src data:; style-src &apos;unsafe-inline&apos;; form-action &apos;none&apos;; base-uri &apos;none&apos;"><body dir="auto"></body>';
}
