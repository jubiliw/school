import {runs,toggle,editMarks} from './format.mjs';
import {initial,localVideo,youtubeLink} from './model.mjs';
export function mount(host,input,onChange){
 let s=structuredClone(input||initial()),view=s.title?'posts':'setup';
 const root=document.createElement('section');root.dir='rtl';root.className='mx-blog';host.replaceChildren(root);
 root.innerHTML='<style>.mx-blog{border:1px solid #d8d6d2;border-radius:12px;background:#fff;color:#242329}.mx-blog header,.mx-blog nav,.mx-blog article{padding:12px}.mx-blog header{border-bottom:3px solid #c95719}.mx-blog nav{display:flex;gap:8px;flex-wrap:wrap;background:#faf4ee}.mx-blog label{display:grid;gap:4px;margin:10px 0}.mx-blog input,.mx-blog textarea{max-width:100%;font:inherit}.mx-blog img{display:block;max-width:100%;max-height:320px}.mx-blog p{white-space:pre-wrap}</style><header></header><nav></nav><article></article><output role="status"></output>';
 const nav=root.querySelector('nav'),area=root.querySelector('article'),status=root.querySelector('output');
 function node(parent,tag,text){const n=document.createElement(tag);n.textContent=text||'';parent.append(n);return n;}
 function btn(parent,label,fn){const b=node(parent,'button',label);b.type='button';b.onclick=fn;return b;}
 function field(label,value,tag='input'){const n=node(node(area,'label',label),tag);n.value=value||'';return n;}
 function save(){onChange(structuredClone(s));}
 function go(where){view=where;status.textContent='';draw();}
 function draw(){
  root.querySelector('header').textContent=s.title||'مدوّناتي';nav.replaceChildren();area.replaceChildren();
  if(view==='setup'){
   const title=field('عنوان المدوّنة',s.title),slug=field('العنوان اللاتيني',s.slug),author=field('اسم العرض المستعار',s.author);
   title.maxLength=100;slug.maxLength=60;author.maxLength=80;slug.dir='ltr';
   btn(area,'حفظ المدونة',()=>{if(!title.value.trim()||!author.value.trim()||!(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).test(slug.value.trim())){status.textContent='أدخل العنوان واسم العرض وعنوانًا لاتينيًا من حروف صغيرة أو أرقام تفصل بينها شرطات.';return;}
    Object.assign(s,{title:title.value.trim(),slug:slug.value.trim(),author:author.value.trim()});save();go('posts');});return;
  }
  btn(nav,'المشاركات',()=>go('posts'));btn(nav,'مشاركة جديدة',()=>{const p={id:crypto.randomUUID(),title:'',body:'',image:'',published:null};s.posts.push(p);s.selected=p.id;save();go('edit');});
  btn(nav,'عرض المدونة',()=>go('public'));btn(nav,'إعدادات المدونة',()=>go('setup'));
  btn(nav,'الملف الشخصي',()=>go('profile'));
  if(view==='profile'){
   const alias=field('اسم العرض المستعار',s.author);alias.maxLength=80;
   const visibility=field('إظهار اسم العرض للقرّاء','','input');visibility.type='checkbox';visibility.checked=s.showAuthor!==false;
   btn(area,'حفظ الملف الشخصي',()=>{if(!alias.value.trim())return; s.author=alias.value.trim();s.showAuthor=visibility.checked;save();go('public');});return;
  }
  if(view==='posts'){
   if(!s.posts.length)node(area,'p','لا توجد مشاركات بعد.');
   for(const p of [...s.posts].reverse())btn(area,(p.title||'بدون عنوان')+' · '+(p.published?'منشورة':'مسودة'),()=>{s.selected=p.id;save();go('edit');});return;
  }
  function comments(post){
   const list=node(area,'section');list.setAttribute('aria-label','التعليقات');
   function compose(parent,id){const label=node(parent,'label',id?'نص الرد':'تعليق تدريبي'),box=node(label,'textarea');box.maxLength=500;
    btn(parent,id?'حفظ الرد':'نشر التعليق',()=>{const body=box.value.trim();if(!body)return;post.comments||=[];if(post.comments.length>=60){status.textContent='بلغت هذه المشاركة حد التعليقات.';return;}post.comments.push({id:crypto.randomUUID(),parent:id,body});save();draw();});}
   const entries=post.comments||[];
   for(const c of entries.filter(v=>!v.parent)){const line=node(list,'section');node(line,'p',c.body);for(const reply of entries.filter(v=>v.parent===c.id))node(line,'blockquote',reply.body);
    const reply=btn(line,'رد',()=>{reply.disabled=true;compose(line,c.id);});}
   compose(list,null);
  }
  function display(p){node(area,'h2',p.title);if(s.showAuthor!==false)node(area,'small',s.author);
   const paragraph=node(area,'p');paragraph.style.whiteSpace='pre-wrap';
   for(const run of runs(p.body||'',p.marks)){const span=node(paragraph,'span',run.text);if(run.style&1)span.style.fontWeight='bold';if(run.style&2)span.style.fontStyle='italic';if(run.style&4)span.style.textDecoration='underline';}
   if(p.image){const img=node(area,'img');img.alt=p.alt||'صورة التدوينة';img.src=p.image;img.style.width=(p.width||70)+'%';img.style.marginInline=p.align==='center'?'auto':p.align==='end'?'auto 0':'0 auto';}
   if(p.secondImage){const img=node(area,'img');img.src=p.secondImage;img.alt=p.secondAlt||'الصورة الثانية';}
   if(p.source)node(area,'p','المصدر · '+p.source);if(localVideo(p.clip)){const clip=node(area,'video');clip.controls=true;clip.playsInline=true;clip.preload='metadata';clip.style.maxWidth='100%';clip.src=p.clip;}
   if(youtubeLink(p.video)){const link=node(area,'a','مشاهدة المقطع على يوتيوب');link.href=youtubeLink(p.video);link.target='_blank';link.rel='noopener noreferrer';}else if(p.video)node(area,'p','رابط الفيديو · '+p.video);}
  if(view==='public'){for(const p of [...s.posts].reverse())if(p.published){display(p.published);comments(p);}return;}
  const p=s.posts.find(v=>v.id===s.selected);if(!p){go('posts');return;}
  if(view==='preview'){display(p);btn(area,'العودة للتحرير',()=>go('edit'));return;}
  function bind(label,key,tag,limit){const inp=field(label,p[key],tag);inp.maxLength=limit;inp.oninput=()=>{p[key]=inp.value;save();};return inp;}
  bind('عنوان المشاركة','title','input',140);const body=bind('نص المشاركة','body','textarea',12000);body.rows=8;
  let start=0,end=0;
  body.onbeforeinput=()=>{start=body.selectionStart;end=body.selectionEnd;};
  body.oninput=()=>{p.marks=editMarks(p.body||'',body.value,p.marks||[],start,end);p.body=body.value;save();};
  for(const [key,label] of [['bold','غامق'],['italic','مائل'],['underline','تسطير']]){
   btn(area,label,()=>{const a=body.selectionStart,b=body.selectionEnd;if(a===b){status.textContent='حدّد النص المراد تنسيقه.';body.focus();return;}p.marks=toggle(body.value,p.marks||[],a,b,key);save();body.focus();body.setSelectionRange(a,b);status.textContent='حُفظ التنسيق. يظهر في المعاينة.';});
  }
  bind('مصدر المعلومات أو الصور','source','input',350);bind('رابط فيديو التدوينة','video','input',350);
  const videoPick=field('إدراج فيديو من الجهاز','','input');videoPick.type='file';videoPick.accept='video/mp4,video/webm';
  videoPick.onchange=()=>{
   const f=videoPick.files[0];if(!f)return;
   if(!['video/mp4','video/webm'].includes(f.type)||f.size>128000){status.textContent='اختر مقطع MP4 أو WebM حتى ١٢٨ كيلوبايت، أو أدرج رابط يوتيوب.';return;}
   const reader=new FileReader();reader.onerror=()=>{status.textContent='تعذرت قراءة المقطع.';};
   reader.onload=()=>{const previous=p.clip;p.clip=reader.result;
    if(!localVideo(p.clip)||new Blob([JSON.stringify(s)]).size>450000){p.clip=previous;status.textContent='تعذر حفظ المقطع ضمن مساحة المدونة.';return;}
    save();if(root.isConnected&&view==='edit'&&s.selected===p.id)draw();};reader.readAsDataURL(f);
  };
  if(localVideo(p.clip)){const clip=node(area,'video');clip.controls=true;clip.playsInline=true;clip.src=p.clip;clip.style.maxWidth='100%';btn(area,'حذف الفيديو المدرج',()=>{delete p.clip;save();draw();});}
  const pick=field('إدراج صورة من الجهاز','','input');pick.type='file';pick.accept='image/png,image/jpeg,image/webp';
  pick.onchange=async()=>{const file=pick.files[0];if(!file)return;if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>90000){status.textContent='اختر صورة PNG أو JPEG أو WebP حتى ٩٠ كيلوبايت.';return;}
   const reader=new FileReader();reader.onload=()=>{const prior=p.image;p.image=reader.result;if(new Blob([JSON.stringify(s)]).size>450000){p.image=prior;status.textContent='امتلأت مساحة المدونة.';return;}save();if(root.isConnected&&view==='edit'&&s.selected===p.id)draw();};reader.readAsDataURL(file);};
  if(p.image){const img=node(area,'img');img.src=p.image;img.alt=p.alt||'الصورة المدرجة';bind('وصف الصورة','alt','input',160);const width=field('عرض الصورة بالنسبة المئوية',p.width||70);width.type='range';width.min=20;width.max=100;img.style.width=(p.width||70)+'%';width.oninput=()=>{p.width=Number(width.value);img.style.width=p.width+'%';save();};
  const align=field('محاذاة الصورة','','select');for(const [v,t] of [['start','البداية'],['center','توسيط'],['end','النهاية']]){node(align,'option',t).value=v;}align.value=p.align||'start';align.onchange=()=>{p.align=align.value;save();draw();};img.style.marginInline=p.align==='center'?'auto':p.align==='end'?'auto 0':'0 auto';btn(area,'إزالة الصورة',()=>{p.image='';save();draw();});}
  const extra=field('إدراج صورة ثانية','','input');extra.type='file';extra.accept=pick.accept;
  extra.onchange=()=>{
   const file=extra.files[0];if(!file)return;
   if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>90000){status.textContent='اختر صورة بحجم لا يتجاوز ٩٠ كيلوبايت.';return;}
   const reader=new FileReader();
   reader.onerror=()=>{status.textContent='تعذرت قراءة الصورة.';};
   reader.onload=()=>{
    const old=p.secondImage;p.secondImage=reader.result;
    if(new Blob([JSON.stringify(s)]).size>450000){p.secondImage=old;status.textContent='امتلأت مساحة المدونة.';return;}
    save();if(root.isConnected&&view==='edit'&&s.selected===p.id)draw();
   };reader.readAsDataURL(file);
  };
  if(p.secondImage){
   const img=node(area,'img');img.src=p.secondImage;img.alt=p.secondAlt||'الصورة الثانية';bind('وصف الصورة الثانية','secondAlt','input',160);
   btn(area,'إزالة الصورة الثانية',()=>{delete p.secondImage;delete p.secondAlt;save();draw();});
  }
  btn(area,'معاينة',()=>go('preview'));btn(area,p.published?'تحديث المشاركة':'نشر داخل المعمل',()=>{if(!p.title.trim()||!p.body.trim()){status.textContent='أدخل عنوان المشاركة ونصها.';return;}const previous=p.published;p.published={title:p.title,body:p.body,marks:[...(p.marks||[])],image:p.image,secondImage:p.secondImage||'',secondAlt:p.secondAlt||'',alt:p.alt||'',width:p.width||70,align:p.align||'start',source:p.source||'',video:p.video||'',clip:p.clip||''};if(new Blob([JSON.stringify(s)]).size>450000){p.published=previous;status.textContent='قلّل حجم الوسائط قبل النشر.';return;}save();go('public');});
  if(p.published)btn(area,'إعادة إلى مسودة',()=>{p.published=null;save();go('posts');});
 }
 draw();
}
