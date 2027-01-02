const element=tag=>document.createElement(tag);
export function inspectionScore(rows=[]){
 const correct=rows.filter(r=>r.extension&&r.answer?.trim().toLowerCase().replace(/^\./,'')===r.extension&&r.category===r.kind);
 const count=new Set(correct.map(r=>r.name)).size;
 return {score:Math.round(100*Math.min(2,count)/2),feedback:'ملفات صُنّف نوعها وامتدادها بشكل صحيح: '+count};
}
export function mountInspection(host,previous,change){
 const rows=structuredClone(previous||[]),files=new Map(),input=element('input'),list=element('section'),preview=element('section'),status=element('output');
 let url='';
 function clear(){preview.replaceChildren();if(url)URL.revokeObjectURL(url);url='';}
 function draw(){
  list.replaceChildren();
  for(const row of rows){
   const field=element('fieldset'),legend=element('legend'),answer=element('input'),category=element('select'),open=element('button');
   legend.textContent=row.name;answer.value=row.answer||'';answer.maxLength=12;answer.setAttribute('aria-label','امتداد '+row.name);
   category.setAttribute('aria-label','نوع '+row.name);
   for(const [value,label] of [['','اختر نوع الملف'],['image','صورة'],['video','فيديو'],['audio','صوت']])category.add(new Option(label,value));
   category.value=row.category||'';answer.oninput=()=>{row.answer=answer.value;change(structuredClone(rows));};
   category.onchange=()=>{row.category=category.value;change(structuredClone(rows));};
   open.type='button';open.textContent='معاينة';open.onclick=()=>{
    clear();const file=files.get(row.name);if(!file){status.textContent='اختر الملف من جهازك مرة أخرى للمعاينة.';return;}
    const viewer=element(row.kind==='image'?'img':row.kind);viewer.controls=true;viewer.style.maxWidth='100%';viewer.style.maxHeight='320px';
    viewer.onerror=()=>{status.textContent='تعذر عرض هذا التنسيق في المتصفح.';};
    url=URL.createObjectURL(file);viewer.src=url;preview.append(viewer);status.textContent=row.name;
   };field.append(legend,open,answer,category);list.append(field);
  }
 }
 input.type='file';input.multiple=true;input.accept='image/*,video/*,audio/*';input.setAttribute('aria-label','اختيار ملفات وسائط من الجهاز');
 input.onchange=()=>{
  for(const file of input.files){
   const kind=file.type.split('/')[0],extension=file.name.match(/\.([a-z0-9]+)$/i)?.[1].toLowerCase();
   if(!['audio','video','image'].includes(kind)||!extension){status.textContent='اختر ملف وسائط له امتداد معروف.';continue;}
   const existing=rows.find(r=>r.name===file.name);if(!existing&&rows.length>=12){status.textContent='يمكن فحص 12 ملفًا في البطاقة.';continue;}
   files.set(file.name,file);if(existing)Object.assign(existing,{kind,extension});else rows.push({name:file.name,kind,extension});
  }
  change(structuredClone(rows));draw();input.value='';
 };
 host.replaceChildren(input,list,preview,status);draw();return clear;
}
