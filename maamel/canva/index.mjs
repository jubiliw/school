import {peripherals,drawPeripheral} from './peripherals.mjs';
import {initial} from './model.mjs';
import {designPdf} from './pdf.mjs';
import {el,field,select,button} from '../office-common/ui.mjs';
export function mount(host,input,change){
 const s=structuredClone(input||initial()),root=el('section'),header=el('header'),side=el('aside'),body=el('div'),area=el('section'),tools=el('div'),canvas=el('canvas'),msg=el('output');
 root.dir='rtl';body.style.cssText='display:flex;flex-wrap:wrap;align-items:flex-start;gap:1rem';side.style.cssText='display:grid;gap:.5rem;flex:1 1 11rem';area.style.flex='3 1 18rem';
 canvas.width=s.width||720;canvas.height=s.height||1080;canvas.style.cssText='width:min(100%,520px);border:1px solid #8fa2ad;touch-action:none';canvas.setAttribute('aria-label','لوحة التصميم');canvas.tabIndex=0;
 const viewport=el('div');viewport.style.cssText='overflow:auto;max-width:100%';area.style.minWidth='0';viewport.append(canvas);
 const zoom=select('تكبير مساحة العمل',[[50,'٥٠٪'],[75,'٧٥٪'],[100,'١٠٠٪'],[150,'١٥٠٪'],[200,'٢٠٠٪']],value=>{
  const factor=Number(value)/100;canvas.style.width='min('+Number(value)+'%, '+520*factor+'px)';
 });
 zoom.value='100';
 const notes=el('textarea');notes.maxLength=1800;notes.value=s.notes||'';notes.oninput=()=>{s.notes=notes.value;change(structuredClone(s))};
 body.append(side,area);area.append(tools,field('تكبير مساحة العمل',zoom),viewport,field('ملاحظات التصميم',notes));root.append(header,body,msg);host.replaceChildren(root);
 const cache=new Map();let selected=-1,dead=false;
 const name=el('input');name.value=s.name;name.maxLength=64;name.oninput=()=>{s.name=name.value;save()};
 const color=el('input');color.type='color';color.value=s.background;color.oninput=()=>{s.background=color.value;save();draw()};
 function save(){s.revision++;change(structuredClone(s))}
 function node(kind,x=65,y=100){return {kind,x,y,w:580,h:kind==='title'?100:160,size:kind==='title'?50:30,color:kind==='shape'?'#98d9be':'#153948',opacity:100,text:''}}
 function add(kind,extra={}){if(s.items.length>=42){msg.textContent='بلغ التصميم حد العناصر';return}const o=node(kind,65,100+50*(s.items.length%12));Object.assign(o,extra);s.items.push(o);selected=s.items.length-1;save();render()}
 function template(id){
  if(!id)return;
  if(s.items.length&&!window.confirm('استبدال عناصر التصميم الحالي بعناصر القالب؟')){picker.value=s.template;return}
  s.template=id;s.background=id==='cards'?'#ecf6f1':'#fdf1df';color.value=s.background;
  s.items=[node('title',65,70),...Array.from({length:id==='journey'?4:3},(_,i)=>node('text',65,220+i*190))];selected=0;save();render();
 }
 const picker=select('القالب',[['','تصميم فارغ'],['cards','بطاقات معلومات'],['journey','جدول زمني']],template);picker.value=s.template;
 const upload=el('input');upload.type='file';upload.accept='image/png,image/jpeg,image/webp';upload.hidden=true;
 upload.onchange=async()=>{const f=upload.files[0];if(!f)return;const url=URL.createObjectURL(f);
  try{const img=new Image();img.src=url;await img.decode();if(dead)return;const c=el('canvas'),scale=Math.min(1,640/Math.max(img.width,img.height));c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));const g=c.getContext('2d');g.fillStyle='white';g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0,c.width,c.height);const src=c.toDataURL('image/jpeg',.7);
   if(JSON.stringify(s).length+src.length>480000){msg.textContent='اختر صورة أصغر لتناسب مساحة النشاط';return}add('image',{src,w:300,h:Math.min(700,300*c.height/c.width)})
  }catch{msg.textContent='تعذرت قراءة الصورة'}finally{URL.revokeObjectURL(url);upload.value=''}
 };
 const dimension=(v)=>{const input=el('input');input.type='number';input.min=64;input.max=2400;input.value=v;input.style.width='5em';return input};
 const width=dimension(canvas.width),height=dimension(canvas.height);
 const applySize=button('تطبيق المقاس',()=>{
  const w=width.valueAsNumber,h=height.valueAsNumber;
  if(![w,h].every(n=>Number.isInteger(n)&&n>=64&&n<=2400)){msg.textContent='أدخل مقاسًا من ٦٤ إلى ٢٤٠٠ بكسل';return}
  const dx=w/canvas.width,dy=h/canvas.height;
  for(const o of s.items){o.x*=dx;o.w*=dx;o.y*=dy;o.h*=dy;o.size=Math.max(10,Math.min(120,o.size*Math.min(dx,dy)))}
  canvas.width=s.width=w;canvas.height=s.height=h;save();render();
 });
 header.append(field('العرض بالبكسل',width),field('الارتفاع بالبكسل',height),applySize);
 header.append(field('اسم التصميم',name),button('تنزيل PDF',()=>download(false)),button('طباعة',()=>download(true)));
 side.append(field('القوالب',picker),field('الخلفية',color),button('إضافة عنوان',()=>add('title')),button('إضافة نص',()=>add('text')),button('إضافة مصدر',()=>add('source')),button('إضافة مستطيل',()=>add('shape',{w:250,h:100})),button('إضافة دائرة',()=>add('shape',{w:120,h:120,round:true})),button('تحميل صورة',()=>upload.click()),upload);
 const assistant=el('details'),brief=el('textarea');brief.maxLength=300;brief.value=s.ioPrompt||'';
 assistant.append(el('summary','مساعد التصميم التدريبي'),field('توجيه مخطط أجهزة الإدخال والإخراج',brief),button('إنشاء مخطط رأسي',()=>{
  if(!/إدخال|ادخال/.test(brief.value)||!/إخراج|اخراج/.test(brief.value)){msg.textContent='اذكر فئتي الإدخال والإخراج في توجيهك.';return;}
  if(s.items.length&&!window.confirm('استبدال عناصر التصميم بمخطط الأجهزة؟'))return;
  canvas.width=s.width=720;canvas.height=s.height=1080;width.value=720;height.value=1080;
  s.ioPrompt=brief.value.trim();s.template='';picker.value='';s.items=[];
  function put(kind,x,y,values){s.items.push(Object.assign(node(kind,x,y),values));}
  put('title',50,45,{text:'أجهزة الحاسب',w:620});
  for(const [i,[category,symbols]] of [['أجهزة الإدخال',['keyboard','mouse']],['أجهزة الإخراج',['display','printer']]].entries()){
   const y=200+i*400;put('text',55,y,{text:category,size:42,h:75});
   symbols.forEach((symbol,k)=>{const x=75+k*315;put('graphic',x,y+100,{symbol,w:225,h:125});put('text',x,y+240,{text:peripherals.find(([key])=>key===symbol)[1],w:225,h:65});});
  }
  selected=0;save();render();msg.textContent='أُنشئت مسودة محلية. يمكنك تحرير كل عنصر.';
 }));side.append(assistant);
 const search=el('input'),results=el('div');search.type='search';
 function listSymbols(){
  const matches=peripherals.filter(([,name])=>name.includes(search.value.trim()));
  results.replaceChildren(...matches.map(([symbol,name])=>button(name,()=>add('graphic',{symbol,w:110,h:90,color:'#24495a'}))));
  if(!matches.length)results.textContent='لا توجد رسومات مطابقة';
 }
 search.oninput=listSymbols;side.append(field('البحث في رسومات الأجهزة',search),results);listSymbols();
 const marks=el('input');marks.type='checkbox';marks.checked=!!s.cropMarks;
 marks.onchange=()=>{s.cropMarks=marks.checked;save()};
 header.append(field('علامات القص وتجاوز الهوامش',marks));
 function paint(target,editor){
  const ctx=target.getContext('2d');ctx.fillStyle=s.background;ctx.fillRect(0,0,target.width,target.height);ctx.direction='rtl';ctx.textAlign='right';ctx.textBaseline='top';
  s.items.forEach((o,i)=>{ctx.save();ctx.globalAlpha=o.opacity/100;ctx.fillStyle=o.color;
   if(o.kind==='graphic')drawPeripheral(ctx,o);
   else if(o.kind==='shape'){if(o.round){ctx.beginPath();ctx.ellipse(o.x+o.w/2,o.y+o.h/2,o.w/2,o.h/2,0,0,2*Math.PI);ctx.fill()}else ctx.fillRect(o.x,o.y,o.w,o.h)}
   else if(o.kind==='image'){let img=cache.get(o.src);if(!img){img=new Image();cache.set(o.src,img);img.onload=()=>{if(!dead)draw()};img.src=o.src}if(img.complete&&img.naturalWidth)ctx.drawImage(img,o.x,o.y,o.w,o.h)}
   else{ctx.beginPath();ctx.rect(o.x,o.y,o.w,o.h);ctx.clip();ctx.font=(o.kind==='title'?'bold ':'')+o.size+'px sans-serif';let y=o.y;
    for(const paragraph of (o.text||(editor?'اكتب هنا':'')).split('\n')){let line='';for(const word of paragraph.split(/\s+/)){const next=line?line+' '+word:word;if(line&&ctx.measureText(next).width>o.w){ctx.fillText(line,o.x+o.w,y,o.w);y+=o.size*1.35;line=word}else line=next}ctx.fillText(line,o.x+o.w,y,o.w);y+=o.size*1.35}
   }ctx.restore();
   if(editor&&i===selected){ctx.strokeStyle='#346cbc';ctx.setLineDash([7,4]);ctx.strokeRect(o.x,o.y,o.w,o.h);ctx.setLineDash([])}
  });
 }
 function draw(){paint(canvas,true)}
 async function download(print){
  let tab=print?window.open('','_blank'):null;
  try{await Promise.all([...cache.values()].map(img=>img.decode()));if(dead){tab?.close();return}
   const c=el('canvas');c.width=canvas.width;c.height=canvas.height;paint(c,false);const jpeg=new Uint8Array(await (await new Promise(resolve=>c.toBlob(resolve,'image/jpeg',.94))).arrayBuffer());
   const url=URL.createObjectURL(designPdf(jpeg,c.width,c.height,!!s.cropMarks));
   if(print&&tab){tab.location.replace(url);msg.textContent='طباعة التصميم من عارض PDF'}else{const a=el('a');a.href=url;a.download=(s.name||'تصميمي')+'.pdf';a.click()}
   setTimeout(()=>URL.revokeObjectURL(url),60000);s.pdfRevision=s.revision;change(structuredClone(s));
  }catch{tab?.close();msg.textContent='تعذر تصدير التصميم'}
 }
 function render(){
  tools.replaceChildren();const o=s.items[selected];
  if(s.items.length){const list=select('العنصر',s.items.map((n,i)=>[i,(i+1)+' · '+({title:'عنوان',text:'نص',source:'مصدر',image:'صورة',shape:'شكل',graphic:'رسم جهاز'}[n.kind])]),v=>{selected=Number(v);render()});list.value=String(selected);tools.append(list)}
  if(o){
   if(['title','text','source'].includes(o.kind)){const t=el('textarea');t.value=o.text;t.maxLength=1200;t.oninput=()=>{o.text=t.value;save();draw()};tools.append(field('النص',t))}
   const specs=[['x','أفقي',0,canvas.width-1],['y','رأسي',0,canvas.height-1],['w','العرض',12,canvas.width],['h','الارتفاع',12,canvas.height],['opacity','الشفافية · نسبة الظهور',0,100]];
   if(!['image','shape','graphic'].includes(o.kind))specs.push(['size','حجم الخط',10,120]);
   for(const [key,title,min,max] of specs){const n=el('input');n.type='number';n.min=min;n.max=max;n.value=Math.round(o[key]);n.style.width='4em';n.onchange=()=>{o[key]=Math.min(max,Math.max(min,n.valueAsNumber||min));n.value=o[key];save();draw()};tools.append(field(title,n))}
   const ink=el('input');ink.type='color';ink.value=o.color;ink.oninput=()=>{o.color=ink.value;save();draw()};if(o.kind!=='image')tools.append(field('لون العنصر',ink));
   tools.append(button('حذف العنصر',()=>{s.items.splice(selected,1);selected=Math.min(selected,s.items.length-1);save();render()}));
  }draw();
 }
 function point(e){const rect=canvas.getBoundingClientRect();return [(e.clientX-rect.left)*canvas.width/rect.width,(e.clientY-rect.top)*canvas.height/rect.height]}
 canvas.onpointerdown=e=>{const [x,y]=point(e);selected=s.items.findLastIndex(o=>x>=o.x&&x<=o.x+o.w&&y>=o.y&&y<=o.y+o.h);render();if(selected<0)return;const o=s.items[selected],dx=x-o.x,dy=y-o.y;canvas.setPointerCapture(e.pointerId);let moved=false;
  canvas.onpointermove=ev=>{const [nx,ny]=point(ev);o.x=Math.max(0,Math.min(canvas.width-1,nx-dx));o.y=Math.max(0,Math.min(canvas.height-1,ny-dy));moved=true;draw()};
  canvas.onpointerup=canvas.onpointercancel=()=>{canvas.onpointermove=null;canvas.onpointerup=canvas.onpointercancel=null;if(moved)save();render()};
 };
 render();return ()=>{dead=true;cache.clear()};
}
