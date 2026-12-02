import {initial} from './model.mjs';
export function mount(host,input,onChange){
 let s=structuredClone(input||initial()),view=s.title?'posts':'setup',article=null;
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
  if(view==='posts'){
   if(!s.posts.length)node(area,'p','لا توجد مشاركات بعد.');
   for(const p of [...s.posts].reverse())btn(area,(p.title||'بدون عنوان')+' · '+(p.published?'منشورة':'مسودة'),()=>{s.selected=p.id;save();go('edit');});return;
  }
  function display(p){node(area,'h2',p.title);node(area,'small',s.author);node(area,'p',p.body);if(p.image){const img=node(area,'img');img.alt=p.alt||'صورة التدوينة';img.src=p.image;}}
  if(view==='public'){for(const p of [...s.posts].reverse())if(p.published)display(p.published);return;}
  const p=s.posts.find(v=>v.id===s.selected);if(!p){go('posts');return;}
  if(view==='preview'){display(p);btn(area,'العودة للتحرير',()=>go('edit'));return;}
  function bind(label,key,tag,limit){const inp=field(label,p[key],tag);inp.maxLength=limit;inp.oninput=()=>{p[key]=inp.value;save();};return inp;}
  bind('عنوان المشاركة','title','input',140);bind('نص المشاركة','body','textarea',12000).rows=8;
  const pick=field('إدراج صورة من الجهاز','','input');pick.type='file';pick.accept='image/png,image/jpeg,image/webp';
  pick.onchange=async()=>{const file=pick.files[0];if(!file)return;if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>90000){status.textContent='اختر صورة PNG أو JPEG أو WebP حتى ٩٠ كيلوبايت.';return;}
   const reader=new FileReader();reader.onload=()=>{const prior=p.image;p.image=reader.result;if(new Blob([JSON.stringify(s)]).size>450000){p.image=prior;status.textContent='امتلأت مساحة المدونة.';return;}save();if(root.isConnected&&view==='edit'&&s.selected===p.id)draw();};reader.readAsDataURL(file);};
  if(p.image){const img=node(area,'img');img.src=p.image;img.alt=p.alt||'الصورة المدرجة';bind('وصف الصورة','alt','input',160);btn(area,'إزالة الصورة',()=>{p.image='';save();draw();});}
  btn(area,'معاينة',()=>go('preview'));btn(area,p.published?'تحديث المشاركة':'نشر داخل المعمل',()=>{if(!p.title.trim()||!p.body.trim()){status.textContent='أدخل عنوان المشاركة ونصها.';return;}const previous=p.published;p.published={title:p.title,body:p.body,image:p.image,alt:p.alt||''};if(new Blob([JSON.stringify(s)]).size>450000){p.published=previous;status.textContent='قلّل حجم الصورة قبل النشر.';return;}save();go('public');});
  if(p.published)btn(area,'إعادة إلى مسودة',()=>{p.published=null;save();go('posts');});
 }
 draw();
}
