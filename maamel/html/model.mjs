import {result} from '../office-common/model.mjs';
export const tasks=[
 {id:'first-sports-page',title:'صفحتي الإلكترونية الأولى',page:172,instructions:'اكتب عنوان الصفحة وفقرات عن رياضتين تفضلهما، واجعل لكل رياضة عنوانها. عاين النتيجة.'},
 {id:'my-page',title:'تعريف بنفسي',page:172,instructions:'استخدم My page عنوانًا يظهر في تبويب المتصفح. اكتب اسمًا تختاره في عنوان داخل الصفحة، وأضف فقرة تعريفية ثم احفظ الملف.'},
 {id:'friends-email',title:'روابط البريد الإلكتروني',page:187,instructions:'أنشئ قائمة غير مرتبة بعنوان البريد الإلكتروني للأصدقاء. استخدم عناوين تدريبية واربط كل عنوان بالبريد مع اختيار فتحه في تبويب آخر.'},
 {id:'favorite-sport-form',title:'اختيار الرياضة المفضلة',page:198,instructions:'أنشئ نموذجًا يتيح اختيار كرة القدم أو الفروسية أو كرة اليد، مع زر إرسال وخيار واحد فقط لكل إجابة.'},
 {id:'education-form',title:'استبانة أثر التقنية على التعليم',page:198,instructions:'أنشئ نموذجًا يتيح كتابة المرحلة الدراسية واختيار الجنس وإدخال رسالة عن تأثير التقنية على التعليم، ثم أضف زر إرسال.'}
];
export const initial=()=>({name:'index.html',source:'',stdin:''});
const selectors=['title','h1','h2','h3','h4','h5','h6','p','ul li a','form input','form textarea','form button'];
const attrNames=['href','target','type','name','value'];
async function inspect(source){
 const found=Object.fromEntries(selectors.map(key=>[key,[]]));
 if(typeof HTMLRewriter==='function'){
  let parser=new HTMLRewriter();
  for(const selector of selectors){
   const open=[];
   parser=parser.on(selector,{
    element(e){const row={text:'',...Object.fromEntries(attrNames.map(k=>[k,e.getAttribute(k)||'']))};found[selector].push(row);
     if(e.tagName!=='input'){open.push(row);e.onEndTag(()=>open.pop());}},
    text(chunk){if(open.length)open[open.length-1].text+=chunk.text;}
   });
  }
  await parser.transform(new Response(source)).arrayBuffer();
 }else{
  const template=document.createElement('template');template.innerHTML=source;
  for(const selector of selectors)found[selector]=Array.from(template.content.querySelectorAll(selector),e=>({text:e.textContent,...Object.fromEntries(attrNames.map(k=>[k,e.getAttribute(k)||'']))}));
 }
 return found;
}
export async function grade(state,id){
 if(typeof state?.source!=='string'||state.source.length>160000)return {score:0,feedback:'راجع حجم ملف HTML.'};
 const tags=await inspect(state.source),norm=s=>s.trim().replace(/[أإآ]/g,'ا').replace(/\s+/g,' '),heading=['h1','h2','h3','h4','h5','h6'].flatMap(k=>tags[k]).map(x=>norm(x.text)).filter(Boolean);
 const paragraphs=tags.p.map(p=>norm(p.text)).filter(Boolean),inputs=tags['form input'],radios=inputs.filter(i=>i.type.toLowerCase()==='radio');
 const submit=inputs.some(i=>i.type.toLowerCase()==='submit')||tags['form button'].some(b=>['','submit'].includes(b.type.toLowerCase()));
 if(id==='my-page')return result([[tags.title.some(e=>norm(e.text).toLowerCase()==='my page'),'عنوان تبويب My page'],[heading.length>0,'عنوان داخل الصفحة'],[paragraphs.length>0,'فقرة تعريفية'],[state.savedSource===state.source&&state.savedName===state.name&&/\.html?$/i.test(state.name),'حفظ النسخة الحالية']]);
 if(id==='first-sports-page')return result([[heading.concat(tags.title.map(e=>norm(e.text))).some(t=>t.includes('صفحتي الالكترونية الاولى')),'العنوان المطلوب'],[new Set(heading.filter(t=>!t.includes('صفحتي الالكترونية الاولى'))).size>=2,'عنوانان مختلفان للرياضتين'],[new Set(paragraphs).size>=2,'فقرتان مختلفتان']]);
 if(id==='friends-email'){const links=tags['ul li a'].filter(a=>/^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(a.href)&&a.text.trim());return result([[heading.some(t=>/بريد/.test(t)&&/اصدقاء/.test(t)),'عنوان القائمة'],[new Set(links.map(l=>l.href.toLowerCase())).size>=2,'عنوانا بريد مختلفان داخل قائمة غير مرتبة'],[links.length>=2&&links.every(l=>l.target.toLowerCase()==='_blank'),'فتح الروابط في تبويب آخر']]);}
 const count=id==='favorite-sport-form'?3:2;
 const group=radios.some(r=>r.name&&new Set(radios.filter(x=>x.name===r.name&&x.value.trim()).map(x=>x.value)).size>=count);
 if(id==='favorite-sport-form')return result([[group,'ثلاثة اختيارات مترابطة بقيم مختلفة'],[['كرة القدم','الفروسية','كرة اليد'].every(t=>state.source.includes(t)),'أسماء الرياضات الثلاث'],[submit,'إرسال النموذج']]);
 return result([[inputs.some(i=>['','text'].includes(i.type.toLowerCase())),'حقل المرحلة الدراسية'],[group,'اختيار الجنس'],[tags['form textarea'].length>0,'رسالة متعددة الأسطر'],[submit,'إرسال النموذج']]);
}
