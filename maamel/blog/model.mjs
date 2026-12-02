export const tasks=[
 {id:'create-blog',title:'إنشاء المدوّنة',page:330,instructions:'اختر عنوانًا للمدونة وعنوانًا لاتينيًا واسمًا مستعارًا للعرض. تُحفظ المدونة داخل معامل.'},
 {id:'publish-post',title:'معاينة تدوينة ونشرها',page:341,instructions:'أنشئ تدوينة عن الغذاء الصحي بعنوان ونص من فقرتين. أدرج صورة، عاين التدوينة ثم انشرها داخل معملك.'}
];
export function initial(){return {title:'',slug:'',author:'',posts:[],selected:null};}
export function grade(s,task){
 const setup=[s?.title?.trim(),/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s?.slug||''),s?.author?.trim()];
 if(task==='create-blog')return {score:Math.round(100*setup.filter(Boolean).length/3),feedback:'يُفحص عنوان المدونة وعنوانها اللاتيني واسم العرض.'};
 const scores=(Array.isArray(s?.posts)?s.posts:[]).map(p=>[p?.published?.title?.trim(),p?.published?.body?.trim().split(/\n+/).filter(x=>x.trim()).length>=2,/^data:image\/(png|jpeg|webp);base64,/.test(p?.published?.image||''),!!p?.published].filter(Boolean).length);
 return {score:25*Math.max(0,...scores),feedback:'يُقيّم عنوان النسخة المنشورة وفقرتاها وصورتها وحالة النشر. يراجع المعلم المحتوى.'};
}
