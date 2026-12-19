const tunes={calm:[261.63,329.63,392,329.63],upbeat:[349.23,440,523.25,392]};
export function createLoop(context,track){
 const notes=tunes[track];
 if(!notes)throw Error('اختر مسار خلفية متاحًا.');
 const beat=track==='calm'?.6:.35;
 const length=Math.round(notes.length*beat*context.sampleRate);
 const buffer=context.createBuffer(1,length,context.sampleRate),samples=buffer.getChannelData(0);
 for(let i=0;i<samples.length;i++){
  const t=i/context.sampleRate,n=Math.min(notes.length-1,Math.floor(t/beat)),phase=t-n*beat;
  const envelope=Math.min(1,phase/.025,Math.max(0,(beat-phase)/.08));
  samples[i]=.095*envelope*Math.sin(2*Math.PI*notes[n]*phase);
 }
 const source=context.createBufferSource();source.buffer=buffer;source.loop=true;return source;
}
