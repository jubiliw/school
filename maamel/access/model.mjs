import {queryRows} from './query.mjs';
import {taskId,result} from '../office-common/model.mjs';
export const tasks=[
 {id:'olympic-queries',page:84,title:'استعلامات نتائج السباحة',instructions:'استخدم قاعدة التدريب ذات السجلات الاصطناعية. أنشئ استعلام ٥٠ متر رجال يعرض الاسم واللقب والجنسية والوقت مرتّبًا تصاعديًا. أنشئ استعلام اللاعبين السعوديين بعرض الحدث والاسم والعائلة وفرزها تصاعديًا.'},
 {id:'swim-report',page:94,title:'تقرير السباحة',instructions:'أنشئ تقرير السباحة بالتخطيط المفصّل يعرض الأسماء والجنسية والوقت للحدثين. جمّع حسب اسم الحدث وافرز داخل المجموعة بالوقت.'},
 {id:'hospital',page:95,title:'قاعدة بيانات المستشفى',instructions:'باستخدام بيانات تجريبية، صمّم جداول المريض والطبيب وطاقم العمل والتشخيص والفاتورة. عيّن المفاتيح والعلاقات. أنشئ نموذجًا لكل جدول وأدخل سجلات، ثم صمّم تقريرًا واستعلامًا يعرض المرضى أبجديًا مع الطبيب والتشخيص والفاتورة.'},
 {id:'olympic-schema',page:74,title:'إنشاء قاعدة الألعاب الأولمبية',instructions:'صمّم جداول اللاعبين والأحداث والميداليات والنتائج لسباقَي السباحة الحرة. عيّن المفاتيح الأساسية واربط النتائج بالجداول الثلاثة وفق الرسم في ص٧٤.'},
 {id:'olympic-forms',page:75,title:'نماذج بيانات السباحة',instructions:'استخدم معالج النماذج لإنشاء نماذج اللاعبين والأحداث والميداليات. اختر حقول كل نموذج ثم افتحه وأدخل بيانات تجريبية، واحفظ السجلات.'}
];
const definitions=[
 ['اللاعبين',['هوية_اللاعب','اسم_العائلة','الاسم_الأول','الجنسية'],[[1,'عائلة أ','سباح أ','السعودية'],[2,'عائلة ب','سباح ب','تونس'],[3,'عائلة ج','سباح ج','السعودية']]],
 ['الأحداث',['رقم_الحدث','اسم_الحدث'],[[1,'٥٠ متر رجال'],[2,'١٠٠ متر رجال']]],
 ['الميداليات',['معرف_الترتيب','اسم_الميدالية'],[[1,'ذهبية'],[2,'فضية']]],
 ['النتائج',['معرف_الترتيب','الوقت','رقم_الحدث','هوية_اللاعب'],[[2,26,1,1],[1,24,1,2],[1,51,2,3]]]
];
export function initial(task){
 const db={name:'',tables:[],relationships:[],forms:[],queries:[],reports:[]};
 const id=taskId(task);
 if(!['olympic-forms','olympic-queries','swim-report'].includes(id))return db;
 db.name='الألعاب_الأولمبية';
 for(const [name,names,rows] of definitions){
  const fields=names.map((f,i)=>({name:f,type:i===0||name==='النتائج'?'رقم':'نص مختصر',pk:name==='النتائج'?i!==1:i===0,size:255}));
  db.tables.push({name,fields,nextId:rows.length+1,records:id==='olympic-forms'?[]:rows.map(row=>Object.fromEntries(names.map((f,i)=>[f,row[i]])))});
 }
 db.relationships=definitions.slice(0,3).map(([parent,[key]])=>({parent,parentField:key,child:'النتائج',childField:key,integrity:true}));return db;
}
const normalize=value=>String(value??'').replace(/[أإآ]/g,'ا').replace(/[\s_ـ]/g,'');
export function grade(s,task){
 const tables=Array.isArray(s?.tables)?s.tables:[],forms=Array.isArray(s?.forms)?s.forms:[],links=Array.isArray(s?.relationships)?s.relationships:[];
 const find=name=>tables.find(t=>normalize(t?.name)===normalize(name));
 const players=find('اللاعبين'),events=find('الأحداث'),medals=find('الميداليات'),scores=find('النتائج');
 const id=taskId(task);
 const runs=(spec,min=1)=>{try{return queryRows(s,spec).length>=min;}catch{return false;}};
 const hasColumns=(q,cols)=>cols.every(col=>q.fields?.some(([,f])=>normalize(f)===normalize(col)));
 if(id==='olympic-queries'){
  const expressions=s.queries||[];
  const race=expressions.some(q=>hasColumns(q,['اسم_العائلة','الاسم_الأول','الجنسية','الوقت'])&&q.filter?.[1]==='اسم_الحدث'&&/[٥5][٠0]/.test(q.value)&&q.sort?.[0]?.[1]==='الوقت'&&runs(q,2));
  const saudis=expressions.some(q=>hasColumns(q,['اسم_الحدث','الاسم_الأول','اسم_العائلة'])&&q.filter?.[1]==='الجنسية'&&q.value==='السعودية'&&['اسم_الحدث','الاسم_الأول','اسم_العائلة'].every((f,i)=>q.sort?.[i]?.[1]===f)&&runs(q,2));
  return result([[race,'استعلام سباق ٥٠ مترًا بالوقت التصاعدي'],[saudis,'تصفية الجنسية وفرز أسماء الأحداث والسباحين']]);
 }
 if(id==='swim-report'){
  const r=(s.reports||[]).find(r=>normalize(r.name)==='تقريرالسباحة');
  return result([[r&&hasColumns(r,['اسم_الحدث','الاسم_الأول','اسم_العائلة','الجنسية','الوقت'])&&runs(r,3),'حقول التقرير من الجداول المرتبطة'],[r?.group?.[1]==='اسم_الحدث'&&r.sort?.[0]?.[1]==='الوقت','تجميع الأحداث وترتيب الأوقات'],[r?.layout==='outline','التخطيط المفصل']]);
 }
 if(id==='hospital'){
  const expected=[/مريض|مرضى/,/طبيب|أطباء/,/طاقم|موظف/,/تشخيص/,/فاتورة|فواتير/],chosen=expected.map(re=>tables.find(t=>re.test(t.name)));
  const report=s.reports?.some(r=>runs(r));
  return result([[chosen.every(t=>t?.fields?.some(f=>f.pk)),'الجداول الخمسة ومفاتيحها'],[chosen.every(t=>t?.records?.length&&forms.some(f=>f.table===t.name)),'نموذج وسجلات لكل جدول'],[report,'تقرير يعرض سجلات'],[(s.queries||[]).some(q=>chosen[0]&&q.sort?.[0]?.[0]===chosen[0].name&&[0,1,3,4].every(i=>chosen[i]&&q.fields.some(([t])=>t===chosen[i].name))&&runs(q)),'استعلام المرضى المرتب مع الطبيب والتشخيص والفاتورة']]);
 }
 if(taskId(task)==='olympic-forms')return result([players,events,medals].map((t,i)=>{
  const f=t&&forms.find(f=>f.table===t.name&&f.fields?.length>=2&&f.fields.every(k=>t.fields.some(field=>field.name===k)));
  return [f&&t.records?.some(row=>f.fields.every(k=>row[k]!=null&&String(row[k]).trim())),['نموذج اللاعبين وسجلاته','نموذج الأحداث وسجلاته','نموذج الميداليات وسجلاته'][i]];
 }));
 const has=(table,fields)=>fields.every(k=>table?.fields?.some(f=>normalize(f.name)===normalize(k)));
 const related=t=>t&&scores&&links.some(r=>r.parent===t.name&&r.child===scores.name&&t.fields.some(f=>f.pk&&f.name===r.parentField)&&scores.fields.some(f=>f.name===r.childField));
 return result([[normalize(s?.name)==='الالعابالاولمبية','تسمية قاعدة الألعاب الأولمبية'],[has(players,['هوية_اللاعب','اسم_العائلة','الاسم_الأول','الجنسية'])&&players.fields.some(f=>normalize(f.name)==='هويةاللاعب'&&f.pk&&f.type==='رقم'),'تصميم جدول اللاعبين'],
 [has(events,['رقم_الحدث','اسم_الحدث'])&&has(medals,['معرف_الترتيب','اسم_الميدالية']),'حقول الأحداث والميداليات'],[has(scores,['معرف_الترتيب','الوقت','هوية_اللاعب','رقم_الحدث']),'حقول النتائج'],...[players,events,medals].map((t,i)=>[related(t),'ربط النتائج بجدول '+['اللاعبين','الأحداث','الميداليات'][i]])]);
}
