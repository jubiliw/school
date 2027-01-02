import {samples,report} from './report.mjs';
import {audience} from './audience.mjs';
import {el,button,field,select} from '../office-common/ui.mjs';
import {pictureFromFile} from '../word/picture.mjs';
import {initial,snapshot} from './model.mjs';
const types={text:'نص',logo:'شعار',poster:'ملصق',product:'صورة منتج'},templates={products:'مجموعة منتجات',seasonal:'عرض موسمي',invite:'دعوة إلى حدث',news:'نشرة إخبارية',offer:'إعلان خصم'};
export function mount(host,input,change,task){
 const s=structuredClone(input||initial());let view='edit';const root=el('section'),head=el('nav'),body=el('section'),msg=el('output');root.dir='rtl';
 function save(){change(structuredClone(s));}
 function add(type){if(s.blocks.length>=18)return;s.blocks.push({type,value:''});save();draw();}
 function preview(doc){
  const card=el('article');card.style.cssText='width:min(100%,38rem);margin:1rem auto;border:1px solid #bbc9c8;padding:1.2rem;box-sizing:border-box';card.style.borderTop='6px solid '+doc.accent;
  card.append(el('h3',doc.subject));for(const b of doc.blocks){if(b.type==='text'){const p=el('p',b.value);p.style.whiteSpace='pre-wrap';card.append(p);}else if(/^data:image\/jpeg;base64,/.test(b.value)){const img=el('img');img.src=b.value;img.alt=types[b.type];img.style.cssText='display:block;height:auto;max-width:100%;width:'+(b.type==='logo'?'6rem':'100%');card.append(img);}}
  return card;
 }
 function draw(){
  body.replaceChildren();
  if(view==='reports'){
   const answers=s.clickReport||={};body.append(el('h3','تقارير حملات تدريبية'));
   for(const [key,sample] of Object.entries(samples)){
    const data=report(sample),panel=el('fieldset'),answer=el('input');
    panel.append(el('legend',sample.name),el('p','رسائل وصلت: '+data.delivered+' · إجمالي النقرات: '+data.events+' · أشخاص نقروا: '+data.people));
    answer.type='number';answer.min=0;answer.max=100;answer.step='any';answer.value=answers[key]??'';
    answer.oninput=()=>{answers[key]=answer.value;save();};panel.append(field('نسبة الأشخاص الذين نقروا من المستلمين (%)',answer));body.append(panel);
   }
   const best=select('أعلى نسبة نقر',[['','اختر الحملة'],...Object.entries(samples).map(([key,sample])=>[key,sample.name])],v=>{answers.best=v;save();});
   best.value=answers.best||'';body.append(field('أعلى نسبة نقر',best));return;
  }
  if(view==='audience'){audience(body,s,save,draw);return;}if(view==='inbox'){if(s.delivery)body.append(el('p','إلى '+s.delivery.to),preview(s.delivery.message));else body.append(el('p','صندوق الاختبار فارغ'));return;}
  if(view==='preview'){body.append(preview(snapshot(s)));if(['launch-newsletter','catalog-template','discount-period'].includes(task)){s.previewed=JSON.stringify(snapshot(s));save();}return;}
  const template=select('القالب',[['','اختر قالبًا'],...Object.entries(templates)],v=>{
   s.template=v;if(v&&!s.blocks.length)s.blocks=(v==='news'?['text','poster'] :v==='invite'?['logo','text','poster']:['logo','poster','text']).map(type=>({type,value:''}));save();draw();
  });template.value=s.template;
  if(['launch-newsletter','catalog-template'].includes(task)){const reason=el('textarea');reason.maxLength=500;reason.value=s.templateReason||'';reason.oninput=()=>{s.templateReason=reason.value;save();};body.append(field('مبرر اختيار القالب',reason));}
  const subject=el('input');subject.maxLength=140;subject.value=s.subject;subject.oninput=()=>{s.subject=subject.value;save();};
  const accent=el('input');accent.type='color';accent.value=s.accent;accent.oninput=()=>{s.accent=accent.value;save();};
  body.append(field('تصميم الرسالة',template),field('العنوان',subject),field('لون القالب',accent));
  for(const [i,b] of s.blocks.entries()){const box=el('fieldset');box.append(el('legend',types[b.type]));
   if(b.type==='text'){const n=el('textarea');n.rows=3;n.maxLength=1800;n.value=b.value;n.setAttribute('aria-label','نص الدعوة');n.oninput=()=>{b.value=n.value;save();};box.append(n);}
   else{if(b.value){const img=el('img');img.src=b.value;img.alt=types[b.type];img.width=80;box.append(img);}const n=el('input');n.type='file';n.accept='image/png,image/jpeg,image/webp';n.onchange=async()=>{try{if(!n.files[0])return;const p=await pictureFromFile(n.files[0]);if(!host.contains(n))return;if(JSON.stringify(s.blocks).length-b.value.length+p.src.length>215000)throw Error('اختر صورة أصغر');b.value=p.src;save();draw();}catch(e){msg.textContent=e.message;}};box.append(field('صورة من الجهاز',n));}
   for(const [title,offset] of [['رفع',-1],['خفض',1]]){const j=i+offset,m=button(title,()=>{[s.blocks[i],s.blocks[j]]=[s.blocks[j],s.blocks[i]];save();draw();});m.disabled=j<0||j>=s.blocks.length;box.append(m);}
   box.append(button('حذف الكتلة',()=>{s.blocks.splice(i,1);save();draw();}));body.append(box);
  }
  for(const [type,label] of Object.entries(types))body.append(button('إضافة '+label,()=>add(type)));
  const to=select('المستلم التدريبي',[['متجر التدريب','متجر التدريب'],['فريق المؤتمر','فريق المؤتمر']],()=>{});body.append(field('صندوق المستلم',to),button('إرسال نسخة اختبار',()=>{
   if(!s.subject.trim()||!s.blocks.some(b=>b.value.trim())){msg.textContent='أضف عنوانًا ومحتوى للرسالة';return;}
   s.delivery={to:to.value,message:snapshot(s)};save();view='inbox';draw();
  }));
 }
 for(const [v,title] of [['audience','جهات الاتصال'],['edit','تحرير الحملة'],['preview','معاينة'],['inbox','صندوق الاختبار'],['reports','تقارير التدريب']])head.append(button(title,()=>{view=v;msg.textContent='';draw();}));
 root.append(el('h2','حملات البريد الإلكتروني'),head,body,msg);host.replaceChildren(root);draw();
}
