export const peers = [
  {id:'science', name:'مجموعة العلوم', email:'science@example.test'},
  {id:'arts', name:'مجموعة الفنون', email:'arts@example.test'},
  {id:'tech', name:'مجموعة التقنية', email:'tech@example.test'}
];
export const questions=['ماذا يمكنك أن ترسل بالرسائل الفورية؟','ما البرنامج الأكثر شيوعًا للمحادثة في رأيك؟','ما مزايا الرسالة النصية؟','ما الذي أعجبك في البرنامج؟','هل يمكنك مراسلة صديق غير متصل؟'];
export const tasks=[
 {"id": "presentation-session", "page": 98, "title": "عرض الفريق وإيقاف التقديم", "instructions": "ابدأ اجتماعًا داخل المعمل وادع مجموعتين. استورد ملف الشرائح النصية الذي صدّرته من معمل العروض. قدّم شريحتين، واكتب في دردشة الاجتماع ردًا على سؤال، ثم أوقف تقديم الشرائح."},{id:'class-chat',title:'التواصل بين مجموعات الفصل',page:268,instructions:'استخدم دليل الفصل التجريبي لإرسال طلب محادثة، واقبل طلب مجموعة الفنون. تبادل الرسائل ودوّن إجاباتك الخمس. يمكنك تجربة مكالمة فيديو محلية.'}];
tasks.push(
 {id:'class-broadcast',page:96,title:'بث شريحة إلى أجهزة الفصل',instructions:'استورد عرضًا نصيًا من معمل العروض داخل الاجتماع وادع مجموعة ثم جرّب الانتقال بين شريحتين. في الواجب افتح بث الفصل وأرسل الشريحة الحالية ثم انتقل للتالية وأرسلها ليراها زملاؤك.'},
 {id:'present-deck',title:'تقديم الشرائح داخل الاجتماع',page:95,instructions:'جهّز شريحتين نصيتين في معمل العروض وصدّرهما من تبويب عرض الشرائح. ابدأ اجتماعًا تدريبيًا وادع مجموعة، ثم افتح الملف داخل الاجتماع وانتقل إلى الشريحة التالية.'},
 {id:'schedule-session',title:'جدولة اجتماع في التقويم',page:84,instructions:'من التقويم اختر موعدًا مستقبليًا لاجتماع فريقك، واكتب موضوعه وحدّد وقت النهاية وادع مجموعتين ثم احفظ الموعد.'},
 {id:'invite-session',title:'دعوة مشاركين وتغيير الخلفية',page:82,instructions:'ابدأ اجتماعًا بعنوان تختاره، وغيّر الخلفية ثم أضف مجموعتي العلوم والفنون. راجع قائمة الحضور.'},
 {id:'share-window',title:'مشاركة نافذة أثناء الاجتماع',page:83,instructions:'ابدأ اجتماعًا واكتب محتوى نافذة عرض تدريبية. شارك النافذة ثم أوقف مشاركتها قبل إنهاء الاجتماع.'},
 {id:'request-block',title:'إدارة طلب محادثة',page:259,instructions:'افتح الطلبات واحظر طلب مجموعة الفنون التجريبي. يمكنك مراجعة القائمة والتراجع عن الحظر.'},
 {id:'presence',title:'تعيين حالة الاتصال',page:263,instructions:'غيّر حالتك إلى «ممنوع الإزعاج» عند الاستعداد لعرض الشاشة.'},
 {id:'video-call',title:'أدوات مكالمة الفيديو',page:264,instructions:'افتح محادثة وابدأ اتصال فيديو محليًا. اكتم الميكروفون وأوقف الكاميرا ثم أنهِ الاتصال.'});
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
export function blockRequest(s,id,blocked){
 const blockedIds=s.blocked??[];
 if(!peers.some(p=>p.id===id)||s.threads[id])return s;
 if(blocked&&s.incoming.includes(id))return {...s,incoming:s.incoming.filter(k=>k!==id),blocked:[...new Set([...blockedIds,id])]};
 if(!blocked&&blockedIds.includes(id))return {...s,blocked:blockedIds.filter(k=>k!==id),incoming:[...new Set([...s.incoming,id])]};
 return s;
}
export function connect(s,id,inbound=false){
 if(s.blocked?.includes(id)||!peers.some(p=>p.id===id)||s.threads[id]||inbound!==s.incoming.includes(id))return s;
 return {...s,selected:id,incoming:s.incoming.filter(x=>x!==id),threads:{...s.threads,[id]:{inbound,messages:[]}}};
}
export function send(s,body){
 const t=s.threads[s.selected],value=String(body).trim().slice(0,1200);
 if(!t||!value)return s;
 const messages=[...t.messages,{author:'me',body:value},{author:'peer',body:'وصلت رسالتك إلى المجموعة التدريبية.'}].slice(-100);
 return {...s,threads:{...s.threads,[s.selected]:{...t,messages}}};
}
export function grade(s,task){
 if(task==='presentation-session'){
  const m=s?.meeting,deck=m?.stoppedDeck;
  const checks=[peers.filter(p=>m?.members?.includes(p.id)).length>=2,deck?.count>=2&&deck.furthest>=1&&!m?.deck,m?.messages?.some(text=>typeof text==='string'&&text.trim())];
  return {score:Math.round(100*checks.filter(Boolean).length/checks.length),feedback:'تحقق من حضور المجموعتين والتفاعل في الدردشة وإيقاف المشاركة بعد عرض شريحتين.'};
 }
 if(task==='present-deck'||task==='class-broadcast'){
  const m=s.meeting,checks=[peers.some(p=>m?.members?.includes(p.id)),(m?.deck?.cards?.length??m?.stoppedDeck?.count)>=2,(m?.deck?.furthest??m?.stoppedDeck?.furthest)>=1];
  return {score:Math.round(100*checks.filter(Boolean).length/3),feedback:'تُراجع دعوة المجموعة وفتح العرض والتقدم فيه.'};
 }
 if(task==='schedule-session'){
  const scores=(s.calendar||[]).map(e=>[e.title?.trim(),Number.isFinite(Date.parse(e.start))&&Date.parse(e.start)>e.created&&Date.parse(e.end)>Date.parse(e.start),peers.filter(p=>e.members?.includes(p.id)).length>=2].filter(Boolean).length);
  return {score:Math.round(100*Math.max(0,...scores)/3),feedback:'يُفحص اسم الموعد ووقته ومجموعتا الدعوة.'};
 }
 if(task==='invite-session'||task==='share-window'){
  const m=s.meeting,checks=task==='invite-session'?[m?.title?.trim(),m?.background,['science','arts'].every(id=>m?.members?.includes(id))]:[m?.lastShared?.trim(),m?.sharingStopped&&!m?.sharedBoard,m?.ended===true];
  return {score:Math.round(100*checks.filter(Boolean).length/3),feedback:'تُفحص الإعدادات التي حفظتها في قاعة الاجتماع.'};
 }
 if(task==='request-block')return {score:s.blocked?.includes('arts')&&!s.incoming?.includes('arts')?100:0,feedback:'يفحص المعمل انتقال الطلب إلى قائمة المحظورين.'};
 if(task==='presence')return {score:s.presence==='ممنوع الإزعاج'?100:0,feedback:'اختر ممنوع الإزعاج عند الحاجة إلى التركيز.'};
 if(task==='video-call'){
  const calls=(s.calls??[]).filter(c=>c.startedVideo&&s.threads?.[c.id]);
  return {score:Math.max(0,...calls.map(c=>40+30*Number(c.muted===true)+30*Number(c.video===false))),feedback:'تُفحص حالة الكاميرا والميكروفون عند إنهاء مكالمة الفيديو.'};
 }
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
