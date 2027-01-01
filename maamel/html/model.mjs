import {resolveFile} from '../studio/project-path.mjs';
import {pageScript} from '../studio/page-script.mjs';
import {result} from '../office-common/model.mjs';
export const tasks=[
 {id:'review-device-rules',page:328,title:'معاينة الصفحة عند عرضين مختلفين',instructions:'أضف viewport لعرض الجهاز مع initial-scale=1، وصورة من ملفات المشروع. اجعل عرض الصورة نصف الصفحة وارتفاعها تلقائيًا عند 700px أو أقل، وخلفية الصفحة زرقاء فاتحة عند 600px أو أقل. اكتب القاعدتين داخل style.'},
 {id:'review-text-effects',page:326,title:'مقارنة خمسة وسوم نصية',instructions:'اكتب خمس عينات نصية في المحرر. استخدم b للتغليظ وu للتسطير وdel للشطب وmark للتمييز وfont لتلوين النص بالأزرق. عاين الفروق.'},
 {id:'review-internal-style',page:327,title:'تنسيق عنوان وفقرتين بنمط داخلي',instructions:'أنشئ عنوان h1 وفقرتين. اكتب داخل style قاعدة تجعل جميع الفقرات خضراء ومسطرة، وأخرى تجعل العنوان أزرق بخط Tahoma.'},
 {id:'review-script-outputs',page:328,title:'الكتابة في الصفحة وتغيير النص وعرض التنبيه',instructions:'أنشئ فقرة بمعرف greeting_id ونصها مرحبا. استخدم JavaScript لتكتب مرحبا في الصفحة باستخدام document.write، وتغيّر نص الفقرة إلى انتبه!، وتعرض الرسالة نفسها في مربع تنبيه.'},
 {id:'review-sports-schedule',page:329,title:'جدول بث القناة الرياضية',instructions:'اضبط viewport لعرض الجهاز. أنشئ جدولًا يربط كل فترة برياضتها: التنس 13:00–15:00، كرة القدم 15:00–17:00، السباحة 17:00–19:00، والكرة الطائرة 19:00–23:00. اجعل لكل فترة صفًا بخليتين.'},
 {id:'review-image-breakpoint',page:330,title:'مضاعفة أبعاد الصورة عند 500 بكسل',instructions:'أرفق صورة باسم picture.jpg. عدّل صفحة الهوايات بنمط داخلي ليصبح عرض الصورة 300px وارتفاعها 200px عند عرض 500px أو أقل. احتفظ بالأبعاد 150×100 في العرض الأكبر. عاين عند 500 و501 بكسل.'},
 {id:'review-link-list',page:209,title:'قائمة وروابط وتعليق في الشيفرة',instructions:'أنشئ قائمة مرقمة من عنصرين. اربط أحد العنصرين بقسم له معرّف في الصفحة نفسها، وأضف تعليق HTML يوضح وظيفة القائمة.'},
 {id:'review-link-targets',page:211,title:'تعيين وجهة فتح الرابط',instructions:'اربط أربعة نصوص بالصفحة المحلية lesson.html المرفقة. سمّ الروابط «تبويب جديد» و«التبويب الحالي» و«الإطار الأب» و«أعلى إطار»، واضبط target في كل رابط ليناسب اسمه.'},
 {id:'review-page-elements',page:210,title:'بناء عناصر صفحة الرياض',instructions:'اكتب رابطًا نصيًا لصفحة وزارة التعليم https://www.moe.gov.sa/ar. أضف صورة من ملفات مشروعك مع وصف بديل، واكتب فقرة تتضمن فاصل سطر، ثم أدرج Riyadh في قائمة غير مرتبة.'},
 {id:'review-form-controls',page:212,title:'إنشاء نموذج التعليقات',instructions:'أنشئ نموذجًا محليًا وجهته comments.php. أضف حقولًا للاسم والبريد وكلمة المرور بالمسميات Name وemail وPassword، وخياري راديو في مجموعة واحدة بقيمتين مختلفتين وزر إرسال بقيمة «إرسال». عاين النموذج ببيانات تدريبية.'},
 {id:'font-markup',page:207,title:'تجربة خط النص والكتابة فوق السطر وتحته',instructions:'اكتب x مع أس 2 بوسم sup، ثم x مع مؤشر 3 بوسم sub. نسّق عبارة من اختيارك بوسم font مستخدمًا Tahoma ولونًا أزرق. عاين النتيجة.'},
 {id:'marked-edits',page:208,title:'إظهار تعديلات النص وحجمه',instructions:'اكتب موعدًا قديمًا داخل del وموعدًا مختلفًا داخل mark، ثم أضف ملاحظة بوسم small وعنوانًا قصيرًا بوسم big. افتح المعاينة لمقارنة التنسيقات.'},
 {id:'image-alt-border',page:210,title:'صورة المعرض وحدودها والنص البديل',instructions:'أضف صورة من جهازك إلى ملفات المشروع، واربطها بوسم img. اضبط العرض إلى 600 والارتفاع إلى 400 والحد إلى 6. اكتب وصفًا بديلًا يوضح ما تعرضه الصورة.'},
 {"id": "repair-list", "page": 186, "title": "تصحيح قائمة المواد", "instructions": "صحّح تعريف نوع المستند وأزواج الوسوم في المحرر. حافظ على اللغة العربية واتجاه الصفحة والعنوان ومحتوى التدريب. عاين الصفحة بعد الإصلاح."},
 {"id": "repair-document", "page": 171, "title": "تصحيح بنية المستند", "instructions": "صحّح تعريف نوع المستند وأزواج الوسوم في المحرر. حافظ على اللغة العربية واتجاه الصفحة والعنوان ومحتوى التدريب. عاين الصفحة بعد الإصلاح."},
 {"id": "weekly-meal-table", "page": 312, "title": "جدول الوجبات الأسبوعي", "instructions": "أنشئ جدولًا بالعربية. اجعل عموده الأول لليوم ثم خمسة أعمدة للإفطار والوجبة الخفيفة والغداء والوجبة الخفيفة المسائية والعشاء. أدخل سبعة أيام ووجباتها بحسب خطتك الدراسية. يراجع المعلم محتوى الخطة."},
 {"id": "table-style-rows", "page": 312, "title": "جدول بخمسة تنسيقات", "instructions": "أنشئ جدولًا من خمسة صفوف وفي كل صف خلية نصية. استخدم الخاصية style في وسم الجدول لضبط عرضه على 100% وحدوده وحشو 25px. نسّق خلايا الصفوف على الترتيب بخلفية ملوّنة، ومحاذاة وسط، ومحاذاة يسار، وخط 25px، وخط غامق."},
 {"id": "robot-team-notice", "page": 293, "title": "تنبيه البطولة ومواعيد فريق الروبوت", "instructions": "اكتب صفحة عن بطولة الروبوت. اعرض عند فتحها تنبيهًا عن البطولة في نوفمبر. اربط زر التفاصيل بدالة تعرض موعد تدريب الفريق يومي الاثنين والأربعاء الساعة 14:00."},
 {"id": "civic-external-style", "page": 251, "title": "تصميم معرض الذوق العام وتذييله", "instructions": "افتح صفحة الذوق العام في محرر المعمل وأضف قسمًا للصور وتذييلًا. استخدم فئتي gallery وfooter على القسمين. اربط ملف CSS محليًا واضبط فيه خلفية كل قسم وحواشيه الداخلية ثم عاين الصفحة."},
 {id:'navigation-hover',page:245,title:'تنسيق شريط التصفح وتفاعل الروابط',instructions:'نسّق عناصر القائمة .menu li في سطر واحد باستخدام inline-block. استخدم inline-block لروابطها .menu li a بعرض 150px وحواف 4px بلا خط سفلي. استخدم :hover لتغيير خلفيتها إلى #d6d599 وجرّب تمرير المؤشر في المعاينة.'},
 {id:'heading-fonts',page:226,title:'خصائص خط العناوين',instructions:'في قواعد CSS اجعل h1 بخط Tahoma مائل وحجم 50px. اجعل h2 بخط Arial غامق وحجم 120%. عاين الفرق بين الحجم الثابت والنسبي.'},
 {id:'three-text-lines',page:228,title:'زخرفة نصوص الصفحة',instructions:'اكتب داخل style قاعدة لكل عنصر. ضع خطًا تحت العنوان الأول وفوق العنوان الثاني، واشطب نص الفقرة بخط أفقي. عاين الصفحة.'},
 {id:'six-list-colors',page:229,title:'ستة ألوان بقواعد CSS داخلية',instructions:'أضف معرّفًا مختلفًا لكل عنصر في القائمة. اكتب في style قاعدة لكل معرّف تحدد لون النص بخانة سداسية من 3 أو 6 أرقام. اختر ستة ألوان مختلفة وعاين النتيجة.'},
 {id:'subject-list-format',page:211,title:'تنسيق عناصر قائمة المواد',instructions:'افتح القائمة في محرر HTML. ضع اسم الرياضيات داخل وسم التغميق، واللغة العربية داخل وسم الإمالة، والتاريخ داخل وسم التسطير. اعرض النتيجة ثم احفظ.'},
 {id:'greeting-button',page:279,title:'تغيير التحية من زر',instructions:'ضع فقرة بمعرّف p_id ونص أولي، ثم أنشئ زرًا يستدعي دالة تغيّر نص الفقرة إلى «صباح الخير».'},
 {id:'time-greeting',page:282,title:'تحية تتغير بحسب الساعة',instructions:'اربط ملف JavaScript خارجيًا. اقرأ الساعة من Date واعرض تحية مختلفة للصباح وبعد الظهر والمساء في عنصر بمعرّف greeting.'},
 {id:'menu-breakpoint',page:288,title:'اختبار القائمة عند حد 700 بكسل',instructions:'ضع رابطين على الأقل داخل menu وزرًا بالفئة icon. افحص ظهور الروابط عند 701 بكسل، ثم عند 700 بكسل قبل فتح القائمة وبعد فتحها بإضافة الفئة responsive.'},
 {id:'toggle-nav',page:285,title:'فتح قائمة التنقل وإغلاقها',instructions:'أنشئ قائمة بمعرّف menu وزرًا لتبديل فئة responsive. أضف تنسيقًا لهذه الفئة يغيّر عرض القائمة، ثم جرّب الضغط مرتين.'},
 {id:'verify-school-news',page:315,title:'اختبار صور النشرة المدرسية على الهاتف',instructions:'افتح الصفحة الرئيسية للنشرة وفيها صورة من مجلد images. قِس الصور في معاينتين بعرضين مختلفين للهاتف وتحقق من أن الصور تبقى داخل الصفحة، ثم دوّن النتيجة.'},
 {id:'newsletter-devices',page:314,title:'مقارنة صور النشرة على هاتفين',instructions:'ضع في نشرتك صورة ترويسة وصورة تتغير مع حجم الخلية. اختر عرضين مختلفين للهاتف وقِس الصور بعد كل معاينة، ثم اكتب ما لاحظته عن الفرق.'},
 {id:'newsletter-type',page:314,title:'فئات تنسيق العناوين والنصوص',instructions:'عرّف أربع فئات في ملف CSS خارجي. طبّق فئتين على عنوانين وفئتين أخريين على فقرتين؛ نوّع خصائص الخط بين النمطين في كل زوج.'},
 {id:'contact-fieldset',page:195,title:'تجميع حقول نموذج التواصل',instructions:'أنشئ مجموعة حقول بعنوان اتصل بنا تشمل الاسم واسم العائلة والبريد والرسالة. سمّ الحقول وأضف زر إرسال ثم جرّب النموذج ببيانات تدريبية.'},
 {id:'newsletter-header',page:305,title:'ترويسة رسالة المشجعين',instructions:'أنشئ جدول الرسالة الإخبارية وضع شعارًا من ملفات المشروع في خلية، ثم أضف صفّ عنوان وصفّ نص تعريفي. اربط ملف تنسيق خارجيًا.'},
 {id:'newsletter-photo',page:313,title:'صورة بين النص وتذييل الرسالة',instructions:'ضع فقرتين مختلفتين في جدول النشرة قبل صف الصورة، واختر صورة محلية بعرض 100% من خليتها، ثم أضف تذييلًا يحوي رابطًا.'},
 {id:'student-marks-table',page:303,title:'جدول درجات الطلاب',instructions:'أنشئ جدول HTML من ثلاثة أعمدة للاسم ودرجتي الرياضيات والتاريخ، مع صف عناوين وثلاثة صفوف بيانات. طبّق حدودًا على الخلايا.'},
 {id:'football-menu',page:175,title:'قائمة صفحة مشجعي كرة القدم',instructions:'أنشئ قائمة غير مرتبة لعناصر التنقل الخمسة: الصفحة الرئيسة، التاريخ، المعرض، نبذة، واتصل بنا.'},
 {id:'football-anchors',page:180,title:'التنقل بين أقسام صفحة المشجعين',instructions:'اربط عناصر القائمة بأقسام الصفحة ذات المعرّفات top وhistory وgallery وabout. اضغط الروابط في المعاينة لتجربة الانتقال.'},
 {id:'football-contact-link',page:181,title:'ربط صفحة التواصل',instructions:'أنشئ ملف contact-form.html وضع فيه عنوان التواصل. أضف في قائمة الصفحة الرئيسة رابط اتصل بنا لفتح الملف في تبويب جديد وجرّبه.'},
 {id:'football-resources',page:182,title:'روابط معلومات كرة القدم',instructions:'أدرج في قائمة معلومات مفيدة رابط بريد إلكتروني تدريبي ورابطين لموقعي FIFA وUEFA يفتحان في تبويب جديد.'},
 {id:'school-newsletter',page:315,title:'النشرة المدرسية الأسبوعية',instructions:'سمّ المشروع myProject ونظّم محتواه في Articles وimages. أنشئ الصفحة الرئيسة للخبر واربطها بمقال وصورة محليين. نسّق النشرة وجرّب التخطيط في عرض الهاتف.'},
 {id:'recipe',page:250,title:'صفحة وصفة الشطيرة الصحية',instructions:'صمّم صفحة للوصفة بعنوان ومكونات في قائمة غير مرتبة بلا نقاط، وتعليمات تحت عنوان Instructions مائل، وأدرج صورة الطعام. ميّز المكونات بالألوان وفق فئاتها.'},
 {id:'old-info-alert',page:298,title:'تنبيه زائر الصفحة',instructions:'برمج تنبيهًا يظهر عند فتح الصفحة برسالة انتبه! معلومات الصفحة قديمة.'},
 {id:'page-date',page:299,title:'عرض التاريخ والوقت',instructions:'أضف JavaScript يعرض التاريخ والوقت الحاليين عند فتح الصفحة.'},
 {id:'button-date',page:300,title:'عرض الوقت عند الضغط',instructions:'أنشئ زرًا يحدّث التاريخ والوقت في صفحة الويب عند الضغط عليه.'},
 {id:'civic-page',page:212,title:'آداب الذوق العام',instructions:'أنشئ عنوان آداب الذوق العام وفقرة منسّقة تصف السلوكيات، ثم أضف صورة مناسبة بحد ظاهر.'},
 {id:'internal-css',page:230,title:'تنسيق الفقرات بصفحة أنماط داخلية',instructions:'طبّق قاعدة داخل عنصر style تجعل لون جميع الفقرات أحمر، ثم عاين النتيجة.'},
 {id:'external-css',page:231,title:'ورقة الأنماط الخارجية',instructions:'اربط الصفحة بملف mystyle.css في المشروع، وطبّق اللون الأزرق على عناصر الفئة colortext.'},
 {id:'narrow-background',page:271,title:'تغيير خلفية الصفحة على الهاتف',instructions:'أنشئ صفحة عربية فيها عنوان وفقرة وخلفية رمادية. استخدم استعلام وسائط لتغيير لون خلفية body عند عرض 600 بكسل فأقل. جرّب عرض الهاتف والحاسوب.'},
 {id:'responsive-section',page:272,title:'تنسيق قسم الفقرات على الهاتف',instructions:'نسّق القسم paragraph_2 بهامش 20px ونص أخضر وحد أسود متصل بعرض 3px. غيّر خلفية القسم باستعلام وسائط للشاشات الصغيرة عند 600px وعاين الفرق.'},
 {id:'responsive-thumbnail',page:273,title:'أبعاد الصورة وزواياها على الهاتف',instructions:'أضف صورة إلى المشروع. اجعل أبعادها 150×100 بكسل ونصف قطر زواياها 5px، ثم غيّر حجمها باستعلام وسائط عند 500px. جرّب عرض الهاتف والحاسوب.'},
 {id:'pink-breakpoint',page:274,title:'خلفية وردية عند 600 بكسل',instructions:'استخدم وسم viewport وأنماطًا داخلية. اجعل خلفية الصفحة رمادية فاتحة، ثم غيّرها إلى وردي فاتح عند عرض 600 بكسل فأقل.'},
 {id:'responsive-image',page:269,title:'صورة تتكيّف مع عرض الجهاز',instructions:'أضف وسم viewport واستعلام وسائط للشاشات بعرض 500 بكسل فأقل. اضبط عرض الصورة على 60% وارتفاعها تلقائيًا، وقارن المعاينة عند 375 و768 بكسل.'},
 {id:'tourism-project-start',page:172,title:'إنشاء مشروع الدليل السياحي',instructions:'سمّ مجلد المشروع Adventure_website. أنشئ مجلدين باسم pages وimages. احفظ في جذر المشروع صفحة HTML لها عنوان للتبويب وعنوان ظاهر وفقرتان عن وجهتك ومعالمها وفعالياتها.'},
 {id:'tourism-media',page:187,title:'دليل السفر المصوّر',instructions:'افتح مشروعك السياحي. اربط عناصر قائمة التنقل الأربعة بأقسام الصفحة، وأدرج صورًا وفيديو من ملفات المشروع وقائمة روابط مفيدة في الأسفل.'},
 {id:'tourism-contact',page:198,title:'صفحة اتصل بنا',instructions:'أضف إلى موقع السفر صفحة نموذج بالاسم والبريد والموضوع والرسالة وزر إرسال. اربطها من شريط تنقل الصفحة الرئيسية ثم احفظ الصفحتين.'},
 {id:'profile-site',page:199,title:'موقع شخصية مؤثرة',instructions:'أنشئ صفحة تعرض صفات الشخصية وأعمالها وصورها. أضف قائمة تنقل تقود إلى صفحة نموذج الاتصال، واحفظ ملفات الموقع.'},
 {id:'first-sports-page',title:'صفحتي الإلكترونية الأولى',page:172,instructions:'اكتب عنوان الصفحة وفقرات عن رياضتين تفضلهما، واجعل لكل رياضة عنوانها. عاين النتيجة.'},
 {id:'my-page',title:'تعريف بنفسي',page:172,instructions:'استخدم My page عنوانًا يظهر في تبويب المتصفح. اكتب اسمًا تختاره في عنوان داخل الصفحة، وأضف فقرة تعريفية ثم احفظ الملف.'},
 {id:'lists-image-link',page:187,title:'قوائم وروابط وصورة قابلة للنقر',instructions:'أنشئ قائمة مرقمة فيها ثلاثة روابط لمواقع مختلفة تُفتح في تبويب جديد، ثم قائمة بأطعمتك المفضلة. أدرج صورة من ملفات المشروع واجعل النقر عليها يفتح محرك بحث تختاره في تبويب جديد.'},
 {id:'friends-email',title:'روابط البريد الإلكتروني',page:187,instructions:'أنشئ قائمة غير مرتبة بعنوان البريد الإلكتروني للأصدقاء. استخدم عناوين تدريبية واربط كل عنوان بالبريد مع اختيار فتحه في تبويب آخر.'},
 {id:'favorite-sport-form',title:'اختيار الرياضة المفضلة',page:198,instructions:'أنشئ نموذجًا يتيح اختيار كرة القدم أو الفروسية أو كرة اليد، مع زر إرسال وخيار واحد فقط لكل إجابة.'},
 {id:'education-form',title:'استبانة أثر التقنية على التعليم',page:198,instructions:'أنشئ نموذجًا يتيح كتابة المرحلة الدراسية واختيار الجنس وإدخال رسالة عن تأثير التقنية على التعليم، ثم أضف زر إرسال.'}
];
export function initial(task){
 if((task?.id||task)==='review-image-breakpoint')return {name:'index.html',source:'<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>img {width:150px;height:100px}</style></head><body><h1>هواياتي</h1><p>صورة من هوايتي المفضلة.</p><img src="picture.jpg" alt="هوايتي"></body></html>',stdin:''};
 if((task?.id||task)==='review-link-targets')return {name:'index.html',source:'',stdin:'',pages:{'lesson.html':'<!doctype html><html lang="ar" dir="rtl"><title>الدرس</title><h1>صفحة الدرس</h1></html>'}};
 if(task==='repair-document'||task==='repair-list'){
  const content=task==='repair-list'?'<h1>المواد الدراسية</h1><ul><li>الرياضيات<li><li>اللغة العربية<li><li>التاريخ<li>':'<h1>هذا عنوان<h1><p>هذه فقرة.</p>';
  return {name:'index.html',source:'<DOCTYPE html>\n<html lang="ar" dir="rtl">\n<title>مدرستي</title><meta charset="UTF-8"></head>\n<body>'+content+'\n</html>',stdin:''};
 }
 const sections={'six-list-colors':'<ul>'+['واحد','اثنان','ثلاثة','أربعة','خمسة','ستة'].map(n=>'<li>'+n+'</li>').join('')+'</ul>','subject-list-format':'<h1>المواد الدراسية</h1><ul><li>الرياضيات</li><li>اللغة العربية</li><li>التاريخ</li></ul>','responsive-section':'<div class="paragraph_2"><p>الفصل الأول</p><p>الفصل الثاني</p></div>','responsive-thumbnail':'<img src="picture.png" alt="صورة المشروع">'};
 if(['heading-fonts','three-text-lines'].includes(task))sections[task]='<h1>فعاليات المدرسة</h1><h2>موعد النشاط</h2><p>الموعد السابق</p>';
 if(task==='navigation-hover')sections[task]='<nav class="menu"><ul><li><a href="#home">الرئيسية</a></li><li><a href="#gallery">المعرض</a></li></ul></nav><h1 id="home">الرئيسية</h1><h2 id="gallery">المعرض</h2>';
 const source=Object.hasOwn(sections,task)?'<!doctype html>\n<html lang="ar" dir="rtl">\n<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>\n\n</style></head>\n<body>'+sections[task]+'</body>\n</html>':'';
 return {name:'index.html',source,stdin:''};
}
const selectors=['b','u','ol li a[href^="#"]','form','p br','.menu li a','sup','sub','font','big','small','del','mark','ol li a','ol li','a[target="_blank"][href^="https://"] img','a[target="_blank"][href^="http://"] img','table','.gallery img','.footer','ul li b','ul li strong','ul li em','ul li i','ul li u','div.paragraph_2','form fieldset legend','form fieldset input','form fieldset textarea','title','h1','h2','h3','h4','h5','h6','p','ul li a','form input','form textarea','form button','img','video','video source','[id]','style','link','meta','[class]','p strong','p em','p b','p i','p mark','ul li','a','script','button','input'];
const attrNames=['action','href','target','type','name','value','src','id','rel','style','class','content','onclick','face','color','border','alt','width','height'];
async function inspect(source){
 const found=Object.fromEntries(selectors.map(key=>[key,[]]));
 if(!source.trim())return found;
 if(typeof HTMLRewriter==='function'){
  let parser=new HTMLRewriter();
  for(const selector of selectors){
   const open=[];
   parser=parser.on(selector,{
    element(e){const row={text:'',...Object.fromEntries(attrNames.map(k=>[k,e.getAttribute(k)||'']))};found[selector].push(row);
     if(!['input','img','source','br','hr','meta','link'].includes(e.tagName)){open.push(row);e.onEndTag(()=>open.pop());}},
    text(chunk){if(open.length)open[open.length-1].text+=chunk.text;}
   });
  }
  await parser.transform(new Response(source)).arrayBuffer();
 }else{
  const template=document.createElement('template');template.innerHTML=source;
  for(const selector of selectors)found[selector]=Array.from(template.content.querySelectorAll(selector),e=>({text:e.textContent,...Object.fromEntries(attrNames.map(k=>[k,e.getAttribute(k)||'']))}));
 }
 return found;
}
async function tableRows(source){
 if(!source.trim())return [];
 if(typeof HTMLRewriter!=='function'){
  const template=document.createElement('template');template.innerHTML=source;
  return [...template.content.querySelectorAll('table')].map(table=>[...table.rows].map(row=>[...row.cells].map(cell=>({tag:cell.localName,style:cell.getAttribute('style')||'',text:cell.textContent.trim(),photos:[...cell.querySelectorAll('img')].map(i=>({src:i.getAttribute('src'),width:i.getAttribute('width'),style:i.getAttribute('style')})),paragraphs:[...cell.querySelectorAll('p')].map(p=>p.textContent.trim()),links:[...cell.querySelectorAll('a[href]')].map(a=>a.getAttribute('href'))}))));
 }
 const tables=[],stack=[];
 const parser=new HTMLRewriter().on('table',{element(e){const rows=[];tables.push(rows);stack.push({rows});e.onEndTag(()=>stack.pop());}})
 .on('table tr',{element(){const table=stack.at(-1);table.row=[];table.rows.push(table.row);}});
 for(const tag of ['td','th'])parser.on('table tr '+tag,{
  element(e){const table=stack.at(-1);table.cell={tag,style:e.getAttribute('style')||'',text:'',photos:[],paragraphs:[],links:[]};table.row.push(table.cell);e.onEndTag(()=>{table.cell=null;});},
  text(chunk){const cell=stack.at(-1)?.cell;if(cell)cell.text+=chunk.text;}
 });
 parser.on('table tr img',{element(e){stack.at(-1)?.cell?.photos.push({src:e.getAttribute('src'),style:e.getAttribute('style'),width:e.getAttribute('width')});}});
 parser.on('table tr a[href]',{element(e){stack.at(-1)?.cell?.links.push(e.getAttribute('href'));}});
 parser.on('table tr p',{element(){stack.at(-1)?.cell?.paragraphs.push('');},text(chunk){const ps=stack.at(-1)?.cell?.paragraphs;if(ps?.length)ps[ps.length-1]+=chunk.text;}});
 await parser.transform(new Response(source)).arrayBuffer();return tables;
}
export async function grade(state,id){
 if(id==='repair-document'||id==='repair-list'){
  const source=String(state?.source||'').replace(/<!--[\s\S]*?-->/g,'');
  const structure=/^\s*<!doctype\s+html\s*>\s*<html\b[^>]*>\s*<head\s*>[\s\S]*?<\/head>\s*<body\s*>[\s\S]*?<\/body>\s*<\/html>\s*$/i.test(source);
  const heading=/<h1\s*>\s*([^<>]+)\s*<\/h1>/i.exec(source)?.[1]?.trim();
  const content=id==='repair-list'?/<ul\s*>\s*<li>\s*الرياضيات\s*<\/li>\s*<li>\s*اللغة العربية\s*<\/li>\s*<li>\s*التاريخ\s*<\/li>\s*<\/ul>/i.test(source):/<p>\s*هذه فقرة[.!؟]?\s*<\/p>/i.test(source);
  return result([[structure,'تعريف HTML والرأس والجسم وإغلاقها'],[structure&&/<title>[^<>]+<\/title>/i.test(source)&&/<html\b[^>]*\blang\s*=\s*["']ar["']/i.test(source)&&/<html\b[^>]*\bdir\s*=\s*["']rtl["']/i.test(source),'العنوان واللغة والاتجاه'],[heading===(id==='repair-list'?'المواد الدراسية':'هذا عنوان'),'فتح العنوان وإغلاقه'],[content,'بنية المحتوى وأزواج وسومه']]);
 }
 if(typeof state?.source!=='string'||state.source.length>160000)return {score:0,feedback:'راجع حجم ملف HTML.'};
 if(['six-list-colors','subject-list-format','heading-fonts','three-text-lines','navigation-hover'].includes(id)&&state.source===initial(id).source&&!Object.keys(state.pages||{}).length)return result([[false,'نسّق عناصر قائمة المواد في المحرر']]);
 if((['responsive-section','responsive-thumbnail','review-image-breakpoint'].includes(id))&&state.source===initial(id).source&&!Object.keys(state.pages||{}).length)return result([[false,'أضف قواعد التنسيق إلى صفحة التدريب']]);
 const files={...state.pages,[state.name]:state.source};
 const current=/\.(?:css|js)$/i.test(state.name)?Object.keys(files).find(k=>/\.html?$/i.test(k)&&String(files[k]).includes(state.name)):state.name;
 const tags=await inspect(files[current]??state.source),norm=s=>s.trim().replace(/[أإآ]/g,'ا').replace(/\s+/g,' '),heading=['h1','h2','h3','h4','h5','h6'].flatMap(k=>tags[k]).map(x=>norm(x.text)).filter(Boolean);
 const paragraphs=tags.p.map(p=>norm(p.text)).filter(Boolean),inputs=tags['form input'],radios=inputs.filter(i=>i.type.toLowerCase()==='radio');
 const submit=inputs.some(i=>i.type.toLowerCase()==='submit')||tags['form button'].some(b=>['','submit'].includes(b.type.toLowerCase()));
 const menu=tags['ul li a'];
 if(id==='review-text-effects'){
  const checks=['b','u','del','mark'].map(tag=>[tags[tag].some(node=>node.text.trim()),tag]);
  checks.push([tags.font.some(node=>node.text.trim()&&['blue','#00f','#0000ff'].includes(node.color.toLowerCase())),'نص أزرق']);
  return result(checks);
 }
 if(id==='review-sports-schedule'){
  const tables=await tableRows(files[current]??state.source);
  const schedule=[['13','15','التنس'],['15','17','كرة القدم'],['17','19','السباحة'],['19','23','الكرة الطائرة']];
  const viewport=tags.meta.some(m=>m.name.toLowerCase()==='viewport'&&/\bwidth\s*=\s*device-width\b/i.test(m.content));
  const scores=tables.map(rows=>result([[viewport,'عرض الجهاز'],...schedule.map(([start,end,sport],index)=>{
   const row=rows.filter(r=>r.some(c=>c.tag==='td'))[index]||[];
   const time=row.map(c=>c.text.replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-1632)).replace(/[.]/g,':').replace(/[–—]/g,'-').replace(/\s+/g,''));
   return [row.length===2&&row.some(c=>norm(c.text)===norm(sport))&&time.includes(start+':00-'+end+':00'),sport];
  })]));
  return scores.sort((a,b)=>b.score-a.score)[0]||result([[false,'جدول البرامج الرياضية']]);
 }
 if(id==='review-link-list'){
  const linked=tags['ol li a[href^="#"]'].some(a=>a.text.trim()&&a.href.length>1&&tags['[id]'].some(e=>e.id===a.href.slice(1)));
  const markup=(files[current]||'').replace(/<(script|style|textarea)\b[^>]*>[\s\S]*?<\/\1>/gi,'');
  return result([[tags['ol li'].filter(e=>e.text.trim()).length>=2,'قائمة مرقمة بعنصرين'],[linked,'رابط إلى قسم موجود'],[/<!--(?:(?!-->)[\s\S])*?[^\s-](?:(?!-->)[\s\S])*?-->/.test(markup),'تعليق في الشيفرة']]);
 }
 if(id==='review-link-targets'){
  const targets=[['_blank','تبويب جديد'],['_self','التبويب الحالي'],['_parent','الإطار الأب'],['_top','أعلى إطار']];
  return result(targets.map(([target,label])=>[tags.a.some(a=>norm(a.text)===norm(label)&&a.target.toLowerCase()===target&&resolveFile(current,a.href)==='lesson.html'&&files['lesson.html']?.trim()),label]));
 }
 if(id==='review-page-elements'){
  const image=tags.img.some(img=>img.alt.trim()&&/^data:image\/(png|jpeg|webp);base64,/i.test(state.assets?.[resolveFile(current||'index.html',img.src)]||''));
  return result([[tags.a.some(a=>a.text.trim()&&/^https:\/\/www\.moe\.gov\.sa\/ar\/?$/i.test(a.href)),'رابط وزارة التعليم'],[image,'صورة محلية ووصف بديل'],[paragraphs.length&&tags['p br'].length,'فقرة مع فاصل سطر'],[tags['ul li'].some(li=>li.text.trim()==='Riyadh'),'عنصر الرياض في القائمة']]);
 }
 if(id==='review-form-controls'){
  if(tags.form.length!==1)return result([[false,'أنشئ نموذجًا واحدًا للتعليقات']]);
  const fields=[['text','Name'],['email','email'],['password','Password']];
  return result([[tags.form[0].action==='comments.php','وجهة النموذج المحلية'],...fields.map(([type,name])=>[inputs.some(i=>i.type.toLowerCase()===type&&i.name===name),'حقل '+name]),[radios.some(a=>a.name&&a.value&&radios.some(b=>b.name===a.name&&b.value&&b.value!==a.value)),'مجموعة اختيار واحدة'],[inputs.some(i=>i.type.toLowerCase()==='submit'&&i.value==='إرسال'),'زر الإرسال']]);
 }
 if(id==='font-markup')return result([[tags.sup.some(t=>t.text.trim()==='2'),'رفع الأس'],[tags.sub.some(t=>t.text.trim()==='3'),'خفض المؤشر'],[tags.font.some(t=>t.face.toLowerCase()==='tahoma'&&['blue','#0000ff','#00f'].includes(t.color.toLowerCase())&&t.text.trim()),'تنسيق عبارة بالخط واللون المطلوبين']]);
 if(id==='marked-edits')return result([[tags.del.some(t=>t.text.trim())&&tags.mark.some(t=>t.text.trim()&&tags.del.some(old=>old.text.trim()!==t.text.trim())),'شطب الموعد السابق وتمييز موعد مختلف'],...['small','big'].map((k,i)=>[tags[k].some(t=>t.text.trim()),i?'تكبير العنوان':'تصغير الملاحظة'])]);
 if(id==='image-alt-border'){
  const scores=tags.img.map(img=>{
   const path=resolveFile(current||'index.html',img.src);
   const linked=Object.hasOwn(state.assets||{},path)&&/^data:image\/(?:png|jpeg|webp);base64,/i.test(state.assets[path]);
   return result([[linked,'ربط ملف الصورة'],[img.width==='600'&&img.height==='400'&&img.border==='6','أبعاد الصورة وحدودها'],[img.alt.trim().length>=3,'وصف بديل للصورة']]);
  });
  return scores.sort((a,b)=>b.score-a.score)[0]||result([[false,'إدراج صورة']]);
 }
 if(id==='subject-list-format'){
  const labels=tags['ul li'].map(item=>norm(item.text));
  const styles=[['الرياضيات',['ul li b','ul li strong'],'تغميق الرياضيات'],['اللغة العربية',['ul li em','ul li i'],'إمالة اللغة العربية'],['التاريخ',['ul li u'],'تسطير التاريخ']];
  return result(styles.map(([subject,selectors,label],index)=>[labels[index]===subject&&selectors.some(selector=>tags[selector].some(item=>norm(item.text)===subject)),label]));
 }
 if(id==='football-menu'){
  const labels=tags['ul li'].map(e=>norm(e.text));
  return result([[/الصفحة الرئيس/,'الصفحة الرئيسة'],[/التاريخ/,'التاريخ'],[/المعرض/,'المعرض'],[/نبذة/,'نبذة'],[/اتصل بنا/,'اتصل بنا']].map(([pattern,label])=>[labels.some(t=>pattern.test(t)),label]));
 }
 if(id==='football-anchors')return result(['top','history','gallery','about'].map(key=>[menu.some(a=>a.href==='#'+key&&a.text.trim())&&tags['[id]'].filter(e=>e.id===key).length===1,'رابط وقسم '+key]));
 if(id==='football-contact-link'){
  const home=Object.keys(files).find(k=>k!==current&&/index\.html?$/i.test(k));
  const links=home&&/contact-form\.html$/i.test(current)?(await inspect(files[home]))['ul li a']:menu;
  const link=links.find(a=>/اتصل بنا/.test(norm(a.text))&&resolveFile(home&&current.endsWith('contact-form.html')?home:current,a.href).split('/').at(-1)==='contact-form.html');
  const key=link&&resolveFile(home&&current.endsWith('contact-form.html')?home:current,link.href);
  const contact=key&&typeof files[key]==='string'?await inspect(files[key]):null;
  return result([[!!link,'رابط اتصل بنا في القائمة'],[link?.target.toLowerCase()==='_blank','تبويب جديد'],[contact&&[...contact.h1,...contact.h2].some(h=>h.text.trim()),'ملف محلي يتضمن عنوان التواصل']]);
 }
 if(id==='football-resources'){
  const external=menu.filter(a=>a.text.trim()&&a.target.toLowerCase()==='_blank');
  return result([[menu.some(a=>/^mailto:[^@\s]+@[^@\s]+\.[^@\s]+$/i.test(a.href)&&a.text.trim()),'رابط بريد تدريبي'],...['fifa.com','uefa.com'].map(host=>[external.some(a=>{try{const u=new URL(a.href);return u.protocol==='https:'&&[host,'www.'+host].includes(u.hostname);}catch{return false;}}),host])]);
 }
 if(id==='menu-breakpoint'){
  const rows=state.menuReadings?.[current]||[];
  return result([[rows.some(r=>r.width===701&&!r.icon&&r.total>=2&&r.shown===r.total),'روابط ظاهرة وزر مخفي عند 701 بكسل'],[rows.some(r=>r.width===700&&!r.open&&r.icon&&r.total>=2&&!r.shown),'قائمة مطوية عند 700 بكسل'],[rows.some(r=>r.width===700&&r.open&&r.icon&&r.total>=2&&r.shown===r.total),'ظهور الروابط بعد فتح القائمة']]);
 }
 if(id==='time-greeting'){
  const source=tags.script.filter(e=>e.src).map(e=>files[resolveFile(current||'',e.src)]).filter(x=>typeof x==='string');
  const values=[8,15,20].map(hour=>{
   const node={textContent:'',className:''},run=pageScript({now:()=>new Date(2025,0,1,hour),byId:key=>key==='greeting'?node:null,write:()=>{},alert:()=>{}});
   try{for(const code of source)run(code);return node.textContent.trim();}catch{return '';}
  });
  return result([[source.length>0&&tags['[id]'].some(t=>t.id==='greeting'),'الملف الخارجي وعنصر التحية'],[values.every(Boolean)&&new Set(values).size===3,'ثلاث تحيات عند ساعات مختلفة']]);
 }
 if(['review-script-outputs','robot-team-notice','greeting-button','toggle-nav','old-info-alert','page-date','button-date'].includes(id)){
  let moment=new Date('2024-04-02T09:13:17Z'),output='',alerts=[];
  const nodes=new Map(tags['[id]'].map(t=>[t.id,{textContent:t.text,className:t.class}]));
  const execute=pageScript({now:()=>new Date(moment),byId:key=>nodes.get(key),alert:t=>alerts.push(t),write:t=>output+=t});
  const visible=()=>output+' '+Array.from(nodes.values(),n=>n.textContent).join(' ');
  const hasTime=()=>[moment.toString(),moment.toLocaleString()].some(t=>visible().includes(t))||visible().includes(moment.toLocaleTimeString())&&visible().includes(moment.toLocaleDateString());
  try{
   for(const script of tags.script){if(script.src){const key=resolveFile(current||'',script.src);if(Object.hasOwn(files,key))execute(files[key]);}else execute(script.text);}
   if(id==='review-script-outputs'){
    const plain=t=>norm(t||'').replace(/[ً-ْ]/g,'');
    return result([[plain(output)==='مرحبا','كتابة التحية في الصفحة'],[tags.p.some(t=>t.id==='greeting_id'&&plain(t.text)==='مرحبا')&&plain(nodes.get('greeting_id')?.textContent)==='انتبه!','تغيير نص الفقرة'],[alerts.some(t=>plain(t)==='انتبه!'),'رسالة التنبيه']]);
   }
   if(id==='old-info-alert')return result([[alerts.length>0,'تنبيه عند فتح الصفحة'],[alerts.some(t=>norm(t).replace(/[^ء-ي ]/g,'').includes(norm('انتبه معلومات الصفحة قديمة'))),'رسالة التنبيه المطلوبة']]);
   if(id==='page-date')return result([[hasTime(),'تاريخ ووقت فعليان عند الفتح']]);
   const triggers=[...tags.button,...tags.input.filter(e=>e.type==='button')].filter(b=>b.onclick);
   if(id==='robot-team-notice'){
    const announced=alerts.some(t=>t.includes('روبوت')&&t.includes('نوفمبر'));
    const before=visible();
    for(const t of triggers)execute(t.onclick);
    const after=norm(visible());
    return result([[announced,'إعلان البطولة عند الفتح'],[triggers.length>0&&before!==visible()&&/اثنين|اثنان/.test(after)&&after.includes('اربعاء')&&/14:00|١٤:٠٠/.test(after),'زر يعرض يومي التدريب والساعة']]);
   }
   if(id==='greeting-button'){
    const node=nodes.get('p_id'),before=node?.textContent;
    for(const t of triggers)execute(t.onclick);
    return result([[!!node&&triggers.length>0,'عنصر وزر مرتبط بدالة'],[before!==node?.textContent&&node?.textContent.trim()==='صباح الخير','تغيير نص الفقرة عند الضغط']]);
   }
   if(id==='toggle-nav'){
    const node=nodes.get('menu'),trigger=triggers[0];
    if(!node||!trigger)return result([[false,'القائمة والزر']]);
    const open=()=>node.className.split(/\s+/).includes('responsive');
    const before=open();execute(trigger.onclick);const after=open();execute(trigger.onclick);
    const css=[...tags.style.map(e=>e.text),...tags.link.filter(l=>l.rel.toLowerCase()==='stylesheet').map(l=>files[resolveFile(current||'',l.href)]||'')].join(' ');
    return result([[!before&&after&&!open(),'تبديل الفئة ثم استعادة القائمة'],[/\.responsive\b[^{}]*\{[^{}]*(?:display|flex-direction|visibility)\s*:/i.test(css),'تنسيق حالة القائمة المفتوحة']]);
   }
   const before=visible();moment=new Date('2031-09-21T15:41:23Z');for(const t of triggers)execute(t.onclick);
   return result([[triggers.length>0,'زر مرتبط بتعليمة'],[visible()!==before&&hasTime(),'تحديث الوقت عند الضغط']]);
  }catch{return result([[false,'تحقق من المقطع البرمجي واسم عنصر العرض']]);}
 }
 const localCSS=tags.link.filter(l=>l.rel.toLowerCase().split(/\s+/).includes('stylesheet')).map(l=>resolveFile(current||'',l.href)).filter(k=>/\.css$/i.test(k)&&Object.hasOwn(files,k));
 const clean=t=>String(t).replace(/\/\*[\s\S]*?\*\//g,'').toLowerCase(),inside=clean(tags.style.map(t=>t.text).join('\n')),css=inside+'\n'+clean(localCSS.map(k=>files[k]).join('\n'));
 if(['review-internal-style','navigation-hover','heading-fonts','three-text-lines'].includes(id)){
  const rules=Object.fromEntries(['h1','h2','p','.menu li','.menu li a','.menu li a:hover'].map(selector=>[selector,new Map()]));
  for(const [,selectors,body] of (id==='review-internal-style'?inside:css).matchAll(/([^{}]+)\{([^{}]*)\}/g)){
   for(const selector of selectors.split(',').map(s=>s.trim())){
    if(!Object.hasOwn(rules,selector))continue;
    for(const declaration of body.split(';')){
     const colon=declaration.indexOf(':');if(colon<0)continue;
     rules[selector].set(declaration.slice(0,colon).trim(),declaration.slice(colon+1).trim());
    }
   }
  }
  if(id==='review-internal-style'){
   const paragraph=rules.p,heading=rules.h1,hasText=paragraphs.length>=2;
   return result([[hasText&&['green','#008000'].includes(paragraph.get('color')),'لون الفقرتين'],[hasText&&[paragraph.get('text-decoration'),paragraph.get('text-decoration-line')].includes('underline'),'تسطير الفقرتين'],[tags.h1.some(t=>t.text.trim())&&['blue','#00f','#0000ff'].includes(heading.get('color')),'لون العنوان'],[tags.h1.some(t=>t.text.trim())&&(heading.get('font-family')||'').split(',')[0].trim().replace(/['"]/g,'')==='tahoma','خط العنوان']]);
  }
  if(id==='navigation-hover'){
   const menu=tags['.menu li a'].filter(a=>a.text.trim()&&a.href.trim()),links=rules['.menu li a'];
   if(menu.length<2)return result([[false,'رابطان داخل قائمة التنقل']]);
   return result([[rules['.menu li'].get('display')==='inline-block','تخطيط القائمة الأفقي'],[links.get('display')==='inline-block'&&links.get('width')==='150px','عرض روابط القائمة'],[links.get('border-radius')==='4px'&&links.get('text-decoration')==='none','حواف الرابط وزخرفته'],[rules['.menu li a:hover'].get('background-color')==='#d6d599','لون الخلفية عند مرور المؤشر']]);
  }
  const has=(tag,key,value)=>tags[tag].some(row=>row.text.trim())&&rules[tag].get(key)===value;
  if(id==='three-text-lines')return result([['h1','underline'],['h2','overline'],['p','line-through']].map(([tag,value])=>[has(tag,'text-decoration',value)||has(tag,'text-decoration-line',value),'زخرفة '+tag]));
  const family=(tag,name)=>(rules[tag].get('font-family')||'').split(',')[0].trim().replace(/['"]/g,'')===name;
  return result([[has('h1','font-size','50px')&&family('h1','tahoma'),'نوع خط العنوان الأول وحجمه'],[has('h1','font-style','italic'),'إمالة العنوان الأول'],[has('h2','font-size','120%')&&family('h2','arial'),'نوع خط العنوان الثاني وحجمه'],[has('h2','font-weight','bold')||has('h2','font-weight','700'),'تغليظ العنوان الثاني']]);
 }
 if(id==='six-list-colors'){
  const palette=new Map();
  const rules=tags.style.map(tag=>tag.text).join('\n').replace(/\/\*[\s\S]*?\*\//g,'');
  for(const rule of rules.matchAll(/([^{}]+)\{([^{}]*)\}/g)){
   for(const declaration of rule[2].split(';')){
    const color=declaration.trim().match(/^color\s*:\s*#([a-f\d]{3}|[a-f\d]{6})$/i);
    if(!color)continue;
    let value=color[1].toLowerCase();if(value.length===3)value=[...value].map(c=>c+c).join('');
    for(const selector of rule[1].split(','))palette.set(selector.trim(),value);
   }
  }
  const items=tags['ul li'],seen=new Set();
  return result(['واحد','اثنان','ثلاثة','أربعة','خمسة','ستة'].map((word,i)=>{
   const item=items[i],color=item?.id&&palette.get('#'+item.id);
   const ok=item?.text.trim()===word&&color&&!seen.has(color)&&tags['[id]'].filter(e=>e.id===item.id).length===1;
   if(ok)seen.add(color);
   return [ok,'قاعدة لون مستقل للعنصر '+word];
  }));
 }
 if(id==='civic-external-style'){
  const external=localCSS.map(key=>clean(files[key])).join('\n');
  const themed=name=>{
   const declarations=[];
   for(const [,selectors,body] of external.matchAll(/([^{}]+)\{([^{}]*)\}/g)){
    if(selectors.split(',').some(s=>s.trim()==='.'+name))declarations.push(...body.split(';').map(v=>v.trim()));
   }
   return declarations.some(d=>/^background(?:-color)?\s*:\s*\S/.test(d))&&declarations.some(d=>/^padding\s*:\s*\S/.test(d));
  };
  return result([[heading.some(h=>h.includes('الذوق العام'))&&paragraphs.length>0,'عنوان الموضوع ونصه'],[localCSS.length>0,'ملف تنسيق مرتبط'],[tags['.gallery img'].some(img=>img.src)&&themed('gallery'),'معرض مصور بقاعدة تنسيق'],[tags['.footer'].some(e=>e.text.trim())&&themed('footer'),'تذييل بمحتوى وقاعدة تنسيق']]);
 }
 if(id==='verify-school-news'){
  const local=tags.img.some(img=>{const path=resolveFile(current||'',img.src);return /^images\//i.test(path)&&Object.hasOwn(state.assets||{},path);});
  const readings=(state.imageReadings||[]).filter(r=>r.page===current&&r.width>=300&&r.width<=500&&r.images?.length&&r.images.every(img=>img.width>0&&img.width<=r.width));
  return result([[local,'وجود صورة من مجلد المشروع'],[new Set(readings.map(r=>r.width)).size>=2,'اختبار عرض الصور عند مقاسين للهاتف'],[state.imageConclusion?.trim().length>=12,'تدوين نتيجة الاختبار']]);
 }
 if(id==='newsletter-devices'){
  const readings=(Array.isArray(state.imageReadings)?state.imageReadings:[]).filter(r=>r.page===current&&r.width>=300&&r.width<=500&&r.images?.length>=2);
  const pair=readings.some(a=>readings.some(b=>b.width>a.width&&a.images.some((img,i)=>b.images[i]?.name===img.name&&b.images[i].width>img.width)));
  return result([[new Set(readings.map(r=>r.width)).size>=2,'قياسان لصور نفس الصفحة على هاتفين'],[pair,'صورة تتسع مع عرض الهاتف'],[state.imageConclusion?.trim().length>=12,'استنتاج المقارنة']]);
 }
 if(id==='newsletter-type'){
  const external=localCSS.map(key=>files[key]).join(' ').replace(/\/\*[\s\S]*?\*\//g,'');
  const rules=new Map();
  for(const rule of external.matchAll(/([^{}]+)\{([^{}]*)\}/g)){
   for(const selector of rule[1].split(',')){
    const match=selector.trim().match(/^\.([\w-]+)$/);if(!match)continue;
    const fonts=rules.get(match[1])||{};
    for(const decl of rule[2].split(';')){const [property,value]=decl.split(':').map(v=>v.trim());if(/^font-(family|size|style|weight)$/i.test(property)&&value)fonts[property.toLowerCase()]=value;}
    rules.set(match[1],fonts);
   }
  }
  const styled=rows=>rows.filter(e=>e.text.trim()).flatMap((e,i)=>e.class.split(/\s+/).filter(c=>Object.keys(rules.get(c)||{}).length).map(c=>({i,c,font:JSON.stringify(Object.entries(rules.get(c)).sort())})));
  const pairs=list=>list.flatMap(a=>list.filter(b=>a.i<b.i&&a.c!==b.c&&a.font!==b.font).map(b=>[a.c,b.c]));
  const headings=pairs(styled(['h1','h2','h3','h4','h5','h6'].flatMap(k=>tags[k]))),body=pairs(styled(tags.p));
  return result([[localCSS.length>0,'ملف CSS مرتبط'],[headings.length>0,'نَمطان للعناوين'],[body.length>0,'نَمطان للفقرات'],[headings.some(h=>body.some(p=>new Set([...h,...p]).size===4)),'أربع فئات مختلفة مطبّقة']]);
 }
 if(id==='contact-fieldset'){
  const grouped=tags['form fieldset input'].filter(i=>i.name.trim());
  return result([[tags['form fieldset legend'].some(l=>norm(l.text).includes('اتصل بنا')),'عنوان مجموعة التواصل'],[new Set(grouped.filter(i=>!i.type||i.type.toLowerCase()==='text').map(i=>i.name)).size>=2,'حقلا الاسم والعائلة'],[grouped.some(i=>i.type.toLowerCase()==='email'),'البريد'],[tags['form fieldset textarea'].some(t=>t.name.trim()),'نص الرسالة'],[submit,'إرسال النموذج']]);
 }
 if(id==='newsletter-header'||id==='newsletter-photo'){
  const tables=await tableRows(files[current]??state.source);
  const scores=tables.map(rows=>{
   const local=img=>Object.hasOwn(state.assets||{},resolveFile(current||'',img.src));
   if(id==='newsletter-header'){
    const logo=rows.findIndex(row=>row.some(c=>c.photos.some(local)));
    const title=rows.findIndex((row,i)=>i>logo&&row.some(c=>c.text.trim()));
    return result([[logo>=0,'شعار محلي داخل خلية'],[logo>=0&&title>logo&&rows.slice(title+1).some(row=>row.some(c=>c.text.trim())),'صف عنوان يليه نص'],[localCSS.length>0,'ورقة أنماط خارجية']]);
   }
   const marks=rows.map((row,i)=>{
    const photos=row.flatMap(c=>c.photos).filter(local);
    const paras=rows.slice(0,i).flatMap(r=>r.flatMap(c=>c.paragraphs.map(norm))).filter(Boolean);
    return result([[photos.length>0,'صورة من ملفات المشروع'],[photos.some(img=>img.width==='100%'||/width\s*:\s*100%/i.test(img.style||'')),'عرض الصورة الكامل'],[photos.length&&new Set(paras).size>=2,'فقرتان مختلفتان قبل الصورة'],[photos.length&&rows.slice(i+1).some(r=>r.some(c=>c.links.some(Boolean))),'تذييل مرتبط بعد الصورة']]);
   });
   return marks.sort((a,b)=>b.score-a.score)[0]||result([[false,'صفوف النشرة']]);
  });
  return scores.sort((a,b)=>b.score-a.score)[0]||result([[false,'جدول الرسالة الإخبارية']]);
 }
 if(id==='table-style-rows'||id==='weekly-meal-table'){
  const tables=await tableRows(files[current]??state.source);
  const scores=tables.map((rows,index)=>{
   if(id==='weekly-meal-table'){
    const headers=rows[0]||[],days=rows.slice(1);
    const data=days.filter(row=>row.length===6&&row.every(cell=>cell.tag==='td'&&cell.text.trim()));
    return result([[headers.length===6&&headers.every(cell=>cell.tag==='th')&&/يوم/.test(headers[0].text),'صف عناوين لليوم والوجبات الخمس'],
     [data.length===7&&new Set(data.map(row=>norm(row[0].text))).size===7,'سبعة أيام مختلفة بكل وجباتها']]);
   }
   const properties=style=>Object.fromEntries((style||'').toLowerCase().split(';').filter(d=>d.includes(':')).map(d=>d.split(':').map(part=>part.trim())));
   const table=properties(tags.table[index]?.style);
   const cells=rows.map(row=>properties(row[0]?.style));
   return result([[rows.length===5&&rows.every(row=>row.length===1&&row[0].text.trim()),'خمسة صفوف تحتوي نصًا'],[table.width==='100%'&&/solid|dotted|dashed|double/.test(table.border||'')&&/^25px(?:\s+25px){0,3}$/.test(table.padding||''),'عرض كامل وحدود وحشو 25 بكسل'],
    [cells[0]?.['background-color']||cells[0]?.background,'خلفية الخلية الأولى'],[cells[1]?.['text-align']==='center'&&cells[2]?.['text-align']==='left','محاذاة نص الخليتين الثانية والثالثة'],[cells[3]?.['font-size']==='25px'&&['bold','700'].includes(cells[4]?.['font-weight']),'حجم الخط ووزنه في آخر خليتين']]);
  });
  return scores.sort((a,b)=>b.score-a.score)[0]||result([[false,'إنشاء الجدول']]);
 }
 if(id==='student-marks-table'){
  const tables=await tableRows(files[current]??state.source);
  const scores=tables.map(rows=>{
   const headers=rows[0]||[],data=rows.slice(1).filter(row=>row.length===3&&row.every(c=>c.tag==='td')&&row[0].text.trim()&&row.slice(1).every(c=>/^[0-9٠-٩]+$/.test(c.text.trim())));
   return result([[headers.length===3&&headers.every(c=>c.tag==='th')&&['اسم','رياضيات','تاريخ'].every((word,i)=>norm(headers[i].text).includes(word)),'عناوين الأعمدة الثلاثة'],[new Set(data.map(row=>norm(row[0].text))).size>=3,'صفوف درجات لثلاثة طلاب'],[/(?:^|[},])\s*(?:th|td)\b[^{]*\{[^}]*border\s*:[^;}]*\b(?:solid|dashed|dotted|double)\b/.test(css),'حدود الخلايا']]);
  });
  return scores.sort((a,b)=>b.score-a.score)[0]||result([[false,'جدول درجات الطلاب']]);
 }
 if(id==='school-newsletter'){
  const articles=tags.a.map(a=>resolveFile(current||'',a.href)).filter(k=>/^Articles\/.+\.html?$/i.test(k)&&typeof files[k]==='string'&&files[k].trim());
  const images=tags.img.map(t=>resolveFile(current||'',t.src)).filter(k=>/^images\//i.test(k)&&Object.hasOwn(state.assets||{},k));
  return result([[state.projectName==='myProject','مجلد المشروع'],[heading.length>0&&paragraphs.length>0,'عنوان ومحتوى'],[articles.length>0,'رابط إلى مقال محلي'],[images.length>0,'صورة من مجلد الصور'],[/@media\s*[^{]*width/i.test(css)&&tags.meta.some(m=>m.name==='viewport'),'تخطيط مستجيب']]);
 }
 if(id==='recipe'){
  return result([[heading.length>0&&tags['ul li'].length>=2,'عنوان وقائمة مكونات'],[/list-style(?:-type)?\s*:\s*none/.test(css),'قائمة بلا نقاط'],[heading.some(t=>/instructions/i.test(t))&&/font-style\s*:\s*italic/.test(css),'عنوان تعليمات مائل'],[tags.img.some(i=>Object.hasOwn(state.assets||{},resolveFile(current||'',i.src))),'صورة محلية'],[new Set(css.match(/background(?:-color)?\s*:\s*[^;}]+/g)||[]).size>=3,'ألوان فئات المكونات']]);
 }
 if(id==='internal-css')return result([[paragraphs.length>0,'فقرة ذات محتوى'],[/(?:^|})\s*p\s*\{[^{}]*\bcolor\s*:\s*(?:red|#f00|#ff0000)\s*(?:;|})/.test(inside),'قاعدة داخلية للفقرات باللون الأحمر']]);
 if(id==='external-css')return result([[localCSS.includes('mystyle.css'),'ربط ملف mystyle.css'],[tags['[class]'].some(n=>n.class.split(/\s+/).includes('colortext')),'استخدام الفئة في الصفحة'],[localCSS.includes('mystyle.css')&&/\.colortext\s*\{[^{}]*\bcolor\s*:\s*(?:blue|#00f|#0000ff)\s*(?:;|})/.test(clean(files['mystyle.css'])),'لون الفئة في الملف المرتبط']]);
 if(id==='civic-page')return result([[heading.some(h=>h.includes(norm('آداب الذوق العام'))),'العنوان'],[paragraphs.length>0&&['p strong','p em','p i','p b','p mark'].some(k=>tags[k].some(t=>t.text.trim())),'فقرة منسقة'],[tags.img.some(i=>i.src&&(Number(i.border)>0||/border\s*:/i.test(i.style)))||tags.img.length>0&&/img\s*\{[^}]*border\s*:/.test(css),'صورة بحد']]);
 if(id==='review-device-rules'){
  const checkedRules=new Map();
  for(const [,limit,body] of inside.matchAll(/@media\s*(?:only\s+)?(?:screen\s+and\s+)?\(\s*max-width\s*:\s*(\d+)px\s*\)\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g)){
   for(const [,selector,properties] of body.matchAll(/([^{}]+)\{([^{}]*)\}/g)){
    for(const [,key,value] of properties.matchAll(/(?:^|;)\s*([\w-]+)\s*:\s*([^;}]+)/g))checkedRules.set([limit,selector.trim(),key].join('/'),value.trim());
   }
  }
  const viewport=tags.meta.some(m=>m.name.toLowerCase()==='viewport'&&/\bwidth\s*=\s*device-width\b/i.test(m.content)&&/\binitial-scale\s*=\s*1(?:\.0+)?(?:\s*,|\s*$)/.test(m.content));
  const image=tags.img.some(img=>/^data:image\//.test(state.assets?.[resolveFile(current,img.src)]||''));
  return result([[viewport,'ضبط عرض الصفحة ومقياسها'],[image&&checkedRules.get('700/img/width')==='50%'&&checkedRules.get('700/img/height')==='auto','أبعاد الصورة عند 700 بكسل'],[['lightblue','#add8e6'].includes(checkedRules.get('600/body/background-color')||checkedRules.get('600/body/background')),'لون الخلفية عند 600 بكسل']]);
 }
 if(id==='review-image-breakpoint'){
  const image=tags.img.some(img=>/^data:image\//.test(state.assets?.[resolveFile(current,img.src)]||''));
  const at=width=>{
   const dimensions={};
   const active=inside.replace(/@media\s*([^{}]+)\{((?:[^{}]|\{[^{}]*\})*)\}/g,(_,query,rules)=>{
    const condition=/^(?:(?:only\s+)?screen\s+and\s+)?\(\s*max-width\s*:\s*(\d+)px\s*\)\s*$/.exec(query.trim());
    return condition&&width<=Number(condition[1])?rules:'';
   });
   for(const [,body] of active.matchAll(/(?:^|(?<=\}))\s*img\s*\{([^{}]*)\}/g)){
    for(const [,key,n] of body.matchAll(/(?:^|;)\s*(width|height)\s*:\s*(\d+)px\s*(?=;|$)/g))dimensions[key]=Number(n);
   }
   return dimensions;
  };
  const small=at(500),wide=at(501),changed=small.width===300||small.height===200;
  return result([[image,'صورة متاحة في المشروع'],[small.width===300,'العرض عند 500 بكسل'],[small.height===200,'الارتفاع عند 500 بكسل'],[changed&&wide.width===150&&wide.height===100,'الأبعاد الأصلية عند 501 بكسل']]);
 }
 if(id==='responsive-section'||id==='responsive-thumbnail'){
  const section=id==='responsive-section',limit=section?600:500;
  const blocks=[...css.matchAll(/@media\s*(?:only\s+)?(?:screen\s+and\s+)?\(\s*max-width\s*:\s*(\d+)px\s*\)\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g)];
  const selector=section?/^(?:div)?\.paragraph_2$/:/^img$/;
  const properties=rules=>{
   const values={};
   for(const match of rules.matchAll(/([^{}]+)\{([^{}]*)\}/g)){
    if(!match[1].split(',').some(key=>selector.test(key.trim())))continue;
    for(const declaration of match[2].split(';')){
     const colon=declaration.indexOf(':');
     if(colon>0)values[declaration.slice(0,colon).trim()]=declaration.slice(colon+1).trim();
    }
   }
   return values;
  };
  let wide=css;
  for(const block of blocks)wide=wide.replace(block[0],'');
  const base=properties(wide),narrow=properties(blocks.filter(b=>[limit,limit-1].includes(+b[1])).map(b=>b[2]).join('\n'));
  if(section){
   const border=(base.border||'').split(/\s+/),background=narrow['background-color']||narrow.background;
   return result([[tags['div.paragraph_2'].some(n=>n.text.trim()),'قسم فقرات بالفئة المطلوبة'],[base.margin==='20px'&&['green','#008000'].includes(base.color),'الهامش ولون النص'],[border.includes('3px')&&border.includes('solid')&&border.some(v=>['black','#000','#000000'].includes(v)),'حد أسود متصل بعرض 3 بكسل'],[!!background&&background!==(base['background-color']||base.background),'تغيير خلفية القسم على الهاتف']]);
  }
  const image=tags.img.some(n=>/^data:image\//.test(state.assets?.[resolveFile(current||'',n.src)]||n.src));
  const changed=['width','height','max-width'].some(k=>narrow[k]&&narrow[k]!==base[k]);
  return result([[image,'صورة من ملفات المشروع'],[base.width==='150px'&&base.height==='100px','الأبعاد الأصلية'],[base['border-radius']==='5px','نصف قطر الزوايا'],[changed,'تغيير الحجم عند عرض الهاتف']]);
 }
 if(id==='narrow-background'||id==='pink-breakpoint'){
  const styles=id==='pink-breakpoint'?inside:css;
  const mediaBlocks=/@media\s*(?:only\s+)?(?:screen\s+and\s+)?\(\s*max-width\s*:\s*600px\s*\)\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g;
  const background=rules=>{
   const body=[...rules.matchAll(/(?:^|\})\s*body\s*\{([^{}]*)\}/g)].map(match=>match[1]).join(';');
   return [...body.matchAll(/(?:^|;)\s*background(?:-color)?\s*:\s*([^;]+)/g)].at(-1)?.[1].trim()||'';
  };
  const wide=background(styles.replace(mediaBlocks,'')), narrow=background([...styles.matchAll(mediaBlocks)].map(m=>m[1]).join('\n'));
  if(id==='pink-breakpoint')return result([[tags.meta.some(m=>m.name==='viewport'&&m.content.includes('width=device-width')),'وسم إطار العرض'],[['lightgrey','lightgray','#d3d3d3'].includes(wide),'خلفية رمادية فاتحة'],[['lightpink','#ffb6c1'].includes(narrow),'خلفية وردية فاتحة داخل استعلام الوسائط']]);
  return result([[heading.length&&paragraphs.length,'عنوان وفقرة'],[['gray','grey','#808080'].includes(wide),'خلفية رمادية'],[!!narrow&&!['gray','grey','#808080'].includes(narrow),'خلفية مختلفة عند عرض 600 بكسل فأقل']]);
 }
 if(id==='responsive-image'){
  const media=css.match(/@media[^{}]*\(\s*max-width\s*:\s*500px\s*\)\s*\{\s*img\s*\{([^{}]*)}/)?.[1]||'';
  return result([[tags.meta.some(m=>m.name.toLowerCase()==='viewport'&&/width\s*=\s*device-width/i.test(m.content)),'إطار العرض'],[tags.img.some(i=>i.src),'صورة الصفحة'],[/\bwidth\s*:\s*60%/.test(media),'العرض عند 500 بكسل وأقل'],[/\bheight\s*:\s*auto/.test(media),'الارتفاع التلقائي']]);
 }
 if(['tourism-media','tourism-contact','profile-site'].includes(id)){
  const files=Object.entries(state.pages||{}).filter(([k,v])=>/\.html?$/i.test(k)&&typeof v==='string'&&v.length<=125000);
  if(files.length>16)return result([[false,'عدد صفحات المشروع']]);
  const parsed=new Map();
  for(const [name,source] of files)parsed.set(name,await inspect(source));
  let best=result([[false,'حفظ الصفحة الرئيسية في المشروع']]);
  for(const [name,page] of parsed){
   const links=page['ul li a'];
   const local=links.map(l=>l.href.replace(/^\.\//,'').split('#')[0]).filter(k=>k!==name&&parsed.has(k));
   const forms=local.map(k=>parsed.get(k));
   const hasMedia=(item,kind)=>{const src=item.src.replace(/^\.\//,'');return (state.assets?.[src]||src).startsWith('data:'+kind+'/');};
   const picture=page.img.some(i=>hasMedia(i,'image'));
   const text=page.p.filter(p=>p.text.trim());
   const formOk=f=>f['form input'].some(i=>i.type==='email')&&f['form textarea'].length>0&&(f['form input'].some(i=>i.type==='submit')||f['form button'].some(b=>!b.type||b.type==='submit'));
   let checks;
   if(id==='tourism-media'){
    const anchors=links.filter(l=>l.href.startsWith('#')&&page['[id]'].some(e=>e.id===l.href.slice(1)));
    checks=[[new Set(anchors.map(a=>a.href)).size>=4,'أربعة أقسام مرتبطة بالقائمة'],[picture,'صورة من المشروع'],[[...page.video,...page['video source']].some(v=>hasMedia(v,'video')),'فيديو من المشروع'],[links.some(l=>/^https?:\/\//i.test(l.href)),'رابط مفيد في قائمة']];
   }else if(id==='tourism-contact'){
    checks=[[local.length>0,'رابط إلى صفحة محفوظة أخرى'],[forms.some(formOk),'بريد ورسالة وزر إرسال في النموذج المرتبط'],[forms.some(f=>formOk(f)&&f['form input'].filter(i=>!i.type||i.type==='text').length>=2),'حقلا الاسم والموضوع']];
   }else checks=[[page.h1.some(h=>h.text.trim())&&text.length>=1,'عنوان ونص عن الشخصية'],[picture,'صورة للشخصية'],[local.length>0,'قائمة تنقل إلى صفحة أخرى'],[forms.some(formOk),'نموذج اتصال صالح في الصفحة المرتبطة']];
   const outcome=result(checks);if(outcome.score>=best.score)best=outcome;
  }
  return best;
 }
 if(id==='tourism-project-start'){
  const paths=[...Object.keys(state.pages||{}),...Object.keys(state.assets||{})];
  const hasDir=name=>(state.folders||[]).includes(name)||paths.some(path=>path.startsWith(name+'/'));
  return result([[state.projectName==='Adventure_website','اسم مجلد المشروع'],[hasDir('pages')&&hasDir('images'),'مجلدا الصفحات والصور'],[current&&!current.includes('/')&&/\.html?$/i.test(current)&&state.pages?.[current]===state.source,'حفظ ملف HTML في جذر المشروع'],[tags.title.some(t=>t.text.trim())&&heading.length&&new Set(paragraphs).size>=2,'عنوان وفقرات الدليل']]);
 }
 if(id==='my-page')return result([[tags.title.some(e=>norm(e.text).toLowerCase()==='my page'),'عنوان تبويب My page'],[heading.length>0,'عنوان داخل الصفحة'],[paragraphs.length>0,'فقرة تعريفية'],[state.savedSource===state.source&&state.savedName===state.name&&/\.html?$/i.test(state.name),'حفظ النسخة الحالية']]);
 if(id==='first-sports-page')return result([[heading.concat(tags.title.map(e=>norm(e.text))).some(t=>t.includes('صفحتي الالكترونية الاولى')),'العنوان المطلوب'],[new Set(heading.filter(t=>!t.includes('صفحتي الالكترونية الاولى'))).size>=2,'عنوانان مختلفان للرياضتين'],[new Set(paragraphs).size>=2,'فقرتان مختلفتان']]);
 if(id==='lists-image-link'){
  const sites=new Set();
  for(const link of tags['ol li a']){
   try{const url=new URL(link.href);if(['https:','http:'].includes(url.protocol)&&link.target==='_blank'&&link.text.trim())sites.add(url.hostname);}catch{}
  }
  const pictures=[...tags['a[target="_blank"][href^="https://"] img'],...tags['a[target="_blank"][href^="http://"] img']];
  const food=tags['ul li'].some(item=>item.text.trim())||tags['ol li'].filter(item=>item.text.trim()&&!tags['ol li a'].some(a=>a.text.trim()===item.text.trim())).length>=2;
  return result([[sites.size>=3,'ثلاثة مواقع في قائمة مرقمة تفتح في تبويبات جديدة'],[food,'قائمة الأطعمة'],[pictures.some(p=>/^data:image\//i.test(state.assets?.[resolveFile(current||'',p.src)]||p.src)),'رابط خارجي من صورة المشروع']]);
 }
 if(id==='friends-email'){const links=tags['ul li a'].filter(a=>/^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(a.href)&&a.text.trim());return result([[heading.some(t=>/بريد/.test(t)&&/اصدقاء/.test(t)),'عنوان القائمة'],[new Set(links.map(l=>l.href.toLowerCase())).size>=2,'عنوانا بريد مختلفان داخل قائمة غير مرتبة'],[links.length>=2&&links.every(l=>l.target.toLowerCase()==='_blank'),'فتح الروابط في تبويب آخر']]);}
 const count=id==='favorite-sport-form'?3:2;
 const group=radios.some(r=>r.name&&new Set(radios.filter(x=>x.name===r.name&&x.value.trim()).map(x=>x.value)).size>=count);
 if(id==='favorite-sport-form')return result([[group,'ثلاثة اختيارات مترابطة بقيم مختلفة'],[['كرة القدم','الفروسية','كرة اليد'].every(t=>state.source.includes(t)),'أسماء الرياضات الثلاث'],[submit,'إرسال النموذج']]);
 return result([[inputs.some(i=>['','text'].includes(i.type.toLowerCase())),'حقل المرحلة الدراسية'],[group,'اختيار الجنس'],[tags['form textarea'].length>0,'رسالة متعددة الأسطر'],[submit,'إرسال النموذج']]);
}
