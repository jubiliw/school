import {el,button,field,select} from '../office-common/ui.mjs';
import {pictureFromFile} from '../word/picture.mjs';
import {initial,screen,destination} from './model.mjs';
const types={button:'زر',label:'تسمية',picker:'منتقي القائمة'};
export function mount(host,input,change){
 const p=structuredClone(input||initial()),root=el('section'),nav=el('nav'),body=el('div'),msg=el('output');
 root.dir='rtl';root.className='inventor';root.append(nav,body,msg);host.replaceChildren(root);let tab='designer',current=p.screens[0].id,selected='',running=current,history=[];
 const style=el('style');style.textContent='.inventor nav,.inventor .palette{display:flex;gap:.5em;flex-wrap:wrap;padding:.5em}.inventor .space{display:grid;grid-template-columns:minmax(210px,340px) minmax(160px,1fr);gap:1em}.inventor .phone{min-height:20rem;background:#f7faf9 center/cover;border:5px solid #466666;border-radius:18px;padding:1em;display:flex;flex-direction:column;align-items:stretch;gap:.5em}.inventor label{display:grid;gap:.3em;margin:.5em 0}.inventor textarea{min-height:6em}.inventor .rule{border-inline-start:5px solid #83539d;padding:.7em;background:#f4eef9}@media(max-width:580px){.inventor .space{grid-template-columns:1fr}}';root.prepend(style);
 function save(){change(structuredClone(p));}
 function textField(value,fn,multi=false){const n=el(multi?'textarea':'input');n.value=value;n.maxLength=multi?4000:240;n.onchange=()=>{fn(n.value);save();draw();};return n;}
 function go(id){if(id!==running){history.push(running);running=id;draw();}}
 function draw(){
  nav.replaceChildren();body.replaceChildren();for(const [key,label] of [['designer','المصمم'],['blocks','اللبنات'],['run','تشغيل الهاتف']])nav.append(button(label,()=>{tab=key;if(key==='run'){running=p.screens[0].id;history=[];}draw();}));
  const scr=p.screens.find(q=>q.id===(tab==='run'?running:current)),c=scr.components.find(x=>x.id===selected);
  if(tab!=='run'){
   const chooser=select('الشاشة',p.screens.map(q=>[q.id,q.name]),id=>{current=id;selected='';draw();});chooser.value=current;body.append(field('الشاشة',chooser));
  }
  function fire(widget,choice=''){const target=destination(p,scr.id,widget.id,choice);if(target)go(target.id);}
  function phone(edit){const ph=el('div',null,'phone');if(/^data:image\/jpeg;base64,[\w+/=]+$/.test(scr.background))ph.style.backgroundImage='url('+scr.background+')';ph.append(el('strong',scr.name));
   for(const widget of scr.components){let n;
    if(edit)n=button(widget.text||types[widget.type],()=>{selected=widget.id;draw();});
    else if(widget.type==='button')n=button(widget.text,()=>fire(widget));
    else if(widget.type==='label')n=el('p',widget.text);
    else n=field(widget.text,select(widget.text,[['','اختر'],...widget.items.map(v=>[v,v])],v=>fire(widget,v)));
    if(edit&&widget===c)n.style.outline='2px solid #067e75';ph.append(n);
   }return ph;
  }
  if(tab==='run'){body.append(phone(false));if(history.length)body.append(button('رجوع',()=>{running=history.pop();draw();}));return;}
  if(tab==='blocks'){
   const events=scr.components.filter(w=>w.type!=='label');
   for(const w of events){const values=w.type==='button'?['']:w.items;
    for(const choice of values){const row=el('div',null,'rule');row.append(el('span',choice?'عند اختيار '+choice+' من '+w.text:'عند نقر '+w.text));
     const target=select('افتح الشاشة',[['','بدون إجراء'],...p.screens.map(q=>[q.id,q.name])],id=>{p.rules=p.rules.filter(r=>r.source!==w.id||r.choice!==choice);if(id)p.rules.push({source:w.id,choice,target:id});save();});target.value=p.rules.find(r=>r.source===w.id&&r.choice===choice)?.target||'';row.append(field('افتح الشاشة',target));body.append(row);}
   }if(!events.length)body.append(el('p','أضف زرًا أو منتقي قائمة في المصمم لإنشاء حدث.'));return;
  }
  const palette=el('div',null,'palette');body.append(palette);
  palette.append(button('شاشة جديدة',()=>{const q=screen('Screen'+(p.screens.length+1));p.screens.push(q);current=q.id;selected='';save();draw();}));
  for(const [type,label] of Object.entries(types))palette.append(button('إضافة '+label,()=>{const w={id:crypto.randomUUID(),type,text:label,items:[]};scr.components.push(w);selected=w.id;save();draw();}));
  const space=el('div',null,'space'),props=el('section');space.append(phone(true),props);body.append(space);
  props.append(field('اسم المشروع',textField(p.name,v=>p.name=v)),field('اسم الشاشة',textField(scr.name,v=>{if(v.trim()&&!p.screens.some(q=>q!==scr&&q.name===v.trim()))scr.name=v.trim();else msg.textContent='أدخل اسمًا مميزًا للشاشة';})));
  const image=el('input');image.type='file';image.accept='image/*';image.onchange=async()=>{try{const pic=await pictureFromFile(image.files[0]);if(new Blob([JSON.stringify(p)]).size-scr.background.length+pic.src.length>385000)throw Error('اختر صورة أصغر للمشروع');scr.background=pic.src;save();draw();}catch(e){msg.textContent=e.message;}};props.append(field('خلفية الشاشة',image));
  if(c){props.append(field('نص المكون',textField(c.text,v=>c.text=v)));if(c.type==='picker')props.append(field('عناصر القائمة، كل عنصر في سطر',textField(c.items.join('\n'),v=>{c.items=[...new Set(v.split('\n').map(x=>x.trim()).filter(Boolean))];p.rules=p.rules.filter(r=>r.source!==c.id||c.items.includes(r.choice));},true)));
   props.append(button('حذف المكون',()=>{scr.components=scr.components.filter(w=>w!==c);p.rules=p.rules.filter(r=>r.source!==c.id);selected='';save();draw();}));}
 }draw();
}
