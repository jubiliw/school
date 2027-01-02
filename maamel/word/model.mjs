import {surveyDocument,surveyGrade} from './format-survey.mjs';
import {documentText} from './text-export.mjs';
import {validPageBorder} from './page-border.mjs';
import {inspectionDocument,inspectionKeys} from './inspection.mjs';
import {visionSizes,visionSpacing,visionLines,festivalLines} from './advanced-text.mjs';
import {safeSource} from './picture.mjs';
import {activities as fourthTasks,starter,assess} from './grade-four.mjs';
import {mergedPages,envelopeSize} from './mail-merge.mjs';
import {spellingIssues,vocabulary} from './proofing.mjs';
import {named,result,taskId} from '../office-common/model.mjs';
import {practiceGrade} from './practice-panel.mjs';
export const tasks=[...fourthTasks,
 {id:'review-proof-spacing',page:210,title:'تدقيق فقرة وضبط تباعد أسطرها',instructions:'افتح محرر التدقيق وصحّح «البيانت» و«الحاسوبب» في الفقرة. اضبط تباعد أسطرها على 1.5 من إعدادات الفقرة واحفظ المستند.'},
 {id:'review-save-bilingual',page:60,title:'كتابة مستند وتسميته وحفظه',instructions:'اكتب فقرة قصيرة بالعربية تتضمن كلمة إنجليزية ورقمًا. احفظ المستند باسم «تجربتي» ثم افتحه من قائمة الملفات.'},
 {id:'review-select-style',page:61,title:'تحديد كلمة وتنسيق فقرة',instructions:'احذف كلمة «مؤقتة» من الفقرة التدريبية مع إبقاء بقية النص. اجعل كلمة «المكتبة» وحدها غامقة ووسّط الفقرة.'},
 {id:'belonging-table',page:216,title:'جدول أنواع الانتماء',instructions:'أنشئ جدولًا من عمودين وأربعة صفوف. سمّ العمودين نوع الانتماء والوصف، ثم خصص صفًا لكل من الانتماء الأسري والمدرسي والوطني. اكتب وصفًا لكل نوع من بحثك بإشراف المعلم. يراجع المعلم دقة الأوصاف.'},
 {id:'ai-document-restyle',page:66,title:'إعادة تنسيق مستند الذكاء الاصطناعي',instructions:'احفظ المستند الفارغ باسم الذكاء الاصطناعي، وافتح النص التدريبي من ملف ← فتح. انسخ الفقرات الثلاث ثم افتح مستندك والصق النص فقط. اضبط خط الفقرات وحجمها وميّز كلمة بتباعد الأحرف ومقياس عرضها. اضبط مسافات الفقرات وحدودها وأضف حدود الصفحة ثم احفظ.'},
 {id:'ai-paragraph-survey',page:65,title:'استكشاف تنسيق مستند الذكاء الاصطناعي',instructions:'افحص الفقرات الثلاث في المستند التدريبي البديل. ضع المؤشر في الفقرة أو الكلمة ثم اختر «فحص التنسيق». سجّل خصائص الفقرات والخط والكلمتين المختلفتين في جدول الملاحظات.'},
 {id:'document-format-copies',page:64,title:'تصدير مستند بنسختين',instructions:'اكتب عنوانًا وفقرة قصيرة ثم افتح ملف ← تصدير نسخة. صدّر النص نفسه مرة كصفحة HTML ومرة كملف نص عادي، وافتح النسختين لمقارنة مظهرهما.'},
 {id:'renewable-draft',title:'مراجعة مسودة عن الطاقة المتجددة',page:429,instructions:'افتح مساعد المسودة التدريبي في الصفحة الرئيسية. اطلب لمحة عن الطاقة المتجددة، وراجع النص وعدّله ثم احتفظ به في المستند. أضف مثالًا من بحثك واحفظ المستند.'},
 {id:'staff-invitation',page:285,title:'كتابة دعوة رسمية للموظفين',instructions:'اكتب مسودة بريد إلكتروني في معالج النصوص. ضع سطر الموضوع والتحية وفقرة تدعو الموظفين إلى مناسبة محددة مع موعدها ومكانها، ثم اختم الرسالة ووقّعها واحفظ المستند باسم واضح.'},
 {id:'environment-poster',title:'ملصق حول مشكلة بيئية',page:227,instructions:'اختر مع مجموعتك مشكلة بيئية وابحث عنها عبر الإنترنت أو في مكتبة المدرسة. اصنع ملصقًا بعنوان وفقرات قصيرة تشرح المشكلة والحلول، وأدرج صورة مناسبة من جهازك. احفظ الملصق واعرضه للمناقشة مع الصف.'},
 {id:'page-ornament',page:61,title:'إطار مزخرف للصفحة',instructions:'اكتب نصًا قصيرًا ثم افتح تخطيط ← حدود الصفحة. اختر نقشًا واضبط لونه وعرضه. تحقق من الإطار في معاينة الطباعة.'},
 {id:'green-riyadh-format',page:67,title:'تنسيق مشروع الرياض الخضراء',instructions:'اكتب عنوان مشروع الرياض الخضراء وفقراته الثلاث بالرجوع إلى نموذج ص67. وسّط العنوان وظلله بالبرتقالي، ثم ظلّل الفقرات بالأخضر الفاتح وأضف حدودها. راجع مواضع تمييز الكلمات وناقش خيارات التنسيق مع معلمك.'},
 {id:'colored-underline',page:62,title:'تسطير مزدوج بلون مستقل',instructions:'حدّد كلمة أو عبارة وافتح تنسيق التسطير في مجموعة خط. اختر النمط المزدوج ولونًا أحمر داكنًا للتسطير.'},
 {id:'custom-paragraph-edges',title:'حدود الفقرة المخصصة',page:61,instructions:'اكتب فقرة وحددها. افتح حدود مخصصة واختر الخط المزدوج وحدد لونه وعرضه. فعّل الحدين العلوي والسفلي وحدهما وطبّق التغييرات.'},
 {id:'hanging-paragraph',title:'المسافة البادئة المعلقة',page:60,instructions:'اكتب فقرة ثم حددها. من الشريط الرئيسي افتح إعدادات الفقرة واختر «معلقة»، واضبط مقدارها ثم وافق. لاحظ موضع السطر الأول عند التفاف النص.'},
 {id:'makkah-magazine',title:'مقال مصور عن مكة المكرمة',page:268,instructions:'اكتب مقالًا قصيرًا عن مكة المكرمة وأدرج صورة عدّلتها في معمل الصور. احفظ المقال. يراجع المعلم ملاءمة الصورة والنص.'},
 {id:'rgb-rectangle',title:'تعبئة شكل بقيم RGB',page:24,instructions:'حوّل AC و5E و2F من الستة عشري إلى العشري، ثم أدرج مستطيلًا واضبط تعبئته بقنوات اللون الناتجة.'},
 {id:'nature-bullets',page:320,title:'رموز قائمة الطبيعة',instructions:'حدّد فقرات الغابات والصحارى والبحار، ثم طبّق تعدادًا نقطيًا واختر المربع رمزًا للعناصر الثلاثة.'},
 {id:'numbered-start',page:322,title:'تعيين بداية الترقيم',instructions:'حوّل الفقرات الثلاث إلى قائمة رقمية. حدّد أول عنصر واضبط رقم بدايته على 4 لتتابع العناصر بالأرقام 4 و5 و6.'},
 {id:'nature-outline',page:323,title:'ترتيب عناصر قائمة متعددة المستويات',instructions:'رقّم فقرات البيئات والغابات والصحارى والمياه، ثم اخفض مستوى الغابات والصحارى ليصبحا عنصرين فرعيين تحت البيئات. أبقِ المياه في المستوى الأول.'},
 {id:'nature-contents',page:317,title:'عناوين وثيقة الطبيعة وفهرسها',instructions:'في النص التدريبي حدّد «الطبيعة» وطبّق نمط عنوان 1، ثم اجعل «الغابات» عنوانًا فرعيًا بنمط عنوان 2. أدرج جدول المحتويات كما في ص318 وتحقق من ترتيب العنوانين.'},
 {id:'refresh-nature-contents',page:319,title:'تحديث فهرس الطبيعة',instructions:'يتضمن المستند فهرسًا سابقًا. غيّر العنوان الفرعي «الغابات» إلى «الغابات المطيرة»، ثم حدّث جدول المحتويات ليتطابق مع المستند.'},
 {id:'sustainability',title:'وثيقة التنمية المستدامة',page:331,instructions:'اكتب عن الطاقة المتجددة، والبيئة والمحافظة عليها وحمايتها، والمدن الخضراء الصالحة للعيش. طبّق أنماط العنوان وأدرج جدول المحتويات. أنشئ قائمة متعددة المستويات للاقتصاد الدائري للكربون، واستورد محتوى بحثك من ملف نصي. حدّد مصطلح الطاقة المتجددة وترجمه من تبويب مراجعة.'},
 {id:'group-survey',title:'استبانة البحث الجماعي',page:368,instructions:'اختر موضوعًا مع مجموعتك، وصمّم استبانة لجمع البيانات حوله. احفظ أسئلة الاستبانة في مستند لعرضها على زملائك.'},
 {id:'store-review',title:'تقرير تقييم متجر إلكتروني',page:127,instructions:'اختر متجرًا يبيع أجهزة محمولة. دوّن اسمه أو رابطه وناقش إشارات الثقة وعلامات التحذير وأمان الاتصال ووسائل الدفع. قارن بمتجر آخر وبرّر اختيارك. يراجع المعلم دقة الأدلة والاستنتاج.'},
 {id:'networks-article',title:'مقال مصوّر عن الشبكات وأدوات التواصل',page:296,instructions:'ابحث مع فريقك عن أنواع الشبكات وتاريخها وأدوات التواصل الحديثة. تحقّق من مصادرك واستعن بمعلمك. اكتب المقال بأسلوبك وأدرج صورة مناسبة واذكر المصدر أو المؤلف. يراجع المعلم دقة المحتوى والتعاون.'},
 {id:'community-research-merge',page:89,title:'بحث التسول ودمج نسخ المستلمين',instructions:'ارجع إلى مشروع ص88–89 واكتب بحثك عن تعريف التسول وآثاره وعقوباته. نسّق البحث وأدرج صورة مسموحًا باستخدامها ووثّق المصادر. أضف حقول الاسم الأول والصف والبريد الإلكتروني، واستخدم بيانات افتراضية لإنشاء نسخ مخصصة. يراجع المعلم دقة البحث والمراجع.'},
 {id:'group-envelopes',page:86,title:'مغلفات أسماء المجموعة',instructions:'اختر حجم المغلف في مراسلات. أنشئ قائمة تدريبية فيها الاسم الأول واسم العائلة فقط. أدرج الحقلين في فقرة في الوسط، ثم أنهِ الدمج لإنشاء مغلف مستقل لكل اسم. استخدم أسماء افتراضية.'},
 {id:'party-list',title:'دعوة وقائمة مستلمين',page:77,instructions:'اكتب دعوة تبدأ بكلمة عزيزي، وأنشئ قائمة عناوين بأسماء تدريبية من مراسلات ← تحديد المستلمين. خصص الحقول ثم احفظ المستند.'},
 {id:'merged-invitations',title:'إتمام دمج الدعوات',page:86,instructions:'اكتب رسالة دعوة وأدرج حقول المستلمين. عاين الرسائل ثم أنشئ مستندًا مدمجًا وافتحه من قائمة ملف.'},

 {id:'illustrated-report',title:'مشروع التصميم المتقدم للمستندات',page:246,instructions:'اختر مع مجموعتك موضوعًا للبحث. اكتب مستندًا يتضمن نصكم وصورًا وجدولًا منظمًا. استخدم الأعمدة والرأس والتذييل وأضف غلافًا. احفظ الملف واعرضه على زملائك.'},
 {id:'diriyah-design',title:'تصميم مستند عن الدرعية',page:245,instructions:'تدرّب على تنسيق نصك عن متاحف الدرعية. نشاط الكتاب يستخدم ملف G6.S3.1.3_Development_Program.docx. قسّم النص إلى عمودين، واضبط المسافات البادئة، وضع رأسًا بعنوان «برنامج تطوير الدرعية التاريخية» وتذييلًا مرقمًا. أضف رموزًا لعناوين المتاحف وطبّق الأنماط. انقل فقرة متحف التجارة وبيت المال إلى صفحة جديدة وأضف غلافًا. استعرض المستند واحفظه.'},
 {id:'extend-metro',title:'تحرير جدول خطوط المترو',page:227,instructions:'تابع جدول ص218 وأضف الخط البنفسجي: طريق عبدالرحمن بن عوف – طريق الشيخ حسن بن حسين بن علي، 30 كم. اضبط الاحتواء للمحتويات. وسّط الصف الأول أعلى الخلايا والثاني في الوسط والبقية أسفلها. غيّر اتجاه نص عمود الطول واستبدل كيلومتر بـ كم. احفظ المستند.'},
 {id:'riyadh-metro',title:'خطوط قطار الرياض',page:218,instructions:'أنشئ جدولًا من ٣ أعمدة و٦ صفوف باسم الخط والمحور والطول بالكيلومتر. بيانات الكتاب: الأزرق ٣٨ (العليا–البطحاء–الحاير)، الأحمر ٢٥٫٣ (الملك عبدالله)، البرتقالي ٤٠٫٧ (المدينة المنورة–الأمير سعد بن عبدالرحمن)، الأصفر ٢٩٫٦ (مطار الملك خالد)، الأخضر ١٢٫٩ (الملك عبدالعزيز). طبّق نمطًا وظلّل صف العناوين وأضف حدودًا خارجية ثم احفظ المستند.'},
 {id:'traditional-food',title:'وجبات الطعام التقليدية',page:253,instructions:'ابحث عن أطعمة من بلدك. أدرج الصور في مستند وضع تحت كل صورة وصفًا للوجبة. اكتب عنوان المصدر ورابطه في نهاية المستند، ثم احفظه باسم وجبات الطعام التقليدية.'},
 {id:'research-project',title:'مشروع البحث المصوّر',page:97,instructions:'اختر موضوعًا عن السياحة في مدينتك أو توسعة الحرمين أو المنتخب السعودي. اجمع المعلومات واكتبها في مستند. نسّق الفقرات وأدرج صورة ورسمًا توضيحيًا ثم راجع المستند واحفظه. اعرضه على مجموعتك.'},
 {id:'security-proof',title:'تدقيق نص عن أمان الإنترنت',page:94,instructions:'راجع النص التدريبي البديل وصحّح الأخطاء الإملائية والنحوية. استخدم تبويب مراجعة أو حرّر النص مباشرة.'},
 {id:'coastal-vocabulary',page:95,title:'مرادفات مفردات المسجد العائم',instructions:'من مراجعة افتح قاموس المرادفات وابحث عن مسجد وساحل وممر ويرتفع. اختر مرادفًا لكل كلمة ليُحفظ في سجلك.'},
 {id:'mosque-proof',title:'مراجعة نص المسجد العائم',page:95,instructions:'افحص النص التدريبي البديل عن المسجد العائم. قارن اقتراحات التصحيح ثم أصلح الأخطاء في مواضعها.'},
 {id:'oil-print',title:'إعداد مستند للطباعة',page:96,instructions:'افتح ملف ← طباعة لمعاينة المستند. اضبط اتجاه الصفحة عموديًا واضبط عدد النسخ بحسب عدد أفراد الفريق. تستطيع فتح نافذة طباعة الجهاز بعد المعاينة.'},
 {id:'design-process',title:'خطوات تصميم المجلة',page:89,instructions:'استخدم إدراج ثم SmartArt، واختر رسمًا يعرض مراحل تصميم مجلة بالترتيب. اكتب كل مرحلة في عنصر مستقل.'},
 {id:'family-hierarchy',title:'شجرة العائلة',page:89,instructions:'أنشئ مستندًا واختر تخطيطًا هيكليًا يمثل شجرة عائلة. استخدم أسماء افتراضية.'},
 {id:'nutrition-pyramid',title:'الهرم الغذائي',page:89,instructions:'أدرج شكلًا واكتب داخله عنوان الهرم الغذائي، وأدرج رسمًا هرميًا. سمّ مستويات الهرم وغيّر لون الرسم ثم احفظ المستند.'},
 {id:'sports-inspection',title:'فحص خصائص الصور والأشكال',page:67,instructions:'افتح المستند التدريبي البديل، ثم حدّد كل شكل وصورة. من تنسيق الصورة افتح خصائص العنصر المحدد، واقرأ الارتفاع والنمط والتفاف النص واللون، ثم أكمل صف الجدول واحفظه.'},
 {id:'popular-sports',title:'مقال عن الرياضات الشعبية',page:68,instructions:'اكتب عن الرياضات في السعودية وكندا وباكستان. أدرج العنوان داخل شكل ملوّن، وضع حدودًا لقائمة الرياضات، وظلّل الفقرات الثلاث. استورد صور الرياضة من جهازك، وأزل خلفية صورة وعدّل حجمها والتفافها، ثم احفظ المستند. يراجع المعلم ملاءمة الصور والمعلومات.'},
 {id:'illustrated-facts',title:'تنسيق مستند باستخدام الصور',page:66,instructions:'أنشئ مستند «هل تعلم؟» وفق مثال الكتاب. أضف عناوين وفقرات عن المسجد الحرام والمها العربي ونيوم والعنكبوت، وأدرج صورتين مناسبتين من جهازك، ثم اضبط التفاف النص والحدود والتظليل.'},
 {id:'vision-spacing',title:'تنسيق لوحة الأحرف',page:78,instructions:'حدد أحرف كل سطر في لوحة التدريب وطبّق حجم الخط وتباعد الأحرف بالنقاط كما في جدول ص78. وسّط الأسطر العشرة ثم احفظ المستند وافتح معاينة الطباعة.'},
 {id:'falcon-festival',title:'تنسيق مقال مهرجان الصقور',page:79,instructions:'نسّق النص التدريبي البديل بحسب نموذج ص79. وسّط العنوان ولوّنه بالأحمر مع حد علوي وسفلي. اضبط خط كل فقرة وحجمه وتباعد الأحرف ثم احفظ الملف.'},
 {id:'weekend-paragraphs',title:'تنسيق النص والفقرات',page:76,instructions:'اكتب ثلاث فقرات تصف عطلة نهاية الأسبوع. اضغط مفتاح الإدخال مرة عند نهاية كل فقرة واترك السطر يلتف تلقائيًا.'},
 {id:'fruit',title:'قائمة الفواكه بلغتين',page:52,instructions:'اكتب أسماء الفواكه تفاح، أناناس، موز، ثم apple وpineapple وbanana. ضع كل اسم في سطر مستقل.'},
 {id:'edit',title:'تحرير الكلمات',page:63,instructions:'استبدل «التفاح» بعبارة «المشروبات الغازية»، واستبدل «مفيد» بعبارة «غير صحي»، ثم احذف كلمة «أيضًا». راجع الناتج.'},
 {id:'headline',title:'تنسيق عنوان المقال',page:73,instructions:'حدد العنوان «التغير المناخي»، ثم طبّق عليه الغامق والمائل والتسطير. ميّزه بالأصفر واضبط حجمه على 16 نقطة. احفظ الملف باسم مناسب. هذا نص تدريبي بديل لملف الأنشطة الخارجي.'},
 {id:'months',title:'ترقيم الشهور',page:79,instructions:'اكتب أسماء اثني عشر شهرًا هجريًا أو ميلاديًا، كل شهر في فقرة منفصلة. حدد الفقرات وطبّق عليها التعداد الرقمي.'},
 {id:'city',title:'مقال عن مدينتي',page:83,instructions:'اكتب عنوانًا عن مدينتك واجعله غامقًا، ثم اكتب فقرتين عن مكانين يمكن زيارتهما. أضف إطارًا لكل فقرة وظللهما بلونين مختلفين ثم احفظ المقال. يراجع المعلم صحة المعلومات.'}
];
const paragraph=text=>({runs:[{text}]});
export function initial(task){const id=taskId(task);if(id==='review-proof-spacing')return {version:1,name:'',files:[],body:{paragraphs:[paragraph('نحفظ البيانت في الحاسوبب.')]}};if(id==='review-select-style')return {version:1,name:'',files:[],body:{paragraphs:[paragraph('زرت المكتبة مؤقتة صباحًا')]}};if(id==='ai-document-restyle')return {version:1,name:'',files:[{name:'الذكاء الاصطناعي والمجتمع · نص تدريبي',folder:'docs',body:surveyDocument().body}],body:{paragraphs:[paragraph('')]}};
 if(id==='ai-paragraph-survey')return surveyDocument();if(['nature-bullets','numbered-start','nature-outline'].includes(id)){
 const lines=id==='nature-outline'?['البيئات','الغابات','الصحارى','المياه']:['الغابات','الصحارى','البحار'];
 return {version:1,name:'',files:[],body:{paragraphs:lines.map(paragraph)}};
}if(id==='nature-contents'||id==='refresh-nature-contents'){
 const paragraphs=['الطبيعة','تتنوع البيئات الطبيعية.','الغابات','توفر الأشجار موطنًا للكائنات الحية.'].map(paragraph);
 if(id==='refresh-nature-contents'){
  paragraphs[0].heading=1;
  paragraphs[2].heading=2;
  paragraphs.unshift({type:'toc',entries:['الطبيعة','الغابات']});
 }
 return {version:1,name:'',files:[],body:{paragraphs}};
}if(id==='extend-metro'){
 const values=[['اسم الخط','محور','الطول الإجمالي (كيلومتر)'],['الأزرق','العليا – البطحاء – الحاير','38'],['الأحمر','طريق الملك عبدالله','25.3'],['البرتقالي','طريق المدينة المنورة – طريق الأمير سعد بن عبدالرحمن','40.7'],['الأصفر','طريق مطار الملك خالد الدولي','29.6'],['الأخضر','طريق الملك عبدالعزيز','12.9']];
 const rows=values.map(r=>r.map(text=>({span:1,blocks:[paragraph(text)]})));
 return {version:1,name:'',files:[],body:{paragraphs:[{type:'table',border:'outside',theme:'green',rows}]}};
}if(id==='sports-inspection')return inspectionDocument();const seeded=starter(id);if(seeded)return seeded;const lines=id==='vision-spacing'?visionLines:id==='falcon-festival'?festivalLines:id==='security-proof'?['نصائح الأمان عبر الإنترنت','المستخدمون يحمي البيانت على الحاسوبب بكلمة المرورر.']:id==='mosque-proof'?['المسجد العائم','المصلون يزور المسجدد قرب الشاطىء.']:id==='oil-print'?['النفط والغاز','تستخدم المصانع مشتقات النفط في صناعة منتجات متعددة.','يساعد الغاز على تشغيل محطات توليد الطاقة.']:id==='edit'?['التفاح لذيذ','إنه مفيد لصحتك أيضًا']:id==='headline'?['التغير المناخي','يبحث الطلاب أثر الاحتباس الحراري في مدينتهم.','يستعرض المقال طرق ترشيد الطاقة.']:[''];return {version:1,name:'',files:[],body:{paragraphs:lines.map(paragraph)}};}
export function plain(p){if(p?.type==='diagram')return p.items.join(' ');if(p?.type==='table')return p.rows.flatMap(row=>row.map(cell=>cell.blocks.map(plain).join(' '))).join(' ');return (p?.runs||[]).map(r=>typeof r?.text==='string'?r.text:'').join('');}
function normalize(t){return t.trim().replace(/[\u064b-\u065f\u0670]/g,'').replace(/[أإآ]/g,'ا').toLowerCase();}
function styled(p,prop,predicate=Boolean){const runs=p?.runs?.filter(r=>r?.text?.trim());return !!runs?.length&&runs.every(r=>predicate(r[prop]));}
export function grade(state,task){
 const ps=Array.isArray(state?.body?.paragraphs)?state.body.paragraphs:[],lines=ps.map(p=>normalize(plain(p))),text=lines.join(' '),id=taskId(task)||'fruit';
 if(id==='review-proof-spacing')return result([[/البيانات/.test(text)&&/الحاسوب(?!ب)/.test(text)&&!/البيانت|الحاسوبب/.test(text),'تصحيح الكلمتين'],[ps.some(p=>plain(p).includes('البيانات')&&Number(p.layout?.lines)===1.5),'تباعد أسطر الفقرة المصححة'],[named(state),'حفظ المستند']]);
 if(id==='review-save-bilingual')return result([[/[ء-ي]/.test(text)&&/[A-Za-z]/.test(text)&&/[0-9٠-٩]/.test(text),'فقرة تتضمن العربية والإنجليزية ورقمًا'],[state.name?.trim()==='تجربتي'&&named(state),'حفظ المستند باسم تجربتي']]);
 if(id==='review-select-style'){
  const runs=ps[0]?.runs||[],content=normalize(plain(ps[0])).replace(/\s+/g,' ');
  return result([[content==='زرت المكتبة صباحا','إزالة الكلمة المحددة وإبقاء بقية الفقرة'],[runs.filter(r=>r.bold).map(r=>r.text).join('').trim()==='المكتبة','تغميق الكلمة المطلوبة وحدها'],[ps[0]?.align==='center','توسيط الفقرة']]);
 }
 if(id==='renewable-draft')return result([
  [typeof state?.body?.energyPrompt==='string'&&state.body.energyPrompt.trim().length>=5,'كتابة التوجيه'],
  [ps.some(p=>p.imported==='energy-draft'&&plain(p).trim().length>=15),'الاحتفاظ بالمسودة المراجعة'],
  [/شمس|رياح|مياه|مائية|كهرومائية/.test(text),'ذكر مصدر للطاقة المتجددة'],
  [named(state),'تسمية المستند وحفظه']
 ]);

 const practice=practiceGrade(id,state?.body?.practice);if(practice)return practice;
 if(id==='ai-document-restyle'){
  const expected=surveyDocument().body.paragraphs.map(plain);
  const copied=expected.every((v,i)=>plain(ps[i]).trim()===v);
  const runs=ps.flatMap(p=>p.runs||[]).filter(r=>r.text?.trim());
  return result([[copied,'نص الفقرات الثلاث'],[copied&&runs.every(r=>r.font&&r.size>0),'نوع الخط وحجمه'],[runs.some(r=>r.bold||r.italic||r.underline),'تمييز النص'],
   [runs.some(r=>r.spacing>0)&&runs.some(r=>r.scale>0&&r.scale!==100),'تباعد الأحرف ومقياس العرض'],
   [copied&&ps.slice(0,3).every(p=>p.layout?.start>0&&p.layout.end>0&&(p.layout.before>0||p.layout.after>0)),'هوامش الفقرات والتباعد'],
   [copied&&ps.slice(0,3).every(p=>p.border||Object.keys(p.borderStyles||{}).length),'حدود الفقرات'],[validPageBorder(state.body.page?.border),'إطار الصفحة'],
   [named(state)&&normalize(state.name)==='الذكاء الاصطناعي','حفظ المستند المطلوب']]);
 }
 if(id==='ai-paragraph-survey')return surveyGrade(state?.body);
 if(id==='document-format-copies'){
  const content=documentText(state.body),records=state.body.formatCopies||{};
  return result([[lines.filter(Boolean).length>=2,'عنوان وفقرة'],...['html','txt'].map(format=>[content.trim()&&records[format]===content,'تصدير النص الحالي بصيغة '+format])]);
 }
 if(id==='illustrated-profile'){
  const sources=new Set(ps.flatMap(p=>(p.runs||[]).filter(r=>r.kind==='picture'&&safeSource(r.src)).map(r=>r.src)));
  const assessment=result([[/وليد/.test(text)&&/جدة/.test(text),'اسم وليد ومدينته'],[/طعم/.test(text)&&/فراول/.test(text),'الأطعمة والفاكهة المفضلة'],[sources.size>=4,'أربع صور مختلفة'],[named(state),'حفظ المستند']]);
  return {...assessment,feedback:assessment.feedback+' يراجع المعلم ملاءمة الصور والتعديلات عليها.'};
 }
 const fourth=assess(state,id);if(fourth)return fourth;
 if(id==='staff-invitation'){
  const check=result([[lines.filter(Boolean).length>=4,'فقرات مستقلة للموضوع والتحية والمتن والخاتمة'],[lines.some(line=>/موضوع/.test(line)),'سطر الموضوع'],[named(state),'تسمية ملف الرسالة']]);
  return {...check,feedback:check.feedback+' يراجع المعلم تفاصيل الدعوة وملاءمة الأسلوب للجمهور.'};
 }
 if(id==='environment-poster'){
  const written=lines.filter(Boolean);
  const assessment=result([[written.length>=3,'عنوان وفقرتان للمشكلة والحلول'],[ps.some(p=>p.runs?.some(r=>r.kind==='picture'&&safeSource(r.src))),'صورة مضمّنة في الملصق'],[named(state),'حفظ الملصق باسم']]);
  return {...assessment,feedback:assessment.feedback+' يراجع المعلم دقة المعلومات والحلول والعرض الجماعي.'};
 }
 if(id==='page-ornament')return result([[lines.some(Boolean),'وجود نص في الصفحة'],[validPageBorder(state.body.page?.border)&&state.body.page.border.pattern!=='double','إطار بنقش على مستوى الصفحة']]);
 if(id==='green-riyadh-format'){
  const paragraphs=ps.filter(p=>plain(p).trim()),[title,...body]=paragraphs;
  function rgb(color){
   const s=String(color||'');if(/^#[0-9a-f]{6}$/i.test(s))return s.slice(1).match(/../g).map(x=>parseInt(x,16));
   return /^rgb\([\d ,]+\)$/.test(s)?s.match(/\d+/g).map(Number):[];
  }
  const [r,g,b]=rgb(title?.fill),firstThree=body.slice(0,3);
  return result([[/مشروع الرياض الخضراء/.test(title?plain(title):'')&&title.align==='center','عنوان المشروع في الوسط'],[r>g&&g>b&&g>=65&&r>=180,'تظليل العنوان بالبرتقالي'],[firstThree.length===3&&firstThree.every(p=>{const [r,g,b]=rgb(p.fill);return g>r&&g>b&&r>=140&&b>=140;}),'تظليل ثلاث فقرات بالأخضر الفاتح'],[firstThree.length===3&&firstThree.every(p=>p.border),'حدود فقرات النص']]);
 }
 if(id==='colored-underline'){
  const runs=ps.flatMap(p=>p.runs||[]).filter(r=>r.text?.trim()&&r.underline&&r.underlineStyle==='double');
  const darkRed=run=>{
   const color=String(run.underlineColor||'');
   const rgb=/^#[a-f0-9]{6}$/i.test(color)?color.slice(1).match(/../g).map(x=>parseInt(x,16)):/^rgb\([\d ,]+\)$/.test(color)?color.match(/\d+/g).map(Number):[];
   return rgb.length===3&&rgb[0]>=80&&rgb[0]<=200&&rgb[1]<rgb[0]/2&&rgb[2]<rgb[0]/2;
  };
  return result([[runs.length>0,'تسطير مزدوج لنص محدد'],[runs.some(darkRed),'تسطير أحمر داكن']]);
 }
 if(id==='custom-paragraph-edges'){
  const written=ps.filter(p=>plain(p).trim()),pair=p=>p.borderStyles?.Top&&p.borderStyles?.Bottom&&!p.borderStyles.Left&&!p.borderStyles.Right;
  return result([[written.some(pair),'حدان علوي وسفلي فقط'],[written.some(p=>pair(p)&&['Top','Bottom'].every(k=>p.borderStyles[k].style==='double')),'نمط مزدوج على الحدين']]);
 }
 if(id==='hanging-paragraph')return result([[lines.some(Boolean),'فقرة تحتوي على نص'],[ps.some(p=>plain(p).trim()&&(p.layout?p.layout.special==='hanging'&&p.layout.amount>0:p.hanging)),'مسافة معلقة في فقرة مكتوبة']]);
 if(id==='makkah-magazine'){
  const checks=[[/مك[ةه]/.test(text)&&text.split(/\s+/).length>=5,'فقرة عن مكة'],[ps.some(p=>p.runs?.some(r=>r.kind==='picture'&&safeSource(r.src))),'صورة مضمّنة'],[named(state),'حفظ المقال']];
  return result(checks);
 }
 if(id==='rgb-rectangle'){const shapes=ps.filter(p=>p.type==='rectangle');return result([[shapes.length>0,'رسم المستطيل'],[shapes.some(p=>p.color?.toLowerCase()==='#ac5e2f'),'تعبئة الشكل بقيم RGB المطلوبة']]);}
 if(id==='group-survey')return result([[lines.filter(Boolean).length>=3,'عنوان وفقرات للأسئلة'],[lines.filter(l=>/[؟?]|^(هل|كيف|ما|كم)/.test(l)).length>=2,'أسئلة لجمع المعلومات'],[named(state),'حفظ الاستبانة']]);
 if(['nature-bullets','numbered-start','nature-outline'].includes(id)){
  const expected=initial(id).body.paragraphs.map(plain);
  const items=ps.filter(p=>p.list);
  const ordered=items.length===expected.length&&items.every((p,i)=>plain(p)===expected[i]);
  const kind=id==='nature-bullets'?'ul':'ol';
  const format=id==='nature-bullets'?items.every(p=>p.marker==='square'):id==='numbered-start'?items[0]?.numberValue===4&&items.slice(1).every(p=>p.numberValue==null&&p.level!==2):items.every((p,i)=>(p.level||1)===(i===1||i===2?2:1));
  return result([[ordered&&items.every(p=>p.list===kind),'عناصر القائمة بالترتيب المطلوب'],[ordered&&format,'تنسيق علامات القائمة ومستوياتها']]);
 }
 if(id==='nature-contents'||id==='refresh-nature-contents'){
  const subtitle=id==='nature-contents'?'الغابات':'الغابات المطيرة';
  const headings=ps.filter(p=>p.heading&&plain(p).trim()).map(plain);
  const tocs=ps.filter(p=>p.type==='toc');
  const current=tocs.length===1&&headings.includes(subtitle)&&JSON.stringify(tocs[0].entries)===JSON.stringify(headings);
  return result([[ps.some(p=>p.heading===1&&plain(p)==='الطبيعة'),'عنوان رئيسي للطبيعة'],[ps.some(p=>p.heading===2&&plain(p)===subtitle),'عنوان فرعي مطابق'],[current,'مطابقة جدول المحتويات لعناوين النص']]);
 }
 if(id==='sustainability'){
  const headings=ps.filter(p=>p.heading).map(plain),toc=ps.find(p=>p.type==='toc');
  return result([[[/الطاقة المتجددة/,/البيئة/,/المدن الخضراء/].every(rx=>headings.some(h=>rx.test(h))),'عناوين أقسام البحث'],[headings.length>=3&&JSON.stringify(toc?.entries)===JSON.stringify(headings),'جدول محتويات محدث'],[ps.some(p=>p.list&&p.level===2),'قائمة متعددة المستويات'],[ps.some(p=>p.imported&&plain(p).trim()),'نص مستورد'],[named(state),'مستند محفوظ']]);
 }
 if(id==='store-review')return result([[/https?:\/\/\S+|متجر\s+\S+/.test(text),'تحديد المتجر'],[/ثقة|موثوق|احتيال|تحذير/.test(text)&&/اتصال|HTTPS|تشفير/i.test(text),'مناقشة مؤشرات الثقة والاتصال'],[/دفع|الدفع/.test(text),'مناقشة خيارات الدفع'],[lines.filter(l=>l.length>15).length>=2,'تقرير ومبررات الاختيار'],[named(state),'حفظ التقرير']]);
 if(id==='networks-article'){
  return result([[lines.some(l=>/شبك|LAN|WAN/i.test(l))&&lines.filter(l=>l.length>20).length>=2,'كتابة المقال عن الشبكات في فقرات'],
   [/تواصل|اتصال|مكالم/.test(text),'ذكر أدوات التواصل'],[ps.some(p=>p.runs?.some(r=>r.kind==='picture'&&r.src?.startsWith('data:image/'))),'صورة توضيحية'],
   [lines.some(l=>/https?:\/\/[^\s]+|(?:المصدر|المؤلف|المرجع)\s*[:：]\s*\S{3}/i.test(l)),'نسبة المعلومات إلى المصدر'],[named(state),'حفظ نسخة المقال']]);
 }
 if(id==='community-research-merge'){
  const body=state.body||{},list=body.mailings||{},fields=list.fields||[],rows=list.rows||[];
  const required=['الاسم الأول','الصف','البريد الإلكتروني'];
  const indices=required.map(f=>fields.findIndex(v=>normalize(v)===normalize(f)));
  const addressed=indices.every(i=>i>=0)&&rows.length>=2&&rows.every(row=>indices.every(i=>row[i]?.trim()));
  const placeholders=indices.every(i=>i>=0&&text.includes(normalize('«'+fields[i]+'»')));
  const pages=addressed&&placeholders?mergedPages(ps,list):[];
  const output=pages.flatMap((page,i)=>page.map((p,j)=>i&&j===0?{...p,newPage:true}:p));
  return result([[/تسول/.test(text)&&/اثر|اثار|تاثير/.test(text)&&/عقوب|عقاب/.test(text),'موضوع البحث وآثاره وعقوباته'],[ps.some(p=>p.runs?.some(r=>r.kind==='picture'&&safeSource(r.src))),'صورة في المستند'],[/https?:\/\/\S+/.test(text),'رابط مصدر للمراجعة'],[addressed&&placeholders,'بيانات المستلمين وحقول الدمج الثلاثة'],[output.length>0&&state.files?.some(f=>JSON.stringify(f.body?.paragraphs)===JSON.stringify(output)),'ملف مدمج يطابق بيانات المستلمين']]);
 }
 if(id==='group-envelopes'){
  const body=state.body||{},list=body.mailings||{},fields=list.fields||[],rows=list.rows||[],size=envelopeSize(body.page);
  const names=['الاسم الأول','اسم العائلة'];
  const recipients=fields.length===2&&names.every(f=>fields.includes(f))&&rows.length>=2&&rows.every(r=>r.length===2&&r.every(v=>v.trim()));
  const centered=ps.some(p=>p.align==='center'&&names.every(f=>plain(p).includes('«'+f+'»')));
  const output=recipients?mergedPages(ps,list).flatMap((page,i)=>page.map((p,j)=>i&&j===0?{...p,newPage:true}:p)):[];
  const saved=size&&recipients&&centered&&state.files?.some(f=>f.body?.page?.envelope===body.page.envelope&&JSON.stringify(f.body.paragraphs)===JSON.stringify(output));
  return result([[size,'اختيار حجم للمغلف'],[recipients,'قائمة مستلمين بحقلَي الاسم'],[centered,'حقلا الاسم في وسط الفقرة'],[saved,'إنشاء مغلفات المجموعة بعد الدمج']]);
 }
 if(id==='party-list'||id==='merged-invitations'){
  const body=state?.body||{},list=body.mailings,rows=list?.rows||[],fields=list?.fields||[];
  if(id==='party-list')return result([[lines.some(v=>v.includes('عزيزي')),'تحية الدعوة'],[text.replace('عزيزي','').trim().length>5,'نص الدعوة'],[fields.length>0&&rows.length>=2&&rows.every(r=>r.some(v=>v.trim())),'قائمة المستلمين'],[named(state),'حفظ المستند']]);
  const merged=rows.length?mergedPages(ps,list):[],out=merged.flatMap((p,i)=>p.map((v,j)=>i&&j===0?{...v,newPage:true}:v));
  return result([[rows.length>=2,'مستلمان على الأقل'],[fields.some(f=>text.includes(normalize('«'+f+'»'))),'حقل دمج في المستند'],[merged.length>=2&&new Set(merged.map(p=>p.map(plain).join(' '))).size>=2,'دعوات مخصصة'],[out.length>0&&state.files?.some(f=>JSON.stringify(f?.body?.paragraphs)===JSON.stringify(out)),'حفظ ناتج الدمج']]);
 }
 if(id==='illustrated-report'){
  const page=state?.body?.page||{},table=ps.find(p=>p.type==='table');
  return result([[ps.some(p=>p.runs?.some(r=>r.text?.trim())),'كتابة محتوى البحث'],[ps.some(p=>p.runs?.some(r=>r.kind==='picture'&&r.src?.startsWith('data:image/'))),'إدراج صورة'],
   [table?.rows?.length>=2&&table.rows.every(r=>r.length>=2&&r.every(c=>c.blocks.map(plain).join('').trim())),'جدول ببيانات وعناوين'],[page.columns==='2','تقسيم النص إلى أعمدة'],
   [page.header?.trim()&&page.footer?.trim(),'الرأس والتذييل'],[page.cover?.trim(),'عنوان الغلاف'],[named(state),'حفظ البحث']]);
 }
 if(id==='diriyah-design'){
  const page=state.body?.page??{},museums=ps.filter(p=>plain(p).includes('متحف')&&p.heading);
  const paragraphs=ps.filter(p=>p.runs?.some(r=>r.text?.trim())&&!p.heading);
  return result([[page.columns==='2','عمودان'],[paragraphs.length>=2&&paragraphs.every(p=>p.indent||p.hanging),'مسافات الفقرات البادئة'],
   [normalize(page.header??'')===normalize('برنامج تطوير الدرعية التاريخية'),'عنوان الرأس'],[page.numbered,'تذييل مرقّم'],
   [museums.length>=2&&museums.every(p=>/[★✓©♥←•]|\p{Extended_Pictographic}/u.test(plain(p))),'عنوان ورمز لكل متحف'],
   [ps.some(p=>p.newPage&&plain(p).includes('التجارة')&&plain(p).includes('بيت المال')),'فاصل صفحة قبل متحف التجارة وبيت المال'],
   [page.cover?.trim(),'صفحة غلاف'],[named(state),'حفظ المستند']]);
 }
 if(id==='belonging-table'){
  const rows=ps.find(p=>p.type==='table')?.rows??[];
  const values=rows.map(row=>row.map(cell=>normalize(cell.blocks.map(plain).join(' '))));
  const checks=['اسري','مدرسي','وطني'].map((kind,index)=>[
   values.slice(1).some(([label,description])=>label?.includes(kind)&&description?.trim().split(/\s+/).length>=2),
   ['وصف الانتماء الأسري','وصف الانتماء المدرسي','وصف الانتماء الوطني'][index]
  ]);
  return result([[rows.length===4&&rows.every(row=>row.length===2),'إنشاء أربعة صفوف وعمودين'],
   [values[0]?.[0]?.includes('انتماء')&&values[0]?.[1]?.includes('وصف'),'عنونة العمودين'],...checks]);
 }
 if(id==='extend-metro'){
  const table=ps.find(p=>p.type==='table'),rows=table?.rows??[],last=rows.at(-1)??[];
  const value=c=>normalize((c?.blocks??[]).map(plain).join(' ')).replace(/\s+/g,'');
  const route=value(last[1]),length=value(last[2]).replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-1632));
  const populated=rows.length===7&&rows.every(r=>r.length===3&&r.every(c=>value(c)));
  const aligned=(r,v)=>r?.length===3&&r.every(c=>c.vertical===v&&c.blocks.every(p=>p.align==='center'));
  return result([[populated&&value(last[0]).includes('بنفسجي')&&route.includes('عبدالرحمنبنعوف')&&route.includes('حسنبنحسينبنعلي')&&/^30(?:كم)?$/.test(length),'إضافة بيانات الخط السادس'],[table?.fit==='contents','احتواء تلقائي للمحتويات'],[aligned(rows[0],'top'),'توسيط الصف الأول أعلى الخلايا'],[aligned(rows[1],'middle'),'توسيط الصف الثاني'],[populated&&rows.slice(2).every(r=>aligned(r,'bottom')),'توسيط بقية الصفوف أسفل الخلايا'],[populated&&rows.every(r=>r[2].rotate),'تغيير اتجاه نص عمود الطول'],[value(rows[0]?.[2]).includes('كم')&&!text.includes('كيلومتر'),'استبدال وحدة الطول'],[named(state),'حفظ المستند']]);
 }
 if(id==='riyadh-metro'){
  const t=ps.filter(p=>p.type==='table').sort((a,b)=>b.rows.length-a.rows.length)[0],rows=t?.rows||[];
  const norm=v=>String(v).replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-1632)).replace('٫','.').replace(/[إأآ]/g,'ا').replace(/\s+/g,'');
  const data=rows.map(r=>r.map(c=>norm(c.blocks.map(plain).join(' '))));
  const checks=[[rows.length===6&&rows.every(r=>r.length===3&&r.every(c=>(c.span||1)===1)),'ستة صفوف وثلاثة أعمدة'],[data[0]?.length===3&&['الخط','محور','الطول'].every((v,i)=>data[0][i].includes(v)),'عناوين الأعمدة']];
  for(const [line,axis,km] of [['الازرق',['العليا','البطحاء','الحاير'],38],['الاحمر',['الملكعبدالله'],25.3],['البرتقالي',['المدينةالمنورة','سعدبنعبدالرحمن'],40.7],['الاصفر',['مطارالملكخالد'],29.6],['الاخضر',['الملكعبدالعزيز'],12.9]]){
   checks.push([data.slice(1).some(r=>r[0]?.includes(line)&&axis.every(k=>r[1]?.includes(k))&&Number(r[2]?.match(/[0-9]+(?:\.[0-9]+)?/)?.[0])===km),'بيانات الخط '+line]);
  }
  return result([...checks,[['blue','green'].includes(t?.theme),'نمط الجدول'],[rows[0]?.length===3&&rows[0].every(c=>c.fill),'تظليل صف العناوين'],[t?.border==='outside','الحدود الخارجية'],[named(state),'حفظ المستند']]);
 }

 if(id==='traditional-food'){
  const captions=[];
  for(const [index,paragraph] of ps.entries()){
   const runs=paragraph.runs??[];
   for(const [position,run] of runs.entries()){
    if(run.kind!=='picture'||!safeSource(run.src))continue;
    const following=runs.slice(position+1).map(part=>part.text??'').join('').trim()||plain(ps[index+1]).trim();
    captions.push(following.length>=3&&!following.includes('://'));
   }
  }
  const last=lines.filter(line=>line.trim()).slice(-2).join(' ');
  return result([[captions.length>=2,'إدراج صور الوجبات'],[captions.length>=2&&captions.every(Boolean),'كتابة وصف بعد كل صورة'],[/https?:\/\/[^\s]+/.test(last),'ذكر رابط المصدر في نهاية المستند'],[named(state)&&normalize(state.name).includes('وجبات الطعام التقليدية'),'حفظ أحدث نسخة باسم النشاط']]);
 }
 if(id==='research-project'){
  const body=ps.filter(p=>!p.type&&plain(p).trim().length>=18);
  const drawings=ps.filter(p=>p.type==='diagram');
  return result([[body.length>=2,'معلومات البحث في فقرتين'],[body.some(p=>p.align||p.border||p.fill||p.runs?.some(r=>r.bold||r.color)),'تنسيق النص'],[ps.some(p=>p.runs?.some(r=>r.kind==='picture'&&safeSource(r.src))),'إدراج صورة'],[drawings.some(d=>d.items?.filter(t=>t.trim()).length>=2),'رسم توضيحي بعناصر معنونة'],[named(state),'حفظ أحدث نسخة']]);
 }
 if(id==='coastal-vocabulary')return result(Object.entries(vocabulary).map(([key,values])=>[values.includes(state?.body?.vocabulary?.[key]),'مرادف '+key]));
 if(['security-proof','mosque-proof'].includes(id)){
  const initialText=initial(id).body.paragraphs.map(plain),issues=spellingIssues(initialText);
  return result(issues.map(([wrong,right])=>[text.includes(normalize(right))&&!spellingIssues(ps.map(plain)).some(([error])=>error===wrong),right]));
 }
 if(id==='oil-print')return result([[state?.body?.page?.orientation==='portrait','اتجاه عمودي'],[Number.isInteger(state?.body?.print?.copies)&&state.body.print.copies>0,'تعيين عدد النسخ'],[lines.some(l=>l.includes('النفط')),'الإبقاء على محتوى المستند']]);
 const diagramTasks={'design-process':'process','family-hierarchy':'hierarchy','nutrition-pyramid':'pyramid'};
 if(Object.hasOwn(diagramTasks,id)){
  const diagram=ps.find(p=>p.type==='diagram'&&p.layout===diagramTasks[id]);
  const checks=[[!!diagram,'التخطيط المناسب'],[new Set(diagram?.items?.map(normalize).filter(Boolean)).size>=3,'تسمية ثلاثة عناصر مختلفة']];
  if(id==='nutrition-pyramid')checks.push([ps.some(p=>p.type==='rectangle'&&normalize(p.title||'').includes('الهرم الغذائي')),'عنوان الهرم الغذائي داخل شكل'],[diagram?.color&&diagram.color!=='#bee6db','تغيير لون الهرم'],[named(state),'حفظ المستند']);
  return result(checks);
 }
 if(id==='vision-spacing'){
  const checks=visionLines.map((line,i)=>[ps[i]&&plain(ps[i]).trim()===line&&styled(ps[i],'size',v=>v===visionSizes[i])&&styled(ps[i],'spacing',v=>v===visionSpacing[i]),'حجم وتباعد السطر '+(i+1)]);
  return result([...checks,[ps.length>=10&&ps.slice(0,10).every(p=>p.align==='center'),'توسيط الأسطر العشرة'],[named(state),'حفظ الملف']]);
 }
 if(id==='falcon-festival'){
  const font=(p,name)=>styled(p,'font',v=>String(v??'').replace(/["']/g,'')===name);
  const title=ps[0],body=ps[1],third=ps[2],last=ps.at(-1);
  return result([[plain(title).includes('الصقور')&&title?.align==='center','عنوان المهرجان في الوسط'],[font(title,'Times New Roman')&&styled(title,'size',v=>v===20),'خط العنوان وحجمه'],[styled(title,'color',v=>['#ff0000','rgb(255,0,0)','red'].includes(String(v).replaceAll(' ',''))),'لون العنوان الأحمر'],[title?.edges?.includes('Top')&&title?.edges?.includes('Bottom'),'حدا العنوان'],[font(body,'Simplified Arabic')&&styled(body,'size',v=>v===14)&&body?.align==='justify','خط الفقرة الأولى وضبطها'],[font(third,'Arial')&&styled(third,'size',v=>v===14)&&styled(third,'italic')&&third?.indent,'الفقرة المائلة والمسافة البادئة'],[font(last,'Calibri')&&styled(last,'size',v=>v===12),'تنسيق الفقرة الأخيرة'],[named(state),'حفظ المقال']]);
 }
 if(id==='sports-inspection'){
  return result(inspectionKeys.flatMap(key=>['height','style','wrap','color'].map(property=>{
   const row=state?.body?.inspections?.[key],value=row?.values?.[property],expected=row?.facts?.[property];
   const correct=typeof expected==='string'&&typeof value==='string'&&!!value.trim()&&(property==='height'?Math.abs(Number(value)-Number(expected))<0.011:value===expected);
   return [correct,key+' · '+({height:'الارتفاع',style:'النمط',wrap:'الالتفاف',color:'اللون'})[property]];
  })));
 }
 if(id==='popular-sports'){
  const pics=ps.flatMap(p=>p.runs||[]).filter(r=>r.kind==='picture'&&safeSource(r.src));
  return result([[ps.some(p=>p.type==='rectangle'&&p.title?.trim()&&p.color),'عنوان داخل شكل ملوّن'],[['السعود','كندا','باكستان'].every(name=>text.includes(name)),'محتوى عن البلدان الثلاثة'],[ps.filter(p=>p.fill&&plain(p).trim()).length>=3,'تظليل ثلاث فقرات'],[ps.some(p=>p.border&&p.list),'حدود لقائمة الرياضات'],[pics.length>=2,'صورتان مضمّنتان'],[pics.some(r=>r.src.startsWith('data:image/png;')),'تعديل خلفية صورة'],[pics.some(r=>['left','right'].includes(r.wrap)),'التفاف الصورة'],[named(state),'حفظ المقال']]);
 }
 if(id==='illustrated-facts'){
  const images=ps.flatMap(p=>p.runs??[]).filter(r=>r.kind==='picture'&&safeSource(r.src));
  return result([[text.includes('هل تعلم'),'عنوان المستند'],[lines.filter(l=>l.length>16).length>=4,'أربع فقرات معلومات'],[images.length>=2,'إدراج صورتين'],[images.some(r=>['left','right'].includes(r.wrap)),'التفاف النص حول صورة'],[ps.some(p=>p.border),'حدود الفقرة'],[ps.some(p=>p.fill),'تظليل الفقرة']]);
 }
 if(id==='weekend-paragraphs')return result([[lines.filter(Boolean).length===3,'ثلاث فقرات مستقلة'],...Array.from({length:3},(_,i)=>[(lines.filter(Boolean)[i]||'').split(/\s+/).length>=3,'كتابة محتوى الفقرة '+(i+1)])]);
 if(id==='fruit'){return result(['تفاح','اناناس','موز','apple','pineapple','banana'].map((v,i)=>[lines[i]===v,'السطر '+(i+1)+' '+v]));}
 if(id==='edit')return result([[text.includes('المشروبات الغازية')&&!text.includes('التفاح'),'استبدال التفاح'],[text.includes('غير صحي')&&!text.includes('مفيد'),'تعديل الوصف'],[text.length>15&&!text.includes('ايضا'),'حذف الكلمة الأخيرة'],[text.includes('لذيذ')&&text.includes('لصحتك'),'الإبقاء على بقية النص']]);
 if(id==='headline'){const title=ps[0];return result([[lines[0]==='التغير المناخي','الإبقاء على العنوان'],[styled(title,'bold'),'خط غامق'],[styled(title,'italic'),'خط مائل'],[styled(title,'underline'),'تسطير'],[styled(title,'highlight',v=>['yellow','#ffff00','rgb(255, 255, 0)'].includes(v)),'تمييز أصفر'],[styled(title,'size',v=>Number(v)===16),'حجم 16 نقطة'],[named(state),'حفظ أحدث نسخة']]);}
 if(id==='months'){
  const sets=[['محرم','صفر','ربيع الاول','ربيع الاخر','جمادى الاولى','جمادى الاخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'],['يناير','فبراير','مارس','ابريل','مايو','يونيو','يوليو','اغسطس','سبتمبر','اكتوبر','نوفمبر','ديسمبر']];
  const canon=t=>t.replace('الثاني','الاخر').replace('الثانية','الاخرة').replace(/^ذي /,'ذو ').replace(/^ذو القعده$/,'ذو القعدة');
  const which=sets.map(s=>s.filter(v=>lines.map(canon).includes(v)).length);const months=sets[which[1]>which[0]?1:0];return result(months.map(v=>[ps.some((p,i)=>canon(lines[i])===v&&p.list==='ol'),'ترقيم '+v]));
 }
 if(id==='city'){const body=ps.slice(1).filter(p=>plain(p).trim().length>=12);return result([[lines[0]?.length>=3&&styled(ps[0],'bold'),'عنوان مميز'],[body.length>=2,'فقرتان تصفان المكانين'],[body.length>=2&&body.every(p=>p.border),'إطار كل فقرة'],[new Set(body.map(p=>p.fill).filter(Boolean)).size>=2,'تظليل مختلف'],[named(state),'حفظ المقال']]);}
 return {score:0,feedback:'تدريب غير معروف'};
}
