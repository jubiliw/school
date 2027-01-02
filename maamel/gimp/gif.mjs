// GIF89a with a global 6×6×6 palette. Index 0 represents transparency.
export function gifEncoder(width,height,delay=200){
 if(!Number.isInteger(width)||!Number.isInteger(height)||width<1||height<1||width*height>4000000)throw Error('تجاوز الإطار حجم التصدير');
 const pieces=[],ascii=s=>Uint8Array.from(s,c=>c.charCodeAt(0)),word=n=>[n&255,(n>>8)&255];
 pieces.push(ascii('GIF89a'),Uint8Array.of(...word(width),...word(height),247,0,0));
 const table=new Uint8Array(768);for(let r=0;r<6;r++)for(let g=0;g<6;g++)for(let b=0;b<6;b++)table.set([r*51,g*51,b*51],3*(1+r*36+g*6+b));pieces.push(table,Uint8Array.of(33,255,11),ascii('NETSCAPE2.0'),Uint8Array.of(3,1,0,0,0));
 return {
  frame(rgba){
   if(rgba.length!==width*height*4)throw Error('أبعاد الإطار غير متطابقة');
   pieces.push(Uint8Array.of(33,249,4,9,...word(Math.max(1,Math.round(delay/10))),0,0,44,0,0,0,0,...word(width),...word(height),0,8));
   const packed=new Uint8Array(Math.ceil((width*height+Math.ceil(width*height/240)+1)*9/8));let bit=0;
   function code(n){const i=bit>>3,shift=bit%8;packed[i]|=n<<shift;packed[i+1]|=n>>(8-shift);bit+=9;}
   for(let i=0;i<width*height;i++){if(i%240===0)code(256);const p=4*i;code(rgba[p+3]<128?0:1+Math.round(rgba[p]/51)*36+Math.round(rgba[p+1]/51)*6+Math.round(rgba[p+2]/51));}
   code(257);for(let i=0;i<packed.length;i+=255){const block=packed.subarray(i,i+255);pieces.push(Uint8Array.of(block.length),block);}pieces.push(Uint8Array.of(0));
  },finish(){return new Blob([...pieces,Uint8Array.of(59)],{type:'image/gif'});}
 };
}
