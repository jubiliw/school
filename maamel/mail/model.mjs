import {verifyAttachment} from '../diagram/pdf.mjs';
import {grade as gradeDiagram} from '../diagram/model.mjs';
export const accounts=['student','team1','team2','team3','team4','teacher'].map(k=>k+'@class.test');
export const tasks=[
 {id:'rename-project-folder',page:211,title:'إعادة تسمية مجلد المشروع',instructions:'أنشئ مجلدًا باسم تدريب وانقل إليه رسالة مسابقة الروبوت من الوارد. افتح المجلد وغيّر اسمه إلى مشروع الروبوت. تحقق من بقاء الرسالة داخله.'},
 {id:'flagged-mail',page:212,title:'عرض الرسائل المعلّمة',instructions:'ضع علامة متابعة على رسالة موعد تدريب الفريق، ثم اختر تصفية الرسائل المعلّمة في الوارد وافتح الرسالة من النتائج.'},
 {id:'trip-inbox',page:205,title:'معالجة البريد بعد العودة من رحلة',instructions:'افتح صندوق بريد الطالب. رد على منسق مسابقة الروبوت، وانقل الرسالة المزعجة إلى مجلد البريد غير المرغوب فيه، ثم اقترح موعدًا للتمرين باستخدام الرد على الكل في محادثة الفريق.'},
 {id:'environment-invite',title:'دعوة لمشاهدة الملصق البيئي',page:228,instructions:'اعمل ضمن فريق التواصل الإلكتروني. اكتب دعوة تذكر موضوع ملصق فريقك ووقت عرضه أو مكانه. أرسلها إلى أحد زملائك داخل بريد المعمل. يناقش الصف بعد العرض الفرق بين التواصل الإلكتروني والورقي.'},
 {id:'send-analysis',title:'إرسال مخطط تحليل التطبيق',page:109,instructions:'أرفق ملف PDF الذي صدّرته من معمل المخططات وأرسل الرسالة إلى teacher@class.test في بريد التدريب.'},
 {id:'places-album',title:'ألبوم الأماكن المفضلة',page:206,instructions:'أدرج ثلاث صور لأماكنك المفضلة مع شرح. أرسل داخل المعمل إلى team1 مع نسخة إلى بقية الزملاء ونسخة مخفية للمعلم، بعنوان الأماكن المفضلة.'},
 {id:'security-team',title:'رسالة فريق الأمن الرقمي',page:207,instructions:'نظّم رسالة فيها تحية وموضوع وتوقيع. اطلب معلومات عن الأمن الرقمي وأضف مجموعة الفريق في النسخة والمعلم في النسخة المخفية. افتح رد الفريق ثم اشكرهم.'},
 {id:'robot-dates',title:'مواعيد عرض مشروع الروبوت',page:217,instructions:'أضف جهات اتصال تجريبية وصنّفها في قائمتي العائلة والأصدقاء، ونظّم أربعة أيام في التقويم. أنشئ مجلد المشروع واحفظ فيه رسالة واردة. أرسل إعلان المواعيد إلى القائمتين بنسخة مخفية.'}
];
export const draft=()=>({to:'',cc:'',bcc:'',subject:'',body:'',photos:[]});
export function initial(task){
 const state={account:accounts[0],mail:[],contacts:{},events:{},folders:{},drafts:{}};
 if(['trip-inbox','rename-project-folder','flagged-mail'].includes(task?.id||task)){
  const samples=[
   ['robot-entry',accounts[5],[],'مسابقة الروبوت','هل ترغب في المشاركة في مسابقة المدرسة؟'],
   ['unwanted',accounts[3],[],'إعلان غير مرغوب فيه','إعلان تدريبي متكرر.'],
   ['practice-time',accounts[1],[accounts[2]],'موعد تدريب الفريق','ما الموعد الذي تقترحه للتدريب القادم؟']
  ];
  state.mail=samples.map(([id,from,cc,subject,body])=>({id,from,cc,subject,body,to:[accounts[0]],owner:accounts[0],folder:'الوارد',photos:[]}));
 }
 return state;
}
export const addresses=value=>[...new Set(String(value||'').toLowerCase().split(/[;,،\s]+/).filter(Boolean))];
export const contactLists=['العائلة','الأصدقاء'];
export function includeList(d,contacts,list){
 const members=contacts.filter(c=>c.list===list).map(c=>c.address);
 d.bcc=[...new Set([...addresses(d.bcc),...members])].join(', ');
}
export function deliver(s,d,id){
 const [to,cc,bcc]=[d.to,d.cc,d.bcc].map(addresses);
 if(!(to.length+cc.length+bcc.length)||!d.subject?.trim()||![...to,...cc,...bcc].every(a=>accounts.includes(a)))throw Error('حدد مستلمًا من عناوين المعمل واكتب الموضوع.');
 const base={id,from:s.account,to,cc,subject:d.subject.trim(),body:d.body||'',photos:d.photos||[],attachment:d.attachment||null,parent:d.parent||null};
 s.mail.push({...base,owner:s.account,folder:'المرسلة',bcc});
 for(const a of new Set([...to,...cc,...bcc]))s.mail.push({...base,owner:a,folder:'الوارد'});
 delete s.drafts[s.account];return base;
}
export function grade(s,id){
 const owner=accounts[0],mail=Array.isArray(s?.mail)?s.mail:[],sent=mail.filter(m=>m.owner===owner&&m.from===owner&&Array.isArray(m.bcc));
 if((id?.id||id)==='rename-project-folder'){
  const renamed=s?.lastFolderRename?.[owner],message=mail.find(m=>m.owner===owner&&m.id==='robot-entry');
  const checks=[renamed?.from==='تدريب'&&renamed?.to==='مشروع الروبوت',s?.folders?.[owner]?.includes('مشروع الروبوت')&&message?.folder==='مشروع الروبوت'];
  return {score:checks.filter(Boolean).length*50,feedback:'راجع الاسم السابق والجديد ومكان رسالة المسابقة.'};
 }
 if((id?.id||id)==='flagged-mail'){
  const marked=mail.some(m=>m.owner===owner&&m.folder==='الوارد'&&m.id==='practice-time'&&m.flag);
  return {score:marked?(s?.openedFlagged?.[owner]==='practice-time'?100:50):0,feedback:'علّم رسالة موعد التدريب ثم افتحها من نتائج تصفية الوارد.'};
 }
 if((id?.id||id)==='trip-inbox'){
  const replied=(parent,recipients)=>sent.some(m=>m.parent===parent&&m.body?.trim()&&recipients.every(a=>m.to?.includes(a)&&mail.some(copy=>copy.id===m.id&&copy.owner===a)));
  const checks=[replied('robot-entry',[accounts[5]]),mail.some(m=>m.owner===owner&&m.id==='unwanted'&&m.folder==='البريد غير المرغوب فيه'),replied('practice-time',[accounts[1],accounts[2]])];
  return {score:Math.round(checks.filter(Boolean).length*100/3),feedback:'راجع وصول رد المسابقة ورد الفريق إلى المستلمين ونقل الإعلان إلى البريد غير المرغوب فيه.'};
 }
 if((id?.id||id)==='environment-invite'){
  const scores=sent.map(m=>{
   const recipients=[...(m.to||[]),...(m.cc||[]),...(m.bcc||[])];
   const delivered=accounts.slice(1,5).some(a=>recipients.includes(a)&&mail.some(copy=>copy.owner===a&&copy.id===m.id&&copy.from===owner));
   return delivered?(m.subject.trim()&&m.body.trim()?100:50):0;
  });
  return {score:Math.max(0,...scores),feedback:'تُفحص الدعوة ووصولها لصندوق زميل. يراجع المعلم موضوعها وتفاصيل العرض.'};
 }
 if((id?.id||id)==='send-analysis'){
  let best=0;for(const m of sent){
   if(!m.to?.includes(accounts[5])||!m.attachment)continue;
   const received=mail.some(e=>e.id===m.id&&e.owner===accounts[5]&&e.attachment?.data===m.attachment.data);
   try{if(!received||m.attachment.data.length>200000)continue;const project=verifyAttachment(Uint8Array.from(atob(m.attachment.data),c=>c.charCodeAt(0)));
    best=Math.max(best,Math.round(40+0.6*gradeDiagram(project,'nutrition-analysis').score));}catch{}
  }return {score:best,feedback:best===100?'وصل المخطط المطلوب إلى صندوق المعلم التدريبي.':'أرسل مخطط تحليل التطبيق بصيغة PDF إلى صندوق المعلم التدريبي وراجع محتواه.'};
 }
 let checks=[];
 if(id==='places-album'||id==='security-team'){
  const candidates=sent.map(m=>id==='places-album'?[m.subject?.replace(/أ/g,'ا').includes('الاماكن المفضلة'),m.photos?.filter(p=>/^data:image\/jpeg;base64,/.test(p.data)).length>=3,m.body?.trim().length>0,m.to?.includes(accounts[1])&&accounts.slice(2,5).every(a=>m.cc?.includes(a)),m.bcc.includes(accounts[5])]:[m.subject?.trim().length>0,m.body?.split('\n').filter(x=>x.trim()).length>=3,m.cc?.length>0,m.bcc.includes(accounts[5]),sent.some(r=>r.parent&&mail.some(incoming=>incoming.owner===owner&&incoming.from!==owner&&incoming.id===r.parent&&incoming.parent===m.id))]);
  checks=candidates.sort((a,b)=>b.filter(Boolean).length-a.filter(Boolean).length)[0]||Array(5).fill(false);
 }else checks=[(s?.contacts?.[owner]||[]).length>=2,new Set((s?.events?.[owner]||[]).map(e=>e.date)).size>=4,s?.folders?.[owner]?.includes('المشروع'),mail.some(m=>m.owner===owner&&m.from!==owner&&m.folder==='المشروع'),sent.some(m=>m.body?.trim()&&contactLists.every(list=>{const members=(s.contacts?.[owner]||[]).filter(c=>c.list===list);return members.length&&members.every(c=>m.bcc.includes(c.address)&&!m.to.includes(c.address)&&!m.cc.includes(c.address));}))];
 return {score:20*checks.filter(Boolean).length,feedback:'تُفحص الرسائل المحفوظة وعناوين النسخ وعناصر النشاط. يراجع المعلم نص الرسالة ومناسبة الصور والمواعيد.'};
}
