export const accounts=['student','team1','team2','team3','team4','teacher'].map(k=>k+'@class.test');
export const tasks=[
 {id:'places-album',title:'ألبوم الأماكن المفضلة',page:206,instructions:'أدرج ثلاث صور لأماكنك المفضلة مع شرح. أرسل داخل المعمل إلى team1 مع نسخة إلى بقية الزملاء ونسخة مخفية للمعلم، بعنوان الأماكن المفضلة.'},
 {id:'security-team',title:'رسالة فريق الأمن الرقمي',page:207,instructions:'نظّم رسالة فيها تحية وموضوع وتوقيع. اطلب معلومات عن الأمن الرقمي وأضف مجموعة الفريق في النسخة والمعلم في النسخة المخفية. افتح رد الفريق ثم اشكرهم.'},
 {id:'robot-dates',title:'مواعيد عرض مشروع الروبوت',page:217,instructions:'أضف جهات اتصال تجريبية، ونظّم أربعة أيام في التقويم. أنشئ مجلد المشروع واحفظ فيه رسالة واردة. أرسل إعلان المواعيد مع نسخة مخفية.'}
];
export const draft=()=>({to:'',cc:'',bcc:'',subject:'',body:'',photos:[]});
export const initial=()=>({account:accounts[0],mail:[],contacts:{},events:{},folders:{},drafts:{}});
export const addresses=value=>[...new Set(String(value||'').toLowerCase().split(/[;,،\s]+/).filter(Boolean))];
export function deliver(s,d,id){
 const [to,cc,bcc]=[d.to,d.cc,d.bcc].map(addresses);
 if(!to.length||!d.subject?.trim()||![...to,...cc,...bcc].every(a=>accounts.includes(a)))throw Error('حدد مستلمًا من عناوين المعمل واكتب الموضوع.');
 const base={id,from:s.account,to,cc,subject:d.subject.trim(),body:d.body||'',photos:d.photos||[],parent:d.parent||null};
 s.mail.push({...base,owner:s.account,folder:'المرسلة',bcc});
 for(const a of new Set([...to,...cc,...bcc]))s.mail.push({...base,owner:a,folder:'الوارد'});
 delete s.drafts[s.account];return base;
}
export function grade(s,id){
 const owner=accounts[0],mail=Array.isArray(s?.mail)?s.mail:[],sent=mail.filter(m=>m.owner===owner&&m.from===owner&&Array.isArray(m.bcc));
 let checks=[];
 if(id==='places-album'||id==='security-team'){
  const candidates=sent.map(m=>id==='places-album'?[m.subject?.replace(/أ/g,'ا').includes('الاماكن المفضلة'),m.photos?.filter(p=>/^data:image\/jpeg;base64,/.test(p.data)).length>=3,m.body?.trim().length>0,m.to?.includes(accounts[1])&&accounts.slice(2,5).every(a=>m.cc?.includes(a)),m.bcc.includes(accounts[5])]:[m.subject?.trim().length>0,m.body?.split('\n').filter(x=>x.trim()).length>=3,m.cc?.length>0,m.bcc.includes(accounts[5]),sent.some(r=>r.parent&&mail.some(incoming=>incoming.owner===owner&&incoming.from!==owner&&incoming.id===r.parent&&incoming.parent===m.id))]);
  checks=candidates.sort((a,b)=>b.filter(Boolean).length-a.filter(Boolean).length)[0]||Array(5).fill(false);
 }else checks=[(s?.contacts?.[owner]||[]).length>=2,new Set((s?.events?.[owner]||[]).map(e=>e.date)).size>=4,s?.folders?.[owner]?.includes('المشروع'),mail.some(m=>m.owner===owner&&m.from!==owner&&m.folder==='المشروع'),sent.some(m=>m.bcc.length&&m.body?.trim())];
 return {score:20*checks.filter(Boolean).length,feedback:'تُفحص الرسائل المحفوظة وعناوين النسخ وعناصر النشاط. يراجع المعلم نص الرسالة ومناسبة الصور والمواعيد.'};
}
