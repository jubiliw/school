import {trainingPhoto} from './training-photo.mjs';
import {retouch,filterPixels,perspective} from './retouch.mjs';
import {el,button,field,select} from '../office-common/ui.mjs';
import {initial,encodeTiff,adjustPixels} from './model.mjs';
export function mount(host,input,change){
 const s=structuredClone(input||initial()),root=el('section'),bar=el('header'),body=el('div'),layers=el('aside'),canvas=el('canvas'),status=el('output');
 let active=s.layers.at(-1)?.id,tool='move',drag=null,selection=null,epoch=0,closing=false;
 const cache=new Map();root.dir='rtl';host.replaceChildren(root);body.append(layers,canvas);root.append(el('h2','محرر الصور والطبقات'),bar,body,status);
 body.style.cssText='display:flex;gap:1rem;align-items:flex-start;flex-wrap:wrap';canvas.style.cssText='max-width:100%;width:min(100%,700px);height:auto;touch-action:none;border:1px solid #ccd4db';bar.style.cssText='display:flex;flex-wrap:wrap;gap:.5rem;margin:1rem 0';layers.style.cssText='display:grid;gap:.4rem;min-width:10rem';
 const item=()=>s.layers.find(l=>l.id===active);
 const saved=()=>change(structuredClone(s));
 function touch(){s.revision++;saved();paint();}
 function picture(src){if(!cache.has(src)){const img=new Image();cache.set(src,new Promise((resolve,reject)=>{img.onload=()=>resolve(img);img.onerror=reject;img.src=src;}));}return cache.get(src);}
 const adjusted=new WeakMap();
 function adjustedImage(img,layerState){
  const {tones={},edits=[],filter='none',top=0,bottom=0,rotation=0}=layerState;
  if(!Object.values(tones).some(Boolean)&&!edits.length&&filter==='none'&&!top&&!bottom&&!rotation)return img;
  const key=JSON.stringify([tones,edits,filter,top,bottom,rotation]),prior=adjusted.get(img);
  if(prior?.key===key)return prior.canvas;
  const layer=el('canvas');layer.width=img.width;layer.height=img.height;
  const ctx=layer.getContext('2d');ctx.drawImage(img,0,0);
  let pixels=ctx.getImageData(0,0,layer.width,layer.height);
  for(const edit of edits){
   if(edit.type!=='brush'&&edit.type!=='erase'){retouch(pixels.data,layer.width,layer.height,edit);continue;}
   if(!edit.points?.length)continue;
   ctx.putImageData(pixels,0,0);ctx.save();
   ctx.globalCompositeOperation=edit.type==='erase'?'destination-out':'source-over';
   ctx.lineCap=ctx.lineJoin='round';ctx.fillStyle=ctx.strokeStyle=edit.color;ctx.lineWidth=edit.radius*2;
   ctx.beginPath();const [[x,y],...rest]=edit.points;
   if(rest.length){ctx.moveTo(x,y);for(const [px,py] of rest)ctx.lineTo(px,py);ctx.stroke();}
   else{ctx.arc(x,y,edit.radius,0,2*Math.PI);ctx.fill();}
   ctx.restore();pixels=ctx.getImageData(0,0,layer.width,layer.height);
  }
  if(Object.values(tones).some(Boolean))adjustPixels(pixels.data,tones);
  filterPixels(pixels.data,layer.width,layer.height,filter);perspective(pixels.data,layer.width,layer.height,top,bottom);ctx.putImageData(pixels,0,0);
  let result=layer;
  if(rotation){
   result=el('canvas');result.width=layer.width;result.height=layer.height;
   const draw=result.getContext('2d');draw.translate(layer.width/2,layer.height/2);draw.rotate(rotation*Math.PI/180);draw.drawImage(layer,-layer.width/2,-layer.height/2);
  }
  adjusted.set(img,{key,canvas:result});return result;
 }
 async function render(target,overlay,source=s.layers){
  const gen=++epoch,list=structuredClone(source),images=await Promise.all(list.map(l=>l.kind==='image'?picture(l.src):null));if(closing||overlay&&gen!==epoch)return;
  target.width=s.width;target.height=s.height;const ctx=target.getContext('2d');
  list.forEach((l,i)=>{ctx.save();ctx.globalAlpha=l.opacity;ctx.globalCompositeOperation=l.blend||'source-over';if(l.kind==='text'){ctx.font='bold '+l.size+'px sans-serif';ctx.fillStyle=l.color;ctx.textBaseline='top';ctx.textAlign='left';ctx.fillText(l.name,l.x,l.y);}else{const im=images[i],c=l.crop||[0,0,im.width,im.height];ctx.drawImage(adjustedImage(im,l),...c,l.x,l.y,l.w,l.h);}ctx.restore();});
  if(overlay&&s.guideY!=null){const y=s.height*s.guideY/100;ctx.strokeStyle='#247daa';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(s.width,y);ctx.stroke();}
  if(overlay&&selection){ctx.strokeStyle='#087abb';ctx.setLineDash([6,4]);if(selection.points){ctx.beginPath();selection.points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.stroke();}
   else ctx.strokeRect(selection.x,selection.y,selection.w,selection.h);}
 }
 function paint(){render(canvas,true).catch(()=>status.textContent='تعذّر عرض إحدى الصور.');}
 function selectLayer(id){active=id;selection=null;draw();paint();}
 function draw(){layers.replaceChildren(el('strong','الطبقات'));for(const l of [...s.layers].reverse()){const b=button(l.name,()=>selectLayer(l.id));b.setAttribute('aria-pressed',String(active===l.id));layers.append(b);}
  const l=item();if(!l)return;
  const name=el('input');name.maxLength=100;name.value=l.name;name.onchange=()=>{if(name.value.trim()){l.name=name.value.trim();touch();draw();}};layers.append(field(l.kind==='text'?'النص':'اسم الطبقة',name));
  function range(title,min,max,value,set){const n=el('input');n.type='range';n.min=min;n.max=max;n.value=value;n.oninput=()=>{set(Number(n.value));touch();};layers.append(field(title,n));}
  const blend=select('وضع مزج الطبقة',[['source-over','عادي'],['multiply','ضرب'],['screen','شاشة'],['overlay','تراكب']],value=>{l.blend=value;touch();});
  blend.value=l.blend||'source-over';layers.append(field('وضع مزج الطبقة',blend));
  range('العتامة',0,100,l.opacity*100,v=>l.opacity=v/100);
  if(l.kind==='text'){range('حجم النص',8,180,l.size,v=>{l.size=v;l.h=v;l.w=v*l.name.length;});const color=el('input');color.type='color';color.value=l.color;color.oninput=()=>{l.color=color.value;touch();};layers.append(field('لون النص',color));}
  else range('عرض الطبقة',1,Math.max(2*s.width,l.w),l.w,v=>{l.h=Math.max(1,Math.round(l.h*v/l.w));l.w=v;});
  if(l.kind==='image'){
   const lock=el('input');lock.type='checkbox';lock.checked=!!l.lockPixels;lock.onchange=()=>{l.lockPixels=lock.checked;touch();};
   layers.append(field('قفل البكسلات لأدوات الطلاء',lock));
   const filter=select('مرشح الصورة',[['none','بدون مرشح'],['sharpen','زيادة الوضوح'],['cartoon','رسم كرتوني']],v=>{l.filter=v;touch();});filter.value=l.filter||'none';
   layers.append(field('مرشح الصورة',filter),button('تراجع عن آخر لمسة',()=>{if(l.edits?.length){l.edits.pop();touch();}}));
   for(const [k,title] of [['top','منظور الحافة العليا'],['bottom','منظور الحافة السفلى']])range(title,-60,60,l[k]||0,v=>{l[k]=v;});
   range('موضع دليل الأفق ٪',0,100,s.guideY??50,v=>{s.guideY=v;});
   range('استدارة الصورة بالدرجات',-45,45,l.rotation||0,v=>{l.rotation=v;});
   layers.append(button('إخفاء دليل الأفق',()=>{delete s.guideY;paint();saved();}));
   const controls=[['lift','تفتيح المناطق المظلمة',0,100],['recover','تعتيم المناطق الساطعة',0,100],['exposure','الإيضاح (أعشار الوقفة)',-20,20],['black','مستوى الأسود',0,80],['brightness','السطوع',-80,80],['contrast','التباين',-80,80],['saturation','التشبع',-100,100],['shadows','منحنى الدرجات · نقطة الظلال',-63,63],['midtones','منحنى الدرجات · نقطة الوسط',-63,63],['highlights','منحنى الدرجات · نقطة الإضاءات',-63,63]];
   for(const [key,label,min,max] of controls)range(label,min,max,l.tones?.[key]||0,value=>{(l.tones||={})[key]=value;});
   layers.append(button('استعادة ألوان الأصل',()=>{delete l.tones;touch();draw();}));
   const note=el('textarea');note.maxLength=600;note.value=s.toneNote||'';note.oninput=()=>{s.toneNote=note.value;saved();};layers.append(field('ملاحظات التعديلات',note));
  }
  function move(d){const i=s.layers.indexOf(l),j=i+d;if(j<0||j>=s.layers.length)return;s.layers.splice(i,1);s.layers.splice(j,0,l);touch();draw();}
  layers.append(button('رفع طبقة',()=>move(1)),button('خفض طبقة',()=>move(-1)));
 }
 const file=el('input');file.type='file';file.accept='image/png,image/jpeg,image/webp';
 file.onchange=async()=>{const f=file.files[0];if(!f)return;try{
  if(!file.accept.split(',').includes(f.type)||f.size>6000000)throw Error('اختر صورة بحجم يصل إلى ٦ ميغابايت.');
  const bmp=await createImageBitmap(f);if(closing){bmp.close();return;}const ow=bmp.width,oh=bmp.height,tmp=el('canvas');if(ow*oh>12000000){bmp.close();throw Error('اختر صورة أصغر من ١٢ مليون بكسل.');}tmp.width=ow;tmp.height=oh;tmp.getContext('2d').drawImage(bmp,0,0,tmp.width,tmp.height);bmp.close();
  const src=tmp.toDataURL('image/webp',.82);if(s.layers.length>=16||JSON.stringify(s.layers).length+src.length>480000)throw Error('اختر صورة أصغر لتناسب مساحة العمل.');
  addImage(src,ow,oh,f.name);
 }catch(e){status.textContent=e.message;}finally{file.value='';}};
 function addImage(src,ow,oh,name){
  if(!s.layers.length){if(ow*oh>12000000)throw Error('اختر صورة أصغر من ١٢ مليون بكسل.');s.width=ow;s.height=oh;}
  const fit=Math.min(1,s.width/ow,s.height/oh),l={kind:'image',id:crypto.randomUUID(),name,src,x:0,y:0,w:Math.round(ow*fit)||1,h:Math.round(oh*fit)||1,opacity:1,originalWidth:ow,originalHeight:oh};
  s.layers.push(l);active=l.id;selection=null;touch();draw();
 }
 function point(e){const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*s.width/r.width,y:(e.clientY-r.top)*s.height/r.height};}
 const color=el('input'),radius=el('input'),tolerance=el('input');color.type='color';color.value='#306faa';
 radius.type=tolerance.type='range';radius.min=1;radius.max=100;radius.value=12;tolerance.min=0;tolerance.max=100;tolerance.value=28;
 let stampSource=null;
 function pixelAt(e,l){
  if(l.kind!=='image')return;
  const p=point(e),[cx,cy,w,h]=l.crop||[0,0,l.originalWidth,l.originalHeight];
  if(p.x<l.x||p.x>=l.x+l.w||p.y<l.y||p.y>=l.y+l.h)return;
  const dx=cx+(p.x-l.x)*w/l.w-l.originalWidth/2,dy=cy+(p.y-l.y)*h/l.h-l.originalHeight/2,rad=(l.rotation||0)*Math.PI/180;
  const px=l.originalWidth/2+dx*Math.cos(rad)+dy*Math.sin(rad),py=l.originalHeight/2-dx*Math.sin(rad)+dy*Math.cos(rad);
  const a=1+(l.top||0)/100,b=1+(l.bottom||0)/100,t=py/Math.max(1,l.originalHeight-1),scale=a+(b-a)*t;
  const x=Math.round((px-(l.originalWidth-1)/2)/scale+(l.originalWidth-1)/2),y=Math.round(py*b/scale);
  if(x<0||x>=l.originalWidth||y<0||y>=l.originalHeight)return;
  return [x,y];
 }
 function applyAt(e,l){
  const pixel=pixelAt(e,l);if(!pixel)return;
  const [x,y]=pixel;
  if(tool==='sample'){
   const p=point(e),rgb=canvas.getContext('2d').getImageData(Math.floor(p.x),Math.floor(p.y),1,1).data;
   color.value='#'+Array.from(rgb.slice(0,3),v=>v.toString(16).padStart(2,'0')).join('');
   s.sampledColor=color.value;status.textContent='اللون المختار '+color.value;saved();return;
  }
  if(l.lockPixels){status.textContent='بكسلات الطبقة مقفلة. أزل القفل لاستخدام هذه الأداة.';return;}
  if(['clone','heal'].includes(tool)&&stampSource?.id!==l.id){stampSource={id:l.id,sx:x,sy:y};status.textContent='اختر الآن موضع تطبيق الفرشاة.';return;}
  if((l.edits?.length||0)>=64){status.textContent='بلغت حد اللمسات لهذه الطبقة.';return;}
  if(tool==='brush'||tool==='erase'){
   const edit={type:tool,points:[pixel],radius:Number(radius.value),color:color.value};
   (l.edits||=[]).push(edit);drag={stroke:edit,layer:l};canvas.setPointerCapture(e.pointerId);paint();return;
  }
  const edit=tool==='recolor'?{type:tool,x,y,color:color.value,tolerance:Number(tolerance.value)}:{type:tool,x,y,sx:stampSource?.sx,sy:stampSource?.sy,radius:Number(radius.value)};
  (l.edits||=[]).push(edit);touch();
 }
 bar.append(field('لون الرسم والاستبدال',color),field('تسامح التحديد اللوني',tolerance),field('نصف قطر الفرشاة',radius),button('اختيار مصدر جديد للفرشاة',()=>{stampSource=null;status.textContent='اضغط على موضع المصدر في الطبقة.';}));
 canvas.onpointerdown=e=>{const l=item();if(!l)return;if(['recolor','clone','heal','grow','shrink','sample','brush','erase'].includes(tool)){applyAt(e,l);return;}canvas.setPointerCapture(e.pointerId);drag={...point(e),ox:l.x,oy:l.y};if(tool==='free')selection={points:[[drag.x,drag.y]]};};
 canvas.onpointermove=e=>{if(!drag)return;
  if(drag.stroke){const p=pixelAt(e,drag.layer),points=drag.stroke.points,last=points.at(-1);if(p&&points.length<1024&&(last[0]!==p[0]||last[1]!==p[1])){points.push(p);paint();}return;}
  const p=point(e),l=item();if(tool==='move'){l.x=Math.round(drag.ox+p.x-drag.x);l.y=Math.round(drag.oy+p.y-drag.y);}else if(tool==='free'){if(selection.points.length<1600)selection.points.push([p.x,p.y]);}else selection={x:Math.min(drag.x,p.x),y:Math.min(drag.y,p.y),w:Math.abs(drag.x-p.x),h:Math.abs(drag.y-p.y)};paint();};
 canvas.onpointerup=canvas.onpointercancel=()=>{if(drag&&(tool==='move'||drag.stroke))touch();drag=null;};
 async function copySelection(){
  const l=item(),r=selection,revision=s.revision;
  if(!r||l?.kind!=='image'||s.layers.length>=16){status.textContent='حدّد جزءًا من طبقة صورة أولًا وتأكد من وجود مساحة لطبقة أخرى.';return;}
  const points=r.points||[[r.x,r.y],[r.x+r.w,r.y],[r.x+r.w,r.y+r.h],[r.x,r.y+r.h]];
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
  const x=Math.max(0,Math.floor(Math.min(...xs))),y=Math.max(0,Math.floor(Math.min(...ys)));
  const w=Math.min(s.width,Math.ceil(Math.max(...xs)))-x,h=Math.min(s.height,Math.ceil(Math.max(...ys)))-y;
  if(points.length<3||w<1||h<1)return;
  try{
   const source=el('canvas');await render(source,false,[l]);if(closing||revision!==s.revision||item()!==l)return;
   const piece=el('canvas');piece.width=w;piece.height=h;const ctx=piece.getContext('2d');ctx.translate(-x,-y);
   ctx.beginPath();points.forEach(([px,py],i)=>i?ctx.lineTo(px,py):ctx.moveTo(px,py));ctx.closePath();ctx.clip();ctx.drawImage(source,0,0);
   const src=piece.toDataURL('image/png');
   const next={id:crypto.randomUUID(),kind:'image',name:l.name+' · تحديد',src,x,y,w,h,originalWidth:w,originalHeight:h,opacity:1,selectionType:r.points?'free':'rectangle',selectionSource:l.id,selectionBounds:[x,y,w,h].join(','),sourceX:x,sourceY:y};
   if(JSON.stringify([...s.layers,next]).length>480000){status.textContent='صغّر مساحة التحديد لتناسب ملف العمل.';return;}
   s.layers.splice(s.layers.indexOf(l)+1,0,next);active=next.id;selection=null;touch();draw();status.textContent='نُسخ التحديد إلى طبقة مستقلة. اختر أداة النقل لتحريكها.';
  }catch{status.textContent='تعذر نسخ التحديد.';}
 }
 async function crop(){const l=item(),r=selection;if(!l||l.kind!=='image'||!r||r.points)return;const im=await picture(l.src),c=l.crop||[0,0,im.width,im.height],x=Math.max(l.x,r.x),y=Math.max(l.y,r.y),w=Math.min(l.x+l.w,r.x+r.w)-x,h=Math.min(l.y+l.h,r.y+r.h)-y;if(w<1||h<1)return;l.crop=[c[0]+(x-l.x)*c[2]/l.w,c[1]+(y-l.y)*c[3]/l.h,w*c[2]/l.w,h*c[3]/l.h];Object.assign(l,{x,y,w,h});selection=null;touch();draw();}
 const resolution=el('input');resolution.type='number';resolution.min=1;resolution.max=2400;resolution.value=s.dpi||300;
 resolution.onchange=()=>{s.dpi=Math.min(2400,Math.max(1,Math.round(Number(resolution.value)||300)));resolution.value=s.dpi;delete s.exports.tiff;saved();};
 const printLog=el('output');
 function showPrintLog(){printLog.textContent=(s.printHistory||[]).map(r=>r.width+'×'+r.height+' · '+r.dpi+' dpi · عرض الطباعة '+(r.width/r.dpi*2.54).toFixed(2)+' سم').join(' | ');}
 showPrintLog();bar.append(field('دقة تصدير TIFF (نقطة/بوصة)',resolution),printLog);
 const quality=el('input');quality.type='range';quality.min=1;quality.max=100;quality.value=85;
 async function download(format){try{if(!s.layers.length)return;const target=el('canvas'),revision=s.revision;await render(target,false);if(closing||revision!==s.revision)return;
 const blob=format==='tiff'?new Blob([encodeTiff(target.getContext('2d').getImageData(0,0,target.width,target.height),s.dpi||300)],{type:'image/tiff'}):await new Promise(resolve=>target.toBlob(resolve,'image/'+format,Number(quality.value)/100));if(!blob||closing||s.revision!==revision)return;
 const url=URL.createObjectURL(blob),a=el('a');a.href=url;a.download='معامل.'+format;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);s.exports[format]={revision,bytes:blob.size};
 if(format==='tiff'){s.printHistory=[...(s.printHistory||[]).slice(-11),{imageRevision:revision,dpi:s.dpi||300,width:target.width,height:target.height,bytes:blob.size}];showPrintLog();}
 saved();status.textContent='حجم الملف '+blob.size+' بايت.';}catch{status.textContent='تعذّر تصدير الصورة.';}}
 const delay=el('input');delay.type='number';delay.min=20;delay.max=5000;delay.step=10;delay.value=s.delay||200;
 delay.onchange=()=>{s.delay=Math.min(5000,Math.max(20,Math.round(Number(delay.value)||200)));delay.value=s.delay;touch();};
 const preview=el('img');preview.alt='معاينة الحركة';preview.hidden=true;preview.style.maxWidth='100%';root.append(preview);let previewURL='';
 async function animation(downloadFile){try{
  const rev=s.revision,ms=s.delay||200,list=structuredClone(s.layers);
  if(list.length<2)throw Error('أضف طبقتين على الأقل');if(s.width*s.height*list.length>12000000)throw Error('صغّر الإطارات قبل التصدير');
  const {gifEncoder}=await import('./gif.mjs'),encoder=gifEncoder(s.width,s.height,ms),target=el('canvas');
  for(const layer of list){await render(target,false,[layer]);if(closing||rev!==s.revision)return;encoder.frame(target.getContext('2d').getImageData(0,0,target.width,target.height).data);}
  const blob=encoder.finish();
  if(!downloadFile&&list.length===4){
   const order=list.map(layer=>layer.id);
   if(!s.firstFrameOrder||!order.every(id=>s.firstFrameOrder.includes(id)))s.firstFrameOrder=order;
   s.previewFrameOrder=order;saved();
  }
  if(previewURL)URL.revokeObjectURL(previewURL);previewURL=URL.createObjectURL(blob);preview.src=previewURL;preview.hidden=false;
  if(downloadFile){const a=el('a');a.href=previewURL;a.download='logo.gif';a.click();s.exports.gif={revision:rev,bytes:blob.size,frames:list.length,delay:ms};saved();}
 }catch(e){status.textContent=e.message;}}
 const frameNote=el('textarea');frameNote.maxLength=450;frameNote.value=s.frameNote||'';
 frameNote.oninput=()=>{s.frameNote=frameNote.value;saved();};
 const frameDetails=el('details');frameDetails.append(el('summary','ملاحظات معاينة الحركة'),field('ما الذي تغير في ترتيب الإطارات؟',frameNote));root.append(frameDetails);
 bar.append(field('زمن الإطار (مللي ثانية)',delay),button('معاينة الحركة',()=>animation(false)),button('تصدير GIF متحرك',()=>animation(true)),button('عكس ترتيب الطبقات',()=>{s.layers.reverse();touch();draw();}),button('تكرار الطبقة',()=>{const l=item();if(!l||s.layers.length>=16)return;if(JSON.stringify(s.layers).length+JSON.stringify(l).length>480000){status.textContent='تجاوزت مساحة الطبقات';return;}const copy={...structuredClone(l),id:crypto.randomUUID(),name:l.name+' ٢'};s.layers.splice(s.layers.indexOf(l)+1,0,copy);active=copy.id;touch();draw();}));
 const sample=select('عينة تدريبية',[['sign','لافتة'],['field','حقل زهور']],()=>{});
 bar.append(field('عينة تدريبية بديلة',sample),button('إضافة العينة كطبقة',()=>{
  const img=trainingPhoto(sample.value),src=img.toDataURL('image/png');
  if(s.layers.length>=16||JSON.stringify(s.layers).length+src.length>480000){status.textContent='لا توجد مساحة كافية للطبقة.';return;}
  addImage(src,img.width,img.height,sample.value==='field'?'حقل تدريبي':'لافتة تدريبية');
 }));
 bar.append(field('فتح صورة كطبقة',file),select('أداة',[['move','نقل الطبقة'],['sample','قطارة اللون'],['brush','فرشاة الرسم'],['erase','الممحاة'],['select','تحديد مستطيل'],['free','تحديد حر بالسحب'],['recolor','تحديد لون متصل واستبداله'],['clone','ختم النسخ'],['heal','فرشاة المعالجة'],['grow','تكبير موضعي'],['shrink','تصغير موضعي']],v=>{tool=v;selection=null;stampSource=null;status.textContent=['clone','heal'].includes(v)?'اضغط أولًا على مصدر الفرشاة ثم على الوجهة.':'';paint();}),button('نسخ التحديد إلى طبقة',copySelection),button('قص الطبقة إلى التحديد المستطيل',crop),button('إضافة نص',()=>{if(s.layers.length>=16)return;const l={id:crypto.randomUUID(),kind:'text',name:'عنوان',x:20,y:20,w:130,h:32,opacity:1,color:'#172e42',size:32};s.layers.push(l);active=l.id;touch();draw();}),field('جودة JPEG',quality));
 for(const f of ['jpeg','png','tiff'])bar.append(button('تصدير '+f.toUpperCase(),()=>download(f)));draw();paint();return ()=>{closing=true;if(previewURL)URL.revokeObjectURL(previewURL);cache.clear();};
}
