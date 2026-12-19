import {button,el,field,select} from '../office-common/ui.mjs';
export function meetingPane(area,m,peers,update){
 if(!m||m.ended){
  if(m){area.append(el('h3',m.title),el('p','انتهى الاجتماع التدريبي'),el('p',m.board));}
  const title=el('input');title.maxLength=100;
  area.append(field('موضوع الاجتماع',title),button('اجتماع جديد',()=>{if(title.value.trim())update({title:title.value.trim(),members:[],background:'',board:'',sharedBoard:'',messages:[],ended:false});}));return;
 }
 const patch=data=>update({...m,...data});
 area.append(el('h3',m.title),el('p','قاعة تدريب محلية'));
 for(const p of peers){const check=el('input');check.type='checkbox';check.checked=m.members.includes(p.id);check.onchange=()=>patch({members:check.checked?[...m.members,p.id]:m.members.filter(x=>x!==p.id)});area.append(field(p.name,check));}
 const stage=el('section'),themes={'':'#eeeaf5','مكتبة':'linear-gradient(120deg,#e1ceb3,#a5bfa5)','استوديو':'linear-gradient(120deg,#abcde6,#dfd3f1)'};
 stage.style.cssText='border-radius:12px;padding:1rem;margin:.7rem 0;background:'+(themes[m.background]||themes['']);stage.append(el('strong','المشاركون'),el('p',['أنت',...peers.filter(p=>m.members.includes(p.id)).map(p=>p.name)].join(' · ')));
 const bg=select('خلفية الاجتماع',Object.keys(themes).map(k=>[k,k||'الافتراضية']),background=>patch({background}));bg.value=m.background;area.append(field('تغيير الخلفية',bg),stage);
 const board=el('textarea');board.maxLength=2400;board.value=m.board;area.append(field('محتوى نافذة العرض التدريبية',board));
 board.onchange=()=>{m.board=board.value;update(m,false);};
 area.append(button('مشاركة نافذة العرض',()=>{if(board.value.trim())patch({board:board.value,sharedBoard:board.value});}));
 if(m.sharedBoard)stage.append(el('h4','النافذة المعروضة'),el('p',m.sharedBoard));
 const chat=el('ol');for(const message of m.messages)chat.append(el('li',message));const msg=el('input');msg.maxLength=500;area.append(chat,field('دردشة الاجتماع',msg),button('إرسال',()=>{if(msg.value.trim())patch({messages:[...m.messages.slice(-29),msg.value.trim()]});}),button('إنهاء الاجتماع',()=>patch({ended:true})));
}
