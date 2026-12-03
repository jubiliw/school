import {result,taskId} from '../office-common/model.mjs';
export {initial} from '../studio/video.mjs';
export const tasks=[
 {id:'wildlife-effects',page:63,title:'الفيديو النهائي عن الحياة البرية',instructions:'افتح فيلم الحياة البرية. حرّك عنوان الحياة البرية أسفل الشاشة من اليمين إلى اليسار، وأضف انتقال الانزلاق بين اللقطات. أدرج الصوت في الحياة البرية، واضبط مستواه وتلاشي البداية والنهاية. صدّر باسم فيديو عن الحياة البرية بصيغة MP4.'},
 {id:'hobby-effects',page:63,title:'تحرير فيلم الهواية',instructions:'حرّر فيلم هوايتك بإدراج نص متحرك وانتقال بين اللقطات. أضف مسارًا صوتيًا واضبط مستواه وتلاشي البداية والنهاية.'},
 {id:'school-film',page:64,title:'مشروع فيديو المدرسة',instructions:'اختر مع فريقك موضوعًا من التقنيات الحديثة أو التدوير أو المدن الذكية أو الظواهر السلبية. اجمع مواد مناسبة، ورتّبها وحرّر ألوانها وأضف النص والمؤثرات والانتقالات والصوت، ثم صدّر الفيلم واعرضه على زملائك. يراجع المعلم جودة المحتوى والعمل الجماعي.'},{id:'wildlife-colors',page:47,title:'الحياة البرية · مرشحات اللون',instructions:'استورد صور ومقاطع مجلد G8.S3.1.2 من جهازك وأضفها إلى المخطط الزمني. طبّق موازنة الأبيض وتدريج الألوان والبني الداكن على لقطات المشروع، ثم احفظه باسم الحياة البرية.'},{id:'hobby-film',page:47,title:'فيلم عن هوايتي المفضلة',instructions:'اختر لقطات من جهازك تعبّر عن هوايتك، وأضفها إلى المخطط الزمني بالترتيب الذي تريده ثم احفظ مشروعك في المستندات لتعود إليه في الدرس التالي. يراجع المعلم ملاءمة المحتوى لموضوع الفيلم.'}];
export function grade(state,task){
 const clips=Array.isArray(state?.clips)?state.clips:[],files=Array.isArray(state?.files)?state.files:[];
 const valid=clips.length>0&&clips.every(c=>files.some(f=>f.id===(c.fileId??c.id)&&Number.isFinite(f.duration)&&c.end<=f.duration+.001)&&c.start>=0&&c.end>c.start);
 const saved=state?.projectName&&state.projects?.some?.(p=>p.name===state.projectName&&JSON.stringify(p.clips)===JSON.stringify(clips));
 const id=taskId(task);
 if(['wildlife-effects','hobby-effects','school-film'].includes(id)){
  const a=state?.audio,exported=state?.lastExport,matched=exported&&JSON.stringify(exported.clips)===JSON.stringify(clips)&&JSON.stringify(exported.audio)===JSON.stringify(a);
  const sound=typeof a?.id==='string'&&a.duration>0,caption=clips.some(c=>typeof c.caption==='string'&&c.caption.trim()&&(id!=='wildlife-effects'||c.caption.trim()==='الحياة البرية')&&(id==='school-film'||c.motion===true));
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
