import {meetingPane,calendarPane} from './meeting.mjs';
import {initial,peers,questions,connect,send,makeGroup,blockRequest,presenceOptions} from './model.mjs';
export function mount(host,state,onChange){
 let s={...initial(),...state},mode='chat',call=null,screen=null,screenRequest=0;
 function stopScreen(){screenRequest++;screen?.getTracks().forEach(t=>t.stop());screen=null;}
 const root=document.createElement('section');root.className='mx-teams';root.dir='rtl';
 root.innerHTML='<style>.mx-teams{background:#faf9ff;color:#252538;border:1px solid #cbc9d8;border-radius:10px;overflow:hidden}.mx-teams header{background:#504880;color:white;padding:12px}.mx-teams nav,.mx-teams footer{display:flex;gap:8px;flex-wrap:wrap;padding:8px}.mx-teams article{padding:14px;min-height:230px}.mx-teams textarea{display:block;width:100%;margin-block:6px}.mx-teams aside{background:#eeedf8;padding:10px}.mx-teams button{min-height:38px}.mx-teams ol{max-height:240px;overflow:auto}</style><header>مساحة التواصل · حساب تدريبي</header><nav></nav><aside></aside><article></article>';
 host.replaceChildren(root);
 const nav=root.querySelector('nav'),side=root.querySelector('aside'),area=root.querySelector('article');
 function node(parent,tag,value){const n=document.createElement(tag);n.textContent=value??'';parent.append(n);return n;}
 function button(parent,label,fn){const b=node(parent,'button',label);b.type='button';b.onclick=fn;return b;}
 function save(next){s=next;onChange(s);}
 function change(next){save(next);draw();}
 function page(name){mode=name;draw();}
 for(const [name,label] of [['chat','الدردشة'],['meeting','الاجتماعات'],['calendar','التقويم'],['new','محادثة جديدة'],['group','محادثة جماعية'],['requests','الطلبات'],['notes','دفتر الإجابات']])button(nav,label,()=>page(name));
 function draw(){
 if(mode!=='meeting'||s.meeting?.ended)stopScreen();
 side.replaceChildren();area.replaceChildren();
 const presence=node(side,'select');presence.setAttribute('aria-label','حالة الاتصال');
 for(const v of presenceOptions)node(presence,'option',v);presence.value=s.presence;presence.onchange=()=>save({...s,presence:presence.value});
 const title=id=>s.threads[id]?.name||peers.find(p=>p.id===id)?.name;
 if(call){
  node(area,'h3',(call.video?'مكالمة فيديو':'مكالمة صوتية')+' تدريبية · '+title(call.id));
  button(area,call.muted?'تشغيل الميكروفون':'كتم الميكروفون',()=>{call.muted=!call.muted;draw();});
  button(area,call.video?'إيقاف الكاميرا':'تشغيل الكاميرا',()=>{call.video=!call.video;draw();});
  button(area,'إنهاء المكالمة',()=>{const record={...call};call=null;change({...s,calls:[...s.calls,record].slice(-20)});});return;
 }
 for(const id of Object.keys(s.threads))button(side,title(id),()=>{mode='chat';change({...s,selected:id});});
 if(mode==='calendar'){calendarPane(area,s.calendar||[],peers,calendar=>change({...s,calendar}));return;}
 if(mode==='meeting'){meetingPane(area,s.meeting,peers,(meeting,render=true)=>{save({...s,meeting:structuredClone(meeting)});if(render)draw();});
  if(s.meeting&&!s.meeting.ended&&navigator.mediaDevices?.getDisplayMedia){
   const status=node(area,'output');if(screen){const video=node(area,'video');video.autoplay=true;video.muted=true;video.playsInline=true;video.style.maxWidth='100%';video.srcObject=screen;button(area,'إيقاف معاينة الشاشة',()=>{stopScreen();draw();});}
   else button(area,'معاينة نافذة من جهازي محليًا',async()=>{const request=++screenRequest;try{
    const stream=await navigator.mediaDevices.getDisplayMedia({video:true,audio:false});
    if(request!==screenRequest||!root.isConnected||s.meeting?.ended){stream.getTracks().forEach(t=>t.stop());return;}
    screen=stream;screen.getVideoTracks()[0].onended=()=>{if(screen===stream){stopScreen();draw();}};draw();
   }catch{status.textContent='تعذرت معاينة الشاشة. يمكنك مشاركة نافذة العرض التدريبية.';}});
  }
  return;}
 if(mode==='group'){
  node(area,'h3','محادثة جماعية جديدة');const form=node(area,'form'),label=node(form,'label','اسم المجموعة'),name=node(label,'input');name.required=true;name.maxLength=80;
  const members=peers.map(p=>{const label=node(form,'label',p.name),box=node(label,'input');box.type='checkbox';box.value=p.id;return box;});
  node(form,'button','إنشاء المجموعة').type='submit';const status=node(form,'output');
  form.onsubmit=e=>{e.preventDefault();const next=makeGroup(s,name.value,members.filter(b=>b.checked).map(b=>b.value));if(next===s){status.textContent='أدخل اسم المجموعة وحدد مشاركين على الأقل.';return;}mode='chat';change(next);};return;
 }
 if(mode==='new'){
  node(area,'h3','إلى · دليل الفصل التدريبي');const search=node(area,'input');search.placeholder='ابحث بالاسم أو البريد';search.setAttribute('aria-label',search.placeholder);const list=node(area,'div');
  const refresh=()=>{list.replaceChildren();for(const p of peers.filter(p=>(p.name+' '+p.email).toLowerCase().includes(search.value.trim().toLowerCase())))button(list,p.name+' · '+p.email,()=>{if(s.threads[p.id]){mode='chat';change({...s,selected:p.id});}else if(s.incoming.includes(p.id)||s.blocked?.includes(p.id))page('requests');else{mode='chat';change(connect(s,p.id));}});};search.oninput=refresh;refresh();return;
 }
 if(mode==='requests'){
  node(area,'h3','طلبات المحادثة');
  for(const id of s.incoming){
   const name=peers.find(p=>p.id===id)?.name;
   button(area,'قبول · '+name,()=>{mode='chat';change(connect(s,id,true));});
   button(area,'حظر · '+name,()=>change(blockRequest(s,id,true)));
  }
  if(!s.incoming.length)node(area,'p','لا توجد طلبات معلقة');
  if(s.blocked?.length)node(area,'h4','جهات محظورة');
  for(const id of s.blocked??[])button(area,'إلغاء حظر · '+peers.find(p=>p.id===id)?.name,()=>change(blockRequest(s,id,false)));
  return;
 }
 if(mode==='notes'){questions.forEach((q,i)=>{const label=node(area,'label',q),input=node(label,'textarea');input.maxLength=1000;input.value=s.answers[i]||'';input.oninput=()=>{const answers=[...s.answers];answers[i]=input.value;save({...s,answers});};});return;}
 const thread=s.threads[s.selected];if(!thread){node(area,'p','اختر محادثة جديدة أو افتح طلبات المحادثة.');return;}
 node(area,'h3',title(s.selected));
 if(thread.members){
  const update=patch=>change({...s,threads:{...s.threads,[s.selected]:{...thread,...patch}}});
  node(area,'p',peers.filter(p=>thread.members.includes(p.id)).map(p=>p.name).join('، '));
  for(const p of peers.filter(p=>!thread.members.includes(p.id)))button(area,'إضافة '+p.name,()=>update({members:[...thread.members,p.id]}));
  const name=node(area,'input');name.value=thread.name;name.maxLength=80;name.setAttribute('aria-label','اسم المجموعة');
  button(area,'تغيير الاسم',()=>{if(name.value.trim())update({name:name.value.trim()});});
  button(area,thread.muted?'تشغيل الإشعارات':'تجاهل الإشعارات',()=>update({muted:!thread.muted}));
 }
 for(const [video,label] of [[false,'اتصال صوتي'],[true,'اتصال فيديو']])button(area,label,()=>{call={id:s.selected,startedVideo:video,video,muted:false};draw();});
 const history=node(area,'ol');for(const m of thread.messages)node(history,'li',(m.author==='me'?'أنت':'المجموعة التدريبية')+' · '+m.body);
 const form=node(area,'form'),input=node(form,'input');input.maxLength=1200;input.required=true;input.placeholder='اكتب رسالة';input.setAttribute('aria-label',input.placeholder);node(form,'button','إرسال').type='submit';
 form.onsubmit=e=>{e.preventDefault();change(send(s,input.value));area.querySelector('form input')?.focus();};
 }
 draw();return stopScreen;
}
