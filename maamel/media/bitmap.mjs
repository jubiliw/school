export function bitmap24(width,height,pixels){
 const stride=Math.ceil(width*3/4)*4;
 if(!Number.isInteger(width)||!Number.isInteger(height)||width<1||height<1||width*height>16000000||pixels.length!==width*height*4)throw Error('أبعاد الصورة غير مدعومة.');
 const bytes=new Uint8Array(54+stride*height),v=new DataView(bytes.buffer);
 bytes.set([66,77]);v.setUint32(2,bytes.length,true);v.setUint32(10,54,true);v.setUint32(14,40,true);v.setInt32(18,width,true);v.setInt32(22,height,true);v.setUint16(26,1,true);v.setUint16(28,24,true);v.setUint32(34,stride*height,true);
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){const src=(y*width+x)*4,dst=54+(height-1-y)*stride+x*3;bytes[dst]=pixels[src+2];bytes[dst+1]=pixels[src+1];bytes[dst+2]=pixels[src];}
 return bytes;
}
export function comparisonScore(s){
 const q=s?.comparison||{},pixels=q.width*q.height,bmp=54+Math.ceil(q.width*3/4)*4*q.height;
 const valid=Number.isInteger(q.width)&&Number.isInteger(q.height)&&pixels>0&&q.bmp===bmp&&q.jpg>0;
 const matches=(key,n,t)=>q[key]!==''&&q[key]!=null&&Math.abs(Number(q[key])-n)<=t;
 const checks=[valid,valid&&matches('megapixels',pixels/1e6,.005),valid&&matches('percent',100*(1-q.jpg/q.bmp),.05)];
 return {score:Math.round(100*checks.filter(Boolean).length/3),feedback:'تُقارن إجابتك بأبعاد الصورة وحجمي الملفين الفعليين.'};
}
