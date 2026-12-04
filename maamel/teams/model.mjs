export const peers = [
  {id:'science', name:'مجموعة العلوم', email:'science@example.test'},
  {id:'arts', name:'مجموعة الفنون', email:'arts@example.test'},
  {id:'tech', name:'مجموعة التقنية', email:'tech@example.test'}
];
export const questions=['ماذا يمكنك أن ترسل بالرسائل الفورية؟','ما البرنامج الأكثر شيوعًا للمحادثة في رأيك؟','ما مزايا الرسالة النصية؟','ما الذي أعجبك في البرنامج؟','هل يمكنك مراسلة صديق غير متصل؟'];
export const tasks=[{id:'class-chat',title:'التواصل بين مجموعات الفصل',page:268,instructions:'استخدم دليل الفصل التجريبي لإرسال طلب محادثة، واقبل طلب مجموعة الفنون. تبادل الرسائل ودوّن إجاباتك الخمس. يمكنك تجربة مكالمة فيديو محلية.'}];
tasks.push({id:'group-chat',title:'إنشاء مجموعة وتخصيصها',page:263,instructions:'أنشئ محادثة باسم «مشروع الوحدة» تضم مجموعتين من الدليل. أرسل رسالة للمجموعة ثم أوقف إشعارات المحادثة.'});
tasks.push({id:'online-meeting',title:'إدارة اجتماع عبر الإنترنت',page:90,instructions:'أنشئ اجتماعًا بموضوع تختاره، وأضف ثلاث مجموعات تدريبية. غيّر الخلفية وجهز نافذة عرض وشارك محتواها داخل القاعة المحلية.'});
tasks.push({id:'national-day-meeting',title:'اجتماع اختيار عرض اليوم الوطني',page:91,instructions:'أنشئ اجتماعًا حول اليوم الوطني وادع المجموعات. ناقش الملفات وسجّل اختيار المجموعة قبل إنهاء الاجتماع. في الواجب تستطيع إرسال الاقتراحات إلى زملاء فصلك.'});
export const presenceOptions=['متاح','مشغول','ممنوع الإزعاج','سأعود حالًا','الظهور بالخارج','الظهور غير متصل'];
export function makeGroup(s,name,members){
 const title=name.trim().slice(0,80),ids=peers.map(p=>p.id).filter(id=>members.includes(id));
 if(!title||ids.length<2)return s;
 let n=1;while(s.threads['group-'+n])n++;
 const id='group-'+n;
 return {...s,selected:id,threads:{...s.threads,[id]:{name:title,members:ids,muted:false,messages:[]}}};
}
export function initial(){return {threads:{},selected:null,incoming:['arts'],answers:[],calls:[],presence:'متاح'};}
export function connect(s,id,inbound=false){
 if(!peers.some(p=>p.id===id)||s.threads[id]||inbound!==s.incoming.includes(id))return s;
 return {...s,selected:id,incoming:s.incoming.filter(x=>x!==id),threads:{...s.threads,[id]:{inbound,messages:[]}}};
}
export function send(s,body){
 const t=s.threads[s.selected],value=String(body).trim().slice(0,1200);
 if(!t||!value)return s;
 const messages=[...t.messages,{author:'me',body:value},{author:'peer',body:'وصلت رسالتك إلى المجموعة التدريبية.'}].slice(-100);
 return {...s,threads:{...s.threads,[s.selected]:{...t,messages}}};
}
export function grade(s,task){
 if(task==='national-day-meeting'){
  const m=s?.meeting;
  const checks=[typeof m?.title==='string'&&m.title.trim(),peers.every(p=>m?.members?.includes(p.id)),typeof m?.sharedBoard==='string'&&m.sharedBoard.trim(),m?.messages?.some(t=>typeof t==='string'&&t.trim()),m?.ended===true];
  return {score:20*checks.filter(Boolean).length,feedback:'يُفحص موضوع الاجتماع والمجموعات والمحتوى المعروض والنقاش وإنهاء الاجتماع. يراجع المعلم اختيار الملف.'};
 }
 if(task==='online-meeting'){
  const m=s?.meeting;
  const marks=[typeof m?.title==='string'&&m.title.trim(),peers.every(p=>m?.members?.includes(p.id)),['مكتبة','استوديو'].includes(m?.background),typeof m?.sharedBoard==='string'&&m.sharedBoard.trim()];
  return {score:25*marks.filter(Boolean).length,feedback:'تُقيّم تسمية الاجتماع والمشاركون والخلفية ومحتوى النافذة المعروضة.'};
 }
 if(task==='group-chat'){
  const scores=Object.values(s?.threads??{}).filter(t=>Array.isArray(t?.members)&&peers.filter(p=>t.members.includes(p.id)).length>=2).map(t=>
   40+20*Number(t.name==='مشروع الوحدة')+20*Number(t.muted===true)+20*Number(t.messages?.some(m=>m?.author==='me'&&typeof m.body==='string'&&m.body.trim())===true));
  return {score:Math.max(0,...scores),feedback:'تُقيّم عضوية المجموعة واسمها ورسالتها وإعداد إشعاراتها.'};
 }
 const chats=peers.map(p=>s?.threads?.[p.id]).filter(Boolean);
 const outbound=chats.some(t=>t.inbound===false),incoming=s?.threads?.arts?.inbound===true;
 const sent=chats.some(t=>Array.isArray(t.messages)&&t.messages.some(m=>m?.author==='me'&&typeof m.body==='string'&&m.body.trim()));
 const score=25*Number(outbound)+25*Number(incoming)+50*Number(sent);
 return {score,feedback:[outbound?'تم إرسال طلب المحادثة.':'أرسل طلبًا من دليل الفصل.',incoming?'قُبل طلب المجموعة.':'اقبل طلب مجموعة الفنون.',sent?'حُفظت رسالتك.':'اكتب رسالة وأرسلها.', 'يراجع المعلم إجابات النقاش الخمس.'].join(' ')};
}
