import {el,button,field,select} from '../office-common/ui.mjs';
import {result} from '../office-common/model.mjs';

const rows=['1234567890','ضصثقفغعهخحجد','شسيبلاتنمكط','ئءؤرلىةوزظ'];
const blanks=['3','ق','س','ز'];
const targets=['2','0','1','4','ر','ي','م'];
const commands=[['B','غامق'],['I','مائل'],['U̲','تسطير'],['🖍','تمييز لون النص'],['− ⎯ +','تكبير / تصغير'],['↶','تراجع']];
const choices=['تسطير','تراجع','غامق','تكبير / تصغير','تمييز لون النص','مائل'];
export function practiceGrade(id,data={}){
 if(id==='keyboard-map'){
  const marked=data.marked||[];
  return result([...blanks.map(k=>[data.keys?.[k]===k,'المفتاح بين جيرانه ('+k+')']),[targets.every(k=>marked.includes(k))&&marked.every(k=>targets.includes(k)),'تحديد مفاتيح ريم و2014']]);
 }
 if(id==='format-tools')return result([...commands.map(([icon,label])=>[data.matches?.[icon]===label,'وظيفة '+icon]),...[0,1,2].map((i)=>[!!data.answers?.[i]?.trim(),'إجابة السؤال '+(i+1)])]);
 return null;
}
export function practicePanel(id,body,touch){
 if(!['keyboard-map','format-tools'].includes(id))return null;
 const data=body.practice||={},panel=el('section');
 if(id==='keyboard-map'){
  panel.append(el('p','أكمل المفاتيح الفارغة، ثم حدّد مفاتيح الاسم ريم والسنة 2014 في اللوحة الثانية.'));
  for(const fill of [true,false]){
   const board=el('fieldset');board.append(el('legend',fill?'المفاتيح الناقصة':'تحديد المفاتيح'));
   rows.forEach((row,index)=>{
    const line=el('div');line.dir='ltr';
    for(const key of row){
     if(fill&&blanks.includes(key)){
      const input=el('input');input.maxLength=1;input.style.width='2em';input.value=data.keys?.[key]||'';
      input.setAttribute('aria-label','صف '+(index+1)+' مفتاح '+(row.indexOf(key)+1));
      input.oninput=()=>{(data.keys||={})[key]=input.value;touch();};line.append(input);
     }else if(fill){const cap=el('kbd',key);cap.style.cssText='display:inline-block;width:2em;text-align:center';line.append(cap);}
     else{
      const b=button(key,()=>{const set=new Set(data.marked||[]);if(set.has(key))set.delete(key);else set.add(key);data.marked=[...set];paint();touch();});
      function paint(){const on=!!data.marked?.includes(key);b.setAttribute('aria-pressed',String(on));b.style.outline=on?'2px solid currentColor':'';}
      paint();line.append(b);
     }
    }board.append(line);
   });panel.append(board);
  }
 }else{
  ['لماذا ننسّق النص؟','ماذا يعني تنسيق النص؟','هل سبق لك تنسيق مستند؟'].forEach((q,i)=>{
   const input=el('textarea');input.value=data.answers?.[i]||'';input.oninput=()=>{(data.answers||={})[i]=input.value;touch();};panel.append(field(q,input));
  });
  for(const [icon] of commands){
   const menu=select(icon,[['','اختر الوظيفة'],...choices.map(v=>[v,v])],v=>{(data.matches||={})[icon]=v;touch();});
   menu.value=data.matches?.[icon]||'';panel.append(field(icon,menu));
  }
 }return panel;
}
