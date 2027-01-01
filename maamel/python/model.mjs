import {fileTasks,gradeTextTask,seedText} from './ninth-files.mjs';
import {dictionaryTasks,gradeDictionary} from './ninth-dictionaries.mjs';
import {tkTasks,gradeTk,rectangleExercise} from './tk-tasks.mjs';
import {ninthSequences,gradeSequence} from './ninth-sequences.mjs';
import {traceTurtle,rectangle} from './turtle-check.mjs';
import {replay} from './check-program.mjs';
const loopExamples={
 'outer-increment':Array.from({length:9},(_,i)=>[4+3*Math.floor(i/3),i%3]),
 'inner-increment':[[4,0],[7,1],[10,2]],
 'repeat-row':Array.from({length:5},(_,i)=>Array(i+1).fill(i+1)),
 'ascending-row':Array.from({length:5},(_,i)=>Array.from({length:i+1},(_,j)=>j+1)),
 'star-rows':Array.from({length:5},(_,i)=>Array(i+1).fill('*')),
 'trace-counters':[[7,5],[9,8],[11,11],[11,2],[7,14],[9,17],[11,20],[20,-1]],
 'count-pairs':Array.from({length:32},(_,i)=>[Math.floor(i/8),i%8]),
 'break-pairs':[[1,0],[2,0],[2,1]]
};
export const tasks=[
 ['color-list-trace','تتبّع فهارس قائمة الألوان',146,'أنشئ القائمة C كما في ص146. نفّذ أسطر الطباعة الستة بالترتيب ثم التعديلات الثلاثة واطبع القائمة. انسخ القيم بين الفهارس بحسب آخر سطرين واطبع النتيجة.'],
 ...fileTasks,...dictionaryTasks,
 ...tkTasks,
 ...ninthSequences.map(t=>[t.id,t.title,t.page,t.instructions]),
 ["trace-six-three", "إكمال مقطع جدول التتبّع", 190, "أكمل فراغات المقطع في ص190. شغّله بالقيمتين 6 و3، وتحقق من سطري المخرجات ومن قيم x وy وz النهائية."],
 ["branch-diagram", "تنفيذ مخطط المقارنة", 191, "حوّل أسهم مخطط ص191 إلى شروط تقارن x وy والفرق بينهما. اقرأ العددين ثم اطبع x وy بعد التعديل. جرّب 5 و12 ثم اعكس الترتيب."],
 ["five-trace", "تتبّع خمسة مدخلات", 192, "اقرأ خمسة أعداد بحلقة تبدأ من 1 واجمعها. عند التكرار الخامس اطبع المجموع وآخر قيمة والمتوسط بهذا الترتيب. استخدم == للمقارنة في شرط باقي القسمة. جرّب 15 في كل إدخال."],
 ["sequence-diagram", "تنفيذ مخطط المتتالية", 193, "حوّل مخطط ص193 إلى برنامج يقرأ الموضع n ويطبع قيمة الحد. تتبّع أول حدين 0 و1 ثم اجمع الحدين السابقين حتى الموضع المطلوب. جرّب الموضعين 7 و10."],

 ["milk-energy", "قراءة طاقة الحليب", 176, "استورد nutrition.xlsx واقرأ قيمة C3 من الورقة arabic باستخدام openpyxl ثم اطبع القيمة وحدها."],
 ["milk-row", "حقائق الحليب الغذائية", 177, "اطبع قيم C3 إلى K3 بالترتيب باستخدام iter_rows. يمكنك وضع عنوان قبل القيم كما في الكتاب."],
 ["energy-column", "طاقة جميع المكونات", 178, "استخدم iter_cols لقراءة C3 إلى C12. اطبع قيم الطاقة بالترتيب من أعلى إلى أسفل."],
 ["three-food-rows", "قراءة ثلاثة صفوف من المصنف", 181, "اطبع قيم الصفوف 3 إلى 5 من ورقة arabic، من A إلى K، في ثلاثة أسطر كما في التدريب."],
 ["nutrition-headings", "عناوين أعمدة التغذية", 182, "اقرأ من ورقة arabic عناوين أعمدة الجدول من A2 إلى K2 واطبعها بالترتيب."],

 ["default-message", "رسالة الدالة الافتراضية", 166, "عرّف helloFunction بمعامل message قيمته الافتراضية «مرحبًا». اطبع الرسالة داخل الدالة، ثم استدعها دون وسيط ومرة أخرى بالوسيط المسمى message وقيمته «مرحبًا من بايثون!»."],
 ["five-times", "دالة الضرب في خمسة", 166, "عرّف f(x) لتعيد خمسة أمثال x. اطبع ناتج استدعائها بالقيم 2 و5 و6 على الترتيب."],
 ["local-parameter", "تغيير معامل محلي", 167, "ابدأ بـ x=50. مرّره إلى func(x) واطبع قيمته داخلها قبل تغييره إلى 2 وبعده. بعد الاستدعاء اطبع قيمة x في البرنامج الرئيس."],
 ["global-variable", "تغيير قيمة عامة", 168, "ابدأ بـ x=50. عرّف func() مستخدمًا global x، واطبع القيمة داخل الدالة قبل تغييرها إلى 2 وبعده. استدع الدالة ثم اطبع قيمة x في البرنامج الرئيس."],

 ["profile-parameters", "وسائط الاسم والعمر", 164, "عرّف profileMessage(age,name) لتطبع الاسم والعمر، ثم استدعها بالعمر 15 والاسم ريم. يختبر المصحح نفس الدالة باسم وعمر آخرين."],
 ["maximum-return", "الإرجاع عند تساوي العددين", 165, "اكتب maximum(x,y) لتعيد العدد الأكبر، أو عبارة «الأرقام متساوية» عند التساوي. اطبع نتيجة استدعائها بالقيمتين 2 و3."],
 ["square-return", "إرجاع مربع العدد", 165, "عرّف squareRoot كما سُمّيت في الكتاب. أعد حاصل ضرب العدد في نفسه ثم اطبع نتيجة استدعائها بالقيمة 5."],
 ["local-total", "المجموع داخل الدالة وخارجها", 169, "ابدأ بـ total=0. عرّف sum بمعاملين يجمعان داخل المتغير المحلي total، واطبع المجموع وأعده. استدعها بالقيمتين 10 و20 ثم اطبع total خارجها."],

 ["outer-increment", "تغيير العداد بعد الحلقة الداخلية", 154, "ابدأ بقيمة a=4. كرر ما دامت a لا تتجاوز 12. داخل for اطبع a ثم i للقيم 0 و1 و2. زد a بثلاثة بعد اكتمال الحلقة الداخلية."],
 ["inner-increment", "أثر المسافة البادئة", 155, "انقل زيادة a بثلاثة إلى داخل for بعد طباعة a وi، ثم شغّل المثال وقارن الأزواج الناتجة بمثال الصفحة السابقة."],
 ["repeat-row", "تكرار رقم الصف", 158, "استخدم حلقتي for لطباعة خمسة صفوف. اطبع رقم كل صف بعدد مرات يساوي رقمه، بدءًا من 1، وافصل الأرقام بمسافات."],
 ["ascending-row", "زيادة أعمدة النمط", 158, "اطبع خمسة صفوف بحلقتي for. ابدأ كل صف بالعدد 1 وانتهِ برقمه مع ترك مسافة بين الأعداد."],
 ["star-rows", "مثلث النجوم", 159, "استخدم حلقتي for لطباعة نجمة واحدة في الصف الأول، ثم زد نجمة في كل صف حتى الصف الخامس."],
 ["trace-counters", "تتبّع قيم العدادات", 160, "ابدأ بـ x=2 وc=5. ما دام c موجبًا كرر i من 7 إلى 11 بخطوة 2، وزد x بثلاثة واطبع i وx. بعد الحلقة الداخلية أنقص c بثلاثة واطبع x وc كما في الكتاب."],
 ["count-pairs", "عدد الصفوف المطبوعة", 160, "استخدم حلقتي for لطباعة جميع الأزواج i وj. ابدأ العد من صفر وكرّر الحلقة الخارجية أربع مرات والداخلية ثماني مرات. تحقّق من عدد الصفوف الناتجة."],
 ["break-pairs", "التوقف عند تساوي العدّادين", 161, "كرّر i وj من صفر إلى اثنين بحلقتي for. أوقف الحلقة الداخلية عند تساويهما باستخدام break واطبع الزوج في الحالات السابقة للتساوي."],

 ['grades-count','حساب تكرار درجة',140,'أنشئ قائمة الدرجات 89 و88 و98 و95. أضف 88 مرة أخرى، واطبع القائمة ثم عدد مرات ظهور 88 باستخدام count.'],
 ['grades-clear','تفريغ قائمة الدرجات',141,'ابدأ بالدرجات 89 و88 و98 و95. أضف 100 واحذف 88 واطبع القائمة. أفرغها باستخدام clear ثم اطبعها مجددًا.'],
 ['fruit-order','ترتيب قائمة الفواكه',224,'ابدأ بـ apple وorange وbanana واطبع القائمة. احذف apple وأضف cherry واطبعها، ثم اطبعها بعد الفرز ومرة أخرى بعد عكس الترتيب.'],
 ['number-keys','مفاتيح قاموس الأعداد',226,'اربط الأعداد 1 و2 و3 بالكلمات One وTwo وThree. اطبع القاموس ومفاتيحه وقيمه، ثم أفرغه واطبعه.'],
 ['name-dict','قاموس الاسم',193,'خزّن الاسم الأول واسم العائلة في قاموس واطبعه. استخدم اسمًا تدريبيًا.'],
 ['contact-dict','قاموس الهاتف والاسم',193,'اقرأ رقم هاتف تجريبي ثم اسمًا افتراضيًا، وخزّنهما في قاموس واطبعهما.'],
 ['friends-dict','تعديل قاموس الأصدقاء',194,'أنشئ قاموسًا بأسماء أولى وأسماء عائلات لثلاث شخصيات افتراضية، ثم أضف رابعة، ثم أفرغ القاموس. اطبع القاموس بعد كل خطوة.'],
 ['marks-dict','مفاتيح قاموس المعدلات وقيمه',194,'أنشئ قاموسًا لخمسة أسماء افتراضية ومعدلاتها. اطبع المفاتيح والقيم، أضف اسمًا ومعدله ثم اطبع القيم الجديدة وأفرغ القاموس.'],
 ['families-list','إحصاء بيانات العوائل',200,'أنشئ القائمة المتداخلة Families بصفوف Hamad وJassem وIbrahem. أعداد الذكور والإناث بالترتيب (2،3) و(2،4) و(4،0). اعرض البيانات ثم اطبع مجموع الذكور ومجموع الإناث.'],
 ['riyadh-file','قراءة ملف الرياض',213,'أنشئ file.txt واكتب Riyadh ثم سطرًا جديدًا يحمل 2023. أعد فتح الملف للقراءة واطبع محتواه.'],
 ['profile-file','قراءة ملف وإلحاق عنوان',213,'أنشئ name.txt باسم تدريبي ثلاثي. اقرأ الاسم ثم ألحق عنوانًا افتراضيًا في سطر مستقل. استخدم بيانات مصطنعة.'],
 ['pass-fail-files','تصنيف نتائج الصف إلى ملفين',214,'أنشئ Names.txt وDegrees.txt ببيانات افتراضية، اسم ودرجة لكل سطر. ضمّن 49 و50 ودرجة أعلى منهما. اقرأ الملفين ببايثون، واكتب في Success.txt كل اسم ناجح ثم درجته في السطر نفسه، وفي Fails.txt اسم ودرجة كل من حصل على أقل من 50.'],
 ['weekly-temperature','متوسط حرارة يناير',214,'اكتب متوسطات الحرارة الأسبوعية لمدينة الرياض في temperature.txt، كل قيمة في سطر، ثم اقرأها واحسب المتوسط وألحقه في سطر أخير.'],
 ['grade-files','مشروع حساب الدرجات',215,'أنشئ ملفات math.txt وscience.txt وsocial.txt. اكتب ثلاث درجات تدريبية في كل ملف واقرأها في قوائم ثم اجمعها في قائمة متداخلة. اطبع المتوسط وعدد تكرارات الدرجة 19 واسم المادة ذات أعلى درجة.'],
 ['subject-list','تعديل قائمة المواد',147,'أنشئ Subject بالقيم Arabic وMath وSocial وBiology. اطبع العنصر الثالث ثم غيّره إلى English. عيّن العنصر الرابع إلى قيمة يكتبها المستخدم ثم اطبع القائمة.'],
 ['student-tuple','صف البيانات Info',147,'أنشئ صف بيانات Info من أربعة عناصر تمثل اسمًا تجريبيًا وصفًا وعمرًا ودرجة. اطبع الصف كاملًا ثم اطبع عناصره بالتتابع باستخدام for.'],
 ['nutrition-scale','تحويل القيم إلى حصة 30 جرامًا',180,'استورد nutrition.xlsx بقيم الحصة الأصلية 100 جرام. اضرب كل قيمة من B3 إلى K12 في 30/100 واحفظ المصنف بالاسم نفسه.'],
 ['nutrition-cell','تعديل قيمة خلية التغذية',179,'استورد مصنف التغذية المرافق للدرس. حمّله في بايثون واختر ورقة arabic ثم غيّر قيمة B1 إلى 30 جرام واحفظ المصنف داخل مساحة المعمل.'],
 ['nutrition-low','قراءة القيم المنخفضة',182,'استورد nutrition.xlsx، ثم اطبع جميع القيم الغذائية العددية الأصغر من ٢٥ في الجدول. استخدم نطاق بيانات الأغذية في الورقة arabic.'],
 ['nutrition-column','تصفية الأغذية حسب العمود الخامس',182,'استورد nutrition.xlsx واختر الورقة arabic. مرّ على الصفوف ٣ إلى ١٢ واطبع اسم الغذاء في العمود الأول عندما تقل قيمة العمود الخامس عن ٢.'],
 ['welcome-function','الترحيب باسم الطالب',171,'اكتب دالة ترحيب تستخدم الاسم الممرر إليها. اختبرها باسم خالد ثم عدّل البرنامج الرئيس ليقرأ اسم المستخدم ويعرض الترحيب بهذا الاسم.'],
 ['pass-function','نتيجة الطالب في أربع مواد',171,'اقرأ أربع درجات صحيحة من ١ إلى ٢٠ ومررها إلى دالة. اطبع «ناجح» إذا كان المتوسط أكبر من ١٢، و«غير ناجح» فيما عدا ذلك.'],
 ['hourglass','مشروع الساعة الرملية',183,'اقرأ حجم الساعة الرملية واستدع دالة ترسم هرمًا مقلوبًا يليه هرم صاعد. استخدم حلقات for ووسّط صفوف النجوم لتلتقي عند نجمة واحدة.'],
 ['signed-number','تحديد إشارة العدد بشرط متداخل',140,'اقرأ عددًا صحيحًا. اختبر الصفر أولًا ثم استخدم شرطًا داخل الفرع الآخر للطباعة: صفر أو سالب أو موجب.'],
 ['nested-grade','تقدير الاختبار من عشرين',141,'اقرأ الدرجة من 20. اطبع «راسب» حتى 10، وما فوق ذلك اطبع «ناجح» ثم في سطر ثانٍ C حتى 15، أو B حتى 17، أو A لما فوق ذلك. استخدم شرطًا داخل فرع النجاح.'],
 ['season-month','تحديد الفصل من رقم الشهر',142,'اقرأ رقم الشهر وتحقق أولًا من أنه بين 1 و12. اطبع «خطأ» لغير ذلك. داخل الفرع الصالح حدّد الفصل: الشتاء من ديسمبر إلى فبراير، والربيع من مارس إلى مايو، والصيف من يونيو إلى أغسطس، والخريف من سبتمبر إلى نوفمبر.'],
 ['basketball','اختيار فريق كرة السلة',143,'اقرأ الطول بالمتر والوزن بالكيلوغرام. اقبل الانضمام عندما يزيد الطول عن ١٫٨٠ ويقع الوزن بين ٨٥ و١٢٥. اطبع «مقبول» أو «غير مقبول». يرسم الطالب المخطط الانسيابي للمراجعة.'],
 ['times-table','جدول الضرب',161,'استخدم الحلقات لطباعة نواتج الضرب من ١ إلى ١٠ في عشرة صفوف، أو اطبع معادلة لكل ناتج.'],
 ['number-pattern','النمط العددي',162,'اطبع خمسة صفوف تبدأ بالأعداد ٥ ثم ٤ ثم ٣ ثم ٢ ثم ١، وينتهي كل صف بالعدد ١.'],
 ['average-function','دالة المتوسط',170,'أكمل find_average بحيث تستقبل ثلاثة أعداد وتعِيد متوسطها، ثم اطبع متوسط القيم الثلاث المدخلة.'],
 ['max-function','دالة العدد الأكبر',171,'عرّف دالة بثلاثة معاملات تعيد أكبر قيمة. يختبر المصحح الدالة بمدخلات مختلفة.'],
 ['weather-branch','تصنيف حرارة اليوم',137,'بعد رسم المخطط الانسيابي اكتب برنامجًا يقرأ درجة الحرارة ويطبع طقس بارد لما دون ١٥، وطقس حار لما فوق ٣٠، وطقس معتدل فيما بينهما شاملًا الطرفين. يراجع المعلم الرسم.'],
 ['absolute-branch','تتبّع تغيير إشارة العدد',127,'اقرأ عددًا صحيحًا في المتغيّر a. إذا كان سالبًا فاضربه في ‎−1، ثم اطبع a خارج الشرط. جرّب ‎−7 كما في الكتاب، ثم صفرًا وعددًا موجبًا.'],
 ['largest-three','أكبر ثلاثة أعداد',128,'اختبر المقطع الشرطي في الكتاب بالمدخلات ٥، ١٢، ٩، ثم غيّر موضع العدد الأكبر وتحقق من الناتج. اشرح وظيفة المقطع للمعلم.'],
 ['grade-band','تصنيف درجة من عشر',134,'اقرأ درجة صحيحة. اطبع «درجة غير صالحة» خارج 0–10، و«ممتاز» من 8، و«جيد جدًا» من 5 إلى 7، و«اجتهد أكثر» فيما دون ذلك ضمن المجال.'],
 ['trace-print-loops','تشغيل حلقات العد الثلاث',151,'اكتب ثلاث حلقات متتالية واطبع قيمة العداد داخل كل منها. استخدم range(0,5,3) ثم range(10,1,-2)، ثم while تبدأ من 5 وتطرح واحدًا ما دام العداد أكبر من 1. قارن عدد أسطر كل جزء بتوقعك.'],
 ['zero-loop','قراءة الأعداد حتى الصفر',147,'اقرأ أعدادًا صحيحة بحلقة while واطبع كل عدد حتى يصل صفر. عند الصفر اطبع «نهاية الحلقة» واخرج دون طباعة الصفر.'],
 ['validate-mark','التحقق من درجة الطالب',148,'اقرأ درجة صحيحة. كرر الطلب بحلقة while مع رسالة «درجة غير صالحة» لكل قيمة خارج 0–20. اطبع «درجتك هي» والدرجة المقبولة.'],
 ['stop-word','إيقاف الحلقة بكلمة',150,'اقرأ كلمات داخل حلقة while. اطبع «اكتب كلمة مختلفة» بعد كل كلمة، وعند إدخال «إيقاف» اطبع «لقد استخدمت عبارة الإيقاف» وأنهِ الحلقة باستخدام break.'],
 ['logic-results','نتائج المعاملات المنطقية',120,'اقرأ a ثم b ثم c. جرب القيم 2 و5 و10. احسب واطبع بالترتيب: x = a>b and b>c، ثم y = (a+b)<c or (b+c)<a، ثم z = not(a>0 or b<0).'],
 ['three-operations','الجمع والطرح والضرب',121,'اقرأ عددين واطبع مجموعهما ثم فرق الأول عن الثاني ثم حاصل ضربهما.'],
 ['negative-for','عرض الأعداد السالبة',152,'اعرض الأعداد الصحيحة من −١٠ إلى −١ باستخدام حلقة for.'],
 ['descending-five','العد التنازلي بالخمسات',152,'اطبع الأعداد من ١٠٠ إلى صفر بفاصل خمسة.'],
 ['seven-while','مضاعفات السبعة',152,'استخدم while لعرض أول ثلاثة عشر مضاعفًا موجبًا للعدد سبعة.'],
 ['sum-through','مجموع الأعداد حتى حد معين',152,'اقرأ عددًا صحيحًا موجبًا واحسب مجموع الأعداد من واحد إلى ذلك العدد ثم اطبع الناتج.'],
 ['turtle-rectangle','رسم مستطيل بالسلحفاة',155,'أنشئ سلحفاة وارسم مستطيلًا مغلقًا له طول وعرض مختلفان. استخدم أوامر الحركة والدوران ثم شغّل الرسم.'],
 ['literal-groups','تصنيف القيم في بايثون',174,'صنّف قيم ص174 في ثلاث قوائم. سمّ قائمة الأعداد الصحيحة integers، والعشرية decimals، والنصوص strings. احتفظ بعلامات الاقتباس عند كتابة القيم النصية، وجرّب طباعة القوائم.'],
 ['green-smile','رسم الوجه المبتسم',175,'ارسم وجهًا أخضر بدائرة نصف قطرها 100، وعينين سوداويين بنصف قطر 15 عند البدء من (−40،100) و(40،100). ارفع القلم بين الأجزاء وارسم الابتسامة من (−40،60) بقوس نصف دائري نصف قطره 40.'],
 ['robot-face-turtle','رسم وجه بالأشكال الهندسية',160,'ارسم إطارًا مربعًا، وعينين دائريتين منفصلتين داخل النصف العلوي، وأنفًا بخط رأسي وفمًا مستطيلًا أسفل الأنف. ارفع القلم عند الانتقال بين الأجزاء. اختر أبعادك بنفسك.'],
 ['turtle-free','رسم هندسي من اختيارك',160,'أنشئ شكلًا خاصًا بك يجمع الحركة والدوران. اجعل الرسم يتضمن خطين على الأقل في اتجاهين مختلفين.'],
 ['math-expressions','من التعبير الرياضي إلى بايثون',150,'اقرأ نصف القطر R ثم x باستخدام input. اكتب التعبيرات الثلاثة من تدريب 2 في ص150 واطبع نتائجها بالترتيب في ثلاثة أسطر. استخدم math.pi أو 3.14159، وانتبه إلى الأسس والمقامات.'],
 ['driving-age-code','تنفيذ قرار العمر',128,'حوّل مخطط العمر إلى برنامج يقرأ العمر ويطبع YES عند 18 فأكثر أو NO إذا كان أقل. جرّب القيمتين 17 و18.'],
 ['arithmetic-trace','تتبّع قيم المتغيرات الخمسة',150,'ابدأ بقيمتي a=15 وb=5. اكتب العمليات الثلاث في تدريب 1 ص150 لتحسب c ثم d ثم e. اطبع e واختبر أثر تغيير القيم الابتدائية.'],
 ['reassign-before-sum','تتبّع الإسناد قبل الجمع',172,'ابدأ بالقيمتين x=20 وy=30. انسخ y إلى x ثم x إلى y. اجمعهما في Total واطبع المجموع.'],
 ['three-integer-inputs','جمع ثلاثة مدخلات عددية',173,'اقرأ ثلاثة أعداد صحيحة من المستخدم في x وy وn، واحسب مجموعها في Total ثم اطبعه. جرّب أعدادًا سالبة أيضًا.'],
 ['trace-grade-sum','تتبّع جمع قيمتين',139,'احفظ 20 في x و30 في y. اجمع المتغيرين في Total ثم اطبع النتيجة في جملة توضّح أنها مجموعهما. جرّب تعديل العددين.'],
 ['math-mark','متغير درجة الرياضيات',139,'ضع درجة تدريبية في myGrade ثم اطبع قيمتها.'],
 ['day-weather','اليوم ودرجة الحرارة',145,'اقرأ اليوم ودرجة الحرارة باستخدام input ثم اطبعهما في رسالة توضح اليوم ودرجة الحرارة.'],
 ['triathlon-average','متوسط نقاط السباق الثلاثي',148,'اقرأ اسم الرياضي ورقمه ثم نتائج السباحة والدراجات والجري كأعداد عشرية. اطبع اسم الرياضي ومتوسط النتائج الثلاث.'],
 ['labelled-square','مربع يحمل نصًا',157,'ارسم مربعًا واكتب «هذا مربع» داخله أو عند حدّه كما في صورة الكتاب.'],
 ['figure-turtle','رسم شخص بالسلحفاة',158,'ارسم الرأس والعينين والفم ثم الجذع والذراعين والساقين كما في الكتاب. استدعِ penup() قبل الانتقال دون رسم.'],
 ['triangle-100','مثلث متطابق الأضلاع',156,'ارسم مثلثًا مغلقًا طول كل ضلع فيه 100 باستخدام السلحفاة.'],
 ['circle-50','دائرة بالسلحفاة',156,'ارسم دائرة واحدة نصف قطرها 50 باستخدام أمر circle.'],
 ['sum-inputs','مجموع عددين',145,'اقرأ عددين صحيحين باستخدام input ثم اطبع مجموعهما.'],
 ['sales-average','متوسط مبيعات أربعة أيام',151,'اقرأ أربع كميات ثم احسب متوسطها واطبعه.'],
 ['marks-average','متوسط درجات ثلاث مواد',151,'اقرأ ثلاث درجات ثم اطبع المتوسط الحسابي.'],
 ['device-payments','مشروع أقساط الجهاز',161,'اقرأ سعري الجهاز والملحقات، ثم اطبع المجموع والدفعة المقدمة (٣٠٪) وقيمة كل قسط من الأقساط الستة.']
].map(([id,title,page,instructions])=>({id,title,page,instructions}));
export const initial=task=>({name:'main.py',source:(task?.id||task)==='canvas-final-square'?rectangleExercise:'',stdin:'',...seedText(task)});
const cases={'triathlon-average':[['نورة',17,12.5,18.25,20.25],['عمر',53,30.5,15,20.5]],'math-mark':[[],[]],'day-weather':[['الأحد',26],['الثلاثاء',17]],'sum-inputs':[[4,9],[22,-5]],'sales-average':[[2,4,9,5],[72,12,13,1]],'marks-average':[[70,90,80],[30,33,51]],'device-payments':[[400,200],[2000,400]]};
export function grade(s,id){
 if(id==='color-list-trace'){
  try{
   const run=replay(s.source,[]);
   const expected=[[['red','orange','green','blue','white']],['orange'],['white'],['blue'],['red','white'],['red','red'],[['green','orange','blue','red','white']],[['white','red','blue','red','white']]];
   const checks=expected.map((row,i)=>JSON.stringify(row)===JSON.stringify(run.lines[i]));
   checks.push(['index','index-negative','set-index'].every(op=>run.trace.has(op)));
   return {score:Math.round(100*checks.filter(Boolean).length/checks.length),feedback:'راجع المخرجات بالتتابع، وراقب أثر الإسناد في الفهرس التالي.'};
  }catch{return {score:0,feedback:'تحقق من تعريف قائمة الألوان وصحة الفهارس.'};}
 }
 if(id==='math-expressions'){
  const correct=[true,true,true];
  for(const [radius,x] of [[2,3],[5,2],[4,8]]){
   try{
    const run=replay(s?.source,[radius,x]);
    const expected=[Math.PI*radius**2,20/(7-x),(5*x**3+7*x**2+8)/(8*x-6)];
    expected.forEach((value,i)=>{
     const row=run.lines[i];
     correct[i]&&=run.consumed===2&&row?.length===1&&typeof row[0]==='number'&&Math.abs(row[0]-value)<0.0001;
    });
   }catch{return {score:0,feedback:'تحقق من المدخلين والأقواس ثم شغّل المقطع.'};}
  }
  return {score:Math.round(100*correct.filter(Boolean).length/3),feedback:correct.map((ok,i)=>(i+1)+(ok?' ✓':' ✗')).join('، ')};
 }
 if(id==='driving-age-code'){
  const ages=[15,17,18,22];
  const passed=ages.filter(age=>{
   try{
    const run=replay(s?.source,[age]);
    return run.consumed===1&&run.trace.has('if')&&run.lines.at(-1)?.join(' ').trim().toUpperCase()===(age>=18?'YES':'NO');
   }catch{return false;}
  });
  return {score:100*passed.length/ages.length,feedback:'اختُبر قرار البرنامج قبل الحد وعنده وبعده.'};
 }
 if(id==='reassign-before-sum'){
  try{
   const run=replay(s.source,[]);
   const assignments=s.source.split(/\r?\n/).map(line=>line.split('#')[0].replace(/\s/g,'')).filter(Boolean);
   let cursor=-1;
   const ordered=['x=20','y=30','x=y','y=x'].every(step=>{
    cursor=assignments.indexOf(step,cursor+1);return cursor>=0;
   });
   const checks=[ordered,run.vars.get('x')===30&&run.vars.get('y')===30,run.vars.get('Total')===60&&run.lines.at(-1)?.includes(60)];
   return {score:Math.round(100*checks.filter(Boolean).length/3),feedback:'راجع ترتيب الإسناد وقيمتي المتغيرين قبل طباعة المجموع.'};
  }catch{return {score:0,feedback:'راجع أوامر الإسناد والطباعة.'};}
 }
 if(id==='three-integer-inputs'){
  const inputs=[[2,3,4],[-6,1,0],[14,-5,3]];
  const passed=inputs.filter(values=>{
   try{
    const run=replay(s.source,values),total=values.reduce((a,b)=>a+b);
    return run.consumed===3&&['x','y','n'].every((key,i)=>run.vars.get(key)===values[i])&&run.vars.get('Total')===total&&run.lines.at(-1)?.includes(total);
   }catch{return false;}
  });
  return {score:Math.round(100*passed.length/inputs.length),feedback:'اختُبر إدخال الأعداد الثلاثة وجمعها وطباعتها بقيم مختلفة.'};
 }
 if(id==='trace-grade-sum'){
  try{
   const run=replay(s?.source,[]),v=run.vars,row=run.lines.at(-1)||[];
   const checks=[v.get('x')===20&&v.get('y')===30,v.get('Total')===50,row.some(item=>item===50)&&row.some(item=>typeof item==='string'&&item.trim())];
   return {score:Math.round(100*checks.filter(Boolean).length/3),feedback:'راجع قيم المتغيرات والنتيجة المطبوعة مع وصفها.'};
  }catch{return {score:0,feedback:'شغّل المقطع بعد تصحيح الإسناد والطباعة.'};}
 }
 if(id==='arithmetic-trace'){
  try{
   const run=replay(s.source,[]);
   const expected={a:15,b:5,c:5,d:5,e:20};
   const matched=Object.entries(expected).filter(([key,value])=>run.vars.get(key)===value).length;
   return {score:Math.round(100*(matched+Number(run.lines.at(-1)?.[0]===20))/6),feedback:'تُفحص قيم المتغيرات الخمسة والنتيجة المطبوعة.'};
  }catch{return {score:0,feedback:'راجع ترتيب الإسناد والأقواس ثم شغّل المقطع.'};}
 }
 if(id==='trace-print-loops'){
  try{
   const run=replay(s?.source,[]),values=run.lines.map(row=>row.length===1?row[0]:null);
   const expected=[0,3,10,8,6,4,2,5,4,3,2];
   const ok=values.length===expected.length&&values.every((v,i)=>v===expected[i]);
   const checks=[run.trace.has('for')&&values[0]===0&&values[1]===3,run.trace.has('for')&&expected.slice(2,7).every((v,i)=>values[i+2]===v),run.trace.has('while')&&ok];
   return {score:Math.round(100*checks.filter(Boolean).length/3),feedback:'افحص تسلسل القيم في الحلقتين for ثم الحلقة while.'};
  }catch{return {score:0,feedback:'أكمل الحلقات ثم شغّل البرنامج.'};}
 }
 if(id==='absolute-branch'){
  const passed=[-7,0,12,-3].filter(value=>{
   try{
    const run=replay(s?.source,[value]);
    return run.consumed===1&&run.trace.has('if')&&run.lines.length===1&&run.lines[0].length===1&&run.lines[0][0]===Math.abs(value);
   }catch{return false;}
  });
  return {score:25*passed.length,feedback:'اجتاز البرنامج '+passed.length+' من أربع حالات. تحقق من قراءة المدخل وموضع الطباعة خارج الشرط.'};
 }
 const file=gradeTextTask(s,id);if(file)return file;
 const dictionary=gradeDictionary(s?.source,id);if(dictionary)return dictionary;
 const tk=gradeTk(s,id);if(tk)return tk;
 const sequence=ninthSequences.find(t=>t.id===id);if(sequence)return gradeSequence(s?.source,sequence);
 if(['trace-six-three','branch-diagram','five-trace','sequence-diagram'].includes(id)){
  const cases=id==='trace-six-three'?[[[6,3],[[9,3,6],[3,0,3]]]]:
   id==='branch-diagram'?[[5,12],[12,5],[6,1],[1,6],[4,4]].map(([x,y])=>{
    const changeX=x>y?x-y>5:y-x<=5;
    return [[x,y],[changeX?[x+y,y]:[x,x+y]]];
   }):id==='five-trace'?[[15,15,15,15,15],[1,2,3,4,5],[-2,4,1,0,3]].map(inputs=>{
    const total=inputs.reduce((a,b)=>a+b,0);return [inputs,[[total,inputs.at(-1),total/5]]];
   }):[[1,0],[2,1],[3,1],[7,8],[10,34]].map(([n,value])=>[[n],[[value]]]);
  const passed=cases.filter(([inputs,expected])=>{
   try{
    const run=replay(s.source,inputs);
    const output=run.lines.filter(row=>row.some(v=>typeof v==='number'));
    if(run.consumed!==inputs.length||!run.trace.has('if')||JSON.stringify(output)!==JSON.stringify(expected))return false;
    if(id==='five-trace')return run.trace.has('for');
    if(id==='trace-six-three')return ['x','y','z'].every((key,i)=>run.vars.get(key)===[3,0,3][i]);
    return true;
   }catch{return false}
  });
  return {score:Math.round(100*passed.length/cases.length),feedback:'طابق البرنامج '+passed.length+' من '+cases.length+' حالات. راجع ترتيب النتائج ومسار الشرط في الكتاب.'};
 }
 if(['default-message','five-times','local-parameter','global-variable'].includes(id)){
  try{
   const source=s.source,base=replay(source,[]);
   const messages=lines=>lines.map(parts=>parts.join(' ').trim().replace(/[\u064b-\u065f]/g,'').replace(/！/g,'!'));
   const numbers=lines=>lines.map(parts=>parts.join(' ').match(/-?\d+(?:\.\d+)?/g)?.map(Number)).map(values=>values?.length===1?values[0]:null);
   const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
   const run=extra=>replay(source+'\n'+extra,[]);
   let checks;
   if(id==='default-message'){
    const output=messages(base.lines);
    checks=[base.trace.has('call:helloFunction')&&same(output,['مرحبا','مرحبا من بايثون!']),
     messages(run('helloFunction()').lines).at(-1)==='مرحبا',
     messages(run('helloFunction(message="رسالة اختبار")').lines).at(-1)==='رسالة اختبار',
     messages(run('helloFunction("رسالة ثانية")').lines).at(-1)==='رسالة ثانية'];
   }else if(id==='five-times'){
    checks=[base.trace.has('call:f')&&same(numbers(base.lines),[10,25,30]),
     ...[-3,0,2.5].map(n=>run('print(f('+n+'))').lines.at(-1)?.[0]===5*n)];
   }else{
    const local=id==='local-parameter',call=local?'func(x)':'func()';
    checks=[base.trace.has('call:func')&&same(numbers(base.lines),[50,2,local?50:2]),
     ...[17,-6,0].map(n=>{
      const probe=run('x='+n+'\n'+call+'\nprint(x)');
      return same(numbers(probe.lines.slice(base.lines.length)),[n,2,local?n:2])&&probe.vars.get('x')===(local?n:2);
     })];
   }
   return {score:25*checks.filter(Boolean).length,feedback:'تُفحص مخرجات المثال، ثم تُستدعى الدالة بقيم إضافية للتحقق من سلوكها.'};
  }catch{return {score:0,feedback:'راجع تعريف الدالة ووسائطها ونطاق المتغير ثم أعد التشغيل.'};}
 }
 if(['profile-parameters','maximum-return','square-return','local-total'].includes(id)){
  const trials=id==='maximum-return'?[[2,3,3],[7,2,7],[-1,-1,'الأرقام متساوية']]:
   id==='square-return'?[[5,25],[-3,9],[0,0]]:
   id==='local-total'?[[10,20,30],[-4,2,-2],[0,8,8]]:[[15,'ريم'],[12,'سالم'],[17,'نورة']];
  const name={'maximum-return':'maximum','square-return':'squareRoot','local-total':'sum','profile-parameters':'profileMessage'}[id];
  try{
   const baseline=replay(s.source,[]);
   const shows=(args,value)=>args?.some(v=>String(v).split(/[^\p{L}\p{N}-]+/u).includes(String(value)));
   const demo=baseline.trace.has('call:'+name)&&(id==='local-total'?shows(baseline.lines.at(-2),30)&&shows(baseline.lines.at(-1),0):
    id==='profile-parameters'?shows(baseline.lines.at(-1),'ريم')&&shows(baseline.lines.at(-1),15):
    shows(baseline.lines.at(-1),id==='square-return'?25:3));
   let passed=0;
   for(const trial of trials){
    const args=id==='profile-parameters'?trial:trial.slice(0,-1);
    const invoke=name+'('+args.map(v=>JSON.stringify(v)).join(',')+')';
    const run=replay(s.source+'\n'+(id==='profile-parameters'?invoke:'print('+invoke+')'),[]);
    const result=run.lines.at(-1);
    if(id==='profile-parameters'?run.lines.length>baseline.lines.length&&args.every(v=>shows(result,v)):
     result?.length===1&&String(result[0]).replace(/[.。]$/,'')===String(trial.at(-1))&&
     (id!=='local-total'||run.vars.get('total')===0&&shows(run.lines.at(-2),trial.at(-1))))passed++;
   }
   return {score:25*(Number(demo)+passed),feedback:'تُفحص نتيجة المثال ثم تُستدعى الدالة بوسائط مختلفة للتحقق من سلوكها.'};
  }catch{return {score:0,feedback:'تحقق من اسم الدالة وعدد معاملاتها وشغّل المثال مجددًا.'};}
 }
 if(Object.hasOwn(loopExamples,id)){
  const expected=loopExamples[id];
  try{
   const run=replay(s?.source,[]);
   const rows=run.output.trim().split(/\r?\n/).map(line=>{
    let value=line.trim();
    if(id==='outer-increment'||id==='inner-increment')value=value.replace(/^a\s*=\s*/,'').replace(/\s+i\s*=\s*/,' ');
    if(id==='star-rows')return [...value.replace(/\s/g,'')];
    return value.split(/\s+/);
   });
   const matched=expected.filter((row,i)=>row.join(' ')===rows[i]?.join(' ')).length;
   const structure=run.trace.has('nested-for')&&(id!=='break-pairs'||run.trace.has('break'));
   return {score:Math.round(100*matched/Math.max(rows.length,expected.length)*(structure?1:0.5)),
    feedback:'طابقت '+matched+' من '+expected.length+' صفوف متوقعة. '+(structure?'':'راجع تركيب الحلقتين والأمر المطلوب.')};
  }catch{return {score:0,feedback:'راجع المسافات البادئة وحدود الحلقات ثم شغّل البرنامج.'};}
 }
 if(['grade-band','zero-loop','validate-mark'].includes(id)){
  const trials=id==='grade-band'?[-1,0,4,5,7,8,10,11].map(n=>[n]):
   id==='zero-loop'?[[0],[-2,0],[5,6,10,0]]:[[0],[20],[67,18],[-1,21,7]];
  const normalize=value=>String(value).normalize('NFKC').replace(/[\u064b-\u065f]/g,'').replace(/[.:،!]+$/,'').trim();
  const passed=trials.filter(inputs=>{
   try{
    const run=replay(s?.source,[...inputs,99]);
    if(run.consumed!==inputs.length)return false;
    const lines=run.lines.map(parts=>normalize(parts.join(' ')));
    const last=inputs.at(-1);
    if(id==='grade-band')return run.trace.has('if')&&lines.at(-1)===(last<0||last>10?'درجة غير صالحة':last>=8?'ممتاز':last>=5?'جيد جدا':'اجتهد أكثر');
    if(!run.trace.has('while')||lines.length!==inputs.length)return false;
    if(id==='zero-loop')return lines.at(-1)==='نهاية الحلقة'&&inputs.slice(0,-1).every((v,i)=>lines[i]===String(v));
    return lines.slice(0,-1).every(v=>v.includes('درجة غير صالحة'))&&
     lines.at(-1).replace(/[:\s]+/g,' ')==='درجتك هي '+last;
   }catch{return false}
  });
  return {score:Math.round(100*passed.length/trials.length),feedback:'تُفحص الرسالة والقيم المطبوعة عند حدود المجال ومع مدخلات متتابعة.'};
 }
 if(id==='stop-word'){
  const trials=[[],['سيارة'],['دراجة','إيقاف ','طائرة']];
  const passed=trials.filter(words=>{
   try{
    const run=replay(s?.source,[...words,'إيقاف','اختبار ما بعد الإيقاف']);
    const printed=run.lines.map(parts=>parts.join(' ').trim().replace(/[.!؟]$/,'').trim());
    return run.trace.has('while')&&run.trace.has('break')&&run.consumed===words.length+1&&
     printed.length===words.length+1&&printed.slice(0,-1).every(line=>line==='اكتب كلمة مختلفة')&&
     printed.at(-1)==='لقد استخدمت عبارة الإيقاف';
   }catch{return false}
  });
  return {score:Math.round(100*passed.length/trials.length),feedback:'يتحقق المصحح من الرسائل وتوقف الحلقة فور إدخال كلمة الإيقاف المطابقة.'};
 }
 if(id==='logic-results'){
  const checks=[true,true,true];
  for(const inputs of [[2,5,10],[9,4,1],[-1,2,0],[1,-3,-4]]){
   const [a,b,c]=inputs,expected=[a>b&&b>c,a+b<c||b+c<a,!(a>0||b<0)];
   try{
    const run=replay(s?.source,inputs),out=run.lines.flat();
    expected.forEach((v,i)=>{checks[i]&&=run.consumed===3&&out.length===3&&out[i]===v});
   }catch{checks.fill(false);break}
  }
  return {score:Math.round(100*checks.filter(Boolean).length/3),feedback:checks.every(Boolean)?'صحت النتائج مع عدة مجموعات.':'راجع قيم '+['x','y','z'].filter((_,i)=>!checks[i]).join('، ')};
 }
 if(id==='grades-count'||id==='grades-clear'){
  try{
   const run=replay(s.source,[]),count=id==='grades-count';
   const required=count?['append','count']:['append','remove','clear'];
   const expected=count?[[89,88,98,95,88],2]:[[89,98,95,100],[]];
   const output=run.lines.map(args=>args.at(-1));
   const checks=[...required.map(method=>run.trace.has('list.'+method)),...expected.map((value,i)=>JSON.stringify(value)===JSON.stringify(output[i]))];
   return {score:Math.round(100*checks.filter(Boolean).length/checks.length),feedback:'تُراجع عمليات القائمة والقيم المطبوعة قبل التغيير وبعده.'};
  }catch{return {score:0,feedback:'راجع عمليات القائمة ثم شغّل البرنامج.'};}
 }
 if(id==='fruit-order'||id==='number-keys'){
  const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  try{
   const printed=replay(s.source,[]).lines.map(args=>args[0]);
   const keys=[1,2,3],words=['One','Two','Three'];
   const checks=id==='fruit-order'?
    [['apple','orange','banana'],['orange','banana','cherry'],['banana','cherry','orange'],['orange','cherry','banana']].map((v,i)=>same(v,printed[i])):
    [printed[0] instanceof Map&&keys.every((k,i)=>printed[0].get(k)===words[i])&&printed[0].size===3,same(printed[1],keys),same(printed[2],words),printed[3] instanceof Map&&printed[3].size===0];
   return {score:25*checks.filter(Boolean).length,feedback:'تُفحص المخرجات بعد كل عملية بالترتيب.'};
  }catch{return {score:0,feedback:'راجع عمليات تعديل البيانات وطباعتها.'};}
 }
 if(['name-dict','contact-dict','friends-dict','marks-dict','families-list'].includes(id)){
  const inputs=id==='contact-dict'?['5550102','ريم']:[];
  const checks=[];
  try{
   const r=replay(s.source,inputs),printed=r.lines.flat(),dicts=printed.filter(v=>v instanceof Map);
   const final=[...r.vars.values()].filter(v=>v instanceof Map);
   const words=v=>typeof v==='string'&&v.trim().length>0;
   if(id==='name-dict'){
    checks.push(dicts.some(d=>d.size===1&&[...d].every(([k,v])=>words(k)&&words(v))||d.size===2&&[...d.values()].every(words)));
   }else if(id==='contact-dict'){
    const hasContact=d=>inputs.every(x=>[...d.keys(),...d.values()].some(v=>String(v)===x));
    checks.push(r.consumed===2,final.some(hasContact),dicts.some(hasContact)||inputs.every(x=>printed.some(v=>String(v)===x)));
   }else if(id==='friends-dict'){
    const [first,next,end]=dicts;
    checks.push(first?.size===3&&[...first].every(([k,v])=>words(k)&&words(v)),next?.size===4&&first?.size===3&&[...first].every(([k,v])=>next.get(k)===v),end?.size===0&&final.some(d=>!d.size));
   }else if(id==='marks-dict'){
    const lists=printed.filter(Array.isArray),[keys,before,after]=lists;
    checks.push(keys?.length===5&&keys.every(words)&&new Set(keys).size===5,before?.length===5&&before.every(Number.isFinite),after?.length===6&&after.every(Number.isFinite)&&before?.every((v,i)=>after[i]===v),final.some(d=>!d.size));
   }else{
    const expected=[['Hamad',2,3],['Jassem',2,4],['Ibrahem',4,0]];
    const shown=printed.flat(2).map(String);
    checks.push(JSON.stringify(r.vars.get('Families'))===JSON.stringify(expected),expected.flat().every((v,i)=>shown[i]===String(v)),shown.slice(9).join(' ').match(/\b8\b/)!=null&&shown.slice(9).join(' ').match(/\b7\b/)!=null);
   }
  }catch{return {score:0,feedback:'تحقق من تشغيل البرنامج. يستطيع المعلم مراجعة الحلول البديلة.'};}
  return {score:Math.round(100*checks.filter(Boolean).length/checks.length),feedback:'راجع البيانات المطبوعة وترتيب الخطوات في النشاط.'};
 }
 if(id==='pass-fail-files'){
  const files=s?.textFiles||{},run=s?.fileRun;
  const lines=name=>String(files[name]??'').trim().split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
  const names=lines('Names.txt'),marks=lines('Degrees.txt').map(Number);
  const valid=names.length>=3&&names.length===marks.length&&new Set(names).size===names.length&&marks.every(n=>Number.isFinite(n)&&n>=0&&n<=100)&&marks.includes(49)&&marks.includes(50)&&marks.some(n=>n>50);
  const fresh=run&&run.source===s.source;
  const read=fresh&&['Names.txt','Degrees.txt'].every(file=>run.read?.includes(file));
  const matches=(file,passed)=>{
   if(!valid||!read||!run.opened?.some(([name,mode])=>name===file&&/^[wa]/.test(mode)))return false;
   const expected=names.map((name,i)=>[name,marks[i]]).filter(([,mark])=>(mark>=50)===passed);
   const actual=lines(file);
   return actual.length===expected.length&&expected.every(([name,mark])=>actual.some(line=>{
    const match=/^(.*?)\s+([0-9]+(?:\.\d+)?)$/.exec(line);
    return match&&match[1].trim()===name&&Number(match[2])===mark;
   }));
  };
  const checks=[valid,read,matches('Success.txt',true),matches('Fails.txt',false)];
  return {score:25*checks.filter(Boolean).length,feedback:'يفحص المعمل تطابق الأسماء والدرجات مع سجلات المصدر، واحتساب الدرجة 50 ضمن النجاح.'};
 }
 if(['riyadh-file','profile-file','weekly-temperature','grade-files'].includes(id)){
  const files=s?.textFiles||{},run=s?.fileRun,read=Array.isArray(run?.read)&&run.source===s.source?run.read:[];
  const values=v=>String(v??'').trim().split(/\s+/).map(Number);
  const checks=[];
  if(id==='riyadh-file'){
   const text=String(files['file.txt']??'').trim();checks.push(/^Riyadh\n\s*2023$/.test(text),read.includes('file.txt')&&run.output.includes(text)&&text.length>0);
  }else if(id==='profile-file'){
   const lines=String(files['name.txt']||'').trim().split(/\r?\n/);
   checks.push(lines[0].trim().split(/\s+/).length>=3,read.includes('name.txt'),lines.slice(1).some(l=>l.trim().length>=3)&&/["']a[t]?["']/.test(s.source));
  }else if(id==='weekly-temperature'){
   const numbers=values(files['temperature.txt']),weeks=numbers.slice(0,-1),avg=weeks.reduce((a,b)=>a+b,0)/weeks.length;
   checks.push(weeks.length>=4&&weeks.length<=5&&weeks.every(Number.isFinite),read.includes('temperature.txt'),weeks.length>=4&&Math.abs(avg-numbers.at(-1))<0.011);
  }else{
   const subjects=[['math.txt','الرياضيات'],['science.txt','العلوم'],['social.txt','الاجتماعيات']],rows=subjects.map(([name])=>values(files[name])),valid=rows.every(r=>r.length===3&&r.every(Number.isFinite)),numbers=rows.flat(),out=String(run?.output||''),observed=(out.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);
   const allRead=subjects.every(([name])=>read.includes(name));checks.push(valid,allRead);
   checks.push(valid&&allRead&&observed.some(n=>Math.abs(n-numbers.reduce((a,b)=>a+b,0)/9)<.011),valid&&allRead&&observed.includes(numbers.filter(n=>n===19).length),valid&&allRead&&subjects.some(([key,label],i)=>Math.max(...rows[i])===Math.max(...numbers)&&(out.includes(label)||out.toLowerCase().includes(key.split('.')[0]))));
  }
  return {score:Math.round(100*checks.filter(Boolean).length/checks.length),feedback:checks.every(Boolean)?'تطابقت الملفات والنتائج مع معايير النشاط.':'راجع أسماء الملفات ومحتواها ثم شغّل أحدث نسخة.'};
 }
 if(id==='subject-list'||id==='student-tuple'){
  const checks=[];
  try{
   if(id==='subject-list'){
    for(const input of ['Physics','History']){
     const r=replay(s.source,[input]),wanted=['Arabic','Math','English',input],same=v=>JSON.stringify(v)===JSON.stringify(wanted);
     checks.push(r.lines[0]?.[0]==='Social',r.consumed===1&&same(r.vars.get('Subject'))&&same(r.lines.at(-1)?.[0]));
    }
   }else{
    const r=replay(s.source,[]),info=r.vars.get('Info');
    checks.push(Array.isArray(info)&&Object.isFrozen(info)&&info.length===4,Array.isArray(info)&&JSON.stringify(r.lines[0]?.[0])===JSON.stringify(info),r.trace.has('for')&&Array.isArray(info)&&JSON.stringify(r.lines.slice(1).map(a=>a[0]))===JSON.stringify(info));
   }
  }catch{return {score:0,feedback:'تحقق من الفهارس والإدخال وصيغة القائمة أو صف البيانات.'};}
  return {score:Math.round(100*checks.filter(Boolean).length/checks.length),feedback:checks.every(Boolean)?'طابقت البيانات والمخرجات المطلوب.':'راجع نوع البيانات وترتيب المخرجات.'};
 }
 const nutritionRanges={
  'milk-energy':[3,3,'C'],'milk-row':[3,3,'CDEFGHIJK'],'energy-column':[3,12,'C'],
  'three-food-rows':[3,5,'ABCDEFGHIJK'],'nutrition-headings':[2,2,'ABCDEFGHIJK']
 };
 if(Object.hasOwn(nutritionRanges,id)||['nutrition-scale','nutrition-cell','nutrition-low','nutrition-column'].includes(id)){
  const rows=s?.books?.['nutrition.xlsx'],cells=Array.isArray(rows)?rows.find(row=>row?.[0]==='arabic')?.[1]:null;
  if(!cells)return {score:0,feedback:'استورد ملف التغذية الأصلي nutrition.xlsx وراجع وجود ورقة arabic.'};
  const ran=s?.bookRun?.source===s?.source&&/\bimport\s+openpyxl\b|\bfrom\s+openpyxl\b/.test(s?.source);
  const normal=v=>String(v??'').trim().replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/\s+/g,' ');
  let ok=false;
  if(id==='nutrition-scale'){
   const original=s.nutritionOriginal;
   if(!original)return {score:0,feedback:'أعد استيراد المصنف الأصلي حتى يمكن مقارنة القيم قبل التحويل وبعده.'};
   const saved=ran&&s.bookRun?.savedBooks?.includes('nutrition.xlsx');
   let matches=0;
   for(let row=3;row<=12;row++)for(const col of 'BCDEFGHIJK'){
    const key=col+row,before=original[key],after=cells[key],target=Number(before)*0.3;
    if(before!=null&&String(before).trim()!==''&&Number.isFinite(target)&&typeof after==='number'&&Math.abs(after-target)<=1e-8*Math.max(1,Math.abs(target)))matches++;
   }
   return {score:saved?matches:0,feedback:saved?'طابقت '+matches+' من 100 خلية قيمة الحصة الجديدة.':'احفظ المصنف من البرنامج ثم شغّله قبل التسليم.'};
  }
  if(Object.hasOwn(nutritionRanges,id)){
   const [first,last,columns]=nutritionRanges[id],expected=[];
   for(let row=first;row<=last;row++)expected.push([...columns].map(col=>cells[col+row]));
   const output=String(s.bookRun?.output??'').trim();
   let checks=[];
   if(id==='three-food-rows'||id==='nutrition-headings'){
    const actual=id==='three-food-rows'?output.split(/\r?\n/):[output];
    checks=expected.map((row,i)=>row.every(value=>value!=null)&&actual.length===expected.length&&normal(actual[i])===normal(row.join(' ')));
   }else{
    const numbers=normal(output).match(/[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/g)?.map(Number)??[];
    const values=expected.flat();
    checks=values.map((v,i)=>v!=null&&String(v).trim()!==''&&numbers.length===values.length&&numbers[i]===Number(v));
   }
   return {score:ran?Math.round(100*checks.filter(Boolean).length/checks.length):0,
    feedback:'يقارن المصحح مخرجات التشغيل بخلايا الورقة العربية المستوردة وترتيبها.'};
  }
  if(id==='nutrition-cell')ok=/^30\s*جرام$/.test(normal(cells.B1))&&/\.save\s*\(/.test(s.source);
  else{
   const want=[];for(let r=3;r<=12;r++){
    if(id==='nutrition-column'){const v=cells['E'+r];if(v!=null&&Number(v)<2&&cells['A'+r]!=null)want.push(normal(cells['A'+r]))}
    else for(const col of 'BCDEFGHIJK'){const v=cells[col+r];if(v!==''&&v!=null&&Number.isFinite(Number(v))&&Number(v)<25)want.push(Number(v))}
   }
   const out=String(s.bookRun?.output||'').trim();
   if(id==='nutrition-column')ok=want.length>0&&normal(want.join(' '))===normal(out);
   else{const actual=(out.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);ok=want.length>0&&JSON.stringify(actual.sort((a,b)=>a-b))===JSON.stringify(want.sort((a,b)=>a-b))}
  }
  return {score:ran&&ok?100:0,feedback:ran&&ok?'طابقت النتيجة بيانات المصنف المستورد.':'راجع نتيجة التشغيل ونطاق الخلايا في المصنف.'};
 }
 if(['welcome-function','pass-function','hourglass'].includes(id)){
  const tests=id==='welcome-function'?[['خالد'],['سارة']]:id==='pass-function'?[[12,12,12,12],[14,13,15,12],[1,2,3,4],[20,20,20,20]]:[[3],[5]];
  let passed=0;
  for(const input of tests)try{
   const r=replay(s?.source,input),called=[...r.trace].some(t=>t.startsWith('call:'));if(!called||r.consumed!==input.length)continue;
   let ok=false;
   if(id==='welcome-function')ok=r.output.includes(input[0])&&/مرحبا|مرحبًا|أهلا|أهلًا/.test(r.output);
   if(id==='pass-function')ok=r.lines.at(-1)?.join(' ').trim()===(input.reduce((a,b)=>a+b,0)>48?'ناجح':'غير ناجح');
   if(id==='hourglass'){
    const rows=r.output.trimEnd().split('\n').filter(row=>row.includes('*')),mid=(rows.length-1)/2;
    const center=rows[0]?.indexOf('*')+rows[0]?.lastIndexOf('*');
    ok=r.trace.has('for')&&Number.isInteger(mid)&&mid>=1&&(mid+1===input[0]||rows.length===input[0])&&rows.every((row,i)=>/^ *\*(?: *\*)* *$/.test(row)&&row.replace(/ /g,'').length===2*Math.abs(i-mid)+1&&row.indexOf('*')+row.lastIndexOf('*')===center);
   }
   if(ok)passed++;
  }catch{}
  return {score:Math.round(100*passed/tests.length),feedback:passed===tests.length?'تغيرت نتيجة الدالة كما يتطلب النشاط.':'تحقق من استدعاء الدالة والنتائج عند تغيير المدخلات.'};
 }
 if(['basketball','times-table','number-pattern','average-function','max-function'].includes(id)){
  const source=s?.source||'';
  let n=0;
  const cases=id==='basketball'?[[1.81,85],[1.8,90],[1.99,125],[1.9,130]]:id.endsWith('function')?[[4,12,8],[9,-2,-5],[-9,-7,-4]]:[[]];
  for(const inputs of cases)try{
   let program=source;
   if(id==='max-function'){
    const name=/^def\s+([A-Za-z_]\w*)\s*\([^)]*\)/m.exec(source)?.[1];if(!name)continue;
    program+='\nprint('+name+'('+inputs.join(',')+'))';
   }
   const r=replay(program,inputs),rows=r.output.trim().split('\n').map(v=>(v.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number)),last=r.lines.at(-1)?.join(' ').trim()||'';
   let ok=false;
   if(id==='basketball')ok=r.consumed===2&&last===(inputs[0]>1.8&&inputs[1]>=85&&inputs[1]<=125?'مقبول':'غير مقبول');
   if(id==='number-pattern')ok=rows.length===5&&rows.every((row,i)=>row.length===5-i&&row.every((v,j)=>v===5-i-j));
   if(id==='times-table'){
    const flat=rows.length===100?rows.map(row=>row.at(-1)):rows.flat();
    ok=flat.length===100&&flat.every((v,i)=>v===(Math.floor(i/10)+1)*(i%10+1));
   }
   if(id==='average-function')ok=/^def\s+find_average\s*\(/m.test(source)&&r.consumed===3&&Math.abs(rows.at(-1)?.at(-1)-inputs.reduce((a,b)=>a+b,0)/3)<.01&&Math.abs(replay(source+'\nprint(find_average(2,5,14))',inputs).lines.at(-1)[0]-7)<.001;
   if(id==='max-function')ok=r.lines.at(-1)?.[0]===Math.max(...inputs);
   if(ok)n++;
  }catch{}
  return {score:Math.round(100*n/cases.length),feedback:n===cases.length?'طابقت نتائج التشغيل معايير النشاط.':'تحقق من القيم والنتائج. يمكن للمعلم مراجعة الحلول البديلة.'};
 }
 if(['signed-number','nested-grade','season-month'].includes(id)){
  const samples=id==='signed-number'?[-9,0,12]:id==='nested-grade'?[0,10,11,15,16,17,18,20]:Array.from({length:14},(_,i)=>i);
  let passed=0,nested=false;
  for(const n of samples)try{
   const run=replay(s?.source,[n]);
   nested||=run.trace.has('nested-if');
   const last=run.lines.map(row=>row.join(' ').trim());
   const expected=id==='signed-number'?[n===0?'صفر':n<0?'سالب':'موجب']:
    id==='nested-grade'?(n<=10?['راسب']:['ناجح',n<=15?'C':n<=17?'B':'A']):
    [n<1||n>12?'خطأ':n===12||n<=2?'الشتاء':n<=5?'الربيع':n<=8?'الصيف':'الخريف'];
   if(run.consumed===1&&expected.every((v,i)=>last.at(i-expected.length)===v))passed++;
  }catch{}
  return {score:Math.round(100*(passed+Number(nested))/(samples.length+1)),feedback:'نتائج المدخلات المطابقة: '+passed+' من '+samples.length+'، '+(nested?'نُفّذ الشرط المتداخل.':'راجع موضع الشرط الداخلي.')};
 }
 if(id==='weather-branch'||id==='largest-three'){
  const tests=id==='weather-branch'?[[[14],'بارد'],[[15],'معتدل'],[[30],'معتدل'],[[31],'حار']]:[[[5,12,9],'12'],[[16,1,13],'16'],[[4,0,21],'21']];
  let passed=0;
  for(const [input,want] of tests)try{
   const r=replay(s?.source,input),last=r.lines.at(-1)?.join(' ')||'';
   const match=id==='weather-branch'?last.includes(want):last.match(/-?\d+/g)?.at(-1)===want;
   if(r.trace.has('if')&&r.consumed===input.length&&match)passed++;
  }catch{}
  return {score:Math.round(100*passed/tests.length),feedback:'اختُبرت فروع القرار بمدخلات مختلفة. يراجع المعلم المخطط والشرح.'};
 }
 if(['three-operations','negative-for','descending-five','seven-while','sum-through'].includes(id)){
  const examples=id==='three-operations'?[[4,7],[12,-3]]:id==='sum-through'?[[8],[13]]:[[]];
  let passed=0;
  for(const input of examples)try{
   const {lines,trace,consumed}=replay(s?.source,input);
   const nums=(lines.flat().join(' ').match(/-?\d+(?:\.\d+)?/g)||[]).map(Number),[a,b]=input;
   const want=id==='three-operations'?[a+b,a-b,a*b]:id==='sum-through'?[a*(a+1)/2]:id==='negative-for'?Array.from({length:10},(_,i)=>i-10):id==='descending-five'?Array.from({length:21},(_,i)=>100-5*i):Array.from({length:13},(_,i)=>7*(i+1));
   if(consumed===input.length&&JSON.stringify(nums)===JSON.stringify(want)&&(id!=='seven-while'||trace.has('while'))&&(id!=='negative-for'||trace.has('for')))passed++;
  }catch{return {score:Math.round(100*passed/examples.length),feedback:'راجع تشغيل البرنامج. يمكن للمعلم مراجعة حلول تستخدم تراكيب إضافية.'}}
  return {score:Math.round(100*passed/examples.length),feedback:passed===examples.length?'طابقت النتائج تسلسل النشاط.':'راجع قيم الإدخال والحدود وترتيب النتائج.'};
 }
 if(id==='literal-groups'){
  try{
   const {vars}=replay(s?.source,[]);
   const groups={integers:[5],decimals:[1.23],strings:['email','my name','5']};
   const matches=Object.entries(groups).filter(([name,expected])=>{
    const actual=vars.get(name);
    return Array.isArray(actual)&&actual.length===expected.length&&expected.every(value=>actual.includes(value));
   });
   return {score:Math.round(100*matches.length/3),feedback:'راجع نوع كل قيمة، خصوصًا الفرق بين العدد 5 والنص "5".'};
  }catch{return {score:0,feedback:'اكتب القيم داخل قوائم بايثون ثم شغّل المقطع.'};}
 }
 if(id==='green-smile'){
  const drawing=traceTurtle(s?.source);
  if(!drawing)return {score:0,feedback:'راجع أوامر الرسم والتعبئة.'};
  const near=(a,b)=>Math.abs(a-b)<0.01;
  const filled=(x,y,r,colors)=>drawing.filledCircles.some(([cx,cy,cr,color])=>near(cx,x)&&near(cy,y)&&near(cr,r)&&colors.includes(color));
  const black=['black','#000','#000000'];
  const checks=[filled(0,100,100,['green','forestgreen','#008000','#228b22']),filled(-40,115,15,black),filled(40,115,15,black),drawing.segments.length===0&&drawing.arcs.some(([x,y,r,a])=>near(x,0)&&near(y,60)&&near(r,40)&&near(Math.abs(a),180))];
  return {score:25*checks.filter(Boolean).length,feedback:'تُفحص تعبئة الوجه والعينين وموضع قوس الفم ورفع القلم أثناء الانتقال.'};
 }
 if(id==='robot-face-turtle'){
  const drawing=traceTurtle(s?.source);
  if(!drawing)return {score:0,feedback:'راجع أوامر رسم السلحفاة.'};
  const {segments,circles}=drawing,boxes=[];
  for(let i=0;i+3<segments.length;i++){
   const sides=segments.slice(i,i+4);
   if(!rectangle(sides)||!sides.every(([[x,y],[u,v]])=>Math.abs(x-u)<0.01||Math.abs(y-v)<0.01))continue;
   const xs=sides.map(([p])=>p[0]),ys=sides.map(([p])=>p[1]);
   boxes.push({l:Math.min(...xs),r:Math.max(...xs),b:Math.min(...ys),t:Math.max(...ys)});
  }
  let best=0;
  for(const f of boxes){
   const size=f.r-f.l,mid=(f.l+f.r)/2,cy=(f.b+f.t)/2;
   if(Math.abs(size-(f.t-f.b))>0.01)continue;
   const eyes=circles.filter(([x,y,r])=>x-r>f.l&&x+r<f.r&&y-r>cy&&y+r<f.t);
   const pair=eyes.some(([x,y,r])=>x+r<mid&&eyes.some(([u,v,s])=>u-s>mid&&Math.abs(y-v)<Math.max(r,s)));
   const mouths=boxes.filter(m=>m.l>f.l&&m.r<f.r&&m.b>f.b&&m.t<cy&&m.l<mid&&m.r>mid&&m.r-m.l>m.t-m.b);
   const nose=segments.some(([[x,y],[u,v]])=>Math.abs(x-u)<0.01&&Math.abs(x-mid)<size*0.15&&Math.max(y,v)<cy+size*0.2&&Math.min(y,v)>f.b&&Math.min(y,v)<cy&&mouths.some(m=>m.t<Math.min(y,v)));
   best=Math.max(best,1+Number(pair)+Number(mouths.length>0)+Number(nose));
  }
  return {score:best*25,feedback:'يُفحص الإطار ومواضع العينين والفم والأنف بالنسبة إليه.'};
 }
 if(id==='labelled-square'||id==='figure-turtle'){
  const drawing=traceTurtle(s?.source);
  if(!drawing)return {score:0,feedback:'راجع أوامر الرسم المكتوبة وشغّلها في المعمل.'};
  const {segments,circles,arcs,labels}=drawing;
  const length=([a,b])=>Math.hypot(b[0]-a[0],b[1]-a[1]);
  let checks;
  if(id==='labelled-square'){
   const square=rectangle(segments)&&segments.every(side=>Math.abs(length(side)-length(segments[0]))<0.01);
   const captions=labels.filter(label=>label.text.trim().replace(/\s+/g,' ')==='هذا مربع');
   const inside=label=>{
    const crosses=segments.map(([[x,y],[u,v]])=>(u-x)*(label.y-y)-(v-y)*(label.x-x));
    return crosses.every(c=>c>=-0.01)||crosses.every(c=>c<=0.01);
   };
   checks=[square,captions.length>0,square&&captions.some(inside)];
  }else{
   const at=(x,y,a,b)=>Math.hypot(x-a,y-b)<0.1;
   const circleAt=(x,y,r)=>circles.some(([a,b,n])=>at(x,y,a,b)&&Math.abs(n-r)<0.1);
   const end=100/Math.sqrt(2);
   const line=(x,y,u,v)=>segments.some(([a,b])=>
    (at(...a,x,y)&&at(...b,u,v))||(at(...b,x,y)&&at(...a,u,v)));
   checks=[circleAt(0,70,70),circleAt(-30,90,10)&&circleAt(30,90,10),
    arcs.some(([x,y,r,e])=>at(x,y,0,60)&&Math.abs(r-30)<0.1&&Math.abs(Math.abs(e)-180)<0.1),
    line(0,0,0,-250),line(0,0,-end,-end)&&line(0,0,end,-end),
    line(0,-250,-end,-250-end)&&line(0,-250,end,-250-end)];
  }
  return {score:Math.round(100*checks.filter(Boolean).length/checks.length),feedback:id==='labelled-square'?'يُفحص شكل المربع والنص وموضعه.':'تُقارن مواضع أجزاء الجسم وأبعادها بمثال الصفحة 158.'};
 }
 if(id==='circle-50'||id==='triangle-100'){
  const drawing=traceTurtle(s?.source);
  if(!drawing)return {score:0,feedback:'راجع برنامج الرسم وشغّله.'};
  const {segments,circles}=drawing;
  const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  if(id==='circle-50'){
   const single=segments.length===0&&circles.length===1;
   return {score:single?(Math.abs(circles[0][2]-50)<0.01?100:50):0,feedback:'يُفحص وجود دائرة واحدة ونصف قطرها.'};
  }
  const three=segments.length===3&&circles.length===0;
  const checks=[three,three&&segments.every(([,end],i)=>distance(end,segments[(i+1)%3][0])<0.01),three&&segments.every(([a,b])=>Math.abs(distance(a,b)-100)<0.01)];
  return {score:Math.round(100*checks.filter(Boolean).length/3),feedback:'تُفحص الأضلاع الثلاثة واتصالها وطول كل ضلع.'};
 }
 if(id==='turtle-free'||id==='turtle-rectangle'){
  const trace=traceTurtle(s?.source);
  if(!trace)return {score:0,feedback:'شغّل الرسم وراجعه مع المعلم إذا استخدمت أوامر إضافية.'};
  const seg=trace.segments,angles=new Set(seg.map(([a,b])=>Math.round(Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI+180)%180));
  const lengths=seg.map(([a,b])=>Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])*100)/100);
  const checks=id==='turtle-free'?[seg.length>=2,angles.size>=2]:[seg.length===4,rectangle(seg),rectangle(seg)&&lengths[0]!==lengths[1]];
  return {score:Math.round(100*checks.filter(Boolean).length/checks.length),feedback:id==='turtle-free'?'تُفحص الخطوط واتجاهاتها.':'تُفحص الأضلاع والزوايا والإغلاق واختلاف الطول والعرض.'};
 }
 let passed=0,unsupported=false;
 for(const inputs of cases[id]||[])try{
  const {vars,lines,consumed}=replay(s?.source,inputs);
  const out=lines.flat().join(' '),nums=(out.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number),sum=inputs.reduce((a,b)=>a+b,0);
  let ok=false;
  if(id==='math-mark')ok=typeof vars.get('myGrade')==='number'&&nums.includes(vars.get('myGrade'))&&/\bprint\s*\([^\n#]*\bmyGrade\b/.test(s.source);
  else if(id==='triathlon-average'){
   const mean=(inputs[2]+inputs[3]+inputs[4])/3;
   ok=out.includes(inputs[0])&&nums.some(n=>Math.abs(n-mean)<0.005);
  }
  else if(id==='day-weather')ok=out.includes(inputs[0])&&nums.includes(inputs[1]);
  else{
   const want=id==='device-payments'?[sum,sum*.3,sum*.7/6]:[id==='sum-inputs'?sum:sum/inputs.length];
   let index=-1;ok=want.every(n=>{index=nums.findIndex((v,j)=>j>index&&Math.abs(n-v)<.011);return index>=0;});
  }
  if(consumed===inputs.length&&ok)passed++;
 }catch{unsupported=true;}
 return {score:passed*50,feedback:unsupported?'لم يستطع المصحح تقييم البرنامج ضمن أوامر هذا الدرس. شغّله في المحرر وراجع النتيجة مع المعلم.':passed===2?'طابقت المخرجات معايير المهمة.':'راجع قراءة القيم وترتيب النتائج ثم جرّب البرنامج.'};
}
