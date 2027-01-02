import {el,field,button} from '../office-common/ui.mjs';
import {pictureFromFile,safeSource} from '../word/picture.mjs';
import {initial} from './model.mjs';

export function mount(host,input,change){
 const state={...initial(),...structuredClone(input)},root=el('section'),prompt=el('textarea'),note=el('textarea'),status=el('output');
 root.dir='rtl';root.style.cssText='display:grid;gap:1rem';host.replaceChildren(root);
 const save=()=>change(structuredClone(state));
 prompt.maxLength=1200;prompt.value=state.prompt;prompt.oninput=()=>{state.prompt=prompt.value;save();};
 note.maxLength=1200;note.value=state.note;note.oninput=()=>{state.note=note.value;save();};
 const link=el('a','فتح Bing Image Creator');link.href='https://www.bing.com/images/create';link.target='_blank';link.rel='noopener noreferrer';
 status.setAttribute('role','status');
 root.append(field('وصف الصورة',prompt),button('نسخ الوصف',async()=>{
  try{await navigator.clipboard.writeText(prompt.value);status.textContent='نُسخ الوصف.';}
  catch{prompt.focus();prompt.select();status.textContent='الوصف محدد وجاهز للنسخ.';}
 }),link,el('p','يُنشئ Bing الصور في نافذة منفصلة. يمكنك أيضًا إرفاق نتائج يوفرها المعلم.'));
 const group='result-'+crypto.randomUUID();
 for(const [index,label] of ['النتيجة الأولى','النتيجة الثانية'].entries()){
  const panel=el('fieldset'),upload=el('input'),img=el('img'),caption=el('p'),prefer=el('input');
  upload.type='file';upload.accept='image/jpeg,image/png,image/webp,image/gif';prefer.type='radio';prefer.name=group;
  prefer.checked=state.preferred===index;prefer.onchange=()=>{state.preferred=index;save();};
  img.style.cssText='display:block;max-width:100%;max-height:16rem';img.alt=label;
  function preview(){
   const image=state.images[index];img.hidden=!safeSource(image?.src);img.style.display=img.hidden?'none':'block';
   if(!img.hidden)img.src=image.src;caption.textContent=image?'الوصف عند الإرفاق: '+image.prompt:'';
   prefer.disabled=img.hidden;
  }
  upload.onchange=async()=>{
   const file=upload.files[0],description=prompt.value.trim();if(!file)return;
   if(!description){status.textContent='اكتب الوصف قبل إرفاق النتيجة.';upload.value='';return;}
   upload.disabled=true;
   try{const {src}=await pictureFromFile(file);if(!root.isConnected)return;
    state.images[index]={src,prompt:description};preview();save();status.textContent='حُفظت الصورة مع وصفها.';
   }catch{status.textContent='تعذرت قراءة الصورة. اختر ملف صورة أصغر.';}finally{upload.disabled=false;upload.value='';}
  };
  preview();panel.append(el('legend',label),field('إرفاق '+label,upload),img,caption,field('اختيار '+label,prefer));root.append(panel);
 }
 root.append(field('ما الذي طابق الوصف؟ وما الذي اختلف؟',note),status);
}
