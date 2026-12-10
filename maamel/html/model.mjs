import {result} from '../office-common/model.mjs';
export const tasks=[
 {id:'tourism-media',page:187,title:'دليل السفر المصوّر',instructions:'افتح مشروعك السياحي. اربط عناصر قائمة التنقل الأربعة بأقسام الصفحة، وأدرج صورًا وفيديو من ملفات المشروع وقائمة روابط مفيدة في الأسفل.'},
 {id:'tourism-contact',page:198,title:'صفحة اتصل بنا',instructions:'أضف إلى موقع السفر صفحة نموذج بالاسم والبريد والموضوع والرسالة وزر إرسال. اربطها من شريط تنقل الصفحة الرئيسية ثم احفظ الصفحتين.'},
 {id:'profile-site',page:199,title:'موقع شخصية مؤثرة',instructions:'أنشئ صفحة تعرض صفات الشخصية وأعمالها وصورها. أضف قائمة تنقل تقود إلى صفحة نموذج الاتصال، واحفظ ملفات الموقع.'},
 {id:'first-sports-page',title:'صفحتي الإلكترونية الأولى',page:172,instructions:'اكتب عنوان الصفحة وفقرات عن رياضتين تفضلهما، واجعل لكل رياضة عنوانها. عاين النتيجة.'},
 {id:'my-page',title:'تعريف بنفسي',page:172,instructions:'استخدم My page عنوانًا يظهر في تبويب المتصفح. اكتب اسمًا تختاره في عنوان داخل الصفحة، وأضف فقرة تعريفية ثم احفظ الملف.'},
 {id:'friends-email',title:'روابط البريد الإلكتروني',page:187,instructions:'أنشئ قائمة غير مرتبة بعنوان البريد الإلكتروني للأصدقاء. استخدم عناوين تدريبية واربط كل عنوان بالبريد مع اختيار فتحه في تبويب آخر.'},
 {id:'favorite-sport-form',title:'اختيار الرياضة المفضلة',page:198,instructions:'أنشئ نموذجًا يتيح اختيار كرة القدم أو الفروسية أو كرة اليد، مع زر إرسال وخيار واحد فقط لكل إجابة.'},
 {id:'education-form',title:'استبانة أثر التقنية على التعليم',page:198,instructions:'أنشئ نموذجًا يتيح كتابة المرحلة الدراسية واختيار الجنس وإدخال رسالة عن تأثير التقنية على التعليم، ثم أضف زر إرسال.'}
];
export const initial=()=>({name:'index.html',source:'',stdin:''});
const selectors=['title','h1','h2','h3','h4','h5','h6','p','ul li a','form input','form textarea','form button','img','video','video source','[id]'];
const attrNames=['href','target','type','name','value','src','id'];
async function inspect(source){
 const found=Object.fromEntries(selectors.map(key=>[key,[]]));
 if(typeof HTMLRewriter==='function'){
  let parser=new HTMLRewriter();
  for(const selector of selectors){
   const open=[];
   parser=parser.on(selector,{
    element(e){const row={text:'',...Object.fromEntries(attrNames.map(k=>[k,e.getAttribute(k)||'']))};found[selector].push(row);
     if(!['input','img','source','br','hr','meta','link'].includes(e.tagName)){open.push(row);e.onEndTag(()=>open.pop());}},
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
 if(['tourism-media','tourism-contact','profile-site'].includes(id)){
  const files=Object.entries(state.pages||{}).filter(([k,v])=>/\.html?$/i.test(k)&&typeof v==='string'&&v.length<=125000);
  if(files.length>16)return result([[false,'عدد صفحات المشروع']]);
  const parsed=new Map();
  for(const [name,source] of files)parsed.set(name,await inspect(source));
  let best=result([[false,'حفظ الصفحة الرئيسية في المشروع']]);
  for(const [name,page] of parsed){
   const links=page['ul li a'];
   const local=links.map(l=>l.href.replace(/^\.\//,'').split('#')[0]).filter(k=>k!==name&&parsed.has(k));
   const forms=local.map(k=>parsed.get(k));
   const hasMedia=(item,kind)=>{const src=item.src.replace(/^\.\//,'');return (state.assets?.[src]||src).startsWith('data:'+kind+'/');};
   const picture=page.img.some(i=>hasMedia(i,'image'));
   const text=page.p.filter(p=>p.text.trim());
   const formOk=f=>f['form input'].some(i=>i.type==='email')&&f['form textarea'].length>0&&(f['form input'].some(i=>i.type==='submit')||f['form button'].some(b=>!b.type||b.type==='submit'));
   let checks;
   if(id==='tourism-media'){
    const anchors=links.filter(l=>l.href.startsWith('#')&&page['[id]'].some(e=>e.id===l.href.slice(1)));
    checks=[[new Set(anchors.map(a=>a.href)).size>=4,'أربعة أقسام مرتبطة بالقائمة'],[picture,'صورة من المشروع'],[[...page.video,...page['video source']].some(v=>hasMedia(v,'video')),'فيديو من المشروع'],[links.some(l=>/^https?:\/\//i.test(l.href)),'رابط مفيد في قائمة']];
   }else if(id==='tourism-contact'){
    checks=[[local.length>0,'رابط إلى صفحة محفوظة أخرى'],[forms.some(formOk),'بريد ورسالة وزر إرسال في النموذج المرتبط'],[forms.some(f=>formOk(f)&&f['form input'].filter(i=>!i.type||i.type==='text').length>=2),'حقلا الاسم والموضوع']];
   }else checks=[[page.h1.some(h=>h.text.trim())&&text.length>=1,'عنوان ونص عن الشخصية'],[picture,'صورة للشخصية'],[local.length>0,'قائمة تنقل إلى صفحة أخرى'],[forms.some(formOk),'نموذج اتصال صالح في الصفحة المرتبطة']];
   const outcome=result(checks);if(outcome.score>=best.score)best=outcome;
  }
  return best;
 }
 if(id==='my-page')return result([[tags.title.some(e=>norm(e.text).toLowerCase()==='my page'),'عنوان تبويب My page'],[heading.length>0,'عنوان داخل الصفحة'],[paragraphs.length>0,'فقرة تعريفية'],[state.savedSource===state.source&&state.savedName===state.name&&/\.html?$/i.test(state.name),'حفظ النسخة الحالية']]);
 if(id==='first-sports-page')return result([[heading.concat(tags.title.map(e=>norm(e.text))).some(t=>t.includes('صفحتي الالكترونية الاولى')),'العنوان المطلوب'],[new Set(heading.filter(t=>!t.includes('صفحتي الالكترونية الاولى'))).size>=2,'عنوانان مختلفان للرياضتين'],[new Set(paragraphs).size>=2,'فقرتان مختلفتان']]);
 if(id==='friends-email'){const links=tags['ul li a'].filter(a=>/^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(a.href)&&a.text.trim());return result([[heading.some(t=>/بريد/.test(t)&&/اصدقاء/.test(t)),'عنوان القائمة'],[new Set(links.map(l=>l.href.toLowerCase())).size>=2,'عنوانا بريد مختلفان داخل قائمة غير مرتبة'],[links.length>=2&&links.every(l=>l.target.toLowerCase()==='_blank'),'فتح الروابط في تبويب آخر']]);}
 const count=id==='favorite-sport-form'?3:2;
 const group=radios.some(r=>r.name&&new Set(radios.filter(x=>x.name===r.name&&x.value.trim()).map(x=>x.value)).size>=count);
 if(id==='favorite-sport-form')return result([[group,'ثلاثة اختيارات مترابطة بقيم مختلفة'],[['كرة القدم','الفروسية','كرة اليد'].every(t=>state.source.includes(t)),'أسماء الرياضات الثلاث'],[submit,'إرسال النموذج']]);
 return result([[inputs.some(i=>['','text'].includes(i.type.toLowerCase())),'حقل المرحلة الدراسية'],[group,'اختيار الجنس'],[tags['form textarea'].length>0,'رسالة متعددة الأسطر'],[submit,'إرسال النموذج']]);
}
