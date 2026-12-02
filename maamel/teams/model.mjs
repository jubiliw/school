export const peers = [
  {id:'science', name:'مجموعة العلوم', email:'science@example.test'},
  {id:'arts', name:'مجموعة الفنون', email:'arts@example.test'},
  {id:'tech', name:'مجموعة التقنية', email:'tech@example.test'}
];
export const questions=['ماذا يمكنك أن ترسل بالرسائل الفورية؟','ما البرنامج الأكثر شيوعًا للمحادثة في رأيك؟','ما مزايا الرسالة النصية؟','ما الذي أعجبك في البرنامج؟','هل يمكنك مراسلة صديق غير متصل؟'];
export const tasks=[{id:'class-chat',title:'التواصل بين مجموعات الفصل',page:268,instructions:'استخدم دليل الفصل التجريبي لإرسال طلب محادثة، واقبل طلب مجموعة الفنون. تبادل الرسائل ودوّن إجاباتك الخمس. يمكنك تجربة مكالمة فيديو محلية.'}];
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
export function grade(s){
 const chats=peers.map(p=>s?.threads?.[p.id]).filter(Boolean);
 const outbound=chats.some(t=>t.inbound===false),incoming=s?.threads?.arts?.inbound===true;
 const sent=chats.some(t=>Array.isArray(t.messages)&&t.messages.some(m=>m?.author==='me'&&typeof m.body==='string'&&m.body.trim()));
 const score=25*Number(outbound)+25*Number(incoming)+50*Number(sent);
 return {score,feedback:[outbound?'تم إرسال طلب المحادثة.':'أرسل طلبًا من دليل الفصل.',incoming?'قُبل طلب المجموعة.':'اقبل طلب مجموعة الفنون.',sent?'حُفظت رسالتك.':'اكتب رسالة وأرسلها.', 'يراجع المعلم إجابات النقاش الخمس.'].join(' ')};
}
