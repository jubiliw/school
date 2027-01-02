export function editBackground(image,ui,apply){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true})
 if(!image.naturalWidth||!image.naturalHeight){ui.notify('انتظر تحميل الصورة.');return}
 const scale=Math.min(1,600/Math.max(image.naturalWidth,image.naturalHeight))
 canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));canvas.height=Math.max(1,Math.round(image.naturalHeight*scale))
 canvas.style.cssText='max-width:100%;height:auto;touch-action:none;background:repeating-conic-gradient(#eee 0 25%,white 0 50%) 0 0/16px 16px'
 canvas.tabIndex=0;canvas.setAttribute('aria-label','استخدم الأسهم لتحريك الفرشاة ومفتاح المسافة للتطبيق')
 ctx.drawImage(image,0,0,canvas.width,canvas.height)
 const source=ctx.getImageData(0,0,canvas.width,canvas.height),edited=ctx.getImageData(0,0,canvas.width,canvas.height)
 const mode=document.createElement('select')
 for(const [value,text] of [['erase','إزالة'],['keep','استعادة من الأصل']])mode.add(new Option(text,value))
 mode.setAttribute('aria-label','عمل الفرشاة')
 const size=document.createElement('input');size.type='range';size.min=2;size.max=60;size.value=12;size.setAttribute('aria-label','نصف قطر الفرشاة')
 let x=Math.floor(canvas.width/2),y=Math.floor(canvas.height/2)
 function paint(){
  const radius=Number(size.value)
  for(let j=Math.max(0,y-radius);j<=Math.min(canvas.height-1,y+radius);j++)
   for(let i=Math.max(0,x-radius);i<=Math.min(canvas.width-1,x+radius);i++){
    if((i-x)**2+(j-y)**2>radius**2)continue
    const alpha=(j*canvas.width+i)*4+3
    edited.data[alpha]=mode.value==='erase'?0:source.data[alpha]
   }
  ctx.putImageData(edited,0,0)
 }
 function at(event){const r=canvas.getBoundingClientRect();x=Math.round((event.clientX-r.left)*canvas.width/r.width);y=Math.round((event.clientY-r.top)*canvas.height/r.height);paint()}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);at(e)}
 canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))at(e)}
 canvas.onkeydown=e=>{
  const shift={ArrowLeft:[-3,0],ArrowRight:[3,0],ArrowUp:[0,-3],ArrowDown:[0,3]}[e.key]
  if(shift){e.preventDefault();x=Math.min(canvas.width-1,Math.max(0,x+shift[0]));y=Math.min(canvas.height-1,Math.max(0,y+shift[1]));ctx.putImageData(edited,0,0);ctx.strokeStyle='#ba1862';ctx.strokeRect(x-3,y-3,6,6)}
  else if(e.key===' '){e.preventDefault();paint()}
 }
 ui.dialog('إزالة خلفية الصورة',[mode,size,canvas],[['اعتماد التغييرات',()=>{
  ctx.putImageData(edited,0,0)
  if(!edited.data.some((v,i)=>i%4===3&&v!==source.data[i]))return
  const src=canvas.toDataURL('image/png');return apply(src)
 }]])
}
