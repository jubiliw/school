import {showTk} from './tk-view.mjs';
import {projectTools,previewPage} from './html-project.mjs';
import {showTurtle} from './turtle-view.mjs';
export function initial(lang){return {name:lang==='html'?'index.html':'main.py',source:'',stdin:''}}
export function mount(host,state,change,lang){
 const html=lang==='html',ext=html?'html':'py';
 host.innerHTML='<section class="code-studio"><header><button data-open>فتح ملف</button><input type="file" hidden><button data-save>تنزيل الملف</button><button data-run>'+ (html?'معاينة':'تشغيل F5')+'</button>'+(!html?'<button data-stop disabled>إيقاف</button>':'')+'</header><div class="editor-columns"><section><label>اسم الملف<input data-name dir="ltr"></label><textarea data-source dir="ltr" aria-label="محرر الشيفرة" spellcheck="false"></textarea></section><section data-result><h3>'+(html?'معاينة الصفحة':'Python Shell')+'</h3></section></div></section>';
 const $=selector=>host.querySelector(selector),source=$('[data-source]'),name=$('[data-name]'),result=$('[data-result]'),file=$('[type=file]');
 file.accept=html?'.html,.htm,.css,.js':'.'+ext;source.value=state.source;name.value=state.name;
 const sync=()=>{state={...state,source:source.value,name:name.value};change(state)};
 source.oninput=name.oninput=sync;
 let previewWidth='';
 if(html){const select=document.createElement('select');select.setAttribute('aria-label','عرض معاينة الموقع');
  for(const [w,label] of [['','عرض مساحة العمل'],['320','هاتف 320px'],['375','هاتف 375px'],['430','هاتف 430px'],['500','500px'],['700','700px'],['701','701px'],['768','لوحي 768px'],['1024','حاسب 1024px']])select.add(new Option(label,w));
  select.onchange=()=>{previewWidth=select.value;run();};host.querySelector('header').append(select);result.style.overflowX='auto';}
 if(html){
  const panel=document.createElement('details'),summary=document.createElement('summary'),measure=document.createElement('button'),log=document.createElement('output'),response=document.createElement('textarea');
  summary.textContent='مقارنة صور النشرة على الهواتف';measure.type='button';measure.textContent='قياس الصور في المعاينة';response.maxLength=800;response.value=state.imageConclusion||'';response.setAttribute('aria-label','استنتاج المقارنة');
  const show=()=>{log.textContent=(state.imageReadings||[]).map(r=>'إطار '+r.width+' بكسل: '+r.images.map(img=>img.name+' '+img.width+' بكسل').join('، ')).join(' | ');};
  measure.onclick=()=>{
   const doc=frame?.contentDocument;
   if(!doc||!previewWidth||!doc.body||!doc.title){log.textContent='اختر عرض هاتف ثم انتظر ظهور صور النشرة.';return;}
   const images=[...doc.images].filter(img=>img.complete&&img.naturalWidth&&img.getBoundingClientRect().width>0).slice(0,12).map((img,index)=>({name:img.alt.trim().slice(0,80)||'صورة '+(index+1),width:Math.round(img.getBoundingClientRect().width)}));
   if(!images.length){log.textContent='لم تظهر صور محلية قابلة للقياس.';return;}
   const page=doc.title,width=doc.defaultView.innerWidth;
   state.imageReadings=[...(state.imageReadings||[]).filter(r=>r.page===page&&r.width!==width),{page,width,images}].slice(-8);sync();show();
  };
  response.oninput=()=>{state.imageConclusion=response.value;sync();};
  panel.append(summary,measure,log,response);host.querySelector('header').after(panel);show();
 }
 if(html){
  const measure=document.createElement('button'),status=document.createElement('output');
  measure.textContent='فحص ظهور روابط القائمة';
  measure.onclick=()=>{
   const doc=frame?.contentDocument,menu=doc?.querySelector('.menu'),icon=menu?.querySelector('.icon');
   if(!icon){status.textContent='أضف قائمة menu وعنصر icon ثم اعرض الصفحة.';return;}
   const visible=node=>Array.from(node.getClientRects()).some(rect=>rect.width>0&&rect.height>0)&&doc.defaultView.getComputedStyle(node).visibility==='visible';
   const links=[...menu.querySelectorAll('a')].filter(a=>!a.closest('.icon')&&a.textContent.trim());
   const width=doc.defaultView.innerWidth,shown=links.filter(visible).length;
   const reading={width,total:links.length,shown,icon:visible(icon),open:menu.classList.contains('responsive')};
   const page=doc.title;
   state.menuReadings={...state.menuReadings,[page]:[...(state.menuReadings?.[page]||[]).filter(r=>r.width!==width||r.open!==reading.open),reading].slice(-8)};
   sync();status.textContent=width+'px — الروابط الظاهرة '+shown+' من '+links.length+'، زر القائمة '+(reading.icon?'ظاهر':'مخفي');
  };
  host.querySelector('header').append(measure,status);
 }
 if(html)projectTools(host.querySelector('header'),()=>state,patch=>{state={...state,...patch};sync();},(key,value)=>{source.value=value;name.value=key;sync();run();});
 let refreshTexts=()=>{};
 let frame,channel,timeout,generation=0;
 const output=document.createElement('pre'),canvas=document.createElement('canvas');canvas.width=600;canvas.height=400;canvas.style.maxWidth='100%';canvas.hidden=true;canvas.setAttribute('aria-label','رسم السلحفاة');
 if(!html){
  result.insertAdjacentHTML('beforeend','<label>مدخلات input (قيمة في كل سطر)<textarea data-input dir="auto"></textarea></label>');
  const input=$('[data-input]');input.value=state.stdin;input.oninput=()=>{state.stdin=input.value;sync()};
  const book=document.createElement('input');book.type='file';book.accept='.xlsx';const bookLabel=document.createElement('label');bookLabel.textContent='استيراد مصنف بيانات Excel';bookLabel.append(book);result.append(bookLabel);
  const listed=document.createElement('small');result.append(listed);
  function refresh(){listed.replaceChildren();for(const [name,sheets] of Object.entries(state.books||{})){const b=document.createElement('button');b.type='button';b.textContent='تنزيل نسخة بيانات '+name;b.onclick=async()=>{const {downloadWorkbook}=await import('./workbook-write.mjs');downloadWorkbook(name,sheets,{formulas:true})};listed.append(b)}}
  book.refreshList=refresh;
  book.onchange=async()=>{const f=book.files[0];if(!f)return;try{const {readWorkbook}=await import('./workbook-read.mjs');const sheets=await readWorkbook(f);if(!host.isConnected)return;
    const next={...state.books,[f.name]:sheets};if(JSON.stringify(next).length>240000)throw Error('تجاوزت المصنفات مساحة النشاط');state.books=next;
    if(f.name==='nutrition.xlsx'){
     const cells=sheets.find(([title])=>title==='arabic')?.[1]??{};
     state.nutritionOriginal=Object.fromEntries(Object.entries(cells).filter(([key])=>/^[B-K](?:[3-9]|1[0-2])$/.test(key)));
    }
    delete state.bookRun;sync();refresh();
   }catch(e){output.textContent=e.message}finally{book.value=''}};refresh();
  const textPanel=document.createElement('details'),summary=document.createElement('summary');summary.textContent='ملفات النصوص في المشروع';textPanel.append(summary);result.append(textPanel);
  const nameBox=document.createElement('input'),body=document.createElement('textarea'),writeText=document.createElement('button');
  nameBox.placeholder='grades.txt';nameBox.setAttribute('aria-label','اسم الملف النصي');body.setAttribute('aria-label','محتوى الملف النصي');writeText.type='button';writeText.textContent='حفظ ملف نصي';
  writeText.onclick=()=>{const key=nameBox.value.trim(),files={...state.textFiles,[key]:body.value};
   if(!/^[^/\\:\x00-\x1f]{1,76}\.txt$/i.test(key)||Object.keys(files).length>24||Object.values(files).reduce((n,s)=>n+s.length,0)>80000){output.textContent='راجع اسم ملف txt وحجم محتوياته.';return;}
   state.textFiles=files;delete state.fileRun;sync();refreshTexts();
  };
  refreshTexts=()=>{textPanel.replaceChildren(summary,nameBox,body,writeText);
   for(const [name,text] of Object.entries(state.textFiles||{})){
    const open=document.createElement('button');open.type='button';open.textContent=name;open.onclick=()=>{nameBox.value=name;body.value=text;};textPanel.append(open);
   }};
  refreshTexts();
  output.dir='ltr';output.setAttribute('aria-live','polite');result.append(output,canvas);
 }
 function stop(){canvas.onclick=null;generation++;clearTimeout(timeout);channel?.port1.close();frame?.remove();frame=null;if(!html)$('[data-stop]').disabled=true}
 function run(){
  stop();const current=generation,runSource=source.value;
  frame=document.createElement('iframe');frame.title=html?'معاينة HTML':'مشغل Python';
  if(html){
   if(previewWidth){frame.style.width=previewWidth+'px';frame.style.maxWidth='none';}frame.referrerPolicy='no-referrer';previewPage(frame,state,name.value);
   result.append(frame);return;
  }
  output.textContent='';canvas.hidden=true;frame.setAttribute('sandbox','allow-scripts');frame.hidden=true;frame.src='/studio/python-frame.html';
  frame.onload=()=>{
   if(current!==generation)return;
   channel=new MessageChannel();channel.port1.onmessage=({data})=>{
    if(current!==generation)return;
    if(typeof data.text==='string')output.append(document.createTextNode(data.text));
    if(data.error)output.append(document.createTextNode('\n'+data.error));
    if(Array.isArray(data.drawing)){canvas.width=600;canvas.height=400;canvas.hidden=false;showTurtle(canvas,data.drawing);}
    if(data.books&&data.done&&!data.error&&JSON.stringify(data.books).length<=240000){state.books=data.books;sync();result.querySelector('input[type=file]').refreshList()}
    if(data.tkEvents&&runSource===source.value){
     canvas.hidden=false;showTk(canvas,data.tkEvents);
     const history=data.clicks?[...(state.tkRun?.colors||[]),data.delta?.filter(e=>e[0]==='line').map(e=>e[2]).join(',')||''].slice(-5):[];
     state.tkRun={source:runSource,events:data.tkEvents,colors:history};sync();
     if(data.interactive){
      clearTimeout(timeout);
      canvas.onclick=e=>{
       const box=canvas.getBoundingClientRect();if(!box.width||!box.height)return;
       clearTimeout(timeout);timeout=setTimeout(()=>{stop();output.append('انتهت مهلة معالجة النقرة.')},15000);
       channel.port1.postMessage({click:[Math.floor((e.clientX-box.left)*canvas.width/box.width),Math.floor((e.clientY-box.top)*canvas.height/box.height)]});
      };
     }
    }
    if(data.done&&!data.error&&runSource===source.value){
     if(data.textFiles){state.textFiles=data.textFiles;refreshTexts();}
     if(data.filesRead?.length||data.textFiles){state.fileRun={source:runSource,read:data.filesRead,opened:data.opened,output:output.textContent.slice(0,16000)};sync();}
    }
    if(data.done){
     if(!data.error&&Object.keys(state.books||{}).length&&runSource===source.value){state.bookRun={source:runSource,savedBooks:data.savedBooks??[],output:output.textContent.slice(0,16000)};sync()}
     if(!data.interactive)stop();
    }
   };
   frame.contentWindow.postMessage({source:source.value,stdin:state.stdin,books:state.books,textFiles:state.textFiles},'*',[channel.port2]);
  };
  $('[data-stop]').disabled=false;result.append(frame);timeout=setTimeout(()=>{stop();output.append('انتهت مهلة التشغيل.')},15000);
 }
 $('[data-run]').onclick=run;
 if(!html)$('[data-stop]').onclick=()=>{stop();output.append('\nتوقف التنفيذ.')};
 $('[data-open]').onclick=()=>file.click();file.onchange=async()=>{const f=file.files[0];if(!f)return;source.value=await f.text();name.value=f.name;sync();if(html)run();file.value=''};
 $('[data-save]').onclick=()=>{const link=document.createElement('a');const url=URL.createObjectURL(new Blob([source.value],{type:html?(/\.css$/i.test(name.value)?'text/css':/\.js$/i.test(name.value)?'text/javascript':'text/html'):'text/x-python'}));link.href=url;link.download=name.value.trim()||initial(lang).name;link.click();if(html){state.savedSource=source.value;state.savedName=name.value;sync();}setTimeout(()=>URL.revokeObjectURL(url),1000)};
 source.onkeydown=e=>{if(e.key==='F5'){e.preventDefault();run()}if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();source.setRangeText('    ',source.selectionStart,source.selectionEnd,'end');sync()}};
 if(html)run();return stop;
}
