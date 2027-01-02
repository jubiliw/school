import {initial,page,publish,safeLink} from './model.mjs';
export function mount(host,input,onChange){
 const s=structuredClone(input||initial()),root=document.createElement('section');host.replaceChildren(root);
 root.dir='rtl';root.className='site-builder';
 let tab='إدراج',mode='edit',selected=s.pages[0].id,viewport='100%';
 const themes={'أزرق':'#245a85','أخضر':'#23594e','بنفسجي':'#654776'};
 function element(parent,tag,text){const el=document.createElement(tag);if(text)el.textContent=text;parent.append(el);return el;}
 function button(parent,text,fn){const b=element(parent,'button',text);b.type='button';b.onclick=fn;return b;}
 function save(){onChange(structuredClone(s));}
 function change(fn){fn();save();draw();}
 function field(parent,label,value,update,multiline=false){const l=element(parent,'label',label),i=element(l,multiline?'textarea':'input');i.value=value||'';i.maxLength=multiline?5000:160;i.oninput=()=>{update(i.value);save();};return i;}
 function select(parent,label,values,current,apply){const box=element(parent,'label',label),sel=element(box,'select');for(const v of values)element(sel,'option',v);sel.value=current;sel.onchange=()=>change(()=>apply(sel.value));}
 function imageInput(parent,label,apply){
  const box=element(parent,'label',label),i=element(box,'input');i.type='file';i.accept='image/png,image/jpeg,image/webp';
  i.onchange=async()=>{const file=i.files?.[0];if(!file)return;
   if(!i.accept.split(',').includes(file.type)||file.size>8000000){message('اختر صورة حتى ٨ ميغابايت.');return;}
   const url=URL.createObjectURL(file),img=new Image();try{img.src=url;await img.decode();const scale=Math.min(1,480/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));c.getContext('2d').drawImage(img,0,0,c.width,c.height);const data=c.toDataURL('image/jpeg',0.65);change(()=>apply(data));}catch{message('تعذرت قراءة الصورة.');}finally{URL.revokeObjectURL(url);}
  };
 }
 function message(t){root.querySelector('output').textContent=t;}
 function draw(){
  root.replaceChildren();element(root,'style').textContent='.site-builder{background:#f3f6fa;border:1px solid #ced8e0;color:#213445}.site-builder header,.site-builder nav,.site-builder aside,.site-builder main{padding:12px}.site-builder header,.site-builder nav{display:flex;flex-wrap:wrap;align-items:center;gap:8px;background:white}.site-builder .work{display:flex;align-items:flex-start}.site-builder aside{width:210px;background:white;flex-shrink:0}.site-builder label{display:grid;gap:3px;margin:6px 0}.site-builder input,.site-builder textarea,.site-builder select{font:inherit;max-width:100%;box-sizing:border-box}.site-builder main{min-width:0;flex:1;margin:auto}.site-builder article,.site-builder footer{background:white;padding:12px}.site-builder .banner{color:white;padding:24px;background-size:cover;background-position:center}.site-builder .blocks{display:grid;gap:8px}.site-builder figure{margin:0;min-width:0;padding:8px;overflow-wrap:anywhere;white-space:pre-wrap}.site-builder img{max-width:100%;height:auto}.site-builder button{margin:2px}.site-builder h2{color:inherit}@media(max-width:700px){.site-builder .work{display:block}.site-builder aside{width:auto}.site-builder main{padding:4px}}';
  const edit=mode==='edit',doc=mode==='published'?s.published:s,p=doc.pages.find(p=>p.id===selected)||doc.pages[0];
  const top=element(root,'header');
  if(edit){field(top,'اسم الموقع',s.name,v=>s.name=v);button(top,'معاينة',()=>{mode='preview';draw();});button(top,'نشر داخل المعمل',()=>{if(!s.name.trim()){message('أدخل اسم الموقع أولًا.');return;}change(()=>{publish(s);mode='published';});});if(s.published)button(top,'عرض النسخة المنشورة',()=>{mode='published';draw();});}
  else{element(top,'strong',doc.name);select(top,'عرض الشاشة',['100%','768px','360px'],viewport,v=>viewport=v);button(top,'العودة للمحرر',()=>{mode='edit';draw();});}
  const work=element(root,'div');work.className='work';
  if(edit){
   const side=element(work,'aside'),tabs=element(side,'nav');for(const t of ['إدراج','الصفحات','المظاهر'])button(tabs,t,()=>{tab=t;draw();}).setAttribute('aria-pressed',String(t===tab));
   if(tab==='إدراج'){
    button(side,'مربع نص',()=>change(()=>p.blocks.push({kind:'text',value:'',style:'فقرة',align:'right'})));
    imageInput(side,'صور من الجهاز',value=>p.blocks.push({kind:'image',value,width:100,alt:''}));
    imageInput(side,'تغيير صورة الخلفية',v=>p.background=v);
    select(side,'أعمدة التخطيط',['1','2','3','4'],String(p.columns),v=>p.columns=Number(v));
   }
   if(tab==='المظاهر')select(side,'مظهر الموقع',Object.keys(themes),s.theme,v=>s.theme=v);
   if(tab==='الصفحات'){
    for(const item of s.pages)button(side,item.title||'بلا عنوان',()=>{selected=item.id;draw();});
    const name=element(side,'input');name.placeholder='اسم الصفحة الجديدة';name.setAttribute('aria-label',name.placeholder);name.maxLength=100;
    button(side,'إضافة صفحة',()=>{if(!name.value.trim())return;change(()=>{selected=crypto.randomUUID();s.pages.push(page(selected,name.value.trim()));});});
    button(side,'مضاعفة الصفحة',()=>change(()=>{const copy=structuredClone(p);copy.id=crypto.randomUUID();copy.title+=' (نسخة)';s.pages.push(copy);selected=copy.id;}));
    if(p.id!=='home')button(side,'حذف الصفحة',()=>change(()=>{s.pages=s.pages.filter(x=>x.id!==p.id);selected='home';}));
   }
  }
  const canvas=element(work,'main');if(!edit)canvas.style.maxWidth=viewport;
  const nav=element(canvas,'nav');for(const item of doc.pages)button(nav,item.title||'بلا عنوان',()=>{selected=item.id;draw();});
  const banner=element(canvas,'div');banner.className='banner';banner.style.backgroundColor=themes[doc.theme];if(p.background?.startsWith('data:image/jpeg;base64,'))banner.style.backgroundImage='linear-gradient(#0005,#0005),url('+p.background+')';
  if(edit)field(banner,'عنوان الصفحة',p.title,v=>{p.title=v;nav.children[doc.pages.indexOf(p)].textContent=v||'بلا عنوان';});else element(banner,'h2',p.title);
  const blocks=element(canvas,'article');blocks.className='blocks';blocks.style.gridTemplateColumns='repeat('+p.columns+',minmax(0,1fr))';
  for(const [index,b] of p.blocks.entries()){
   const wrap=element(blocks,'figure');wrap.style.textAlign=b.align||'right';
   if(b.kind==='text'){
    if(edit){field(wrap,'النص',b.value,v=>b.value=v,true);select(wrap,'النمط',['فقرة','عنوان','عنوان فرعي'],b.style,v=>b.style=v);select(wrap,'المحاذاة',['right','center','left'],b.align,v=>b.align=v);}
    else element(wrap,b.style==='عنوان'?'h2':b.style==='عنوان فرعي'?'h3':'p',b.value);
   }else{const img=element(wrap,'img');img.src=b.value;img.alt=b.alt;img.style.width=b.width+'%';if(edit){field(wrap,'وصف الصورة',b.alt,v=>{b.alt=v;img.alt=v;});select(wrap,'عرض الصورة (%)',['25','50','75','100'],String(b.width),v=>b.width=Number(v));}}
   if(edit){if(index)button(wrap,'تحريك للأعلى',()=>change(()=>{[p.blocks[index-1],p.blocks[index]]=[b,p.blocks[index-1]];}));button(wrap,'إزالة العنصر',()=>change(()=>p.blocks.splice(index,1)));}
  }
  const foot=element(canvas,'footer'),icon=doc.footerIcon??{};
  if(edit){
   const set=(key,value)=>{(s.footerIcon??={})[key]=value;};
   field(foot,'رابط اجتماعي في التذييل',s.footer,v=>s.footer=v);
   field(foot,'اسم منصة التواصل',icon.label,v=>set('label',v));
   const alignment={'اختر الموضع':'','البداية':'start','الوسط':'center','النهاية':'end'};
   select(foot,'موضع الأيقونة',Object.keys(alignment),Object.keys(alignment).find(k=>alignment[k]===icon.position)||'اختر الموضع',v=>set('position',alignment[v]));
   select(foot,'حجم الأيقونة',['اختر الحجم','28','40','52'],String(icon.size||'اختر الحجم'),v=>set('size',Number(v)||0));
   field(work.querySelector('aside'),'سبب اختيار المنصة (للمعلم)',s.footerReason,v=>s.footerReason=v,true);
  }else if(safeLink(doc.footer)){
   foot.style.textAlign=icon.position||'start';
   const link=element(foot,'a'),name=icon.label?.trim()||'رابط التواصل الاجتماعي';
   link.href=safeLink(doc.footer);link.target='_blank';link.rel='noopener noreferrer';link.setAttribute('aria-label',name);
   const glyph=element(link,'span','↗');glyph.setAttribute('aria-hidden','true');
   const size=[28,40,52].includes(icon.size)?icon.size:28;
   glyph.style.cssText='display:inline-grid;place-items:center;border-radius:50%;background:#245a85;color:white;margin-inline-end:.5em;width:'+size+'px;height:'+size+'px';element(link,'span',name);
  }
  element(root,'output').setAttribute('role','status');
 }
 draw();
}
