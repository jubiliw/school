import {el,button,field,select} from '../office-common/ui.mjs';
import {capture,initial,responseSheet} from './model.mjs';
import {downloadWorkbook} from '../studio/workbook-write.mjs';
const kinds={text:'نص',number:'نص بتقييد عددي',choice:'اختيار',likert:'ليكرت',rating:'تقييم'};
export function mount(host,input,change){
 const s=structuredClone(input||initial()),root=el('section'),nav=el('nav'),main=el('section'),status=el('output');root.dir='rtl';root.append(nav,main,status);host.replaceChildren(root);
 let mode='الأسئلة',answers={},mobile=false;
 const save=()=>{s.revision=(s.revision||0)+1;change(structuredClone(s))};
 function textField(label,value,apply,lines=false){
  const n=el(lines?'textarea':'input');n.value=value??'';n.maxLength=lines?1000:160;n.oninput=()=>{apply(n.value);save()};return field(label,n)
 }
 function render(){
  nav.replaceChildren();main.replaceChildren();status.textContent='';main.style.maxWidth=mode==='معاينة'&&mobile?'375px':'';
  for(const tab of ['الأسئلة','معاينة','الردود']){const b=button(tab,()=>{mode=tab;render()});b.setAttribute('aria-pressed',String(tab===mode));nav.append(b)}
  if(mode==='الأسئلة'){
   main.append(textField('عنوان النموذج',s.title,v=>s.title=v));
   for(const [i,q] of s.questions.entries()){
    const card=el('fieldset');card.append(el('legend','سؤال '+(i+1)),textField('السؤال',q.title,v=>q.title=v),textField('العنوان الفرعي',q.subtitle,v=>q.subtitle=v));
    const opts=select('نوع السؤال',Object.entries(kinds),k=>{q.kind=k;if(k==='rating'){q.levels??=5;q.symbol??='stars'}delete answers[q.id];save();render()});opts.value=q.kind;card.append(field('نوع السؤال',opts));
    const required=el('input');required.type='checkbox';required.checked=q.required!==false;
    required.onchange=()=>{q.required=required.checked;save()};card.append(field('مطلوب',required));
    if(q.kind==='number'){
     const limit=el('input');limit.type='number';limit.step='any';limit.value=q.above??'';
     limit.oninput=()=>{q.above=limit.value;save()};card.append(field('أكبر من (اختياري)',limit));
    }
    if(q.kind==='rating'){
     const count=select('المستويات',Array.from({length:9},(_,j)=>[j+2,j+2]),v=>{q.levels=Number(v);save()});count.value=q.levels??5;
     const style=select('رمز التقييم',[['stars','نجوم'],['numbers','أرقام']],v=>{q.symbol=v;save()});style.value=q.symbol??'stars';
     card.append(field('المستويات',count),field('رمز التقييم',style));
    }
    for(const [key,label] of [['options','الخيارات'],['rows','العبارات']]){
     if(key==='options'&&!['choice','likert'].includes(q.kind)||key==='rows'&&q.kind!=='likert')continue;
     card.append(textField(label+' (كل بند في سطر)',q[key].join('\n'),v=>q[key]=v.split('\n').map(t=>t.trim()).slice(0,20),true));
    }
    card.append(button('حذف السؤال',()=>{if(window.confirm('حذف السؤال من النموذج؟')){s.questions.splice(i,1);save();render()}}));main.append(card);
   }
   main.append(button('إضافة سؤال جديد',()=>{if(s.questions.length>=30)return;s.questions.push({id:crypto.randomUUID(),title:'',subtitle:'',kind:'text',required:false,options:[],rows:[]});save();render()}));return;
  }
  main.append(el('h2',s.title||'نموذج بدون عنوان'));
  if(mode==='معاينة'){
   main.append(button(mobile?'معاينة الحاسب':'معاينة الجوال',()=>{mobile=!mobile;render()}));
   for(const q of s.questions){
    const f=el('fieldset');f.append(el('legend',q.title+(q.required===false?'':' (مطلوب)')),el('small',q.subtitle));main.append(f);
    if(q.kind==='rating'){
     const choices=[['','اختر التقييم'],...Array.from({length:q.levels??5},(_,j)=>[j+1,(q.symbol==='numbers'?'':'★'.repeat(j+1)+' ') + (j+1)])];
     const n=select(q.title,choices,v=>answers[q.id]=v);n.value=answers[q.id]??'';f.append(n);
    }else if(q.kind==='likert'||q.kind==='choice'){
     for(const [j,row] of (q.kind==='likert'?q.rows:['']).entries()){
      const n=select(q.title+' '+row,[['','اختر'],...q.options.filter(Boolean).map(t=>[t,t])],v=>{if(q.kind==='choice')answers[q.id]=v;else{answers[q.id]??=[];answers[q.id][j]=v}});
      n.value=(q.kind==='choice'?answers[q.id]:answers[q.id]?.[j])??'';f.append(field(row||'الإجابة',n));
     }
    }else{const n=el('input');n.type=q.kind==='number'?'number':'text';n.maxLength=250;n.value=answers[q.id]??'';n.setAttribute('aria-label',q.title);n.oninput=()=>answers[q.id]=n.value;f.append(n)}
   }
   main.append(button('إرسال الرد التدريبي',()=>{try{if(s.responses.length>=40)throw Error('اكتملت مساحة الردود');s.responses.push(capture(s,answers));answers={};save();render();status.textContent='تم حفظ الرد'}catch(e){status.textContent=e.message}}));return;
  }
  main.append(el('p','عدد الردود '+s.responses.length));const [,cells]=responseSheet(s)[0],table=el('table');
  for(let r=1;r<=s.responses.length+1;r++){const tr=table.insertRow();for(const k of Object.keys(cells).filter(k=>k.replace(/^[A-Z]+/,'')==='1'))tr.insertCell().textContent=cells[k.slice(0,-1)+r]??''}
  const wrap=el('div');wrap.style.overflow='auto';wrap.append(table);main.append(wrap,button('فتح الردود في Excel',()=>{downloadWorkbook((s.title||'ردود')+'.xlsx',responseSheet(s));s.exportRevision=s.revision;s.lastExport={revision:s.revision,responses:s.responses.length};change(structuredClone(s))}));
 }
 render();
}
