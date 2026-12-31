import {queryRows} from './query.mjs';
import {taskId,result} from '../office-common/model.mjs';
export const tasks=[
 {id:'report-text-size',page:91,title:'تغيير حجم خط التقرير ومحاذاته',instructions:'افتح تقرير بيانات الطلبة. اختر 24 نقطة للعنوان، ثم حدّد 16 نقطة لقيم الاسم ووسّط محاذاتها. طبّق التغييرات وراجع التقرير.'},
 {id:'school-layout',page:90,title:'تعديل تخطيط تقرير الطلبة',instructions:'افتح تقرير بيانات الطلبة، ثم اختر تنسيق تخطيط التقرير. أخفِ تسمية الاسم وحاذِ قيمه إلى اليمين. اسحب إحدى قيم الاسم نحو اليمين أو استخدم شريط الإزاحة. اجعل عنوان التقرير وحقل رقم الفصل بخط غامق ثم طبّق التعديلات.'},
 {id:'grade-field-rule',page:54,title:'ضبط خصائص حقل الدرجة',instructions:'في جدول درجات الطلبة أنشئ حقلًا رقميًا باسم الدرجة التجريبية. اجعله مطلوبًا وحدد قيمته الافتراضية 50، وأدخل قاعدة <=50 ثم اختبر إدخال 51 و49.'},
 {id:'school-report',page:86,title:'تقرير بيانات الطلبة',instructions:'أنشئ تقرير بيانات الطلبة من جميع حقول جدول الطلبة عدا رقم الطالب. جمّع حسب رقم الفصل ثم الاسم، وافرز بالعناوين الوطنية تصاعديًا واختر التخطيط المفصّل.'},
 {id:'school-under95',page:80,title:'استعلام الدرجات الأقل من 95',instructions:'في قاعدة التدريب أنشئ استعلامًا يعرض اسم الطالب واسم المادة والدرجة النهائية من الجداول المرتبطة. حدّد معيار الدرجة أقل من 95 ثم احفظ الاستعلام وشغّله.'},
 {id:'school-tables',page:50,title:'تصميم قاعدة درجات المدرسة',instructions:'أنشئ قاعدة بيانات وجداول بيانات الطلبة والمواد الدراسية ودرجات الطلبة. عرّف حقلي رقم الطالب ورقم المادة كمفتاحين أساسيين في جدولي الطلبة والمواد، واضبط الاسم ليكون نصًا مطلوبًا.'},
 {id:'school-links',page:62,title:'ربط الدرجة بالطالب والمادة',instructions:'في أدوات العلاقات اربط رقم الطالب ورقم المادة من جدولي الطلبة والمواد بنظيريهما في درجات الطلبة وفعّل التكامل المرجعي للعلاقتين.'},
 {id:'school-form',page:67,title:'إدخال بيانات طالب بنموذج',instructions:'أنشئ بمعالج النماذج نموذجًا لبيانات الطلبة يشمل جميع الحقول. افتحه وأدخل سجلين باسمين تجريبيين مختلفين ثم تنقّل بينهما.'},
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
 if(['grade-field-rule','school-links','school-form','school-under95','school-report','school-layout','report-text-size'].includes(id)){
  db.name='درجات المدرسة';
  for(const [name,key,textFields,numbers] of [
   ['بيانات الطلبة','رقم الطالب',['الاسم','اسم العائلة','الصف الدراسي'],['رقم الفصل']],
   ['المواد الدراسية','رقم المادة',['اسم المادة'],[]],
   ['درجات الطلبة','رقم الدرجة',[],['رقم الطالب','رقم المادة','درجة الفصل الدراسي الأول','درجة الفصل الدراسي الثاني']]]){
   db.tables.push({name,records:[],nextId:1,fields:[{name:key,type:'ترقيم تلقائي',pk:true},
    ...textFields.map(n=>({name:n,type:'نص مختصر',size:255,required:n==='الاسم'||n==='اسم المادة'})),
    ...numbers.map(n=>({name:n,type:'رقم'}))]});
  }
  if(['school-report','school-layout','report-text-size'].includes(id)){
   const pupils=db.tables[0];
   pupils.fields.push({name:'العنوان الوطني',type:'نص مختصر',size:255});
   const records=[[1,'نور','أ','الثالث',2,'تدريب 3'],[2,'نور','ب','الثالث',1,'تدريب 2'],[3,'سعد','ج','الثالث',1,'تدريب 4'],[4,'نور','د','الثالث',1,'تدريب 1']];
   pupils.records=records.map(row=>Object.fromEntries(pupils.fields.map((f,i)=>[f.name,row[i]])));
   pupils.nextId=5;
   if(id!=='school-report')db.reports.push({name:'بيانات الطلبة',fields:pupils.fields.slice(1).map(f=>[pupils.name,f.name]),sort:[],layout:'table'});
  }
  if(id==='school-under95'){
   const [students,subjects,grades]=db.tables;
   grades.fields.push({name:'الدرجة النهائية',type:'رقم'});
   const data=[[[1,'سلمى','أ','الثالث',1],[2,'خالد','ب','الثالث',1],[3,'نورة','ج','الثالث',1]],[[1,'العلوم'],[2,'الرياضيات']],[[1,1,1,91,93,92],[2,2,2,94,96,95],[3,3,1,82,88,85]]];
   db.tables.forEach((t,i)=>{t.records=data[i].map(row=>Object.fromEntries(t.fields.map((f,j)=>[f.name,row[j]])));t.nextId=t.records.length+1;});
   db.relationships=[students,subjects].map(t=>({parent:t.name,parentField:t.fields[0].name,child:grades.name,childField:t.fields[0].name,integrity:true}));
  }
  return db;
 }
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
 if(id==='report-text-size'){
  const format=s?.reports?.find(r=>r.name==='بيانات الطلبة')?.format,field=format?.fields?.[JSON.stringify(['بيانات الطلبة','الاسم'])];
  return result([[format?.titleSize===24,'حجم عنوان التقرير'],[field?.size===16,'حجم قيم الاسم'],[field?.align==='center','توسيط قيم الاسم']]);
 }
 if(id==='school-layout'){
  const report=s?.reports?.find(r=>r.name==='بيانات الطلبة'),style=name=>report?.format?.fields?.[JSON.stringify(['بيانات الطلبة',name])];
  return result([[style('الاسم')?.hide&&style('الاسم')?.align==='right','إخفاء تسمية الاسم ومحاذاة القيم يمينًا'],[style('الاسم')?.shift>0,'نقل موضع قيم الاسم إلى اليمين'],[report?.format?.bold&&style('رقم الفصل')?.bold,'تمييز العنوان ورقم الفصل']]);
 }
 const runs=(spec,min=1)=>{try{return queryRows(s,spec).length>=min;}catch{return false;}};
 const hasColumns=(q,cols)=>cols.every(col=>q.fields?.some(([,f])=>normalize(f)===normalize(col)));
 if(id==='grade-field-rule'){
  const f=find('درجات الطلبة')?.fields?.find(field=>normalize(field.name)===normalize('الدرجة التجريبية'));
  return result([[f?.type==='رقم','حقل رقمي'],[f?.required===true,'إلزام إدخال الدرجة'],[String(f?.defaultValue)==='50','قيمة افتراضية 50'],[/^<=\s*50$/.test(f?.rule||''),'حد أعلى للدرجة']]);
 }
 if(id==='school-tables'||id==='school-links'||id==='school-form'){
  const pupils=find('بيانات الطلبة'),subjects=find('المواد الدراسية'),marks=find('درجات الطلبة');
  const field=(table,name)=>table?.fields?.find(f=>normalize(f.name)===normalize(name));
  if(id==='school-links')return result([[pupils,'رقم الطالب'],[subjects,'رقم المادة']].map(([t,k])=>[
   t&&marks&&links.some(r=>r.parent===t.name&&r.child===marks.name&&r.parentField===k&&r.childField===k&&r.integrity===true),'علاقة مع تكامل مرجعي عبر '+k]));
  if(id==='school-form'){
   const all=pupils&&forms.some(f=>f.table===pupils.name&&pupils.fields.every(col=>f.fields?.includes(col.name)));
   const names=new Set((pupils?.records||[]).filter(r=>pupils.fields.every(f=>String(r[f.name]??'').trim())).map(r=>String(r['الاسم']).trim()));
   return result([[all,'نموذج بجميع حقول الطلبة'],[names.size>=2,'سجلان مكتملان لطالبين مختلفين']]);
  }
  return result([[Boolean(s.name?.trim())&&pupils&&subjects&&marks,'القاعدة وجداولها الثلاثة'],
   [field(pupils,'رقم الطالب')?.pk&&field(subjects,'رقم المادة')?.pk,'مفتاحا الطالب والمادة'],
   [field(pupils,'الاسم')?.type==='نص مختصر'&&field(pupils,'الاسم')?.required,'الاسم حقل نصي مطلوب'],
   [['رقم الطالب','رقم المادة','درجة الفصل الدراسي الأول','درجة الفصل الدراسي الثاني'].every(k=>field(marks,k)?.type==='رقم'),'حقول ربط الدرجات وقيم الفصلين']]);
 }
 if(id==='school-under95'){
  const good=(s.queries||[]).some(q=>q.operator==='lt'&&Number(q.value)===95&&q.filter?.join('/')==='درجات الطلبة/الدرجة النهائية'&&[['بيانات الطلبة','الاسم'],['المواد الدراسية','اسم المادة'],['درجات الطلبة','الدرجة النهائية']].every(pair=>q.fields?.some(f=>f[0]===pair[0]&&f[1]===pair[1]))&&runs(q));
  return result([[good,'استعلام يجمع الاسم والمادة والدرجة ويطبّق الحد الأعلى']]);
 }
 if(id==='school-report'){
  const pupils=find('بيانات الطلبة');
  const matches=(s.reports||[]).some(r=>{
   const expected=pupils?.fields.filter(f=>!f.pk)||[];
   const key=name=>JSON.stringify([pupils?.name,name]);
   return expected.length&&r.fields?.length===expected.length&&expected.every(f=>r.fields.some(pair=>JSON.stringify(pair)===key(f.name)))&&
    JSON.stringify(r.group)===key('رقم الفصل')&&JSON.stringify(r.subgroup)===key('الاسم')&&JSON.stringify(r.sort?.[0])===key('العنوان الوطني')&&
    !r.descending?.includes(key('العنوان الوطني'))&&r.layout==='outline'&&normalize(r.name)===normalize('بيانات الطلبة')&&runs(r,4);
  });
  return result([[matches,'حقول التقرير وتجميع الفصل ثم الاسم وترتيب العناوين']]);
 }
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
