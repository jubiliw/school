import {titleMoves} from '../studio/title-motion.mjs';
import {result,taskId} from '../office-common/model.mjs';
export {initial} from '../studio/video.mjs';
export const tasks=[
 {id:'split-extract',page:156,title:'تقسيم فيديو واستخراج صوته',instructions:'أضف فيديو قصيرًا له صوت إلى المخطط الزمني. حرّك مؤشر التشغيل إلى منتصف المقطع وقسّمه. حدّد أحد الجزأين واستخرج صوته في ملف WAV.'},
 {id:'still-duration',page:31,title:'تغيير مدة عرض الصورة الثابتة',instructions:'أضف صورة ثابتة من جهازك إلى قائمة التشغيل ثم أدرجها في المخطط الزمني. مدّد عرضها إلى ست ثوانٍ باستخدام مقبض المدة أو حقلي البداية والنهاية.'},
 {id:'gain-minus-twenty',page:58,title:'خفض الصوت بمقدار عشرين ديسيبل',instructions:'أدرج ملفًا صوتيًا في مسار الصوت. اضبط الكسب على ‎−20 ديسيبل واستمع إلى النتيجة.'},
 {id:'two-audio-fades',page:60,title:'تلاشي الصوت عند طرفي المقطع',instructions:'أضف مسارًا صوتيًا وحدّد مدة تلاشي البداية ومدة تلاشي النهاية. استمع إلى بداية المقطع ونهايته.'},
 {id:'riyadh-timeline-export',page:61,title:'تصدير فيلم الرياض من المخطط الزمني',instructions:'أضف لقطاتك إلى المخطط الزمني بالترتيب المطلوب ثم صدّر الفيلم باسم الرياض_المملكة العربية السعودية. استخدم MP4 إذا كان المتصفح يدعمه؛ يقبل المعمل WebM عند توفره بدلًا منه.'},
 {id:'story-script',page:44,title:'سيناريو الموقف الأخلاقي',instructions:'اختر مع فريقك موقفًا أخلاقيًا واكتب حوار الشخصيات وأحداث كل مشهد في مخطط القصة. المطلوب أربعة مشاهد.'},
 {id:'shot-list',page:45,title:'جدول لقطات القصة',instructions:'في مخطط القصة صف لقطتين لكل مشهد بالترتيب، ليضم جدول التصوير ثماني لقطات.'},
 {id:'storyboard',page:46,title:'رسم القصة المصورة',instructions:'ارسم لقطاتك الثماني بترتيب المشاهد، وأضف أسهم الحركة إذا احتاجتها القصة. يراجع المعلم الرسومات وترابطها.'},
 {id:'wildlife-effects',page:63,title:'الفيديو النهائي عن الحياة البرية',instructions:'افتح فيلم الحياة البرية. حرّك عنوان الحياة البرية أسفل الشاشة من اليمين إلى اليسار، وأضف انتقال الانزلاق بين اللقطات. أدرج الصوت في الحياة البرية، واضبط مستواه وتلاشي البداية والنهاية. صدّر باسم فيديو عن الحياة البرية بصيغة MP4.'},
 {id:'hobby-effects',page:63,title:'تحرير فيلم الهواية',instructions:'حرّر فيلم هوايتك بإدراج نص متحرك وانتقال بين اللقطات. أضف مسارًا صوتيًا واضبط مستواه وتلاشي البداية والنهاية.'},
 {id:'school-film',page:64,title:'مشروع فيديو المدرسة',instructions:'اختر مع فريقك موضوعًا من التقنيات الحديثة أو التدوير أو المدن الذكية أو الظواهر السلبية. اجمع مواد مناسبة، ورتّبها وحرّر ألوانها وأضف النص والمؤثرات والانتقالات والصوت، ثم صدّر الفيلم واعرضه على زملائك. يراجع المعلم جودة المحتوى والعمل الجماعي.'},{id:'wildlife-colors',page:47,title:'الحياة البرية · مرشحات اللون',instructions:'استورد صور ومقاطع مجلد G8.S3.1.2 من جهازك وأضفها إلى المخطط الزمني. طبّق موازنة الأبيض وتدريج الألوان والبني الداكن على لقطات المشروع، ثم احفظه باسم الحياة البرية.'},{id:'hobby-film',page:47,title:'فيلم عن هوايتي المفضلة',instructions:'اختر لقطات من جهازك تعبّر عن هوايتك، وأضفها إلى المخطط الزمني بالترتيب الذي تريده ثم احفظ مشروعك في المستندات لتعود إليه في الدرس التالي. يراجع المعلم ملاءمة المحتوى لموضوع الفيلم.'}];
export function grade(state,task){
 const clips=Array.isArray(state?.clips)?state.clips:[],files=Array.isArray(state?.files)?state.files:[];
 const valid=clips.length>0&&clips.every(c=>files.some(f=>f.id===(c.fileId??c.id)&&Number.isFinite(f.duration)&&(f.kind==='image'?Number.isFinite(c.end):c.end<=f.duration+.001))&&c.start>=0&&c.end>c.start);
 const saved=state?.projectName&&state.projects?.some?.(p=>p.name===state.projectName&&JSON.stringify(p.clips)===JSON.stringify(clips));
 const id=taskId(task);
 if(id==='split-extract'){
  const record=state?.extractedAudio;
  const split=clips.some((left,i)=>{const right=clips[i+1];return right&&left.kind!=='image'&&left.fileId===right.fileId&&left.id!==right.id&&Math.abs(left.end-right.start)<.001;});
  const extracted=record?.samples>0&&clips.some(c=>c.fileId===record.source&&record.start===c.start&&record.end===c.end);
  return result([[valid&&split,'تقسيم مصدر فيديو إلى جزأين متجاورين'],[valid&&extracted,'استخراج صوت جزء محفوظ في المخطط']]);
 }
 if(id==='still-duration'){
  const still=clips.filter(c=>files.some(f=>f.kind==='image'&&f.id===(c.fileId??c.id)));
  return result([[valid&&still.length>0,'إضافة صورة إلى المخطط الزمني'],[valid&&still.some(c=>Math.abs(c.end-c.start-6)<.01),'مدة عرض قدرها ست ثوانٍ']]);
 }
 if(id==='gain-minus-twenty'||id==='two-audio-fades'){
  const a=state?.audio,loaded=!!a?.id&&a.duration>0;
  return result([[loaded,'إدراج المسار الصوتي'],id==='gain-minus-twenty'?[loaded&&Math.abs(a.volume-10)<0.01,'ضبط الكسب على ‎−20 ديسيبل']:[loaded&&a.fadeIn>0&&a.fadeOut>0,'تلاشي بداية المقطع ونهايته']]);
 }
 if(id==='riyadh-timeline-export'){
  const exported=state?.lastExport,updated=valid&&exported&&JSON.stringify(exported.clips)===JSON.stringify(clips)&&JSON.stringify(exported.audio)===JSON.stringify(state.audio||null);
  return result([[valid,'لقطات صالحة في المخطط الزمني'],[updated&&/^video\/(mp4|webm)/.test(exported.type),'تصدير الفيلم الحالي'],[updated&&exported.name==='الرياض_المملكة العربية السعودية','اسم ملف الفيلم']]);
 }
 if(['story-script','shot-list','storyboard'].includes(id)){
  const board=Array.isArray(state?.storyboard)?state.storyboard:[];
  const filled=v=>typeof v==='string'&&v.trim().length>0;
  return result(Array.from({length:id==='story-script'?4:8},(_,i)=>{
   if(id==='story-script')return [filled(board[i]?.script),'سيناريو المشهد '+(i+1)];
   const shot=board[Math.floor(i/2)]?.shots?.[i%2];
   if(id==='shot-list')return [filled(shot?.description),'وصف اللقطة '+(i+1)];
   const drawn=shot?.lines?.some(line=>Array.isArray(line)&&line.length>1&&line.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite))&&line.some(([x,y])=>x!==line[0][0]||y!==line[0][1]));
   return [drawn,'رسم اللقطة '+(i+1)];
  }));
 }
 if(['wildlife-effects','hobby-effects','school-film'].includes(id)){
  const a=state?.audio,exported=state?.lastExport,matched=exported&&JSON.stringify(exported.clips)===JSON.stringify(clips)&&JSON.stringify(exported.audio)===JSON.stringify(a);
  const sound=typeof a?.id==='string'&&a.duration>0,caption=clips.some(c=>typeof c.caption==='string'&&c.caption.trim()&&(id!=='wildlife-effects'||c.caption.trim()==='الحياة البرية')&&(id==='school-film'||titleMoves(c,id==='wildlife-effects')));
  const checks=[[valid&&clips.length>=2,'تسلسل من لقطتين على الأقل'],[valid&&caption,'النص المطلوب وحركته'],[valid&&clips.slice(1).some(c=>c.slideIn===true),'انتقال بين لقطتين'],[sound,'مسار صوتي مدرج']];
  if(id!=='school-film')checks.push([sound&&a.volume>=0&&a.volume<100&&a.fadeIn>0&&a.fadeOut>0,'تعديل مستوى الصوت وتلاشي البداية والنهاية']);
  if(id==='school-film')checks.push([valid&&clips.some(c=>Object.values(c.colors||{}).some(n=>Number.isFinite(n)&&n!==0)),'تحرير ألوان اللقطات'],[valid&&matched,'تصدير النسخة الحالية']);
  if(id==='wildlife-effects')checks.push([valid&&matched&&exported.name==='فيديو عن الحياة البرية'&&exported.type?.startsWith('video/mp4'),'تصدير النسخة الحالية باسم الفيلم وبتنسيق MP4']);
  return result(checks);
 }
 if(id==='wildlife-colors'){
  const has=key=>clips.some(c=>Number.isFinite(c.colors?.[key])&&Math.abs(c.colors[key])>0&&Math.abs(c.colors[key])<=100);
  return result([[valid&&new Set(clips.map(c=>c.fileId??c.id)).size>=2,'وسائط متعددة على المخطط الزمني'],[valid&&has('temperature'),'موازنة اللون الأبيض'],[valid&&['shadows','midtones','highlights'].some(has),'تدريج الألوان'],[valid&&clips.some(c=>c.colors?.sepia>0&&c.colors.sepia<=100),'مرشح البني الداكن'],[valid&&saved&&state.projectName==='الحياة البرية','حفظ مشروع الحياة البرية']]);
 }
 return result([[valid,'تسلسل لقطات من ملفات المشروع'],[valid&&saved,'حفظ التسلسل الحالي باسم في المستندات']]);
}
