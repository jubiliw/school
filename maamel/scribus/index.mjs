import {guideTools,paintGuides} from './guides.mjs';
import {logoSource} from './vector.mjs';
import {paintCell,formatPanel} from './cell-format.mjs';
import {colorRange,editRanges,showText} from './text-color.mjs';
import {el,field,button,select} from '../office-common/ui.mjs';
import {arrange,dragCoordinate} from './arrange.mjs';
import {initial} from './model.mjs';
export function mount(host,input,change){
 const s=structuredClone(input||initial());let current=0,selected=null,preview=false,drag=null;
 const root=el('section'),bar=el('header'),nav=el('nav'),work=el('div'),sheet=el('div'),props=el('aside');
 root.dir='rtl';root.className='publishing';const css=el('style');css.textContent='.publishing header,.publishing nav{display:flex;align-items:center;gap:.4rem;flex-wrap:wrap;padding:.6rem 0}.publishing main{display:flex;flex-wrap:wrap;align-items:start;gap:1rem}.pub-sheet{width:min(100%,510px);aspect-ratio:210/297;background:white;color:#1c2a33;position:relative;overflow:hidden;border:1px solid #adb4bb}.pub-frame{position:absolute;white-space:pre-wrap;overflow:hidden;box-sizing:border-box;touch-action:none}.pub-frame table{width:100%;height:100%;border-collapse:collapse}.pub-frame td{border:1px solid #667;padding:.1rem}.publishing aside{display:grid;gap:.4rem}.publishing input[type=number]{width:5em}';sheet.className='pub-sheet';const main=el('main');main.append(sheet,props);root.append(css,el('h2','النشر المكتبي'),bar,nav,main);host.replaceChildren(root);
 const page=()=>s.pages[current],item=()=>page().frames.find(f=>f.id===selected),touch=()=>{delete s.previewPage;change(structuredClone(s));};
 function number(label,value,min,max,fn){const n=el('input');n.type='number';n.step=label.includes('بوصة')?'0.001':label.includes('مم')?'0.1':'1';n.min=min;n.max=max;n.value=value;n.onchange=()=>{const v=Math.min(max,Math.max(min,(n.value===''?min:Number(n.value))));fn(v);touch();draw();};return field(label,n);}
 function add(kind,shape){if(page().frames.length>=50)return;const f={id:crypto.randomUUID(),kind,text:'',x:s.margin,y:Math.min(240,s.margin+page().frames.length*20),w:140,h:kind==='table'?60:23,size:16,color:'#20394a',cells:[['',''],['','']]};if(shape==='ellipse'){f.shape=shape;f.w=f.h=16;}page().frames.push(f);selected=f.id;touch();draw();}
 function lineNode(f){
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),line=document.createElementNS(ns,'line');
  svg.setAttribute('width','100%');svg.setAttribute('height','100%');svg.style.overflow='visible';
  line.setAttribute('x1','0%');line.setAttribute('x2','100%');line.setAttribute('y1',f.rising?'100%':'0%');line.setAttribute('y2',f.rising?'0%':'100%');
  const width=(f.inches??.03)*25.4*sheet.clientWidth/210;line.setAttribute('stroke',f.color);line.setAttribute('stroke-width',width);
  if(f.dotted){line.setAttribute('stroke-dasharray','.01 '+(2*width));line.setAttribute('stroke-linecap','round');}
  svg.append(line);return svg;
 }
 function table(f){const t=el('table');f.cells.forEach((values,i)=>{const row=t.insertRow();values.forEach((value,j)=>{const cell=row.insertCell();cell.textContent=value;paintCell(cell,f.cellStyles?.[i+','+j]);});});return t;}
 function place(n,f){Object.assign(n.style,{left:f.x/210*100+'%',top:f.y/297*100+'%',width:f.w/210*100+'%',height:f.h/297*100+'%',fontSize:f.size+'px',color:f.color});}
 function drawSheet(){sheet.style.setProperty('--pub-mm',sheet.clientWidth/210+'px');sheet.replaceChildren();sheet.style.backgroundImage=s.grid&&!preview?'radial-gradient(#aaa .7px,transparent 1px)':'';sheet.style.backgroundSize='12px 12px';
  if(!preview){const guide=el('div');guide.style.cssText='pointer-events:none;position:absolute;border:1px dashed #94aeb7;inset:'+s.margin/297*100+'% '+s.margin/210*100+'%';sheet.append(guide);}
  if(!preview)paintGuides(sheet,page().guides);
  for(const f of page().frames){const n=el('div',null,'pub-frame');place(n,f);if(f.kind==='line'){n.style.overflow='visible';n.append(lineNode(f));}else if(f.kind==='table')n.append(table(f));else if(f.kind==='logo'&&/^data:image\/svg\+xml;base64,/.test(f.src)){const img=el('img');img.src=f.src;img.alt=f.text;img.draggable=false;img.style.cssText='width:100%;height:100%;object-fit:contain';n.append(img);}else if(f.kind==='text'&&f.columns>1){
    n.style.display='grid';n.style.gridTemplateColumns='repeat('+f.columns+',minmax(0,1fr))';n.style.paddingTop=(f.insetTop||0)/297*sheet.clientHeight+'px';
    const first=el('div');showText(first,f);n.append(first);
    for(let i=1;i<f.columns;i++)n.append(el('div',f.columnText?.[i-1]||''));
   }else if(f.kind==='text')showText(n,f);else n.textContent=f.text;
   if(f.kind==='box'){
    n.style.backgroundColor=f.fill?'color-mix(in srgb, '+f.fill+' '+(f.shade??100)+'%, white)':'transparent';
    n.style.opacity=(f.opacity??100)/100;
    n.style.borderRadius=((f.radius||0)/f.w*100)+'% / '+((f.radius||0)/f.h*100)+'%';
   }
   n.style.border=f.kind==='box'?'1px solid '+f.color:preview?'none':f.id===selected?'2px solid #16776e':'1px dotted #82939d';
   if(f.shape==='ellipse'){n.style.borderRadius='50%';n.style.border='1px solid '+f.color;n.style.display='grid';n.style.placeItems='center';}
   if(!preview){n.tabIndex=0;n.setAttribute('aria-label',f.text||'إطار');n.onfocus=()=>{selected=f.id;drawProps();};n.onpointerdown=e=>{
    selected=f.id;drawProps();n.setPointerCapture(e.pointerId);
    const box=n.getBoundingClientRect(),radius=s.grabRadius??4;
    const resize=e.clientX>=box.right-radius&&e.clientY>=box.bottom-radius;
    drag={x:e.clientX,y:e.clientY,left:f.x,top:f.y,w:f.w,h:f.h,resize};
   };n.onpointermove=e=>{
    if(!drag||!n.hasPointerCapture(e.pointerId))return;
    const sx=sheet.clientWidth/210,sy=sheet.clientHeight/297;
    const dx=(e.clientX-drag.x)/sx,dy=(e.clientY-drag.y)/sy,tolerance=s.grid?(s.snapDistance??3):0;
    if(drag.resize){
     f.w=dragCoordinate(f.x+drag.w+dx,sx,f.x+5,210,tolerance)-f.x;
     f.h=dragCoordinate(f.y+drag.h+dy,sy,f.y+5,297,tolerance)-f.y;
    }else{
     f.x=dragCoordinate(drag.left+dx,sx,0,210-f.w,tolerance);
     f.y=dragCoordinate(drag.top+dy,sy,0,297-f.h,tolerance);
    }
    place(n,f);
   };n.onpointerup=n.onpointercancel=()=>{if(drag){drag=null;touch();drawSheet();drawProps();}};}
   if(!preview&&selected===f.id){const grip=el('span');grip.setAttribute('aria-hidden','true');grip.style.cssText='position:absolute;bottom:0;right:0;background:#16776e;pointer-events:none;width:'+((s.grabRadius??4)*2)+'px;height:'+((s.grabRadius??4)*2)+'px';n.append(grip);}
   sheet.append(n);
  }
 }
 function drawProps(){props.replaceChildren();const f=item();if(!f||preview)return;
  props.append(number('الموقع الأفقي (مم)',f.x,0,210-f.w,v=>f.x=v),number('الموقع الرأسي (مم)',f.y,0,297-f.h,v=>f.y=v),number('العرض (مم)',f.w,5,210-f.x,v=>f.w=v),number('الارتفاع (مم)',f.h,5,297-f.y,v=>f.h=v));
  if(f.kind==='line'){
   props.append(number('سماكة الخط (بوصة)',f.inches??.03,.001,1,v=>f.inches=v),button(f.dotted?'تحويل إلى خط متصل':'تحويل إلى خط منقط',()=>{f.dotted=!f.dotted;touch();draw();}));
  }
  if(f.kind==='table'){
   props.append(number('صفوف',f.cells.length,1,20,v=>{while(f.cells.length<v)f.cells.push(Array(f.cells[0].length).fill(''));f.cells.length=v;for(const key of Object.keys(f.cellStyles||{}))if(Number(key.split(',')[0])>=v)delete f.cellStyles[key];}),number('أعمدة',f.cells[0].length,1,10,v=>f.cells.forEach(row=>{while(row.length<v)row.push('');row.length=v;for(const key of Object.keys(f.cellStyles||{}))if(Number(key.split(',')[1])>=v)delete f.cellStyles[key];})));
   f.cells.forEach((row,i)=>row.forEach((v,j)=>{const n=el('input');n.maxLength=100;n.value=v;n.oninput=()=>{row[j]=n.value;touch();drawSheet();};props.append(field('خلية '+(i+1)+'، '+(j+1),n));}));
   formatPanel(props,f,touch,drawSheet,draw);
  }else if(f.kind==='text'){const n=el('textarea');n.value=f.text;n.maxLength=4800;n.oninput=()=>{f.ranges=editRanges(f.text,n.value,f.ranges);f.text=n.value;touch();drawSheet();};props.append(field('نص الإطار',n),number('حجم الخط',f.size,8,56,v=>f.size=v));
   if(f.shape!=='ellipse'){
    props.append(number('أعمدة إطار النص',f.columns||1,1,8,v=>f.columns=Math.round(v)));
    if(f.columns>1){
     props.append(number('المسافة العليا للنص (مم)',f.insetTop||0,0,20,v=>f.insetTop=v));
     for(let i=1;i<f.columns;i++){const area=el('textarea');area.value=f.columnText?.[i-1]||'';area.maxLength=800;area.oninput=()=>{(f.columnText??=[])[i-1]=area.value;touch();drawSheet();};props.append(field('نص العمود '+(i+1),area));}
    }
   }
   const ink=el('input');ink.type='color';ink.value=f.color;
   const palette=select('ألوان المستند',[['','اختر لونًا'],...(s.swatches||[]).map(c=>[c.value,c.name])],v=>{if(v)ink.value=v;});
   props.append(field('ألوان المستند',palette),field('لون النص المحدد',ink),button('تلوين النص المحدد',()=>{
    if(n.selectionStart===n.selectionEnd){note.textContent='حدّد جزءًا من نص الإطار أولًا.';return;}
    f.ranges=colorRange(f.ranges,n.selectionStart,n.selectionEnd,ink.value);touch();drawSheet();
   }));
  }
  if(f.kind==='box'){
   props.append(button('تحويل إلى إطار نص',()=>{f.kind='text';touch();draw();}));
   const fill=el('input');fill.type='color';fill.value=f.fill||'#ffffff';
   fill.oninput=()=>{f.fill=fill.value;touch();drawSheet();};
   props.append(field('لون التعبئة',fill),number('تظليل التعبئة (%)',f.shade??100,0,100,v=>f.shade=v),number('العتامة (%)',f.opacity??100,0,100,v=>f.opacity=v),number('تدوير الزوايا (مم)',f.radius??0,0,Math.min(f.w,f.h)/2,v=>f.radius=v),button('إرسال إلى الخلف',()=>{
    const frames=page().frames;frames.splice(frames.indexOf(f),1);frames.unshift(f);touch();draw();
   }));
  }
  const color=el('input');color.type='color';color.value=f.color;color.oninput=()=>{f.color=color.value;touch();drawSheet();};props.append(field('اللون',color),button('تكرار الإطار',()=>{if(page().frames.length>=50)return;const n=structuredClone(f);n.id=crypto.randomUUID();n.y=Math.min(297-n.h,n.y+8);page().frames.push(n);selected=n.id;touch();draw();}));
 }
 function arrangeFrames(){
  const panel=el('dialog'),choices=new Map(),notice=el('output');panel.append(el('h3','محاذاة الإطارات وتوزيعها'));
  page().frames.forEach((f,i)=>{const n=el('input');n.type='checkbox';n.checked=f.id===selected;choices.set(f,n);panel.append(field((i+1)+' · '+(f.text||({box:'مستطيل',table:'جدول',text:'إطار نص'})[f.kind]),n));});
  function apply(mode){const picked=[...choices].filter(([,n])=>n.checked).map(([f])=>f);
   if(!arrange(picked,mode)){notice.textContent='حدد إطارين على الأقل، واترك مساحة كافية بين أول وآخر إطار للتوزيع.';return;}
   touch();drawSheet();drawProps();notice.textContent='تم تطبيق الترتيب.';
  }
  panel.append(button('محاذاة إلى اليمين',()=>apply('right')),button('توزيع المسافات رأسيًا',()=>apply('vertical')),notice,button('إغلاق',()=>panel.close()));panel.onclose=()=>panel.remove();root.append(panel);panel.showModal();
 }
 const guides=guideTools(sheet,page,()=>{touch();drawSheet();});
 const guidePanel=el('details');guidePanel.append(el('summary','المساطر والأدلة'),guides.panel);bar.append(guidePanel);
 let drawingLine=false,lineStart=null;
 function point(e){const r=sheet.getBoundingClientRect();return [Math.max(0,Math.min(210,(e.clientX-r.left)*210/r.width)),Math.max(0,Math.min(297,(e.clientY-r.top)*297/r.height))];}
 sheet.addEventListener('pointerdown',e=>{if(!drawingLine||preview||e.button!==0)return;e.stopPropagation();sheet.setPointerCapture(e.pointerId);lineStart=point(e);},true);
 sheet.onpointercancel=()=>{lineStart=null;};
 sheet.onpointerup=e=>{
  if(!drawingLine||!lineStart)return;
  const [x,y]=point(e),[a,b]=lineStart;lineStart=null;drawingLine=false;sheet.style.cursor='';sheet.style.touchAction='';
  if(page().frames.length>=50||Math.hypot(x-a,y-b)<2)return;
  const f={id:crypto.randomUUID(),kind:'line',text:'',x:Math.min(a,x),y:Math.min(b,y),w:Math.max(.1,Math.abs(x-a)),h:Math.max(.1,Math.abs(y-b)),rising:(x-a)*(y-b)<0,color:'#20394a',size:16,inches:.03};
  page().frames.push(f);selected=f.id;touch();draw();
 };
 function draw(){guides.refresh();guidePanel.hidden=preview;nav.replaceChildren();s.pages.forEach((p,i)=>{const b=button('صفحة '+(i+1),()=>{current=i;selected=null;draw();});b.setAttribute('aria-pressed',String(current===i));nav.append(b);});drawSheet();drawProps();}
 const name=el('input');name.maxLength=80;name.value=s.name;name.oninput=()=>{s.name=name.value;touch();};
 const upload=el('input'),note=el('output');upload.type='file';upload.accept='.svg,image/svg+xml';
 upload.onchange=async()=>{
  const file=upload.files[0],dest=page();upload.value='';if(!file)return;
  try{
   if(file.size>100000)throw Error('اختر شعار SVG أصغر من 100 كيلوبايت.');
   const src=logoSource(await file.text());
   if(dest.frames.length>=50||new Blob([JSON.stringify(s),src]).size>380000)throw Error('لا تتسع الصفحة أو مساحة المشروع لهذا الشعار.');
   const f={id:crypto.randomUUID(),kind:'logo',src,text:file.name.slice(0,80),x:s.margin,y:s.margin,w:50,h:35,size:16,color:'#20394a'};
   dest.frames.push(f);if(page()===dest)selected=f.id;touch();draw();note.textContent='أُدرج الشعار المتجهي.';
  }catch(error){note.textContent=error.message;}
 };
 function colors(){
  const panel=el('dialog'),title=el('input'),value=el('input'),list=el('ul'),msg=el('output');
  title.maxLength=60;value.type='color';
  const refresh=()=>{list.replaceChildren();for(const c of s.swatches||[])list.append(el('li',c.name+' · '+c.value));};
  panel.append(el('h3','ألوان المستند'),list,field('اسم اللون',title),field('قيمة اللون',value),button('حفظ اللون',()=>{
   const name=title.value.trim();if(!name)return;
   const swatches=s.swatches??=[],existing=swatches.find(c=>c.name===name);
   if(existing)existing.value=value.value;
   else if(swatches.length<32)swatches.push({name,value:value.value});
   else{msg.textContent='بلغت الحد الأقصى للألوان.';return;}
   refresh();drawProps();touch();title.value='';title.focus();
  }),msg,button('إغلاق',()=>panel.close()));refresh();root.append(panel);panel.onclose=()=>panel.remove();panel.showModal();
 }
 bar.append(field('استيراد شعار SVG',upload),button('ألوان وتعبئة',colors),note);
 bar.append(field('اسم المستند',name),number('الهامش (مم)',s.margin,0,60,v=>s.margin=v),number('مسافة الالتقاط (بكسل)',s.snapDistance??3,0,20,v=>s.snapDistance=v),number('نصف قطر المقبض (بكسل)',s.grabRadius??4,1,16,v=>s.grabRadius=v),button('الشبكة',()=>{s.grid=!s.grid;touch();draw();}),button('رسم خط',()=>{drawingLine=true;preview=false;sheet.style.cursor='crosshair';sheet.style.touchAction='none';note.textContent='اسحب بين طرفي الخط على الصفحة.';draw();}),button('إطار نص',()=>add('text')),button('مستطيل',()=>add('box')),button('دائرة',()=>add('box','ellipse')),button('جدول',()=>add('table')),button('محاذاة وتوزيع',arrangeFrames),button('إضافة صفحة',()=>{if(s.pages.length>=30)return;s.pages.push({frames:[]});current=s.pages.length-1;selected=null;touch();draw();}),button('تبديل المعاينة',()=>{preview=!preview;if(preview){s.previewPage=current;change(structuredClone(s));}draw();}));draw();
}
