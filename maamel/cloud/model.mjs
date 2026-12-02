export const tasks=[{id:'shared-meals',title:'مشاركة مستند الوجبات وصوره',page:277,instructions:'أنشئ مجلدًا وارفع إليه مستند الوجبات وصوره كملفات منفصلة. شاركه مع عنوان تدريبي من الدليل وأضف وصفًا وامنح إذن التحرير.'}];
export function initial(){return {folders:[],current:null};}
export function grade(s){
 const scores=(Array.isArray(s?.folders)?s.folders:[]).filter(f=>typeof f?.name==='string'&&f.name.trim()).map(f=>{
  const files=Array.isArray(f.files)?f.files:[],has=rx=>files.some(x=>rx.test(x?.name)&&typeof x.data==='string'&&x.data.length>0);
  return 10+25*Number(has(/\.(docx?|odt|txt|json)$/i))+20*Number(has(/\.(png|jpe?g|webp)$/i))+15*Number(Boolean(f.share?.recipients?.length))+15*Number(Boolean(f.share?.message?.trim()))+15*Number(f.share?.edit===true);
 });
 return {score:Math.max(0,...scores),feedback:'المعيار: مجلد، مستند، صورة منفصلة، مستلم، وصف، وإذن تحرير. يراجع المعلم محتوى المستند والصور.'};
}
