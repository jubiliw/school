import {playbackDialog,soundPlayer} from './sound.mjs';
import {rotationHistory} from './rotation.mjs';
import {archive} from '../studio/workbook-write.mjs';
import {showIndices} from './model.mjs';
import {sequence,reorderEffect,motionStarts} from './animation-order.mjs';
import {pictureFromFile,safeSource} from '../word/picture.mjs';
import {graphicDialog,slideGraphic} from './graphics.mjs';
import {el,button,command,field,group,select,shell} from '../office-common/ui.mjs';
import {initial,slide} from './model.mjs';
import {images,video} from './assets.mjs';
const layouts=[['title','شريحة عنوان'],['content','عنوان ومحتوى'],['caption','محتوى مع تسمية توضيحية'],['section','عنوان المقطع'],['only','عنوان فقط'],['blank','فارغ']];
const artPresets=[
 ['أخضر بحد داكن','#53a465','#285436','none'],
 ['أزرق بظل','#28759f','#16445e','shadow'],
 ['ذهبي بتوهج','#b06a16','#754316','glow']
];
const hexColor=value=>/^#[0-9a-f]{6}$/i.test(value);
const effects=[['none','بلا تأثير'],['fade','تلاشٍ'],['slide','دفع'],['zoom','تكبير']];
const themes={plain:['#ffffff','#243944','#d6e1e5'],basis:['#f9f8ee','#45583c','#9eaf52'],coast:['#eaf6fb','#215269','#67b7c6'],date:['#fff4e8','#633b29','#c68a62']};
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
export function mountReview(host,input){
 return mount(host,input,null,null,true);
}
export function mount(host,input,onChange,task,review=false){
 const state=structuredClone(input||initial(task));let i=0,selected=null,ui,stage,thumbs,notes;
 const rotations=rotationHistory();
 const active=()=>state.body.slides[i],item=()=>active().items[selected],touch=()=>ui.touch();
 function set(prop,v){active()[prop]=v;touch();paint();}
 function pick(opts,label,val,cb){const s=select(label,opts,cb);s.value=val;return field(label,s);}
 function reorder(from,to){if(from===to||to<0||to>=state.body.slides.length)return;const [s]=state.body.slides.splice(from,1);state.body.slides.splice(to,0,s);i=to;selected=null;touch();render();}
 function goto(n){i=n;selected=null;render();}
 function add(layout='content'){if(state.body.slides.length>=24){ui.notify('الحد 24 شريحة في هذا التدريب');return;}state.body.slides.splice(++i,0,slide(layout));selected=null;touch();render();}
 function addObject(kind,asset,extra={}){if(active().items.length>=12){ui.notify('الحد 12 عنصرًا في الشريحة');return;}active().items.push({kind,asset,text:'',x:12,y:40,w:28,angle:0,frame:'none',animation:'none',duration:0.8,delay:0,...extra});selected=active().items.length-1;touch();paint();ui.tabs.children[6].click();}
 function itemChange(k,v){if(!item())return;item()[k]=v;touch();paint();}
 function undoRotation(){
  if(!rotations.undo(item()))return false;
  touch();paint();ui.tabs.children[6].click();return true;
 }
 function duplicateSlide(){
  if(state.body.slides.length>=24){ui.notify('بلغ العرض حد الشرائح.');return;}
  const copy=structuredClone(active());delete copy.showId;state.body.slides.splice(i+1,0,copy);i++;selected=null;touch();render();
 }
 function layer(front){
  if(selected==null)return;
  const objects=active().items,[obj]=objects.splice(selected,1);selected=front?objects.length:0;objects.splice(selected,0,obj);touch();paint();ui.tabs.children[6].click();
 }
 function home(){
  const font=active().font||state.body.font||'system-ui';
  ui.ribbon.append(
   group('شرائح',command('شريحة جديدة','⊞',()=>add()),button('تكرار الشريحة',duplicateSlide),pick([...layouts,...(state.body.layouts||[]).map(l=>[l.id,l.name])],'التخطيط',active().layout,v=>set('layout',v)),button('تقديم الشريحة',()=>reorder(i,i-1)),button('تأخير الشريحة',()=>reorder(i,i+1)),button('حذف الشريحة',()=>{if(state.body.slides.length<=1){ui.notify('يجب أن يحتوي العرض على شريحة واحدة على الأقل');return;}ui.dialog('حذف الشريحة الحالية؟',[],[['حذف',()=>{state.body.slides.splice(i,1);i=Math.min(i,state.body.slides.length-1);selected=null;touch();render();}]]);})),
   group('خط',pick([['system-ui','الافتراضي'],['Arial','Arial'],['Tahoma','Tahoma'],['Georgia','Georgia']],'خط الشريحة',font,v=>set('font',v)),command('غامق','B',()=>set('bold',!active().bold),true),command('مائل','𝑰',()=>set('italic',!active().italic),true)),
   group('فقرة',command('تعداد نقطي','•☰',()=>set('bullets',!active().bullets)),pick([['right','يمين'],['center','توسيط'],['left','يسار']],'المحاذاة',active().align||'right',v=>set('align',v))),
   group('عرض الشرائح',command('تشغيل العرض','▷',present)));
 }
 async function importPicture(file){
  if(!file)return;
  if(!['image/png','image/jpeg','image/webp','image/gif'].includes(file.type)||file.size>20*1024*1024){ui.notify('اختر صورة PNG أو JPEG أو WebP أو GIF حتى 20 ميغابايت.');return;}
  const target=active(),url=URL.createObjectURL(file);
  try{
   const img=new Image();img.src=url;await img.decode();
   const canvas=document.createElement('canvas');const scale=Math.min(1,800/Math.max(img.width,img.height));
   canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
   const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
   const src=canvas.toDataURL('image/jpeg',.65);
   if(JSON.stringify(state).length+2*src.length>520000){ui.notify('مساحة العرض لا تكفي لهذه الصورة. اختر صورة أصغر.');return;}
   if(host.isConnected&&active()===target)addObject('image','device',{src,alt:file.name.slice(0,100)});
  }catch{ui.notify('تعذّرت قراءة الصورة.');}finally{URL.revokeObjectURL(url);}
 }
 function selectPicture(){const input=el('input');input.type='file';input.accept='image/png,image/jpeg,image/webp,image/gif';input.onchange=()=>importPicture(input.files[0]);input.click();}
 function footerDialog(){
  const settings=state.body.footer||{};
  const entries=[['date','التاريخ والوقت'],['number','رقم الشريحة'],['skipTitle','عدم الإظهار في شريحة العنوان']].map(([key,label])=>{const input=el('input');input.type='checkbox';input.checked=!!settings[key];return {key,node:field(label,input),input};});
  ui.dialog('رأس وتذييل الصفحة',entries.map(e=>e.node),[['تطبيق على الكل',()=>{state.body.footer=Object.fromEntries(entries.map(e=>[e.key,e.input.checked]));touch();paint();}]]);
 }
 function chooseMedia(kind){
  const input=el('input');input.type='file';input.accept=kind==='audio'?'audio/mpeg,audio/wav,audio/ogg':'video/mp4,video/webm';
  const target=active();input.onchange=async()=>{
   const f=input.files[0];if(!f)return;if(!input.accept.split(',').includes(f.type)||f.size*2+JSON.stringify(state).length>420000){ui.notify('اختر مقطعًا أصغر يناسب مساحة حفظ العرض.');return;}
   const reader=new FileReader();reader.onload=()=>{if(host.isConnected&&active()===target)addObject(kind,'device',{src:reader.result,title:f.name});};reader.readAsDataURL(f);
  };input.click();
 }
 function insert(){ui.ribbon.append(
  group('صور',button('صورة من هذا الجهاز',selectPicture),command('صور التدريب','▧',()=>ui.dialog('اختر صورة من معرض التدريب',[],[['كرة السلة',()=>addObject('image','sport')],['الجبال',()=>addObject('image','landscape')]]))),
  group('أشكال',...Object.entries({rect:'مستطيل',oval:'شكل بيضاوي',triangle:'مثلث'}).map(([type,label])=>button(label,()=>addObject('shape',type,{fill:'#4c8fb8'})))),group('نص',command('مربع نص','▣',()=>addObject('text','')),command('WordArt','𝑨',()=>ui.dialog('اختر نمط WordArt',[],artPresets.map(([label,fill,outline,effect])=>[label,()=>addObject('art','',{fill,outline,effect})])))),
  group('رسومات توضيحية',...Object.entries({diagram:'SmartArt',chart:'مخطط خطي'}).map(([kind,title])=>button(title,()=>graphicDialog(ui,kind,null,props=>addObject(kind,'',{...props,w:52,x:20,y:32}))))),
  group('تذييل',button('رأس وتذييل الصفحة',footerDialog)),group('وسائط',button('صوت من الجهاز',()=>chooseMedia('audio')),button('فيديو من الجهاز',()=>chooseMedia('video')),command('فيديو من مكتبة التدريب','▶',()=>addObject('video','sport-clip'))));}
 function design(){ui.ribbon.append(group('نُسق',pick([['plain','بسيط'],['basis','الأساس'],['coast','الساحل'],['date','الرمل']],'النسق',state.body.theme,v=>{state.body.theme=v;touch();paint();}),...Object.entries(themes).map(([id,colors])=>{const labels={plain:'بسيط',basis:'الأساس',coast:'الساحل',date:'الرمل'};const b=command(labels[id],'Aa',()=>{state.body.theme=id;touch();paint();ui.tabs.children[3].click();});b.style.backgroundColor=colors[0];b.style.borderBottom='3px solid '+colors[2];b.style.color=colors[1];b.setAttribute('aria-pressed',id===state.body.theme);return b;})),
  group('أشكال مختلفة',pick([['system-ui','الافتراضي'],['Arial','Arial'],['Georgia','Georgia'],['Tahoma','Tahoma']],'الخط',state.body.font,v=>{state.body.font=v;touch();paint();})));}
 function transitions(){ui.ribbon.append(group('نقل إلى هذه الشريحة',pick(effects,'انتقال الشريحة',active().transition,v=>set('transition',v)),command('معاينة','▷',()=>motion(stage,active().transition,active().duration))),group('التوقيت',pick([0,1,2,3,5,10,15,20,30].map(v=>[v,v?v+' ث':'بالنقر']),'تقدم الشريحة بعد',active().advance||0,v=>set('advance',+v)),pick([.3,.6,1,2,6].map(v=>[v,v+' ث']),'مدة الانتقال',active().duration,v=>set('duration',+v)),button('تطبيق على الكل',()=>{const a=active();state.body.slides.forEach(s=>{s.transition=a.transition;s.duration=a.duration;s.advance=a.advance||0;});touch();ui.notify('طُبّق الانتقال على الشرائح');})));}
 function animateTab(){const node=item()||active(),key=item()?'animation':'textAnimation';ui.ribbon.append(group('حركة',el('span',item()?'العنصر المحدد':'نص الشريحة'),pick(effects,'الحركة',node[key],v=>{node[key]=v;if(v!=='none'&&!Number.isInteger(node.motionOrder))node.motionOrder=Math.max(-1,...sequence(active()).map(n=>n.motionOrder??-1))+1;touch();paint();ui.tabs.children[5].click();})),group('التوقيت',
   pick([.3,.8,1,2,3].map(v=>[v,v+' ث']),'مدة الحركة',node.motionDuration||.8,v=>{node.motionDuration=+v;touch();}),pick([0,.5,1,2,3].map(v=>[v,v+' ث']),'تأخير الحركة',node.delay||0,v=>{node.delay=+v;touch();})));
  if(item()&&['image','shape','text','art'].includes(node.kind))ui.ribbon.append(group('بدء حركة العنصر',pick([['auto','تلقائي'],['click','عند الضغط على العنصر']],'بدء الحركة',node.motionTrigger||'auto',v=>{node.motionTrigger=v;touch();})));
  const order=sequence(active()),position=order.indexOf(node);
  if(position>=0){
   const move=offset=>{if(reorderEffect(active(),node,offset)){touch();ui.tabs.children[5].click();}};
   ui.ribbon.append(group('ترتيب الحركة',el('span','الحركة '+(position+1)+' من '+order.length),button('نقل سابقًا',()=>move(-1)),button('نقل لاحقًا',()=>move(1))));
  }
 }
 function handles(){const obj=item();if(!obj){ui.ribbon.append(group('تنسيق العنصر',el('span','حدد صورة أو مربع نص داخل الشريحة.')));return;}
  const range=(label,key,min,max)=>{const n=el('input');n.type='range';n.min=min;n.max=max;n.value=obj[key];let before=obj[key];n.oninput=()=>itemChange(key,+n.value);
   if(key==='angle'&&obj.kind==='image')n.onchange=()=>{rotations.record(obj,before);before=obj.angle;ui.tabs.children[6].click();};
   return field(label,n);};
  if(['diagram','chart'].includes(obj.kind))ui.ribbon.append(group('تصميم',button('تحرير بيانات الرسم',()=>graphicDialog(ui,obj.kind,obj,props=>{Object.assign(obj,props);touch();paint()}))));
  if(obj.kind==='art'){
   const colors=[['تعبئة النص','fill','#24546a'],['حدود النص','outline','#163b46']].map(([label,key,fallback])=>{
    const input=el('input');input.type='color';input.value=hexColor(obj[key])?obj[key]:fallback;
    input.onchange=()=>itemChange(key,input.value);return field(label,input);
   });
   ui.ribbon.append(group('أنماط WordArt',...colors,pick([['none','بلا تأثير'],['shadow','ظل'],['glow','توهج']],'تأثير النص',obj.effect||'none',v=>itemChange('effect',v))));
  }
  if(obj.kind==='image'){
   const undo=button('تراجع عن تدوير الصورة',undoRotation);undo.disabled=!rotations.available(obj);
   ui.ribbon.append(group('تدوير الصورة',undo));
  }
  if(obj.kind==='audio'){
   const save=()=>{touch();paint();};
   const changeIcon=()=>{
    const picker=el('input');picker.type='file';picker.accept='image/*';
    picker.onchange=async()=>{if(!picker.files.length)return;try{
     const pic=await pictureFromFile(picker.files[0]);
     if(!host.isConnected||!active().items.includes(obj))return;
     if(JSON.stringify(state).length+2*pic.src.length>520000)throw Error('اختر صورة أصغر.');
     obj.icon=pic.src;save();
    }catch(error){ui.notify(error.message);}};picker.click();
   };
   ui.ribbon.append(group('الصوت',button('تغيير صورة الصوت',changeIcon),button('خيارات تشغيل الصوت',()=>playbackDialog(ui,obj,save))));
  }
  if(obj.kind==='shape'){const fill=el('input');fill.type='color';fill.value=obj.fill||'#4c8fb8';fill.onchange=()=>itemChange('fill',fill.value);ui.ribbon.append(group('تعبئة الشكل',field('لون التعبئة',fill)));}
  ui.ribbon.append(group('ترتيب',button('إحضار إلى المقدمة',()=>layer(true)),button('إرسال إلى الخلف',()=>layer(false)),range('الموقع الأفقي','x',0,85),range('الموقع الرأسي','y',0,80)),group('الحجم',range('الحجم','w',12,65),range('التدوير','angle',-180,180)),group('النمط',pick([['none','بلا إطار'],['frame','إطار']],'النمط',obj.frame,v=>itemChange('frame',v)),button('حذف العنصر',()=>{active().items.splice(selected,1);selected=null;touch();paint();ui.tabs.children[6].click();}))); }
 function motion(n,eff,duration=.7,delay=0){if(!n.animate||!eff||eff==='none'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const frames=eff==='slide'?[{translate:'-18% 0',opacity:0},{translate:'0 0',opacity:1}]:eff==='zoom'?[{scale:.6,opacity:0},{scale:1,opacity:1}]:[{opacity:0},{opacity:1}];n.animate(frames,{duration:clamp(duration,0,6)*1000,delay:Math.max(0,delay)*1000,fill:'backwards'});}
 function content(canvas,s,show=false,options={}){
  const starts=show?motionStarts(s):null;
  canvas.querySelectorAll('audio,video').forEach(media=>media.pause());canvas.replaceChildren();const palette=themes[state.body.theme]||themes.plain;
  canvas.style.cssText='position:relative;overflow:hidden;aspect-ratio:16/9;width:100%;direction:rtl;container-type:inline-size;box-shadow:0 1px 8px #173a401b;border:1px solid #afc0c4;border-bottom:7px solid '+palette[2];
  const master=state.body.master||{},background=s.background||master.background;
  canvas.style.aspectRatio=({'wide':'16/9','standard':'4/3','portrait':'3/4'})[state.body.size]||'16/9';
  canvas.style.filter=state.body.grayscale?'grayscale(1)':'';
  canvas.style.background=palette[0];
  if(typeof background==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(background)){canvas.style.backgroundImage='url('+background+')';canvas.style.backgroundSize='cover';canvas.style.backgroundPosition='center';}
  if(master.caption){const label=el('small',master.caption);label.style.cssText='position:absolute;bottom:1%;inset-inline-start:4%;';canvas.append(label);}
  canvas.style.color=palette[1];canvas.style.fontFamily=s.font||master.font||state.body.font;
  const custom=state.body.layouts?.find(layout=>layout.id===s.layout);
  function textBox(prop,label,top,height,big){
   const n=el(show?'div':'textarea');n.style.cssText='position:absolute;inset-inline:5%;width:90%;top:'+top+'%;height:'+height+'%;font:inherit;text-align:inherit;white-space:pre-line;overflow:auto;resize:none;border:1px '+(show?'solid transparent':'dashed #a9b8bb')+';color:inherit;background:transparent;padding:1%;font-size:'+(big?'clamp(15px,4.8cqw,42px)':'clamp(12px,3cqw,32px)')+';font-weight:'+(big?'700':'400');
   if(custom&&prop==='text'){
    n.style.insetInlineStart=custom.x+'%';n.style.insetInlineEnd='auto';n.style.top=custom.y+'%';n.style.width=custom.w+'%';n.style.height=custom.h+'%';
   }
   if(s.layout==='caption'){n.style.width='37%';n.style.insetInlineEnd='auto';}
   if(s.align)n.style.textAlign=s.align;else if(s.layout==='title'||s.layout==='section')n.style.textAlign='center';if(s.bold)n.style.fontWeight='bold';if(s.italic)n.style.fontStyle='italic';
   if(show){n.textContent=prop==='text'&&s.bullets?s[prop].split('\n').filter(Boolean).map(v=>'• '+v).join('\n'):s[prop];if(!options.noAnimations)motion(n,s.textAnimation,s.motionDuration,starts.get(s));}
   else{n.placeholder=label;n.setAttribute('aria-label',label);n.value=s[prop];n.maxLength=3000;n.onfocus=()=>{selected=null;};n.oninput=()=>{s[prop]=n.value;touch();if(prop==='title')drawThumbs();};if(prop==='text'&&s.bullets)n.style.borderInlineStart='5px dotted '+palette[2];}
   canvas.append(n);
  }
  if(s.layout!=='blank')textBox('title','عنوان الشريحة',s.layout==='title'?19:s.layout==='section'?36:6,23,true);
  if(custom?.kind==='picture'){
   const area=el('div');area.style.cssText='position:absolute;inset-inline-start:'+custom.x+'%;top:'+custom.y+'%;width:'+custom.w+'%;height:'+custom.h+'%;';
   if(safeSource(s.placeholderImage?.src)){const img=el('img');img.src=s.placeholderImage.src;img.alt=s.placeholderImage.alt||'صورة الشريحة';img.style.cssText='width:100%;height:100%;object-fit:contain';area.append(img);}
   if(!show){
    const picker=el('input');picker.type='file';picker.accept='image/png,image/jpeg,image/webp,image/gif';picker.hidden=true;
    const choose=button(s.placeholderImage?'استبدال الصورة':'إدراج صورة في العنصر النائب',()=>picker.click());choose.style.cssText='position:absolute;inset-inline-start:0;top:0';
    picker.onchange=async()=>{try{
     if(!picker.files.length)return;
     const pic=await pictureFromFile(picker.files[0]);
     if(state.body.slides.includes(s)&&host.isConnected){s.placeholderImage=pic;touch();paint();}
    }catch(err){ui.notify(err.message);}};
    area.style.border='1px dashed #8598a0';area.append(choose,picker);
   }
   canvas.append(area);
  }else if(!['blank','only'].includes(s.layout))textBox('text',['title','section'].includes(s.layout)?'العنوان الفرعي':'محتوى الشريحة',s.layout==='title'?51:s.layout==='section'?62:35,['title','section'].includes(s.layout)?30:55,false);
  const footer=state.body.footer;
  if(footer&&!(footer.skipTitle&&s.layout==='title')){
   const text=[footer.date?new Date().toLocaleString('ar-SA',{dateStyle:'short',timeStyle:'short'}):'',footer.number?String(state.body.slides.indexOf(s)+1):''].filter(Boolean).join(' · ');
   const label=el('small',text);label.style.cssText='position:absolute;bottom:1%;inset-inline-end:4%;';canvas.append(label);
  }
  s.items.forEach((o,k)=>{const frame=el('div');frame.style.cssText='position:absolute;display:grid;align-items:start;touch-action:none;max-height:90%;transform-origin:center;';frame.style.left=o.x+'%';frame.style.top=o.y+'%';frame.style.width=Math.min(o.w,100-o.x)+'%';frame.style.transform='rotate('+o.angle+'deg)';if(o.frame==='frame')frame.style.border='4px solid white',frame.style.boxShadow='0 2px 7px #0006';if(!show&&selected===k)frame.style.outline='2px solid #187c73';
   let n;if(o.kind==='image'){n=el('img');const uploaded=o.asset==='device'&&typeof o.src==='string'&&o.src.startsWith('data:image/jpeg;base64,');n.src=uploaded?o.src:images[o.asset]||images.landscape;n.alt=uploaded?o.alt:o.asset==='sport'?'كرة سلة في الملعب':'منظر جبلي';n.draggable=false;}
   else if(['diagram','chart'].includes(o.kind))n=slideGraphic(o);
   else if(o.kind==='shape'){n=el('div');n.style.aspectRatio='1.6';n.style.backgroundColor=/^#[0-9a-f]{6}$/i.test(o.fill)?o.fill:'#4c8fb8';if(o.asset==='oval')n.style.borderRadius='50%';if(o.asset==='triangle')n.style.clipPath='polygon(50% 0,100% 100%,0 100%)';}
   else if(o.kind==='audio')n=soundPlayer(o,options);
   else if(o.kind==='video'){n=el(o.kind);n.src=typeof o.src==='string'&&/^data:(audio|video)\//.test(o.src)?o.src:o.kind==='video'?video:'';n.muted=!!options.noAudio;n.controls=show||o.kind==='audio';n.preload='metadata';n.playsInline=true;n.title=o.title||'وسائط التدريب';}
   else {n=el(show?'div':'textarea');if(show)n.textContent=o.text;else{n.value=o.text;n.placeholder=o.kind==='art'?'نص زخرفي':'أدخل النص';n.setAttribute('aria-label',n.placeholder);n.oninput=()=>{o.text=n.value;touch();};}
    n.style.cssText='min-height:2em;font:inherit;background:transparent;border:0;color:inherit;resize:vertical';if(o.kind==='art'){
     n.style.fontWeight='800';if(hexColor(o.fill))n.style.color=o.fill;
     if(hexColor(o.outline))n.style.webkitTextStroke='0.6px '+o.outline;
     n.style.textShadow=o.effect==='glow'?'0 0 5px currentColor':o.effect==='shadow'||!o.effect?'1px 2px #c89253':'none';
    }}
   n.style.width='100%';if(o.kind==='image'&&o.ratio)n.style.aspectRatio=String(o.ratio),n.style.objectFit='fill';frame.append(n);canvas.append(frame);
   if(show){
    if(options.noAnimations || options.static)return;
    if(o.motionTrigger==='click' && o.animation && o.animation!=='none' && options.presenting){
     frame.tabIndex=0;frame.setAttribute('role','button');frame.setAttribute('aria-label','تشغيل حركة '+(o.text||n.alt||'العنصر'));
     const play=e=>{e.preventDefault();e.stopPropagation();motion(frame,o.animation,o.motionDuration,o.delay);};
     frame.onclick=play;frame.onkeydown=e=>{if(['Enter',' '].includes(e.key))play(e);};
    }else motion(frame,o.animation,o.motionDuration,starts.get(o));
    return;
   }
   if(o.kind==='image'){
    frame.classList.add('slide-picture');frame.classList.toggle('chosen',selected===k);
    for(const [mode,label] of [['corner','تغيير الحجم من الزاوية'],['side','تغيير عرض الصورة'],['rotate','تدوير الصورة']]){
     const grip=button('',()=>{});grip.className='picture-grip '+mode;grip.setAttribute('aria-label',label);frame.append(grip);
     grip.onpointerdown=e=>{
      e.stopPropagation();e.preventDefault();const box=canvas.getBoundingClientRect(),rect=frame.getBoundingClientRect(),cx=rect.left+rect.width/2,cy=rect.top+rect.height/2;
      const initial=o.w,height=frame.offsetHeight,width=frame.offsetWidth,angle=o.angle||0,rad=angle*Math.PI/180,start=Math.atan2(e.clientY-cy,e.clientX-cx);
      selected=k;grip.setPointerCapture(e.pointerId);
      grip.onpointermove=ev=>{
       if(mode==='rotate'){o.angle=Math.round((angle+(Math.atan2(ev.clientY-cy,ev.clientX-cx)-start)*180/Math.PI+540)%360-180);frame.style.transform='rotate('+o.angle+'deg)';}
       else{const delta=(ev.clientX-e.clientX)*Math.cos(rad)+(ev.clientY-e.clientY)*Math.sin(rad);o.w=clamp(initial+delta/box.width*100,8,100-o.x);frame.style.width=o.w+'%';if(mode==='side'){o.ratio=(width+(o.w-initial)*box.width/100)/Math.max(1,height);n.style.aspectRatio=String(o.ratio);n.style.objectFit='fill';}}
      };
      grip.onpointerup=grip.onpointercancel=()=>{grip.onpointermove=null;if(mode==='rotate')rotations.record(o,angle);touch();paint();ui.tabs.children[6].click()};
     };
    }
   }
   frame.tabIndex=0;frame.setAttribute('aria-label','تحديد العنصر '+(k+1));
   const choose=()=>{selected=k;canvas.querySelectorAll('.slide-picture').forEach(f=>f.classList.toggle('chosen',f===frame));for(const other of canvas.querySelectorAll('[tabindex]'))other.style.outline='';frame.style.outline='2px solid #187c73';if(ui.tabs.children[5].getAttribute('aria-pressed')==='true')ui.tabs.children[5].click();else ui.tabs.children[6].click();};
   frame.onfocus=choose;frame.onpointerdown=e=>{choose();if(e.target.closest('textarea,button,audio,video'))return;e.preventDefault();const rect=canvas.getBoundingClientRect(),x=o.x,y=o.y,sx=e.clientX,sy=e.clientY;frame.setPointerCapture(e.pointerId);
    frame.onpointermove=ev=>{o.x=Math.round(clamp(x+(ev.clientX-sx)/rect.width*100,0,85));o.y=Math.round(clamp(y+(ev.clientY-sy)/rect.height*100,0,80));frame.style.left=o.x+'%';frame.style.top=o.y+'%';};frame.onpointerup=()=>{frame.onpointermove=null;touch();paint();ui.tabs.children[6].click();};};
   frame.onkeydown=e=>{if(e.target.tagName==='TEXTAREA')return;const d={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowUp:[0,-2],ArrowDown:[0,2]}[e.key];if(d){e.preventDefault();o.x=clamp(o.x+d[0],0,85);o.y=clamp(o.y+d[1],0,80);touch();paint();}};
  });
 }
 function drawThumbs(){thumbs.replaceChildren();state.body.slides.forEach((s,k)=>{const label=(k+1)+' · '+(s.title||'شريحة بلا عنوان'),b=button('',()=>goto(k));b.setAttribute('aria-label',label);b.className='slide-thumb';if(s.hidden){b.classList.add('hidden-in-show');b.setAttribute('aria-label',label+' · مخفية في العرض');}const mini=el('span',null,'thumb-content'),colors=themes[state.body.theme]||themes.plain;mini.style.background=colors[0];mini.style.borderBottom='3px solid '+colors[2];mini.style.color=colors[1];mini.append(el('strong',s.title||' '),el('small',s.text||' '));b.append(el('span',String(k+1)),mini);b.setAttribute('aria-pressed',k===i);b.draggable=true;b.ondragstart=e=>e.dataTransfer.setData('text/plain',String(k));b.ondragover=e=>e.preventDefault();b.ondrop=e=>{e.preventDefault();const from=Number(e.dataTransfer.getData('text/plain'));if(Number.isInteger(from)&&from>=0&&from<state.body.slides.length)reorder(from,k);};thumbs.append(b);});}
 function paint(){drawThumbs();content(stage,active());notes.value=active().notes;}
 function slideSorter(){
  const list=el('div',null,'sort-list');
  function refresh(){
   list.replaceChildren();state.body.slides.forEach((slide,k)=>{
    const row=el('div'),choose=button((k+1)+' · '+(slide.title||'بدون عنوان'),()=>{dialog.close();goto(k)});
    const move=d=>{const target=k+d;if(target<0||target>=state.body.slides.length)return;reorder(k,target);refresh();list.querySelectorAll('.sort-row')[target]?.querySelector('button')?.focus()};
    const earlier=button('تقديم',()=>move(-1)),later=button('تأخير',()=>move(1));earlier.disabled=k===0;later.disabled=k===state.body.slides.length-1;
    row.className='sort-row';row.append(choose,earlier,later,button(slide.hidden?'إظهار في العرض':'إخفاء من العرض',()=>{slide.hidden=!slide.hidden;touch();drawThumbs();refresh()}));list.append(row);
   });
  }
  const dialog=ui.dialog('فارز الشرائح',[list],[]);refresh();
 }
 function background(all){
  const picker=el('input');picker.type='file';picker.accept='image/png,image/jpeg,image/webp';const body=state.body,target=active();
  picker.onchange=async()=>{try{if(!picker.files.length)return;const pic=await pictureFromFile(picker.files[0]);if(!host.isConnected||state.body!==body||!body.slides.includes(target))return;
   if(JSON.stringify(state).length+pic.src.length*2>520000)throw Error('اختر صورة أصغر.');
   (all?(body.master||={}):target).background=pic.src;touch();paint();}catch(e){ui.notify(e.message);}};picker.click();
 }
 function layoutDialog(){
  const entries=state.body.layouts||[],name=el('input'),notice=el('output');name.maxLength=48;
  const kind=select('نوع العنصر النائب',[['text','نص'],['picture','صورة']],()=>{});
  const geometry=[['x','من اليمين'],['y','من الأعلى'],['w','العرض'],['h','الارتفاع']].map(([key,label])=>{
   const node=el('input');node.type='number';node.min=0;node.max=100;return {key,label,node};
  });
  const load=id=>{
   const layout=entries.find(l=>l.id===id)||{name:'',x:5,y:35,w:90,h:55};
   kind.value=layout.kind||'text';name.value=layout.name;for(const {key,node} of geometry)node.value=layout[key];
  };
  const choice=select('اختر تخطيطًا',[['','تخطيط جديد'],...entries.map(l=>[l.id,l.name])],load);load('');
  ui.dialog('تخطيط الشريحة',[choice,kind,field('اسم التخطيط',name),...geometry.map(({label,node})=>field(label+' ٪',node)),notice],[['حفظ التخطيط',()=>{
   const label=name.value.trim(),box=Object.fromEntries(geometry.map(({key,node})=>[key,node.valueAsNumber]));
   if(!label||Object.values(box).some(n=>!Number.isFinite(n)||n<0)||box.w<5||box.h<5||box.x+box.w>100||box.y+box.h>100){notice.textContent='أدخل اسمًا وأبعادًا تقع داخل الشريحة.';return false;}
   if(entries.some(l=>l.name===label&&l.id!==choice.value)||(!choice.value&&entries.length>=24)){notice.textContent='تحقق من اسم التخطيط وعدد التخطيطات.';return false;}
   const saved={id:choice.value||crypto.randomUUID(),name:label,kind:kind.value,...box};
   state.body.layouts=[...entries.filter(l=>l.id!==choice.value),saved];touch();render();
  }]]);
 }
 function masterDialog(){
  const m=state.body.master||{},caption=el('input');caption.value=m.caption||'';caption.maxLength=100;
  const font=select('خط الشريحة الرئيسة',['system-ui','Arial','Tahoma','Georgia'].map(v=>[v,v]),()=>{});font.value=m.font||state.body.font;
  ui.dialog('الشريحة الرئيسة',[field('نص مشترك في الشرائح',caption),field('خط العناوين والمحتوى',font)],[['تطبيق على العرض',()=>{state.body.master={...m,caption:caption.value,font:font.value};touch();paint();}]]);
 }
 function showOptions(){
  const options=state.body.showOptions||{},rows=[
   ['fullscreen','ملء الشاشة'],['loop','التكرار حتى إنهاء العرض'],['manual','تغيير الشرائح يدويًا'],
   ['noAudio','كتم صوت الوسائط'],['noAnimations','عرض بلا حركات']
  ].map(([key,label])=>{const input=el('input');input.type='checkbox';input.checked=!!options[key];return {key,label,input};});
  ui.dialog('خيارات تقديم الشرائح',rows.map(row=>field(row.label,row.input)),[['تطبيق',()=>{
   state.body.showOptions=Object.fromEntries(rows.map(row=>[row.key,row.input.checked]));touch();
  }]]);
 }
 function configureRange(){
  const count=state.body.slides.length,[first,last]=['first','last'].map((key,i)=>{
   const input=el('input');input.type='number';input.min=1;input.max=count;input.required=true;
   input.value=Math.min(count,state.body.showRange?.[key]??(i?count:1));return input;
  });
  ui.dialog('إعداد عرض الشرائح',[field('من الشريحة',first),field('إلى الشريحة',last)],[['كل الشرائح',()=>{delete state.body.showRange;touch();}],['تطبيق',()=>{
   if(!first.reportValidity()||!last.reportValidity())return false;
   if(first.valueAsNumber>last.valueAsNumber){ui.notify('اختر نهاية بعد البداية أو مساوية لها.');return false;}
   state.body.showRange={first:first.valueAsNumber,last:last.valueAsNumber};touch();
  }]]);
 }
 function customShow(){
  const body=state.body,slides=body.slides,items=(body.savedShows||[]).filter(item=>item.name!==body.customShowName);
  if(body.customShow?.length)items.push({name:body.customShowName||'',order:body.customShow});
  const input=el('input'),name=el('input'),notice=el('output');input.dir='ltr';name.maxLength=80;
  function load(value){
   const show=items[Number(value)];name.value=show?.name||'';
   input.value=(show?.order||[]).map(id=>slides.findIndex(s=>s.showId===id)+1).filter(Boolean).join(', ');
  }
  const pick=select('العروض المحفوظة',[['-1','عرض جديد'],...items.map((show,k)=>[String(k),show.name||'عرض بلا اسم'])],load);
  pick.value=String(items.length-1);load(pick.value);
  function save(copy){
   const order=input.value.replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).split(/[,، ]+/).filter(Boolean).map(Number);
   if(!order.length||order.length>64||order.some(n=>!Number.isInteger(n)||n<1||n>slides.length)){notice.textContent='راجع أرقام الشرائح.';return false;}
   const index=Number(pick.value),title=name.value.trim(),updated=items.filter((_,k)=>copy||k!==index);
   if(updated.some(show=>show.name===title)||updated.length>=24){notice.textContent='اختر اسمًا مختلفًا وتحقق من عدد العروض.';return false;}
   const ids=order.map(n=>slides[n-1].showId||=crypto.randomUUID());
   body.savedShows=[...updated,{name:title,order:ids}];body.customShowName=title;body.customShow=ids;touch();
  }
  ui.dialog('إعداد عرض مخصص',[pick,field('اسم العرض',name),field('أرقام الشرائح بترتيب العرض',input),notice],[['حفظ وتنشيط',()=>save(false)],['حفظ نسخة باسم جديد',()=>save(true)],['إزالة العرض المحدد',()=>{
   const index=Number(pick.value);if(index<0)return false;
   body.savedShows=items.filter((_,k)=>k!==index);
   const active=body.savedShows.find(show=>show.name===body.customShowName)||body.savedShows.at(-1);
   body.customShowName=active?.name||'';body.customShow=active?.order||[];touch();
  }]]);
 }
 function exportMeetingCards(){
  const cards=showIndices(state.body,false).map(i=>state.body.slides[i]).map(s=>({
   title:s.title.trim().slice(0,160),text:[s.text,...s.items.filter(item=>item.kind==='text').map(item=>item.text)].filter(Boolean).join('\n').slice(0,1800)
  })).filter(card=>card.title||card.text);
  if(!cards.length)return ui.notify('أضف عنوانًا أو نصًا إلى شريحة ظاهرة أولًا.');
  const blob=new Blob([JSON.stringify({format:'maamel-meeting-slides',cards})],{type:'application/json'});
  const url=URL.createObjectURL(blob),link=el('a');link.href=url;link.download=(state.name||'عرض')+'.maamel.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 }
 function exportPackage(){
  const indices=showIndices(state.body);
  if(!indices.length)return ui.notify('أظهر شريحة واحدة على الأقل.');
  const name=el('input');name.value=state.name||'عرضي';name.maxLength=60;
  const notice=el('output'),files=el('input'),list=el('ul'),attachments=new Map();
  files.type='file';files.multiple=true;
  function refresh(){
   list.replaceChildren();
   for(const [path] of attachments){
    const row=el('li',path+' ');row.append(button('إزالة',()=>{attachments.delete(path);refresh();}));list.append(row);
   }
  }
  files.onchange=async()=>{
   files.disabled=true;
   try{
    for(const file of files.files){
     const path=file.name.replace(/[^\p{L}\p{N} ._-]/gu,'_').replace(/^\.+/,'').slice(0,100).trim();
     if(!path||attachments.has(path))continue;
     const size=[...attachments.values()].reduce((sum,bytes)=>sum+bytes.length,0);
     if(attachments.size>=12||size+file.size>16*1024*1024){notice.textContent='الحد 12 ملفًا بمجموع 16 ميغابايت.';break;}
     attachments.set(path,new Uint8Array(await file.arrayBuffer()));
    }
   }catch{notice.textContent='تعذرت قراءة المرفق.';}
   finally{files.value='';files.disabled=false;refresh();}
  };
  ui.dialog('حزمة العرض للاستخدام دون اتصال',[field('اسم الحزمة',name),field('إضافة مرفقات',files),list,el('p','بعد فك الضغط افتح index.html. تجد الملفات الإضافية في مجلد المرفقات.'),notice],[['تنزيل الحزمة',()=>{
   if(files.disabled){notice.textContent='جارٍ تجهيز المرفقات.';return false;}
   const filename=name.value.trim().replace(/[^\p{L}\p{N} _-]/gu,'').trim();
   if(!filename){notice.textContent='أدخل اسمًا للحزمة.';return false;}
   const path=n=>n===0?'index.html':'slide-'+(n+1)+'.html';
   const entries=indices.map((ix,n)=>{
    const doc=document.implementation.createHTMLDocument(state.body.slides[ix].title||filename);
    doc.documentElement.lang='ar';doc.documentElement.dir='rtl';
    const charset=doc.createElement('meta');charset.setAttribute('charset','utf-8');doc.head.prepend(charset);
    const policy=doc.createElement('meta');policy.httpEquiv='Content-Security-Policy';policy.content="default-src 'none'; img-src data:; media-src data:; style-src 'unsafe-inline'; base-uri 'none'";doc.head.append(policy);
    const viewport=doc.createElement('meta');viewport.name='viewport';viewport.content='width=device-width,initial-scale=1';doc.head.append(viewport);
    const style=doc.createElement('style');style.textContent='body{max-width:960px;margin:1rem auto;padding:0 12px;font:16px system-ui}*{box-sizing:border-box}nav{display:flex;gap:2rem;padding:1rem}';doc.head.append(style);
    const board=el('article');content(board,state.body.slides[ix],true,{static:true});doc.body.append(board);
    const nav=doc.createElement('nav');
    for(const [target,label] of [[n-1,'السابق'],[n+1,'التالي']]){
     if(target<0||target>=indices.length)continue;
     const link=doc.createElement('a');link.href=path(target);link.textContent=label;nav.append(link);
    }
    doc.body.append(nav);
    return [path(n),'<!doctype html>'+doc.documentElement.outerHTML];
   });
   for(const [path,bytes] of attachments)entries.push(['المرفقات/'+path,bytes]);
   const url=URL.createObjectURL(archive(entries,'application/zip')),link=el('a');
   link.download=filename+'.zip';link.href=url;link.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
   state.body.packageExport={name:filename,count:indices.length,attachments:[...attachments.keys()]};touch();
  }]]);
 }
 function exportPDF(){
  const tab=window.open('','_blank');if(!tab)return ui.notify('اسمح بفتح نافذة التصدير.');tab.opener=null;
  const d=tab.document;d.title=state.name||'العرض';const style=d.createElement('style');style.textContent='@page{size:landscape;margin:0}body{margin:0}article{break-after:page;page-break-after:always}article:last-child{break-after:auto}*{print-color-adjust:exact;-webkit-print-color-adjust:exact}@media print{button{display:none}}';d.head.append(style);
  const print=d.createElement('button');print.textContent='طباعة أو حفظ PDF';print.onclick=()=>tab.print();d.body.append(print);
  for(const slide of state.body.slides){const board=el('article');content(board,slide,true,{static:true});d.body.append(board);}
 }
 function present(start=0,custom=false){
  const options=state.body.showOptions||{},indices=showIndices(state.body,custom);
  if(!indices.length){ui.notify('لا توجد شرائح ظاهرة ضمن هذا العرض. راجع إعداد العرض والشرائح المخفية.');return;}
  let cursor=indices.findIndex(k=>k>=(Number.isInteger(start)?start:0));if(cursor===-1){ui.notify('لا توجد شرائح ظاهرة بعد موضع البدء.');return;}
  const dlg=el('dialog');dlg.setAttribute('aria-label','عرض الشرائح');dlg.style.cssText='width:min(1000px,96vw);max-width:98vw;padding:12px';
  let timer;const board=el('div'),tools=el('div',null,'odlg-actions'),counter=el('span'),speaker=el('p');speaker.hidden=true;const update=()=>{clearTimeout(timer);const ix=indices[cursor],s=state.body.slides[ix];content(board,s,true,{...options,presenting:true});if(!options.noAnimations)motion(board,s.transition,s.duration);counter.textContent=(ix+1)+' / '+state.body.slides.length;speaker.textContent=s.notes||'لا توجد ملاحظات';if(!options.manual&&s.advance>0)timer=setTimeout(()=>{if(dlg.isConnected&&dlg.open)next();},1000*(Number(s.advance)+(options.noAnimations?0:Number(s.duration||0))));};
  const next=()=>{if(cursor<indices.length-1){cursor++;update();}else if(options.loop){cursor=0;update();}else dlg.close();},prev=()=>{if(cursor>0){cursor--;update();}};
  tools.append(button('السابق',prev),counter,button('التالي',next),button('ملاحظات المتحدث',()=>{speaker.hidden=!speaker.hidden;}),button('إنهاء العرض',()=>dlg.close()));dlg.append(board,tools,speaker);board.onclick=e=>{if(!['VIDEO','AUDIO'].includes(e.target.tagName))next();};ui.r.append(dlg);dlg.onclose=()=>{clearTimeout(timer);board.querySelectorAll('audio,video').forEach(media=>media.pause());dlg.remove();};
  dlg.onkeydown=e=>{if(['ArrowRight','ArrowDown','Enter',' '].includes(e.key)&&e.target.tagName!=='BUTTON'){e.preventDefault();next();}else if(['Backspace','ArrowLeft','ArrowUp'].includes(e.key)){e.preventDefault();prev();}};update();dlg.showModal();dlg.tabIndex=-1;dlg.focus();
  if(task==='review-sort-present' && cursor===0 && indices[0]===0){state.body.previewOrder=indices.map(k=>state.body.slides[k].title);touch();}
  if(task==='healthy-auto-show'&&!custom&&!options.manual&&!options.loop){state.body.presented=true;touch();}
  if(options.fullscreen&&document.documentElement.requestFullscreen&&!document.fullscreenElement){
   const leave=()=>{if(document.fullscreenElement===document.documentElement)document.exitFullscreen().catch(()=>{});};
   document.documentElement.requestFullscreen().then(()=>{if(dlg.open)dlg.addEventListener('close',leave,{once:true});else leave();}).catch(()=>ui.notify('تعذر ملء الشاشة في هذا المتصفح.'));
  }
 }
 function render(){i=clamp(i,0,state.body.slides.length-1);ui.work.replaceChildren();ui.tabset([['الشريط الرئيسي',home],['إدراج',insert],['تصميم',design],['انتقالات',transitions],['حركات',animateTab],['تنسيق العنصر',handles],['عرض الشرائح',()=>ui.ribbon.append(group('بدء عرض الشرائح',command('من البداية • F5','▷',()=>present()),button('من الشريحة الحالية',()=>present(i)),button('تصدير شرائح نصية للاجتماع',exportMeetingCards),button('فارز الشرائح',slideSorter),button('إعداد نطاق العرض',configureRange),button('خيارات تقديم الشرائح',showOptions),button('إعداد عرض مخصص',customShow),button('تشغيل العرض المخصص',()=>present(0,true))))],['عرض',()=>ui.ribbon.append(group('العرض الرئيسي',button('الشريحة الرئيسة',masterDialog),button('إنشاء تخطيط أو تعديله',layoutDialog),button('خلفية الشريحة الرئيسة',()=>background(true)),button('خلفية الشريحة الحالية',()=>background(false))),group('الشريحة',pick([['wide','شاشة عريضة'],['standard','قياسي'],['portrait','عمودي']],'حجم الشريحة',state.body.size||'wide',v=>{state.body.size=v;touch();paint();}),button('ألوان / تدرج رمادي',()=>{state.body.grayscale=!state.body.grayscale;touch();paint();}))) ]]);
  thumbs=el('nav',null,'slide-nav');thumbs.setAttribute('aria-label','مصغرات الشرائح');stage=el('div');notes=el('textarea');notes.placeholder='ملاحظات المتحدث';notes.setAttribute('aria-label','ملاحظات المتحدث');notes.maxLength=1500;notes.className='notes-area';notes.oninput=()=>{active().notes=notes.value;touch();};const editor=el('div',null,'slide-editor'),body=el('div');body.append(stage,notes);editor.append(thumbs,body);ui.work.append(editor);paint();
 }
 if(review){
  const slides=state.body.slides;
  if(!slides.length){host.replaceChildren(el('p','العرض فارغ.'));return;}
  const canvas=el('div'),note=el('p'),nav=el('nav');
  const picker=select('اختيار الشريحة',slides.map((s,k)=>[String(k),(k+1)+' · '+(s.title||'بلا عنوان')+(s.hidden?' (مخفية)':'')]),v=>drawReview(Number(v)));
  const previous=button('السابق',()=>drawReview(i-1)),next=button('التالي',()=>drawReview(i+1));
  function drawReview(index){
   i=clamp(index,0,slides.length-1);picker.value=String(i);
   previous.disabled=i===0;next.disabled=i===slides.length-1;
   content(canvas,slides[i],true,{noAnimations:true});
   note.textContent=slides[i].notes||'';
   note.hidden=!note.textContent;
  }
  nav.setAttribute('aria-label','تصفح العرض المسلّم');
  note.style.whiteSpace='pre-wrap';
  nav.append(previous,picker,next);host.replaceChildren(nav,canvas,note);drawReview(0);
  return ()=>canvas.querySelectorAll('audio,video').forEach(media=>media.pause());
 }
 ui=shell(host,'العروض التقديمية',state,onChange,()=>initial(task),render);ui.fileActions.push(['تصدير PDF',exportPDF],['حزمة عرض دون اتصال',exportPackage]);ui.r.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&!e.shiftKey&&e.key.toLowerCase()==='z'&&!e.target.closest('input,textarea,[contenteditable=true]')&&undoRotation()){e.preventDefault();return;}if(e.key==='F5'){e.preventDefault();present(e.shiftKey?i:0);}});render();
}
