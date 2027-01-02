const cache=new Map();
export const defaults={temperature:0,shadows:0,midtones:0,highlights:0,sepia:0};
export function colorFrame(ctx,settings={}){
 const {temperature,shadows,midtones,highlights,sepia}=Object.fromEntries(Object.entries(defaults).map(([key,v])=>[key,Math.max(key==='sepia'?0:-100,Math.min(100,Number(settings[key])||v))/100]));
 if(!temperature&&!shadows&&!midtones&&!highlights&&!sepia)return;
 const key=[temperature,shadows,midtones,highlights].join(',');
 let curves=cache.get(key);
 if(!curves){
  curves=[1,0,-1].map(channel=>Uint8ClampedArray.from({length:256},(_,i)=>{
   const tone=i/255,adjustment=shadows*(1-tone)**2+midtones*4*tone*(1-tone)+highlights*tone**2;
   return i+channel*temperature*38+adjustment*64;
  }));
  if(cache.size>=32)cache.clear();cache.set(key,curves);
 }
 const frame=ctx.getImageData(0,0,ctx.canvas.width,ctx.canvas.height),pixels=frame.data;
 for(let i=0;i<pixels.length;i+=4){
  const r=curves[0][pixels[i]],g=curves[1][pixels[i+1]],b=curves[2][pixels[i+2]];
  pixels[i]=r+(r*.393+g*.769+b*.189-r)*sepia;
  pixels[i+1]=g+(r*.349+g*.686+b*.168-g)*sepia;
  pixels[i+2]=b+(r*.272+g*.534+b*.131-b)*sepia;
 }
 ctx.putImageData(frame,0,0);
}
