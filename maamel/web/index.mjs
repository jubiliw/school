import {privacyRecords,clearWindow,privacyEvidence,evidenceCanvas} from './privacy-window.mjs';
import {linkExercise,linkPage} from './link-count.mjs';
import {studies,renderStudy} from './source-study.mjs';
import {videoSearch,videoURL} from './video-search.mjs';
import {drawImageSearch,imageURL,savedPicture} from './image-search.mjs';
import {drawTranslator,translatorURL} from './translator.mjs';
import {drawShop,shopURL} from './shop.mjs';
import {calculate,translate,exercises,vocabulary} from './search-tools.mjs';
import {windowView} from './window.mjs';
import {internetTerms,geoURL,HOME,pages,search,navigate,save,initial,safety,trafficQueries,tabAction,favorites,toggleFavorite} from './model.mjs';
export function mount(host,state,onChange,task){
 let s={...initial(),...state};host.replaceChildren();const box=document.createElement('section');box.dir='rtl';box.className='wb-lab';host.append(box);
 box.innerHTML=windowView;
 if(task==='safety'){
  const style=box.querySelector('style');box.replaceChildren(style);const h=document.createElement('h3');h.textContent='السلامة على الإنترنت';box.append(h);
  let draft={...s.safetyDraft};const fields=safety.map((item,index)=>{const field=document.createElement('fieldset'),legend=document.createElement('legend');legend.textContent=item.question;field.append(legend);
   item.options.forEach((option,i)=>{const label=document.createElement('label'),radio=document.createElement('input');label.style.display='inline-flex';label.style.marginInlineEnd='.8rem';radio.type='radio';radio.name='safety-'+index;radio.checked=draft[index]===i;radio.onchange=()=>{draft={...draft,[index]:i};s={...s,safetyDraft:draft};onChange(s);};label.append(radio,option);field.append(label);});return field;});box.append(...fields);
  const button=document.createElement('button'),msg=document.createElement('output');button.textContent='حفظ الإجابات';button.onclick=()=>{s={...s,safetyAnswers:{...draft}};onChange(s);msg.textContent='حُفظت الإجابات.';};box.append(button,msg);return;
 }
 const $=q=>box.querySelector(q), article=$('article'), address=$('[name=url]');let clip='';
 const change=n=>{s=n;onChange(s)}, status=m=>$('footer output').textContent=m;
 const btn=(parent,label,click)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=click;parent.append(b);return b;};
 const txt=(el,val)=>{const node=document.createElement(el);node.textContent=val;article.append(node);return node;};
 const panel=document.createElement('details'),summary=document.createElement('summary'),settings=document.createElement('div');
 summary.textContent='إعدادات المتصفح والخصوصية';panel.append(summary,settings);article.before(panel);
 function privacySettings(){
  settings.replaceChildren();
  const current=s.history[s.cursor];
  const homeLabel=document.createElement('p');homeLabel.textContent='الصفحة الرئيسة · '+(s.homePage||HOME);settings.append(homeLabel);
  btn(settings,'تعيين الصفحة الحالية كرئيسة',()=>{change({...s,homePage:current,homeVisit:null});draw();}).disabled=!(current===HOME||pages.some(p=>p.url===current));
  btn(settings,'فتح صفحة البحث',()=>go(HOME));
  const privacy=s.privacy||{},chosen=new Set(),period=document.createElement('select'),periodLabel=document.createElement('label');
  period.add(new Option('كل الوقت','all'));period.add(new Option('آخر 24 ساعة','day'));period.value=privacy.lastClear?.period||'all';periodLabel.append('النطاق الزمني ',period);settings.append(periodLabel);
  const records=privacy.records??privacyRecords(Date.now());
  for(const [key,title] of [['history','سجل التصفح'],['cookies','ملفات الارتباط التدريبية'],['passwords','كلمات المرور التدريبية المحفوظة']]){
   const label=document.createElement('label'),check=document.createElement('input');check.type='checkbox';
   const count=key==='passwords'?(privacy.cleared?.includes(key)?0:1):records.filter(r=>r.kind===key).length;
   label.append(check,title+' ('+count+')');settings.append(label);
   check.onchange=()=>check.checked?chosen.add(key):chosen.delete(key);
  }
  btn(settings,'مسح البيانات المحددة',()=>{
   if(!chosen.size)return status('اختر فئة لمسحها.');
   const next={...s,privacy:{...clearWindow(privacy,chosen,period.value,Date.now()),cleared:[...new Set([...(privacy.cleared||[]),...chosen])]}};
   if(chosen.has('history')&&period.value==='all'){
    next.history=[s.history[s.cursor]];next.cursor=0;
    if(s.tabs)next.tabs=s.tabs.map(t=>t?{history:[t.history[t.cursor]],cursor:0}:t);
   }
   change(next);draw();status('مُسحت البيانات المحددة من المتصفح التدريبي.');
  });
  btn(settings,'استعادة عينات سجل التدريب',()=>{change({...s,privacy:{...privacy,records:privacyRecords(Date.now()),cleared:[],lastClear:null,evidence:null}});privacySettings();});
  const label=document.createElement('label'),block=document.createElement('input');block.type='checkbox';block.checked=!!privacy.blockPopups;
  label.append(block,'حظر النوافذ المنبثقة');settings.append(label);
  block.onchange=()=>{change({...s,privacy:{...privacy,blockPopups:block.checked,testedBlocked:false}});privacySettings();};
  btn(settings,'اختبار نافذة منبثقة',()=>{
   if(block.checked){change({...s,privacy:{...s.privacy,testedBlocked:true}});status('حُظرت النافذة التدريبية.');}
   else{change(tabAction(s,'add'));draw();status('فُتحت نافذة التدريب في علامة تبويب.');}
  });
  btn(settings,'التقاط دليل الإعدادات',()=>{change({...s,privacy:{...privacy,evidence:privacyEvidence(privacy)}});privacySettings();});
  if(privacy.evidence){
   const canvas=evidenceCanvas(privacy.evidence);canvas.style.width='min(100%, 38rem)';canvas.setAttribute('aria-label','صورة إعدادات المتصفح المحفوظة');
   settings.append(canvas);btn(settings,'تنزيل دليل الإعدادات',()=>{const a=document.createElement('a');a.href=canvas.toDataURL('image/png');a.download='browser-privacy.png';a.click();});
  }

 }
 function go(u){
  const now=Date.now(),privacy=s.privacy||{},records=privacy.records??privacyRecords(now);
  let next=navigate(s,u);
  if(task==='keyword-counts'){
   const index=trafficQueries.findIndex(query=>u===HOME+'?q='+encodeURIComponent(query));
   if(index>=0)next.trafficResults={...s.trafficResults,[index]:search(trafficQueries[index]).map(page=>page.url)};
  }
  change({...next,privacy:{...privacy,records:[...records,{kind:'history',site:u,time:now}].slice(-128)}});draw();
 }
 function visit(value){const v=value.trim();if(!v)return;
 const alias=v.toLowerCase().replace(/^https?:\/\/(www\.)?/,'').replace(/^www\./,'').replace(/\/$/,'');
 if(alias==='geoportal.sa'){go(geoURL);return;}
 if(['bing.com/translator','translate.google.com'].includes(alias)){go(translatorURL);return;}
 if(['bing.com','google.com'].includes(alias)){go(HOME);return;}
 const exact=pages.find(p=>p.url.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,'')===alias);go(exact?.url||(v.includes('://')?v:HOME+'?q='+encodeURIComponent(v)));}
 function drawTabs(){
  const tabs=s.tabs||[null], current=s.tabIndex||0, holder=$('[data-tabs]');holder.replaceChildren();
  tabs.forEach((t,i)=>{const url=i===current?s.history[s.cursor]:t.history[t.cursor];const name=pages.find(p=>p.url===url)?.title||(url.startsWith(HOME)?'بحث معامل':'صفحة ويب');const b=btn(holder,name,()=>{change(tabAction(s,'select',i));draw();});b.setAttribute('role','tab');b.setAttribute('aria-selected',String(i===current));});
  $('[data-close]').disabled=tabs.length===1;$('[data-add]').disabled=tabs.length>=8;
 }
 $('[data-add]').onclick=()=>{change(tabAction(s,'add'));draw();address.focus();address.select();};
 $('[data-close]').onclick=()=>{change(tabAction(s,'close'));draw();};
 $('[data-reload]').onclick=()=>{draw();status('حُدّثت الصفحة من مكتبة التدريب.');};
 function drawFavorites(){
  const current=s.history[s.cursor],saved=favorites(s),star=$('[data-star]'),list=$('[data-favorites]');
  star.disabled=!pages.some(page=>page.url===current);
  star.textContent=saved.includes(current)?'إزالة الصفحة من المفضلة':'إضافة الصفحة إلى المفضلة';
  star.onclick=()=>{change(toggleFavorite(s,current));drawFavorites();};
  list.replaceChildren();
  for(const url of saved){
   const title=s.favoriteNames?.[url]||pages.find(page=>page.url===url).title;
   btn(list,title,()=>go(url));
   btn(list,'تسمية '+title,()=>{
    const form=document.createElement('form'),field=document.createElement('input'),done=document.createElement('button');
    field.value=title;field.maxLength=80;field.required=true;field.setAttribute('aria-label','اسم المفضلة');done.textContent='حفظ الاسم';
    form.append(field,done);list.replaceChildren(form);field.focus();field.select();
    form.onsubmit=e=>{e.preventDefault();const name=field.value.trim();if(name){change({...s,favoriteNames:{...s.favoriteNames,[url]:name}});drawFavorites();}};
   });
  }
 }
 function draw(){privacySettings();drawFavorites();drawTabs();const url=s.history[s.cursor];address.value=url;article.replaceChildren();$('[data-back]').disabled=s.cursor===0;$('[data-next]').disabled=s.cursor>=s.history.length-1;
 if(url===linkPage){
  linkExercise(article,s,patch=>change({...s,...patch}),url=>{change({...s,followedLink:url});go(url);});return;
 }
 if(url===videoURL){videoSearch(article,s.videoSearch||{},videoSearch=>change({...s,videoSearch}));return;}
 if(url===imageURL){drawImageSearch(article,s.imageSearch||{},imageSearch=>{change({...s,imageSearch});draw();});return;}
 if(url===geoURL){
  txt('h3','استكشاف المنصة الجيومكانية الوطنية');
  const link=txt('a','فتح المنصة الرسمية في تبويب مستقل');link.href=geoURL;link.target='_blank';link.rel='noopener noreferrer';
  const record=(key,value)=>change({...s,geo:{...s.geo,[key]:value}});
  link.onclick=()=>record('visited',true);
  const count=document.createElement('output');
  for(const [key,label] of [['types','أسماء أنواع الخرائط، كل نوع في سطر'],['feature','الميزة التي جرّبتها'],['reason','لماذا اخترت هذه الميزة؟']]){
   const field=txt('label',label),input=document.createElement('textarea');field.append(input);input.maxLength=1200;input.value=s.geo?.[key]||'';
   const recount=()=>{count.textContent='عدد الأنواع المسجلة: '+new Set(input.value.split(/[,،\n]/).map(t=>t.trim()).filter(Boolean)).size;};
   if(key==='types'){field.after(count);recount();}
   input.oninput=()=>{record(key,input.value);if(key==='types')recount();};
  }
  return;
 }
 if(url===translatorURL){drawTranslator(article,{...s.translator},translator=>change({...s,translator}));return;}
 if(url.startsWith(shopURL)){drawShop(article,url,s.shop||{},next=>{change({...s,shop:next});draw();},go);return;}
 if(url.startsWith(HOME)){let q='';try{q=decodeURIComponent((url.split('?q=')[1]||''));}catch{}txt('h3','البحث في المكتبة التعليمية');if(!q&&task==='count-article-links')btn(article,'فتح مجلّة الصف',()=>go(linkPage));if(!q)btn(article,'بحث الفيديوهات التدريبية',()=>go(videoURL));if(!q)btn(article,'بحث الصور التدريبية',()=>go(imageURL));if(!q)btn(article,'استكشاف المنصة الجيومكانية',()=>go(geoURL));if(!q)btn(article,'فتح المترجم التدريبي',()=>go(translatorURL));if(!q)btn(article,'فتح المتجر التدريبي',()=>go(shopURL));const f=document.createElement('form'),input=document.createElement('input');input.placeholder='اكتب كلمات البحث';input.setAttribute('aria-label','كلمات البحث');input.value=q;
 const suggestions=document.createElement('datalist');suggestions.id='wb-search-suggestions';input.setAttribute('list',suggestions.id);
 input.oninput=()=>{suggestions.replaceChildren();for(const item of search(input.value).slice(0,8))suggestions.append(new Option(item.title));};
 f.append(input,suggestions);const sub=document.createElement('button');sub.textContent='بحث';f.append(sub);f.onsubmit=e=>{e.preventDefault();if(input.value.trim())go(HOME+'?q='+encodeURIComponent(input.value.trim()));};article.append(f);if(q){
 const answer=calculate(q)??translate(q);
 if(answer!==null)txt('p','النتيجة · '+answer);
 const results=search(q);txt('p',results.length+' نتائج');results.forEach(p=>{btn(article,p.title+' · '+p.publisher,()=>{
   if(p.study){const record=s.studies?.[p.study]||{};change({...s,studies:{...s.studies,[p.study]:{...record,query:q,opened:record.query===q&&record.opened}}});}
   go(p.url);
 }).className='result';txt('small',p.url).className='site-source';});}return;}
 const page=pages.find(p=>p.url===url);if(!page){txt('p','هذا العنوان خارج مكتبة التدريب. استخدم البحث للعثور على صفحة متاحة.');return;}
 txt('h3',page.title);txt('small',page.publisher);txt('p',page.text);
 if(page.study){renderStudy(article,studies.find(item=>item.id===page.study),s.studies?.[page.study],record=>change({...s,studies:{...s.studies,[page.study]:record}}));return;}
 btn(article,'نسخ مقتطف',()=>{clip=window.getSelection()?.toString().trim()||page.text;status('نُسخ المقتطف.');});btn(article,'إدراج عنوان المصدر',()=>{$('[data-source]').value=page.url;change({...s,source:page.url});});for(const i of page.links||[])btn(article,pages[i].title,()=>go(pages[i].url));}
 if(task==='keyword-counts'){
  const table=document.createElement('table'),head=table.createTHead().insertRow();
  for(const title of ['كلمات البحث','توقعي','عدد النتائج المحلية']){const th=document.createElement('th');th.textContent=title;head.append(th);}
  const body=table.createTBody();trafficQueries.forEach((q,i)=>{const row=body.insertRow();row.insertCell().textContent=q;
   for(const [key,title] of [['predicted','توقعي'],['observed','عدد النتائج']]){const input=document.createElement('input');input.inputMode='numeric';input.maxLength=9;input.size=6;input.value=s.traffic?.[i]?.[key]??'';input.setAttribute('aria-label',title+' · '+q);
    input.oninput=()=>change({...s,traffic:{...s.traffic,[i]:{...s.traffic?.[i],[key]:input.value}}});row.insertCell().append(input);}
  });
  const discussion=document.createElement('fieldset'),legend=document.createElement('legend');legend.textContent='مناقشة نتائج البحث';discussion.append(legend);
  for(const [key,prompt] of [['comparison','ماذا تغير في النتائج عند إضافة كلمات إلى العبارة؟'],['source','من أي موقع ستبدأ بحثك، ولماذا تراه موثوقًا؟']]){
   const label=document.createElement('label'),answer=document.createElement('textarea');answer.maxLength=800;answer.value=s.trafficDiscussion?.[key]||'';
   label.append(prompt,answer);discussion.append(label);answer.oninput=()=>change({...s,trafficDiscussion:{...s.trafficDiscussion,[key]:answer.value}});
  }
  article.after(table,discussion);
 }
 if(['search-math','search-translation','internet-terms'].includes(task)){
  const questions=task==='search-math'?exercises:(task==='internet-terms'?internetTerms:vocabulary).map(pair=>pair[0]);
  const panel=document.createElement('fieldset'),legend=document.createElement('legend');
  legend.textContent='جدول النتائج';panel.append(legend);
  for(const [index,question] of questions.entries()){
   const label=document.createElement('label'),input=document.createElement('input');
   input.value=s.responses?.[index]??'';input.maxLength=80;label.dir='auto';label.append(question,input);
   input.oninput=()=>change({...s,responses:{...s.responses,[index]:input.value}});
   panel.append(label);
  }
  article.after(panel);
 }
 $('form').onsubmit=e=>{e.preventDefault();visit(address.value);};$('[data-back]').onclick=()=>{change({...s,cursor:s.cursor-1});draw();};$('[data-next]').onclick=()=>{change({...s,cursor:s.cursor+1});draw();};$('[data-home]').onclick=()=>{const home=s.homePage||HOME;change({...navigate(s,home),homeVisit:home});draw();};
 for(const [key,sel]of [['filename','[data-file]'],['source','[data-source]'],['note','[data-note]']]){const el=$(sel);el.value=s[key];el.oninput=()=>change({...s,[key]:el.value});}
 $('[data-paste]').onclick=()=>{if(!clip)return status('انسخ مقتطفًا من الصفحة أولًا.');const a=$('[data-note]');a.setRangeText(clip,a.selectionStart,a.selectionEnd,'end');change({...s,note:a.value});status('أُلصق النص.');};
 const imagePreview=document.createElement('div');$('footer').before(imagePreview);
 function showDocumentPicture(){imagePreview.replaceChildren();const image=savedPicture(s.documentPicture);if(!image)return;
  const img=document.createElement('img');img.src=image.url;img.alt=image.title;img.width=160;imagePreview.append(img);
  btn(imagePreview,'إزالة الصورة',()=>{change({...s,documentPicture:null});showDocumentPicture();});
 }
 showDocumentPicture();
 btn($('footer'),'إدراج آخر صورة محفوظة',()=>{
  const receipt=s.imageSearch?.saved;if(!savedPicture(receipt))return status('احفظ صورة من نتائج البحث أولًا.');
  change({...s,documentPicture:structuredClone(receipt)});showDocumentPicture();
 });
 btn($('footer'),'تنزيل المستند المحفوظ',()=>{const doc=s.saved;if(!doc?.filename)return status('احفظ المستند أولًا.');
  const image=savedPicture(doc.picture);let blob,extension;
  if(image){
   const file=document.implementation.createHTMLDocument(doc.filename);file.documentElement.lang='ar';file.documentElement.dir='rtl';const meta=file.createElement('meta');meta.charset='utf-8';file.head.prepend(meta);
   for(const value of [doc.note,doc.source]){const p=file.createElement('p');p.textContent=value;p.style.whiteSpace='pre-wrap';file.body.append(p);}
   const img=file.createElement('img');img.alt=image.title;img.src=image.url;file.body.append(img);blob=new Blob(['<!doctype html>',file.documentElement.outerHTML],{type:'text/html;charset=utf-8'});extension='.html';
  }else{blob=new Blob(['\uFEFF',doc.note,'\n\n',doc.source],{type:'text/plain;charset=utf-8'});extension='.txt';}
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=doc.filename.replace(/[\/\\]/g,'_')+extension;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
 });
 $('[data-save]').onclick=()=>{if(!s.filename.trim())return status('اكتب اسم الملف أولًا.');change(save(s));status('حُفظ المستند باسم '+s.filename);};draw();
}
