import {result} from '../office-common/model.mjs';
export {initial} from '../studio/video.mjs';
export const tasks=[{id:'hobby-film',page:47,title:'فيلم عن هوايتي المفضلة',instructions:'اختر لقطات من جهازك تعبّر عن هوايتك، وأضفها إلى المخطط الزمني بالترتيب الذي تريده ثم احفظ مشروعك في المستندات لتعود إليه في الدرس التالي. يراجع المعلم ملاءمة المحتوى لموضوع الفيلم.'}];
export function grade(state){
 const clips=Array.isArray(state?.clips)?state.clips:[],files=Array.isArray(state?.files)?state.files:[];
 const valid=clips.length>0&&clips.every(c=>files.some(f=>f.id===(c.fileId??c.id)&&Number.isFinite(f.duration)&&c.end<=f.duration+.001)&&c.start>=0&&c.end>c.start);
 const saved=state?.projectName&&state.projects?.some?.(p=>p.name===state.projectName&&JSON.stringify(p.clips)===JSON.stringify(clips));
 return result([[valid,'تسلسل لقطات من ملفات المشروع'],[valid&&saved,'حفظ التسلسل الحالي باسم في المستندات']]);
}
