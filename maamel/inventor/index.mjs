import {storyboard} from './sketch.mjs';
import {mountExport} from './export-view.mjs';
import {projectData} from './project-data.mjs';
import {pickerItems} from './variables.mjs';
import {phoneView,isContainer,types} from './phone-view.mjs';
import {playPhone} from './phone-player.mjs';
import {el,button,field,select} from '../office-common/ui.mjs';
import {pictureFromFile} from '../word/picture.mjs';
import {initial,screen,blockRoles,roleLabels} from './model.mjs';
export function mount(host,input,change){
 const p=structuredClone(input||initial()),root=el('section'),nav=el('nav'),body=el('div'),msg=el('output');
 root.dir='rtl';root.className='inventor';root.append(nav,body,msg);host.replaceChildren(root);let tab='designer',current=p.screens[0].id,selected='',cleanup=null;
 const style=el('style');style.textContent='.inventor nav,.inventor .palette{display:flex;gap:.5em;flex-wrap:wrap;padding:.5em}.inventor .space{display:grid;grid-template-columns:minmax(210px,340px) minmax(160px,1fr);gap:1em}.inventor .phone{min-height:20rem;background:#f7faf9 center/cover;border:5px solid #466666;border-radius:18px;padding:1em;display:flex;flex-direction:column;align-items:stretch;gap:.5em}.inventor label{display:grid;gap:.3em;margin:.5em 0}.inventor textarea{min-height:6em}.inventor .rule{border-inline-start:5px solid #83539d;padding:.7em;background:#f4eef9}@media(max-width:580px){.inventor .space{grid-template-columns:1fr}}';root.prepend(style);
 let exportedSource=p.androidExport?JSON.stringify(projectData(p)):null;
 function save(){
  if(p.androidExport){
   const source=JSON.stringify(projectData(p));
   if(exportedSource!==null&&exportedSource!==source)delete p.androidExport;
   exportedSource=p.androidExport?source:null;
  }
  change(structuredClone(p));}
 function textField(value,fn,multi=false){const n=el(multi?'textarea':'input');n.value=value;n.maxLength=multi?4000:240;n.onchange=()=>{fn(n.value);save();draw();};return n;}
 function draw(){cleanup?.();cleanup=null;
  nav.replaceChildren();body.replaceChildren();for(const [key,label] of [['plan','خطة التطبيق'],['designer','المصمم'],['blocks','اللبنات'],['run','تشغيل الهاتف'],['export','بناء تطبيق Android']])nav.append(button(label,()=>{tab=key;msg.replaceChildren();draw();}));
  if(tab==='export'){cleanup=mountExport(body,p,save);return;}
  if(tab==='run'){cleanup=playPhone(body,p,event=>{p.lastTransition=event;save();});return;}
  if(tab==='plan'){
   p.plan||={};
   for(const [key,label] of [['idea','فكرة التطبيق'],['goal','هدف التطبيق'],['audience','الفئة المستهدفة'],['interface','واجهة المستخدم: صف عنصرًا ظاهرًا ووظيفته'],['experience','تجربة المستخدم: ما الذي سهّل أو صعّب إنجاز المهمة؟'],['planning','كيف ساعدك التخطيط في اتخاذ قرار تصميم؟'],['comparison','قارن بين بناء التطبيق باللبنات وبكتابته بلغة برمجة']]){
    body.append(field(label,textField(p.plan[key]||'',value=>p.plan[key]=value,true)));
   }
   body.append(storyboard(p.plan,save),button('بناء الشكل المبدئي للشاشة',()=>{tab='designer';draw();}));return;
  }
  const scr=p.screens.find(q=>q.id===current),c=scr.components.find(x=>x.id===selected);
  if(tab!=='run'){
   const chooser=select('الشاشة',p.screens.map(q=>[q.id,q.name]),id=>{current=id;selected='';draw();});chooser.value=current;body.append(field('الشاشة',chooser));
  }
  function addWidget(type,parent=''){const w={id:crypto.randomUUID(),type,text:types[type],items:[]};if(!isContainer(w)&&parent)w.parent=parent;scr.components.push(w);selected=w.id;save();draw();}
  function dropZone(n,parent){n.ondragover=e=>{if(e.dataTransfer.types.includes('application/x-maamel-widget'))e.preventDefault();};n.ondrop=e=>{const type=e.dataTransfer.getData('application/x-maamel-widget');if(!Object.hasOwn(types,type))return;e.preventDefault();e.stopPropagation();addWidget(type,parent);};}
  if(tab==='blocks'){
   const review=el('details');review.append(el('summary','مراجعة وظائف اللبنات'));
   for(const [key,label] of blockRoles){
    const answer=select(label,[['','اختر الوظيفة'],...roleLabels],value=>{p.blockAnswers??={};p.blockAnswers[key]=value;save();});
    answer.value=p.blockAnswers?.[key]||'';review.append(field(label,answer));
   }
   body.append(review);
   const vars=p.variables??=[];const newName=el('input'),kind=select('نوع القيمة',[['text','نص'],['list','قائمة']],()=>{}),value=el('textarea');
   body.append(field('اسم المتغير العام',newName),field('نوع القيمة الابتدائية',kind),field('القيمة، كل عنصر قائمة في سطر',value),button('تهيئة متغير عام',()=>{const name=newName.value.trim();if(!name||vars.some(v=>v.name===name)){msg.textContent='أدخل اسم متغير مميزًا';return;}vars.push({name,id:crypto.randomUUID(),value:kind.value==='list'?value.value.split('\n').map(v=>v.trim()).filter(Boolean):value.value});save();draw();}));
   for(const v of vars){body.append(field('القيمة الابتدائية · '+v.name,textField(Array.isArray(v.value)?v.value.join('\n'):v.value,t=>v.value=Array.isArray(v.value)?t.split('\n').map(x=>x.trim()).filter(Boolean):t,true)));}
   const events=scr.components.filter(w=>['button','picker'].includes(w.type));
   for(const w of events){
    if(w.type==='picker'){for(const [key,title,isList] of [['listVariable','قبل الاختيار: عناصر القائمة من',true],['selectionVariable','بعد الاختيار: خزّن العنصر في',false]]){
     const chooser=select(title,[['','بدون ربط'],...vars.filter(v=>Array.isArray(v.value)===isList).map(v=>[v.id,v.name])],id=>{w[key]=id;save();draw();});chooser.value=w[key]||'';body.append(field(w.text+' · '+title,chooser));}}
    const rootItems=pickerItems(p,w);
    if(w.type==='picker'&&w.listVariable){
     for(const choice of rootItems){
      const items=w.sublists?.find(rule=>rule.choice===choice)?.items||[];
      rowForSublist(choice,items);
     }
     function rowForSublist(choice,items){
      body.append(field('عند اختيار '+choice+' استبدل القائمة بهذه العناصر (عنصر في كل سطر)',textField(items.join('\n'),value=>{
       const list=[...new Set(value.split('\n').map(s=>s.trim()).filter(Boolean))];
       w.sublists=(w.sublists||[]).filter(r=>r.choice!==choice);
       if(list.length)w.sublists.push({choice,items:list});
      },true)));
     }
    }
    const values=w.type==='button'?['']:[...new Set([...rootItems,...(w.sublists||[]).filter(r=>rootItems.includes(r.choice)).flatMap(r=>r.items)])];
    for(const choice of values){const row=el('div',null,'rule');row.append(el('span',choice?'عند اختيار '+choice+' من '+w.text:'عند نقر '+w.text));
     const target=select('افتح الشاشة',[['','بدون إجراء'],...p.screens.map(q=>[q.id,q.name])],id=>{p.rules=p.rules.filter(r=>r.source!==w.id||r.choice!==choice);if(id)p.rules.push({source:w.id,choice,target:id});save();});target.value=p.rules.find(r=>r.source===w.id&&r.choice===choice)?.target||'';row.append(field('افتح الشاشة',target));
     if(w.type==='button'){
      const rule=p.rules.find(r=>r.source===w.id&&r.choice===''),mode=select('الإجراء',[['','انتقال'],['greet','انطق تحية من مربع نص'],['listen','تعرف على العبارة ثم استجب']],action=>{
       p.rules=p.rules.filter(r=>r.source!==w.id);if(action)p.rules.push({source:w.id,choice:'',action,greeting:'',input:'',question:'',answer:'',search:false});save();draw();
      });mode.value=rule?.action||'';row.append(field('إجراء النقر',mode));
      if(['greet','listen'].includes(rule?.action)){
       const label=rule.action==='greet'?'خزّن الاسم في':'خزّن العبارة في';
       const variable=select(label,[['','بدون متغير'],...vars.filter(v=>typeof v.value==='string').map(v=>[v.id,v.name])],id=>{rule.variable=id;save();});
       variable.value=rule.variable||'';row.append(field(label,variable));
       if(rule.action==='greet'){
        const caption=select('التسمية',[['','بدون تسمية'],...scr.components.filter(c=>c.type==='label').map(c=>[c.id,c.name||c.text||'تسمية'])],id=>{rule.caption=id;save();});
        caption.value=rule.caption||'';row.append(field('حدّث نص التسمية',caption),field('النص بعد التحية',textField(rule.prompt||'',v=>rule.prompt=v)));
       }
      }
      if(rule?.action==='greet'){target.disabled=true;const source=select('مربع النص',[['','اختر المكون'],...scr.components.filter(x=>x.type==='textbox').map(x=>[x.id,x.text])],v=>{rule.input=v;save();});source.value=rule.input||'';row.append(field('قراءة الاسم من',source),field('نص التحية، استخدم {name} للاسم',textField(rule.greeting,v=>rule.greeting=v)));}
      if(rule?.action==='listen'){target.disabled=true;const search=el('input');search.type='checkbox';search.checked=rule.search;search.onchange=()=>{rule.search=search.checked;save();};row.append(field('إذا تطابقت العبارة',textField(rule.question,v=>rule.question=v)),field('انطق الرد',textField(rule.answer,v=>rule.answer=v)),field('اعرض رابط البحث للعبارات الأخرى',search));}
     }body.append(row);}
   }if(!events.length)body.append(el('p','أضف زرًا أو منتقي قائمة في المصمم لإنشاء حدث.'));return;
  }
  const palette=el('div',null,'palette');body.append(palette);
  palette.append(button('شاشة جديدة',()=>{const q=screen('Screen'+(p.screens.length+1));p.screens.push(q);current=q.id;selected='';save();draw();}));
  for(const [type,label] of Object.entries(types)){const tool=button('إضافة '+label,()=>addWidget(type,isContainer(c)?c.id:''));tool.draggable=true;tool.ondragstart=e=>e.dataTransfer.setData('application/x-maamel-widget',type);palette.append(tool);}
  const space=el('div',null,'space'),props=el('section');space.append(phoneView(scr,{project:p,edit:true,selected:c,dropZone,choose:id=>{selected=id;draw();}}),props);body.append(space);
  props.append(field('اسم المشروع',textField(p.name,v=>p.name=v)),field('اسم الشاشة',textField(scr.name,v=>{if(v.trim()&&!p.screens.some(q=>q!==scr&&q.name===v.trim()))scr.name=v.trim();else msg.textContent='أدخل اسمًا مميزًا للشاشة';})));
  props.append(field('عنوان الشاشة',textField(scr.title||'',v=>scr.title=v)));
  function alignFields(target){for(const [key,label] of [['alignX','المحاذاة الأفقية'],['alignY','المحاذاة العمودية']]){const align=select(label,[['','افتراضي'],['start','بداية'],['center','توسيط'],['end','نهاية']],v=>{target[key]=v;save();draw();});align.value=target[key]||'';props.append(field(label,align));}}
  function imageField(label,target,key){const image=el('input');image.type='file';image.accept='image/*';image.onchange=async()=>{try{const pic=await pictureFromFile(image.files[0]);if(new Blob([JSON.stringify(p)]).size-(target[key]||'').length+pic.src.length>385000)throw Error('اختر صورة أصغر للمشروع');target[key]=pic.src;save();draw();}catch(e){msg.textContent=e.message;}};props.append(field(label,image));}
  alignFields(scr);imageField('خلفية الشاشة',scr,'background');
  if(c){
   if(isContainer(c)){
    alignFields(c);imageField('صورة الترتيب',c,'image');
    const fill=el('input');fill.type='checkbox';fill.checked=!!c.fill;fill.onchange=()=>{c.fill=fill.checked;save();draw();};props.append(field('تعبئة عرض الشاشة',fill));
   }else{const parent=select('الحاوية',[['','الشاشة'],...scr.components.filter(isContainer).map((q,i)=>[q.id,q.text+' '+(i+1)])],id=>{c.parent=id;save();draw();});parent.value=c.parent||'';props.append(field('الحاوية',parent));
    const bold=el('input');bold.type='checkbox';bold.checked=!!c.bold;bold.onchange=()=>{c.bold=bold.checked;save();draw();};props.append(field('خط غامق',bold));}
   props.append(field('اسم المكون',textField(c.name||'',v=>c.name=v)));
   if(['button','image'].includes(c.type)){imageField('صورة المكون',c,'image');for(const [key,label] of [['width','عرض الصورة'],['height','ارتفاع الصورة']]){const n=el('input');n.type='number';n.min=1;const unitKey=key+'Unit',limit=c[unitKey]==='percent'?100:640;
    const unit=select('وحدة '+label,[['px','بكسل'],['percent','نسبة من الشاشة']],v=>{c[unitKey]=v;c[key]=Math.min(v==='percent'?100:640,Number(n.value)||1);save();draw();});
    unit.value=c[unitKey]||'px';props.append(field('وحدة '+label,unit));n.max=limit;n.value=c[key]||(key==='width'?120:100);n.onchange=()=>{c[key]=Math.max(1,Math.min(limit,Math.round(Number(n.value)||100)));save();draw();};props.append(field(label,n));}}
   if(['button','label'].includes(c.type)){
    const alignment=select('محاذاة النص',[['start','بداية'],['center','توسيط'],['end','نهاية']],v=>{c.textAlign=v;save();draw();});
    alignment.value=c.textAlign||'start';props.append(field('محاذاة النص',alignment));
    for(const [key,label,def] of [['ink','لون النص','#17342d'],['bg','لون الخلفية','#ffffff']]){const color=el('input');color.type='color';color.value=c[key]||def;color.onchange=()=>{c[key]=color.value;save();draw();};props.append(field(label,color));}}
   props.append(field('نص المكون',textField(c.text,v=>c.text=v)));if(c.type==='picker')props.append(field('عناصر القائمة، كل عنصر في سطر',textField(c.items.join('\n'),v=>{c.items=[...new Set(v.split('\n').map(x=>x.trim()).filter(Boolean))];if(!c.listVariable)p.rules=p.rules.filter(r=>r.source!==c.id||c.items.includes(r.choice));},true)));
   props.append(button('حذف المكون',()=>{for(const w of scr.components)if(w.parent===c.id)delete w.parent;scr.components=scr.components.filter(w=>w!==c);p.rules=p.rules.filter(r=>r.source!==c.id);selected='';save();draw();}));}
 }draw();return ()=>cleanup?.();
}
