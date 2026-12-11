import {result,taskId} from '../office-common/model.mjs';
export const tasks=[
 {id:'visit-design',page:138,title:'تصميم تطبيق زيارة بلد',instructions:'سمّ الشاشة الرئيسة Home. أضف خلفية وزرين للمعالم والمعلومات وشاشة تعرض المعلومات.'},
 {id:'visit-picker',page:159,title:'التنقل بين المعالم',instructions:'أضف منتقي المعالم. اربط كل اختيار بفتح شاشة المعلم وجرّبه في الهاتف الافتراضي.'},
 {id:'sports',page:159,title:'قائمة ممارسة الرياضة',instructions:'أضف Sports practice واربطه بشاشة تعرض قائمة تمارين يمكن اختيارها.'}
];
export const screen=(name)=>({id:crypto.randomUUID(),name,background:'',components:[]});
export const initial=()=>({name:'',screens:[screen('Screen1')],rules:[]});
export function destination(project,screenId,componentId,choice=''){
 const c=project.screens.find(q=>q.id===screenId)?.components.find(q=>q.id===componentId);
 if(!c||!(c.type==='button'&&choice===''||c.type==='picker'&&c.items.includes(choice)))return null;
 const rule=project.rules.find(r=>r.source===componentId&&r.choice===choice);
 return project.screens.find(q=>q.id===rule?.target)||null;
}
export function grade(p,task){
 const screens=p?.screens||[],home=screens[0],controls=home?.components||[],labels=controls.filter(c=>c.type==='button').map(c=>c.text);
 const id=taskId(task);
 if(id==='visit-design')return result([[home?.name==='Home','اسم الشاشة Home'],[/^data:image\/jpeg;base64,/.test(home?.background),'صورة خلفية'],[labels.some(t=>/sightseeing|معالم/i.test(t)),'زر المعالم'],[labels.some(t=>/useful information|معلومات/i.test(t)),'زر المعلومات'],[screens.slice(1).some(q=>q.components.some(c=>c.type==='label'&&c.text.trim().length>=8)),'شاشة معلومات بنص']]);
 if(id==='sports'){
  const b=controls.find(c=>c.type==='button'&&/sports practice|ممارسة الرياضة/i.test(c.text)),target=b&&destination(p,home.id,b.id);
  return result([[!!b,'زر الرياضة'],[target&&target.id!==home.id,'حدث النقر يفتح شاشة أخرى'],[target?.components.some(c=>c.type==='picker'&&new Set(c.items.filter(x=>x.trim())).size>=2),'قائمة تضم تمارين متعددة']]);
 }
 const c=controls.find(c=>c.type==='picker'&&/sightseeing|معالم/i.test(c.text)),items=[...new Set(c?.items||[])],targets=items.map(item=>destination(p,home.id,c.id,item)?.id);
 return result([[!!c,'منتقي المعالم'],[items.length>=2,'قائمة المعالم'],[items.length>=2&&targets.every(t=>t&&t!==home.id)&&new Set(targets).size===items.length,'يفتح كل اختيار شاشة مستقلة']]);
}
