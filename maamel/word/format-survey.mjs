import {result} from '../office-common/model.mjs';
import {el,field} from '../office-common/ui.mjs';

const profiles=[
 {text:'يساعد الحاسب في تحليل البيانات.',font:'Arial',lines:1.5,start:0,end:0,special:'first',before:0,after:6,border:'سفلي'},
 {text:'تتعلم الأنظمة من الأمثلة.',font:'Tahoma',lines:2,start:1,end:0,special:'none',before:6,after:3,border:'بلا حدود',word:'الأنظمة',spacing:1.5},
 {text:'يراجع المعلم نتائج النموذج.',font:'Georgia',lines:1,start:0,end:1,special:'hanging',before:3,after:9,border:'أيمن',word:'النموذج',scale:80}
];
const labels={lines:'تباعد الأسطر',start:'المسافة اليمنى (سم)',end:'المسافة اليسرى (سم)',special:'المسافة الخاصة',before:'قبل الفقرة (نقطة)',after:'بعد الفقرة (نقطة)',border:'حدود الفقرة',font:'الخط',word:'الكلمة ذات التنسيق الخاص',spacing:'تباعد الأحرف (نقطة)',scale:'مقياس عرض الحرف (%)'};
const specialNames={first:'السطر الأول',none:'بلا',hanging:'معلقة'};
export function surveyDocument(){
 const paragraphs=profiles.map(p=>{
  const layout={start:p.start,end:p.end,special:p.special,amount:1.25,before:p.before,after:p.after,lines:p.lines};
  const runs=[];
  if(p.word){
   const [prefix,suffix]=p.text.split(p.word);
   runs.push({text:prefix,font:p.font},{text:p.word,font:p.font,...(p.scale?{scale:p.scale}:{spacing:p.spacing})},{text:suffix,font:p.font});
  }else runs.push({text:p.text,font:p.font});
  return {dir:'rtl',layout,runs,...(p.border==='بلا حدود'?{}:{border:true,edges:[p.border==='أيمن'?'Right':'Bottom']})};
 });
 return {version:1,name:'',files:[],body:{paragraphs}};
}
function expected(profile){
 return Object.fromEntries(Object.keys(labels).filter(k=>profile[k]!==undefined).map(k=>[k,k==='special'?specialNames[profile.special]:String(profile[k])]));
}
function normalized(value){
 return String(value??'').trim().replace(/[٠-٩]/g,c=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(c))).replace(/٫/g,'.').replace(/[أإآ]/g,'ا').toLowerCase();
}
export function surveyGrade(body){
 const checks=profiles.flatMap((p,i)=>Object.entries(expected(p)).map(([k,v])=>[normalized(body?.survey?.[i]?.[k])===normalized(v),'الفقرة '+(i+1)+' · '+labels[k]]));
 return result(checks);
}
export function surveyPanel(body,touch){
 const panel=el('details');panel.append(el('summary','جدول ملاحظات التنسيق'));
 for(const [i,p] of profiles.entries()){
  const row=el('fieldset');row.append(el('legend','الفقرة '+(i+1)));
  for(const key of Object.keys(expected(p))){
   const input=el('input');input.maxLength=48;input.value=body.survey?.[i]?.[key]||'';
   input.oninput=()=>{const table=body.survey??={};(table[i]??={})[key]=input.value;touch();};
   row.append(field(labels[key],input));
  }
  panel.append(row);
 }
 return panel;
}
