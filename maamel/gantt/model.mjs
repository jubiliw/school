import {result,taskId} from '../office-common/model.mjs';
export const priorities=[['lowest','الأدنى'],['low','منخفضة'],['normal','عادية'],['high','مرتفعة'],['highest','الأعلى']];
export const tasks=[
 {id:'dependent-milestone',page:38,title:'معلم يعتمد على اكتمال مهمتين',instructions:'أنشئ مهمتين مسمّاتين بمدتين مختلفتين. أضف معلمًا للفحص النهائي واجعله يعتمد على اكتمال المهمتين ثم راقب موقعه الزمني.'},
 {id:'task-priority',page:34,title:'ضبط أولوية المهمة',instructions:'أنشئ مشروعًا بمهمتين مختلفتين. عيّن الأولوية الأعلى للمهمة العاجلة واترك الأخرى بأولوية عادية. احفظ الخطة.'},
 {id:'robot-plan',page:35,title:'خطة مسابقة الروبوت',instructions:'سمّ المشروع، وجدول مهامه وحدد المهام الفرعية.'},
 {id:'website-plan',page:36,title:'خطة تصميم موقع',instructions:'جدول إعداد المحتوى والتصميم والبرمجة والاختبار والإطلاق، وعيّن الموارد وحدّث التقدم.'},
 {id:'recycling-plan',page:36,title:'خطة منصة إعادة التدوير',instructions:'أنشئ ثلاث مهام رئيسة لكل منها مهام فرعية. احفظ باسم مشروع منصة إعادة التدوير ثم أغلق الملف.'},
 {id:'robot-finish',page:50,title:'إتمام خطة مسابقة الروبوت',instructions:'افتح خطة المسابقة وحدد مواعيدها النهائية ومعالمها والأدوار. صف التحديات وصدّر المخطط كصورة.'},
 {id:'recycling-team',page:51,title:'فريق منصة إعادة التدوير',instructions:'افتح خطة المنصة، وأضف أعضاء الفريق وأدوارهم وعيّن المهام والتبعيات. أجّل المشروع عامًا واحفظه.'},
 {id:'infrastructure',page:52,title:'خطة مشروع تنموي',instructions:'اختر محطات الشحن أو شبكة النقل أو المستشفى. اكتب المتطلبات وحدد المهام والأدوار والمعالم والتتابع والتزامن.'}
];
export const initial=()=>({name:'',requirements:'',rows:[],members:[],shift:null,image:null,file:null,closed:false});
export const day=date=>/^\d{4}-\d{2}-\d{2}$/.test(date)?Date.parse(date+'T00:00:00Z')/86400000:NaN;
export const snapshot=s=>structuredClone({name:s.name,requirements:s.requirements,rows:s.rows,members:s.members||[],shift:s.shift||null});
export function schedule(rows){
 const map=new Map(rows.map(r=>[r.id,r])),dates=new Map();
 function visit(r,path){
  if(dates.has(r.id))return dates.get(r.id);
  if(path.has(r.id))throw Error('توجد حلقة بين المهام');
  let start=day(r.start);
  if(!Number.isFinite(start)||!Number.isInteger(r.days)||r.days<1||r.days>3650)throw Error('راجع تاريخ البداية والمدة');
  if(r.alsoAfter!==undefined&&!Array.isArray(r.alsoAfter))throw Error('قائمة تبعيات غير صالحة');
  for(const predecessor of new Set([r.after,...(r.alsoAfter||[])].filter(Boolean))){
   if(!map.has(predecessor))throw Error('المهمة السابقة غير موجودة');
   start=Math.max(start,visit(map.get(predecessor),new Set([...path,r.id])).end);
  }
  const span={start,end:start+(r.milestone?0:r.days)};dates.set(r.id,span);return span;
 }
 for(const r of rows)visit(r,new Set());return dates;
}
export function grade(s,task){
 const rows=Array.isArray(s?.rows)?s.rows:[],id=taskId(task);
 let spans;try{spans=schedule(rows)}catch{spans=new Map()}
 const named=rows.filter(r=>r.name?.trim()&&spans.has(r.id)),parents=named.filter(r=>!r.parent),sub=parents.filter(p=>named.some(r=>r.parent===p.id)),title=s?.name||'';
 const checks=[[!!title.trim(),'تسمية المشروع'],[named.length>=2,'جدولة المهام']];
 if(id==='dependent-milestone'){
  const milestones=named.filter(r=>r.milestone&&r.name!=='مهمة جديدة');
  const linked=milestones.map(r=>named.filter(q=>!q.milestone&&q.name!=='مهمة جديدة'&&[r.after,...(r.alsoAfter||[])].includes(q.id)));
  checks.push([milestones.length>0,'معلم الفحص'],[linked.some(tasks=>new Set(tasks.map(q=>q.name.trim())).size>=2),'مهمتان سابقتان للمعلم'],[linked.some(tasks=>new Set(tasks.map(q=>q.days)).size>=2),'مدتان مختلفتان']);
 }else if(id==='task-priority'){
  const tasks=named.filter(r=>r.name.trim()!=='مهمة جديدة');
  checks.push([tasks.some(r=>r.priority==='highest'&&tasks.some(q=>q.name.trim()!==r.name.trim()&&(q.priority||'normal')==='normal')),'مهمتان بأولويتين مختلفتين'],[JSON.stringify(s.file)===JSON.stringify(snapshot(s)),'حفظ الأولويات']);
 }else if(id==='website-plan'){
  for(const [re,label] of [[/محتوى/,'المحتوى'],[/تصميم|تخطيط/,'التصميم'],[/برمجة|ترميز|كود/,'البرمجة'],[/اختبار|فحص/,'الاختبار'],[/إطلاق|اطلاق|نشر/,'الإطلاق']])checks.push([named.some(r=>re.test(r.name)),label]);
  checks.push([named.every(r=>r.owner?.trim())&&named.length>0,'تعيين الموارد'],[named.some(r=>r.progress>0),'متابعة التقدم']);
 }else if(id==='recycling-plan')checks.push([parents.length===3&&sub.length===3,'ثلاث مهام رئيسة تتفرع منها مهام'],[title.trim()==='مشروع منصة إعادة التدوير'&&s.closed&&JSON.stringify(s.file)===JSON.stringify(snapshot(s)),'الحفظ بالاسم المطلوب والإغلاق']);
 else if(id==='robot-finish')checks.push([/روبوت/.test(title),'خطة مسابقة الروبوت'],[named.some(r=>Number.isFinite(day(r.deadline))),'موعد نهائي'],[named.some(r=>r.milestone),'معلم رئيس'],[named.some(r=>r.owner?.trim()),'تعيين الأدوار'],[s.requirements?.trim(),'تحديات المشروع'],[s.image===JSON.stringify(snapshot(s)),'تصدير المخطط الحالي']);
 else if(id==='recycling-team'){
  const team=s.members||[];
  checks.push([title.trim()==='مشروع منصة إعادة التدوير','ملف المنصة'],[team.length>=2&&team.every(m=>m.name.trim()&&m.role.trim()&&named.some(r=>r.owner===m.name)),'الأعضاء والأدوار وتعيين المهام'],[named.some(r=>r.after),'التبعيات'],[named.length&&named.every(r=>s.shift?.[r.id]&&nextYear(s.shift[r.id])===r.start),'تأجيل الجدول عامًا'],[JSON.stringify(s.file)===JSON.stringify(snapshot(s)),'حفظ الخطة المحدثة']);
 }
 else if(id==='infrastructure')checks.push([/شحن|نقل|مستشفى/.test(title)&&s.requirements?.trim(),'اختيار المشروع ومتطلباته'],[sub.length>0,'مهام رئيسة وفرعية'],[named.some(r=>r.after),'تتابع المهام'],[named.some(r=>r.milestone),'معلم رئيس'],[named.length&&named.every(r=>r.owner?.trim()),'تعيين الأدوار'],[named.some((r,i)=>named.slice(i+1).some(q=>!r.milestone&&!q.milestone&&r.parent!==q.id&&q.parent!==r.id&&spans.get(r.id).start<spans.get(q.id).end&&spans.get(q.id).start<spans.get(r.id).end)),'تزامن المهام']);
 else checks.push([/روبوت/.test(title),'مسابقة الروبوت'],[sub.length>0,'تقسيم مهمة رئيسة']);
 return result(checks);
}

export function nextYear(date){
 const d=new Date(day(date)*86400000),month=d.getUTCMonth();
 d.setUTCFullYear(d.getUTCFullYear()+1);if(month!==d.getUTCMonth())d.setUTCDate(0);
 return d.toISOString().slice(0,10);
}
