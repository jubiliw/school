// All sample images are drawn locally, so they can be reused offline.
export function transportPicture(vehicle, variant) {
 const canvas=document.createElement('canvas');
 canvas.width=128; canvas.height=96;
 const ctx=canvas.getContext('2d');
 ctx.fillStyle=vehicle==='car'?'#eff5e3':'#d7f0fb';
 ctx.fillRect(0,0,128,96);
 ctx.translate(variant*3,variant*2);
 ctx.fillStyle=['#185c75','#8f4139','#46623a','#6c5782'][variant];
 function polygon(points){
  ctx.beginPath();
  points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
  ctx.closePath();ctx.fill();
 }
 if(vehicle==='car'){
  polygon([[12,51],[30,47],[42,31],[70,31],[83,46],[103,50],[106,65],[12,65]]);
  ctx.fillStyle='#c3e6ed';polygon([[36,46],[45,35],[65,35],[75,46]]);
  ctx.fillStyle='#28333a';
  for(const x of [32,85]){ctx.beginPath();ctx.arc(x,65,8,0,2*Math.PI);ctx.fill();}
 }else{
  polygon([[8,52],[47,46],[33,16],[43,16],[65,43],[95,40],[108,30],[113,31],[106,46],[112,58],[107,59],[97,52],[64,55],[44,80],[35,81],[48,55]]);
 }
 return canvas.toDataURL('image/png');
}

export function renderGallery(root){
 const gallery=document.createElement('details'),title=document.createElement('summary');
 title.textContent='صور تدريب قابلة للنسخ والتنزيل';gallery.append(title);
 for(const [vehicle,label] of [['car','سيارة'],['plane','طائرة']]){
  for(let variant=0;variant<4;variant++){
   const url=transportPicture(vehicle,variant),name=label+' '+(variant+1);
   const row=document.createElement('div'),img=document.createElement('img'),copy=document.createElement('button'),save=document.createElement('a');
   img.src=url;img.alt=name;img.width=80;
   copy.type='button';copy.textContent='نسخ رابط '+name;
   copy.onclick=async()=>{try{await navigator.clipboard.writeText(url);copy.textContent='نُسخ رابط '+name;}
    catch{const input=document.createElement('input');input.readOnly=true;input.value=url;input.setAttribute('aria-label','رابط '+name);row.append(input);input.select();}};
   save.href=url;save.download=vehicle+'-'+(variant+1)+'.png';save.textContent='تنزيل '+name;
   row.append(img,copy,save);gallery.append(row);
  }
 }
 root.append(gallery);
}

export async function imageFromAddress(address){
 const url=new URL(address,location.href);
 const embedded=/^data:image\/(?:png|jpeg);base64,/i.test(address);
 if(embedded?address.length>12*1024*1024:url.origin!==location.origin||!['https:','http:'].includes(url.protocol)){
  throw Error('استخدم رابط صورة من مكتبة المعمل أو أضف ملف الصورة من جهازك.');
 }
 if(embedded){
  const comma=address.indexOf(','),bytes=Uint8Array.from(atob(address.slice(comma+1)),c=>c.charCodeAt(0));
  return new Blob([bytes],{type:address.slice(5,address.indexOf(';')).toLowerCase()});
 }
 const response=await fetch(url,{redirect:'error'});
 if(!response.ok)throw Error('تعذر فتح الصورة.');
 return response.blob();
}
