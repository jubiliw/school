export const tasks=[{id:'shared-meals',title:'مشاركة مستند الوجبات وصوره',page:277,instructions:'أنشئ مجلدًا وارفع إليه مستند الوجبات وصوره كملفات منفصلة. شاركه مع عنوان تدريبي من الدليل وأضف وصفًا وامنح إذن التحرير.'}];
export function initial(){return {folders:[],current:null};}
export function imageType(file){
 const ext=String(file?.name??'').split('.').pop().toLowerCase();
 return ({png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp'})[ext]??null;
}
export function rotatePhoto(file){
 return {...file,turns:((file.turns??0)+1)%4};
}
tasks.push({id:'photo-gallery',title:'عرض الصور في المجلد',page:273,instructions:'ارفع صورتين إلى مجلد واحد وافتح إحداهما. جرّب عرض الشرائح ثم أوقفه، ودوّر صورة ربع دورة. يمكنك تنزيل الأصل أو العودة إلى قائمة الملفات.'});
tasks.push({id:'population-team',title:'مجلد فريق التعداد السكاني',page:281,instructions:'اجمع ملفات بحث التعداد السكاني والمدن الرئيسة في مجلد فريقك. ارفع ملف بيانات أو مستند بحث، ثم شارك المجلد مع مجموعتين من دليل التدريب بإذن التحرير. قدّم النتائج في معمل العروض.'});
tasks.push({id:'offline-copy',page:73,title:'تحميل مستند وتنزيل نسخة محلية',instructions:'أنشئ مجلدًا ثم حمّل مستندًا تدريبيًا من جهازك إلى المجلد. اضغط اسم الملف لتنزيل نسخة للعمل دون اتصال.'},
 {id:'share-file',page:74,title:'مشاركة مستند محدد',instructions:'حمّل مستندًا ثم افتح مشاركة الملف وحده. اختر مستلمًا من الدليل التدريبي، أضف رسالة وامنحه صلاحية التحرير.'});
export function grade(s,id){
 if(id==='offline-copy'||id==='share-file'){
  const docs=(s?.folders||[]).flatMap(folder=>folder.files||[]).filter(file=>file.data&&/\.(?:docx?|odt|txt|csv|xlsx)$/i.test(file.name));
  const grades=docs.map(file=>id==='offline-copy'?(file.downloaded?100:50):25*(1+Number(!!file.share?.recipients?.length)+Number(!!file.share?.message?.trim())+Number(file.share?.edit===true)));
  return {score:Math.max(0,...grades),feedback:'يُفحص المستند الذي حمّلته وإجراء التنزيل أو إعدادات مشاركة الملف.'};
 }
 if(id==='population-team'){
  const scores=(s?.folders??[]).map(f=>{
   const dataset=f.files?.some(file=>/\.(csv|xlsx|docx?|txt|odt)$/i.test(file.name)&&file.data);
   const reviewers=new Set((f.share?.recipients??[]).filter(email=>['science@example.test','arts@example.test','tech@example.test'].includes(email)));
   return 20*Number(Boolean(f.name?.trim()))+30*Number(Boolean(dataset))+30*Number(reviewers.size>=2)+20*Number(f.share?.edit===true);
  });
  return {score:Math.max(0,...scores),feedback:'يُفحص ملف البحث وأعضاء الفريق وإذن التحرير. يراجع المعلم صحة البيانات ومصادرها في العرض.'};
 }
 if(id==='photo-gallery'){
  const scores=(s?.folders??[]).map(f=>{
   const photos=(f.files??[]).filter(file=>imageType(file)&&file.data);
   return 50*Number(photos.length>=2)+50*Number(photos.some(file=>file.turns===1));
  });
  return {score:Math.max(0,...scores),feedback:'يُفحص وجود الصورتين وحفظ ربع دورة لإحداهما في المجلد.'};
 }
 const scores=(Array.isArray(s?.folders)?s.folders:[]).filter(f=>typeof f?.name==='string'&&f.name.trim()).map(f=>{
  const files=Array.isArray(f.files)?f.files:[],has=rx=>files.some(x=>rx.test(x?.name)&&typeof x.data==='string'&&x.data.length>0);
  return 10+25*Number(has(/\.(docx?|odt|txt|json)$/i))+20*Number(has(/\.(png|jpe?g|webp)$/i))+15*Number(Boolean(f.share?.recipients?.length))+15*Number(Boolean(f.share?.message?.trim()))+15*Number(f.share?.edit===true);
 });
 return {score:Math.max(0,...scores),feedback:'المعيار: مجلد، مستند، صورة منفصلة، مستلم، وصف، وإذن تحرير. يراجع المعلم محتوى المستند والصور.'};
}
