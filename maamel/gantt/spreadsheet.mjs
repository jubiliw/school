import {column} from '../studio/workbook-write.mjs';
const iso=day=>new Date(day*86400000).toISOString().slice(0,10);
function cells(rows){
 const result={};
 rows.forEach((row,i)=>row.forEach((value,j)=>{result[column(j+1)+(i+1)]=value;}));
 return result;
}
export function projectTables(project,spans){
 const tasks=[['المهمة','البداية المجدولة','النهاية المجدولة','المدة بالأيام','الإنجاز ٪','المسؤول','المهمة الرئيسة','معلم رئيس']];
 const assignments=[['المهمة','عضو الفريق','الدور','نسبة التخصيص ٪']];
 const names=new Map(project.rows.map(row=>[row.id,row.name]));
 const roles=new Map((project.members||[]).map(member=>[member.name,member.role]));
 for(const row of project.rows){
  const span=spans.get(row.id);
  if(!span)throw Error('تحقق من تواريخ المهمة وعلاقاتها قبل التصدير.');
  tasks.push([row.name,iso(span.start),iso(Math.max(span.start,span.end-1)),row.milestone?0:row.days,Number(row.progress)||0,row.owner||'',names.get(row.parent)||'',Boolean(row.milestone)]);
  const assigned=new Map((row.resources||[]).map(a=>[a.name,a.units]));
  if(row.owner&&!assigned.has(row.owner))assigned.set(row.owner,100);
  for(const [member,units] of assigned)assignments.push([row.name,member,roles.get(member)||'',units]);
 }
 return [['المهام',tasks],['توزيع الموارد',assignments]];
}

export function projectSheets(project,spans){
 return projectTables(project,spans).map(([name,rows])=>[name,cells(rows)]);
}
