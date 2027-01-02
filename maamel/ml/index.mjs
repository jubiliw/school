import {imageFromAddress,renderGallery} from './gallery.mjs';
import {el,field,button,select} from '../office-common/ui.mjs';
import {initial,train,classify} from './model.mjs';
import {classifierFile} from './exchange.mjs';
async function readImage(file){
 if(!['image/png','image/jpeg'].includes(file.type)||file.size>8*1024*1024)throw Error('اختر صورة PNG أو JPEG أصغر من 8 ميغابايت');
 const img=new Image(),url=URL.createObjectURL(file);try{
  img.src=url;await img.decode();
  const canvas=document.createElement('canvas');canvas.width=canvas.height=56;
  const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,56,56);
  const ratio=Math.min(56/img.width,56/img.height),w=img.width*ratio,h=img.height*ratio;ctx.drawImage(img,(56-w)/2,(56-h)/2,w,h);
  const data=ctx.getImageData(0,0,56,56).data,vector=Array(48).fill(0);
  for(let y=0;y<56;y++)for(let x=0;x<56;x++){const cell=(Math.floor(y/14)*4+Math.floor(x/14))*3;for(let i=0;i<3;i++)vector[cell+i]+=data[(y*56+x)*4+i]/196;}
  return {vector:vector.map(Math.round),thumb:canvas.toDataURL('image/jpeg',.56)};
 }finally{URL.revokeObjectURL(url);}
}
export function mount(host,data,change){
 const s=structuredClone(data||initial()),root=el('section'),groups=el('div'),testing=el('section'),msg=el('output'),label=el('input');
 root.dir='rtl';msg.setAttribute('aria-live','polite');label.maxLength=60;
 function commit(reset){if(reset){s.model=null;s.tests=[];}change(structuredClone(s));draw();}
 function picker(title,multiple,apply){
  const input=el('input');input.type='file';input.accept='image/png,image/jpeg';input.multiple=multiple;input.onchange=async()=>{input.disabled=true;
   try{const files=[...input.files];if(!files.length)return;if(files.length>24)throw Error('حدّد حتى 24 صورة');const pics=[];for(const f of files)pics.push(await readImage(f));if(host.contains(input))apply(pics);}
   catch(e){msg.textContent=e.message;}finally{input.value='';input.disabled=false;}
  };return field(title,input);
 }
 function draw(){
  groups.replaceChildren();for(const g of s.groups){const box=el('fieldset');
   const add=pics=>{
    if(!host.contains(box))return;
    if(g.samples.length+pics.length>24)throw Error('الحد 24 صورة لكل فئة');
    g.samples.push(...pics);commit(true);
   };
   box.append(el('legend',g.label+' · '+g.samples.length+' صورة'),picker('أضف صور التدريب أو اسحبها إلى هذه الفئة',true,add));
   box.ondragover=e=>e.preventDefault();
   box.ondrop=async e=>{
    e.preventDefault();
    try{const files=Array.from(e.dataTransfer.files);if(!files.length)return;
     if(files.length+g.samples.length>24)throw Error('الحد 24 صورة لكل فئة');
     add(await Promise.all(files.map(readImage)));
    }catch(error){msg.textContent=error.message;}
   };
   const address=el('input');address.placeholder='الصق رابط الصورة';
   box.append(field('رابط صورة من مكتبة المعمل',address),button('إضافة من الرابط',async()=>{
    try{const pic=await readImage(await imageFromAddress(address.value.trim()));add([pic]);}catch(error){msg.textContent=error.message;}
   }));
   for(const sample of g.samples){const b=button('',()=>{g.samples=g.samples.filter(v=>v!==sample);commit(true);});b.title='حذف الصورة';b.setAttribute('aria-label','حذف صورة من '+g.label);const thumb=el('img');thumb.src=sample.thumb;thumb.alt='';b.append(thumb);box.append(b);}
   box.append(button('حذف الفئة',()=>{s.groups=s.groups.filter(v=>v!==g);commit(true);}));groups.append(box);
  }
  testing.replaceChildren();if(!s.model)return;
  const options=s.groups.map(g=>[g.label,g.label]),expected=select('التسمية الصحيحة لصورة الاختبار',options,()=>{});
  testing.append(button('تصدير النموذج إلى معمل سكراتش',()=>{
   const blob=new Blob([JSON.stringify(classifierFile(s))],{type:'application/json'}),url=URL.createObjectURL(blob);
   const a=el('a');a.href=url;a.download='image-classifier.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }),el('h3','اختبار النموذج'),field('التسمية المتوقعة',expected),picker('صورة جديدة للاختبار',false,([p])=>{if(s.tests.length>=40) s.tests.shift();s.tests.push({expected:expected.value,vector:p.vector});commit(false);}));
  for(const trial of s.tests){const actual=classify(s.model,trial.vector);testing.append(el('p','المتوقع: '+trial.expected+' · تصنيف النموذج: '+actual.label+' · مؤشر الثقة النسبي: '+actual.confidence+'٪'));}
 }
 const name=el('input');name.maxLength=80;name.value=s.projectName||'';
 name.oninput=()=>{s.projectName=name.value;change(structuredClone(s));};
 root.append(el('h2','تعلم الآلة بالصور'),field('اسم مشروع الصور',name),field('اسم الفئة',label),button('إضافة فئة',()=>{const name=label.value.trim();if(!name||s.groups.length>=8||s.groups.some(g=>g.label===name)){msg.textContent='اختر اسمًا مختلفًا في حدود ثماني فئات';return;}s.groups.push({label:name,samples:[]});label.value='';commit(true);}),groups,button('تدريب النموذج',()=>{try{s.model=train(s.groups);s.tests=[];msg.textContent='اكتمل التدريب';commit(false);}catch(e){msg.textContent=e.message;}}),msg,testing);
 renderGallery(root);host.replaceChildren(root);draw();
}
