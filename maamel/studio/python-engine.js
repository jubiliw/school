self.onmessage=async({data})=>{
 const events=[];let bytes=0;
 self.maamelPlot=value=>{
  if(!Array.isArray(value)||!Number.isInteger(value[1])||!['line','cursor','text','reset','fill'].includes(value[0]))throw new Sk.builtin.ValueError('drawing command');
  if(value[0]==='fill'&&(!Array.isArray(value[2])||!value[2].every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite))))throw new Sk.builtin.ValueError('invalid path');
  bytes+=JSON.stringify(value).length;if(events.length>=6000||bytes>500000)throw new Sk.builtin.ValueError('drawing limit');events.push(value);
 };
 Sk.builtinFiles.files['src/lib/turtle.js']=undefined;
 Sk.builtinFiles.files['src/lib/turtle.py']=maamelTurtle;
 Sk.builtinFiles.files['src/lib/_maamel_plot.js']=`var $builtinmodule=function(){return {send:new Sk.builtin.func(function(event){self.maamelPlot(Sk.ffi.remapToJs(event));})};};`;
 const lines=data.stdin.split('\n');
 let count=0;
 Sk.configure({__future__:Sk.python3,execLimit:10000,output:text=>{
  count+=text.length;if(count>100000)throw Error('تجاوز الإخراج الحد المتاح.');
  self.postMessage({text});
 },inputfun:prompt=>{self.postMessage({text:String(prompt||'')});if(!lines.length)throw Error('أدخل قيم input في حقل المدخلات ثم شغّل البرنامج.');return lines.shift()},
 read:path=>{const file=Sk.builtinFiles.files[path];if(file===undefined)throw Error('Module unavailable: '+path);return file}});
 try{await Sk.misceval.asyncToPromise(()=>Sk.importMainWithBody('<stdin>',false,data.source,true));self.postMessage({done:true,...(events.length?{drawing:events}:{})})}
 catch(error){self.postMessage({error:String(error),done:true})}
};
