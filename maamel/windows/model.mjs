import {geographyNodes,geographyChecks} from './geography.mjs'
import {validMapping} from './memory-map.mjs'
import {schedule} from './io-schedule.mjs'
import {fileBytes} from './archive.mjs'
import {isScan} from './scanner.mjs'
import {recordRow,tableComplete} from './inventory.mjs'
import {printerStep} from './help.mjs'
import {exercises} from './exercises.mjs'
export const pinTargets={paint:'الرسام',web:'Microsoft Edge',slides:'PowerPoint',calc:'الحاسبة',word:'Word',sheets:'Excel'}
const places={startPins:'قائمة بدء',barPins:'شريط المهام'}
const core = new Set(['desktop','docs','bin'])
const animalFolder = 'G4.S1.1.2_animals_photos'
export const animals = [
  {id:'bird',name:'نورس',category:'الطيور',symbol:'🕊️'},
  {id:'fish',name:'سمكة',category:'الأسماك',symbol:'🐟'},
  {id:'cat',name:'قطة',category:'الثدييات',symbol:'🐈'}
]
export const projectImages={worldMap:{name:'خريطة العالم',symbol:'🗺️'},trees:{name:'الأشجار',symbol:'🌳'},park:{name:'الحديقة',symbol:'🌿'},floppy:{name:'قرص مرن',symbol:'💾'},disc:{name:'قرص ضوئي',symbol:'💿'},cloud:{name:'تخزين سحابي',symbol:'☁️'}}
const prompts = {
  animals:'داخل المستندات أنشئ «الحيوانات» وبداخله الطيور والأسماك والثدييات. افتح صور التدريب، ثم سمّها نورس وسمكة وقطة مع الإبقاء على الامتداد .png وانقل كل صورة إلى فئتها.',
  continents:'أنشئ «قارات العالم» على سطح المكتب، وأضف آسيا وأستراليا وأفريقيا وأمريكا وأوروبا بداخله. داخل آسيا أنشئ مجلدًا باسم بلدك وآخر باسم بلد تود زيارته. انسخ مجلد الزيارة إلى إحدى القارات الأخرى، ثم أرسل النسخة إلى سلة المحذوفات واترك الأصل داخل آسيا.',
  project:'أنشئ على سطح المكتب المستندات والصور ومقاطع الفيديو. داخل كل منها أنشئ مجلدين باسم المعلمين والطلبة. ارسم أجزاء الحاسب واحفظ الرسم واستخدمه خلفية.'
}
export const resolutions=['640×480','800×600','1024×768','1280×800','1280×1024','1600×1200','1920×1200']
export const raceRoutes={direct:'مستكشف الملفات',folder:'اختصار مجلد الوقت',desktop:'اختصار سطح المكتب'}
export const detailColumns={kind:'النوع',size:'الحجم',created:'الإنشاء',modified:'التعديل',width:'العرض بالبكسل',height:'الارتفاع بالبكسل'};
function validColumns(keys){return Array.isArray(keys)&&keys.length<=Object.keys(detailColumns).length&&new Set(keys).size===keys.length&&keys.every(k=>Object.hasOwn(detailColumns,k));}
export const tasks = [
 {id:'local-account',title:'إضافة مستخدم محلي وتغيير نوع الحساب',page:101,instructions:'افتح الحسابات المحلية في إعدادات المعمل. أنشئ حسابًا تدريبيًا باسم مستعار، ثم غيّر نوعه من مستخدم قياسي إلى مسؤول.'},
 {id:'folder-permissions',title:'رفض وصول حساب تدريبي إلى مجلد',page:104,instructions:'أنشئ مجلدًا داخل المستندات. افتح خصائصه ثم الأمان، وحدد حساب الضيف وارفض التحكم الكامل. أنشئ ملفًا داخل المجلد وافحص وصول الضيف إليه لترى الأثر الموروث.'},
 {id:'scan-and-update',title:'فحص الملفات قبل تحديث الحماية وبعده',page:225,instructions:'من بدء افتح الحماية من الفيروسات. افحص الملفات التدريبية ودوّن النتيجة، ثم حدّث التعريفات وأعد الفحص. قارن السجل واعزل العينات المكتشفة وأعد الفحص للتحقق.'},
 {id:'atm-protection',title:'مثلث الحماية في الصراف الآلي',page:22,instructions:'حدّد المبدأ الذي يحميه كل إجراء في الصراف الآلي. اشرح بأسلوبك كيف تحمي هذه المبادئ بيانات العميل وتضمن استمرار الخدمة.'},
 {id:'media-terms',title:'مصطلحات الوسائط الرقمية',page:22,instructions:'صنّف الأوصاف المرتبطة بملفات الصوت والرسم والفيديو في نشاط التصنيف.'},
 {id:'media-formats',title:'الضغط والترميز والبكسلات',page:23,instructions:'حدّد أثر ضغط الفيديو بفقد، وميّز ترميز الفيديو وأنواع ملفات الصوت ووحدة الصورة النقطية.'},
  {id:'copy-usb-animals',title:'نسخ وسائط الحيوانات من ذاكرة USB',page:24,instructions:'افتح ذاكرة USB على سطح المكتب ثم مجلد G8.S3.1.1_Animals. انسخ الصور إلى المستندات، واكتب خطوات النقل في ملف نصي داخل المستندات.'},
  {id:'find-document',title:'البحث عن ملف ومعاينته',page:29,instructions:'افتح المستندات وابحث عن «خطة الرحلة». فعّل جزء المعاينة واختر الملف من نتائج البحث لقراءة محتواه.'},
  {id:'desktop-calculation',title:'تشغيل الحاسبة وإجراء عملية',page:27,instructions:'افتح الحاسبة من قائمة بدء أو من البحث. احسب مجموع 18 و7 واضغط علامة المساواة.'},
  {id:'document-columns',title:'اختيار أعمدة تفاصيل المستندات',page:45,instructions:'افتح المستندات، ومن عرض اختر أعمدة التفاصيل. اعرض تاريخ التعديل أولًا ثم الحجم، وأخفِ بقية التفاصيل واضغط موافق.'},
  {id:'firewall-profiles',title:'التحقق من جدار الحماية',page:52,instructions:'افتح جدار الحماية في إعدادات النظام التدريبي. تحقّق من حالة الشبكتين العامة والخاصة وفعّل الحماية لكلتيهما ثم احفظ الإعدادات.'},
  {id:'cpu-cycle',title:'دورة جلب التعليمة وتنفيذها',page:31,instructions:'افتح محاكاة المعالج. نفّذ تعليمة الجمع ثم تعليمة الطرح باختيار مراحل الدورة بالترتيب. تابع سجل التعليمة وقيمة الناتج المكتوبة في الذاكرة.'},
  {id:'von-neumann',title:'تصنيف مكونات معمارية فون نيومان',page:34,instructions:'صنّف وحدتي المعالج وأجهزة التخزين والإدخال والإخراج في مجموعاتها الأربع.'},
  {id:'ios-home',page:40,title:'تنظيم شاشة آي أو إس وضبط الإعدادات',instructions:'انقل الصور إلى مجلد الدراسة. اختر خلفية الحديقة وخفّض الصوت دون ٥٠ والسطوع دون ٧٥، ثم عيّن تاريخًا ووقتًا للجهاز التدريبي.'},
  {id:'android-home',page:40,title:'إنشاء اختصارات أندرويد وترتيبها',instructions:'من قائمة التطبيقات أضف اختصار الصور ثم الكاميرا. ارجع إلى الشاشة الرئيسية وقدّم الكاميرا لتصبح أول اختصار.'},
  {id:'memory-map',title:'تعيين العناوين المنطقية',page:45,instructions:'أكمل جدول الذاكرة بتعيين موقع متاح مستقل لكل عنوان من LA 1 إلى LA 9. التعيين الأول LA 0 ← PA 124 جاهز.'},
  {id:'directory-tree',title:'إعادة بناء شجرة المجلدات',page:46,instructions:'أنشئ داخل المستندات مجلد G وبداخله N وQ وC. ضع B وH داخل Q، وضع D وF داخل C. اترك N وD بلا مجلدات فرعية.'},
  {id:'serial-io',title:'جدولة القراءة والطباعة بالتتابع',page:42,instructions:'في محاكي الجدولة اختر التنفيذ المتتابع. حدّد متى يبدأ القرص والطابعة لكل برنامج، على أن ينتهي البرنامج قبل بدء التالي. اعرض المخطط الزمني وراجعه.'},
  {id:'parallel-io',title:'تشغيل القرص والطابعة بالتوازي',page:43,instructions:'اختر التنفيذ المتداخل. ابدأ قراءة الملف التالي فور فراغ القرص، وابدأ طباعة الملف المقروء عند فراغ الطابعة. ارسم الجدول وحدّد متى تنتهي البرامج الأربعة.'},
  {id:'binary-sum',title:'التحويل بين الثنائي والعشري',page:20,instructions:'في وضع المبرمج بالآلة الحاسبة أدخل 10101010 بالثنائي وتوقّع قيمته بالعشري. أضف 85 إلى الناتج ثم حوّل المجموع من العشري إلى الثنائي. تحقّق من كل تحويل.'},
  {id:'hex-place',title:'التحويل من وإلى الستة عشري',page:22,instructions:'احسب قيمة 2A13 بالعشري باستخدام المنازل. تحقق من توقعك في حاسبة المبرمج، ثم حوّل 1234 من العشري إلى الستة عشري.'},
  {id:'ascii-so',title:'التحقق من ترميز S وO',page:23,instructions:'ابحث عن القيم العشرية للحرفين S وO في جدول ASCII. باستخدام حاسبة المبرمج، تحقق من تمثيل كل قيمة بالنظامين الثنائي والستة عشري.'},
  {id:'optimize-drive',title:'تحسين القرص الثابت',page:281,instructions:'من مستكشف الملفات افتح هذا الكمبيوتر الشخصي ثم خصائص القرص المحلي وأدواته. افحص توزيع أجزاء الملفات، وشغّل التحسين ثم قارن ترتيبها.'},
  {id:'adapter-auto',title:'ضبط عنوان الشبكة تلقائيًا',page:287,instructions:'من إعدادات الشبكة افتح خصائص IPv4 لمحول Ethernet. اختر الحصول على عنوان IP وخادم DNS تلقائيًا ثم احفظ الإعدادات وتحقق من حالة الاتصال.'},
  {id:'end-map-viewer',page:52,title:'إغلاق خريطة العالم بمدير المهام',instructions:'افتح صورة خريطة العالم من المستندات. انتقل إلى مدير المهام من شريط المهام وأنهِ مهمة عارض الخريطة مع إبقاء سائر البرامج مفتوحة.'},
  {id:'frozen-process',title:'إنهاء برنامج لا يستجيب',page:279,instructions:'افتح مدير المهام من قائمة شريط المهام أو بالاختصار Ctrl+Shift+Esc. حدّد البرنامج الذي لا يستجيب وأنهِ مهمته مع إبقاء البرامج الأخرى قيد التشغيل.'},
  {id:'edge-smartscreen',title:'تشغيل الحماية المستندة إلى السمعة',page:34,instructions:'افتح إعدادات النظام ثم التحديث والأمان. من أمن Windows افتح التحكم في التطبيقات والمستعرض، ثم إعدادات الحماية حسب السمعة. شغّل SmartScreen لـ Microsoft Edge.'},
  {id:'photo-scan',title:'معاينة صورة ومسحها وحفظها',page:106,instructions:'من بدء افتح الفاكس والمسح الضوئي. اختر صورة من جهازك بدل ورقة الماسح، ثم عاينها وامسحها بصيغة JPG واحفظها باسم في المستندات.'},
  {id:'camera-transfer',title:'نقل صور من الكاميرا',page:108,instructions:'افتح مجلد الكاميرا على سطح المكتب. أنشئ مجلدًا داخل المستندات وانسخ إليه صورتي الكاميرا ثم افتحهما. تبقى النسختان الأصليتان على الكاميرا.'},
  {id:'restore-display',title:'تغيير الإعدادات واستعادتها',page:38,instructions:'لاحظ الدقة الأصلية ثم احتفظ بدقة 800×600. استكشف حجم الرموز، واختر يومًا تدريبيًا من تقويم هذا العام وخلفية أخرى، ثم استعد الدقة الأصلية.'},
  {id:'printer-help',title:'البحث عن مساعدة للطباعة',page:28,instructions:'من بدء افتح الحصول على التعليمات. صف مشكلة الطباعة وأكدها ثم اختر موضوع الطابعة واتبع خطواته. تحقق من النتيجة بصفحة اختبار داخل المعمل.'},
  {id:'desktop-order',title:'استعادة ترتيب سطح المكتب',page:50,instructions:'أعد شريط المهام إلى أسفل الشاشة. أظهر أيقونات سطح المكتب، واختر حجمًا متوسطًا ورتبها بالاسم.'},
  {id:'design-desktop',title:'تصميم واجهة نظام تشغيل',page:55,instructions:'افتح الرسام وارسم شاشة حاسب وصمّم سطح مكتبها وأيقوناتها، ثم احفظ الرسم في المستندات. يتحقق المعمل من حفظ الرسم، ويراجع المعلم تصميمك.'},
  {id:'uninstall',title:'اختيار طريقة إزالة برنامج',page:51,instructions:'اختر الإجراء الصحيح لإزالة برنامج من الحاسب في تدريب ٥.'},
  {id:'eject',title:'الإخراج الآمن لوحدة التخزين',page:53,instructions:'في الجزء الأخير من تدريب ٨، حدّد متى يمكن فصل وحدة التخزين بأمان بعد نسخ الملفات.'},
  {id:'protect-file',title:'جعل ملف للقراءة فقط',page:51,instructions:'طبّق إجراء القراءة فقط المذكور في التدريب السادس. أنشئ ملفًا نصيًا في المستندات، ثم افتح خصائصه وفعّل القراءة فقط. افتح الملف وجرّب حفظ تغيير فيه.'},
  {id:'mouse-buttons',title:'استعادة وظيفة زر الفأرة',page:48,instructions:'افحص تعيين الزر الأساسي في إعدادات الفأرة وأعد الاختيار إلى الزر الأيسر، ثم جرّب الزرين في مساحة الاختبار واكتب خطوات الحل.'},
  {id:'pin-apps',title:'تثبيت التطبيقات في بدء وشريط المهام',page:37,instructions:'ثبّت الرسام وMicrosoft Edge وPowerPoint على شريط المهام، وثبّت الحاسبة وWord وExcel في قائمة بدء. افتح خيارات التطبيق لتغيير موضع تثبيته.'},
  {id:'jpeg-preview',title:'معاينة رسم بصيغة JPEG',page:38,instructions:'ارسم شكلًا في الرسام واحفظه باسم تختاره بصيغة JPEG في مجلد الصور. أغلق الرسام وافتح مجلد الصور، ثم فعّل جزء المعاينة وحدد الرسم دون فتحه. افتح خصائصه وسجّل نوع الملف وموقعه وحجمه وتاريخي إنشائه وتعديله.'},
  {id:'school-folders',title:'تنظيم مجلدات الدراسة',page:36,instructions:'أنشئ في المستندات مجلدًا باسم تختاره. أضف فيه برامج واختبارات وتمارين. اجعل وورد وإكسل داخل برامج. قسّم الاختبارات والتمارين إلى نظرية وعملية كما في مخطط الكتاب.'},
  {id:'world-folders',title:'قارات العالم ودول آسيا',page:39,instructions:'أنشئ قارات العالم داخل المستندات، ثم المجلدات السبعة للقارات كما في الكتاب. داخل آسيا أضف المملكة العربية السعودية والإمارات العربية المتحدة وأوزبكستان ونيبال.'},
  {id:'storage-project',title:'مشروع أجهزة التخزين',page:'٥٥',instructions:'ابحث عن صور أجهزة التخزين. تتوفر رموز تدريبية أصلية في المستندات. أنشئ مجلدين على سطح المكتب باسم «أجهزة التخزين السابقة» و«أجهزة التخزين المستقبلية». ضع الصور المناسبة في كل مجلد، واضغط الأول. أنشئ اختصارًا للثاني ثم احذفه وافتح السلة وأفرغها.'},
  {id:'green-project',title:'ضغط مجلد المشروع واستخراج صورة',page:'٥٢–٥٣',instructions:'أنشئ «مشروع» في المستندات وانقل إليه ملفّي الرياض الخضراء وصورتي المشروع. اضغط المجلد وسمّ النسخة «مشروع_مضغوط». دوّن خصائص الملفات في جدول المجلد وجدول الأرشيف ثم احذف المجلدين. استعد المضغوط واحذف الأصل نهائيًا. استخرج صورة الأشجار إلى المستندات وسمّها «أشجاري»، ثم احذف المضغوط نهائيًا.'},
  {id:'file-compression',title:'مقارنة حجم النص والرسم',page:'٥٤',instructions:'اضغط ملف النص واقرأ حجمه قبل الضغط وبعده. افتح الرسام وارسم جملًا واحفظه في المستندات، ثم اضغط الرسم وافتح كل مجلد مضغوط وسجّل الحجمين ونسبة التوفير في بطاقة المقارنة.'},
  {id:'shortcut-race',title:'لعبة الاختصارات والتوقيت',page:'٤٩–٥٠',instructions:'أنشئ «الوقت» في المستندات و«تسجيلات» بداخله. انقل ملف الوقت إلى تسجيلات، ثم أنشئ له اختصارين في الوقت وعلى سطح المكتب. من سطح المكتب ابدأ توقيتًا لكل طريقة وافتح الملف بها. دوّن اسم الفريق والأزمنة في الملف ثم احذف الاختصارين.'},
  {id:'picture-shortcuts',title:'إنشاء اختصارات للصور',page:'٤٨',instructions:'افتح مجلد الصور في المستندات. اختر صورتين وأنشئ لكل منهما اختصارًا بجوارها وآخر على سطح المكتب. افتح أحد الاختصارات ثم احذف الاختصارات الأربعة وتحقق من بقاء الصورتين.'},
  {id:'hardware',title:'مكونات الحاسب واستخداماتها',page:'١٨–١٩',instructions:'افتح نشاط التصنيف. صنّف الأجهزة ثم اختر الأداة المناسبة لكل استخدام.'},
  {id:'synchronize-clock',title:'مطابقة ساعة الحاسب بالوقت المرجعي',page:36,instructions:'غيّر دقة الشاشة إلى 1920×1200. من إعدادات الوقت قارن ساعة المعمل بالساعة المرجعية المعروضة وصحّح التاريخ والوقت إلى أقرب دقيقة.'},
  {id:'continent-archives',page:40,title:'استخراج الخرائط وتنظيم أعلام الدول',instructions:'أنشئ اختصارًا لمجلد G7.S1.1.2_Continents على سطح المكتب وافتحه. استخرج Maps بجواره. عاين بطاقات الخرائط، وأعد تسمية كل صورة ثم انقلها إلى قارتها واحذف المجلد الفارغ. استخرج Four_Asian_Countries داخل آسيا وسمّ المجلد «أربع دول آسيوية». اعرض أعمدة العرض والارتفاع وسجّل أبعاد كل علم بالبكسل، وافتح عرض الأعلام ثم انسخ كل علم إلى مجلد دولته.'},
  {id:'hidden-world-map',title:'الكشف عن خريطة مخفية واختيار عارضها',page:49,instructions:'ابحث في التعليمات عن الملفات المخفية ثم افتح G7.S1.1.3_Maps داخل المستندات. أظهر العناصر المخفية من تبويب عرض، وافحص خصائص خريطة العالم. اختر تطبيق الصور لفتح ملفات PNG ثم افتح الصورة.'},
  {id:'accepted-folder-names',title:'اختبار أسماء المجلدات',page:30,instructions:'داخل المستندات أنشئ مجلدات العطلة وجهات الاتصال ومقاطع مضحكة والمنزل والوقت. جرّب اسمًا يحتوي / وآخر يحتوي < ثم صحح الاسم بعد قراءة التنبيه.'},
  {id:'folder-steps',title:'ترتيب خطوات إنشاء مجلد وتنفيذها',page:30,instructions:'رقّم الخطوات الخمس في نشاط التصنيف. ثم أغلقه وأنشئ مجلدًا باسم «العطلة» على سطح المكتب.'},
  {id:'desktop-folder',title:'إنشاء مجلد على سطح المكتب',page:30,instructions:'من سطح المكتب افتح قائمة الزر الأيمن، ثم اختر جديد ومجلد. اكتب «العطلة» وأكّد الاسم.'},
  {id:'filetypes',title:'الملفات والمجلدات والبرامج',page:'٢٩–٣٠',instructions:'افتح نشاط التصنيف. ميّز بين أنواع العناصر ثم تحقق من صلاحية أسماء المجلدات.'},
  {id:'display',title:'إعدادات جهاز الحاسب',page:'٣٤–٣٨',instructions:'اضبط دقة الشاشة الافتراضية إلى 1920×1200 واحتفظ بها، ثم اختر خلفية جديدة وجرّب تعديل مستوى الصوت.'},
  {id:'alarm',title:'المنبه وأصوات النظام',page:'٣٧',instructions:'افتح المنبه من قائمة بدء، واختر صوتًا ووقتًا واضبط المنبه. تأكد أن مستوى الصوت مسموع ثم غيّر السمة.'},
  {id:'animals',title:'تنظيم صور الحيوانات',page:'٣١–٣٢',instructions:prompts.animals},
  {id:'continents',title:'مجلدات قارات العالم',page:'٣١',instructions:prompts.continents},
  {id:'project',title:'مشروع تنظيم سطح المكتب',page:'٣٩',instructions:prompts.project}
]
const folder=(id,parent,name)=>({id,parent,name,kind:'folder'})
export function initial(task='animals'){
  const time=Date.now()
  return {version:1,task:tasks.some(t=>t.id===task)?task:'animals',answers:{},nodes:[
    folder('desktop',null,'سطح المكتب'),folder('docs',null,'المستندات'),folder('bin',null,'سلة المحذوفات'),
    ...(task==='end-map-viewer'?[{id:'map-process-file',parent:'docs',kind:'image',asset:'worldMap',name:'خريطة العالم.png'}]:task==='continent-archives'?geographyNodes():task==='hidden-world-map'?[folder('maps','docs','G7.S1.1.3_Maps'),{id:'world-map',name:'خريطة العالم.png',parent:'maps',kind:'image',asset:'worldMap',hidden:true}]:task==='copy-usb-animals'?[folder('usb','desktop','ذاكرة USB'),folder('usb-animals','usb','G8.S3.1.1_Animals'),...animals.map(a=>({id:a.id,asset:a.id,kind:'image',name:a.name+'.png',parent:'usb-animals'}))]:task==='find-document'?[folder('trips','docs','الأنشطة'),{id:'trip-plan',kind:'text',name:'خطة الرحلة.txt',content:'نلتقي عند بوابة المدرسة في الساعة الثامنة.',parent:'trips'}]:task==='jpeg-preview'?[folder('pictures','docs','الصور')]:task==='camera-transfer'?[folder('camera','desktop','الكاميرا USB'),...['trees','park'].map(asset=>({id:'camera-'+asset,asset,name:projectImages[asset].name+'.png',kind:'image',parent:'camera'}))]:task==='storage-project'?['floppy','disc','cloud'].map(asset=>({id:asset,asset,name:projectImages[asset].name+'.png',kind:'image',parent:'docs'})):task==='green-project'?[
      {id:'plan',kind:'text',name:'G5.S1.1.3_Green_Riyadh_project.txt',content:'يسهم التشجير في تحسين بيئة المدينة وتظليل الطرق.',parent:'docs'},
      {id:'species',kind:'text',name:'G5.S1.1.3_Tree_Types.txt',content:'تختار الأشجار المحلية الملائمة للمناخ.',parent:'docs'},
      ...[['trees','الأشجار','🌳'],['park','الحديقة','🌿']].map(([id,name])=>({id,kind:'image',asset:id,parent:'docs',name:name+'.png'}))
    ]:task==='file-compression'?[{id:'camel-text',name:'G5.S1.1.3_Date.txt',kind:'text',parent:'docs',content:'استخدم الناس الجمال للسفر ونقل الأمتعة عبر الصحراء. يساعد الجمل المسافر على قطع المسافات الطويلة في بيئات قليلة الماء.'}]:task==='shortcut-race'?[{id:'timing-file',kind:'text',parent:'docs',name:'G5.S1.1.3_Time.txt',content:'اسم الفريق: \nمستكشف الملفات: \nاختصار مجلد الوقت: \nاختصار سطح المكتب: '}]:task==='picture-shortcuts'?[folder('pictures','docs','الصور'),
      ...animals.map(a=>({id:a.id,parent:'pictures',name:a.name+'.png',kind:'image',asset:a.id}))]:['desktop-order','free','school-folders','world-folders'].includes(task)?[]:[folder('samples','docs',animalFolder),
    ...animals.map((a,i)=>({id:a.id,parent:'samples',kind:'image',name:'صورة '+(i+1)+'.png',asset:a.id}))])
  ].map(n=>({...n,createdAt:time,modifiedAt:time})),settings:{...(task==='mouse-buttons'?{primaryButton:'right'}:{}),...(task==='desktop-order'?{barSide:'top',showIcons:false,iconSize:'large',sortIcons:false}:{}),background:'jade',resolution:'1280×800',volume:60,clockOffset:task==='synchronize-clock'?5400000:0}}
}
const key=s=>s.normalize('NFC').trim().toLocaleLowerCase()
const err=msg=>{throw Error(msg)}
function validName(s){
  if(typeof s!=='string'||s.trim()!==s||!s||s.length>96||/[<>:"/\\|?*\x00-\x1F]/u.test(s)||/[.]$/.test(s)||/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i.test(s))err('اكتب اسمًا صالحًا دون رموز محجوزة.')
}
const node=(s,id)=>s.nodes.find(n=>n.id===id)
export const children=(s,id)=>s.nodes.filter(n=>n.parent===id)
function ancestors(s,id){
  const path=[];let n=node(s,id)
  while(n){if(path.includes(n.id))err('اكتُشف مسار دائري.');path.unshift(n.id);n=node(s,n.parent)}
  return path
}
export function accessRule(s,id,account){
 for(const key of ancestors(s,id).reverse()){
  const rule=node(s,key)?.acl?.[account];
  if(rule==='allow'||rule==='deny')return {rule,source:key};
 }
 return {rule:'allow',source:null};
}
export function pathOf(s,id){return ancestors(s,id).map(k=>node(s,k).name).join(' / ')}
export function properties(s,n){
  const jpeg=n.kind==='image'&&isScan(n.asset)&&n.asset.startsWith('data:image/jpeg;')
  const data=n.kind==='image'&&isScan(n.asset)?n.asset.split(',')[1]:null
  const bytes=data?Math.floor(data.length*3/4)-(data.match(/=*$/)[0].length):fileBytes(n)
  const stamp=t=>Number.isFinite(t)?new Date(t).toISOString().replace('T',' ').slice(0,19):'غير مسجل'
  return {kind:n.asset==='worldMap'?'صورة PNG':jpeg?'JPEG':({folder:'مجلد',text:'مستند نصي',image:'صورة',drawing:'رسم',archive:'ملف مضغوط',shortcut:'اختصار'})[n.kind],location:n.parent?pathOf(s,n.parent):'—',size:bytes===null?'—':String(bytes),created:stamp(n.createdAt),modified:stamp(n.modifiedAt)}
}
function dest(s,id){
  const n=node(s,id);if(!n||n.kind!=='folder'||ancestors(s,id).includes('bin'))err('اختر مجلدًا متاحًا.')
}
function unique(s,parent,name,except){validName(name);if(children(s,parent).some(n=>n.id!==except&&key(n.name)===key(name)))err('يوجد عنصر بهذا الاسم في المجلد.')}
function generate(){return globalThis.crypto?.randomUUID?.()??'f'+Date.now().toString(36)+Math.random().toString(36).slice(2)}
function copyName(s,parent,name){
  let i=1,result=name
  const idx=name.lastIndexOf('.'), ext=idx>0?name.slice(idx):'',base=ext?name.slice(0,idx):name
  while(children(s,parent).some(n=>key(n.name)===key(result)))result=base.slice(0,80)+' ('+(++i)+')'+ext
  return result
}
export function valid(s){
  if(!s||s.version!==1||!Array.isArray(s.nodes)||s.nodes.length>600||!s.settings)return false
  const index=new Map(),names=new Set(),rootOf=new Map()
  try{
    for(const n of s.nodes){
      if(!n||typeof n.id!=='string'||!n.id||n.id.length>100||index.has(n.id)||!['folder','text','image','drawing','shortcut','archive'].includes(n.kind))return false
      index.set(n.id,n)
    }
    for(const root of core){
      if(index.get(root)?.kind!=='folder'||index.get(root)?.parent!==null)return false
      rootOf.set(root,root)
    }
    for(const n of s.nodes){
      validName(n.name)
      if(!rootOf.has(n.id)){
        const visited=new Set()
        let current=n
        while(!rootOf.has(current.id)){
          if(visited.has(current.id))return false
          visited.add(current.id);current=index.get(current.parent)
          if(current?.kind!=='folder')return false
        }
        for(const id of visited)rootOf.set(id,rootOf.get(current.id))
      }
      if(['hidden','readOnly'].some(key=>n[key]!==undefined&&typeof n[key]!=='boolean'))return false
      const nameKey=JSON.stringify([n.parent,key(n.name)])
      if(n.parent!=='bin'&&names.has(nameKey))return false
      names.add(nameKey)
      if(n.kind==='archive'){
        if(!Array.isArray(n.entries)||!n.entries.length||n.entries.length>600)return false
        const parents=new Map()
        for(const e of n.entries){
          validName(e.name)
          if(typeof e.id!=='string'||parents.has(e.id)||!['folder','text','image','drawing','shortcut'].includes(e.kind))return false
          if(e.parent!==null&&parents.get(e.parent)!=='folder')return false
          if(!Number.isSafeInteger(e.raw)||e.raw<1||e.raw>512000||!Number.isSafeInteger(e.packed)||e.packed<1||e.packed>520000||typeof e.data!=='string'||e.data.length!==4*Math.ceil(e.packed/3))return false
          parents.set(e.id,e.kind)
        }
      }
      if(n.kind==='shortcut'&&(typeof n.target!=='string'||!n.target||n.target.length>100||index.get(n.target)?.kind==='shortcut'))return false
      if(n.kind==='text'&&(typeof n.content!=='string'||n.content.length>50000))return false
      if(n.kind==='image'&&!isScan(n.asset)&&!Object.hasOwn(projectImages,n.asset)&&!animals.some(a=>n.asset===a.id))return false
      if(n.kind==='drawing'&&(!Array.isArray(n.strokes)||n.strokes.length>500||!n.strokes.every(st=>st&&/^#[0-9a-f]{6}$/i.test(st.color)&&Array.isArray(st.points)&&st.points.length>0&&st.points.length<=1000&&st.points.every(p=>Array.isArray(p)&&p.length===2&&p.every(v=>Number.isFinite(v)&&v>=0&&v<=1)))))return false
    }
    if(s.deletedShortcutTargets!==undefined&&(!Array.isArray(s.deletedShortcutTargets)||s.deletedShortcutTargets.length>600||!s.deletedShortcutTargets.every(id=>typeof id==='string'&&id.length<=100)))return false
    if(s.timings!==undefined&&(!s.timings||typeof s.timings!=='object'||Array.isArray(s.timings)||Object.entries(s.timings).some(([k,v])=>!Object.hasOwn(raceRoutes,k)||!Number.isSafeInteger(v)||v<1)))return false
    for(const place of Object.keys(places)){
      const pins=s.settings[place]
      if(pins!==undefined&&(!Array.isArray(pins)||pins.length!==new Set(pins).size||pins.some(id=>!Object.hasOwn(pinTargets,id))))return false
    }
    if(s.settings.primaryButton!==undefined&&!['left','right'].includes(s.settings.primaryButton))return false
    if(s.columns!==undefined&&!validColumns(s.columns))return false;
    if(s.mouseNotes!==undefined&&(typeof s.mouseNotes!=='string'||s.mouseNotes.length>1000))return false
    const alarm=s.settings.alarm
    if(alarm&&(!/^([01]\d|2[0-3]):[0-5]\d$/.test(alarm.time)||!['wave','bell','bird'].includes(alarm.tone)||typeof alarm.enabled!=='boolean'))return false
    if(s.endedProcesses!==undefined&&(!Array.isArray(s.endedProcesses)||s.endedProcesses.length>3||!s.endedProcesses.every(id=>['editor','viewer','browser'].includes(id))))return false;
    if(s.answers!==undefined){
      if(!s.answers||typeof s.answers!=='object'||Array.isArray(s.answers))return false
      for(const [id,answer] of Object.entries(s.answers)){
        if(!Object.values(exercises).flat().some(q=>q.id===id&&q.options.includes(answer)))return false
      }
    }
    return resolutions.includes(s.settings.resolution)&&Number.isFinite(s.settings.clockOffset)&&Math.abs(s.settings.clockOffset)<3.2e12&&Number.isFinite(s.settings.volume)&&s.settings.volume>=0&&s.settings.volume<=100&&(['jade','blue','dune'].includes(s.settings.background)||node(s,s.settings.background)?.kind==='drawing')
  }catch{return false}
}
const baseDigits={2:/^[01]+$/,10:/^[0-9]+$/,16:/^[0-9A-F]+$/};
export function convertedNumber(value,base){
  const digits=String(value??'').trim().toUpperCase().replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632));
  if(!Object.hasOwn(baseDigits,base)||!digits||digits.length>32||!baseDigits[base].test(digits))return null;
  const n=parseInt(digits,Number(base));return Number.isSafeInteger(n)?n:null;
}
export function apply(state,op){
  const s=structuredClone(state), n=node(s,op.id), type=op.type
  if(type==='local-account'){
    const name=String(op.name??'').trim(),accounts=s.localAccounts||[];
    if(!name||name.length>48||accounts.length>=16||['الطالب','الضيف',...accounts.map(a=>a.name)].some(v=>v.toLowerCase()===name.toLowerCase()))err('أدخل اسمًا مختلفًا للحساب التدريبي.');
    s.localAccounts=[...accounts,{id:generate(),name,role:'standard'}];
  }else if(type==='local-role'){
    const account=s.localAccounts?.find(a=>a.id===op.id);
    if(!account||!['standard','admin'].includes(op.role))err('اختر حسابًا ونوعًا صحيحين.');
    account.role=op.role;
  }else if(type==='access-rule'||type==='check-access'){
    if(!n||!['guest','student',...(s.localAccounts||[]).map(a=>a.id)].includes(op.account)||ancestors(s,n.id).includes('bin'))err('اختر حسابًا وملفًا متاحين.');
    if(type==='access-rule'){
      if(!['allow','deny','inherit'].includes(op.rule))err('إذن غير صالح.');
      n.acl={...n.acl};if(op.rule==='inherit')delete n.acl[op.account];else n.acl[op.account]=op.rule;
    }else s.accessCheck={id:n.id,account:op.account,...accessRule(s,n.id,op.account)};
  }else if(type==='atm-explanation'){
    if(typeof op.value!=='string'||op.value.length>1200)err('تجاوز الشرح المساحة المتاحة.');
    s.atmExplanation=op.value;
  }else if(type==='search-preview'){
    if(!op.query?.trim()||op.query.length>96||!n||!n.name.toLowerCase().includes(op.query.trim().toLowerCase())||!ancestors(s,n.id).includes(op.folder)||!s.settings.preview)err('حدد ملفًا من نتائج البحث لمعاينته.');
    s.searchPreview={id:n.id,folder:op.folder};
  }else if(type==='detail-columns'){
    if(!validColumns(op.columns)||node(s,op.folder)?.kind!=='folder')err('تحقق من المجلد والأعمدة.');
    s.columns=[...op.columns];s.columnsFolder=op.folder;
  }else if(type==='calculation'){
    if(!Number.isFinite(op.left)||!Number.isFinite(op.right)||!['÷','×','−','+'].includes(op.operator))err('عملية غير صالحة.');
    s.lastCalculation={left:op.left,right:op.right,operator:op.operator};
  }else if(type==='cpu-step'){
    const cpu=s.cpu||={step:0,memory:[]};
    if(cpu.step>=8||op.stage!==['fetch','decode','execute','store'][cpu.step%4])err('راجع المرحلة التالية في دورة التعليمة.');
    const second=cpu.step>=4;
    if(op.stage==='fetch'){cpu.instruction=second?'SUB 3':'ADD 5';delete cpu.decoded;delete cpu.result;}
    if(op.stage==='decode')cpu.decoded=second?'طرح':'جمع';
    if(op.stage==='execute')cpu.result=second?cpu.memory[0]-3:7+5;
    if(op.stage==='store')cpu.memory.push(cpu.result);
    cpu.step++;
  }else if(type==='convert-number'){
    const number=convertedNumber(op.value,op.from),answer=convertedNumber(op.answer,op.to);
    if(number===null||answer===null||op.from===op.to)err('تحقق من الرقم والأساس والتوقع.');
    s.conversions=[...(s.conversions||[]),{from:op.from,to:op.to,number,correct:number===answer}].slice(-48);
  }else if(type==='launch-map-viewer'){
    if(n?.id!=='map-process-file'||s.task!=='end-map-viewer')err('اختر ملف الخريطة.');
    s.mapViewer='running';s.endedProcesses=(s.endedProcesses||[]).filter(id=>id!=='viewer');
  }else if(type==='end-process'){
    if(s.task==='end-map-viewer'&&op.process==='viewer'){
      if(s.mapViewer!=='running')err('افتح ملف الخريطة أولاً.');
      s.mapViewer='ended';
    }
    if(!['editor','viewer','browser'].includes(op.process))err('حدد برنامجًا من القائمة.');
    s.endedProcesses=[...new Set([...(s.endedProcesses||[]),op.process])];
  }else if(type==='mouse-notes'){
    s.mouseNotes=op.value
  }else if(type==='pin-app'){
    if(!Object.hasOwn(places,op.place)||!Object.hasOwn(pinTargets,op.app)||typeof op.pinned!=='boolean')err('خيار التثبيت غير صالح.')
    const pins=new Set(s.settings[op.place]??[])
    if(op.pinned)pins.add(op.app)
    else pins.delete(op.app)
    s.settings[op.place]=[...pins]
  }else if(type==='export-jpeg'){
    dest(s,op.parent);unique(s,op.parent,op.name)
    if(!isScan(op.asset)||!op.asset.startsWith('data:image/jpeg;base64,/9j/')||!/[.]jpe?g$/i.test(op.name))err('اختر صورة JPEG صالحة.')
    s.nodes.push({id:generate(),kind:'image',parent:op.parent,name:op.name,asset:op.asset})
  }else if(type==='record-properties'){
    if(n?.kind!=='image')err('اختر ملف الصورة.')
    s.propertyRecord={id:n.id,values:Object.fromEntries(Object.keys(properties(s,n)).map(k=>[k,String(op.values?.[k]??'').trim().slice(0,200)]))}
  }else if(type==='preview'){
    if(!s.settings.preview||!n||n.kind!=='image')err('حدد صورة في جزء المعاينة.')
    s.previewed=n.id
  }else if(type==='scan'){
    if(!isScan(op.asset))err('تعذر حفظ الصورة.');unique(s,'docs',op.name);s.nodes.push({id:generate(),kind:'image',parent:'docs',name:op.name,asset:op.asset})
  }else if(type==='inventory'){recordRow(s,op)}else if(type==='printer-help'){s.printerHelp=printerStep(s.printerHelp,op.event)}else if(type==='race-open'){
    const route=raceRoute(s,n)
    if(!route||s.task!=='shortcut-race')err('أعد تجهيز ملف التوقيت والاختصارات.')
    s.timings={...s.timings,[route]:op.elapsed}
  }else if(type==='answer'){
    const q=Object.values(exercises).flat().find(q=>q.id===op.question&&q.options.includes(op.value));if(!q)err('اختيار غير متاح.')
    s.answers={...s.answers,[op.question]:op.value}
  }else if(type==='open-world-map'){
    if(n?.asset!=='worldMap'||(n.hidden&&!s.settings.showHidden)||s.settings.pngViewer!=='photos')err('تحقّق من إظهار الخريطة وتطبيق فتح الصور.')
    s.openedMap=true
  }else if(type==='calendar-select'){s.calendarViewed=op.year===new Date(Date.now()+s.settings.clockOffset).getFullYear()}
  else if(type==='settings'){
    if(s.task==='restore-display'&&op.settings.resolution==='800×600'&&!s.originalResolution)s.originalResolution=s.settings.resolution;
    if(Number.isFinite(op.settings.clockOffset))s.clockAdjusted=true;
    s.settings={...s.settings,...op.settings}
  }
  else if(type==='create'){
    dest(s,op.parent);unique(s,op.parent,op.name)
    if(!['folder','text','drawing'].includes(op.kind))err('نوع غير متاح.')
    s.nodes.push({id:generate(),kind:op.kind,name:op.name,parent:op.parent,...(op.kind==='text'?{content:op.content??''}:op.kind==='drawing'?{strokes:op.strokes??[]}:{})})
  }else{
    if(!n||core.has(n.id))err('اختر ملفًا أو مجلدًا.')
    if(ancestors(s,n.id).includes('bin')&&!['restore','purge'].includes(type))err('استعد العنصر أولًا.')
    if(n.readOnly&&['write','draw'].includes(type))err('هذا الملف للقراءة فقط. أزل السمة من خصائصه لحفظ التغييرات.')
    if(type==='attributes'){
      if(typeof op.hidden!=='boolean'||typeof op.readOnly!=='boolean'||n.kind==='folder')err('سمات الملف غير صالحة.')
      n.hidden=op.hidden;n.readOnly=op.readOnly
    }else if(type==='measure'){
      const entry=n.kind==='archive'&&n.entries.find(e=>e.id===op.entryId)
      if(!entry||!['text','drawing'].includes(entry.kind))err('اختر ملف نص أو رسم مضغوطًا.')
      const {raw,packed,saving}=op.values||{}
      if(![raw,packed,saving].every(Number.isSafeInteger)||raw<0||packed<0)err('تحقق من قيم المقارنة.')
      s.measurements={...s.measurements,[n.id]:{...s.measurements?.[n.id],[entry.id]:{raw,packed,saving}}}
    }else if(type==='compress'){
      const name=copyName(s,n.parent,n.name+' - مضغوط')
      s.nodes.push({id:generate(),name,parent:n.parent,kind:'archive',entries:op.entries})
    }else if(type==='extract'&&n.kind==='archive'){
      dest(s,op.parent)
      const ids=new Map()
      for(const e of op.items){
        const original=n.entries.find(v=>v.id===e.id)
        if(!original||ids.has(e.id)||e.file.kind!==original.kind||e.file.name!==original.name)err('عنصر غير صالح.')
        const parent=ids.get(original.parent)??op.parent,id=generate()
        s.nodes.push({...e.file,id,parent,name:copyName(s,parent,e.file.name),extractedFrom:original.id})
        ids.set(e.id,id)
      }
    }else if(type==='purge'){
      if(n.parent!=='bin')err('اختر عنصرًا من سلة المحذوفات.')
      if(n.kind==='shortcut')s.deletedShortcutTargets=[...new Set([...(s.deletedShortcutTargets??[]),n.target])].slice(-600)
      s.nodes=s.nodes.filter(v=>!ancestors(s,v.id).includes(n.id))
    }else if(type==='shortcut'){
      const parent=op.parent??n.parent
      dest(s,parent)
      const target=n.kind==='shortcut'?n.target:n.id
      s.nodes.push({id:generate(),parent,target,kind:'shortcut',name:copyName(s,parent,n.name+' - اختصار')})
    }else if(type==='rename'){unique(s,n.parent,op.name,n.id);n.name=op.name}
    else if(type==='write'&&n.kind==='text')n.content=op.content
    else if(type==='draw'&&n.kind==='drawing')n.strokes=op.strokes
    else if(type==='trash'){n.originalParent=n.parent;n.parent='bin'}
    else if(type==='restore'){
      if(n.parent!=='bin')err('العنصر خارج السلة.')
      const parent=node(s,n.originalParent)&&!ancestors(s,n.originalParent).includes('bin')?n.originalParent:'desktop'
      n.name=copyName(s,parent,n.name);n.parent=parent;delete n.originalParent
    }else if(type==='move'||type==='copy'){
      dest(s,op.parent);if(ancestors(s,op.parent).includes(n.id))err('لا يمكن وضع مجلد داخل نفسه.')
      if(type==='move'){unique(s,op.parent,n.name,n.id);n.parent=op.parent}
      else{
        const originals=s.nodes.slice(),clone=(src,parent,name)=>{
          if(s.nodes.length>=600)err('وصلت مساحة التدريب إلى حدها.')
          const id=generate();s.nodes.push({...structuredClone(src),parent,name,id,copiedFrom:src.id})
          originals.filter(v=>v.parent===src.id).forEach(c=>clone(c,id,c.name))
        };clone(n,op.parent,copyName(s,op.parent,n.name))
      }
    }else err('العملية غير متاحة لهذا العنصر.')
  }
  const time=Date.now()+s.settings.clockOffset
  const prior=new Set(state.nodes.map(item=>item.id))
  for(const item of s.nodes)if(!prior.has(item.id)){item.createdAt=time;item.modifiedAt=time}
  if(n&&['write','draw'].includes(type))n.modifiedAt=time
  const bg=s.settings.background
  if(!['jade','blue','dune'].includes(bg)&&ancestors(s,bg).includes('bin'))s.settings.background='jade'
  if(!valid(s))err('تجاوزت العملية حدود مساحة التدريب.')
  return s
}
const norm=s=>key(s).replace(/[أإآ]/g,'ا').replace(/[ًٌٍَُِّْـ]/g,'')
function raceRoute(s,n){
  const file=node(s,'timing-file')
  if(file?.kind!=='text')return
  const records=node(s,file.parent),time=node(s,records?.parent)
  if(records?.name!=='تسجيلات'||time?.name!=='الوقت'||time.parent!=='docs')return
  if(n?.id===file.id)return 'direct'
  if(n?.kind==='shortcut'&&n.target===file.id){
    if(n.parent===time.id)return 'folder'
    if(n.parent==='desktop')return 'desktop'
  }
}
export function grade(state,task='animals'){
  const s=valid(state)?state:initial(), criteria=[]
  const add=(label,v)=>criteria.push({label,passed:Boolean(v)})
  const sub=(id,name)=>children(s,id).find(n=>n.kind==='folder'&&norm(n.name)===norm(name))?.id
  if(task==='ios-home'){
    const phone=s.mobile?.ios;
    add('نقل الصور إلى مجلد الدراسة',phone?.folder?.includes('الصور')&&!phone?.home?.includes('الصور'));
    add('اختيار خلفية الحديقة',phone?.theme==='حديقة');
    add('خفض الصوت والسطوع',phone?.volume<50&&phone?.brightness<75);
    add('ضبط التاريخ والوقت',Number.isFinite(Date.parse(phone?.date)));
  }else if(task==='android-home'){
    const home=s.mobile?.android?.home||[];
    add('إضافة اختصار الصور',home.includes('الصور'));add('إضافة اختصار الكاميرا',home.includes('الكاميرا'));
    add('وضع الكاميرا قبل الصور',home[0]==='الكاميرا'&&home.indexOf('الصور')>0);
  }else if(task==='scan-and-update'){
    const scans=Array.isArray(s.protection?.history)?s.protection.history:[];
    const first=scans.findIndex(row=>row.version===1&&row.found?.length===1);
    const second=scans.findIndex((row,i)=>i>first&&row.version===2&&row.found?.length===2);
    add('الفحص الأول بالتعريفات الأصلية',first>=0);
    add('إعادة الفحص بعد تحديث التعريفات',first>=0&&second>first);
    add('عزل العينتين والتحقق بفحص جديد',second>=0&&scans.slice(second+1).some(row=>row.version===2&&row.found?.length===0));
  }else if(task==='local-account'){
    add('إنشاء حساب محلي',s.localAccounts?.some(a=>a.name.trim()));add('تعيين نوع الحساب إلى مسؤول',s.localAccounts?.some(a=>a.role==='admin'));
  }else if(task==='folder-permissions'){
    const folders=s.nodes.filter(n=>n.kind==='folder'&&n.id!=='docs'&&ancestors(s,n.id).includes('docs')&&n.acl?.guest==='deny');
    add('رفض التحكم الكامل للضيف في مجلد داخل المستندات',folders.length);
    const check=s.accessCheck,file=node(s,check?.id);
    add('اختبار وصول موروث إلى ملف داخل المجلد',file&&file.kind!=='folder'&&check.account==='guest'&&check.rule==='deny'&&folders.some(f=>f.id===check.source&&accessRule(s,file.id,'guest').source===f.id));
  }else if(task==='copy-usb-animals'){
    for(const animal of animals){
      const source=node(s,animal.id);
      add('نسخة '+animal.name,source?.parent==='usb-animals'&&s.nodes.some(n=>n.kind==='image'&&n.asset===animal.id&&n.id!==source.id&&ancestors(s,n.id).includes('docs')));
    }
    add('ملف يضم خطوات النسخ للمراجعة',s.nodes.some(n=>n.kind==='text'&&n.content?.trim()&&ancestors(s,n.id).includes('docs')));
  }else if(task==='find-document'){
    add('معاينة خطة الرحلة من نتائج بحث المستندات',s.searchPreview?.id==='trip-plan'&&s.searchPreview.folder==='docs');
  }else if(task==='desktop-calculation'){
    const calc=s.lastCalculation;
    add('إجراء الجمع في الحاسبة',calc?.operator==='+');add('جمع العددين المطلوبين',calc?.operator==='+'&&[calc.left,calc.right].sort((a,b)=>a-b).join(',')==='7,18');
  }else if(task==='document-columns'){
    add('تخصيص عرض المستندات',s.columnsFolder==='docs');add('اختيار العمودين فقط',s.columns?.length===2&&s.columns.includes('size')&&s.columns.includes('modified'));add('تقديم تاريخ التعديل على الحجم',s.columns?.join(',')==='modified,size');
  }else if(task==='memory-map'){
    const map=Array.isArray(s.memoryMap)?[124,...s.memoryMap.slice(1,10)]:[124];
    for(let i=1;i<10;i++)add('عنوان مستقل لـ LA '+i,validMapping(map,i));
  }else if(task==='directory-tree'){
    const root=sub('docs','G'),q=root&&sub(root,'Q'),c=root&&sub(root,'C'),n=root&&sub(root,'N'),d=c&&sub(c,'D');
    add('المجلد G داخل المستندات',root);add('فروع G الثلاثة',q&&c&&n);
    add('فرعا Q',q&&sub(q,'B')&&sub(q,'H'));add('فرعا C',d&&sub(c,'F'));
    add('N وD بلا مجلدات فرعية',n&&d&&[n,d].every(id=>!children(s,id).some(node=>node.kind==='folder')));
  }else if(task==='firewall-profiles'){
    add('حماية الشبكة العامة',s.settings.publicFirewall===true);add('حماية الشبكة الخاصة',s.settings.privateFirewall===true);
  }else if(task==='cpu-cycle'){
    add('حفظ ناتج الجمع',s.cpu?.memory?.[0]===12);add('حفظ ناتج الطرح',s.cpu?.memory?.[1]===9&&s.cpu?.step===8);
  }else if(task==='serial-io'||task==='parallel-io'){
    const parallel=task==='parallel-io',times=s.ioTimes?.[parallel?'parallel':'serial'];
    for(const [i,r] of schedule(parallel).entries())add('جدولة البرنامج P'+(i+1),times?.[i]?.disk===r.disk&&times[i].printer===r.printer);
  }else if(['binary-sum','hex-place','ascii-so'].includes(task)){
    const targets=task==='binary-sum'?[[2,10,170],[10,2,255]]:task==='hex-place'?[[16,10,10771],[10,16,1234]]:[[10,2,83],[10,16,83],[10,2,79],[10,16,79]];
    for(const [from,to,number] of targets)add('تحويل '+number.toString(from).toUpperCase()+' من أساس '+from+' إلى '+to,s.conversions?.some(r=>r.from===from&&r.to===to&&r.number===number&&r.correct));
  }else if(task==='optimize-drive'){
    add('تحسين القرص المحلي',s.settings.driveOptimized===true)
  }else if(task==='adapter-auto'){
    add('عنوان IP تلقائي',s.settings.autoIP===true);add('خادم DNS تلقائي',s.settings.autoDNS===true)
  }else if(task==='end-map-viewer'){
    add('فتح ملف الخريطة',s.mapViewer==='running'||s.mapViewer==='ended')
    add('إنهاء عارض الخريطة وحده',s.mapViewer==='ended'&&s.endedProcesses?.length===1&&s.endedProcesses[0]==='viewer')
  }else if(task==='frozen-process'){
    add('إنهاء البرنامج المتوقف وحده',s.endedProcesses?.length===1&&s.endedProcesses[0]==='viewer');
  }else if(task==='edge-smartscreen'){
    add('تشغيل SmartScreen لمتصفح Edge',s.settings.edgeSmartScreen===true)
  }else if(task==='design-desktop'){
    add('رسم من عمل الطالب محفوظ في المستندات',s.nodes.some(n=>n.kind==='drawing'&&ancestors(s,n.id).includes('docs')&&n.strokes.some(st=>st.points.length>1)))
  }else if(task==='protect-file'){
    add('ملف نصي محفوظ في المستندات',children(s,'docs').some(n=>n.kind==='text'))
    add('سمة القراءة فقط مفعلة على الملف',children(s,'docs').some(n=>n.kind==='text'&&n.readOnly))
  }else if(task==='mouse-buttons'){
    add('استعادة الزر الأيسر بوصفه الزر الأساسي',s.settings.primaryButton==='left')
  }else if(task==='pin-apps'){
    for(const [place,ids] of Object.entries({barPins:['paint','web','slides'],startPins:['calc','word','sheets']})){
      for(const id of ids)add(pinTargets[id]+' في '+places[place],s.settings[place]?.includes(id))
    }
  }else if(task==='jpeg-preview'){
    const images=children(s,'pictures').filter(n=>n.kind==='image'&&n.asset.startsWith('data:image/jpeg;base64,/9j/')&&/[.]jpe?g$/i.test(n.name))
    add('صورة JPEG محفوظة داخل مجلد الصور',images.length)
    add('عرض الصورة المحفوظة في جزء المعاينة',images.some(n=>n.id===s.previewed))
    const n=images.find(n=>n.id===s.propertyRecord?.id),expected=n&&properties(s,n)
    for(const [key,label] of Object.entries({kind:'نوع الملف',location:'موقع الصورة',size:'حجم الصورة',created:'تاريخ الإنشاء',modified:'تاريخ التعديل'}))add(label,expected&&s.propertyRecord.values?.[key]===expected[key])

  }else if(task==='photo-scan'){
    const photos=s.nodes.filter(n=>n.parent==='docs'&&isScan(n.asset));add('حفظ صورة ممسوحة في المستندات',photos.length);add('تطابق محتوى JPEG مع امتداد الاسم',photos.some(n=>n.asset.startsWith('data:image/jpeg;')&&/\.jpe?g$/i.test(n.name)))
  }else if(task==='camera-transfer'){
    const folders=children(s,'docs').filter(n=>n.kind==='folder')
    add('نسخ الصورتين في مجلد واحد داخل المستندات',folders.some(f=>['trees','park'].every(a=>children(s,f.id).some(n=>n.kind==='image'&&n.asset===a))))
    add('المحافظة على الأصل بعد النسخ',folders.some(f=>children(s,f.id).some(n=>n.kind==='image'))&&['trees','park'].every(a=>children(s,'camera').some(n=>n.asset===a)))
  }else if(task==='restore-display'){
    add('الاحتفاظ بدقة 800×600',!!s.originalResolution);add('استعادة دقة البداية',s.originalResolution&&s.settings.resolution===s.originalResolution);
    add('استعراض يوم من هذا العام',s.calendarViewed);add('تغيير الخلفية',s.settings.background!=='jade');
  }else if(task==='printer-help'){
    const p=s.printerHelp||{};
    add('تشخيص وصف مشكلة الطباعة',['confirm','topics','guide'].includes(p.stage));add('تأكيد نوع المشكلة',['topics','guide'].includes(p.stage));add('اختيار دليل الطابعة',p.stage==='guide');add('صفحة اختبار مطبوعة في المعمل',p.testPage==='printed'&&p.online);
  }else if(exercises[task]&&Array.isArray(exercises[task])){
    for(const q of exercises[task])add(q.label,s.answers?.[q.id]===q.answer)
    if(task==='folder-steps')add('تنفيذ الخطوات على سطح المكتب',sub('desktop','العطلة'));
    if(task==='atm-protection')add('كتابة شرح يراجعه المعلم',typeof s.atmExplanation==='string'&&s.atmExplanation.trim())
  }else if(task==='storage-project'){
    const old=sub('desktop','أجهزة التخزين السابقة'),future=sub('desktop','أجهزة التخزين المستقبلية')
    const has=(parent,asset)=>!!parent&&children(s,parent).some(n=>n.asset===asset)
    add('صور أجهزة التخزين السابقة',has(old,'floppy')&&has(old,'disc'))
    add('صورة التخزين المستقبلي',has(future,'cloud'))
    add('ضغط مجلد الأجهزة السابقة',!!old&&children(s,'desktop').some(n=>n.kind==='archive'&&n.entries.some(e=>e.id===old)))
    add('حذف اختصار المجلد المستقبلي نهائيًا مع بقاء المجلد',!!future&&s.deletedShortcutTargets?.includes(future)&&!s.nodes.some(n=>n.kind==='shortcut'&&n.target===future))
  }else if(task==='green-project'){
    add('جدول خصائص الملفات الأصلية',tableComplete(s,'original'));add('جدول خصائص الملفات المضغوطة',tableComplete(s,'archive'));
    const image=children(s,'docs').find(n=>n.kind==='image'&&n.asset==='trees'&&n.extractedFrom==='trees')
    add('استخراج صورة الأشجار إلى المستندات',image)
    add('إعادة تسمية الصورة المستخرجة',image&&['أشجاري','أشجاري.png'].includes(image.name))
    add('حذف أصول المشروع بعد الاستخراج',image&&['plan','species','trees','park'].every(id=>!node(s,id)))
    add('حذف المجلد المضغوط بعد الاستخراج',image&&!s.nodes.some(n=>n.kind==='archive'&&n.entries.some(e=>e.id==='trees')))
  }else if(task==='file-compression'){
    const entries=s.nodes.filter(n=>n.kind==='archive'&&!ancestors(s,n.id).includes('bin')).flatMap(n=>n.entries)
    add('ضغط ملف النص',entries.some(e=>e.kind==='text'&&e.id==='camel-text'))
    add('ضغط رسم محفوظ',entries.some(e=>e.kind==='drawing'&&node(s,e.id)?.strokes.some(st=>st.points.length>1)))
    const archives=s.nodes.filter(n=>n.kind==='archive'&&!ancestors(s,n.id).includes('bin'))
    for(const [kind,label] of [['text','النص'],['drawing','الرسم']]){
      const candidates=archives.flatMap(a=>a.entries.filter(e=>kind==='text'?e.id==='camel-text'&&e.kind===kind:e.kind===kind&&node(s,e.id)?.strokes?.some(st=>st.points.length>1)).map(e=>({e,values:s.measurements?.[a.id]?.[e.id]})))
      add('تسجيل الحجمين لملف '+label,candidates.some(({e,values})=>values?.raw===e.raw&&values?.packed===e.packed))
      add('حساب نسبة التوفير لملف '+label,candidates.some(({e,values})=>values?.saving===Math.round(100*(e.raw-e.packed)/e.raw)))
    }
  }else if(task==='shortcut-race'){
    const file=node(s,'timing-file')
    add('الملف الأصلي محفوظ في الوقت / تسجيلات',raceRoute(s,file)==='direct')
    for(const [route,label] of Object.entries(raceRoutes))add('تسجيل زمن الفتح عبر '+label,!!s.timings?.[route])
    const time=node(s,file?.parent)?.parent
    for(const parent of [time,'desktop'])add('حذف الاختصار من '+(parent==='desktop'?'سطح المكتب':'مجلد الوقت'),children(s,'bin').some(n=>n.kind==='shortcut'&&n.target===file?.id&&n.originalParent===parent))
  }else if(task==='picture-shortcuts'){
    const removed=children(s,'bin').filter(n=>n.kind==='shortcut')
    const targets=animals.map(a=>a.id)
    for(const [location,label] of [['pictures','مجلد الصور'],['desktop','سطح المكتب']]){
      const count=new Set(removed.filter(n=>n.originalParent===location&&targets.includes(n.target)).map(n=>n.target)).size
      add('حذف اختصارين لصورتين مختلفتين من '+label,count>=2)
    }
    const both=targets.filter(id=>['pictures','desktop'].every(parent=>removed.some(n=>n.target===id&&n.originalParent===parent)))
    add('بقاء الصورتين الأصليتين بعد حذف اختصاراتهما',both.filter(id=>node(s,id)?.parent==='pictures').length>=2)
  }else if(task==='continent-archives'){geographyChecks(s,add)
  }else if(task==='hidden-world-map'){
    add('إظهار العناصر المخفية',s.settings.showHidden||node(s,'world-map')?.hidden===false)
    add('اختيار تطبيق الصور لملفات PNG',s.settings.pngViewer==='photos')
    add('فتح الخريطة بتطبيق الصور',s.openedMap===true)
  }else if(task==='accepted-folder-names'){
    for(const name of ['العطلة','جهات الاتصال','مقاطع مضحكة','المنزل','الوقت'])add('مجلد '+name,sub('docs',name));
  }else if(task==='desktop-folder'){
    add('مجلد العطلة على سطح المكتب',sub('desktop','العطلة'))
  }else if(task==='synchronize-clock'){
    add('الدقة المطلوبة',s.settings.resolution==='1920×1200')
    add('ضبط الساعة في حدود دقيقة من الوقت المرجعي',s.clockAdjusted===true&&Math.abs(s.settings.clockOffset)<60000)
  }else if(task==='display'){
    add('الاحتفاظ بدقة 1920×1200',s.settings.resolution==='1920×1200')
    add('تغيير الخلفية',s.settings.background!=='jade')
    add('ضبط مستوى الصوت',s.settings.volume!==60)
  }else if(task==='alarm'){
    add('منبّه مضبوط على وقت صالح',/^([01]\d|2[0-3]):[0-5]\d$/.test(s.settings.alarm?.time||'')&&s.settings.alarm?.enabled===true)
    add('صوت المنبه مختار ومسموع',s.settings.alarm?.enabled===true&&['bell','bird','wave'].includes(s.settings.alarm?.tone)&&s.settings.volume>0)
    add('اختيار خلفية جديدة',s.settings.background!=='jade')
  }else if(task==='desktop-order'){
    add('شريط المهام أسفل الشاشة',s.settings.barSide==='bottom')
    add('إظهار الأيقونات',s.settings.showIcons===true)
    add('حجم الأيقونات متوسط',s.settings.iconSize==='medium')
    add('الترتيب بالاسم',s.settings.sortIcons===true)
  }else if(task==='world-folders'){
    const root=sub('docs','قارات العالم'),asia=sub(root,'آسيا')
    add('قارات العالم في المستندات',root)
    for(const name of ['آسيا','أفريقيا','أوروبا','أمريكا الشمالية','أمريكا الجنوبية','أستراليا','القطب الجنوبي'])add(name,root&&sub(root,name))
    for(const name of ['المملكة العربية السعودية','الإمارات العربية المتحدة','أوزبكستان','نيبال'])add('آسيا / '+name,asia&&sub(asia,name))
  }else if(task==='school-folders'){
    const branches={'برامج':['وورد','إكسل'],'اختبارات':['اختبارات نظرية','اختبارات عملية'],'تمارين':['تمارين نظرية','تمارين عملية']}
    const scores=children(s,'docs').filter(n=>n.kind==='folder').map(root=>{
      const items=[]
      for(const [name,leaves] of Object.entries(branches)){
        const id=sub(root.id,name);items.push([name,!!id])
        for(const leaf of leaves)items.push([name+' / '+leaf,!!id&&!!sub(id,leaf)])
      }
      return items
    })
    const best=scores.sort((a,b)=>b.filter(v=>v[1]).length-a.filter(v=>v[1]).length)[0]
    if(best)for(const [label,ok] of best)add(label,ok);else add('إنشاء مجلد الدراسة في المستندات',false)
  }else if(task==='continents'){
    const root=sub('desktop','قارات العالم');add('وجود قارات العالم على سطح المكتب',root)
    for(const name of ['آسيا','أستراليا','أفريقيا','أمريكا','أوروبا'])add('مجلد '+name,sub(root,name))
    const asia=sub(root,'آسيا'),countries=asia?children(s,asia).filter(n=>n.kind==='folder'):[];
    const destinations=['أستراليا','أفريقيا','أمريكا','أوروبا'].map(name=>sub(root,name)).filter(Boolean);
    const copies=s.nodes.filter(n=>n.kind==='folder'&&countries.some(country=>country.id===n.copiedFrom));
    const placed=n=>destinations.includes(n.parent)||(n.parent==='bin'&&destinations.includes(n.originalParent));
    add('مجلد البلد داخل آسيا',countries.length>0);
    add('مجلدان مختلفان داخل آسيا',countries.length>=2);
    add('نسخة من مجلد الزيارة في قارة أخرى',copies.some(placed));
    add('حذف النسخة وبقاء الأصل',copies.some(n=>n.parent==='bin'&&placed(n)));
  }else if(task==='project'){
    for(const name of ['المستندات','الصور','مقاطع الفيديو']){
      const f=sub('desktop',name);add(name,f)
      for(const role of ['المعلمين','الطلبة'])add(name+' / '+role,sub(f,role))
    }
    const drawn=n=>n.kind==='drawing'&&n.strokes.some(st=>st.points.length>1)&&!ancestors(s,n.id).includes('bin')
    add('حفظ رسم في ملف',s.nodes.some(drawn))
    const bg=node(s,s.settings.background);add('اختيار الرسم خلفية',bg&&drawn(bg))
  }else{
    const root=sub('docs','الحيوانات');add('الحيوانات في المستندات',root)
    for(const a of animals){
      const category=sub(root,a.category);add('مجلد '+a.category,category)
      const f=node(s,a.id);add('تسمية صورة '+a.name,f&&f.kind==='image'&&f.asset===a.id&&norm(f.name)===norm(a.name+'.png')&&!ancestors(s,f.id).includes('bin'))
      add('نقل '+a.name+' إلى '+a.category,category&&f?.parent===category&&f.kind==='image'&&f.asset===a.id)
    }
  }
  const score=criteria.filter(c=>c.passed).length
  return {score:Math.round(100*score/criteria.length),max:100,criteria,feedback:criteria.filter(c=>!c.passed).map(c=>c.label).join('، ')||'اجتزت جميع معايير المهمة.'}
}
