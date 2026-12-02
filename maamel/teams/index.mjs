import {initial,peers,questions,connect,send} from './model.mjs';
export function mount(host,state,onChange){
 let s={...initial(),...state},mode='chat',call=null;
 const root=document.createElement('section');root.className='mx-teams';root.dir='rtl';
 root.innerHTML='<style>.mx-teams{background:#faf9ff;color:#252538;border:1px solid #cbc9d8;border-radius:10px;overflow:hidden}.mx-teams header{background:#504880;color:white;padding:12px}.mx-teams nav,.mx-teams footer{display:flex;gap:8px;flex-wrap:wrap;padding:8px}.mx-teams article{padding:14px;min-height:230px}.mx-teams textarea{display:block;width:100%;margin-block:6px}.mx-teams aside{background:#eeedf8;padding:10px}.mx-teams button{min-height:38px}.mx-teams ol{max-height:240px;overflow:auto}</style><header>مساحة التواصل · حساب تدريبي</header><nav></nav><aside></aside><article></article>';
 host.replaceChildren(root);
 const nav=root.querySelector('nav'),side=root.querySelector('aside'),area=root.querySelector('article');
 function node(parent,tag,value){const n=document.createElement(tag);n.textContent=value??'';parent.append(n);return n;}
 function button(parent,label,fn){const b=node(parent,'button',label);b.type='button';b.onclick=fn;return b;}
 function save(next){s=next;onChange(s);}
 function change(next){save(next);draw();}
 function page(name){mode=name;draw();}
 for(const [name,label] of [['chat','الدردشة'],['new','محادثة جديدة'],['requests','الطلبات'],['notes','دفتر الإجابات']])button(nav,label,()=>page(name));
 function draw(){
 side.replaceChildren();area.replaceChildren();
 if(call){
  node(area,'h3',(call.video?'مكالمة فيديو':'مكالمة صوتية')+' تدريبية · '+peers.find(p=>p.id===call.id).name);
  button(area,call.muted?'تشغيل الميكروفون':'كتم الميكروفون',()=>{call.muted=!call.muted;draw();});
  button(area,call.video?'إيقاف الكاميرا':'تشغيل الكاميرا',()=>{call.video=!call.video;draw();});
  button(area,'إنهاء المكالمة',()=>{const record={...call};call=null;change({...s,calls:[...s.calls,record].slice(-20)});});return;
 }
 for(const p of peers.filter(p=>s.threads[p.id]))button(side,p.name,()=>{mode='chat';change({...s,selected:p.id});});
 if(mode==='new'){
  node(area,'h3','إلى · دليل الفصل التدريبي');const search=node(area,'input');search.placeholder='ابحث بالاسم أو البريد';search.setAttribute('aria-label',search.placeholder);const list=node(area,'div');
  const refresh=()=>{list.replaceChildren();for(const p of peers.filter(p=>(p.name+' '+p.email).toLowerCase().includes(search.value.trim().toLowerCase())))button(list,p.name+' · '+p.email,()=>{if(s.threads[p.id]){mode='chat';change({...s,selected:p.id});}else if(s.incoming.includes(p.id))page('requests');else{mode='chat';change(connect(s,p.id));}});};search.oninput=refresh;refresh();return;
 }
 if(mode==='requests'){node(area,'h3','طلبات المحادثة');for(const id of s.incoming)button(area,'قبول · '+peers.find(p=>p.id===id).name,()=>{mode='chat';change(connect(s,id,true));});if(!s.incoming.length)node(area,'p','لا توجد طلبات معلقة');return;}
 if(mode==='notes'){questions.forEach((q,i)=>{const label=node(area,'label',q),input=node(label,'textarea');input.maxLength=1000;input.value=s.answers[i]||'';input.oninput=()=>{const answers=[...s.answers];answers[i]=input.value;save({...s,answers});};});return;}
 const thread=s.threads[s.selected];if(!thread){node(area,'p','اختر محادثة جديدة أو افتح طلبات المحادثة.');return;}
 node(area,'h3',peers.find(p=>p.id===s.selected).name);
 for(const [video,label] of [[false,'اتصال صوتي'],[true,'اتصال فيديو']])button(area,label,()=>{call={id:s.selected,video,muted:false};draw();});
 const history=node(area,'ol');for(const m of thread.messages)node(history,'li',(m.author==='me'?'أنت':'المجموعة التدريبية')+' · '+m.body);
 const form=node(area,'form'),input=node(form,'input');input.maxLength=1200;input.required=true;input.placeholder='اكتب رسالة';input.setAttribute('aria-label',input.placeholder);node(form,'button','إرسال').type='submit';
 form.onsubmit=e=>{e.preventDefault();change(send(s,input.value));area.querySelector('form input')?.focus();};
 }
 draw();
}
