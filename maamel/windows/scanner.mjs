export const isScan=value=>typeof value==='string'&&value.length<=95000&&/^data:image\/(?:jpeg|png);base64,[a-zA-Z0-9+/]+=*$/.test(value)
export function scanner(host,commit){
 const make=(tag,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;return e}
 const button=(title,act)=>{const b=make('button',title);b.type='button';b.onclick=act;return b}
 const panel=make('fieldset'),source=make('input'),format=make('select'),name=make('input'),canvas=make('canvas'),status=make('output')
 source.type='file';source.accept='image/jpeg,image/png,image/webp';source.setAttribute('aria-label','صورة توضع في الماسح الافتراضي')
 format.add(new Option('JPEG','jpeg'));format.add(new Option('PNG','png'));format.ariaLabel='نوع الملف'
 name.value='صورة ممسوحة';name.maxLength=75;name.ariaLabel='اسم الصورة'
 canvas.style.cssText='display:block;max-width:100%;height:auto';canvas.hidden=true
 let scanned='',generation=0
 const preview=button('معاينة',async()=>{
  const file=source.files[0];if(!file||file.size>20e6){status.textContent='اختر صورة أصغر من ٢٠ ميغابايت.';return}
  const ticket=++generation,url=URL.createObjectURL(file)
  try{const img=new Image();img.src=url;await img.decode();if(!host.isConnected||ticket!==generation)return
   const ratio=Math.min(1,640/Math.max(img.naturalWidth,img.naturalHeight));canvas.width=Math.max(1,Math.round(img.naturalWidth*ratio));canvas.height=Math.max(1,Math.round(img.naturalHeight*ratio))
   const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height)
   canvas.hidden=false;scan.disabled=false;status.textContent='المعاينة جاهزة.'
  }catch{status.textContent='تعذرت قراءة الصورة.'}finally{URL.revokeObjectURL(url)}
 })
 const scan=button('مسح ضوئي',()=>{
  const output=document.createElement('canvas');let w=canvas.width,h=canvas.height
  do{output.width=w;output.height=h;output.getContext('2d').drawImage(canvas,0,0,w,h);scanned=output.toDataURL('image/'+format.value,0.75);w=Math.max(1,Math.floor(w*.8));h=Math.max(1,Math.floor(h*.8))}while(scanned.length>95000&&(w>1||h>1))
  save.disabled=!isScan(scanned);status.textContent=save.disabled?'تعذر المسح.':'اكتمل المسح. اكتب اسم الملف واحفظه.'
 })
 const save=button('حفظ باسم في المستندات',()=>{if(commit({type:'scan',name:name.value.trim()+'.'+(format.value==='jpeg'?'jpg':'png'),asset:scanned}))status.textContent='حُفظت الصورة في المستندات.'})
 function reset(){generation++;scan.disabled=save.disabled=true;scanned='';canvas.hidden=true;status.textContent='اختر صورة من جهازك ثم عاينها.'}
 source.onchange=reset;format.onchange=()=>{save.disabled=true;scanned=''};reset()
 panel.append(make('legend','مسح ضوئي جديد'),source,preview,format,canvas,scan,name,save,status);host.append(panel)
}
