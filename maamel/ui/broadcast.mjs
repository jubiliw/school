import {el,button} from '../office-common/ui.mjs';

export function mountBroadcast(container,request,meeting,editable){
 const pane=el('details'),list=el('section'),notice=el('output');
 let version=0,timer,loading=false,sending=false,ready=false,closed=false;
 async function refresh(){
  if(closed||loading||sending)return;
  loading=true;
  try{
   const {streams}=await request('GET');
   if(closed)return;
   version=streams.find(stream=>stream.mine)?.version||0;
   list.replaceChildren();
   for(const stream of streams){
    const card=el('article');
    card.append(el('small',stream.mine?'عرضك':'عرض زميل'),el('h4',stream.title),el('p',stream.body));
    list.append(card);
   }
   if(!streams.length)list.append(el('p','لم يبدأ أحد البث بعد.'));
   ready=true;
  }catch(error){ready=false;notice.textContent=error.message;}
  finally{loading=false;}
 }
 async function share(){
  if(sending)return;
  if(!editable()){notice.textContent='الواجب مغلق للتحرير.';return;}
  if(loading||!ready){notice.textContent='انتظر اكتمال تحديث قائمة العروض ثم أعد الإرسال.';await refresh();return;}
  const session=meeting(),card=session?.deck?.cards[session.deck.index];
  if(!card||session.ended){notice.textContent='افتح عرض الشرائح في اجتماع نشط أولًا.';return;}
  sending=true;
  try{
   const saved=await request('PUT',{title:card.title||'شريحة '+(session.deck.index+1),body:card.text,version});
   version=saved.version;notice.textContent='ظهرت الشريحة لزملائك في هذا الواجب.';
  }catch(error){notice.textContent=error.message;}
  finally{sending=false;await refresh();}
 }
 pane.append(el('summary','بث الفصل'),button('بث الشريحة الحالية لزملائي',share),button('تحديث العروض',refresh),notice,list);
 container.append(pane);
 pane.ontoggle=()=>{clearInterval(timer);if(pane.open&&!closed){refresh();timer=setInterval(refresh,5000);}};
 return ()=>{closed=true;clearInterval(timer);pane.remove();};
}
