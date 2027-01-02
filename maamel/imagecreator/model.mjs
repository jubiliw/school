import {result,taskId} from '../office-common/model.mjs';
import {safeSource} from '../word/picture.mjs';

export const tasks=[
 {id:'prompt-result',page:383,title:'إنشاء صورة من وصف ومراجعتها',instructions:'اكتب وصفًا لمشهد وحدد تفصيلًا تريد ظهوره. استخدم منشئ الصور مع معلمك ثم أرفق الصورة الناتجة. اشرح مدى مطابقتها للوصف.'},
 {id:'compare-results',page:385,title:'مقارنة محاولتين لتوليد صورة',instructions:'استخدم الوصف نفسه لمحاولتين في منشئ الصور. أرفق النتيجتين ثم اختر الأقرب إلى الوصف واشرح الفرق. يستطيع المعلم تزويدك بالنتيجتين.'}
];
export const initial=()=>({prompt:'',images:[],preferred:0,note:''});
export function grade(state,task){
 const prompt=typeof state?.prompt==='string'?state.prompt.trim():'';
 const images=Array.isArray(state?.images)?state.images:[];
 const attached=images.map(image=>safeSource(image?.src)&&image.prompt===prompt&&prompt.length>0);
 const compare=taskId(task)==='compare-results';
 const selected=Number.isInteger(state?.preferred)&&attached[state.preferred];
 return result([[prompt.split(/\s+/u).filter(Boolean).length>=3,'وصف المشهد وتفاصيله'],[!!attached[0],'صورة مرتبطة بالوصف الحالي'],
 ...(compare?[[attached[0]&&attached[1]&&images[0].src!==images[1].src,'نتيجتان مختلفتان للوصف نفسه']]:[]),
 [selected&&typeof state?.note==='string'&&state.note.trim().split(/\s+/u).length>=3,'اختيار النتيجة وتعليلها ليراجعه المعلم']]);
}
