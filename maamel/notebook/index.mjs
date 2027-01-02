import {lessonNotes,notesSection} from './lesson-notes.mjs';
import {el,button,field} from '../office-common/ui.mjs';
import {initial,validBook} from './model.mjs';
export function mount(host,input,onChange,task){
 const s=structuredClone(validBook(input)?input:initial());let sectionIndex=0,pageIndex=0;
 const root=el('section'),header=el('header'),sections=el('nav'),panel=el('div'),pages=el('aside'),editor=el('article'),status=el('output');root.dir='rtl';root.className='notebook';panel.append(pages,editor);
 const css=el('style');css.textContent='.notebook{background:white;color:#352842;border:1px solid #d7cfe1;border-radius:12px;overflow:hidden}.notebook header,.notebook nav{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem;padding:.8rem;background:#f0e9f6}.notebook nav{background:#faf7fd}.notebook>div{display:grid;grid-template-columns:minmax(9rem,24%) 1fr;min-height:20rem}.notebook aside{background:#f5f1f8;padding:.6rem}.notebook aside button{display:block;width:100%;margin:.3rem 0}.notebook article{min-width:0;padding:1rem}.notebook textarea{width:100%;min-height:10rem}.notebook img{display:block;max-width:100%;max-height:16rem}.notebook [aria-pressed=true]{border-color:#754386;background:#ebdff0}.notebook label{display:inline-grid;gap:.3rem;margin:.3rem}@media(max-width:540px){.notebook>div{display:block}.notebook aside{display:flex;overflow:auto}.notebook aside button{width:auto;flex:none}}';
 root.append(css,header,sections,panel,status);host.replaceChildren(root);
 const touch=()=>{s.saved=null;onChange(structuredClone(s));};
 function edit(text,value,change,multi=false){const n=el(multi?'textarea':'input');n.maxLength=multi?6000:100;n.value=value;n.oninput=()=>{change(n.value);touch();};return field(text,n);}
 function save(){if(!s.name.trim()){status.textContent='سمّ الدفتر أولًا.';return;}s.saved=JSON.stringify([s.name,s.sections]);onChange(structuredClone(s));status.textContent='حُفظ الدفتر.';}
 function exportFile(){if(!s.name.trim())return;save();const url=URL.createObjectURL(new Blob([JSON.stringify({name:s.name,sections:s.sections})],{type:'application/json'}));const link=el('a');link.href=url;link.download=s.name+'.maamel-notes.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),500);}
 const open=el('input');open.type='file';open.accept='.json';open.onchange=async()=>{try{const f=open.files[0];if(!f)return;if(f.size>230000)throw Error();const b=JSON.parse(await f.text());if(!validBook(b))throw Error();s.name=b.name;s.sections=b.sections;sectionIndex=pageIndex=0;save();draw();}catch{status.textContent='تعذّر فتح ملف الدفتر.';}finally{open.value='';}};
 function draw(){
  header.replaceChildren(el('strong','دفتر الملاحظات'),edit('اسم الدفتر',s.name,t=>s.name=t),button('حفظ',save),button('تنزيل نسخة',exportFile),field('فتح دفتر',open));sections.replaceChildren();pages.replaceChildren();editor.replaceChildren();
  const activity=lessonNotes.find(item=>item.id===task);
  if(activity)header.append(button('فتح قالب النشاط',()=>{
   let index=s.sections.findIndex(sec=>sec.title===activity.title&&activity.prompts.every(title=>sec.pages.some(page=>page.title===title)));
   if(index<0){if(s.sections.length>=40){status.textContent='بلغ الدفتر الحد الأقصى للأقسام.';return;}
    index=s.sections.push(notesSection(activity))-1;if(!s.name.trim())s.name=activity.title;touch();}
   sectionIndex=index;pageIndex=0;draw();
  }));
  for(const [i,sec] of s.sections.entries()){const b=button(sec.title||'قسم بلا عنوان',()=>{sectionIndex=i;pageIndex=0;draw();});b.setAttribute('aria-pressed',String(sectionIndex===i));sections.append(b);}
  sections.append(button('إضافة قسم',()=>{if(s.sections.length>=40)return;s.sections.push({title:'',pages:[]});sectionIndex=s.sections.length-1;pageIndex=0;touch();draw();editor.querySelector('input')?.focus();}));
  const sec=s.sections[sectionIndex];if(!sec)return;
  editor.append(edit('عنوان القسم',sec.title,t=>{sec.title=t;sections.children[sectionIndex].textContent=t||'قسم بلا عنوان';}));
  for(const [i,p] of sec.pages.entries()){const b=button(p.title||'صفحة بلا عنوان',()=>{pageIndex=i;draw();});b.setAttribute('aria-pressed',String(pageIndex===i));pages.append(b);}
  pages.append(button('إضافة صفحة',()=>{if(sec.pages.length>=80)return;sec.pages.push({title:'',text:'',jobs:[]});pageIndex=sec.pages.length-1;touch();draw();}));
  const p=sec.pages[pageIndex];if(!p)return;
  editor.append(edit('عنوان الصفحة',p.title,t=>{p.title=t;pages.children[pageIndex].textContent=t||'صفحة بلا عنوان';}),edit('ملاحظاتي',p.text,t=>p.text=t,true));
  if(p.image){const img=el('img');img.src=p.image;img.alt=p.title;editor.append(img,button('حذف الصورة',()=>{delete p.image;touch();draw();}));}
  const upload=el('input');upload.type='file';upload.accept='image/jpeg,image/png,image/webp';upload.onchange=()=>{const f=upload.files[0];if(!f)return;if(!upload.accept.split(',').includes(f.type)||f.size>80000||JSON.stringify(s.sections).length+1.4*f.size>200000){status.textContent='اختر صورة أصغر تناسب مساحة الدفتر.';return;}const reader=new FileReader();reader.onload=()=>{if(upload.isConnected){p.image=reader.result;touch();draw();}};reader.readAsDataURL(f);};editor.append(field('إدراج صورة',upload));
  for(const job of p.jobs){const row=el('div'),check=el('input');check.type='checkbox';check.checked=job.done;check.onchange=()=>{job.done=check.checked;touch();};row.append(field('منجزة',check),edit('المهمة',job.task,t=>job.task=t),edit('المسؤول',job.owner,t=>job.owner=t));editor.append(row);}
  editor.append(button('إضافة مهمة',()=>{if(p.jobs.length<60){p.jobs.push({task:'',owner:'',done:false});touch();draw();}}));
 }
 draw();
}

export function mountReview(host,book){
 if(!validBook(book)){host.replaceChildren(el('p','تعذّر عرض الدفتر المحفوظ.'));return;}
 const article=el('article');
 article.dir='rtl';
 article.append(el('h3',book.name||'دفتر بلا اسم'));
 if(!book.sections.length)article.append(el('p','الدفتر فارغ.'));
 for(const section of book.sections){
  const group=el('details');
  group.append(el('summary',section.title||'قسم بلا عنوان'));
  if(!section.pages.length)group.append(el('p','لا توجد صفحات في هذا القسم.'));
  for(const page of section.pages){
   const details=el('details'),notes=el('p',page.text);
   notes.style.whiteSpace='pre-wrap';
   details.append(el('summary',page.title||'صفحة بلا عنوان'),notes);
   if(page.image){
    const img=el('img');img.src=page.image;img.alt=page.title||'صورة الصفحة';img.style.maxWidth='100%';details.append(img);
   }
   const jobs=el('ul');
   for(const job of page.jobs)jobs.append(el('li',[job.task,job.owner,job.done?'منجزة':'قيد التنفيذ'].filter(Boolean).join(' · ')));
   if(jobs.childElementCount)details.append(jobs);
   group.append(details);
  }
  article.append(group);
 }
 host.replaceChildren(article);
}
