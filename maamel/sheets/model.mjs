import {priceReferences,seedPrices,gradePrices} from './price-references.mjs';
import {seedStudentTable,gradeStudentTable} from './student-table.mjs';
import {libraryLog,gradeLibrary} from './library-project.mjs';
import {seedGradebook,gradebookChecks} from './gradebook-seven.mjs';
import {worksheets} from './workbook.mjs';
import {forecast} from './forecast.mjs';
import {sparkValues} from './cell-charts.mjs';
import {chartData} from './charts.mjs';
import {copyFormula} from './structure.mjs';
import {headers as rosterHeaders,rows as rosterRows,bounds,rowVisible} from './table.mjs';
import {named,result,taskId} from '../office-common/model.mjs';
const surveyRecords=[['نورة أحمد',14],['بدر فهد',13],['أحمد سالم',14],['ريم علي',13],['مها خالد',15]];
const surveyTask=id=>['survey-sort','survey-contains'].includes(id);
const marks=[
 ['درجات سعد'],['المواد الدراسية','الاختبار الأول','الاختبار الثاني','الاختبار الثالث','الاختبار النهائي','مجموع الدرجات'],
 ['القرآن الكريم والدراسات الإسلامية',100,98,100,100],['اللغة العربية',98,96,97,97],['اللغة الإنجليزية',90,95,92,92],
 ['الرياضيات',94,95,93,94],['العلوم',97,96,100,98],['الدراسات الاجتماعية',99,100,100,100],['التربية الفنية',100,99,98,100]
];
const groceries=[
 ['الفاتورة'],['','السعر','خصم ٢٪','الكمية','السعر الإجمالي'],
 ['خبز أبيض مفرود (٤ رغيف)',1.11,.02,4],['شعيرية (٢٥٠ جم)',5.87,.12,3],['شوفان أبيض معلب (٥٠٠ جم)',9.81,.19,4],
 ['دجاج (٩٠٠ جم)',18.53,.37,2],['روبيان (١ كجم)',75.87,1.52,1],['حليب بودرة معلب (١٫٨ كجم)',80.94,4.04,2],['تمر (١ كجم)',14.22,.28,2]
];
const preorder=[['طلب مسبق'],[],['','الثمن','الكمية','العناصر المجانية','الإجمالي'],
 ['شاشة',1200,3,1],['فأرة',75,5,2],['لوحة مفاتيح',65,5,2],['قرص صلب',329,6,2],['قرص فيديو رقمي',139,8,3],['وحدة الذاكرة الفلاشية',25,10,3]];
const prices=[[1.11,1.11,1.11],[5.18,5.86,5.87],[9.91,9.56,9.81],[15.59,18.52,18.53],[73.92,75.7,75.87],[62.57,80.85,80.94],[14.08,12.7,14.22]];
const shares=[1,5,11,10,21,44,8];
const voteCounts=[192,100,52,178,100];
const birthDates=['13/11/03','26/02/04','12/08/03','23/09/04','25/03/03','27/05/04','24/03/03','28/05/04','01/01/03'];
const parkItems=[['عشب',1,40],['نافورة',3.14,4000],['أشجار',3.14*1.5**2,400],['زهور',3.14*.025**2,10],['ملعب',500,10000],['ملعب كرة السلة',28*15,9000],['ملعب كرة الطائرة',21*12,9500],['منضدة تنس الطاولة',16*10,8500]];
const revenue2018=[277,283,296,309,325,340,347,344,336,309,285,272];
export const tasks=[
 {id:'data-study',title:'مشروع تحليل البيانات والتنبؤ',page:61,instructions:'اختر موضوعًا من الوحدة وادخل بياناتك المجمعة في ورقة عمل. حدّد السنوات بقائمة واضبط قياسات الدراسة على أعداد عشرية غير سالبة. استخدم فترات زمنية منتظمة ثم أنشئ تنبؤًا وارسمه. يراجع المعلم المصادر والاستنتاج.'},
 {id:'lodging-forecast',title:'تنبؤ عائد وحدات الإقامة',page:60,instructions:'استخدم أرقام التعريف وعوائد 2018 من ص٤٦. قارن المخطط الخطي والعمودي، ثم احفظ المخطط العمودي بنهاية 48 ومستوى ثقة 75%. اشرح اختلاف النتائج. يستخدم المعمل تقدير الاتجاه الخطي.'},
 {id:'weather-alerts',title:'تنبيهات ورقة الطقس والأحداث',page:43,instructions:'اضبط قواعد C3:C17 لحرارة أكبر من 20 وأقل من 45، وD3:D17 لهطول من 0 إلى 30 مم، وE3:E17 لعدد أحداث صحيح لا يقل عن 1. اكتب رسالة خطأ توضّح كل قاعدة ثم اختبر قيمة مرفوضة.'},
 {id:'range-five',title:'التحقق من نطاق القيم',page:44,instructions:'حدّد A3:B12 واقصر الإدخال على الأرقام من ‎−5 إلى 5، مع ترك رسالة الخطأ الافتراضية. جرّب إدخال ‎−20.'},
 {id:'negative-six',title:'أعداد سالبة حتى ست خانات',page:44,instructions:'ضع قاعدة واحدة لخلايا تختارها تسمح بالأعداد الصحيحة السالبة حتى ست خانات. اختبر الصفر وعددًا من سبع خانات.'},
 {id:'year-column',title:'التحقق من السنة',page:44,instructions:'اختر خلايا في عمود واحد واضبط التحقق لقبول سنة مؤلفة من أربعة أرقام. اختبر قيمة من ثلاثة أرقام وقيمة عشرية.'},
 {id:'world-statistics',title:'إحصائيات العالم',page:352,instructions:'افتح ورقة الإحصاءات، وأضف خلفية وجمّد الصفين الأولين. أدخل رموز العملات في D ثم أضف في E2 عنوان المنطقة الزمنية (UTC) وقوائم اختيار في الخلايا تحته. أضف رأس التاريخ والوقت وأمّن خلايا بيانات العمود B وفعّل حماية الورقة.'},
 {id:'survey-results',title:'تجميع نتائج الاستبانة',page:368,instructions:'نظّم نتائج استبانة المجموعة في ورقة عمل. استخدم قائمة للتحقق من صحة الإجابات وأمّن الخلايا التي ينبغي حمايتها من التعديل.'},
 {id:'after-school-chart',title:'ساعات الأنشطة بعد المدرسة',page:318,instructions:'استورد G8.3.1.1_After_school_activities.xlsx. قارن بيانات A2:G8 بمخطط أعمدة. أدخل ساعات الأنشطة الأسبوعية واجمعها ثم ارسم الإجماليات بمخطط دائري. في نطاق المخطط أدخل نطاق العناوين B7:G7 ثم فاصلة ثم نطاق القيم B10:G10.'},
 {id:'research-graphs',title:'مشروع تحليل الإحصاءات',page:332,instructions:'اختر مع مجموعتك إحصاءات النفايات أو السياحة خلال خمس سنوات أو ميداليات الدول خلال عشر سنوات. وثّق المصادر في خلايا الورقة. حدّد البيانات واعرضها بمخطط من التحليل السريع ومخططات مصغّرة. نفّذ قاعدة التنسيق التي يحددها المعلم، واكتب أبرز النتائج في SmartArt وعدّل ألوانه ونمطه. يراجع المعلم صحة البيانات والاستنتاجات.'},
 {id:'top-three-diagram',page:326,title:'لوحة الطلبة الثلاثة الأوائل',instructions:'أنشئ قائمة مربعات عمودية في SmartArt. ضع في كل شكل اسم الطالب ومجموعه بالترتيب: أسامة سعود 399، أحمد وليد 398، طلال عبدالرزاق 397. غيّر الألوان والنمط كما في ص328–329.'},
 {id:'invoice-diagram',title:'تحرير مخططات الفواتير',page:331,instructions:'افتح مصنف الفواتير. اعرض اتجاه التكلفة بالمخططات المصغّرة في D1:D14 وقارن استهلاك الماء والكهرباء بمخططين من التحليل السريع. عدّل حجم المخططين ثم أدرج SmartArt يلخص الإجمالي. غيّر لونه ونمطه واحفظ عملك.'},
 {id:'grades-columns',page:302,title:'مقارنة درجات الاختبارين',instructions:'أنشئ مخطط أعمدة من A1:C6 وأعطه عنوان درجات الطلبة في مادة تقنية المعلومات. طبّق نمط الإطار والتدرج والتخطيط السريع الذي يعرض القيم، ثم لوّن سلسلة الاختبار الثاني بالأخضر وأبرز العنوان بالظل كما في ص304–310.'},
 {id:'store-columns',page:320,title:'مقارنة مبيعات الأجهزة',instructions:'من التحليل السريع اختر مخطط أعمدة لجدول A2:F6. اجعل الأجهزة سلاسل من الصفوف والأشهر على المحور الأفقي.'},
 {id:'store-extend',page:323,title:'إضافة مبيعات التلفاز',instructions:'أضف تلفازًا في A7 ومبيعاته من يناير إلى مايو: 1399، 1599، 1799، 1899، 2000. عدّل مصدر المخطط ليشمل الصف الجديد.'},
 {id:'store-sparks',page:311,title:'اتجاه مبيعات الأجهزة',instructions:'أنشئ مخططًا مصغرًا لكل جهاز في G3:G6 من أعمدة مبيعات يناير إلى مايو B:F. غيّر لون الخط إلى الأخضر وميّز نقاط البيانات بعلامات حمراء كما في ص312–313.'},
 {id:'store-highlight',page:314,title:'تمييز المبيعات ضمن نطاق',instructions:'حدد B3:F6 ثم طبّق قاعدة تنسيق شرطي تبرز قيم المبيعات الواقعة بين 2000 و3000، بما فيها القيمتان الحدّيتان.'},
 {id:'utility-bills',title:'تحليل فواتير الكهرباء والماء',page:319,instructions:'استورد مصنف G8.3.1.1_Invoice.xlsx. أنشئ مخطط أعمدة لمقارنة فواتير ثمانية أشهر ومخططًا خطيًا للإجمالي وقارن النتائج. حدّد E3:E14 وأدرج مخططات مصغرة من عمودَي التكلفة وميّز نقاطها، ثم طبّق تعبئة شرطية حمراء على القيم من ٥٠ إلى ٦٠ واحفظ المصنف.'},
 {id:'store-sales',title:'مبيعات المتجر الإلكتروني',page:266,instructions:'استورد ورقة المبيعات من G8.S2.1.2_sample.xlsx. احسب إيراد الكاميرا لكل شهر في F10:F21 ثم عبّئ أعمدة الأجهزة التالية. احسب الضريبة السنوية لكل جهاز في F23:I23 من إيراداته ونسبته في المصنف. يفحص المعمل ترابط الصيغ عند التعبئة، ويراجع المعلم تطابق الإيرادات والضرائب مع الملف الأصلي.'},
 {id:'park-budget',title:'تحليل ميزانية الحديقة',page:241,instructions:'اختر خمسة عناصر من دليل G:I واكتب أسماءها وكمياتها في A2:B6. احسب المساحات ونسبها والتكاليف، ومساحة الحديقة في C7 وتكلفتها في E7. قارن النتائج بالميزانية ٥٧٠٠٠ ريال وبالمساحة المطلوبة. لدراسة إمكانية تحقيق الشرطين احسب في E9 أقل تكلفة نظرية لتغطية الحديقة باستخدام أقل سعر للمتر.'},
 {id:'relative-prices',page:254,title:'المراجع النسبية في فاتورة المنتجات',instructions:'في D2 اضرب سعر المنتج في كميته. استخدم التعبئة حتى D6 ثم تحقق من انتقال مرجعي السعر والكمية مع كل صف.'},
 {id:'absolute-tax',page:256,title:'تثبيت معامل الضريبة',instructions:'في B2 اقسم السعر الشامل في C2 على معامل الضريبة في F2. ثبّت عمود المعامل وصفه ثم عبّئ الأسعار حتى B6.'},
 {id:'fixed-row',page:258,title:'تثبيت صف نسبة التخفيض',instructions:'في C2 اضرب سعر المنتج في B2 بالنسبة الموجودة في B7 كما في الكتاب. ثبّت صف النسبة فقط ثم عبّئ الصيغة حتى C5.'},
 {id:'fixed-column',page:260,title:'تثبيت عمود نسبة التخفيض',instructions:'في B3 اضرب سعر الحذاء في B2 بالنسبة الموجودة في G2. ثبّت عمود النسبة فقط، ثم عبّئ الصف أفقيًا حتى E3.'},
 {id:'repair-formulas',page:262,title:'تصحيح أخطاء المصنف',instructions:'راجع الأخطاء في C2:C5. استخدم A وB في الصف نفسه لحساب مجموع الصف 2، وحاصل ضرب الصف 3، وفرق الصف 4، وناتج القسمة في الصف 5. في A3 استبدل الكلمة بالعدد 6، وفي B5 ضع 2 بدل الصفر.'},
 {id:'mixed-copy',title:'نسخ صيغ المراجع',page:264,instructions:'انسخ D2 إلى D3، ثم C4 إلى B4، ثم E2 إلى E3. لاحظ ما يبقى ثابتًا في الصيغة والنتيجة.'},
 {id:'equipment-order',title:'طلب أجهزة لمعمل الحاسب',page:268,instructions:'اجمع أسعار الأجهزة وملحقاتها. أدخل المنتجات والمتاجر وتواريخ انتهاء الضمان. اجعل الخصم مبلغًا بالريال لكل قطعة. احسب السعر النهائي بعد الخصم وإجمالي الكمية بالصيغ، وافصل اليوم والشهر والسنة من تاريخ الضمان المكتوب بصيغة DD/MM/YYYY.'},
 {id:'numeric-order',title:'الأقواس وأولوية الحساب',page:232,instructions:'اكتب وصف الحساب في A1. في A2 ربّع 2000 واقسم الناتج على 2000، ثم اطرح 1999 وارفع الفرق كله إلى الأس 2000. استخدم الأقواس كما في ص233.'},
 {id:'reference-order',title:'إعادة الحساب بمراجع الخلايا',page:234,instructions:'أدخل 2 و3 و5 و7 في A2 حتى D2 على الترتيب. في B6 احسب ‎=((C2^A2)-(D2^B2))+((B2/A2)*A2)^2‎. اختبر الصيغة بتغيير أحد المدخلات ثم أعد قيم الكتاب.'},
 {id:'surface-percent',title:'مساحة الماء واليابسة',page:236,instructions:'أدخل مساحات الماء واليابسة والإجمالي في B3 وC3 وD3: 15047.83 و2134912.17 و2149960. في B4 وC4 احسب حصة كل مساحة من الإجمالي ثم اعرض النتيجتين كنسبتين بمنزلتين عشريتين كما في ص237–238.'},
 {id:'powers-table',title:'جدول القوى',page:239,instructions:'في النطاق A2:B4 أدخل أزواج الأساس والأس: (12، 2)، (3، 5)، (5، 2). احسب النتائج في C2:C4 بالرمز ^ أو بدالة POWER.'},
 {id:'subject-votes',title:'استبيان المادة المفضلة',page:240,instructions:'أدخل أعداد الأصوات للرياضيات والفيزياء والأدب والتاريخ واللغة العربية بالترتيب: 192، 100، 52، 178، 100. احسب المجموع في H3 وحصة كل مادة في B4:F4 ونسّقها كنسب مئوية.'},
 {id:'text-extract',title:'استخراج مقاطع النص',page:265,instructions:'في C4 استخرج أول أربعة أحرف من B4، وفي B6 آخر خمسة أحرف من A6. في B1 استخرج أربعة أحرف من A1 بدءًا بالحرف الثالث. استخدم LEFT وRIGHT وMID.'},
 {id:'roster-names',page:246,title:'تبديل الأحرف بالأسماء',instructions:'استخدم SUBSTITUTE في B2:B10. اجعل النص والنص القديم مرجع الخلية المقابلة في A. الأسماء بالترتيب: أحمد وليد، جابر يحيى، خالد بلال، فهد حامد، ناصر سامي، أسامة سعود، طلال رزاق، زياد عبدالله، سعيد فواز.'},
 {id:'roster-dates',page:248,title:'فصل اليوم والشهر والسنة',instructions:'في D2 أدخل LEFT(DAY(C2);2)، وفي E2 أدخل MID(MONTH(C2);1;2)، وفي F2 أدخل RIGHT(YEAR(C2);4). ابدأ كل صيغة بعلامة المساواة ثم عبّئ نتائج الأعمدة إلى الصف العاشر كما في ص248–253.'},
 {id:'date-parts',title:'استخراج أجزاء التاريخ',page:263,instructions:'استخرج اليوم والشهر والسنة من تواريخ العمود A بالدوال النصية. ابدأ في B2:D2 ثم استخدم التعبئة لأسفل حتى الصف 10.'},
 {id:'density-data',title:'من بيانات السكان إلى معلومات',page:216,instructions:'أدخل في B2 عدد السكان 11004000 وفي B3 المساحة 131000 كم². احسب بصيغتين الكثافة في B4 والمساحة بالمتر المربع للفرد في B5. صنّف كل قيمة في C2:C5 بكتابة بيانات أو معلومات.'},
 {id:'survey-sort',title:'فرز الردود على مستويين',page:221,instructions:'في جدول الردود التدريبي، اختر العمر للفرز تصاعديًا ثم الاسم بالكامل من أ إلى ي عند تساوي العمر. تأكد من بقاء كل اسم مع عمره.'},
 {id:'survey-contains',title:'تصفية الأسماء التي تحتوي على أحمد',page:222,instructions:'افتح سهم حقل الاسم بالكامل واختر تصفية مخصصة. استخدم «يحتوي على» لعرض كل سجل يرد فيه الاسم أحمد في أي موضع.'},
 {id:'nutrition-filter',title:'فرز جدول التغذية وتصفيته',page:225,instructions:'استورد G8.S1.1.2_Nutrition_Table.xlsx وحوّل النطاق إلى جدول. جرّب تصفية الأطعمة الخمسة وفرز البوتاسيوم تنازليًا. امسح التصفية ثم افرز حسب الكربوهيدرات ثم الماء، وطبّق شرطي البوتاسيوم أكبر من ٢٠٠ والصوديوم أقل من ١٠٠. يفحص التصحيح آخر حالة للجدول.'},
 {id:'library-design',title:'تصميم جداول المكتبة',page:226,instructions:'استخدم نتائج الاستطلاع لتحديد جداول الكتب والطلبة والاستعارة. أنشئ ورقة مسماة لكل جدول واختر أسماء الحقول، ثم نسّق كل نطاق كجدول.'},
 {id:'library-records',title:'قاعدة بيانات مكتبة المدرسة',page:227,instructions:'أنشئ جدولًا لبيانات المكتبة يتضمن عناوين الكتب وبيانات الاستعارة باستخدام أسماء تجريبية. جرّب الفرز والتصفية للإجابة عن أسئلتك الخمسة. في ورقة «أسئلة المكتبة» اكتب في الصفوف 2–6 أسئلتك، واسم ورقة الجدول لكل سؤال وإجابته. يراجع المعلم مضمون الإجابات.'},
 {id:'crop-production',title:'مشروع الإنتاج الزراعي في المملكة',page:252,instructions:'اجمع بيانات إنتاج محصولين أو أكثر من مصدر موثوق. ضع أسماء المحاصيل في A والكميات في B ابتداءً من الصف الثاني، وحدد فترة الإنتاج ووحدة القياس. احسب مجموع الكميات ومتوسطها بالدوال، ثم أنشئ نوعين من المخططات لمقارنة الإنتاج.'},
 {id:'city-population-plan',title:'جدول التحضير لعرض المدن',page:269,instructions:'اختر خمس مدن من الرياض وجدة ومكة والمدينة المنورة والدمام وتبوك وأبها وبريدة. اكتب أسماءها في A2:A6 وتعداد كل مدينة في B2:B6 بعد البحث، ثم استخدم الجدول عند إعداد العرض ص270. يراجع المعلم مصادر الأرقام.'},
 {id:'exam-line',title:'مخطط درجات الاختبارين',page:245,instructions:'حدد A1:C5 ثم أدرج مخططًا خطيًا بدرجات الاختبارين. سمّه الدرجات ثم عدّل تصميمه لإظهار قيم الدرجات كما في ص247.'},
 {id:'exam-pie',title:'نسب الطلبة في المخطط الدائري',page:248,instructions:'حدد A6:B7 وأنشئ مخططًا دائريًا بعنوان الدرجات، واعرض النسبة المئوية لكل فئة.'},
 {id:'class-grades-if',title:'درجات الصف والتقدير الشرطي',page:242,instructions:'أكمل الجدول الظاهر في الكتاب. احسب الحدين لكل مادة في H وI، ثم معدل كل طالب وأدنى درجاته وأعلاها في الصفوف 8–10. استخدم IF في الصف 11 لإظهار أ عندما يبلغ المعدل 90 أو أكثر، وإلا فأظهر ب.'},
 {id:'climate-if',title:'مقارنة حرارة الجزائر والبحرين',page:243,instructions:'قارن المتوسط السنوي في O5 وO6 باستخدام IF في B8. اعرض اسم البلد ذي المتوسط الأعلى. في B9 اعرض اسم البلد ذي المتوسط الأعلى للأشهر الثلاثة من H إلى J. جرّب تغيير درجة وشاهد النتيجة.'},
 {id:'grocery-if',title:'قائمة البقالة الشرطية',page:238,instructions:'في E4 استخدم IF لإظهار «مكلفة» إذا تجاوز مجموع الصنف في D4 خمسة ريالات وإلا «رخيصة». عبّئ الصيغة حتى E9.'},
 {id:'career-research',title:'مشروع الوظائف المستقبلية',page:117,instructions:'أدرج NOW في A1. ابدأ جدول فريقك من الصف الثالث. خصص A إلى F للاسم الأول والأخير والوظيفة والمزايا والعيوب والراتب السنوي بالريال. استخدم أسماء تدريبية واكتب ميزتين وعيبين لكل وظيفة. اجمع الميزة والعيب الأهم في G باستخدام CONCAT. أسفل الرواتب احسب المتوسط واستخدم COUNT لعد الرواتب التي تفوق المتوسط.'},
 {id:'language-synonyms',title:'اختبار اللغة ودوال النص',page:116,instructions:'استخدم جدول النشاط المعاد بناؤه من صورة ص116. ادمج مترادفات كل مجموعة بفواصل باستخدام CONCAT في E4 وE7 وE11، واحسب أطوال النتائج باستخدام LEN في العمود F. استخدم COUNT في C13 لعدّ المترادفات المرقمة.'},
 {id:'weekly-study',title:'جدول الدراسة الأسبوعي وأيقوناته',page:101,instructions:'أنشئ جدولًا لأيام الدراسة والمواد. طبّق تنسيق خط ومحاذاة على البيانات. أدخل تاريخًا بجوار إحدى المهام ونسّقه كتاريخ. احفظ باسم «جدول الدراسة الأسبوعي». تابع تدريب ص102 بفتح الملف وإضافة أيقونات مناسبة للتواريخ والمهام من تبويب إدراج.'},
 {id:'clock-cells',title:'تاريخ اليوم والوقت الحالي',page:115,instructions:'أدخل TODAY في A1 وNOW في A2. قارن القيمتين وجرّب اختيار التقويم الهجري.'},
 {id:'name-length',title:'دمج الاسم وحساب عدد أحرفه',page:112,instructions:'أدخل اسمًا تدريبيًا في B4 واسم الأب في C4. استخدم CONCAT في D4 مع مسافة بينهما ثم LEN في E4 لحساب الأحرف.'},
 {id:'habitat-database',title:'مشروع قاعدة بيانات الحيوانات',page:127,instructions:'اكتب أسماء الحيوانات في العمود A وبيئاتها في B. أضف خاصية أخرى في C. حوّل البيانات إلى جدول، ثم صفِّ حسب البيئة وجرّب البحث عن حيوان آخر مع زميلك.'},
 {id:'produce-database',title:'مشروع قاعدة بيانات الفواكه والخضار',page:127,instructions:'أدخل أسماء المنتجات في A ونوع كل منها في B وخاصية أخرى في C. حوّل السجلات إلى جدول، وافرزها حسب النوع ثم اختبر تصفيتها مع زميلك.'},
 {id:'database-table',title:'تنسيق السجلات كجدول بيانات',page:111,instructions:'حدّد البيانات A1:G7 واختر «تنسيق كجدول» مع صف العناوين. بيانات الأشخاص في التمرين اصطناعية.'},
 {id:'sort-roster',title:'فرز الأسماء تنازليًا',page:120,instructions:'من قائمة حقل الاسم، رتّب الأسماء أبجديًا من ي إلى أ مع إبقاء الحقول التابعة لكل سجل معه.'},
 {id:'filter-section',title:'عرض سجلات فصل واحد',page:121,instructions:'من سهم حقل رقم الفصل، اعرض سجلات الفصل ٢ فقط. اترك بقية السجلات محفوظة في الجدول.'},
 {id:'shape-areas',title:'قياس الأشكال وحساب المساحة',page:76,instructions:'استخدم المسطرة من لوحة الأشكال لقياس القاعدة والارتفاع بالسنتيمتر، وأدخل القياسات في B2:C4. احسب المساحات في D2:D4 باستعمال مراجع الخلايا.'},
 {id:'research-chart',title:'مشروع جمع البيانات وعرضها',page:91,instructions:'اختر موضوع الأطعمة أو التلوث أو الأجهزة. اجمع بيانات من مصدرين وسجّلهما في B12 وB13. نظّم جدولك من A1، واستخدم صيغة ومخططين مختلفين لعرض النتائج أمام زملائك.'},
 {id:'print-margins',title:'إعداد صفحة الطباعة',page:87,instructions:'افتح إعداد الصفحة. اضبط الهوامش الأربعة على ٢ سم ووسّط الجدول أفقيًا وعموديًا. جرّب معاينة طباعة نطاق تحدده من الورقة.'},
 {id:'animal-habitats',title:'قاعدة بيانات الحيوانات وبيئاتها',page:127,instructions:'أنشئ جدولًا بأسماء ثلاثة حيوانات أو أكثر في A وبيئاتها في B مع عناوين للحقول. رتّبه حسب البيئة. صفِّ عمود الاسم لإيجاد حيوان واحد، أزل التصفية، وكرّر مع حيوان آخر ثم اعرض السجلات كلها.'},
 {id:'produce-types',title:'قاعدة بيانات الفواكه والخضار',page:127,instructions:'أنشئ جدولًا بثلاثة أصناف أو أكثر في A ونوع كل صنف في B مع عناوين للحقول. افرز بحسب النوع. صفِّ عمود الاسم للعثور على صنف محدد، ثم أزل التصفية وكرّر لصنف آخر واعرض كل السجلات.'},
 {id:'copy-selected-records',title:'نسخ سجلين غير متجاورين',page:113,instructions:'حدّد الصف الثاني ثم اضغط Ctrl وحدّد الرابع. على جهاز اللمس استخدم تحديد عدة صفوف. انسخ السجلين والصقهما بدءًا من A10، واترك الجدول الأصلي في مكانه.'},
 {id:'friends-table',title:'جدول الأصدقاء',page:116,instructions:'أنشئ جدولًا بأسماء مستعارة لأربعة أصدقاء وأضف بريدًا تدريبيًا ورقمًا افتراضيًا لكل منهم، ثم العمر والهواية المفضلة. نسّقه كجدول واحفظ المصنف باسم Friends.'},
 {id:'friends-sort',title:'إضافة صديق وفرز الأسماء',page:126,instructions:'افتح جدول Friends أو استخدم السجلات التدريبية الأربعة. أضف سجلًا خامسًا ببيانات افتراضية، ثم افرز عمود الاسم تصاعديًا مع إبقاء كل سجل متماسكًا.'},
 {id:'test-percentages',title:'درجات اختبار المهارات الرقمية',page:78,instructions:'استورد مصنف G6.S1.2.1_Percentage.xlsx. اكتب صيغ المجموع والمتوسط والنسبة المئوية في F وG وH للصفوف 2–12. اعرض المتوسط والنسبة بمنزلة عشرية. تحقق من ظهور 20 و6.7 و66.7٪ لأحمد في الصف الخامس ثم احفظ.'},
 {id:'activity-charts',title:'تحليل الأنشطة بمخططين',page:90,instructions:'استورد مصنف الأنشطة المرفق بالكتاب. أضف ورقة وانسخ إليها بيانات القراءة والتمرين والتنشئة الاجتماعية والنوم والطبخ والتنظيف وأخرى. أنشئ مخططًا لها، ثم انسخ جميع البيانات إلى نطاق آخر وأنشئ مخططًا ثانيًا. اكتب تفسير اختيار كل مخطط وملخص النتائج في J2:J4، ثم احفظ واطبع.'},
 {id:'five-marks-chart',title:'مقارنة درجات خمسة طلبة',page:90,instructions:'أنشئ جدول درجات لخمسة طلبة بأسماء مستعارة. أدخل الأسماء في A2:A6 والدرجات في B2:B6 وعنواني العمودين في الصف الأول. أدرج مخطط أعمدة للمقارنة.'},
 {id:'food-columns',title:'مقارنة أسعار المواد الغذائية',page:83,instructions:'حدّد نطاق أسعار المنتجات للأشهر الثلاثة A1:D9 ثم أدرج مخطط أعمدة مجمعة.'},
 {id:'shopping-doughnut',title:'قائمة التسوق في مخطط دائري مجوف',page:85,instructions:'أدرج مخططًا دائريًا مجوفًا من A1:B9 ثم فعّل تسميات النسب ليظهر نصيب كل بند.'},
 {id:'order-operations',title:'أولوية العمليات الحسابية',page:66,instructions:'في A2 أدخل ‎=5*2+12-3/2+20‎ ثم غيّر التجميع في A4 إلى ‎=(5*2)+(12-3)/(2+20)‎ وقارن نتيجتي الخليتين.'},
 {id:'grocery-discount',title:'حساب فاتورة المشتريات',page:69,instructions:'في E3 اطرح قيمة الخصم من السعر ثم اضرب الفرق في الكمية. استخدم مقبض التعبئة حتى E9.'},
 {id:'power-percent',title:'الأسس والنسب المئوية',page:73,instructions:'في A2 احسب ‎=(4+3)^2*6/(5-2)-8‎. وفي A5 احسب ٢٥٪ من ١٠ بصيغة تستخدم رمز النسبة المئوية.'},
 {id:'preorder-tax',title:'حان وقت الحساب',page:74,instructions:'في E4:E9 احسب تكلفة كل صنف بعد طرح القطع المجانية من الكمية وإضافة ضريبة ١٥٪. احسب الإجمالي في E10.'},
 {id:'population-workbook',title:'تحليل سكان الرياض وجدة ومكة',page:315,instructions:'ابحث في مصادر موثوقة عن سكان المدن الثلاث للأعوام ٢٠١٨–٢٠٢٢. أدخل الأعداد في B2:F4 واحسب المجموع والمتوسط لكل مدينة في G وH، ثم أعلى وأقل تعداد لكل سنة في الصفين ٥ و٦. دوّن المصدر والاستنتاج وقدّم الجدول. يراجع المعلم صحة الأعداد والاستنتاج.'},
 {id:'marks-summary',title:'ملخص درجات المواد',page:311,instructions:'استخدم SUM وAVERAGE في F3 وG3 وعبّئ الصيغ حتى الصف ١٠. اعرض المتوسطات بمنزلة عشرية واحدة، ثم احسب أصغر متوسط في B12 وأكبر متوسط في B13 باستخدام MIN وMAX.'},
 {id:'invoice-totals',title:'تحليل فواتير الكهرباء والمياه',page:314,instructions:'استورد G5.S3.1.2_Invoice.xlsx. اجمع فاتورتي أكتوبر في D3 واملأ الصيغة للأشهر التالية. احسب أعلى استهلاك وأقله بجوار التسميتين في المصنف، ثم احفظ.'},
 {id:'sports-layout',title:'تنظيم استبانة الرياضات',page:302,instructions:'استورد ورقة G5.S3.1.1_Sports.xlsx. عدّل B2 إلى 10 ووسّط A1:C6. أدرج صف عنوان وادمج A1:C1 واكتب الرياضات المفضلة. اضبط عرض الأعمدة أو ارتفاع الصفوف واحفظ.'},
 {id:'sports-totals',title:'تحليل أصوات الفصلين',page:314,instructions:'افتح جدول الرياضات المنظم من التدريب السابق أو استورد مصنف الرياضات المنظم. في D1 اكتب مجموع أصوات الطلبة، واجمع أصوات الفصلين لكل رياضة في D3:D7. احسب مجموع كل فصل في B8 وC8 واكتب الرياضة الأكثر أصواتًا في E8.'},
 {id:'marks-insert',title:'إدراج عمود المتوسط وصف المهارات الرقمية',page:293,instructions:'أدرج عمودًا قبل F واكتب متوسط الدرجات في F2. أدرج صفًا قبل الصف 9 واكتب المهارات الرقمية ودرجاتها بالترتيب 100، 99، 98، 100. احتفظ بالمواد السابقة.'},
 {id:'marks-delete',title:'حذف صف من جدول الدرجات',page:296,instructions:'احذف صف التربية الفنية رقم 10 كاملًا واحتفظ بصف المهارات الرقمية ودرجات المواد الأخرى.'},
 {id:'marks-merge',title:'توسيط عنوان الدرجات',page:291,instructions:'حدّد A1:F1 ثم اختر دمج وتوسيط ليظهر عنوان درجات سعد في وسط الجدول.'},
 {id:'marks-format',title:'تنسيق خلايا جدول الدرجات',page:298,instructions:'ارفع ارتفاع الصفوف ٣–٩، وفعّل التفاف النص في E2. وسّط الدرجات في B3:E9. اكتب Max في A11 وMin في A12 واضبط زاوية النص للخليتين على ٤٥ درجة.'},
 {id:'marks-sum',title:'مجموع درجات المادة',page:304,instructions:'في F3 استخدم دالة SUM لجمع درجات المادة من B3 إلى E3. غيّر إحدى الدرجات ولاحظ تحديث المجموع.'},
 {id:'marks-table',title:'إنشاء جدول درجات سعد',page:287,instructions:'أعد إنشاء جدول الدرجات المعروض في الصفحة ٢٨٧، ابتداءً من A1. لوّن صف رؤوس الأعمدة واترك خلايا مجموع الدرجات فارغة.'},
 {id:'marks-width',title:'ضبط عرض أعمدة الدرجات',page:289,instructions:'وسّع عمود المواد الدراسية A حتى تظهر الأسماء، ثم حدد B2 واستخدم الاحتواء التلقائي لعرض العمود من أدوات الخلايا.'},
 {id:'treasure-route',page:222,title:'اعثر على الكنز',instructions:'ابدأ من A1 في ورقة من اليمين لليسار. استخدم الأسهم بالترتيب: يسار، أسفل مرتين، يسار، أعلى مرتين، يسار، أسفل ثلاثًا، أسفل، يمين مرتين، أعلى، يمين. اكتب «الكنز» في خلية الوصول. هذه ورقة تدريب بديلة لملف الكتاب.'},
 {id:'school-sums',page:228,title:'أعداد طلبة المدرستين',instructions:'أدخل ١٠ في B2 وC2، و١٢ في B3 وC3. اجمع عدد طلبة الفصلين لكل مدرسة بصيغة في العمود D.'},
 {id:'school-styles',page:231,title:'تنسيق جدول المدارس',instructions:'أنشئ جدول المدرسة والفصلين أ وب في A1:C4. للمدارس ١، ٢، ٣ أدخل الأعداد ١٠ و١٠، ١٢ و١٢، ١١ و٩. اجعل العناوين غامقة وميّز كل عمود بلون تعبئة.'},
 {id:'field-trip-budget',page:235,title:'حساب تكلفة الرحلتين الميدانيتين',instructions:'أكمل بيانات الفصلين: ١٠ و١٠ للمدرسة الأولى، و١٢ و١٢ للثانية. أدخل تكلفة الفرد ٣٠ و٤٠ ريالًا في E2 وE3. احسب عدد الطلبة لكل مدرسة وتكلفتها ثم إجماليات المدرستين في B4 وC4 وD4 وF4 باستخدام صيغ مرتبطة بالخلايا.'},
 {id:'fruit-prices',page:230,title:'ماذا يحدث لسعر الفواكه الإجمالي؟',instructions:'افتح جدول الفواكه التدريبي المبني على صورة الكتاب. غيّر سعر التفاح في B2 وسجّل الإجمالي الجديد في D2 بعد أن يتغير المجموع والمخطط.'},
 {id:'continent-capitals',page:239,title:'سكان القارات وعواصم الدول',instructions:'سمِّ الورقة باسم القارة. في الأعمدة A إلى D أدخل البلد وعاصمته وعدد سكان العاصمة وإجمالي سكان البلد، بدءًا من الصف الثاني. اجمع سكان البلدان بصيغة في F2 واكتب اسم العاصمة الأكثر سكانًا في G2. قارن النتائج مع المجموعات؛ يراجع المعلم صحة بيانات البحث واكتمالها.'},
 {id:'secret',title:'الرسالة السرية',page:224,instructions:'اكتب الحرف المناسب في كل خلية: A2 ا، B3 ل، C4 ح، D5 ا، E6 س، F7 ب. اقرأ الكلمة من أعلى لأسفل.'},
 {id:'travel',title:'وجهات السفر المفضلة',page:234,instructions:'في جدول الوجهات، كبّر خط رؤوس الأعمدة واجعلها غامقة وملونة. وسّط أسماء الوجهات واختر لون تعبئة لكل منها، ثم احفظ المصنف باسم مناسب.'},
 {id:'votes',title:'احسب أصوات الرحلة',page:237,instructions:'اكتب في D2:D6 صيغ جمع تصويت الفصلين لكل وجهة. احسب مجموع كل فصل في B7 وC7. أضف صوتين لحصن نجران في الفصل أ، وراقب تغير الإجماليات. احفظ المصنف.'},
 {id:'cost',title:'ميزانية الرحلة',page:238,instructions:'تكلفة الطالب 400 ريال. اكتب صيغًا في B8 وC8 تعتمد على مجموع كل فصل في الصف 7. اجمع التكلفتين في D8 واحفظ الملف.'}
];
export const trip=[['الوجهة','الفصل أ','الفصل ب','إجمالي عدد الطلبة'],['الحِجر',1,3],['قلعة مارد',9,3],['قصر المصمك',3,7],['الدرعية التاريخية',7,7],['حصن نجران',2,6],['المجموع'],['التكلفة الإجمالية']];
export function initial(task){
 const id=taskId(task)||'secret', cells={};
 if(id==='surface-percent'||id==='powers-table'||id==='reference-order'){
  const labels=id==='surface-percent'?{A1:'المملكة العربية السعودية',B2:'مساحة سطح الماء (كم²)',C2:'مساحة سطح اليابسة (كم²)',D2:'المساحة الإجمالية (كم²)',A4:'النسبة المئوية'}:
   id==='powers-table'?{A1:'الأساس',B1:'الأس',C1:'النتيجة'}:{A1:'الرقم أ',B1:'الرقم ب',C1:'الرقم ج',D1:'الرقم د',A6:'حساب الصيغة باستخدام مراجع الخلية'};
  for(const [address,raw] of Object.entries(labels))cells[address]={raw};
 }
 if(id==='grades-columns'){
  const rows=[['درجات الطلبة في مادة تقنية المعلومات'],['الاسم','الاختبار 1','الاختبار 2'],['أحمد',98,94],['علي',76,85],['خالد',65,70],['فهد',90,98]];
  rows.forEach((row,i)=>row.forEach((v,j)=>cells['ABC'[j]+(i+1)]={raw:String(v)}));
 }
 if(['store-sparks','store-highlight','store-columns','store-extend'].includes(id)){
  const rows=[['مبيعات المتجر'],['الجهاز','يناير','فبراير','مارس','أبريل','مايو','اتجاه الربح'],
   ['جهاز حاسب',2949,2849,3000,2749,2649],['جهاز لوحي',629,700,729,750,739],
   ['هاتف جوال',1799,1999,1899,1699,2000],['حاسب محمول',2229,2429,2329,2529,2629]];
  rows.forEach((row,i)=>row.forEach((v,j)=>cells['ABCDEFG'[j]+(i+1)]={raw:String(v)}));
 }
 if(id==='density-data'){
  ['المقياس','القيمة','التصنيف'].forEach((label,i)=>cells['ABC'[i]+'1']={raw:label});
  ['عدد السكان','المساحة (كم²)','عدد السكان لكل كم²','المساحة للفرد (م²)'].forEach((label,i)=>cells['A'+(i+2)]={raw:label});
 }
 if(id==='language-synonyms'){
  const put=(address,raw)=>cells[address]={raw:String(raw)};
  put('A2','اختبار اللغة');
  for(const [i,label] of ['المجموعة','الكلمة','العدد','المترادفات','المترادفات معًا','طول السلسلة النصية'].entries())put('ABCDEF'[i]+'3',label);
  const groups=[[4,'شخص',['فرد','إنسان','امرؤ']],[7,'سهل',['سلس','يسير','ميسور','هيّن']],[11,'قوي',['شديد','متين']]];
  groups.forEach(([row,word,words],i)=>{
   put('A'+row,i+1);put('B'+row,word);
   words.forEach((synonym,j)=>{put('C'+(row+j),j+1);put('D'+(row+j),synonym);});
  });put('B13','عدد المترادفات الكلي');
 }
 if(id==='fruit-prices'){
  [['المواد','السعر'],['التفاح','2.5'],['البرتقال','3.5'],['الكمثرى','1.5'],['الليمون','4'],['الموز','3.5'],['المجموع','=SUM(B2:B6)']].forEach((row,i)=>row.forEach((raw,j)=>cells['AB'[j]+(i+1)]={raw}));
  cells.D1={raw:'الإجمالي بعد تعديل سعر التفاح'};
 }
 if(id==='continent-capitals'){
  ['البلد','العاصمة','سكان العاصمة','سكان البلد'].forEach((raw,i)=>cells['ABCD'[i]+'1']={raw});
  cells.F1={raw:'إجمالي السكان'};cells.G1={raw:'أكبر عاصمة'};
 }
 if(id==='treasure-route')cells.A1={raw:'بداية'};
 if(['school-sums','field-trip-budget'].includes(id)){
  const headers=['المدرسة','عدد الطلبة في الفصل أ','عدد الطلبة في الفصل ب','عدد الطلبة'];
  if(id==='field-trip-budget')headers.push('التكلفة','التكلفة الإجمالية');
  headers.forEach((raw,i)=>cells['ABCDEF'[i]+'1']={raw});
  cells.A2={raw:'المدرسة 1'};cells.A3={raw:'المدرسة 2'};
  if(id==='field-trip-budget')cells.A4={raw:'المجموع'};
 }
 if(id==='lodging-forecast'){
  ['الرقم','الشهر','متوسط العائد اليومي (ريال)'].forEach((raw,i)=>cells['ABC'[i]+'1']={raw});
  const months='يناير فبراير مارس أبريل مايو يونيو يوليو أغسطس سبتمبر أكتوبر نوفمبر ديسمبر'.split(' ');
  revenue2018.forEach((v,i)=>{cells['A'+(i+2)]={raw:String(i+1)};cells['B'+(i+2)]={raw:months[i]+' 2018'};cells['C'+(i+2)]={raw:String(v)};});
 }
 if(id==='weather-alerts'){
  ['الشهر','المدينة','درجة الحرارة العظمى','متوسط هطول الأمطار','عدد الأحداث'].forEach((raw,i)=>cells['ABCDE'[i]+'2']={raw});
 }
 if(id==='park-budget'){
  for(const [a,raw] of Object.entries({B1:'الكمية',C1:'المساحة (م²)',D1:'النسبة المئوية',E1:'القيمة',A7:'المجموع',A8:'نصف القطر (م)',B8:'50',A9:'الحد الأدنى النظري للتكلفة',G1:'العنصر',H1:'مساحة الوحدة',I1:'تكلفة الوحدة'}))cells[a]={raw};
  parkItems.forEach((item,i)=>item.forEach((v,j)=>cells['GHI'[j]+(i+2)]={raw:String(v)}));
 }
 if(Object.hasOwn(priceReferences,id))seedPrices(cells,id);
 if(id==='repair-formulas'){
  const exercise=[['القيمة الأولى','القيمة الثانية','الناتج'],[8,3,'=SMU(A2:B2)'],['ستة',4,'=A3*B3'],[9,5,'=A4-#REF!'],[12,0,'=A5/B5']];
  exercise.forEach((row,i)=>row.forEach((v,j)=>cells['ABC'[j]+(i+1)]={raw:String(v)}));
 }
 if(id==='mixed-copy'){
  for(const [a,raw] of Object.entries({B2:'10',C2:'12',B3:'14',C3:'2',D2:'=B2+C2',C4:'=C2+$C$3',E2:'=$B2+$C$2'}))cells[a]={raw};
 }
 if(id==='equipment-order'){
  ['المنتج','المتجر','سعر القطعة','خصم القطعة','العدد','السعر النهائي','الإجمالي','انتهاء الضمان','اليوم','الشهر','السنة'].forEach((raw,i)=>cells[String.fromCharCode(65+i)+'1']={raw});
 }
 if(id==='subject-votes'){
  for(const [a,raw] of Object.entries({A1:'نموذج استبيان',A2:'المادة',B2:'الرياضيات',C2:'الفيزياء',D2:'الأدب',E2:'التاريخ',F2:'اللغة العربية',H2:'المجموع',A3:'عدد الأصوات',A4:'النسبة المئوية'}))cells[a]={raw};
 }
 if(id==='text-extract')for(const [address,raw] of Object.entries({A1:'الأبجدية',B4:'البرمجيات',A6:'المعلومات'}))cells[address]={raw};
 if(id==='roster-names'||id==='roster-dates')seedStudentTable(cells,id==='roster-dates');
 if(id==='date-parts'){
  ['التاريخ','اليوم','الشهر','السنة'].forEach((raw,i)=>cells['ABCD'[i]+'1']={raw});
  birthDates.forEach((raw,i)=>cells['A'+(i+2)]={raw});
 }
 if(id==='city-population-plan'){
  cells.A1={raw:'اسم المدينة'};cells.B1={raw:'التعداد السكاني'};
 }
 if(id==='exam-line'||id==='exam-pie'){
  const table=[['الاسم','الاختبار1','الاختبار2','الدرجة'],['محمد',48,44,'أ'],['سعد',44,45,'ب'],['سلمان',35,40,'ب'],['ريان',50,50,'أ'],['الطلبة المتفوقون',2],['الطلبة غير المتفوقين',2]];
  table.forEach((row,i)=>row.forEach((v,j)=>cells['ABCD'[j]+(i+1)]={raw:String(v)}));
 }
 if(id==='class-grades-if')seedGradebook(cells);
 if(id==='climate-if'){
  const rows=[
   ['البلد','محرم','صفر','ربيع الأول','ربيع الثاني','جمادى الأولى','جمادى الثانية','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة','متوسط'],
   ['الجزائر',11.2,11.9,12.8,14.7,17.7,21.3,24.6,25.2,23.2,19.4,15.2,12.1,'=AVERAGE(C5:N5)'],
   ['البحرين',17.2,18,21.2,25.3,30,32.6,34.1,34.2,32.5,29.3,24.5,19.3,'=AVERAGE(C6:N6)']];
  rows.forEach((row,i)=>row.forEach((v,j)=>cells['BCDEFGHIJKLMNO'[j]+(i+4)]={raw:String(v)}));
 }
 if(id==='grocery-if'){
  const values=[['لبن',2,19],['خبز',2,1],['عصير البرتقال',1,2.5],['تفاح',2,5],['بطاطس',3,1.95],['طماطم',1,3.95]];
  ['العنصر','الكمية','السعر','المجموع','التصنيف'].forEach((v,i)=>cells['ABCDE'[i]+'3']={raw:v});
  values.forEach((row,i)=>{const n=i+4;row.forEach((v,j)=>cells['ABC'[j]+n]={raw:String(v)});cells['D'+n]={raw:'=B'+n+'*C'+n};});
 }
 if(id==='food-columns'||id==='shopping-doughnut'){
  const chartRows=id==='food-columns'?[['متوسط أسعار المواد الغذائية'],['','يناير ٢٠٢٣','فبراير ٢٠٢٣','مارس ٢٠٢٣'],...prices.map((r,i)=>[groceries[i+2][0],...r])]:
   [['قائمة التسوق'],['','حصة المنتج من التكلفة الإجمالية'],...shares.map((v,i)=>[groceries[i+2][0],'='+v+'%'])];
  chartRows.forEach((r,i)=>r.forEach((v,j)=>{cells['ABCD'[j]+(i+1)]={raw:String(v)};}));
 }
 if(surveyTask(id)){
  [['الاسم بالكامل','العمر'],...surveyRecords].forEach((r,i)=>r.forEach((v,j)=>cells['AB'[j]+(i+1)]={raw:String(v)}));
 }
 if(id==='friends-sort'){
  const records=[['الاسم','البريد الإلكتروني','رقم الهاتف','العمر','الهواية المفضلة'],...['نورا','بدر','فهد','أمل'].map((n,i)=>[n,'friend'+i+'@example.invalid','000000000'+i,11+i%2,['الرسم','القراءة','السباحة','الجري'][i]])];
  records.forEach((record,i)=>record.forEach((v,j)=>cells['ABCDE'[j]+(i+1)]={raw:String(v)}));
 }
 const roster=['copy-selected-records','database-table','sort-roster','filter-section'].includes(id);
 if(roster)[rosterHeaders,...rosterRows].forEach((r,i)=>r.forEach((v,j)=>{cells['ABCDEFG'[j]+(i+1)]={raw:String(v)};}));
 if(id==='shape-areas'){
  [['الأشكال','القاعدة (سم)','الارتفاع (سم)','المساحة'],['مثلث'],['متوازي أضلاع'],['مستطيل']].forEach((r,i)=>r.forEach((v,j)=>cells['ABCD'[j]+(i+1)]={raw:v}));
 }
 if(id==='research-chart'){cells.A12={raw:'المصدر الأول'};cells.A13={raw:'المصدر الثاني'};}
 const table=['grocery-discount','print-margins'].includes(id)?groceries:id==='preorder-tax'?preorder:null;
 if(table)table.forEach((row,i)=>row.forEach((v,j)=>{cells['ABCDE'[j]+(i+1)]={raw:String(v)};}));
 if(id==='power-percent'){cells.A1={raw:'الحساب من خلال قوى'};cells.A4={raw:'الحساب بالنسبة المئوية'};}
 if(id==='order-operations'){cells.A1={raw:'العملية الحسابية دون أقواس'};cells.A3={raw:'العملية الحسابية بأقواس'};}
 if(['marks-width','marks-format','marks-sum','marks-merge','marks-summary'].includes(id)){marks.forEach((row,i)=>row.forEach((v,j)=>cells['ABCDEF'[j]+(i+1)]={raw:String(v)}));}
 if(id==='marks-insert'||id==='marks-delete'){
  const rows=marks.map(row=>[...row]);
  rows[8]=['التربية الفنية',98,99,99,100];
  if(id==='marks-delete'){
   rows[1].splice(5,0,'متوسط الدرجات');
   rows.splice(8,0,['المهارات الرقمية',100,99,98,100]);
  }
  rows.forEach((row,i)=>row.forEach((v,j)=>cells['ABCDEFG'[j]+(i+1)]={raw:String(v)}));
 }
 if(['travel','votes','cost'].includes(id)){trip.forEach((row,i)=>row.forEach((v,j)=>cells['ABCD'[j]+(i+1)]={raw:String(v)}));}
 if(id==='population-workbook'){
  const labels={A1:'المدينة',A2:'الرياض',A3:'جدة',A4:'مكة',A5:'أعلى تعداد',A6:'أقل تعداد',A8:'المصدر',A9:'الاستنتاج',G1:'المجموع',H1:'المتوسط'};
  for(const [i,col] of [...'BCDEF'].entries())labels[col+'1']=String(2018+i);
  for(const [a,raw] of Object.entries(labels))cells[a]={raw};
 }
 if(id==='marks-summary'){
  cells.G2={raw:'متوسط الدرجات'};cells.A9={raw:'المهارات الرقمية'};cells.A10={raw:'التربية الفنية'};
  [100,99,98,100].forEach((v,i)=>cells['BCDE'[i]+'9']={raw:String(v)});
  [98,99,99,100].forEach((v,i)=>cells['BCDE'[i]+'10']={raw:String(v)});
  cells.A12={raw:'أصغر قيمة Min'};cells.A13={raw:'أكبر قيمة Max'};
 }
 if(id==='cost'){for(const col of ['B','C'])cells[col+'7']={raw:'='+[2,3,4,5,6].map(n=>col+n).join('+')};}
 return {version:1,name:'',files:[],body:{sheetName:'ورقة 1',dir:'rtl',...(id==='library-records'?{otherSheets:[libraryLog()]}:{}),...(id==='store-extend'?{charts:[{kind:'column',source:'A2:F6',title:'مبيعات المتجر',byRows:true}]}:{}),...(id==='fruit-prices'?{charts:[{kind:'column',source:'A1:B6',title:'المواد',labels:true}]}:{}),...(surveyTask(id)?{table:{source:'A1:B6',filters:{}}}:{}),...(id==='friends-sort'?{table:{source:'A1:E5',filters:{}}}:{}),...(roster&&id!=='database-table'?{table:{source:'A1:G7',filters:{}}}:{}),cells,widths:{A:146},heights:id==='marks-delete'?{10:35}:{}}};
}
const error={name:'#NAME?',cycle:'#CYCLE!',value:'#VALUE!',zero:'#DIV/0!',ref:'#REF!'};
function arabicDigits(s){return s.replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/٫/g,'.');}
export function evaluate(cells,address,stack=new Set(),cache=new Map()){
 if(cache.has(address))return cache.get(address);
 if(stack.has(address)||stack.size>=60)return error.cycle;
 const value=cells?.[address]?.raw??'';
 if(typeof value!=='string'||value.length>350)return error.value;
 const src=arabicDigits(value.trim());
 if(['date','hijri','datetime'].includes(cells?.[address]?.numberStyle)){
  const iso=/^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(src),us=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(src);
  if(iso||us){
   const [year,month,day]=iso?iso.slice(1).map(Number):[Number(us[3]),Number(us[1]),Number(us[2])];
   const date=new Date(Date.UTC(year,month-1,day));
   if(date.getUTCFullYear()===year&&date.getUTCMonth()===month-1&&date.getUTCDate()===day)return date.getTime()/86400000+25569;
  }
 }
 if(!src.startsWith('='))return src!==''&&Number.isFinite(Number(src))?Number(src):value;
 if(src.includes('#REF!'))return error.ref;
 const tokens=(value.trim().slice(1).match(/"(?:[^"]|"")*"|\$?[A-Za-z]+\$?[1-9]\d*|[A-Za-z]+|[0-9٠-٩]*[.٫][0-9٠-٩]+|[0-9٠-٩]+|[^\s]/g)||[]).map(t=>t.startsWith('"')?t:arabicDigits(t).toUpperCase().replace(/^(\$?[A-Z]+)\$?([1-9]\d*)$/,(_,col,row)=>col.replace('$','')+row));
 let pos=0;stack.add(address);
 function aggregate(name){
  if(tokens[pos++]!=='(')throw error.value;
  const numbers=[];
  do{
   const first=tokens[pos];
   if(/^[A-Z][1-9]\d*$/.test(first)&&tokens[pos+1]===':'){
    const last=tokens[pos+2];if(!/^[A-Z][1-9]\d*$/.test(last)||+first.slice(1)>10000||+last.slice(1)>10000)throw error.ref;
    pos+=3;
    const lo=Math.min(+first.slice(1),+last.slice(1)),hi=Math.max(+first.slice(1),+last.slice(1));
    const left=first[0]<last[0]?first[0]:last[0],right=first[0]>last[0]?first[0]:last[0];
    for(const key of Object.keys(cells)){
     const row=+key.slice(1);if(key[0]<left||key[0]>right||row<lo||row>hi)continue;
     const v=evaluate(cells,key,stack,cache);if(Object.values(error).includes(v))throw v;if(typeof v==='number')numbers.push(v);
    }
   }else if(/^[A-Z][1-9]\d*$/.test(first)&&[',',';',')'].includes(tokens[pos+1])){
    pos++;if(+first.slice(1)>10000)throw error.ref;
    const v=evaluate(cells,first,stack,cache);if(Object.values(error).includes(v))throw v;if(typeof v==='number')numbers.push(v);
   }else numbers.push(sum());
   if(tokens[pos]===')')break;
   if(![',',';'].includes(tokens[pos++]))throw error.value;
  }while(pos<tokens.length);
  if(tokens[pos++]!==')')throw error.value;
  if(name==='COUNT')return numbers.length;
  if(name==='MIN')return numbers.length?numbers.reduce((a,b)=>Math.min(a,b)):0;
  if(name==='MAX')return numbers.length?numbers.reduce((a,b)=>Math.max(a,b)):0;
  const total=numbers.reduce((a,b)=>a+b,0);
  if(name==='AVERAGE'&&!numbers.length)throw error.zero;
  return name==='AVERAGE'?total/numbers.length:total;
 }
 function atom(){
  const t=tokens[pos++];
  if(t?.startsWith('"')&&t.endsWith('"')&&t.length>=2)return t.slice(1,-1).replace(/""/g,'"');
  if(t==='POWER'){
   if(tokens[pos++]!=='(')throw error.value;
   const base=sum();
   if(![',',';'].includes(tokens[pos++]))throw error.value;
   const exponent=sum();
   if(tokens[pos++]!==')'||typeof base!=='number'||typeof exponent!=='number')throw error.value;
   return base**exponent;
  }
  if(t==='IF'){
   if(tokens[pos++]!=='(')throw error.value;
   const left=sum();let op=tokens[pos++];
   if(['<','>'].includes(op)&&tokens[pos]==='=')op+=tokens[pos++];
   else if(op==='<'&&tokens[pos]==='>')op+=tokens[pos++];
   const right=sum();
   const tests={'=':left===right,'<>':left!==right,'>':left>right,'<':left<right,'>=':left>=right,'<=':left<=right};
   if(!Object.hasOwn(tests,op)||![',',';'].includes(tokens[pos++]))throw error.value;
   function skip(){let depth=0,start=pos;while(pos<tokens.length){const v=tokens[pos];if(depth===0&&[')',',',';'].includes(v))break;pos++;if(v==='(')depth++;else if(v===')')depth--;}if(pos===start||depth!==0)throw error.value;}
   function branchValue(){
    const ref=tokens[pos];
    if(/^[A-Z][1-9]\d{0,3}$/.test(ref)&&[',',';',')'].includes(tokens[pos+1])){
     pos++;const value=evaluate(cells,ref,stack,cache);
     if(Object.values(error).includes(value))throw value;
     return value===''?0:value;
    }
    return sum();
   }
   let chosen;if(tests[op])chosen=branchValue();else skip();
   if(![',',';'].includes(tokens[pos++]))throw error.value;
   if(tests[op])skip();else chosen=branchValue();
   if(tokens[pos++]!==')')throw error.value;return chosen;
  }
  if(['DAY','MONTH','YEAR'].includes(t)){
   if(tokens[pos++]!=='(')throw error.value;
   const serial=Math.floor(sum());
   if(tokens[pos++]!==')'||!Number.isFinite(serial)||serial<0||serial>2958465)throw error.value;
   if(serial===60)return t==='YEAR'?1900:t==='MONTH'?2:29;
   const date=new Date((serial-25569+(serial<60?1:0))*86400000);
   if(serial===0)return t==='YEAR'?1900:t==='MONTH'?1:0;
   return t==='DAY'?date.getUTCDate():t==='MONTH'?date.getUTCMonth()+1:date.getUTCFullYear();
  }
  if(t==='TODAY'||t==='NOW'){
   if(tokens[pos++]!=='('||tokens[pos++]!==')')throw error.value;
   const d=new Date(),day=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000+25569;
   return t==='TODAY'?day:day+(d.getHours()*3600+d.getMinutes()*60+d.getSeconds())/86400;
  }
  if(['CONCAT','LEN','LEFT','RIGHT','MID','SUBSTITUTE'].includes(t)){
   if(tokens[pos++]!=='(')throw error.value;
   const parts=[];
   do{
    const arg=tokens[pos];let v;
    if(arg?.startsWith('"')&&arg.endsWith('"')&&arg.length>=2){v=arg.slice(1,-1).replace(/""/g,'"');pos++;}
    else if(/^[A-Z][1-9]\d{0,3}$/.test(arg)&&[',',';',')'].includes(tokens[pos+1])){v=evaluate(cells,arg,stack,cache);pos++;}
    else v=sum();
    if(Object.values(error).includes(v))throw v;
    parts.push(String(v));if(tokens[pos]===')')break;
    if(![',',';'].includes(tokens[pos++]))throw error.value;
   }while(pos<tokens.length);
   if(tokens[pos++]!==')'||t==='LEN'&&parts.length!==1)throw error.value;
   const [input,second,third,fourth]=parts;
   const chars=Array.from(input);
   const integer=(s,min)=>{const n=Math.trunc(Number(s));if(!Number.isFinite(n)||n<min)throw error.value;return n;};
   if(t==='LEFT'||t==='RIGHT'){
    if(parts.length>2)throw error.value;
    const n=integer(second??1,0);return (t==='LEFT'?chars.slice(0,n):chars.slice(Math.max(0,chars.length-n))).join('');
   }
   if(t==='MID'){
    if(parts.length!==3)throw error.value;
    const start=integer(second,1)-1;return chars.slice(start,start+integer(third,0)).join('');
   }
   if(t==='SUBSTITUTE'){
    if(parts.length!==3&&parts.length!==4)throw error.value;
    const occurrence=fourth===undefined?null:integer(fourth,1);
    if(!second)return input;
    const chunks=input.split(second);
    if(occurrence===null)return chunks.join(third);
    return chunks.map((chunk,i)=>(i===0?'':i===occurrence?third:second)+chunk).join('');
   }
   return t==='LEN'?chars.length:parts.join('');
  }
  if(['SUM','AVERAGE','COUNT','MIN','MAX'].includes(t))return aggregate(t);
  if(t==='+'||t==='-')return (t==='-'?-1:1)*atom();
  if(t==='('){const n=sum();if(tokens[pos++]!==')')throw error.value;return n;}
  if(/^\d*\.?\d+$/.test(t))return Number(t);
  if(/^[A-Z][1-9]\d{0,4}$/.test(t)&&Number(t.slice(1))<=10000){
   const v=evaluate(cells,t,stack,cache);
   if(v==='')return 0;
   if(typeof v!=='number')throw Object.values(error).includes(v)?v:error.value;
   return v;
  }
  if(typeof t==='string'&&/^[A-Z]+$/.test(t))throw error.name;
  throw /^[A-Z]+\d+$/.test(t)?error.ref:error.value;
 }
 function percent(){let n=atom();while(tokens[pos]==='%'){pos++;n/=100;}return n;}
 function power(){let n=percent();while(tokens[pos]==='^'){pos++;n=n**percent();}return n;}
 function mul(){let n=power();while(['*','/'].includes(tokens[pos])){const op=tokens[pos++],v=power();if(op==='/'&&!v)throw error.zero;n=op==='*'?n*v:n/v;}return n;}
 function sum(){let n=mul();while(['+','-'].includes(tokens[pos])){const op=tokens[pos++],v=mul();n=op==='+'?n+v:n-v;}return n;}
 let out;try{out=sum();if(pos!==tokens.length||typeof out!=='string'&&!Number.isFinite(out))out=error.value;}catch(e){out=Object.values(error).includes(e)?e:error.value;}
 stack.delete(address);cache.set(address,out);return out;
}
function formulaWorks(cells,address,inputs,expected){
 if(!cells?.[address]?.raw?.startsWith('='))return false;
 const values=inputs.map(a=>evaluate(cells,a));if(values.some(v=>typeof v!=='number'))return false;
 const near=(a,b)=>Number.isFinite(a)&&Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(b));
 if(!near(evaluate(cells,address),expected(values)))return false;
 return inputs.every((a,i)=>{const copy={...cells,[a]:{raw:String(values[i]+3)}};const changed=values.slice();changed[i]+=3;return near(evaluate(copy,address),expected(changed));});
}
const sum=xs=>xs.reduce((a,b)=>a+b,0);
export function grade(state,task){
 const cells=state?.body?.cells||{};const id=taskId(task)||'secret',checks=[];
 if(id==='numeric-order'){
  const expression=arabicDigits(String(cells.A2?.raw||'')).replace(/\s/g,'');
  return result([[!!cells.A1?.raw?.trim(),'وصف الحساب'],[evaluate(cells,'A2')===1&&expression.includes('2000^2/2000')&&expression.includes('-1999')&&expression.endsWith('^2000'),'تنفيذ الحساب بالأقواس والأسس']]);
 }
 if(id==='reference-order'){
  const refs=['A2','B2','C2','D2'];
  return result([[refs.every((a,i)=>evaluate(cells,a)===[2,3,5,7][i]),'الأعداد الأربعة'],
   [formulaWorks(cells,'B6',refs,([a,b,c,d])=>c**a-d**b+((b/a)*a)**2),'صيغة تعتمد على مراجع المدخلات']]);
 }
 if(id==='surface-percent'){
  return result([[[['B3',15047.83],['C3',2134912.17],['D3',2149960]].every(([a,n])=>evaluate(cells,a)===n),'مساحات الكتاب'],
   ...['B','C'].map(col=>[formulaWorks(cells,col+'4',[col+'3','D3'],([part,total])=>part/total),'حساب الحصة في '+col+'4']),
   [['B4','C4'].every(a=>cells[a]?.numberStyle==='percent'&&cells[a]?.decimals===2),'النسبة بمنزلتين عشريتين']]);
 }
 if(id==='powers-table')return result([[[2,3,4].every((r,i)=>evaluate(cells,'A'+r)===[12,3,5][i]&&evaluate(cells,'B'+r)===[2,5,2][i]),'القيم الأصلية'],
  ...[2,3,4].map(r=>[formulaWorks(cells,'C'+r,['A'+r,'B'+r],([a,b])=>a**b),'قوة مرتبطة بخلايا الصف '+r])]);
 if(id==='grades-columns'){
  const charts=state?.body?.charts||[];
  const grades=charts.filter(c=>c.kind==='column'&&c.source==='A1:C6').map(c=>{
   const color=c.seriesColors?.[1]||'',rgb=/^#[0-9a-f]{6}$/i.test(color)?color.slice(1).match(/../g).map(v=>parseInt(v,16)):[0,0,0];
   return result([[true,'مخطط أعمدة لنطاق الدرجات'],[c.title==='درجات الطلبة في مادة تقنية المعلومات','عنوان المخطط'],
    [c.style==='accent','نمط المخطط'],[c.layout==='values'&&c.labels,'تخطيط يعرض القيم'],[rgb[1]>Math.max(rgb[0],rgb[2]),'لون الاختبار الثاني'],[c.titleEffect==='shadow','نمط نص العنوان']]);
  });
  return grades.sort((a,b)=>b.score-a.score)[0]||result([[false,'أدرج مخطط أعمدة لجدول الدرجات']]);
 }
 if(id==='top-three-diagram'){
  const drawings=state.body.diagrams||[];
  const scores=drawings.map(d=>{
   const rows=d.items.map(v=>arabicDigits(v).replace(/\s+/g,''));
   return result([[d.layout==='vertical','قائمة عمودية'],[rows.length===3,'ثلاثة أشكال'],
    ...[['أسامةسعود','399'],['أحمدوليد','398'],['طلالعبدالرزاق','397']].map(([name,total],i)=>
     [rows[i]?.includes(name)&&rows[i]?.match(/[0-9]+/g)?.includes(total),'صاحب المركز '+(i+1)+' ومجموعه']),
    [d.tone!=='green','تغيير ألوان الرسم'],[d.style!=='flat','تطبيق نمط على الرسم']]);
  });
  return scores.sort((a,b)=>b.score-a.score)[0]||result([[false,'أدرج الرسم في ورقة العمل']]);
 }
 if(id==='store-columns'||id==='store-extend'){
  const extend=id==='store-extend',charts=state.body.charts||[];
  const chart=charts.find(c=>c.kind==='column'&&c.byRows&&
   (extend?['A1:F7','A2:F7']:['A2:F6']).includes(c.source));
  const checks=[[!!chart,'مخطط أعمدة بسلسلة لكل جهاز ونطاق البيانات المطلوب']];
  if(extend)checks.push([String(evaluate(cells,'A7')).trim()==='تلفاز','اسم الجهاز في الصف السابع'],
   [[1399,1599,1799,1899,2000].every((n,i)=>evaluate(cells,'BCDEF'[i]+'7')===n),'مبيعات الجهاز في الأشهر الخمسة']);
  return result(checks);
 }
 if(id==='store-sparks'||id==='store-highlight'){
  const checks=[];
  for(let row=3;row<=6;row++){
   if(id==='store-highlight'){
    checks.push([[...'BCDEF'].every(c=>{const rule=cells[c+row]?.between;return rule?.min===2000&&rule.max===3000&&!!rule.color;}),'قاعدة النطاق للصف '+row]);
   }else{
    const spark=cells['G'+row]?.spark,linked=spark?.columns==='B:F';
    const channel=(color,index)=>{
     if(!/^#[a-f0-9]{6}$/i.test(color))return false;
     const rgb=color.slice(1).match(/../g).map(hex=>parseInt(hex,16));
     return rgb[index]>Math.max(...rgb.filter((_,i)=>i!==index));
    };
    checks.push([linked,'مخطط G'+row],[linked&&channel(spark.lineColor,1),'الخط الأخضر في G'+row],
     [linked&&spark.markers&&channel(spark.markerColor,0),'العلامات الحمراء في G'+row]);
   }
  }
  return result(checks);
 }
 if(id==='density-data'){
  const inputs=['B2','B3'];
  return result([[evaluate(cells,'B2')===11004000&&evaluate(cells,'B3')===131000,'قِيَم الكتاب'],
   [formulaWorks(cells,'B4',inputs,([people,area])=>people/area),'الكثافة السكانية'],
   [formulaWorks(cells,'B5',inputs,([people,area])=>area*1000000/people),'المساحة بالمتر المربع للفرد'],
   [['بيانات','بيانات','معلومات','معلومات'].every((v,i)=>cells['C'+(i+2)]?.raw?.trim()===v),'تمييز البيانات من المعلومات']]);
 }
 if(surveyTask(id)){
  const body=state?.body,table=body?.table,levels=table?.sortLevels||[];
  const rows=surveyRecords.map((_,i)=>[cells['A'+(i+2)]?.raw,Number(cells['B'+(i+2)]?.raw)]);
  const intact=table?.source==='A1:B6'&&surveyRecords.every(([n,a])=>rows.some(([v,b])=>v===n&&b===a));
  if(id==='survey-sort'){
   const compare=(a,b)=>a[1]-b[1]||a[0].localeCompare(b[0],'ar',{numeric:true});
   return result([[intact&&levels.length>0,'سلامة السجلات'],[levels[0]?.col==='B'&&!levels[0].descending,'العمر تصاعديًا'],
    [levels[1]?.col==='A'&&!levels[1].descending,'الاسم ترتيبًا ثانيًا'],[intact&&rows.every((r,i)=>!i||compare(rows[i-1],r)<=0),'ترتيب الصفوف']]);
  }
  const rule=table?.filters?.A;
  return result([[intact&&!!rule,'سلامة السجلات'],[rule?.operator==='contains'&&rule.value==='أحمد','شرط يحتوي على أحمد'],
   [intact&&rows.every(([n],i)=>rowVisible(body,i+2)===n.includes('أحمد')),'إظهار كل الأسماء المطابقة فقط']]);
 }
 if(id==='language-synonyms'){
  const uses=(address,fn)=>String(cells[address]?.raw||'').trim().toUpperCase().startsWith('='+fn+'(');
  for(const [row,count] of [[4,3],[7,4],[11,2]]){
   const addresses=Array.from({length:count},(_,i)=>'D'+(row+i));
   const output='E'+row,length='F'+row;
   const changed={...cells,...Object.fromEntries(addresses.map((a,i)=>[a,{raw:'اختبار'+i}]))};
   const matches=sheet=>{
    const got=evaluate(sheet,output);
    return typeof got==='string'&&JSON.stringify(got.split(/[,،]/).map(x=>x.trim()))===JSON.stringify(addresses.map(a=>sheet[a]?.raw));
   };
   checks.push([uses(output,'CONCAT')&&matches(cells)&&matches(changed),'دمج كلمات المجموعة في '+output]);
   const probe={...cells,[output]:{raw:'نص تجريبي'}};
   checks.push([uses(length,'LEN')&&typeof evaluate(cells,output)==='string'&&evaluate(cells,length)===Array.from(evaluate(cells,output)).length&&evaluate(probe,length)===9,'حساب الطول في '+length]);
  }
  const counts=Array.from({length:9},(_,i)=>'C'+(4+i));
  checks.push([uses('C13','COUNT')&&evaluate(cells,'C13')===9&&counts.every(a=>evaluate({...cells,[a]:{raw:''}},'C13')===8),'عدّ الخلايا الرقمية في C13']);
  return result(checks);
 }
 if(id==='weekly-study'){
  const records=Object.values(cells),used=records.filter(c=>c.raw?.trim());
  const norm=s=>String(s||'').replace(/[أإآ]/g,'ا');
  const days=['الاحد','الاثنين','الثلاثاء','الاربعاء','الخميس'];
  const dayCount=days.filter(day=>used.some(c=>norm(c.raw).includes(day))).length;
  const dated=Object.entries(cells).some(([key,c])=>['date','hijri','datetime'].includes(c.numberStyle)&&Number.isFinite(evaluate(cells,key)));
  return result([[dayCount>=2&&used.length>dayCount,'أيام ومواد دراسية'],[used.some(c=>c.bold||c.font||c.size||c.color),'تنسيق الخط'],[used.length>0&&used.every(c=>c.align||c.vertical),'محاذاة البيانات'],[dated,'تاريخ بتنسيق مناسب'],[records.some(c=>c.icon?.id==='calendar'||c.icon?.id==='clock'),'أيقونة للتاريخ أو الوقت'],[records.some(c=>['tasks','note'].includes(c.icon?.id)),'أيقونة لمهمة'],[named(state)&&norm(state.name).replace(/\.xlsx$/i,'').trim()==='جدول الدراسة الاسبوعي','حفظ الجدول بالاسم المطلوب']]);
 }
 if(id==='fruit-prices'){
  const apple=evaluate(cells,'B2'),total=evaluate(cells,'B7');
  const changed=Number.isFinite(apple)&&apple>0&&apple!==2.5;
  return result([[changed,'تغيير سعر التفاح'],[changed&&formulaWorks(cells,'B7',['B2','B3','B4','B5','B6'],sum)&&evaluate(cells,'D2')===total,'تسجيل الإجمالي بعد إعادة الحساب']]);
 }
 if(id==='continent-capitals'){
  const rows=Object.keys(cells).filter(a=>/^A[1-9]\d*$/.test(a)&&a!=='A1'&&cells[a]?.raw?.trim()).map(a=>a.slice(1));
  const valid=rows.length>=2&&rows.length<=250&&new Set(rows.map(r=>cells['A'+r].raw.trim())).size===rows.length&&rows.every(r=>cells['B'+r]?.raw?.trim()&&Number.isSafeInteger(evaluate(cells,'C'+r))&&evaluate(cells,'C'+r)>0&&Number.isSafeInteger(evaluate(cells,'D'+r))&&evaluate(cells,'D'+r)>=evaluate(cells,'C'+r));
  const largest=valid?Math.max(...rows.map(r=>evaluate(cells,'C'+r))):0;
  return result([[/آسيا|اسيا|أفريقيا|إفريقيا|افريقيا|أوروبا|اوروبا|أمريكا|امريكا|أستراليا|استراليا|أوقيانوسيا/.test(state?.body?.sheetName||''),'اسم القارة'],[valid,'بلدان وعواصم وأعداد سكان صالحة'],[valid&&formulaWorks(cells,'F2',rows.map(r=>'D'+r),sum),'مجموع مرتبط ببيانات البلدان'],[valid&&rows.some(r=>evaluate(cells,'C'+r)===largest&&cells['B'+r].raw.trim()===cells.G2?.raw?.trim()),'العاصمة الأكثر سكانًا في الجدول']]);
 }
 if(id==='treasure-route')return result([[cells.A4?.raw?.trim()==='الكنز'&&Object.values(cells).filter(c=>c.raw?.trim()==='الكنز').length===1,'تحديد خلية الوصول ووضع علامة الكنز فيها']]);
 if(id==='school-styles'){
  const labels=['A2','A3','A4'].every(a=>cells[a]?.raw?.trim());
  const totals=[['B2',10],['C2',10],['B3',12],['C3',12],['B4',11],['C4',9]];
  const columns=[...'ABC'];
  return result([[labels&&totals.every(([a,n])=>evaluate(cells,a)===n),'بيانات المدارس الثلاث'],[columns.every(c=>cells[c+'1']?.bold&&cells[c+'1'].raw?.trim()),'رؤوس الأعمدة الغامقة'],[new Set(columns.map(c=>cells[c+'1']?.fill)).size===3&&columns.every(c=>cells[c+'1']?.fill&&[2,3,4].every(n=>cells[c+n]?.fill===cells[c+'1'].fill)),'تعبئة الأعمدة بثلاثة ألوان']]);
 }
 if(id==='school-sums'||id==='field-trip-budget'){
  checks.push([['B2','C2','B3','C3'].every((a,i)=>evaluate(cells,a)===(i<2?10:12)),'أعداد الطلبة في الفصلين']);
  for(const r of [2,3])checks.push([formulaWorks(cells,'D'+r,['B'+r,'C'+r],sum),'مجموع طلبة المدرسة في D'+r]);
  if(id==='field-trip-budget'){
   checks.push([evaluate(cells,'E2')===30&&evaluate(cells,'E3')===40,'تكلفة الفرد لكل رحلة']);
   for(const r of [2,3])checks.push([formulaWorks(cells,'F'+r,['D'+r,'E'+r],([a,b])=>a*b),'تكلفة الرحلة في F'+r]);
   for(const c of ['B','C','D','F'])checks.push([formulaWorks(cells,c+'4',[c+'2',c+'3'],sum)||(c==='D'&&formulaWorks(cells,'D4',['B4','C4'],sum)),'إجمالي '+c+'4']);
  }
  return result(checks);
 }
 if(id==='data-study'){
  const entries=Object.values(cells),f=state?.body?.forecast;let points=[];
  if(f)try{points=forecast(cells,f);}catch{}
  return result([[entries.some(c=>/بطالة|حوادث|مبيعات|مصابين|عمرة|حج/.test(c.raw)),'موضوع الدراسة'],[entries.some(c=>c.choices?.length>=2&&c.choices.every(v=>/^\d{4}$/.test(v))&&c.choices.includes(c.raw)),'اختيار سنة من قائمة'],[entries.some(c=>c.validation?.kind==='decimal'&&c.validation.min===0&&c.raw!==''&&Number(c.raw)>=0),'التحقق من القياسات'],[points.length>0&&['line','column'].includes(f?.chart),'تنبؤ قابل لإعادة الحساب ومخطط']]);
 }
 if(id==='lodging-forecast'){
  const f=state?.body?.forecast;
  return result([[f?.timeline==='A2:A13'&&f?.values==='C2:C13'&&revenue2018.every((v,i)=>Number(cells['C'+(i+2)]?.raw)===v),'جدول المصدر'],[f?.chart==='column','المخطط العمودي'],[f?.end===48,'نهاية التنبؤ'],[f?.confidence===75,'مستوى الثقة']]);
 }
 if(id==='weather-alerts'){
  const bands=[['C','decimal',20,45,true],['D','decimal',0,30,false],['E','integer',1,null,false]];
  return result(bands.flatMap(([column,kind,min,max,strict])=>{
   const rules=Array.from({length:15},(_,i)=>cells[column+(i+3)]?.validation);
   return [[rules.every(r=>r?.kind===kind&&r.min===min&&r.max===max&&!!r.strictMin===strict&&!!r.strictMax===strict),'قاعدة العمود '+column],[rules.every(r=>typeof r?.message==='string'&&r.message.trim().length>0),'رسالة تنبيه العمود '+column]];
  }));
 }
 if(id==='range-five'){
  const rows=Array.from({length:10},(_,i)=>i+3);
  return result(rows.map(row=>[['A','B'].every(col=>{const r=cells[col+row]?.validation;return r&&r.min===-5&&r.max===5&&!r.strictMin&&!r.strictMax&&!r.message;}),'نطاق الصف '+row]));
 }
 if(id==='negative-six'||id==='year-column'){
  const year=id==='year-column',entries=Object.entries(cells).filter(([,c])=>c.validation);
  const matches=entries.filter(([,c])=>{const r=c.validation;return r.kind==='integer'&&!r.strictMin&&!r.strictMax&&r.min===(year?1000:-999999)&&r.max===(year?9999:-1);});
  return result([[matches.length>0,'نوع العدد وحدوده'],[matches.length>=2&&(!year||new Set(matches.map(([a])=>a[0])).size===1),'تطبيق القاعدة على خلايا متعددة']]);
 }
 if(id==='world-statistics'||id==='survey-results'){
  const entries=Object.entries(cells),body=state.body||{};
  const rows=entries.filter(([k,c])=>/^B(?:[3-9]|[1-9]\d+)$/.test(k)&&c.raw?.trim());
  const valid=c=>Array.isArray(c?.choices)&&c.choices.length>=2&&c.choices.includes(c.raw);
  if(id==='survey-results')return result([[entries.filter(([,c])=>c.raw?.trim()).length>=4,'نتائج الاستبانة'],[entries.some(([,c])=>valid(c)),'اختيار إجابة من قائمة'],[body.protected&&entries.some(([,c])=>c.locked&&c.raw),'حماية البيانات'],[named(state),'حفظ المصنف']]);
  return result([[body.background?.startsWith('data:image/jpeg;'),'خلفية الورقة'],[body.frozenRows===2,'تجميد أول صفين'],[rows.length>0&&rows.every(([k])=>/^[A-Z]{3}$/.test(cells['D'+k.slice(1)]?.raw||'')),'رموز العملات'],[/UTC/i.test(cells.E2?.raw)&&rows.length>0&&rows.every(([k])=>valid(cells['E'+k.slice(1)])),'قائمة المناطق الزمنية'],[body.headerDateTime,'رأس التاريخ والوقت'],[body.protected&&rows.length>0&&rows.every(([,c])=>c.locked),'تأمين بيانات العمود B'],[named(state),'حفظ المصنف']]);
 }
 if(id==='after-school-chart'){
  const charts=state.body.charts||[];
  const bar=charts.some(ch=>ch.kind==='column'&&ch.source==='A2:G8'&&chartData(cells,ch.source,ch.byRows).series.every(s=>s.points.filter(Number.isFinite).length>=5));
  const pie=charts.some(ch=>{if(ch.kind!=='pie'||!/^B7:G7\s*[,;]\s*B10:G10$/i.test(ch.source))return false;const d=chartData(cells,ch.source,ch.byRows);return d.labels.every(Boolean)&&d.series[0].points.every(n=>Number.isFinite(n)&&n>=0)&&d.series[0].points.some(n=>n>0);});
  return result([[bar,'أعمدة لساعات الأنشطة'],[[...'BCDEFG'].every(c=>cells[c+'10']?.raw?.startsWith('=')&&Number.isFinite(evaluate(cells,c+'10'))),'صيغ الإجماليات في الصف العاشر'],[pie,'مخطط دائري بالعناوين والقيم من النطاقين المطلوبين']]);
 }
 if(['research-graphs','invoice-diagram'].includes(id)){
  const body=state.body,charts=(body.charts||[]).filter(ch=>{try{return chartData(cells,ch.source,ch.byRows).series.some(s=>s.points.filter(Number.isFinite).length>=2);}catch{return false;}});
  const sparkCells=Object.entries(cells).filter(([a,c])=>c.spark&&sparkValues(cells,+a.slice(1),c.spark.columns,evaluate).filter(Number.isFinite).length>=2);
  const diagram=(body.diagrams||[]).some(d=>d.items?.some(t=>t.trim().length>=5)&&d.tone!=='green'&&d.style==='raised');
  if(id==='invoice-diagram')return result([[sparkCells.filter(([a])=>/^D(?:[1-9]|1[0-4])$/.test(a)).length>=2,'مخططات مصغرة لبيانات الفواتير'],[new Set(charts.map(ch=>ch.source)).size>=2,'مخططان بنطاقين مختلفين'],[charts.filter(ch=>ch.width&&ch.width!==540).length>=2,'تعديل أحجام المخططين'],[diagram,'رسم ملخص مع تعديل اللون والنمط'],[named(state),'حفظ التغييرات']]);
  return result([[charts.length>0,'مخطط يرتبط بالبيانات'],[sparkCells.length>=2,'مخططات مصغرة بجوار البيانات'],[Object.entries(cells).some(([a,c])=>c.between&&Number.isFinite(evaluate(cells,a))),'تطبيق قاعدة تنسيق على بيانات عددية'],[diagram,'رسم للنتائج بألوان ونمط مختارين'],[Object.values(cells).some(c=>/https?:\/\/\S+/.test(c.raw)||/المصدر\s*[:：]\s*\S+/.test(c.raw)),'توثيق المصادر'],[named(state),'حفظ ملف المشروع']]);
 }
 if(id==='animal-habitats'||id==='produce-types'){
  const body=state.body,t=body.table,b=bounds(t?.source);
  if(!b||b.left!=='A'||b.right<'B'||b.bottom-b.top>100)return result([[false,'نسّق سجلاتك كجدول يبدأ بالعمود A ويشمل B']]);
  const rows=Array.from({length:b.bottom-b.top},(_,i)=>[cells['A'+(b.top+i+1)]?.raw?.trim(),cells['B'+(b.top+i+1)]?.raw?.trim()]);
  const ready=rows.length>=3&&rows.every(pair=>pair.every(Boolean))&&new Set(rows.map(r=>r[0])).size===rows.length&&new Set(rows.map(r=>r[1])).size>1;
  const desc=t.sortLevels?.[0]?.descending;
  const sorted=ready&&t.sortLevels?.[0]?.col==='B'&&rows.every((r,i)=>!i||(desc?-1:1)*rows[i-1][1].localeCompare(r[1],'ar',{numeric:true})<=0);
  const matches=new Set((body.lookups||[]).filter(pair=>rows.some(r=>r[0]===pair[0]&&r[1]===pair[1])).map(pair=>pair[0]));
  return result([[ready&&!!cells['A'+b.top]?.raw&&!!cells['B'+b.top]?.raw,'جدول بأسماء مختلفة وتصنيفين على الأقل؛ يراجع المعلم صحة المعلومات'],[sorted,'تصنيف السجلات بالعمود الثاني'],[ready&&matches.size>=1,'استرجاع سجل صحيح بالتصفية'],[ready&&matches.size>=2&&!Object.keys(t.filters||{}).length,'استرجاع سجل آخر وإعادة عرض الجدول كاملًا']]);
 }
 if(id==='copy-selected-records'){
  const match=(r,data)=>data.every((v,i)=>cells['ABCDEFG'[i]+r]?.raw===String(v));
  return result([[match(10,rosterRows[0]),'نسخ السجل الثاني كاملًا'],[match(11,rosterRows[2]),'نسخ السجل الرابع بعده مباشرة'],[rosterRows.every((r,i)=>match(i+2,r))&&match(10,rosterRows[0]),'بقاء السجلات الأصلية سليمة']]);
 }
 if(id==='friends-table'||id==='friends-sort'){
  const sort=id==='friends-sort',count=sort?5:4;
  const records=Array.from({length:count},(_,i)=>[...'ABCDE'].map(c=>(cells[c+(i+2)]?.raw||'').trim()));
  const names=records.map(r=>r[0]),headers=[/اسم/,/بريد/,/هاتف|جوال/,/عمر/,/هواي/];
  const table=bounds(state.body.table?.source);
  checks.push([headers.every((re,i)=>re.test(cells['ABCDE'[i]+'1']?.raw||'')),'الحقول الخمسة'],[new Set(names).size===count&&records.every(([n,email,phone,age,hobby])=>n&&/^[^@ ]+@[^@ ]+\.[^@ ]+$/.test(email)&&/^[+٠-٩0-9 -]{4,20}$/.test(phone)&&Number(arabicDigits(age))>0&&hobby),'اكتمال السجلات بأسماء مختلفة'],[table&&table.left==='A'&&table.top===1&&table.right>='E'&&table.bottom>=count+1,'تنسيق النطاق كاملًا كجدول']);
  if(sort)checks.push([names.every((n,i)=>n&&(!i||names[i-1].localeCompare(n,'ar')<=0)),'ترتيب الأسماء أبجديًا']);
  else checks.push([named(state)&&/^friends(?:\.xlsx)?$/i.test(state.name),'حفظ المصنف باسم Friends']);
  return result(checks);
 }
 if(id==='activity-charts'){
  const pages=worksheets(state.body),normalize=value=>String(value).trim().replace(/[أإآ]/g,'ا');
  const chosen=['القراءة','التمرين','التنشئة الاجتماعية','النوم','الطبخ','التنظيف','أخرى'].map(normalize);
  let best=result([[false,'أضف ورقة لتحليل بيانات المصدر']]);
  for(const page of pages){
   const plots=(page.charts||[]).flatMap(ch=>{try{const d=chartData(page.cells,ch.source,ch.byRows);return d.series.some(s=>s.points.every(Number.isFinite))?[d]:[];}catch{return [];}});
   const selected=plots.find(d=>d.labels.length===7&&chosen.every(n=>d.labels.map(normalize).includes(n)));
   const whole=plots.find(d=>d.labels.length>7&&chosen.every(n=>d.labels.map(normalize).includes(n)));
   const copied=pages.some(p=>{
    if(p===page||!whole||!selected)return false;
    const entries=Object.entries(p.cells);
    return [whole,selected].every(plot=>plot.labels.every((label,i)=>entries.some(([address,cell])=>{
     if(normalize(cell.raw)!==normalize(label))return false;
     const row=address.slice(1),col=address.charCodeAt(0);
     return plot.series.every((series,j)=>Number.isFinite(series.points[i])&&evaluate(p.cells,String.fromCharCode(col+j+1)+row)===series.points[i]);
    })));
   });
   const score=result([[!!selected,'مخطط الأنشطة السبعة'],[!!whole,'مخطط جميع الأنشطة'],[copied,'احتفاظ المصنف بورقة البيانات الأصلية'],[['J2','J3','J4'].every(a=>(page.cells[a]?.raw||'').trim().length>=8),'شرح المخططين وتلخيص النتائج؛ يراجع المعلم النص'],[named(state),'حفظ المصنف']]);
   if(score.score>=best.score)best=score;
  }
  return best;
 }
 if(id==='five-marks-chart'){
  const names=[2,3,4,5,6].map(r=>cells['A'+r]?.raw?.trim()),values=[2,3,4,5,6].map(r=>evaluate(cells,'B'+r));
  const rows=names.every(Boolean)&&new Set(names).size===5&&values.every(n=>Number.isFinite(n)&&n>=0);
  const chart=(state.body.charts||[]).some(c=>c.kind==='column'&&['A1:B6','A2:B6'].includes(c.source));
  return result([[rows,'خمسة أسماء مميزة ودرجاتها'],[!!cells.A1?.raw?.trim()&&!!cells.B1?.raw?.trim(),'عنوانا العمودين'],[rows&&chart,'مخطط أعمدة مرتبط بدرجات الطلبة الخمسة']]);
 }
 if(id==='test-percentages'){
  const rows=Array.from({length:11},(_,i)=>i+2);
  const refs=r=>['BCD','CDE'].map(cols=>[...cols].map(c=>c+r)).find(addrs=>formulaWorks(cells,'F'+r,addrs,sum));
  const inputs=rows.map(refs),hasFormulas=(column,fn)=>rows.every((r,i)=>inputs[i]&&formulaWorks(cells,column+r,inputs[i],fn));
  return result([[inputs.every(Boolean),'جمع درجات الاختبارات الثلاثة لكل طالب'],[hasFormulas('G',xs=>sum(xs)/3),'متوسط يتغير بتغير الدرجات'],[hasFormulas('H',xs=>sum(xs)/30)&&rows.every(r=>cells['H'+r]?.numberStyle==='percent'),'حساب النسبة وعرضها بالمئة'],[evaluate(cells,'F5')===20&&Math.round(evaluate(cells,'G5')*10)===67&&Math.round(evaluate(cells,'H5')*1000)===667&&cells.G5?.decimals===1&&cells.H5?.decimals===1,'نتائج أحمد كما تظهر في الكتاب'],[named(state),'حفظ المصنف']]);
 }
 if(id==='invoice-totals'){
  const amounts=[];
  for(let r=3;r<=14;r++){
   if(!['B','C'].every(c=>Number.isFinite(evaluate(cells,c+r))))break;
   amounts.push('D'+r);
  }
  const filled=amounts.length>=2&&amounts.every(key=>formulaWorks(cells,key,['B'+key.slice(1),'C'+key.slice(1)],sum));
  const extreme=(label,fn,select)=>{
   const entry=Object.entries(cells).find(([,c])=>String(c.raw||'').includes(label));
   if(!entry||!filled)return false;
   const addr=entry[0],dest=String.fromCharCode(addr.charCodeAt(0)+1)+addr.slice(1);
   if(!new RegExp('^=\\s*'+fn+'\\s*\\(','i').test(cells[dest]?.raw||''))return false;
   const values=amounts.map(a=>evaluate(cells,a)),expected=select(...values);
   return evaluate(cells,dest)===expected&&amounts.every(a=>{
    const v=expected+(fn==='MAX'?100:-100);return evaluate({...cells,[a]:{raw:String(v)}},dest)===v;
   });
  };
  return result([[formulaWorks(cells,'D3',['B3','C3'],sum),'إجمالي أكتوبر'],[filled,'تعبئة إجمالي كل شهر'],[extreme('أعلى','MAX',Math.max),'أعلى استهلاك'],[extreme('أقل','MIN',Math.min),'أقل استهلاك'],[named(state),'حفظ المصنف']]);
 }
 if(id==='sports-layout'||id==='sports-totals'){
  const rows=[3,4,5,6,7];
  const valid=rows.every(r=>cells['A'+r]?.raw?.trim()&&['B','C'].every(c=>{
   const value=evaluate(cells,c+r);return Number.isInteger(value)&&value>=0;
  }));
  if(id==='sports-layout'){
   const body=state.body, adjusted=Object.entries(body.widths||{}).some(([c,w])=>'ABC'.includes(c)&&w!==(c==='A'?146:85))||Object.keys(body.heights||{}).some(r=>Number(r)<=7);
   return result([[valid,'بيانات الرياضات وأصوات الفصلين'],[evaluate(cells,'B3')===10,'تعديل العدد الذي انتقل إلى B3'],[cells.A1?.raw==='الرياضات المفضلة'&&body.merges?.includes('A1:C1'),'عنوان مدمج'],[[2,...rows].every(r=>[...'ABC'].every(c=>cells[c+r]?.align==='center')),'توسيط خلايا الجدول'],[adjusted,'تعديل أبعاد الجدول'],[named(state),'حفظ المصنف']]);
  }
  const votes=rows.map(r=>evaluate(cells,'B'+r)+evaluate(cells,'C'+r));
  return result([[valid&&cells.D1?.raw?.trim()==='مجموع أصوات الطلبة','عنوان العمود وبيانات التصويت'],[valid&&rows.every(r=>formulaWorks(cells,'D'+r,['B'+r,'C'+r],sum)),'حساب مجموع كل رياضة'],...['B','C'].map(c=>[valid&&formulaWorks(cells,c+'8',rows.map(r=>c+r),sum),'مجموع الفصل في '+c+'8']),[valid&&rows.some((r,i)=>votes[i]===Math.max(...votes)&&cells.E8?.raw?.trim()===cells['A'+r]?.raw?.trim()),'تحديد الرياضة الأعلى تصويتًا']]);
 }
 if(id==='utility-bills'){
  const series=(state.body.charts||[]).flatMap(ch=>{try{return [{...ch,data:chartData(cells,ch.source,ch.byRows)}];}catch{return [];}});
  const months=series.some(ch=>ch.kind==='column'&&ch.data.series.filter(s=>s.points.filter(Number.isFinite).length>=8).length>=2);
  const line=series.some(ch=>ch.kind==='line'&&ch.data.series.some(s=>s.points.filter(Number.isFinite).length>=8));
  const sparks=Array.from({length:12},(_,i)=>cells['E'+(i+3)]?.spark);
  const effective=sparks.filter((s,i)=>s&&sparkValues(cells,i+3,s.columns,evaluate).filter(Number.isFinite).length>=2);
  return result([[months,'مخطط أعمدة يقارن سلسلتين عبر ثمانية أشهر'],[line,'مخطط خطي للإجمالي؛ يراجع المعلم اختيار السلسلة'],
   [sparks.every(s=>s?.markers)&&effective.length>=8,'مخططات مصغرة بنقاط مميزة في E3:E14'],
   [Object.entries(cells).some(([a,c])=>Number.isFinite(evaluate(cells,a))&&c.between?.min===50&&c.between?.max===60&&/^#(?:ff0000|f00)$/i.test(c.between.color)),'قاعدة تعبئة حمراء للقيم بين ٥٠ و٦٠'],[named(state),'حفظ المصنف']]);
 }
 if(id==='store-sales'){
  const relative=(origin,dest,dx,dy)=>{
   const raw=cells[origin]?.raw,actual=cells[dest]?.raw;
   if(!raw?.startsWith('=')||!actual?.startsWith('=')||!/[A-Z]\$?\d/i.test(raw)||!Number.isFinite(evaluate(cells,dest)))return false;
   const norm=f=>f.toUpperCase().replace(/\s/g,'');
   return norm(copyFormula(raw,dx,dy))===norm(actual)&&norm(raw)!==norm(actual);
  };
  const ready=(r)=>[...'FGHI'].every(c=>Number.isFinite(evaluate(cells,c+r)));
  return result([[Array.from({length:11},(_,i)=>relative('F10','F'+(11+i),0,i+1)).every(Boolean),'تعبئة صيغ الكاميرا على الأشهر'],
   [[...'GHI'].every((c,i)=>Array.from({length:12},(_,j)=>relative('F'+(10+j),c+(10+j),i+1,0)).every(Boolean)),'تعبئة إيرادات الأجهزة الأربعة'],
   [ready(23)&&[...'GHI'].every((c,i)=>relative('F23',c+'23',i+1,0)),'صيغ الضريبة المنسوخة أفقيًا']]);
 }
 if(id==='park-budget'){
  const rows=[2,3,4,5,6],item=r=>parkItems.find(([name])=>name===cells['A'+r]?.raw?.trim());
  const valid=rows.every(r=>item(r)&&Number.isInteger(evaluate(cells,'B'+r))&&evaluate(cells,'B'+r)>0);
  return result([[valid&&new Set(rows.map(r=>item(r)[0])).size===5,'خمسة عناصر مختلفة وكميات موجبة'],
   [formulaWorks(cells,'C7',['B8'],([r])=>3.14*r*r)&&evaluate(cells,'B8')===50,'مساحة الحديقة الدائرية'],
   [valid&&rows.every(r=>formulaWorks(cells,'C'+r,['B'+r],([n])=>n*item(r)[1])),'مساحات العناصر'],
   [rows.every(r=>formulaWorks(cells,'D'+r,['C'+r,'C7'],([area,total])=>area/total*(cells['D'+r]?.numberStyle==='percent'?1:100))),'نسب التغطية'],
   [valid&&rows.every(r=>formulaWorks(cells,'E'+r,['B'+r],([n])=>n*item(r)[2])),'تكاليف العناصر'],
   [formulaWorks(cells,'E7',rows.map(r=>'E'+r),sum),'التكلفة الإجمالية'],
   [formulaWorks(cells,'E9',['C7'],([area])=>area*20),'أرخص تغطية تبلغ ٢٠ ريالًا للمتر، فتتجاوز الميزانية عند تغطية الحديقة كاملة']]);
 }
 if(Object.hasOwn(priceReferences,id))return gradePrices(cells,id,formulaWorks);
 if(id==='repair-formulas'){
  const ops=[([a,b])=>a+b,([a,b])=>a*b,([a,b])=>a-b,([a,b])=>a/b];
  return result(ops.map((op,i)=>{
   const r=i+2,inputs=['A'+r,'B'+r];
   const original=[[8,3],[6,4],[9,5],[12,2]][i];
   return [inputs.every((a,j)=>evaluate(cells,a)===original[j])&&formulaWorks(cells,'C'+r,inputs,op),'إصلاح الخطأ في C'+r];
  }));
 }
 if(id==='mixed-copy'){
  const expected={D3:['=B3+C3',16],B4:['=B2+$C$3',12],E3:['=$B3+$C$2',26]};
  return result(Object.entries(expected).map(([a,[raw,n]])=>[cells[a]?.raw?.replace(/\s/g,'').toUpperCase()===raw&&evaluate(cells,a)===n,'الصيغة المنسوخة في '+a]));
 }
 if(id==='equipment-order'){
  const rows=Object.keys(cells).filter(a=>/^A[1-9]\d*$/.test(a)&&+a.slice(1)>1&&cells[a]?.raw?.trim()).map(a=>a.slice(1));
  const every=fn=>rows.length>=2&&rows.every(fn);
  return result([[every(r=>cells['B'+r]?.raw?.trim()&&evaluate(cells,'C'+r)>0&&evaluate(cells,'D'+r)>=0&&evaluate(cells,'D'+r)<=evaluate(cells,'C'+r)&&Number.isInteger(evaluate(cells,'E'+r))&&evaluate(cells,'E'+r)>0),'بيانات المنتجات والمتاجر والكميات'],
   [every(r=>formulaWorks(cells,'F'+r,['C'+r,'D'+r],([p,d])=>p-d)),'سعر القطعة بعد الخصم'],
   [every(r=>formulaWorks(cells,'G'+r,['C'+r,'D'+r,'E'+r],([p,d,q])=>(p-d)*q)),'إجمالي كل منتج'],
   [every(r=>{const a='H'+r,date=cells[a]?.raw;if(!/^\d{2}\/\d{2}\/\d{4}$/.test(date))return false;
    return [date,'03/07/2031'].every(v=>[...'IJK'].every((col,i)=>cells[col+r]?.raw?.startsWith('=')&&evaluate({...cells,[a]:{raw:v}},col+r)===v.split('/')[i]));}),'تفصيل تاريخ انتهاء الضمان']]);
 }
 if(id==='subject-votes'){
  const refs=[...'BCDEF'].map(c=>c+'3');
  checks.push([refs.every((a,i)=>evaluate(cells,a)===voteCounts[i]),'إدخال أصوات الاستبيان'],[formulaWorks(cells,'H3',refs,sum),'مجموع الأصوات']);
  for(const [i,c] of [...'BCDEF'].entries())checks.push([formulaWorks(cells,c+'4',refs,v=>v[i]/sum(v))&&cells[c+'4'].numberStyle==='percent','حصة المادة في '+c+'4']);
  return result(checks);
 }
 if(id==='text-extract'){
  return result([['C4','B4','LEFT',v=>v.slice(0,4)],['B6','A6','RIGHT',v=>v.slice(-5)],['B1','A1','MID',v=>v.slice(2,6)]].map(([dest,src,fn,extract])=>{
   const raw=cells[dest]?.raw||'';
   const valid=[cells[src]?.raw,'أرقام وحروف'].every(value=>typeof value==='string'&&evaluate({...cells,[src]:{raw:value}},dest)===extract(value));
   return [raw.toUpperCase().includes(fn+'(')&&valid,'استخدام '+fn+' في '+dest];
  }));
 }
 if(id==='roster-names'||id==='roster-dates')return gradeStudentTable(cells,id==='roster-dates',evaluate);
 if(id==='date-parts'){
  for(const [i,col] of [...'BCD'].entries())for(const [j,date] of birthDates.entries()){
   const r=j+2,a=col+r,src='A'+r;
   const ok=cells[src]?.raw===date&&cells[a]?.raw?.startsWith('=')&&[date,'07/02/98'].every(v=>evaluate({...cells,[src]:{raw:v}},a)===v.split('/')[i]);
   checks.push([ok,'استخراج '+['اليوم','الشهر','السنة'][i]+' في '+a]);
  }
  return result(checks);
 }
 if(id==='library-design'||id==='library-records')return gradeLibrary(state?.body,id==='library-design');
 if(id==='nutrition-filter'){
  const table=state?.body?.table,b=bounds(table?.source);if(!b)return result([[false,'تنسيق البيانات كجدول بعناوين']]);
  const cols=Array.from({length:b.right.charCodeAt(0)-b.left.charCodeAt(0)+1},(_,i)=>String.fromCharCode(b.left.charCodeAt(0)+i));
  const find=regex=>cols.find(c=>regex.test(String(evaluate(cells,c+b.top))));
  const data=Array.from({length:b.bottom-b.top},(_,i)=>i+1+b.top).filter(r=>cols.some(c=>String(evaluate(cells,c+r)).trim()));
  const k=find(/بوتاسيوم/),na=find(/صوديوم/),carb=find(/كربوهيدرات/),water=find(/الماء|ماء/),f=table.filters||{};
  return result([[data.length>1&&!!k&&!!na,'حقول التغذية والسجلات'],[carb&&water&&table.sortLevels?.[0]?.col===carb&&table.sortLevels?.[1]?.col===water,'الفرز حسب الكربوهيدرات ثم الماء'],[k&&f[k]?.operator==='greater'&&f[k].value===200,'شرط البوتاسيوم'],[na&&f[na]?.operator==='less'&&f[na].value===100,'شرط الصوديوم']]);
 }
 if(id==='city-population-plan'){
  const normalize=v=>String(v||'').trim().replace(/[أإآ]/g,'ا');
  const options=['الرياض','جدة','مكة','المدينة المنورة','الدمام','تبوك','أبها','بريدة'].map(normalize);
  const seen=new Set();
  return result([2,3,4,5,6].flatMap(row=>{
   const city=normalize(evaluate(cells,'A'+row)),value=evaluate(cells,'B'+row);
   const unique=options.includes(city)&&!seen.has(city);seen.add(city);
   return [[unique,'مدينة مختلفة في الصف '+row],[unique&&Number.isSafeInteger(value)&&value>0,'تعداد سكاني عددي في الصف '+row]];
  }));
 }
 if(id==='exam-line'||id==='exam-pie'){
  const line=id==='exam-line',source=line?'A1:C5':'A6:B7';
  const charts=(state.body.charts||[]).filter(c=>c.source===source&&c.kind===(line?'line':'pie'));
  const best=charts.sort((a,b)=>Number(b.labels)+Number(b.title==='الدرجات')-Number(a.labels)-Number(a.title==='الدرجات'))[0];
  return result([[!!best,'نوع المخطط ونطاق بياناته'],[best?.title==='الدرجات','عنوان المخطط'],[best?.labels,'تسميات البيانات']]);
 }
 if(id==='class-grades-if')return result(gradebookChecks(cells,evaluate));
 if(id==='climate-if'){
  return result([['B8','CDEFGHIJKLMN'],['B9','HIJ']].map(([addr,cols])=>{
   const matches=(data,expected)=>evaluate(data,addr)===expected;
   const base={...cells};
   for(const col of 'CDEFGHIJKLMN'){base[col+'5']={raw:'10'};base[col+'6']={raw:'20'};}
   const raised={...base,...Object.fromEntries([...cols].map(col=>[col+'5',{raw:'60'}]))};
   const outside={...base,C5:{raw:'999'}};
   const ok=/^=\s*IF\s*\(/i.test(cells[addr]?.raw||'')&&matches(base,'البحرين')&&matches(raised,'الجزائر')&&matches(outside,addr==='B8'?'الجزائر':'البحرين');
   return [ok,'مقارنة درجات الحرارة في '+addr];
  }));
 }
 if(id==='grocery-if'){
  const rows=[4,5,6,7,8,9];return result(rows.map(r=>{const addr='E'+r;
   const ok=cells[addr]?.raw?.toUpperCase().includes('IF(')&&[4,5,6].every(v=>evaluate({...cells,['D'+r]:{raw:String(v)}},addr)===(v>5?'مكلفة':'رخيصة'));
   return [ok,'اختبار حدّ خمسة ريالات في '+addr];
  }));
 }
 if(id==='crop-production'){
  const rows=Object.keys(cells).filter(a=>/^B[1-9]\d*$/.test(a)&&+a.slice(1)>1&&!cells[a].raw.startsWith('=')&&Number.isFinite(evaluate(cells,a))&&String(cells['A'+a.slice(1)]?.raw||'').trim());
  const refs=rows.sort((a,b)=>+a.slice(1)-+b.slice(1));
  const calculated=(fn,expected)=>refs.length>=2&&Object.keys(cells).some(a=>cells[a]?.raw?.toUpperCase().includes(fn+'(')&&formulaWorks(cells,a,refs,expected));
  const kinds=new Set((state.body.charts||[]).filter(c=>{const range=bounds(c.source);return range&&range.left==='A'&&range.right>='B'&&refs.length>=2&&refs.every(a=>+a.slice(1)>=range.top&&+a.slice(1)<=range.bottom);}).map(c=>c.kind));
  return result([[new Set(refs.map(a=>cells['A'+a.slice(1)].raw.trim())).size>=2,'جدول الكميات لمحصولين مختلفين'],[calculated('SUM',sum),'مجموع الإنتاج'],[calculated('AVERAGE',xs=>sum(xs)/xs.length),'متوسط الإنتاج'],[kinds.size>=2,'مخططان من نوعين مرتبطان بجدول الإنتاج']]);
 }
 if(id==='career-research'){
  const rows=Object.keys(cells).filter(a=>/^F[1-9]\d*$/.test(a)&&Number(a.slice(1))>=4).map(a=>Number(a.slice(1))).filter(i=>String(cells['C'+i]?.raw||'').trim()&&typeof evaluate(cells,'F'+i)==='number'&&evaluate(cells,'F'+i)>0);
  const salaries=rows.map(i=>evaluate(cells,'F'+i)),avg=salaries.reduce((a,b)=>a+b,0)/salaries.length;
  const has=(fn,expected)=>Object.keys(cells).some(a=>cells[a]?.raw?.toUpperCase().startsWith('='+fn+'(')&&typeof expected==='number'&&Math.abs(evaluate(cells,a)-expected)<1e-7);
  return result([[rows.length>=2&&rows.every(i=>['A','B','C','D','E'].every(c=>cells[c+i]?.raw?.trim())),'سجلات الفريق والوظائف والمزايا والعيوب'],[rows.length>=2&&rows.every(i=>cells['F'+i].numberStyle==='sar'),'تنسيق الرواتب بالريال'],[rows.length>=2&&rows.every(i=>cells['G'+i]?.raw?.toUpperCase().startsWith('=CONCAT(')&&typeof evaluate(cells,'G'+i)==='string'&&evaluate(cells,'G'+i).trim()&&!String(evaluate(cells,'G'+i)).startsWith('#')),'دمج المزايا والعيوب'],[has('AVERAGE',avg),'متوسط الرواتب'],[rows.length>=2&&has('COUNT',salaries.filter(v=>v>avg).length),'عد الرواتب الأعلى من المتوسط'],[cells.A1?.raw?.toUpperCase()==='=NOW()'&&['date','datetime','hijri'].includes(cells.A1.numberStyle),'التاريخ وتنسيقه']]);
 }
 if(id==='clock-cells'){
  return result([['A1','TODAY'],['A2','NOW']].map(([a,fn])=>[cells[a]?.raw?.toUpperCase().replace(/\s/g,'')==='='+fn+'()'&&Number.isFinite(evaluate(cells,a)),fn+' في '+a]));
 }
 if(id==='name-length'){
  const full=c=>String(c.B4?.raw||'')+' '+String(c.C4?.raw||''),variant={...cells,B4:{raw:'ندى'},C4:{raw:'عامر'}};
  return result([[cells.B4?.raw?.trim()&&cells.C4?.raw?.trim(),'إدخال الاسم واسم الأب'],[cells.D4?.raw?.toUpperCase().includes('CONCAT(')&&[cells,variant].every(c=>evaluate(c,'D4')===full(c)),'دمج الخليتين مع مسافة'],[cells.E4?.raw?.toUpperCase().includes('LEN(')&&[cells,variant].every(c=>evaluate(c,'E4')===Array.from(full(c)).length),'حساب طول الاسم المتغير']]);
 }
 if(['habitat-database','produce-database'].includes(id)){
  const b=bounds(state.body.table?.source),ok=b?.left==='A'&&b?.right>='C'&&b?.top===1&&b.bottom>=3;
  const records=ok?Array.from({length:b.bottom-1},(_,i)=>['A','B','C'].map(k=>String(evaluate(cells,k+(i+2))).trim())):[];
  checks.push([ok&&['A','B','C'].every(c=>cells[c+'1']?.raw?.trim()),'رؤوس الحقول ونطاق الجدول'],[records.length>=2&&records.every(r=>r.every(Boolean))&&new Set(records.map(r=>r[0])).size>=2,'سجلات متعددة بخصائصها'],
   [new Set(records.map(r=>r[1])).size>=2,'تنوع البيئة أو النوع']);
  if(id==='habitat-database')checks.push([records.some((r,i)=>rowVisible(state.body,i+2))&&records.some((r,i)=>!rowVisible(state.body,i+2))&&Object.hasOwn(state.body.table?.filters||{},'B'),'تصفية السجلات بحسب البيئة']);
  else checks.push([records.length>1&&records.every((r,i)=>!i||records[i-1][1].localeCompare(r[1],'ar')<=0),'ترتيب السجلات حسب النوع']);
 }else if(['database-table','sort-roster','filter-section'].includes(id)){
  const b=bounds(state.body.table?.source),correct=b?.left==='A'&&b?.right==='G'&&b?.top===1&&b?.bottom===7;
  const records=Array.from({length:6},(_,i)=>[...'ABCDEFG'].map(c=>String(evaluate(cells,c+(i+2)))));
  const keys=records.map(r=>JSON.stringify(r)),intact=rosterRows.every(r=>keys.includes(JSON.stringify(r.map(String))));
  checks.push([correct,'نطاق الجدول'],[intact,'بقاء الحقول مرتبطة بسجلاتها']);
  if(id==='database-table')checks.push([rosterHeaders.every((v,i)=>cells['ABCDEFG'[i]+'1']?.raw===v),'عناوين الحقول']);
  if(id==='sort-roster')checks.push([records.every((r,i)=>!i||records[i-1][0].localeCompare(r[0],'ar')>=0),'ترتيب الأسماء تنازليًا']);
  if(id==='filter-section')checks.push([state.body.table?.filters?.D==='2'&&records.every((r,i)=>rowVisible(state.body,i+2)===(r[3]==='2')),'عرض سجلات الفصل ٢ فقط']);
 }else if(id==='shape-areas'){
  [[4,3],[4.84,2.84],[4.47,2.41]].forEach(([width,height],i)=>{
   const n=i+2,refs=['B'+n,'C'+n];
   checks.push([Math.abs(evaluate(cells,refs[0])-width)<=.15&&Math.abs(evaluate(cells,refs[1])-height)<=.15,'قياسات الصف '+n],
    [formulaWorks(cells,'D'+n,refs,([w,h])=>w*h/(i===0?2:1)),'صيغة المساحة في D'+n]);
  });
 }else if(id==='research-chart'){
  const references=[cells.B12?.raw?.trim(),cells.B13?.raw?.trim()];
  const charts=(state.body.charts||[]).filter(c=>{
   const m=/^([A-Z])([1-9]\d*):([A-Z])([1-9]\d*)$/.exec(c.source||'');if(!m)return false;
   const rows=[+m[2],+m[4]].sort((a,b)=>a-b),cols=[m[1],m[3]].sort();
   return Object.keys(cells).filter(a=>a[0]>=cols[0]&&a[0]<=cols[1]&&+a.slice(1)>=rows[0]&&+a.slice(1)<=rows[1]&&Number.isFinite(evaluate(cells,a))).length>=2;
  });
  checks.push([references.every(Boolean)&&references[0]!==references[1],'تدوين مصدرين مختلفين'],[Boolean(cells.A1?.raw?.trim())&&Boolean(cells.B1?.raw?.trim()),'عناوين الأعمدة'],
   [Object.keys(cells).some(a=>/^=.*[A-Z][1-9]/i.test(cells[a]?.raw)&&Number.isFinite(evaluate(cells,a))),'صيغة تعتمد على البيانات'],
   [new Set(charts.map(c=>c.kind)).size>=2,'مخططان مختلفان مرتبطان ببيانات رقمية']);
 }else if(id==='print-margins'){
  const settings=state.body.print||{};
  for(const [k,label] of [['top','العلوي'],['right','الأيمن'],['left','الأيسر'],['bottom','السفلي']])checks.push([settings[k]===2,'الهامش '+label]);
  checks.push([settings.centerX,'التوسيط الأفقي'],[settings.centerY,'التوسيط العمودي']);
 }else if(id==='food-columns'||id==='shopping-doughnut'){
  const donut=id==='shopping-doughnut',charts=state.body.charts||[],end=donut?'B9':'D9';
  const valid=charts.filter(c=>c.kind===(donut?'doughnut':'column')&&['A1:'+end,'A2:'+end].includes(c.source));
  checks.push([valid.length>0,'نوع المخطط ونطاق المصدر']);
  if(donut)checks.push([valid.some(c=>c.labels),'عرض تسميات البيانات']);
  const expected=donut?shares.map(v=>[v/100]):prices;
  checks.push([expected.every((r,i)=>r.every((v,j)=>Math.abs(evaluate(cells,'BCD'[j]+(i+3))-v)<1e-9)),'بيانات المنتجات']);
 }else if(id==='order-operations'||id==='power-percent'){
  const examples=id==='order-operations'?[['A2',40.5,/[*]/],['A4',10+9/22,/\(/]]:[['A2',90,/\^/],['A5',2.5,/%/]];
  for(const [a,n,operator] of examples){
   const raw=cells[a]?.raw||'';
   checks.push([raw.startsWith('=')&&operator.test(raw)&&Math.abs(evaluate(cells,a)-n)<1e-9,'الصيغة في '+a]);
  }
 }else if(id==='grocery-discount'||id==='preorder-tax'){
  const invoice=id==='grocery-discount',first=invoice?3:4;
  for(let row=first;row<=9;row++){
   const refs=[...'BCD'].map(c=>c+row);
   checks.push([formulaWorks(cells,'E'+row,refs,([b,c,d])=>invoice?(b-c)*d:b*(c-d)*1.15),'صيغة السعر في E'+row]);
  }
  if(!invoice)checks.push([formulaWorks(cells,'E10',[4,5,6,7,8,9].map(r=>'E'+r),sum),'جمع إجمالي الطلب']);
 }else if(id==='population-workbook'){
  for(const row of [2,3,4]){
   const inputs=[...'BCDEF'].map(col=>col+row);
   checks.push([inputs.every(a=>evaluate(cells,a)>0&&Number.isInteger(evaluate(cells,a))),'بيانات المدينة في الصف '+row],[formulaWorks(cells,'G'+row,inputs,sum),'المجموع في G'+row],[formulaWorks(cells,'H'+row,inputs,x=>sum(x)/x.length),'المتوسط في H'+row]);
  }
  for(const col of 'BCDEF'){
   for(const [row,fn] of [[5,Math.max],[6,Math.min]]){
    const key=col+row,addresses=[2,3,4].map(i=>col+i),values=addresses.map(a=>evaluate(cells,a));
    const works=values.every(Number.isFinite)&&cells[key]?.raw?.startsWith('=')&&evaluate(cells,key)===fn(...values)&&addresses.every(a=>{const v=fn===Math.max?Math.max(...values)+100:Math.min(...values)-100;return evaluate({...cells,[a]:{raw:String(v)}},key)===v;});
    checks.push([works,'تحديد القيمة في '+key]);
   }
  }
  checks.push([Boolean(cells.B8?.raw?.trim()),'تدوين المصدر بجوار عنوانه'],[Boolean(cells.B9?.raw?.trim()),'تدوين الاستنتاج بجوار عنوانه']);
 }else if(id==='marks-table'){
  marks.forEach((row,i)=>row.forEach((v,j)=>{const a='ABCDEF'[j]+(i+1);checks.push([String(evaluate(cells,a)).trim()===String(v),a]);}));
  checks.push([[...'ABCDEF'].every(c=>cells[c+'2']?.fill&&cells[c+'2'].fill!=='#ffffff'),'تعبئة صف الرؤوس'],[Array.from({length:7},(_,i)=>cells['F'+(i+3)]?.raw??'').every(v=>v===''),'ترك عمود المجموع فارغًا']);
 }else if(id==='marks-insert'||id==='marks-delete'){
  const matches=(row,values)=>values.every((v,i)=>cells['ABCDEFG'[i]+row]?.raw?.trim()===String(v));
  const preserved=marks.slice(0,8).every((values,i)=>matches(i+1,i===1?values.slice(0,5):values));
  checks.push([preserved,'بقاء بيانات المواد السابقة'],[matches(2,[...marks[1].slice(0,5),'متوسط الدرجات','مجموع الدرجات']),'موضع عمودي المتوسط والمجموع'],[matches(9,['المهارات الرقمية',100,99,98,100]),'اسم المادة ودرجاتها في الصف التاسع']);
  if(id==='marks-insert')checks.push([matches(10,['التربية الفنية',98,99,99,100]),'نقل التربية الفنية ودرجاتها إلى الصف العاشر']);
  else if(state.body.heights?.[10]===35||Object.values(cells).some(cell=>cell.raw==='التربية الفنية')||[...'ABCDE'].some(c=>cells[c+'10']?.raw))return result([[false,'احذف الصف العاشر']]);
 }else if(id==='marks-merge'){
  checks.push([state?.body?.merges?.includes('A1:F1')&&cells.A1?.align==='center','دمج A1:F1 وتوسيط العنوان'],[cells.A1?.raw==='درجات سعد','عنوان جدول الدرجات']);
 }else if(id==='marks-summary'){
  const means=[];
  for(let row=3;row<=10;row++){
   const inputs=[...'BCDE'].map(c=>c+row);
   for(const [col,fn,expected] of [['F','SUM',sum],['G','AVERAGE',xs=>sum(xs)/xs.length]]){
    const key=col+row;
    checks.push([cells[key]?.raw?.toUpperCase().includes(fn+'(')&&formulaWorks(cells,key,inputs,expected),fn+' '+key]);
   }
   means.push('G'+row);
  }
  checks.push([means.every(a=>cells[a]?.decimals===1),'عرض المتوسطات بمنزلة عشرية']);
  for(const [key,fn,calc] of [['B12','MIN',Math.min],['B13','MAX',Math.max]]){
   const expected=calc(...means.map(a=>evaluate(cells,a)));
   const probe={...cells,G3:{raw:fn==='MIN'?'-1000':'1000'}};
   checks.push([cells[key]?.raw?.toUpperCase().includes(fn+'(')&&evaluate(cells,key)===expected&&evaluate(probe,key)===(fn==='MIN'?-1000:1000),fn+' '+key]);
  }
 }else if(id==='marks-sum'){
  checks.push([/^=\s*SUM\s*\(/i.test(cells.F3?.raw||''),'استخدام دالة SUM'],[formulaWorks(cells,'F3',['B3','C3','D3','E3'],sum),'جمع درجات المادة الأربع وتحديث النتيجة عند تغيرها']);
 }else if(id==='marks-format'){
  const rows=[3,4,5,6,7,8,9];
  checks.push([rows.every(n=>state?.body?.heights?.[n]>30),'زيادة ارتفاع جميع الصفوف المطلوبة'],[cells.E2?.wrap===true,'التفاف نص رأس الاختبار النهائي'],[rows.every(n=>[...'BCDE'].every(c=>cells[c+n]?.align==='center')),'توسيط الدرجات'],[['Max','Min'].every((v,i)=>{const cell=cells['A'+(11+i)];return cell?.raw===v&&cell.angle===45;}),'توجيه نص Max وMin بزاوية ٤٥ درجة']);
 }else if(id==='marks-width'){
  const w=state?.body?.widths||{};
  checks.push([w.A>=182,'اتساع عمود المواد'],[Number.isFinite(w.B)&&w.B!==85&&w.B>=60,'ضبط عرض عمود الاختبار'],[marks.every((row,i)=>row.every((v,j)=>String(evaluate(cells,'ABCDEF'[j]+(i+1)))===String(v))),'بقاء البيانات الأصلية']);
 }else if(id==='secret')Object.entries({A2:'ا',B3:'ل',C4:'ح',D5:'ا',E6:'س',F7:'ب'}).forEach(([a,v])=>checks.push([cells[a]?.raw?.trim()===v,a+' = '+v]));
 else if(id==='travel'){
  for(const col of ['A','B','C']){const c=cells[col+'1'];checks.push([!!c?.bold&&c.size>14&&!!c.color,'تنسيق رأس '+col]);}
  for(let i=2;i<=6;i++)checks.push([!!cells['A'+i]?.fill&&cells['A'+i]?.align==='center','تعبئة وتوسيط A'+i]);checks.push([named(state),'حفظ المصنف']);
 } else if(id==='votes'){
  for(let i=2;i<=6;i++)checks.push([formulaWorks(cells,'D'+i,['B'+i,'C'+i],sum),'صيغة جمع في D'+i]);
  for(const col of ['B','C'])checks.push([formulaWorks(cells,col+'7',[2,3,4,5,6].map(i=>col+i),sum),'مجموع الفصل في '+col+'7']);
  checks.push([evaluate(cells,'B6')===4,'إضافة الصوتين إلى B6'],[named(state),'حفظ المصنف']);
 } else if(id==='cost'){
  for(const col of ['B','C'])checks.push([formulaWorks(cells,col+'8',[col+'7'],v=>v[0]*400),'حساب التكلفة في '+col+'8']);
  checks.push([formulaWorks(cells,'D8',['B8','C8'],sum),'جمع التكلفتين في D8'],[named(state),'حفظ المصنف']);
 }else return {score:0,feedback:'تدريب غير معروف'};
 return result(checks);
}
