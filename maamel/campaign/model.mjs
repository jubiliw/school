import {result,taskId} from '../office-common/model.mjs';
export const tasks=[
 {id:'computer-shop',title:'حملة متجر قطع الحاسب',page:198,instructions:'اختر قالب ترويج للمنتجات، وأضف شعار المتجر وملصقًا ونص الدعوة. عدّل كتل الرسالة وتنسيقها ثم عاينها وأرسل اختبارًا إلى صندوق التدريب.'},
 {id:'conference',title:'دعوة إلى مؤتمر التوعية بالسكري',page:199,instructions:'اختر قالب دعوة وأدرج شعار المؤتمر وملصقه. اكتب نص الدعوة إلى المؤتمر ثم أرسل رسالة اختبار إلى مستلم تدريبي.'}
];
export const initial=()=>({template:'',subject:'',accent:'#176e68',blocks:[],delivery:null});
export function snapshot(s){return {template:s.template,subject:s.subject,accent:s.accent,blocks:structuredClone(s.blocks)};}
export function grade(s,task){
 const blocks=Array.isArray(s?.blocks)?s.blocks:[],isStore=taskId(task)==='computer-shop',text=blocks.filter(b=>b.type==='text').map(b=>b.value).join(' ');
 const images=blocks.filter(b=>['logo','poster'].includes(b.type)&&/^data:image\/jpeg;base64,/.test(b.value));
 return result([[isStore?['products','seasonal'].includes(s.template):s.template==='invite','القالب المناسب'],[images.some(b=>b.type==='logo'),'شعار'],[images.some(b=>b.type==='poster')&&new Set(images.map(b=>b.value)).size>=2,'ملصق مستقل'],[text.trim().length>=10&&(isStore?/حاسب|قطعة|قطع|معالج|ذاكرة/.test(text):/مؤتمر/.test(text)&&/سكر/.test(text)),'دعوة مرتبطة بالحملة'],[!!s.delivery&&s.subject.trim()&&JSON.stringify(s.delivery.message)===JSON.stringify(snapshot(s)),'نسخة مطابقة في صندوق الاختبار']]);
}
