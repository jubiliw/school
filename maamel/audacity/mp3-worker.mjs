// Loaded as a classic worker to keep the unmodified LAME encoder in its own scope.
importScripts('/vendor/lamejs/lame.all.js');
self.onmessage=({data:{pcm,rate}})=>{
 try{
  const encoder=new lamejs.Mp3Encoder(1,rate,32),chunks=[];
  for(let start=0;start<pcm.length;start+=1152){
   const frame=Int16Array.from(pcm.subarray(start,start+1152),sample=>(sample-128)*256);
   const encoded=encoder.encodeBuffer(frame);
   if(encoded.length)chunks.push(encoded);
  }
  chunks.push(encoder.flush());
  self.postMessage(new Blob(chunks,{type:'audio/mpeg'}));
 }catch{self.postMessage(null);}
};
