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
 const tkEvents=[];
 if(typeof maamelTk!=='undefined'){
  Sk.builtinFiles.files['src/lib/tkinter.py']=maamelTk;
  Sk.builtinFiles.files['src/lib/_maamel_tk.js']='var $builtinmodule=function(){return {send:new Sk.builtin.func(function(item){self.maamelTkEvent(Sk.ffi.remapToJs(item));return Sk.builtin.none.none$;})}};';
  self.maamelTkEvent=event=>{
   const [kind,points,fill,outline,width,dash]=event;
   const validNumber=n=>typeof n==='number'&&Number.isFinite(n)&&Math.abs(n)<=100000;
   const color=s=>typeof s==='string'&&s.length<=64;
   const valid=kind==='bind'?points==='click':kind==='title'?color(points):kind==='canvas'?[points,fill].every(n=>Number.isInteger(n)&&n>0&&n<=1600)&&color(outline):
    ['line','rectangle','oval','polygon'].includes(kind)&&Array.isArray(points)&&points.length<=256&&points.every(validNumber)&&color(fill)&&color(outline)&&validNumber(width)&&width>=0&&(Array.isArray(dash)?dash:[dash]).every(n=>validNumber(n)&&n>=0);
   bytes+=JSON.stringify(event).length;
   if(!valid||tkEvents.length>=1000||bytes>240000)throw new Sk.builtin.ValueError('Unsupported Canvas settings');
   tkEvents.push(event);
  };
 }
 const books=Object.assign(Object.create(null),data.books||{}),changed=new Set();
 Sk.builtinFiles.files['src/lib/openpyxl.py']=maamelWorkbook;
 self.maamelBookRead=()=>JSON.parse(JSON.stringify(books));
 self.maamelBookStore=(name,json)=>{
  if(typeof name!=='string'||!/^.{1,100}\.xlsx$/i.test(name)||json.length>480000)throw Error('مصنف غير مدعوم');
  const next=JSON.parse(json);if(JSON.stringify({...books,[name]:next}).length>240000)throw Error('تجاوز المصنف مساحة الحفظ');books[name]=next;changed.add(name);
 };
 Sk.builtinFiles.files['src/lib/_maamel_book.js']='var $builtinmodule=function(){return {read_books:new Sk.builtin.func(function(){return Sk.ffi.remapToPy(self.maamelBookRead())}),store_book:new Sk.builtin.func(function(n,v){self.maamelBookStore(n.v,JSON.stringify(Sk.ffi.remapToJs(v)));return Sk.builtin.none.none$})}};';
 const texts=Object.assign(Object.create(null),data.textFiles||{}),filesRead=new Set(),opened=[];let fileChanged=false;
 const nameOK=n=>typeof n==='string'&&/^[^/\\:\x00-\x1f]{1,76}\.txt$/i.test(n);
 self.maamelLoadText=(name,mode)=>{
  if(!nameOK(name))throw new Sk.builtin.IOError('استخدم اسم ملف نصي داخل مساحة المعمل');
  if(opened.length<256)opened.push([name,mode]);
  if(mode==='r'){if(!Object.hasOwn(texts,name))throw new Sk.builtin.IOError('ملف غير موجود: '+name);filesRead.add(name);}
  else{
   if(!Object.hasOwn(texts,name)&&Object.keys(texts).length>=24)throw new Sk.builtin.IOError('تجاوز عدد الملفات');
   if(mode==='w'||!Object.hasOwn(texts,name))texts[name]='';fileChanged=true;
  }
  return texts[name];
 };
 self.maamelStoreText=(name,chunk)=>{
  if(!Object.hasOwn(texts,name)||chunk.length+Object.values(texts).reduce((n,s)=>n+s.length,0)>80000)throw new Sk.builtin.IOError('تجاوز مساحة الملفات النصية');
  fileChanged=true;return texts[name]+=chunk;
 };
 Sk.builtinFiles.files['src/lib/_maamel_files.py']=maamelTextFiles;
 Sk.builtinFiles.files['src/lib/_maamel_fs.js']='var $builtinmodule=function(){return {load_text:new Sk.builtin.func(function(n,m){return new Sk.builtin.str(self.maamelLoadText(n.v,m.v))}),store_text:new Sk.builtin.func(function(n,t){return new Sk.builtin.str(self.maamelStoreText(n.v,t.v))})}};';
 const lines=data.stdin.split('\n');
 let count=0;
 Sk.configure({__future__:Sk.python3,execLimit:10000,output:text=>{
  count+=text.length;if(count>100000)throw Error('تجاوز الإخراج الحد المتاح.');
  self.postMessage({text});
 },inputfun:prompt=>{self.postMessage({text:String(prompt||'')});if(!lines.length)throw Error('أدخل قيم input في حقل المدخلات ثم شغّل البرنامج.');return lines.shift()},
 read:path=>{const file=Sk.builtinFiles.files[path];if(file===undefined)throw Error('Module unavailable: '+path);return file}});
 try{const fsModule=await Sk.misceval.asyncToPromise(()=>Sk.importModule('_maamel_files',false,true));Sk.builtins.open=fsModule.$d.open;
 await Sk.misceval.asyncToPromise(()=>Sk.importMainWithBody('<stdin>',false,data.source,true));
 const interactive=tkEvents.some(e=>e[0]==='bind');
 if(interactive){
  const module=await Sk.misceval.asyncToPromise(()=>Sk.importModule('tkinter',false,true));
  let clicks=0,busy=false;
  self.onmessage=async({data})=>{
   if(busy||!Array.isArray(data?.click)||data.click.length!==2||!data.click.every(Number.isSafeInteger))return;
   busy=true;const before=tkEvents.length;
   try{await Sk.misceval.asyncToPromise(()=>Sk.misceval.callsimOrSuspend(module.$d._dispatch,...data.click.map(n=>new Sk.builtin.int_(n))));
    clicks++;self.postMessage({tkEvents,interactive:true,clicks,delta:tkEvents.slice(before)});
   }catch(e){self.postMessage({error:String(e),done:true});}
   finally{busy=false;}
  };
 }
 self.postMessage({done:true,interactive,...(fileChanged?{textFiles:texts}:{}),filesRead:[...filesRead],opened,...(changed.size?{books,savedBooks:[...changed]}:{}),...(tkEvents.length?{tkEvents}:{}),...(events.length?{drawing:events}:{})})}
 catch(error){self.postMessage({error:String(error),done:true})}
};
