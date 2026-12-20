import {el,field,select} from '../office-common/ui.mjs';
import {result} from '../office-common/model.mjs';

const directions=[['down','التنزيل'],['up','الرفع']];
function readings(s,key){
 return ['mine','peer'].map(who=>{
  const raw=s?.[who]?.[key];
  return (typeof raw==='number'||typeof raw==='string'&&raw.trim())&&Number.isFinite(Number(raw))&&Number(raw)>=0?Number(raw):null;
 });
}
export function gradeSpeeds(s){
 const checks=[];
 for(const [key,label] of directions){
  const [mine,peer]=readings(s,key),ready=mine!==null&&peer!==null;
  const expected=mine===peer?'equal':mine>peer?'mine':'peer';
  checks.push([ready,'إدخال نتيجتي '+label],[ready&&s?.comparison?.[key]===expected,'مقارنة '+label]);
 }
 checks.push([typeof s?.note==='string'&&s.note.trim().length>=8,'تفسير الفروق؛ يراجع المعلم الاستنتاج']);
 return result(checks);
}
export function speedPanel(state,change){
 const box=el('details'),heading=el('summary','مقارنة قياسات الإنترنت');box.append(heading);
 if(state.speedTask)box.open=true;
 const link=el('a','فتح Speedtest لقياس الاتصال');link.href='https://www.speedtest.net/';link.target='_blank';link.rel='noopener noreferrer';
 box.append(link,el('p','أدخل القراءات بالميجابت/ثانية من اختبار اتصالك ومن نتيجة يشاركها زميلك.'));
 const s=state.speeds??={mine:{},peer:{},comparison:{},note:''};
 const save=()=>change(structuredClone(state));
 for(const [who,title] of [['mine','اتصالي'],['peer','اتصال زميلي']]){
  const row=el('fieldset');row.append(el('legend',title));
  for(const [key,label] of directions){
   const input=el('input');input.type='number';input.min='0';input.step='any';input.value=s[who][key]??'';
   input.oninput=()=>{s[who][key]=input.value;save()};row.append(field(label,input));
  }
  box.append(row);
 }
 for(const [key,label] of directions){
  const choice=select('مقارنة '+label,[['','اختر'],['mine','اتصالي'],['peer','اتصال زميلي'],['equal','متساويان']],value=>{s.comparison[key]=value;save()});
  choice.value=s.comparison[key]||'';box.append(field('أي اتصال أسرع في '+label+'؟',choice));
 }
 const note=el('textarea');note.maxLength=800;note.value=s.note;note.oninput=()=>{s.note=note.value;save()};
 box.append(field('ما العوامل التي قد تفسر الفرق بين القياسين؟',note));return box;
}
