import {startGlobals,pickerItems,pick} from './variables.mjs';
import {assistantEvent} from './assistant.mjs';
import {result,taskId} from '../office-common/model.mjs';
export const tasks=[
 {id:'interface-experience',page:118,title:'تمييز الواجهة وتجربة المستخدم',instructions:'جرّب شاشة التطبيق ثم دوّن في خطة التطبيق وصفًا لعنصر مرئي وتقييمًا مختلفًا لسهولة إنجاز المهمة.'},
 {id:'design-reflection',page:119,title:'مراجعة طريقة تطوير التطبيق',instructions:'وضّح في خطة التطبيق أثر التخطيط في قرار تصميم، ثم قارن بناء تطبيق باللبنات بطريقة التطوير التقليدية.'},
 {id:'plan-prototype',page:120,title:'تخطيط التطبيق وتصميم شاشته المبدئية',instructions:'سجّل فكرة التطبيق وهدفه والفئة المستهدفة في خطة التطبيق. انتقل إلى المصمم، وضع عنوانًا للشاشة ومكوّنين يمثلان الواجهة التي تخطط لبنائها.'},
 {id:'tips-screen',page:132,title:'شاشة النصائح الصحية',instructions:'اضبط عنوان الشاشة إلى النصائح وأضف ترتيبًا عموديًا. أدرج تسمية مستقلة لكل نصيحة داخل الترتيب.'},
 {id:'food-image',page:148,title:'إدراج صورة في شاشة الطعام',instructions:'أضف مكوّن صورة إلى شاشة الصنف وحمّل صورة من جهازك.'},
 {id:'name-row',page:167,title:'تنسيق صف إدخال الاسم',instructions:'أضف ترتيبًا أفقيًا بعرض الشاشة ووسّط محتوياته أفقيًا وعموديًا. ضع داخله تسمية Name: ومربع نص وزر Save بخط غامق.'},
 {id:'food-variable',page:145,title:'ربط قائمة الطعام بمتغير عام',instructions:'أنشئ المتغير العام Foods بقائمة الأطعمة واربط عناصر منتقي الطعام به. أنشئ selection بنص فارغ لحفظ الاختيار.'},
 {id:'visit-design',page:138,title:'تصميم تطبيق زيارة بلد',instructions:'سمّ الشاشة الرئيسة Home. أضف خلفية وزرين للمعالم والمعلومات وشاشة تعرض المعلومات.'},
 {id:'visit-picker',page:159,title:'التنقل بين المعالم',instructions:'أضف منتقي المعالم. اربط كل اختيار بفتح شاشة المعلم وجرّبه في الهاتف الافتراضي.'},
 {id:'food-groups',page:159,title:'مجموعات الأغذية',instructions:'أضف قوائم الحبوب والفواكه ومنتجات الحليب والمكسرات بعناصرها. اجعل الاختيارات تفتح الشاشات المطابقة.'},
 {id:'voice-assistant',page:171,title:'برمجة المساعد الصوتي',instructions:'أضف مربعًا للاسم وزرًا للتحية وزرًا للسؤال. برمج التحية باستخدام الاسم والرد على سؤال مألوف وعرض البحث لباقي الأسئلة.'},
 {id:'quiz',page:160,title:'تطبيق اختبار التقنية الرقمية',instructions:'أنشئ شاشة بدء وثلاث شاشات أسئلة. اربط إجابة صحيحة واثنتين خاطئتين لكل سؤال بشاشتي النتيجة، وأعد المحاولة من شاشة البداية.'},
 {id:'sports',page:159,title:'قائمة ممارسة الرياضة',instructions:'أضف Sports practice واربطه بشاشة تعرض قائمة تمارين يمكن اختيارها.'}
];
export const screen=(name)=>({id:crypto.randomUUID(),name,background:'',components:[]});
export const initial=()=>({name:'',screens:[screen('Screen1')],rules:[]});
export function destination(project,screenId,componentId,choice=''){
 const c=project.screens.find(q=>q.id===screenId)?.components.find(q=>q.id===componentId);
 if(!c||!(c.type==='button'&&choice===''||c.type==='picker'&&pickerItems(project,c).includes(choice)))return null;
 const rule=project.rules.find(r=>r.source===componentId&&r.choice===choice);
 return project.screens.find(q=>q.id===rule?.target)||null;
}
export function grade(p,task){
 const screens=p?.screens||[],home=screens[0],controls=home?.components||[],labels=controls.filter(c=>c.type==='button').map(c=>c.text);
 const id=taskId(task);
 if(id==='interface-experience'||id==='design-reflection'){
  const fields=id==='interface-experience'?['interface','experience']:['planning','comparison'];
  const [first,second]=fields.map(k=>p?.plan?.[k]?.trim()||'');
  const count=Number(first.length>0)+Number(second.length>0&&second!==first);
  return {score:count*50,feedback:'اكتمال الإجابات: '+count+' من 2. يراجع المعلم التفسير والمقارنة.'};
 }
 if(id==='plan-prototype'){
  return result([[p?.plan?.idea?.trim(),'فكرة التطبيق'],[p?.plan?.goal?.trim(),'هدف التطبيق'],[p?.plan?.audience?.trim(),'الفئة المستهدفة'],[home?.title?.trim()&&controls.length>=2,'واجهة مبدئية بعنوان ومكوّنين']]);
 }
 if(id==='tips-screen'){
  const target=screens.find(q=>/نصائح/.test(q.title||q.name))||home,components=target?.components||[];
  const arranged=components.filter(c=>c.type==='vertical');
  return result([[screens.some(q=>/نصائح/.test(q.title||q.name)),'عنوان شاشة النصائح'],[arranged.length,'حاوية عمودية'],[arranged.some(box=>new Set(components.filter(c=>c.parent===box.id&&c.type==='label').map(c=>c.text?.trim()).filter(Boolean)).size>=2),'تسميات مستقلة داخل الحاوية']]);
 }
 if(id==='food-image'){
  const target=screens.slice(1).flatMap(q=>q.components).filter(c=>c.type==='image');
  return result([[target.length,'مكون صورة في شاشة الصنف'],[target.some(c=>/^data:image\/jpeg;base64,[a-z0-9+/]+=*$/i.test(c.image||'')),'صورة محمّلة في المكون']]);
 }
 if(id==='name-row'){
  const groups=controls.filter(c=>c.type==='horizontal');
  const checks=groups.map(g=>{const children=controls.filter(c=>c.parent===g.id);
   return [true,g.fill&&g.alignX==='center'&&g.alignY==='center',children.some(c=>c.type==='label'&&/^name\s*[:：]?$/i.test(c.text.trim())),children.some(c=>c.type==='textbox'),children.some(c=>c.type==='button'&&c.bold&&/^save$/i.test(c.text.trim()))];
  }).sort((a,b)=>b.filter(Boolean).length-a.filter(Boolean).length)[0]||Array(5).fill(false);
  return result(checks.map((v,i)=>[v,['حاوية أفقية','العرض والمحاذاة','تسمية الاسم','مربع النص داخل الحاوية','زر حفظ غامق داخل الحاوية'][i]]));
 }
 if(id==='food-variable'){
  const vars=p.variables||[],list=vars.find(v=>v.name==='Foods'&&Array.isArray(v.value)&&v.value.length>=2),selection=vars.find(v=>v.name==='selection'&&v.value==='');
  const widget=controls.find(c=>c.type==='picker'&&list&&c.listVariable===list.id),globals=startGlobals(p);
  const choice=widget&&pickerItems(p,widget,globals)[1];
  return result([[!!list,'متغير Foods بقائمة'],[!!selection,'متغير selection بنص فارغ'],[!!widget,'استخدام القائمة في المنتقي'],[selection&&choice&&pick(p,widget,choice,globals)&&globals.get(selection.id)===choice,'تسجيل العنصر الذي اختير أثناء التشغيل']]);
 }
 if(id==='visit-design')return result([[home?.name==='Home','اسم الشاشة Home'],[/^data:image\/jpeg;base64,/.test(home?.background),'صورة خلفية'],[labels.some(t=>/sightseeing|معالم/i.test(t)),'زر المعالم'],[labels.some(t=>/useful information|معلومات/i.test(t)),'زر المعلومات'],[screens.slice(1).some(q=>q.components.some(c=>c.type==='label'&&c.text.trim().length>=8)),'شاشة معلومات بنص']]);
 if(id==='food-groups'){
  const clean=t=>String(t||'').replace(/[أإآ]/g,'ا').replace(/^(ال)/,'').trim();
  const groups=[['الحبوب','الشوفان','الأرز','الخبز'],['الفواكه','التفاح','الموز','البرتقال'],['منتجات الحليب','الجبن','الحليب','اللبن','الزبادي'],['المكسرات','اللوز','الكاجو','الفستق']];
  return result(groups.map(([label,...items])=>[screens.some(q=>q.components.some(c=>c.type==='picker'&&items.every(item=>{
   const choice=pickerItems(p,c).find(v=>clean(v)===clean(item));if(!choice)return false;
   const dest=destination(p,q.id,c.id,choice);return dest&&dest.id!==q.id&&[dest.name,...dest.components.map(w=>w.text)].some(t=>clean(t).includes(clean(item)));
  }))),label]));
 }
 if(id==='voice-assistant'){
  const actions=controls.filter(w=>w.type==='button').map(w=>p.rules.find(r=>r.source===w.id&&r.choice==='')).filter(Boolean),greet=actions.find(r=>r.action==='greet'),listen=actions.find(r=>r.action==='listen');
  const sample=assistantEvent(greet,'منى').message;
  return result([[greet&&controls.some(c=>c.id===greet.input&&c.type==='textbox'),'قراءة الاسم من إدخال المستخدم'],[sample?.includes('منى')&&assistantEvent(greet,'نورة').message?.includes('نورة')&&sample.trim()!=='منى','تحية شخصية'],[listen?.question?.trim()&&listen.answer?.trim()&&assistantEvent(listen,listen.question).message===listen.answer,'استجابة السؤال المألوف'],[assistantEvent(listen,'عبارة أخرى للاختبار').query==='عبارة أخرى للاختبار','بحث للعبارات الأخرى']]);
 }
 if(id==='quiz'){
  const correct=screens.find(q=>/^(correct answer|الإجابة صحيحة)$/i.test(q.name.trim())),retry=screens.find(q=>/^(try again|حاول مرة أخرى)$/i.test(q.name.trim()));
  const start=controls.find(c=>c.type==='button'&&/^start the quiz$/i.test(c.text.trim()));
  const reachable=new Set(),queue=home?[home]:[];
  while(queue.length){const q=queue.pop();if(reachable.has(q.id))continue;reachable.add(q.id);
   for(const c of q.components){for(const choice of c.type==='picker'?pickerItems(p,c):['']){const dest=destination(p,q.id,c.id,choice);if(dest&&!reachable.has(dest.id))queue.push(dest);}}
  }
  const questions=screens.filter(q=>q!==home&&q!==correct&&q!==retry&&q.components.some(c=>c.type==='label'&&c.text.trim())&&q.components.filter(c=>c.type==='button').length===3);
  const correctRoutes=q=>{const dest=q.components.filter(c=>c.type==='button').map(c=>destination(p,q.id,c.id));return correct&&retry&&dest.filter(t=>t===correct).length===1&&dest.filter(t=>t===retry).length===2;};
  return result([[!!(start&&questions.includes(destination(p,home.id,start.id))),'زر البدء يفتح أول سؤال'],[questions.length===3,'ثلاث شاشات بثلاث إجابات'],[!!correct&&!!retry,'شاشتا النتيجة'],[questions.length===3&&questions.every(correctRoutes),'إجابة صحيحة واثنتان خاطئتان لكل سؤال'],[questions.length===3&&questions.every(q=>reachable.has(q.id)),'إمكانية الوصول لجميع الأسئلة'],[retry?.components.some(c=>c.type==='button'&&destination(p,retry.id,c.id)===home),'إعادة المحاولة']]);
 }
 if(id==='sports'){
  const b=controls.find(c=>c.type==='button'&&/sports practice|ممارسة الرياضة/i.test(c.text)),target=b&&destination(p,home.id,b.id);
  return result([[!!b,'زر الرياضة'],[target&&target.id!==home.id,'حدث النقر يفتح شاشة أخرى'],[target?.components.some(c=>c.type==='picker'&&new Set(pickerItems(p,c).filter(x=>x.trim())).size>=2),'قائمة تضم تمارين متعددة']]);
 }
 const c=controls.find(c=>c.type==='picker'&&/sightseeing|معالم/i.test(c.text)),items=[...new Set(c?pickerItems(p,c):[])],targets=items.map(item=>destination(p,home.id,c.id,item)?.id);
 return result([[!!c,'منتقي المعالم'],[items.length>=2,'قائمة المعالم'],[items.length>=2&&targets.every(t=>t&&t!==home.id)&&new Set(targets).size===items.length,'يفتح كل اختيار شاشة مستقلة']]);
}
