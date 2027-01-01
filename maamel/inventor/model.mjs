import {startGlobals,pickerItems,pick} from './variables.mjs';
import {assistantEvent} from './assistant.mjs';
import {result,taskId} from '../office-common/model.mjs';
export const blockRoles=[
 ['picker','Foods.AfterPicking','after'],['local','initialize local a to 10','scope'],['global','initialize global name','shared'],['list','make a list','items']
];
export const roleLabels=[['scope','إنشاء متغير محلي داخل الحدث'],['after','تنفيذ أوامر بعد اختيار عنصر'],['items','إنشاء قائمة من العناصر'],['shared','تعريف متغير عام للتطبيق']];
export const tasks=[
 {id:'block-roles',page:178,title:'وظائف لبنات التطبيق',instructions:'افتح تبويب اللبنات ثم «مراجعة وظائف اللبنات». صِل المقاطع الأربعة بوظائفها. انتبه للفرق بين المتغير المحلي داخل حدث النقر والمتغير العام.'},
 {id:'quiz-sketch',page:160,title:'رسم مخطط تطبيق الاختبار',instructions:'افتح خطة التطبيق وارسم مخططًا يدويًا للشاشات والأسهم التي تمثل مسارات الإجابة. صف فكرة الاختبار في الخطة.'},
 {id:'quiz-apk',page:160,title:'تنزيل تطبيق الاختبار للهاتف',instructions:'بعد تصميم أسئلة الاختبار وربط شاشاته، جرّب أحد مسارات الإجابة في الهاتف الافتراضي ثم ابنِ ملف APK ونزّله.'},
 {id:'build-android',page:157,title:'بناء ملف تطبيق Android',instructions:'سمّ المشروع وأضف مكونات الشاشة، ثم افتح بناء تطبيق Android وجهّز ملف APK ونزّله.'},
 {id:'visit-apk',page:159,title:'تصدير تطبيق زيارة بلد',instructions:'اختبر زر الانتقال من الصفحة الرئيسية إلى شاشة المعالم ثم ابنِ التطبيق ونزّل ملف APK.'},
 {id:'grain-sublist',page:156,title:'تبديل قائمة الأطعمة عند اختيار الحبوب',instructions:'اربط منتقي الطعام بمتغير قائمة وأضف إليه الحبوب وصنفًا آخر. عند اختيار الحبوب استبدل محتوى المتغير بقائمة الشوفان والأرز والخبز. افتح المنتقي مرة أخرى واختر أحد الحبوب.'},
 {id:'image-percent',page:148,title:'أبعاد صورة الصنف بالنسبة إلى الشاشة',instructions:'في شاشة الصنف أدرج صورة من الجهاز. اجعل عرض الصورة 50 بالمئة من عرض الشاشة وارتفاعها 30 بالمئة من ارتفاعها ثم شغّل الهاتف.'},
 {id:'verify-blocks',page:158,title:'تجربة لبنات التهيئة والتعيين وفتح شاشة',instructions:'هيّئ متغيرًا نصيًا بقيمة أولية. أضف منتقي قائمة واجعل الاختيار يعيّن قيمة مختلفة للمتغير ويفتح شاشة أخرى. شغّل الهاتف واختبر الاختيار ثم افحص القيمة الجديدة.'},
 {id:'assistant-images',page:168,title:'واجهة المساعد وزر الميكروفون',instructions:'أضف صورة إلى ترتيب أفقي بعرض الشاشة ومحاذاة وسطية. أدرج تسمية فارغة وزرًا بصورة ميكروفون من جهازك، واضبط أبعاد صورة الزر وامسح نصه.'},
 {id:'assistant-state',page:171,title:'حفظ الاسم والرسالة أثناء التشغيل',instructions:'هيّئ name وmessage كنصين فارغين. اربط تحية زر الحفظ بمربع الاسم ومتغير name، وحدّد تسمية تعرض دعوة لطرح سؤال. اربط زر السؤال بمتغير message ثم اختبر تغير القيم في الهاتف.'},
 {id:'meat-fish-route',page:154,title:'اختبار شرط اختيار اللحوم والأسماك',instructions:'اربط خيار اللحوم والأسماك في منتقي الطعام بفتح شاشة تحمل اسم الصنف أو عنوانه. خزّن الاختيار في متغير نصي، ثم شغّل التطبيق واختر الصنف وافحص قيمة المتغير في الشاشة الجديدة.'},
 {id:'home-appearance',page:129,title:'تنسيق شاشة البداية وزرها',instructions:'ضع عنوان Home للشاشة الأولى، ووسّط مكوناتها أفقيًا وعموديًا. أضف زرًا، وعدّل لون خلفيته ونصه واجعل خطه غامقًا.'},
 {id:'tip-alignment',page:132,title:'محاذاة نصائح الإفطار',instructions:'ضع تسميتين مختلفتين داخل ترتيب عمودي يتوسط محتوياته في الاتجاهين. اجعل النص أبيض ووسّطه داخل كل تسمية.'},
 {id:'test-tips-navigation',page:137,title:'اختبار الانتقال في محاكي الهاتف',instructions:'اربط زر الشاشة الأولى بشاشة النصائح. شغّل الهاتف واضغط الزر وانتقل إلى الشاشة التي تعرض التسميات.'},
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
export function destination(project,screenId,componentId,choice='',globals){
 const c=project.screens.find(q=>q.id===screenId)?.components.find(q=>q.id===componentId);
 if(!c||!(c.type==='button'&&choice===''||c.type==='picker'&&pickerItems(project,c,globals).includes(choice)))return null;
 const rule=project.rules.find(r=>r.source===componentId&&r.choice===choice);
 return project.screens.find(q=>q.id===rule?.target)||null;
}
export function grade(p,task){
 const screens=p?.screens||[],home=screens[0],controls=home?.components||[],labels=controls.filter(c=>c.type==='button').map(c=>c.text);
 const id=taskId(task);
 if(id==='block-roles')return result(blockRoles.map(([key,label,role])=>[p?.blockAnswers?.[key]===role,label]));
 if(id==='quiz-sketch'){
  const lines=(p?.plan?.strokes||[]).filter(line=>line.length>=2&&line.some(([x,y])=>Math.hypot(x-line[0][0],y-line[0][1])>=12));
  return result([[p?.plan?.idea?.trim(),'وصف فكرة الاختبار'],[lines.length>=3,'رسم مخطط متعدد الخطوط يراجعه المعلم']]);
 }
 if(id==='quiz-apk'){
  const e=p?.lastTransition,target=e&&destination(p,e.from,e.source,e.choice);
  return result([[grade(p,'quiz').score===100,'شاشات الاختبار ومسارات الإجابة'],[target&&target.id===e.to&&/^(correct answer|try again|الإجابة صحيحة|حاول مرة أخرى)$/i.test(target.name.trim()),'تجربة مسار إجابة في الهاتف'],[grade(p,'build-android').score===100,'تنزيل حزمة التطبيق الحالي']]);
 }
 if(id==='build-android'||id==='visit-apk'){
  const checks=[[p?.name?.trim()&&controls.length,'تسمية المشروع وتصميم واجهته'],[p?.androidExport?.bytes>0&&/^[0-9a-f]{64}$/.test(p.androidExport.digest),'تنزيل حزمة المشروع الحالي']];
  if(id==='visit-apk'){const e=p?.lastTransition;checks.push([e&&home?.id===e.from&&e.to!==e.from&&destination(p,e.from,e.source,e.choice)?.id===e.to,'اختبار الانتقال من الشاشة الرئيسة']);}
  return result(checks);
 }
 if(id==='interface-experience'||id==='design-reflection'){
  const fields=id==='interface-experience'?['interface','experience']:['planning','comparison'];
  const [first,second]=fields.map(k=>p?.plan?.[k]?.trim()||'');
  const count=Number(first.length>0)+Number(second.length>0&&second!==first);
  return {score:count*50,feedback:'اكتمال الإجابات: '+count+' من 2. يراجع المعلم التفسير والمقارنة.'};
 }
 if(id==='verify-blocks'){
  const variables=p.variables||[],event=p.lastTransition;
  const source=screens.find(s=>s.id===event?.from);
  const picker=source?.components.find(c=>c.type==='picker'&&c.id===event.source);
  const globals=startGlobals(p),variable=variables.find(v=>v.id===picker?.selectionVariable&&typeof v.value==='string');
  const assigned=variable&&event.choice!==variable.value&&pick(p,picker,event.choice,globals)&&globals.get(variable.id)===event.choice;
  const next=picker&&destination(p,source.id,picker.id,event.choice);
  return result([[variables.some(v=>typeof v.value==='string'),'تهيئة متغير نصي'],[assigned,'تعيين قيمة جديدة عند الاختيار'],[next&&next.id!==source.id&&next.id===event.to,'تنفيذ لبنة فتح شاشة']]);
 }
 if(id==='assistant-images'){
  const uploaded=c=>/^data:image\/jpeg;base64,[\w+/=]+$/.test(c.image||'');
  return result([[controls.some(c=>c.type==='horizontal'&&c.fill&&c.alignX==='center'&&uploaded(c)),'ترتيب بصورة في وسط الشاشة'],[controls.some(c=>c.type==='label'&&!c.text?.trim()),'تسمية فارغة'],[controls.some(c=>c.type==='button'&&!c.text?.trim()&&uploaded(c)&&c.width>0&&c.height>0),'زر مصوّر بأبعاد محددة']]);
 }
 if(id==='assistant-state'){
  const name=p.variables?.find(v=>v.name==='name'&&v.value===''),message=p.variables?.find(v=>v.name==='message'&&v.value==='');
  const rules=(p.rules||[]).filter(r=>controls.some(c=>c.type==='button'&&c.id===r.source));
  return result([[!!name&&!!message,'تهيئة متغيرَي النص'],[name&&rules.some(r=>r.action==='greet'&&r.variable===name.id&&controls.some(c=>c.type==='textbox'&&c.id===r.input)&&r.greeting?.includes('{name}')&&controls.some(c=>c.type==='label'&&c.id===r.caption)&&r.prompt?.trim()),'حفظ الاسم والتحية وتغيير التسمية'],[message&&rules.some(r=>r.action==='listen'&&r.variable===message.id),'تخزين العبارة بعد التعرف']]);
 }
 if(id==='home-appearance'){
  return result([[home?.title?.trim().toLowerCase()==='home','عنوان الشاشة'],[home?.alignX==='center'&&home?.alignY==='center','محاذاة الشاشة'],[controls.some(c=>c.type==='button'&&c.bold&&c.ink&&c.bg&&c.ink!==c.bg),'زر غامق بلونين مختلفين']]);
 }
 if(id==='tip-alignment'){
  const groups=screens.flatMap(s=>s.components.filter(c=>c.type==='vertical').map(box=>({box,labels:s.components.filter(c=>c.parent===box.id&&c.type==='label')})));
  const scores=groups.map(({box,labels})=>result([[box.alignX==='center'&&box.alignY==='center','توسيط عناصر الترتيب'],[new Set(labels.map(c=>c.text?.trim()).filter(Boolean)).size>=2,'نصيحتان مختلفتان'],[new Set(labels.filter(c=>c.ink?.toLowerCase()==='#ffffff'&&c.textAlign==='center').map(c=>c.text?.trim()).filter(Boolean)).size>=2,'تسميتان بنص أبيض في الوسط']]));
  return scores.sort((a,b)=>b.score-a.score)[0]||result([[false,'أضف ترتيبًا عموديًا للنصائح']]);
 }
 if(id==='test-tips-navigation'){
  const click=p?.lastTransition,buttons=controls.filter(c=>c.type==='button');
  const routes=buttons.map(c=>({source:c.id,target:destination(p,home.id,c.id)})).filter(r=>r.target&&r.target.id!==home.id&&r.target.components.some(c=>c.type==='label'&&c.text?.trim()));
  return result([[routes.length>0,'ربط زر بشاشة تحتوي نصيحة'],[routes.some(r=>click?.source===r.source&&click.from===home.id&&click.to===r.target.id),'اختبار الانتقال بالزر في الهاتف']]);
 }
 if(id==='plan-prototype'){
  return result([[p?.plan?.idea?.trim(),'فكرة التطبيق'],[p?.plan?.goal?.trim(),'هدف التطبيق'],[p?.plan?.audience?.trim(),'الفئة المستهدفة'],[home?.title?.trim()&&controls.length>=2,'واجهة مبدئية بعنوان ومكوّنين']]);
 }
 if(id==='tips-screen'){
  const target=screens.find(q=>/نصائح/.test(q.title||q.name))||home,components=target?.components||[];
  const arranged=components.filter(c=>c.type==='vertical');
  return result([[screens.some(q=>/نصائح/.test(q.title||q.name)),'عنوان شاشة النصائح'],[arranged.length,'حاوية عمودية'],[arranged.some(box=>new Set(components.filter(c=>c.parent===box.id&&c.type==='label').map(c=>c.text?.trim()).filter(Boolean)).size>=2),'تسميات مستقلة داخل الحاوية']]);
 }
 if(id==='grain-sublist'){
  const checks=[];
  for(const q of screens)for(const c of q.components.filter(w=>w.type==='picker')){
   const globals=startGlobals(p),items=pickerItems(p,c,globals);
   const clean=t=>String(t).trim().toLowerCase().replace(/[أإآ]/g,'ا').replace(/^ال/,'');
   const grain=items.find(t=>['حبوب','grains','cereals'].includes(clean(t)));
   const bound=Array.isArray(globals.get(c.listVariable))&&items.length>=2&&Boolean(grain);
   if(bound)pick(p,c,grain,globals);
   const next=pickerItems(p,c,globals).map(clean);
   checks.push(result([[bound,'قائمة رئيسة مرتبطة بمتغير'],[bound&&[['شوفان','oats'],['ارز','rice'],['خبز','bread']].every(group=>group.some(v=>next.includes(v)))&&!next.includes(clean(grain)),'استبدال عناصر القائمة بأصناف الحبوب']]));
  }
  return checks.sort((a,b)=>b.score-a.score)[0]||result([[false,'إضافة منتقي الطعام']]);
 }
 if(id==='image-percent'){
  const images=screens.slice(1).flatMap(s=>s.components).filter(c=>c.type==='image'&&/^data:image\/jpeg;base64,[a-z0-9+/]+=*$/i.test(c.image||''));
  return result([[images.length,'إدراج الصورة في شاشة الصنف'],[images.some(c=>c.widthUnit==='percent'&&c.width===50&&c.heightUnit==='percent'&&c.height===30),'تعيين البعدين النسبيين على الصورة نفسها']]);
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
 if(id==='meat-fish-route'){
  const matches=text=>/meat\s*(?:and|&)\s*fish|لحوم.*[أا]سماك/i.test(text||'');
  const candidates=[];
  for(const scr of screens)for(const picker of scr.components.filter(c=>c.type==='picker')){
   for(const choice of pickerItems(p,picker).filter(matches)){
    const globals=startGlobals(p),target=destination(p,scr.id,picker.id,choice),event=p.lastTransition;
    candidates.push(result([[pick(p,picker,choice,globals)&&globals.get(picker.selectionVariable)===choice,'حفظ الصنف في متغير'],[target&&target.id!==scr.id&&[target.title,target.name].some(matches),'فتح شاشة الصنف المطابق'],[target&&event?.choice===choice&&event.source===picker.id&&event.from===scr.id&&event.to===target.id,'تجربة الاختيار في المحاكي']]));
   }
  }
  return candidates.sort((a,b)=>b.score-a.score)[0]||result([[false,'أضف الصنف إلى منتقي الطعام']]);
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
