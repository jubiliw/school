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
 area.append(button('مشاركة نافذة العرض',()=>{if(board.value.trim())patch({board:board.value,sharedBoard:board.value,lastShared:board.value,sharingStopped:false});}));
 if(m.sharedBoard)stage.append(el('h4','النافذة المعروضة'),el('p',m.sharedBoard),button('إيقاف مشاركة النافذة',()=>patch({lastShared:m.sharedBoard,sharedBoard:'',sharingStopped:true})));
 const file=el('input'),notice=el('output');file.type='file';file.accept='.json';
 file.onchange=async()=>{
  const f=file.files[0];if(!f)return;
  try{
   if(f.size>400000)throw Error();
   const deck=JSON.parse(await f.text());
   if(deck.format!=='maamel-meeting-slides'||!Array.isArray(deck.cards)||!deck.cards.length||deck.cards.length>24||
      !deck.cards.every(c=>typeof c?.title==='string'&&typeof c.text==='string'&&c.title.length<=160&&c.text.length<=1800&&(c.title.trim()||c.text.trim())))throw Error();
   if(file.isConnected)patch({stoppedDeck:null,deck:{cards:deck.cards.map(({title,text})=>({title,text})),index:0,furthest:0}});
  }catch{notice.textContent='اختر ملف الشرائح النصية المصدّر من معمل العروض.';}
 };
 area.append(field('عرض شرائح نصية من معمل العروض',file),notice);
 if(m.deck?.cards?.length){
  const deck=m.deck,card=deck.cards[deck.index];
  const move=index=>patch({deck:{...deck,index,furthest:Math.max(index,deck.furthest)}});
  const prev=button('الشريحة السابقة',()=>move(deck.index-1)),next=button('الشريحة التالية',()=>move(deck.index+1));
  prev.disabled=deck.index===0;next.disabled=deck.index===deck.cards.length-1;
  stage.append(el('h4',card.title),el('p',card.text),el('span',(deck.index+1)+' / '+deck.cards.length),prev,next,button('إيقاف تقديم الشرائح',()=>patch({stoppedDeck:{count:deck.cards.length,furthest:deck.furthest},deck:null})));
 }
 const chat=el('ol');for(const message of m.messages)chat.append(el('li',message));const msg=el('input');msg.maxLength=500;area.append(chat,field('دردشة الاجتماع',msg),button('إرسال',()=>{if(msg.value.trim())patch({messages:[...m.messages.slice(-29),msg.value.trim()]});}),button('إنهاء الاجتماع',()=>patch({ended:true})));
}

export function calendarPane(area,events,peers,update){
 const title=el('input'),start=el('input'),end=el('input'),notice=el('output');
 title.maxLength=100;start.type=end.type='datetime-local';
 area.append(el('h3','تقويم الاجتماعات التدريبية'),field('الموضوع',title),field('بداية الاجتماع',start),field('نهاية الاجتماع',end));
 const members=peers.map(p=>{const input=el('input');input.type='checkbox';area.append(field(p.name,input));return input;});
 area.append(button('حفظ الموعد',()=>{
  const created=Date.now(),from=Date.parse(start.value),to=Date.parse(end.value);
  if(!title.value.trim()||!Number.isFinite(from)||!Number.isFinite(to)||from<=created||to<=from){notice.textContent='أدخل موضوعًا وموعدًا مستقبليًا ونهاية بعد البداية.';return;}
  if(events.length>=50){notice.textContent='احذف موعدًا قبل إضافة موعد آخر.';return;}
  update([...events,{id:crypto.randomUUID(),title:title.value.trim(),created,start:new Date(from).toISOString(),end:new Date(to).toISOString(),members:peers.filter((p,i)=>members[i].checked).map(p=>p.id)}]);
 }),notice);
 for(const e of [...events].sort((a,b)=>Date.parse(a.start)-Date.parse(b.start))){
  const row=el('section');row.append(el('h4',e.title),el('p',new Date(e.start).toLocaleString('ar-SA')+' – '+new Date(e.end).toLocaleString('ar-SA')),el('p',peers.filter(p=>e.members.includes(p.id)).map(p=>p.name).join('، ')),button('حذف الموعد',()=>update(events.filter(x=>x.id!==e.id))));area.append(row);
 }
}
