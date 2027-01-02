import {report,samples} from './report.mjs';
import {result,taskId} from '../office-common/model.mjs';
export const tasks=[
 {id:'review-click-reports',page:325,title:'قياس التفاعل مع حملتين',instructions:'افتح تقارير التدريب وقارن عدد النقرات بعدد الأشخاص الذين نقروا. سجّل نسبة المستلمين الذين نقروا في كل حملة ثم اختر الحملة ذات النسبة الأعلى.'},
 {id:'import-audience',page:173,title:'استيراد جمهور الحملة',instructions:'افتح جهات الاتصال واختر ملف CSV تدريبيًا. طابق عمودي الاسم والبريد ثم أكمل الاستيراد واعرض السجلات.'},
 {id:'tag-audience',page:176,title:'تنظيم المشتركين في الحملة',instructions:'استورد جهتين من ملف التدريب، واختر حالة مشترك وأدخل وسمًا للمجموعة قبل إكمال الاستيراد. راجع الوسم والحالة في دفتر الجمهور.'},
 {id:'launch-newsletter',page:197,title:'اختيار قالب لإعلان إطلاق منتج',instructions:'اختر قالب النشرة الإخبارية وأدخل موضوعًا ونصًا لإعلان إطلاق منتج تدريبي. اشرح في خانة مبرر اختيار القالب كيف يخدم هدف الرسالة، ثم عاين التصميم.'},
 {id:'festival-invitation',page:191,title:'اختبار دعوة مهرجان التمور',instructions:'اختر قالب الدعوة. اكتب عنوانًا ونصًا يدعو إلى مهرجان التمور، وأضف ملصقًا. عاين الرسالة ثم أرسل نسخة إلى صندوق التدريب.'},
 {id:'discount-period',page:198,title:'إعلان فترة خصومات المتجر',instructions:'اختر قالب إعلان خصم. أضف شعارًا وملصقًا وصورة منتج مستقلة. اكتب موضوع الرسالة ودعوة تحدد بداية العرض ونهايته. عاين التصميم وأرسل نسخة إلى صندوق الاختبار الداخلي.'},
 {id:'catalog-template',page:197,title:'اختيار قالب لعرض المنتجات',instructions:'اختر قالب مجموعة المنتجات وصمّم رسالة قصيرة عن منتجات متجرك. اكتب سبب اختيار القالب ثم عاين الرسالة.'},
 {id:'computer-shop',title:'حملة متجر قطع الحاسب',page:198,instructions:'اختر قالب ترويج للمنتجات، وأضف شعار المتجر وملصقًا ونص الدعوة. عدّل كتل الرسالة وتنسيقها ثم عاينها وأرسل اختبارًا إلى صندوق التدريب.'},
 {id:'conference',title:'دعوة إلى مؤتمر التوعية بالسكري',page:199,instructions:'اختر قالب دعوة وأدرج شعار المؤتمر وملصقه. اكتب نص الدعوة إلى المؤتمر ثم أرسل رسالة اختبار إلى مستلم تدريبي.'}
];
export const initial=()=>({template:'',subject:'',accent:'#176e68',blocks:[],delivery:null});
export function snapshot(s){return {template:s.template,subject:s.subject,accent:s.accent,blocks:structuredClone(s.blocks)};}
export function grade(s,task){
 const id=taskId(task);
 if(id==='review-click-reports'){
  const answers=s?.clickReport||{};
  return result([...Object.entries(samples).map(([key,sample])=>[answers[key]!==undefined&&answers[key]!==''&&Number(answers[key])===report(sample).rate,'نسبة النقر الفريد في '+sample.name]),[answers.best==='workshop','الحملة ذات نسبة التفاعل الأعلى']]);
 }
 if(id==='import-audience'||id==='tag-audience'){
  const contacts=s?.contacts||[],distinct=new Set(contacts.filter(c=>c.name?.trim()&&c.email?.includes('@')).map(c=>c.email)).size>=2;
  const checks=[[distinct,'استيراد جهتين باسميهما وعنوانيهما']];
  if(id==='tag-audience')checks.push([distinct&&contacts.some(c=>c.status==='subscribed'&&c.tag&&contacts.some(other=>other.email!==c.email&&other.status==='subscribed'&&other.tag===c.tag)),'وسم مشترك لجهتين بحالة مشترك']);
  return result(checks);
 }
 const blocks=Array.isArray(s?.blocks)?s.blocks:[],isStore=taskId(task)==='computer-shop',text=blocks.filter(b=>b.type==='text').map(b=>b.value).join(' ');
 const images=blocks.filter(b=>['logo','poster'].includes(b.type)&&/^data:image\/jpeg;base64,/.test(b.value));
 if(id==='catalog-template')return result([[s.template==='products','قالب مجموعة المنتجات'],[text.trim()&&s.subject?.trim(),'نص الرسالة وموضوعها'],[s.templateReason?.trim(),'شرح اختيار القالب'],[s.previewed===JSON.stringify(snapshot(s)),'معاينة الرسالة الحالية']]);
 if(id==='discount-period'){
  const art=['logo','poster','product'].map(type=>blocks.find(b=>b.type===type&&/^data:image\/jpeg;base64,/.test(b.value))?.value);
  const current=JSON.stringify(snapshot(s));
  return result([[s.template==='offer','قالب إعلان خصم'],[art.every(Boolean)&&new Set(art).size===3,'ثلاث صور مختلفة تؤدي أدوار الشعار والملصق والمنتج'],[s.subject?.trim()&&/خصم|تخفيض|خصومات/.test(text)&&/من|يبدأ/.test(text)&&/إلى|حتى|ينتهي/.test(text),'دعوة تحدد فترة الخصم؛ يراجع المعلم التاريخين'],[s.previewed===current,'معاينة الرسالة الحالية'],[s.delivery&&JSON.stringify(s.delivery.message)===current,'وصول إعلان الخصم إلى صندوق الاختبار']]);
 }
 if(id==='launch-newsletter')return result([[s.template==='news','اختيار قالب النشرة'],[s.subject?.trim()&&text.trim(),'موضوع الرسالة ومحتواها'],[s.templateReason?.trim(),'تفسير اختيار القالب؛ يراجعه المعلم'],[s.previewed===JSON.stringify(snapshot(s)),'معاينة التصميم الحالي']]);
 if(id==='festival-invitation')return result([[s.template==='invite','قالب الدعوة'],[/مهرجان/.test(text)&&/تمور|تمر/.test(text),'نص عن مهرجان التمور'],[images.some(b=>b.type==='poster'),'ملصق الحدث'],[s.subject?.trim()&&s.delivery&&JSON.stringify(s.delivery.message)===JSON.stringify(snapshot(s)),'نسخة الاختبار الحالية']]);
 return result([[isStore?['products','seasonal'].includes(s.template):s.template==='invite','القالب المناسب'],[images.some(b=>b.type==='logo'),'شعار'],[images.some(b=>b.type==='poster')&&new Set(images.map(b=>b.value)).size>=2,'ملصق مستقل'],[text.trim().length>=10&&(isStore?/حاسب|قطعة|قطع|معالج|ذاكرة/.test(text):/مؤتمر/.test(text)&&/سكر/.test(text)),'دعوة مرتبطة بالحملة'],[!!s.delivery&&s.subject.trim()&&JSON.stringify(s.delivery.message)===JSON.stringify(snapshot(s)),'نسخة مطابقة في صندوق الاختبار']]);
}
