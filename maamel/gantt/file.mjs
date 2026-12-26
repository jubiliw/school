import {day,schedule,snapshot,priorities} from './model.mjs';
const text=(v,max)=>typeof v==='string'&&v.length<=max;
const date=v=>Number.isFinite(day(v))&&new Date(day(v)*86400000).toISOString().slice(0,10)===v;
export function encode(project){return JSON.stringify({format:'maamel-schedule',version:1,project:snapshot(project)});}
export function decode(source){
 const {format,version,project:p}=JSON.parse(source);
 if(format!=='maamel-schedule'||version!==1||!p||!text(p.name,500)||!text(p.requirements,10000)||!Array.isArray(p.rows)||p.rows.length>250||!Array.isArray(p.members)||p.members.length>250)throw Error('ملف مشروع غير صالح');
 const ids=new Set(p.rows.map(r=>r.id));
 if(ids.size!==p.rows.length||p.members.some(m=>!text(m.name,500)||!text(m.role,500)))throw Error('بيانات الفريق أو المهام غير صالحة');
 for(const r of p.rows){
  if(r.priority!==undefined&&!priorities.some(([key])=>key===r.priority))throw Error('أولوية غير صالحة');
  if(!text(r.id,100)||!r.id||!text(r.name,500)||!date(r.start)||(r.deadline&&!date(r.deadline))||!text(r.owner,500)||!Number.isInteger(r.progress)||r.progress<0||r.progress>100||typeof r.milestone!=='boolean')throw Error('بيانات مهمة غير صالحة');
  if(r.parent&&(r.parent===r.id||!ids.has(r.parent)||p.rows.find(q=>q.id===r.parent).parent))throw Error('تسلسل المهام غير صالح');
 }
 schedule(p.rows);
 if(p.shift&&(!Object.values(p.shift).every(date)||Array.isArray(p.shift)))throw Error('تاريخ غير صالح');
 return snapshot(p);
}
