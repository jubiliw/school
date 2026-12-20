import {result} from '../office-common/model.mjs';
const roster=[
 ['أحمد وليد','2003-10-26'],['جابر يحيى','2004-02-18'],['خالد بلال','2003-10-15'],
 ['فهد حامد','2004-10-20'],['ناصر سامي','2003-05-01'],['أسامة سعود','2003-06-01'],
 ['طلال رزاق','2003-07-01'],['زياد عبدالله','2004-09-01'],['سعيد فواز','2003-10-01']
];
export function seedStudentTable(cells,dates){
 ['الحروف الأولى','الاسم','تاريخ الميلاد','اليوم','الشهر','السنة'].forEach((raw,i)=>cells['ABCDEF'[i]+'1']={raw});
 roster.forEach(([name,birth],i)=>{
  const row=i+2;
  cells['A'+row]={raw:name.split(' ').map(word=>word[0]).join(' ')};
  if(dates)cells['B'+row]={raw:name};
  cells['C'+row]={raw:birth,numberStyle:'date'};
 });
}
export function gradeStudentTable(cells,dates,evaluate){
 const checks=[];
 roster.forEach(([name,birth],i)=>{
  const row=i+2;
  if(!dates){
   const address='B'+row,source='A'+row;
   const formula=cells[address]?.raw||'';
   const normalize=v=>String(v).trim().replace(/[أإآ]/g,'ا').replace(/ى/g,'ي');
   checks.push([/^=\s*SUBSTITUTE\s*\(/i.test(formula)&&normalize(evaluate(cells,address))===normalize(name)&&
    normalize(evaluate({...cells,[source]:{raw:'ع س'}},address))===normalize(name)&&
    new RegExp('\\b'+source+'\\b','i').test(formula),'استبدال الأحرف في '+address]);
  }else{
   const source='C'+row;
   for(const [j,fn] of ['LEFT','MID','RIGHT'].entries()){
    const address='DEF'[j]+row,formula=cells[address]?.raw||'';
    const matches=(value,date)=>String(value)===String(Number(date.split('-')[2-j]));
    checks.push([formula.toUpperCase().includes(fn+'(')&&matches(evaluate(cells,address),birth)&&
     matches(evaluate({...cells,[source]:{raw:'1998-12-31',numberStyle:'date'}},address),'1998-12-31'),'استخراج '+['اليوم','الشهر','السنة'][j]+' في '+address]);
   }
  }
 });
 return result(checks);
}
