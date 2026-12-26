export const tasks=[{id:'compose-film',title:'إنشاء فيلم من الوسائط',page:417,instructions:'سمّ مشروعك وأضف صورك. اختر النمط والاتجاه الأفقي والطول الكامل ومسار الخلفية والخط ثم عاين الفيلم وصدّره.'}];
export function initial(){return {name:'',images:[],style:'',orientation:'landscape',length:'full',font:'Tahoma',track:'none',step:0,exported:null};}
export function grade(s){
 const checks=[s?.name?.trim(),s?.images?.some(i=>i?.data?.startsWith('data:image/jpeg;base64,')),['editorial','simple'].includes(s?.style),s?.orientation==='landscape'&&s?.length==='full'&&s?.step>=2,s?.exported?.bytes>0&&s.exported.frames===s.images?.length&&(s.exported.track??'none')===(s.track??'none')&&(s.exported.font??s.font)===s.font];
 return {score:Math.round(100*checks.filter(Boolean).length/checks.length),feedback:'معايير الفيلم هي العنوان والصور والنمط والإعدادات واكتمال التصدير على الجهاز.'};
}
