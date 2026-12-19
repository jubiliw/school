import {el,button,field} from '../office-common/ui.mjs';
export function mountDiscussion(container,request){
 const pane=el('details'),summary=el('summary','نقاش الواجب مع زملاء الفصل'),list=el('ol'),draft=el('textarea'),status=el('output');
 draft.maxLength=1200;let timer,closed=false,busy=false,loading=false,pending=null;
 async function refresh(){
  if(loading||closed||!pane.open)return;loading=true;
  try{const {messages}=await request();if(!closed){list.replaceChildren(...messages.map(m=>el('li',(m.mine?'أنت':'زميل في الفصل')+' · '+m.body)));}}
  catch(e){if(!closed)status.textContent=e.message;}
  finally{loading=false;}
 }
 async function send(){
  const body=draft.value.trim();if(!body||busy)return;
  busy=true;draft.readOnly=true;sendButton.disabled=true;
  if(pending?.body!==body)pending={body,messageId:crypto.randomUUID()};
  try{await request('POST',pending);if(closed)return;pending=null;draft.value='';status.textContent='وصلت مساهمتك إلى نقاش الواجب.';await refresh();}
  catch(e){if(!closed)status.textContent=e.message;}
  finally{busy=false;draft.readOnly=false;sendButton.disabled=false;}
 }
 const sendButton=button('إرسال للفصل',send);
 pane.append(summary,list,field('مساهمة يراها زملاؤك في هذا الواجب',draft),sendButton,status);container.append(pane);
 pane.ontoggle=()=>{clearInterval(timer);if(pane.open&&!closed){refresh();timer=setInterval(refresh,12000);}};
 return ()=>{closed=true;clearInterval(timer);pane.remove();};
}
