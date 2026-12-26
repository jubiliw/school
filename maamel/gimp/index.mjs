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
 function adjustedImage(img,tones={}){
  if(!Object.values(tones).some(Boolean))return img;
  const key=JSON.stringify(tones),prior=adjusted.get(img);
  if(prior?.key===key)return prior.canvas;
  const layer=el('canvas');layer.width=img.width;layer.height=img.height;
  const ctx=layer.getContext('2d');ctx.drawImage(img,0,0);
  const pixels=ctx.getImageData(0,0,layer.width,layer.height);adjustPixels(pixels.data,tones);ctx.putImageData(pixels,0,0);
  adjusted.set(img,{key,canvas:layer});return layer;
 }
 async function render(target,overlay,source=s.layers){
  const gen=++epoch,list=structuredClone(source),images=await Promise.all(list.map(l=>l.kind==='image'?picture(l.src):null));if(closing||overlay&&gen!==epoch)return;
  target.width=s.width;target.height=s.height;const ctx=target.getContext('2d');
  list.forEach((l,i)=>{ctx.save();ctx.globalAlpha=l.opacity;if(l.kind==='text'){ctx.font='bold '+l.size+'px sans-serif';ctx.fillStyle=l.color;ctx.textBaseline='top';ctx.textAlign='left';ctx.fillText(l.name,l.x,l.y);}else{const im=images[i],c=l.crop||[0,0,im.width,im.height];ctx.drawImage(adjustedImage(im,l.tones),...c,l.x,l.y,l.w,l.h);}ctx.restore();});
  if(overlay&&selection){ctx.strokeStyle='#087abb';ctx.setLineDash([6,4]);ctx.strokeRect(selection.x,selection.y,selection.w,selection.h);}
 }
 function paint(){render(canvas,true).catch(()=>status.textContent='تعذّر عرض إحدى الصور.');}
 function selectLayer(id){active=id;selection=null;draw();paint();}
 function draw(){layers.replaceChildren(el('strong','الطبقات'));for(const l of [...s.layers].reverse()){const b=button(l.name,()=>selectLayer(l.id));b.setAttribute('aria-pressed',String(active===l.id));layers.append(b);}
  const l=item();if(!l)return;
  const name=el('input');name.maxLength=100;name.value=l.name;name.onchange=()=>{if(name.value.trim()){l.name=name.value.trim();touch();draw();}};layers.append(field(l.kind==='text'?'النص':'اسم الطبقة',name));
  function range(title,min,max,value,set){const n=el('input');n.type='range';n.min=min;n.max=max;n.value=value;n.oninput=()=>{set(Number(n.value));touch();};layers.append(field(title,n));}
  range('العتامة',0,100,l.opacity*100,v=>l.opacity=v/100);
  if(l.kind==='text'){range('حجم النص',8,180,l.size,v=>{l.size=v;l.h=v;l.w=v*l.name.length;});const color=el('input');color.type='color';color.value=l.color;color.oninput=()=>{l.color=color.value;touch();};layers.append(field('لون النص',color));}
  else range('عرض الطبقة',1,Math.max(2*s.width,l.w),l.w,v=>{l.h=Math.max(1,Math.round(l.h*v/l.w));l.w=v;});
  if(l.kind==='image'){
   const controls=[['exposure','الإيضاح (أعشار الوقفة)',-20,20],['black','مستوى الأسود',0,80],['brightness','السطوع',-80,80],['contrast','التباين',-80,80],['saturation','التشبع',-100,100],['shadows','منحنى الدرجات · نقطة الظلال',-63,63],['midtones','منحنى الدرجات · نقطة الوسط',-63,63],['highlights','منحنى الدرجات · نقطة الإضاءات',-63,63]];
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
  if(!s.layers.length){if(ow*oh>12000000)throw Error('اختر صورة أصغر من ١٢ مليون بكسل.');s.width=ow;s.height=oh;}
  const fit=Math.min(1,s.width/ow,s.height/oh),l={kind:'image',id:crypto.randomUUID(),name:f.name,src,x:0,y:0,w:Math.round(ow*fit)||1,h:Math.round(oh*fit)||1,opacity:1,originalWidth:ow,originalHeight:oh};
  s.layers.push(l);active=l.id;selection=null;touch();draw();
 }catch(e){status.textContent=e.message;}finally{file.value='';}};
 function point(e){const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*s.width/r.width,y:(e.clientY-r.top)*s.height/r.height};}
 canvas.onpointerdown=e=>{const l=item();if(!l)return;canvas.setPointerCapture(e.pointerId);drag={...point(e),ox:l.x,oy:l.y};};
 canvas.onpointermove=e=>{if(!drag)return;const p=point(e),l=item();if(tool==='move'){l.x=Math.round(drag.ox+p.x-drag.x);l.y=Math.round(drag.oy+p.y-drag.y);}else selection={x:Math.min(drag.x,p.x),y:Math.min(drag.y,p.y),w:Math.abs(drag.x-p.x),h:Math.abs(drag.y-p.y)};paint();};
 canvas.onpointerup=canvas.onpointercancel=()=>{if(drag&&tool==='move')touch();drag=null;};
 async function crop(){const l=item(),r=selection;if(!l||l.kind!=='image'||!r)return;const im=await picture(l.src),c=l.crop||[0,0,im.width,im.height],x=Math.max(l.x,r.x),y=Math.max(l.y,r.y),w=Math.min(l.x+l.w,r.x+r.w)-x,h=Math.min(l.y+l.h,r.y+r.h)-y;if(w<1||h<1)return;l.crop=[c[0]+(x-l.x)*c[2]/l.w,c[1]+(y-l.y)*c[3]/l.h,w*c[2]/l.w,h*c[3]/l.h];Object.assign(l,{x,y,w,h});selection=null;touch();draw();}
 const quality=el('input');quality.type='range';quality.min=1;quality.max=100;quality.value=85;
 async function download(format){try{if(!s.layers.length)return;const target=el('canvas'),revision=s.revision;await render(target,false);if(closing||revision!==s.revision)return;
 const blob=format==='tiff'?new Blob([encodeTiff(target.getContext('2d').getImageData(0,0,target.width,target.height))],{type:'image/tiff'}):await new Promise(resolve=>target.toBlob(resolve,'image/'+format,Number(quality.value)/100));if(!blob||closing||s.revision!==revision)return;
 const url=URL.createObjectURL(blob),a=el('a');a.href=url;a.download='معامل.'+format;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);s.exports[format]={revision,bytes:blob.size};saved();status.textContent='حجم الملف '+blob.size+' بايت.';}catch{status.textContent='تعذّر تصدير الصورة.';}}
 const delay=el('input');delay.type='number';delay.min=20;delay.max=5000;delay.step=10;delay.value=s.delay||200;
 delay.onchange=()=>{s.delay=Math.min(5000,Math.max(20,Math.round(Number(delay.value)||200)));delay.value=s.delay;touch();};
 const preview=el('img');preview.alt='معاينة الحركة';preview.hidden=true;preview.style.maxWidth='100%';root.append(preview);let previewURL='';
 async function animation(downloadFile){try{
  const rev=s.revision,ms=s.delay||200,list=structuredClone(s.layers);
  if(list.length<2)throw Error('أضف طبقتين على الأقل');if(s.width*s.height*list.length>12000000)throw Error('صغّر الإطارات قبل التصدير');
  const {gifEncoder}=await import('./gif.mjs'),encoder=gifEncoder(s.width,s.height,ms),target=el('canvas');
  for(const layer of list){await render(target,false,[layer]);if(closing||rev!==s.revision)return;encoder.frame(target.getContext('2d').getImageData(0,0,target.width,target.height).data);}
  const blob=encoder.finish();if(previewURL)URL.revokeObjectURL(previewURL);previewURL=URL.createObjectURL(blob);preview.src=previewURL;preview.hidden=false;
  if(downloadFile){const a=el('a');a.href=previewURL;a.download='logo.gif';a.click();s.exports.gif={revision:rev,bytes:blob.size,frames:list.length,delay:ms};saved();}
 }catch(e){status.textContent=e.message;}}
 bar.append(field('زمن الإطار (مللي ثانية)',delay),button('معاينة الحركة',()=>animation(false)),button('تصدير GIF متحرك',()=>animation(true)),button('عكس ترتيب الطبقات',()=>{s.layers.reverse();touch();draw();}),button('تكرار الطبقة',()=>{const l=item();if(!l||s.layers.length>=16)return;if(JSON.stringify(s.layers).length+JSON.stringify(l).length>480000){status.textContent='تجاوزت مساحة الطبقات';return;}const copy={...structuredClone(l),id:crypto.randomUUID(),name:l.name+' ٢'};s.layers.splice(s.layers.indexOf(l)+1,0,copy);active=copy.id;touch();draw();}));
 bar.append(field('فتح صورة كطبقة',file),select('أداة',[['move','نقل الطبقة'],['select','تحديد مستطيل']],v=>{tool=v;selection=null;paint();}),button('قص الطبقة إلى التحديد',crop),button('إضافة نص',()=>{if(s.layers.length>=16)return;const l={id:crypto.randomUUID(),kind:'text',name:'عنوان',x:20,y:20,w:130,h:32,opacity:1,color:'#172e42',size:32};s.layers.push(l);active=l.id;touch();draw();}),field('جودة JPEG',quality));
 for(const f of ['jpeg','png','tiff'])bar.append(button('تصدير '+f.toUpperCase(),()=>download(f)));draw();paint();return ()=>{closing=true;if(previewURL)URL.revokeObjectURL(previewURL);cache.clear();};
}
