import {named,result,taskId} from '../office-common/model.mjs';
import {safeSource} from '../word/picture.mjs';
export const tasks=[
 {id:'review-shared-master',page:436,title:'تطبيق الشريحة الرئيسة على العرض',instructions:'أنشئ شريحتين بعنوانين مختلفين. من تبويب عرض افتح الشريحة الرئيسة واكتب تذييلًا مشتركًا. اعرض الشريحتين وتحقق من ظهور التذييل عليهما.'},
 {id:'review-theme-picture',page:258,title:'تنسيق عرض وإدراج صورة من الجهاز',instructions:'أنشئ عرضًا من شريحتين معنْونتين. اختر نسقًا للعرض وأدرج في الشريحة الثانية صورة من جهازك تعبّر عن موضوعها.'},
 {id:'review-object-trigger',page:355,title:'تشغيل حركة بالضغط على عنصر',instructions:'أدرج صورة أو شكلًا. اختر له تأثيرًا مدته ثانيتان وتأخيره ثانية واحدة. اضبط بدء الحركة عند الضغط على العنصر، ثم شغّل العرض واضغط عليه.'},
 {id:'review-sort-present',page:356,title:'فرز الشرائح وعرضها من البداية',instructions:'رتّب الشرائح في فارز الشرائح لتصبح المقدمة ثم التجربة ثم النتيجة. شغّل العرض من البداية بالزر أو F5.'},
 {id:'audio-icon',page:277,title:'صورة لتشغيل الصوت',instructions:'أدرج مقطعًا صوتيًا من جهازك ثم غيّر صورته من تنسيق العنصر. شغّل العرض واضغط على الصورة لسماع المقطع.'},
 {id:'trim-sound',page:279,title:'اقتطاع الصوت وتلاشي طرفيه',instructions:'أدرج ملفًا صوتيًا. اختر بداية بعد الصفر ونهاية داخل مدة الملف، ثم أضف تلاشيًا عند الطرفين وفعّل الإرجاع إلى البداية. عاين المقطع ثم طبّق إعداداته.'},
 {id:'audio-options',page:279,title:'إعداد تشغيل المقطع',instructions:'أدرج مقطعًا صوتيًا. من خيارات تشغيل الصوت اختر البدء التلقائي والتكرار، واضبط مستوى الصوت على النصف ثم جرّب العرض.'},
 {"id": "transition-six-ten", "page": 281, "title": "توقيت الشريحة وحركة النص", "instructions": "أنشئ شريحتين. اختر انتقالًا للأولى مدته 6 ثوانٍ وتقدمًا تلقائيًا بعد 10 ثوانٍ إضافية. على نص الشريحة اضبط حركة مدتها ثانيتان وتأخيرها 3 ثوانٍ ثم شغّل العرض."},
 {"id": "digital-divide", "page": 67, "title": "عرض عن الفجوة الرقمية", "instructions": "اعرض العوامل المؤثرة في الفجوة الرقمية، ثم مثالًا من محيطك، ثم حلًا ممكنًا وكيفية تطبيقه. نظّم أفكارك في شرائح واعرضها أمام زملائك. يراجع المعلم الأمثلة والحلول."},
 {id:'slide-text-types',page:186,title:'العنوان ومربع النص وWordArt',instructions:'اكتب عنوانًا للشريحة في موضعه. أدرج مربع نص مستقلًا يصف موضوعك، ثم أدرج كلمة فنية باستخدام WordArt. اكتب محتوى مختلفًا في كل موضع.'},
 {id:'four-layouts',page:187,title:'مطابقة تخطيطات الشرائح',instructions:'طابق الصور الأربع في الكتاب من الأعلى إلى الأسفل. من الشريط الرئيسي أضف أربع شرائح إجمالًا. اختر للأولى عنوانًا ومحتوى، وللثانية عنوانًا فقط، واترك الثالثة فارغة، واختر للرابعة عنوان المقطع.'},
 {id:'undo-picture-rotation',page:193,title:'التراجع عن تدوير صورة',instructions:'أدرج صورة وحددها. دوّرها بالمقبض الدائري أو من تنسيق العنصر، ثم استخدم زر التراجع عن التدوير لإعادتها إلى زاويتها السابقة.'},
 {id:'picture-handles',page:196,title:'استخدام أدوات الصورة في العرض',instructions:'أدرج صورة من المكتبة. حدّدها ثم اسحب مقبض الزاوية لتكبيرها ومقبض التدوير لإمالتها. يمكنك أيضًا ضبط الحجم والزاوية في تبويب تنسيق العنصر.'},
 {id:'configure-playback',page:366,title:'تقديم الشرائح يدويًا وتكرارها',instructions:'أعد شريحتين بعناوين. من خيارات تقديم الشرائح اختر ملء الشاشة والتقدم اليدوي والتكرار بلا حركات. شغّل العرض وانتقل بعد آخر شريحة لتعود إلى الأولى.'},
 {id:'picture-placeholder',page:358,title:'تخطيط شريحة بعنصر صورة نائب',instructions:'أنشئ تخطيطًا باسم «المعرض» واختر نوع صورة. حدّد موضع العنصر وحجمه، ثم طبّق التخطيط على شريحتين وأدرج صورة مختلفة في كل موضع.'},
 {id:'package-files',page:364,title:'اختيار الملفات المصاحبة لحزمة العرض',instructions:'أنشئ شريحة معنونة. في نافذة الحزمة أضف ملفين تدريبيين ثم أزل أحدهما. نزّل الحزمة وتحقق من وجود ملف واحد داخل مجلد المرفقات.'},
 {id:'copy-custom-show',page:362,title:'نسخ عرض مخصص وتعديل ترتيبه',instructions:'احفظ عرضًا مخصصًا باسم «الأصل» بالترتيب 1 ثم 2 ثم 3. اكتب اسم «الجولة» وعدّل الترتيب إلى 3 ثم 1 ثم اختر حفظ نسخة باسم جديد. شغّل النسخة وقارنها بالأصل.'},
 {id:'portable-show',page:363,title:'حزمة عرض دون اتصال',instructions:'أنشئ شريحتين بعناوين وأضف صورة إلى عرضك. من ملف نزّل حزمة العرض باسم «جولة». فك الضغط وافتح index.html وتصفّح العرض محليًا.'},
 {id:'custom-text-layout',page:358,title:'إنشاء تخطيط نصي مشترك',instructions:'من تبويب عرض أنشئ تخطيطًا باسم «بطاقة» بعنصر نص يشغل نصف عرض الشريحة. طبّقه على شريحتين واكتب نصًا مختلفًا في كل منهما. عدّل موضع العنصر من التخطيط ولاحظ أثره على الشريحتين.'},
 {id:'compare-operating-systems',page:54,title:'مقارنة أنظمة التشغيل',instructions:'ابحث مع فريقك عن نظامي تشغيل أو أكثر. خصص لكل نظام شريحة بعنوان اسمه، واكتب فيها سنة ظهوره ومزاياه وعيوبه، ثم اعرض المقارنة أمام الصف. يتحقق المعمل من وجود الشرائح والتواريخ، ويراجع المعلم دقة البحث والمقارنة والعرض الشفهي.'},
 {id:'vision-bilingual',page:457,title:'عرض مشروع الرؤية بالعربية والإنجليزية',instructions:'حضّر عرضك الشفوي عن مشروع اخترته من رؤية السعودية ٢٠٣٠. اربط المشروع بالذكاء الاصطناعي والاستدامة والمدن الذكية، واستخدم العربية والإنجليزية في نص الشرائح أو ملاحظاتها.'},
 {id:'mobile-coverage',page:396,title:'تغطية شبكات الهاتف النقال',instructions:'اختر مع مجموعتك شبكة نقال في المملكة. أنشئ عرضًا يوضح تغطيتها في المدن، وأدرج متوسط سرعة التنزيل والتحميل ووقت تنزيل تطبيق مع مصادر البيانات. يراجع المعلم دقة المقارنة.'},
 {id:'family-ewaste',page:151,title:'النفايات الرقمية في المنزل',instructions:'قدّم لعائلتك عرضًا يشرح مشكلة نفايات الأجهزة الرقمية والحلول التي تستطيع الأسرة تطبيقها.'},
 {id:'iot-energy',page:154,title:'إنترنت الأشياء في قطاع الطاقة',instructions:'اعرض استخدام إنترنت الأشياء في إنتاج الطاقة وتوزيعها واستهلاكها. اشرح الشبكات الذكية ومصادر الطاقة المتجددة واستشهد بمشروع سعودي حسب ص١٥٤–١٥٥.'},
 {id:'broadcast-deck',title:'إعداد عرض للبث',page:97,instructions:'اختر الأمن السيبراني أو المواطنة الرقمية أو الواقع المعزز أو التجارة الإلكترونية. أدرج نصًا وصورًا وفيديو وتعليقًا صوتيًا، واختر سمة وانتقالات. اضبط تقدم الشرائح بحيث لا تتجاوز مدة العرض ٩٠ ثانية، واحفظه في المستندات باسم Broadcast presentation.pptx.'},
 {id:'computing-history',title:'خط زمني لتطور الحاسب',page:68,instructions:'أنشئ عرضًا بخط زمني لأجيال الحاسب. ناقش تغير الأجهزة وأنظمة التشغيل، وخصص قسمًا لعلماء الحاسب ومساهماتهم، وأضف صورًا مناسبة ثم قدّم العرض.'},
 {id:'solar-projects',title:'مشروعات الطاقة الشمسية',page:115,instructions:'اعرض مشروعات الطاقة الشمسية في المملكة وما توفره من طاقة. اعرض بيانات الاستهلاك واقترح بدائل للنفط مستعينًا بمواد بحث فريقك.'},
 {id:'show-first-three',title:'عرض نطاق متتالٍ من الشرائح',page:360,instructions:'من إعداد عرض الشرائح اختر النطاق من 1 إلى 3 ثم شغّل العرض. تحقق من انتهاء العرض عند الشريحة الثالثة.'},
 {id:'arrange-custom-show',title:'إعداد عرض مخصص وتسميته',page:361,instructions:'أنشئ عرضًا مخصصًا باسم «جولة مختصرة»، واختر الشرائح بالترتيب 1 ثم 4 ثم 2. شغّل العرض المخصص وقارنه بترتيب الملف الأصلي.'},
 {id:'riyadh-art',title:'مشروع الرياض آرت',page:367,instructions:'صمّم عرضًا عن الرياض آرت. طبّق إعدادات الشريحة الرئيسة، وأضف خلفية مصورة وغيّر حجم الشرائح وتخطيطها. جرّب الألوان والتدرج الرمادي واعرض الشرائح أو مجموعة منها، ثم صدّر العرض.'},
 {id:'research-findings',title:'عرض نتائج البحث الجماعي',page:368,instructions:'أنشئ عرضًا يلخص بيانات استبانة مجموعتك ومصادر البحث والاستنتاجات. احفظه وقدمه للصف.'},
 {id:'safe-online',title:'عرض توعوي بالأمن السيبراني',page:41,instructions:'اختر مع فريقك موضوعًا عن الأمان عند الاتصال بالإنترنت أو مواجهة التنمر أو الوقاية من الجرائم الإلكترونية. اكتب نصائح عملية، وأضف صورة مناسبة ووثّق مصادر البحث. اعرضه على زملائك وعدّله بعد النقاش ثم سلّمه لمعلمك.'},
 {id:'climate-presentation',page:348,title:'عرض تغير المناخ',instructions:'اطلب ثلاثة مواضيع عن تغير المناخ وراجعها. أعد لطلاب الأول المتوسط ثلاث شرائح محتوى مدة تقديم كل منها خمس دقائق. أضف شريحة افتتاح وشريحة ختام، واقترح لهما صورتين، واكتب في الختام سؤالًا أو سؤالين يدعوان إلى التفكير. يمكنك تدوين اقتراحات الصور في ملاحظات المتحدث. يراجع المعلم استخدام التوجيهات ودقة المعلومات.'},
 {id:'hardware-sales',title:'إحصائيات شركة عالم الحاسب',page:296,instructions:'قدّم مبيعات الأجهزة في ثلاث شرائح. سمّ الشركة ثم ضع أسماء الأصناف في SmartArt بالترتيب الموضح ص297، وأضف اسم كل صنف ومجموعه إلى ملاحظات الشريحة. ارسم مخططًا خطيًا بوحدة رأسية ٢٥. استخدم ترتيب الفأرة والطابعة ولوحة المفاتيح والشاشة. الربيع (104، 71، 148، 40)، الصيف (239، 65، 76، 103)، الخريف (173، 150، 98، 98)، الشتاء (198، 104، 136، 54). أضف عنوانًا وحركة لكل رسم واحفظ ملف الإحصائيات في المستندات.'},
 {id:'five-cities',title:'خمس مدن في المملكة العربية السعودية',page:270,instructions:'أنشئ شريحة العنوان وشريحة بأسماء المدن الخمس، ثم شريحة بتخطيط محتوى مع تسمية توضيحية لكل مدينة تتضمن صورة المدينة وتعدادها ووصفها. أضف التاريخ ورقم الشريحة باستثناء شريحة العنوان واحفظ العرض باسم مشروع المدن.'},
 {id:'cities-motion',title:'حركة عرض المدن وتوقيته',page:283,instructions:'افتح عرض المدن، وأضف انتقالات وحركات نص أو صورة. اضبط مدة الانتقال وتوقيت التقدم التلقائي، ثم أدرج فيديو ذا صلة وشغّل العرض.'},
 {id:'saudi-topic',title:'مشروع العرض الجماعي',page:299,instructions:'اختر الرياض الخضراء أو الإبل أو مكافحة التسول. وزّع موضوعك على ثلاثة أو أربعة أجزاء مستخدمًا نصوصًا موجزة ووسائط مناسبة واذكر مصادر المواد، ثم قدّم العرض.'},
 {id:'saudi-population',title:'التعداد السكاني في المملكة العربية السعودية',page:281,instructions:'ابحث مع فريقك عن تغير السكان خلال عشر سنوات ورتّب المدن الرئيسية حسب السكان. نسّق البحث في مجلد مشترك. اعرض بيانات السنوات والمدن مع المراجع ثم احفظ العرض وقدّمه. يراجع المعلم دقة البيانات وترتيب المدن ومصداقية المصادر والتقديم.'},
 {id:'plate-wordart',page:184,title:'عنوان الطبق الصحي باستخدام WordArt',instructions:'من إدراج اختر نمط WordArt واكتب «الطبق الصحي». جرّب تنسيق لون التعبئة وحدود النص من أدوات تنسيق العنصر.'},
 {id:'motion-timing',page:201,title:'توقيت حركة النص',instructions:'أدخل نصًا وطبّق حركة تكبير عليه. اختر مدة ثانيتين وتأخير ثلاث ثوانٍ ثم شغّل العرض.'},
 {id:'title-video',page:203,title:'فيديو في شريحة عنوان فقط',instructions:'أضف شريحة بتخطيط «عنوان فقط» وأدرج فيها مقطع فيديو من جهازك أو مكتبة التدريب.'},
 {id:'family-deck',page:210,title:'عائلتي',instructions:'أنشئ عرضًا عن عائلة خيالية. خصص شريحة لكل فرد، واكتب جملة عنه، ثم احفظ العرض باسم «عائلتي» وقدّمه.'},
 {id:'team-sports',page:211,title:'هيا قدّم الرياضات',instructions:'اكتب اسم المجموعة في الأولى وثلاث رياضات من قائمة ص211 في الثانية. خصص لكل رياضة شريحة تصف اللاعبين والهدف وأجزاء الجسم التي تدربها. نسّق العرض وأضف صورًا وفيديو وانتقالات وحركات للنص والصور ثم احفظه. يراجع المعلم دقة الوصف والتقديم.'},
 {id:'healthy',title:'عرض الأطعمة الصحية',page:188,instructions:'اختر نسق «الأساس» وخط Arial. اكتب عنوان «الأطعمة الصحية» واسمًا مستعارًا في الشريحة الأولى. أضف شريحة «عنوان ومحتوى» بعنوان «الوصف» واكتب فيها فائدة للغذاء المتوازن ثم احفظ.'},
 {id:'sport',title:'رياضتي المفضلة',page:197,instructions:'اكتب «الرياضات» عنوانًا واسمًا مستعارًا في العنوان الفرعي. أدرج صورة رياضية في الشريحة الأولى، وطبّق عليها إطارًا ثم كبّرها وانقلها إلى أسفل اليمين. أضف شريحة تشرح فيها رياضتك.'},
 {id:'healthy-auto-show',title:'عرض تلقائي عن الغذاء الصحي',page:202,instructions:'أنشئ شريحتين أو أكثر تتناولان فوائد الغذاء الصحي مع أمثلة. أضف انتقالات وحركة للنص أو الصور واضبط التقدم التلقائي. اجعل مدة العرض خمس دقائق على الأكثر ثم شغّله.'},
 {id:'introduce',title:'قدّم نفسك',page:202,instructions:'أنشئ خمس شرائح معنونة عن شخصية خيالية واهتماماتها. أضف انتقالًا بين الشرائح وتأثير حركة على عنصر، ثم شغّل العرض.'},
 {id:'holiday',title:'عرض عن مكان العطلة',page:213,instructions:'اكتب شريحتين عن مكان تختاره، وأدرج صورة ومقطع فيديو، وأضف تأثير حركة وانتقالًا. اكتب ملاحظات للعرض واحفظه. يقيّم المعلم التقديم الشفهي.'}
];
export function slide(layout='title'){return {layout,title:'',text:'',notes:'',transition:'none',duration:0.6,items:[],textAnimation:'none'};}
export function showIndices(body,custom=false){
 const slides=body.slides;
 if(custom)return (body.customShow||[]).map(id=>slides.findIndex(s=>s.showId===id&&!s.hidden)).filter(i=>i>=0);
 const first=body.showRange?.first??1,last=body.showRange?.last??slides.length;
 return slides.flatMap((s,i)=>!s.hidden&&i+1>=first&&i+1<=last?[i]:[]);
}
export function initial(task){
 const slides=['show-first-three','arrange-custom-show','copy-custom-show'].includes(taskId(task))?['جولة في الطبيعة','الغابات','الجبال','السواحل','الخاتمة'].map(title=>({...slide(),title})):[slide()];
 if(taskId(task)==='review-sort-present')slides.splice(0,slides.length,...['النتيجة','المقدمة','التجربة'].map(title=>({...slide(),title})));
 return {version:1,name:'',files:[],body:{theme:'plain',font:'system-ui',slides}};}
export function grade(state,task){
 const b=state?.body||{},ss=Array.isArray(b.slides)?b.slides:[],first=ss[0]||{},second=ss[1]||{},filled=s=>typeof s==='string'&&!!s.trim(),normalize=t=>String(t||'').trim().replace(/[أإآ]/g,'ا'),id=taskId(task)||'healthy',media=ss.flatMap(s=>s?.items||[]);
 if(id==='review-shared-master')return result([[new Set(ss.map(x=>x.title?.trim()).filter(Boolean)).size>=2,'شريحتان بعنوانين مختلفين'],[filled(b.master?.caption),'تذييل في الشريحة الرئيسة']]);
 if(id==='review-theme-picture')return result([[ss.length===2&&ss.every(s=>filled(s.title)),'شريحتان معنْونتان'],[filled(b.theme)&&b.theme!=='plain','اختيار نسق للعرض'],[second.items?.some(o=>o.kind==='image'&&o.asset==='device'&&safeSource(o.src)),'صورة محلية في الشريحة الثانية']]);
 if(id==='review-object-trigger'){
  const animated=media.filter(o=>['image','shape'].includes(o.kind)&&o.animation&&o.animation!=='none');
  return result([[animated.length>0,'تأثير للصورة أو الشكل'],[animated.some(o=>o.motionTrigger==='click'),'التشغيل بالضغط على العنصر'],[animated.some(o=>o.motionTrigger==='click'&&o.motionDuration===2&&o.delay===1),'مدة ثانيتين وتأخير ثانية للعنصر نفسه']]);
 }
 if(id==='review-sort-present'){
  const target=['المقدمة','التجربة','النتيجة'];
  return result([[ss.length===3&&target.every((title,i)=>title===ss[i]?.title),'ترتيب الشرائح'],[target.every((title,i)=>title===b.previewOrder?.[i]),'تشغيل العرض المرتب من البداية']]);
 }
 if(id==='digital-divide'){
  const content=ss.filter(s=>filled(s.title)&&filled(s.text));
  return result([[ss.some(s=>(s.title+' '+s.text).includes('الفجوة الرقمية')),'تحديد موضوع العرض'],[content.length>=3,'شرائح للعوامل والمثال والحل'],[new Set(content.map(s=>s.text.trim())).size>=3,'تطوير ثلاث أفكار مختلفة']]);
 }
 if(id==='slide-text-types'){
  const box=first.items?.find(o=>o.kind==='text'&&filled(o.text)&&o.text.trim()!==first.title?.trim());
  return result([[filled(first.title),'العنوان في مكانه'],[!!box,'مربع نص مستقل'],[first.items?.some(o=>o.kind==='art'&&filled(o.text)&&![first.title?.trim(),box?.text.trim()].includes(o.text.trim())),'كلمة فنية مستقلة']]);
 }
 if(id==='four-layouts')return result(['content','only','blank','section'].map((layout,i)=>[ss[i]?.layout===layout,'تخطيط الشريحة '+(i+1)]));
 if(id==='undo-picture-rotation'){
  const images=media.filter(o=>o.kind==='image');
  return result([[images.length,'إدراج صورة'],[images.some(o=>o.restoredRotation&&Number.isFinite(o.restoredRotation.from)&&o.restoredRotation.from!==o.angle&&o.restoredRotation.to===o.angle),'إعادة الصورة إلى زاويتها السابقة']]);
 }
 if(id==='picture-handles'){
  const pics=media.filter(o=>o.kind==='image'),best=Math.max(0,...pics.map(o=>1+Number(o.w>28)+Number(Math.abs(o.angle)>0)));
  return {score:Math.round(100*best/3),feedback:'تُفحص الصورة نفسها بعد إدراجها وتكبيرها وتدويرها.'};
 }
 if(id==='show-first-three')return result([[b.showRange?.first===1&&b.showRange?.last===3,'اختيار النطاق من 1 إلى 3'],[ss.length>3&&showIndices(b).join(',')==='0,1,2','عرض الشرائح الثلاث وحدها']]);
 if(id==='copy-custom-show'){
  const sequence=name=>(b.savedShows||[]).find(show=>show.name===name)?.order.map(id=>ss.findIndex(s=>s.showId===id)+1).join(',');
  return result([[sequence('الأصل')==='1,2,3','بقاء تسلسل الأصل'],[sequence('الجولة')==='3,1'&&b.customShowName==='الجولة','نسخة مستقلة بالترتيب الجديد']]);
 }
 if(id==='arrange-custom-show')return result([[b.customShowName==='جولة مختصرة','اسم العرض المخصص'],[showIndices(b,true).join(',')==='0,3,1','ترتيب الشرائح المخصصة']]);
 if(id==='compare-operating-systems'){
  const systems=ss.filter(s=>filled(s.title)&&filled(s.text));
  const distinct=rows=>new Set(rows.map(s=>normalize(s.title).toLowerCase())).size>=2;
  const dated=systems.filter(s=>/(?:^|[^0-9])(?:19|20)[0-9]{2}(?![0-9])/.test(s.text.replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632))));
  return result([[distinct(systems),'شريحتان بعنوانين مختلفين ومحتوى للمقارنة'],[distinct(dated),'سنة ظهور لكل من نظامين']]);
 }
 if(id==='vision-bilingual'){
  const content=ss.flatMap(s=>[s.title,s.text,s.notes,...(s.items||[]).map(i=>i.text)]).filter(Boolean).join(' ');
  return result([[/[ء-ي]{2,}/.test(content)&&/[A-Za-z]{3,}\s+[A-Za-z]{3,}/.test(content),'العرض باللغتين'],[/ذكاء|artificial intelligence|\bAI\b/i.test(content),'الذكاء الاصطناعي'],[/استدام|مستدام|sustainab/i.test(content),'الاستدامة'],[/مدن.{0,10}ذكي|مدينة.{0,10}ذكي|smart cit/i.test(content),'المدن الذكية']]);
 }
 if(id==='mobile-coverage'){
  const lines=ss.flatMap(s=>[s.title,s.text,s.notes,...(s.items||[]).map(item=>item.text)]).filter(v=>typeof v==='string').flatMap(v=>normalize(v).split(/[\n؛;]/));
  const content=lines.join(' '),hasMetric=pattern=>lines.some(line=>pattern.test(line)&&/[0-9٠-٩]/.test(line));
  return result([
   [/تغطي/.test(content)&&/شبك|اتصالات|موبايلي|زين|stc/i.test(content),'الشبكة والتغطية'],
   [/مدينة|المدن|الرياض|جدة|الدمام|جيزان|جازان|نجران|مكة/.test(content),'نطاق التغطية في المدن'],
   [hasMetric(/سرعة.{0,15}(تنزيل|تحميل هابط)|download speed/i),'بيانات سرعة التنزيل'],
   [hasMetric(/سرعة.{0,15}(تحميل|رفع)|upload speed/i),'بيانات سرعة الرفع'],
   [hasMetric(/(وقت|زمن|مدة).{0,30}تطبيق/),'زمن تنزيل التطبيق'],
   [/https?:\/\/[^\s]+|هيئة الاتصالات|اوبن سيجنال|opensignal/i.test(content),'مصدر البيانات']
  ]);
 }
 if(id==='family-ewaste'||id==='iot-energy'){
  const content=normalize(ss.map(s=>[s.title,s.text,s.notes].join(' ')).join(' '));
  if(id==='family-ewaste')return result([[/نفايات|مخلفات/.test(content)&&/رقمي|الكترون|اجهزة/.test(content),'نفايات الأجهزة'],[/اعادة|تدوير|بيع|تبرع|اصلاح/.test(content),'حل يمكن للأسرة تطبيقه'],[ss.some(s=>filled(s.title)&&filled(s.text)),'شرح للأسرة']]);
  return result([[/انترنت الاشياء|iot/i.test(content),'إنترنت الأشياء'],[/انتاج/.test(content)&&/توزيع|توصيل/.test(content)&&/استهلاك|استخدام/.test(content),'إنتاج الطاقة وتوزيعها واستهلاكها'],[/شبك.*ذكي|smart grid/i.test(content),'الشبكة الذكية'],[/شمس|رياح|مائي/.test(content),'طاقة متجددة'],[/السعودية|المملكة/.test(content)&&/مشروع|وزارة/.test(content),'تطبيق سعودي']]);
 }
 if(id==='broadcast-deck'){
  const duration=ss.reduce((sum,s)=>sum+Number(s.advance)+Number(s.duration??0),0);
  const topic=ss.some(s=>/امن.*سيبراني|مواطن.*رقمي|واقع.*معزز|تجار.*الكتروني|cyber.?security|digital citizenship|augmented reality|e-commerce/i.test(normalize(s.title)));
  const imported=kind=>media.some(o=>o.kind===kind&&typeof o.src==='string'&&o.src.startsWith('data:'+kind+'/'));
  return result([[topic&&ss.some(s=>filled(s.text)),'الموضوع ومحتوى الشرائح'],[media.some(o=>o.kind==='image'),'صورة'],[imported('video'),'فيديو'],[imported('audio'),'تعليق صوتي'],[filled(b.theme)&&b.theme!=='plain','سمة'],[ss.some(s=>s.transition&&s.transition!=='none'),'انتقال'],[ss.length>0&&ss.every(s=>Number(s.advance)>0)&&duration<=90,'مدة تلقائية حتى ٩٠ ثانية'],[named(state)&&/^broadcast presentation(?:\.pptx)?$/i.test(state.name)&&(state.folder||'docs')==='docs','اسم العرض وحفظه في المستندات']]);
 }
 if(id==='computing-history'||id==='solar-projects'){
  const text=ss.map(s=>s.title+' '+s.text).join(' ');
  const years=[...text.replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).matchAll(/\b(?:19|20)\d{2}\b/g)].map(m=>Number(m[0]));
  const criteria=id==='computing-history'?[[years.length>=2&&new Set(years).size>=2&&years.every((y,i)=>!i||y>=years[i-1]),'أحداث مؤرخة مرتبة زمنيًا'],[/تشغيل/.test(text),'تطور أنظمة التشغيل'],[/عالِم|علماء|باحث|ساهم|مساهمة/.test(text),'قسم العلماء ومساهماتهم'],[media.some(m=>m.kind==='image'),'صور توضيحية']]:[[/شمس/.test(text)&&ss.length>=2,'مشروعات الطاقة الشمسية'],[/واط|وات|Wh|طاقة/i.test(text)&&/\d|[٠-٩]/.test(text),'بيانات الطاقة'],[/استهلاك/.test(text),'الاستهلاك'],[/نفط|بديل|بدائل/.test(text),'البدائل المقترحة']];
  return result([...criteria,[named(state),'حفظ العرض']]);
 }
 if(id==='package-files')return result([[ss.some(s=>filled(s.title)),'عنوان الشريحة'],[b.packageExport?.attachments?.length===1,'تصدير مرفق واحد داخل الحزمة']]);
 if(id==='configure-playback'){const o=b.showOptions||{};return result([[ss.filter(s=>filled(s.title)&&!s.hidden).length>=2,'شريحتان للعرض'],[o.fullscreen&&o.manual,'ملء الشاشة والتقدم اليدوي'],[o.loop&&o.noAnimations,'إعادة العرض دون حركات']]);}
 if(id==='portable-show')return result([[ss.filter(s=>!s.hidden&&filled(s.title)).length>=2&&ss.some(s=>!s.hidden&&s.items?.some(o=>o.kind==='image')),'شرائح معنونة وصورة'],[b.packageExport?.name==='جولة'&&b.packageExport.count>=2,'تصدير الحزمة باسم جولة']]);
 if(id==='picture-placeholder'){
  const layout=b.layouts?.find(l=>l.name==='المعرض'&&l.kind==='picture');
  const pictures=ss.filter(s=>layout&&s.layout===layout.id&&/^data:image\/jpeg;base64,/.test(s.placeholderImage?.src)).map(s=>s.placeholderImage.src);
  return result([[!!layout,'تخطيط مشترك بعنصر صورة'],[new Set(pictures).size>=2,'صورتان مختلفتان في شريحتين']]);
 }
 if(id==='custom-text-layout'){
  const layout=b.layouts?.find(l=>l.name==='بطاقة'&&(!l.kind||l.kind==='text')),texts=new Set(ss.filter(s=>layout&&s.layout===layout.id&&filled(s.text)).map(s=>s.text.trim()));
  return result([[layout?.w===50,'عنصر نص بعرض نصف الشريحة'],[texts.size>=2,'شريحتان بنصين مختلفين تستخدمان التخطيط نفسه']]);
 }
 if(id==='riyadh-art'){
  const m=b.master||{};
  return result([[ss.some(s=>/الرياض|Riyadh/i.test(s.title+' '+s.text)),'موضوع العرض'],[filled(m.caption)||filled(m.font)||filled(m.background),'تطبيق الشريحة الرئيسة'],[[m.background,...ss.map(s=>s.background)].some(v=>v?.startsWith('data:image/jpeg;base64,')),'خلفية مصورة'],[['wide','standard','portrait'].includes(b.size),'ضبط حجم العرض'],[ss.length>=2&&new Set(ss.map(s=>s.layout)).size>=2,'تنويع التخطيطات'],[named(state),'حفظ العرض']]);
 }
 if(id==='research-findings')return result([[filled(first.title),'عنوان البحث'],[ss.filter(s=>filled(s.title)&&filled(s.text)).length>=2,'عرض البيانات والاستنتاجات'],[ss.some(s=>/استنت|نتيج|نتائج|يتضح/.test(s.text+' '+s.title)),'النتائج'],[named(state),'حفظ العرض']]);
 if(id==='safe-online'){
  const text=ss.map(sl=>[sl.title,sl.text,sl.notes].join(' ')).join(' ');
  return result([[ss.some(sl=>/تنمر|سيبراني|أمان|جرائم|حماية/.test(sl.title)),'عنوان موضوع التوعية'],[ss.some(sl=>filled(sl.text)&&sl.text.trim().length>=15),'محتوى توعوي يراجعه المعلم'],[media.some(o=>o.kind==='image'&&o.src?.startsWith('data:image/')),'إدراج الصورة'],[/https?:\/\/\S+|(?:المصدر|المرجع)\s*[:：]\s*\S+/.test(text),'توثيق مصدر المعلومات'],[named(state),'حفظ العرض']]);
 }
 if(id==='climate-presentation'){
  const last=ss.at(-1)||{},middle=ss.slice(1,-1),visual=s=>s.items?.some(o=>o.kind==='image')||filled(s.notes);
  return result([[ss.length===5,'افتتاح وثلاث شرائح محتوى وختام'],[ss.some(s=>/المناخ/.test(s.title+' '+s.text)),'موضوع المناخ'],[middle.length===3&&middle.every(s=>filled(s.title)&&filled(s.text)),'محتوى الشرائح الثلاث'],[filled(first.title)&&visual(first)&&filled(last.title)&&visual(last),'عنوانين واقتراحَي صورة للافتتاح والختام'],[/[؟?]/.test(last.text||''),'سؤال ختامي للتأمل أو العمل']]);
 }
 if(id==='hardware-sales'){
  const third=ss[2]||{},products=['فارة','طابعة','لوحة مفاتيح','شاشة'];
  const norm=v=>normalize(v).replace(/ال/g,'').replace(/فأرة|فاره|فأرة/g,'فارة').replace(/ة/g,'ه').trim();
  const diagram=second.items?.find(o=>o.kind==='diagram'),chart=third.items?.find(o=>o.kind==='chart');
  const grid=Array.isArray(chart?.grid)?chart.grid:[],columns=products.map(name=>grid[0]?.findIndex(label=>norm(label)===norm(name))??-1);
  const quarters=['الربيع','الصيف','الخريف','الشتاء'],values=[[104,71,148,40],[239,65,76,103],[173,150,98,98],[198,104,136,54]];
  const matches=quarters.every((q,r)=>{const row=grid.slice(1).find(v=>norm(v[0])===norm(q));return row&&columns.every((c,j)=>c>0&&Number(row[c])===values[r][j])});
  const labels=(diagram?.labels||[]).map(norm);
  const ordered=[products,['فارة','لوحة مفاتيح','طابعة','شاشة']].some(order=>order.every((v,i)=>labels[i]?.includes(norm(v))));
  const notes=String(second.notes||'').replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632));
  const amounts=[[/(?:فارة|فأرة|فارات|فأرات)/,714],[/لوح(?:ات|ة)\s*(?:ال)?مفاتيح/,458],[/طابع(?:ات|ة)/,390],[/شاش(?:ات|ة)/,295]];
  const noteTotals=amounts.every(([pattern,total])=>new RegExp(pattern.source+'[^0-9\\n]{0,12}'+total+'(?![0-9])').test(notes));
  const titles=[second,third].every((s,i)=>[s.title,...(s.items||[]).map(o=>o.text)].some(v=>norm(v).includes(norm(i?'مقارنة مفصلة للمبيعات':'مقارنة أولية للمبيعات'))));
  return result([[filled(first.title),'اسم الشركة'],[ordered,'ترتيب الأصناف في SmartArt'],[noteTotals,'مجاميع المبيعات في الملاحظات'],[matches,'بيانات المخطط الخطي حسب الفصل والصنف'],[chart?.unit===25,'الوحدة الرئيسية ٢٥'],[titles,'عنوان لكل مقارنة'],[[diagram,chart].every(o=>o?.animation&&o.animation!=='none'),'تحريك الرسمين'],[named(state)&&norm(state.name).includes(norm('إحصائيات شركة عالم الحاسب'))&&(state.folder||'docs')==='docs','حفظ ملف الإحصائيات في المستندات']]);
 }
 if(id==='five-cities'){
  const cities=['الرياض','جدة','مكة','المدينة المنورة','الدمام','تبوك','أبها','بريدة'].filter(n=>normalize(second.text).includes(normalize(n)));
  const details=[...new Set(cities.map(name=>ss.slice(2).find(s=>normalize(s.title).includes(normalize(name)))).filter(Boolean))];
  const foot=b.footer||{};
  return result([[first.layout==='title'&&normalize(first.title).includes('خمس مدن')&&filled(first.text),'شريحة العنوان'],[second.layout==='content'&&cities.length===5,'قائمة المدن الخمس'],[details.length===5&&details.every(s=>s.layout==='caption'&&/[٠-٩0-9]/.test(s.text)&&s.text.length>12),'شريحة وصف وتعداد لكل مدينة'],[details.length===5&&details.every(s=>s.items?.some(o=>o.kind==='image'&&o.src?.startsWith('data:image/'))),'صور المدن'],[foot.date&&foot.number&&foot.skipTitle,'تاريخ وترقيم باستثناء العنوان'],[named(state)&&state.name.includes('مشروع المدن'),'حفظ مشروع المدن']]);
 }
 if(id==='trim-sound'){
  const clips=media.filter(o=>o.kind==='audio'&&typeof o.src==='string'&&o.src.startsWith('data:audio/')&&Number.isFinite(o.audioDuration));
  const trimmed=clips.filter(o=>o.start>0&&o.end>o.start&&o.end<=o.audioDuration);
  return result([[trimmed.length>0,'اقتطاع جزء من الملف'],[trimmed.some(o=>o.fadeIn>0&&o.fadeOut>0&&o.rewind),'تلاشي الطرفين وإرجاع المقطع']]);
 }
 if(id==='audio-icon'||id==='audio-options'){
  const clips=media.filter(o=>o.kind==='audio'&&typeof o.src==='string'&&o.src.startsWith('data:audio/'));
  return result([[clips.length>0,'إدراج مقطع صوتي'],id==='audio-icon'?[clips.some(o=>safeSource(o.icon)),'اختيار صورة للمقطع']:[clips.some(o=>o.auto&&o.loop&&o.volume===50),'تشغيل المقطع تلقائيًا وتكراره بنصف مستوى الصوت']]);
 }
 if(id==='cities-motion'){
  const multi=ss.length>=2;
  return result([[multi&&ss.every(s=>s.transition&&s.transition!=='none'),'انتقالات العرض'],[ss.some(s=>s.duration>0&&s.duration!==0.6),'ضبط مدة الانتقال'],[ss.some(s=>s.textAnimation!=='none'&&s.textAnimation||s.items?.some(o=>o.animation&&o.animation!=='none')),'حركة نص أو عنصر'],[multi&&ss.every(s=>s.advance>0),'توقيت التقدم التلقائي'],[media.some(o=>o.kind==='video'&&o.src),'إدراج فيديو من الجهاز']]);
 }
 if(id==='saudi-topic')return result([[ss.some(s=>/الرياض الخضراء|الإبل|الابل|التسول/.test(s.title)),'عنوان الموضوع'],[ss.filter(s=>filled(s.title)&&filled(s.text)).length>=3,'محتوى منظم في ثلاثة أجزاء'],[media.some(o=>['image','audio','video'].includes(o.kind)),'وسائط داعمة'],[named(state),'حفظ العرض']]);
 if(id==='saudi-population'){
  const content=ss.filter(sl=>sl&&typeof sl==='object').map(sl=>[sl.title,sl.text,sl.notes].filter(v=>typeof v==='string').join(' ')).join(' ').replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632));
  const years=new Set(content.match(/(?:19|20|14)\d{2}(?!\d)/g)||[]);
  return result([[ss.some(sl=>/السكان|السكاني/.test(sl?.title)&&/المملكة|السعودية/.test(content)),'عنوان العرض وموضوعه'],[years.size>=2,'بيانات سنوات مختلفة'],[ss.some(sl=>/المدن|مدن|الرياض|جدة/.test(sl?.title+' '+sl?.text)),'عرض المدن'],[/https?:\/\/[^\s]+|الهيئة العامة للإحصاء/.test(content),'ذكر مصدر للبيانات'],[named(state),'حفظ العرض']]);
 }
 if(id==='transition-six-ten'){
  return result([[ss.length>=2&&filled(first.text),'شريحتان ونص في الأولى'],[first.transition&&first.transition!=='none'&&first.duration===6&&first.advance===10,'انتقال لست ثوانٍ وتقدم بعد عشر'],[first.textAnimation&&first.textAnimation!=='none'&&first.delay===3&&first.motionDuration===2,'حركة النص بعد ثلاث ثوانٍ ومدتها ثانيتان']]);
 }
 if(id==='motion-timing'){
  const texts=ss.flatMap(s=>[...(filled(s.text)||filled(s.title)?[{...s,animation:s.textAnimation}]:[]),...(s.items||[]).filter(o=>['text','art'].includes(o.kind)&&filled(o.text))]);
  const zoom=texts.filter(o=>o.animation==='zoom');
  return result([[zoom.length>0,'نص بتأثير تكبير'],[zoom.some(o=>o.motionDuration===2),'مدة ثانيتين'],[zoom.some(o=>o.motionDuration===2&&o.delay===3),'تأخير ثلاث ثوانٍ للتأثير نفسه']]);
 }
 if(id==='title-video')return result([[ss.some(s=>s.layout==='only'),'تخطيط عنوان فقط'],[ss.some(s=>s.layout==='only'&&s.items?.some(o=>o.kind==='video'&&(o.src||o.asset==='sport-clip'))),'مقطع فيديو في الشريحة']]);
 if(id==='family-deck'){
  const people=ss.filter(s=>filled(s.title)&&filled(s.text)&&s.text.trim().split(/\s+/).length>=2);
  return result([[new Set(people.map(s=>normalize(s.title))).size>=2,'شريحة مستقلة لكل فرد وجملة عنه'],[named(state)&&state.name.trim()==='عائلتي','حفظ باسم عائلتي']]);
 }
 if(id==='team-sports'){
  const names=[/كرة اليد/,/سباحة|سباحه/,/كرة السلة/,/الخيل|الفروسية/,/الدراج/,/كرة القدم/,/كاراتيه/,/تنس/];
  const text=s=>normalize([s?.title,s?.text,...(s?.items||[]).map(o=>o.text)].join(' '));
  const choices=names.filter(re=>re.test(text(second)));
  const sections=choices.map(re=>ss.slice(2).find(s=>re.test(normalize(s.title))));
  const described=sections.length===3&&new Set(sections).size===3&&sections.every(s=>s&&String(s.text||'').trim().split(/\s+/).length>=6);
  return result([[filled(first.title)||filled(first.text),'اسم المجموعة في الشريحة الأولى'],[choices.length===3,'ثلاث رياضات في الثانية'],[described,'ثلاث شرائح معنونة مع وصف لكل رياضة'],[b.theme!=='plain'&&ss.some(s=>s.bold||s.italic||s.font||s.bullets||s.align)||b.theme!=='plain'&&b.font!=='system-ui','سمة وتنسيق نص'],[media.some(o=>o.kind==='image')&&media.some(o=>o.kind==='video'),'صور ومقطع فيديو'],[ss.some(s=>s.transition&&s.transition!=='none'),'انتقال'],[ss.some(s=>s.textAnimation&&s.textAnimation!=='none')&&media.some(o=>o.kind==='image'&&o.animation&&o.animation!=='none'),'حركة النص والصورة'],[named(state),'حفظ العرض']]);
 }
 if(id==='plate-wordart'){
  const art=media.filter(item=>item.kind==='art');
  return result([[art.length>0,'إدراج WordArt'],[art.some(item=>normalize(item.text)==='الطبق الصحي'),'نص العنوان'],[art.some(item=>normalize(item.text)==='الطبق الصحي'&&/^#[0-9a-f]{6}$/i.test(item.fill)&&/^#[0-9a-f]{6}$/i.test(item.outline)),'تعبئة وحدود للنص']]);
 }
 if(id==='healthy')return result([[b.theme==='basis'&&b.font==='Arial','نسق الأساس وخط Arial'],[normalize(first.title)==='الاطعمة الصحية','عنوان الأطعمة الصحية'],[filled(first.text),'العنوان الفرعي'],[second.layout==='content'&&normalize(second.title)==='الوصف','شريحة الوصف وتخطيطها'],[second.text?.trim().length>=10,'وصف الفائدة'],[named(state),'حفظ العرض']]);
 if(id==='sport'){const pic=first.items?.find(x=>x.kind==='image'&&x.asset==='sport');return result([[first.title?.trim()==='الرياضات'&&filled(first.text),'عنوان واسم مستعار'],[!!pic,'صورة رياضية في الأولى'],[pic?.frame==='frame','نمط الصورة'],[pic?.w>28,'تكبير الصورة'],[pic?.x>=50&&pic?.y>=48,'نقل الصورة إلى أسفل اليمين'],[second.text?.trim().length>=8,'شريحة تصف الرياضة']]);}
 if(id==='healthy-auto-show'){
  const subject=ss.some(s=>/غذا|طعام|أطعمة|اطعمة|وجبة|صحي/.test(s.title));
  const total=ss.reduce((sum,s)=>sum+Number(s.advance)+Number(s.duration??0),0);
  return result([[subject&&ss.filter(s=>filled(s.title)&&filled(s.text)).length>=2,'موضوع العرض ومحتوى شريحتين'],[ss.some(s=>s.transition&&s.transition!=='none'),'انتقال مرئي'],[ss.some(s=>s.textAnimation&&s.textAnimation!=='none'||s.items?.some(o=>o.animation&&o.animation!=='none')),'تأثير حركة'],[ss.length>=2&&ss.every(s=>s.advance>0)&&total<=300,'تقدم تلقائي ضمن خمس دقائق'],[b.presented,'تشغيل العرض']]);
 }
 if(id==='introduce')return result([[ss.length===5,'خمس شرائح'],[ss.length===5&&ss.every(s=>filled(s.title)),'عنوان في كل شريحة'],[new Set(ss.map(s=>s.text?.trim()).filter(Boolean)).size>=3,'ثلاثة نصوص مختلفة على الأقل'],[ss.slice(1).some(s=>s.transition&&s.transition!=='none'),'انتقال لشريحة تالية'],[ss.some(s=>s.textAnimation&&s.textAnimation!=='none'||s.items?.some(i=>i.animation&&i.animation!=='none')),'حركة على عنصر']]);
 if(id==='holiday')return result([[ss.filter(s=>filled(s.title)&&filled(s.text)).length>=2,'شريحتان بمحتوى'],[media.some(i=>i.kind==='image'),'صورة'],[media.some(i=>i.kind==='video'),'مقطع فيديو'],[ss.some(s=>s.transition&&s.transition!=='none'),'انتقال'],[ss.some(s=>s.textAnimation&&s.textAnimation!=='none'||s.items?.some(i=>i.animation&&i.animation!=='none')),'تأثير حركة'],[ss.some(s=>filled(s.notes)),'ملاحظات المتحدث'],[named(state),'حفظ العرض']]);
 return {score:0,feedback:'تدريب غير معروف'};
}
