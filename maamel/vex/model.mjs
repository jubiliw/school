import {sensorChecks} from './sensor-review.mjs';
import {benchReadings,markers} from './sensor-bench.mjs';
import {conditionValue} from './conditions.mjs';
import {routeScore} from './route-rules.mjs';
import {mazeLayout,dynamicStart} from './dynamic-maze.mjs';
import {distance,towerEye,rayDistance,redDisks,inDepot,floorBit,laneBlue,encodedColumns,marker} from './sensors.mjs';
import {mazeStart,crossesWall} from './maze.mjs';
import {numberValue,validName} from './values.mjs';
import {result,taskId} from '../office-common/model.mjs';
export const routeDisks=[
 {x:-900,y:-200,color:'green'}, {x:-300,y:-380,color:'blue'}, {x:-480,y:400,color:'red'}
];
function frontDisk(x,y,angle){
 const rad=angle*Math.PI/180;
 return routeDisks.find(d=>{
  const dx=d.x-x,dy=d.y-y,forward=dx*Math.sin(rad)+dy*Math.cos(rad);
  return forward>=0&&forward<=180.01&&Math.abs(dx*Math.cos(rad)-dy*Math.sin(rad))<=65;
 });
}
export const tasks=[
 ['review-step-run','تشغيل المسار حركةً حركة',338,'على شبكة الخريطة أضف تقدّم 200 مم ثم انعطافًا يمينًا 90 درجة ثم تقدّم 100 مم. اضغط تنفيذ الحركة التالية ثلاث مرات وراقب أثر كل حركة.'],
 ['compare-camera-readings','مقارنة موضع الروبوت بين كاميرتين',357,'اختر قماش الفن وتقدّم 200 مم من المركز. عند نهاية الحركة سجّل القراءة بالكاميرا العلوية ثم بكاميرا الشخص الأول. قارن موضع الروبوت في القراءتين.'],
 ['pen-speed-coordinates','رسم مسار وقراءة إحداثياته',358,'اختر قماش الفن وأنزل القلم. اضبط سرعة القيادة على 60٪ وسرعة الانعطاف على 30٪. تقدّم 200 مم وانعطف يمينًا 90 درجة ثم تقدّم 100 مم. راقب الإحداثيات النهائية.'],
 ['sensor-program-review','تتبّع قرارات المستشعرات',437,'اختبر قرارات المقاطع الأربعة بتغيير المسافة وحالة المصد والعينين، ثم اختر وصف كل مقطع.'],
 ['review-three-steps','ثلاث حركات بعدّاد',409,'اضبط Counter على صفر. كرّر حتى يساوي ثلاثة: زِده واحدًا، وتقدّم 200 مم، وانتظر ثانية. شغّل البرنامج وراقب تغير العداد.'],
 ['review-triangle-call','تعريف لبنة المثلث واستدعاؤها',409,'عرّف لبنة باسم triangle تنفّذ ثلاث مرات حركة أمامية 400 مم ثم انعطافًا يمينًا 120 درجة. استدعها مرة واحدة من البرنامج الرئيسي وراقب عودة الروبوت إلى نقطة البدء.'],
 ['alternating-counter-square','رسم مربع بعدّاد للأضلاع',410,'في قماش الفن اضبط Counter على صفر وأنزل القلم. كرّر حتى يصل إلى أربعة. استخدم زوجية العداد لتلوين الضلع الأول والثالث بالأسود والثاني والرابع بالأحمر. تقدم 500 مم وانعطف يمينًا 90 درجة وزد العداد بعد كل ضلع.'],
 ['blue-line-counter','عدّ الخطوط من المسار E',438,'اختر ساحة كاشف الخطوط E واضبط blue_lines_counter على صفر. تقدّم بخطوات قصيرة حتى يصبح wallNear = 1. عندما تكون downBlue = 1 زد العداد مرة واحدة وتقدّم حتى تغادر الخط. اشرح وظيفة كل مستشعر بلبنة تعليق.'],
 ['tower-eye-patrol','دورية القلعة والعين الأمامية',407,'اختر ساحة القلعة. كرر الحركة في خطوات قصيرة. عند رؤية القلعة انعطف يمينًا 90 درجة، وعند رؤية الحافة الحمراء تراجع 260 مم ثم انعطف يمينًا 90 درجة. اختبر الدورية لعدة دورات.'],
 ['grouped-sensors','تركيب شرط من ثلاث قراءات',418,'استخدم متغيرات a وb وc لتمثيل ثلاث قراءات قيمتها صفر أو واحد. اجعل الروبوت يطبع «تحرك» عندما تكون إحدى القراءتين a أو b تساوي 1 وتكون c تساوي 0. استعمل أقواسًا لجمع أول شرطين، واختبر حالة تمنع فيها c الحركة.'],
 ['dynamic-maze-exit','استكشاف متاهة متغيرة بمستشعر المسافة',393,'تحرك في خلايا طولها 250 مم. استعمل قراءة المسافة في القرارات والحلقة. عندما يزيد المدى الأمامي عن 3000 مم يكون الروبوت مواجهًا للمخرج. جرّب توليد متاهة أخرى وشغّل البرنامج نفسه.'],
 ["bench-or", "أثر or في مسار الروبوت", 421, "اختر منصة المستشعرين. كرر التقدّم 100 مم حتى يتحقق eyeNear = 1 or rangeHit = 1. انعطف يمينًا 90 درجة ثم تقدم 500 مم. لاحظ أي هدف وصلت إليه وقارن النتيجة بالمقطع الآخر."],
 ["bench-and", "أثر and في مسار الروبوت", 421, "اختر منصة المستشعرين. كرر التقدّم 100 مم حتى يتحقق eyeNear = 1 and rangeHit = 1. انعطف يمينًا 90 درجة ثم تقدم 500 مم. لاحظ أي هدف وصلت إليه وقارن النتيجة بالمقطع الآخر."],
 ['position-bounds','الحركة داخل حدود الإحداثيات',422,'على قماش الفن ابدأ من المركز. استخدم «كرر ما دام الشرط» وأسماء المستشعرين positionX وpositionY. اشترط أن يكون كل إحداثي أكبر من -1000 وأقل من 1000، واربط الشروط باستخدام and. تحرك 100 مم في كل دورة حتى الحد.'],
 ["castle-brake-seven", "التباطؤ حتى 200 مم", 392, "في ملعب القلعة اجعل سرعة كل خطوة تساوي المسافة الأمامية بالمليمتر مقسومة على 7، بحد أقصى 100 بالمئة. كرر القياس حتى تصل إلى 200 مم ثم توقف."],
 ["castle-stop-200", "القيادة بسرعة كاملة حتى 200 مم", 392, "اختر ملعب القلعة. اضبط السرعة على 100 بالمئة، ثم تقدّم مع تحديث قراءة المسافة الأمامية. أوقف الحركة عند وصول المسافة إلى 200 مم."],
 ['route-counter','تصحيح المسار في ساحة متغيرة',424,'برمج القواعد الأربع للمستشعرات. اجعل تصحيح المسار يتراجع ثم ينعطف يمينًا عند العداد ١ ويسارًا عند العداد ٢. شغّل البرنامج حتى تزيل الكتل الأربع ثم اختبره في توزيع ثانٍ.'],
 ['route-rules','برمجة تصحيح المسار بالمستشعرات',423,'افتح لوحة تصحيح المسار. برمج استجابة الروبوت للعين السفلية الحمراء والمصد الأيسر والمسافة والمسار الخالي. شغّل البرنامج وراجع أثر كل قراءة في الحركة ثم غيّر مواقع الكتل وأعد التجربة.'],
 ['red-delivery','إعادة قرصين إلى مربع البداية',405,'اختر ساحة نقل القرصين. ادخل من فتحة الجدار وابحث بالعين السفلية عن قرص أحمر. التقطه بالمغناطيس وعد إلى مربع البداية بمستشعر الموقع. كرّر النقل للقرص الآخر.'],
 ['down-blue','إيقاف الحركة فوق القرص الأزرق',406,'في مسار الألوان انعطف عند الأخضر ثم قد الروبوت حتى تكتشف العين السفلية اللون الأزرق. لاحظ الفرق بين موضع التوقف بالعين الأمامية وموضع العين السفلية.'],
 ['eye-route','توجيه الروبوت بألوان الأقراص',401,'في مسار الألوان تقدّم حتى ترى العين الأمامية قرصًا. اختبر لونه وانعطف يمينًا 90 درجة للأخضر ويسارًا 90 درجة للأزرق، ثم توقف أمام الأحمر.'],
 ['eye-functions','لبنتا توجيه الروبوت',402,'في مسار الألوان عرّف لبنتين منفصلتين للانعطاف أمام الأخضر والأزرق واستدعهما داخل شرطي اللون. نفّذ المسار حتى الأحمر.'],
 ['castle-stop','التوقف أمام القلعة',382,'استخدم ساحة القلعة التدريبية. اقرأ المسافة إلى العائق وكرّر القياس والحركة حتى يتبقى 50 مم أو أقل. أوقف الروبوت قبل ملامسة العائق.'],
 ['castle-brake','تباطؤ يتناسب مع المسافة',383,'في ساحة القلعة اقرأ المسافة بالمليمتر وداخل الحلقة اضبط السرعة على قيمة المسافة مقسومة على 6. توقف عندما تصبح المسافة 50 مم أو أقل.'],
 ['disk-pickup','نقل القرص بالمغناطيس',398,'اختر متاهة القرص. تقدّم حتى تكتشف العين السفلية القرص، ثم فعّل المغناطيس وارجع بالقرص إلى نقطة البداية وحرره.'],
 ['distance-monitor','مراقبة المسافة الأمامية بوحدتين',380,'على شبكة الخريطة اقرأ المسافة إلى الحائط في متغير بالمليمتر واطبعه، ثم اقرأها في متغير بالبوصة واطبعه من الموضع نفسه. تقدّم 200 مم ثم أعد القياس بالمليمتر ولاحظ الفرق.'],
 ['distance-stop','إيقاف الحركة بحسب قراءة المسافة',380,'على شبكة الخريطة اقرأ المسافة الأمامية، ثم كرّر القيادة بخطوات 20 مم وتحديث قراءة المتغير حتى تقل المسافة عن 100 مم. اطبع القراءة النهائية.'],
 ['annotated-drive','شرح أمر القيادة بتعليق',386,'على شبكة الخريطة ضع تعليقًا يشرح التقدم مسافة 200 مم، ثم أضف أمر القيادة المطابق بعده وشغّل البرنامج.'],
 ['green-disk','مستشعر العين والقرص الأخضر',407,'اختر متاهة القرص، وتقدم إلى أن تكشف العين الأمامية القرص الأخضر. انتظر ثانيتين ثم ارجع ٢٠٠ مم.'],
 ['bumper-two','الوصول إلى الرقم ٢ بمستشعر الاصطدام',419,'في جدار المتاهة قد الروبوت حتى يلمس المصد الجدار أو ترصد العين السفلية اللون الأخضر. انعطف يسارًا ٩٠ درجة عند الاصطدام وتوقف عند أول علامة خضراء على المسار.'],
 ['wall-outline','تتبع الحائط الأيسر',393,'اختر شبكة الخريطة. ارسم مسارك بمحاذاة جدران الساحة. عند كل مربع افحص بعد الحائط الأيسر بالانعطاف 45 درجة، وأضف تعليقات توضح البرنامج.'],
 ['read-bits','قراءة رسالة ثنائية',408,'اختر ملعب الرسالة المشفرة. اقرأ القيم الثماني على المسار الأول باستخدام العين، واطبعها بالتتابع. تجنب الحائط باستخدام العين الأمامية.'],
 ['petal-refactor','تنظيم رسم الزهرة',388,'على قماش الفن انقل أوامر رسم البتلة إلى تعريف لبنة، واستدعها بالتكرار حتى تحصل على الزهرة الزرقاء في الصورة.'],
 ['flower-leaves','زهرة ببتلات وورقتين',389,'عرّف لبنة بمعامل عددي لرسم البتلات والورقتين. غيّر الألوان في البرنامج الرئيس وارسم الساق كما في الصورة.'],
 ['flower-garden','مشروع حديقة الزهور',391,'ارسم ثلاث زهرات متباعدة على قماش الفن، ببتلات حمراء وزرقاء وحمراء على الترتيب، وأضف السيقان والأوراق الخضراء. استخدم لبنة بتلة ذات معامل لتغيير طول الجانب. يراجع المعلم شكل الرسم النهائي.'],
 ['maze-c','الوصول إلى الحرف C',390,'اختر جدار المتاهة. عرّف لبنتين ترسمان مساري التعرج يمينًا ويسارًا بخطوات ٢٥٠ مم، ثم استدعِ اللبنات ووجّه الروبوت من البداية الخضراء إلى الحرف C دون عبور جدار.'],
 ['speed-variable','التسارع بمتغير السرعة',344,'على شبكة الخريطة ابدأ بمتغير speed بقيمة 10. كرر القيادة 200 مم خمس مرات، وزد المتغير 20 في كل دورة واستخدمه لتعيين سرعة القيادة. راقب القيم أثناء التشغيل.'],
 ['multiply-variable','الضرب باستخدام متغير',347,'عيّن x إلى 2، واحسب Multiplication من حاصل ضرب x في 6. اطبع قيمة المتغير الناتج وافتح المراقبة لمشاهدة القيم.'],
 ["six-times", "جدول ضرب الستة", 349, "ابدأ من x = 0. كرر عشر مرات زيادة x بواحد وحساب Multiplication بضرب x في 6 ثم اطبع الناتج."],
 ["six-under-thirty", "تصفية نواتج الضرب", 351, "احسب مضاعفات الستة من 6 إلى 60 كما في المثال السابق. داخل الحلقة اطبع فقط النواتج الأصغر من 30 باستخدام شرط."],
 ["wait-counter", "مراقبة عداد الانتظار", 352, "ابدأ العداد من صفر، ثم كرر حتى يتجاوز 5. في كل دورة انتظر ثانية وزد العداد بواحد."],
 ["counter-square", "مربع باستخدام عداد", 354, "على قماش الفن ارسم مربعًا بطول ضلع 400 مم. استخدم عدادًا وحلقة تكرار حتى يبلغ العداد أربعة، وانعطف 90 درجة في كل دورة."],
 ["counter-octagon", "مثمن بلونين حسب زوجية العداد", 355, "ارسم على قماش الفن ثمانية أضلاع بطول 300 مم وانعطاف 45 درجة. ابدأ العداد من صفر ولون الأضلاع بالأسود عندما يكون زوجيًا وبالأحمر عندما يكون فرديًا."],
 ['viewer-motion','قراءة كود الحركة',359,'أضف تقدمًا بمقدار 200 مم ثم انعطافًا يمينًا 90 درجة. افتح عارض بايثون واقرأ معاملي الاتجاه والمسافة.'],
 ['viewer-for','قراءة حلقة for',360,'على شبكة الخريطة استخدم حلقة لتكرار القيادة 200 مم تسع مرات بسرعة 80 بالمئة. لاحظ المسافة البادئة في عارض الكود.'],
 ["zigzag-step", "خطوتان على الشبكة", 365, "ارسم باللون الأخضر وبقلم متوسط خطوتين متعرجتين. لكل خطوة تقدّم 200 مم وانعطف يمينًا، ثم تقدّم 200 مم وانعطف يسارًا بزاوية قائمة."],
 ["zigzag-block", "تسع خطوات بلبنة واحدة", 369, "عرّف لبنة لخطوة متعرجة واستدعها تسع مرات حتى تبلغ الركن المقابل لشبكة الخريطة."],
 ["petal-block", "رسم بتلة بلبنة مخصصة", 374, "عرّف لبنة ترسم البتلة الحمراء على قماش الفن بقلم نحيف للغاية. ارسم ستة أضلاع طول كل منها 180 مم بحسب انعطافات مثال ص371 ثم استدع اللبنة."],
 ["small-petals", "زهرة بمعامل طول الضلع", 385, "عرّف لبنة بتلة بمعامل طول الضلع. على قماش الفن ارسم اثنتي عشرة بتلة من المركز نفسه، ومرّر القيمة 100 مم."],
 ["nested-petals", "زهرتان متداخلتان", 386, "استدع لبنة البتلة بمعامل 100 ثم 270 مم لرسم زهرتين لكل منهما اثنتا عشرة بتلة حول مركز مشترك."],
 ["separate-petals", "زهرتان في موضعين", 387, "ارسم زهرتين على قماش الفن باستخدام المعاملين 100 و200 مم. ارفع القلم عند الانتقال إلى مركز الزهرة الأخرى."],
 ['decelerate','إبطاء حركة الروبوت',363,'ابدأ بسرعة ١٠٠٪، ثم استخدم متغير السرعة لتتحرك بسرعات متناقصة.'],
 ['triangle-spiral','ثلاث مثلثات حلزونية',363,'على قماش الفن ارسم حلزونًا مثلثيًا من ثلاث دورات باستخدام التكرار ومتغير. اجعل كل ضلع أطول من سابقه.'],
 ['difference-parity','زوجية فرق عددين',363,'اضبط متغيرين عدديين في أول لبنتين. احسب الفرق بينهما واختبر زوجيته، ثم اطبع «العدد فردي» أو «العدد زوجي». يغيّر التصحيح قيمتي البداية للتحقق من السلوكين.'],
 ['parameter-square-sizes','تغيير حجم المربع بمعامل',376,'على قماش الفن أنزل القلم. عرّف لبنة ترسم مربعًا بطول ضلع تستقبله في معامل. استدعِ اللبنة نفسها بثلاث قيم: 200 و300 و600 مم.'],
 ['nine-squares','سلسلة تسعة مربعات',389,'عرّف لبنة للرسم واستدعها لرسم تسعة مربعات على قطر شبكة الخريطة. طول الضلع ٢٠٠ مم.'],
 ['four-squares','مربعات بمعامل',389,'أضف معامل طول الضلع إلى تعريف لبنتك واستخدمه لرسم أربعة مربعات متتابعة على قطر شبكة الخريطة بطول ٤٠٠ مم للضلع.'],
 ['accelerate','التسارع على أربع مراحل',318,'قد الروبوت أربع مرات لمسافة ٤٠٠ مم، بسرعات ٢٥ ثم ٥٠ ثم ٧٥ ثم ١٠٠ بالمئة.'],
 ['reverse','حركة الروبوت على الشبكة',318,'اضبط سرعة القيادة على ٢٠٪، وتقدّم خمسة مربعات. اضبط سرعة الانعطاف على ٥٠٪، وانعطف يسارًا ٩٠ درجة ثم ارجع خمسة مربعات. طول المربع ٢٠٠ مم.'],
 ['pen-gap','خطان يفصل بينهما فراغ',328,'على قماش الفن ارسم من المركز خطًا أسود حتى Y=150. ارفع القلم واترك فراغًا حتى Y=250 كما في اللبنات أو 255 كما في نص النشاط. أكمل بالأخضر حتى Y=400.'],
 ['two-color-square','مربع بالأسود والأحمر',328,'ارسم على قماش الفن مربعًا طول ضلعه ٤٠٠ مم. ابدأ من المركز، تقدم ثم انعطف يمينًا. اجعل أول ضلعين بالأسود والضلعين التاليين بالأحمر.'],
 ['triangle-messages','رسم مثلث وعرض رسالتيه',330,'اطبع «بداية المقطع البرمجي»، ثم ارسم مثلثًا على شبكة الخريطة وأغلقه عند نقطة البداية. اطبع «تم إكمال المثلث» بعد اكتمال الرسم.'],
 ['two-rings','رسم دائرتين',329,'على قماش الفن كرر الحركة ٣٦ مرة لكل دائرة، مع انعطاف يمين ١٠ درجات. طول الخطوة الحمراء ٥٠ مم والخضراء ٦٠ مم. ارفع القلم وانتقل ٥٧ مم إلى اليسار بين الدائرتين.'],
 ['circles','دوائر بأحجام مختلفة',331,'ارسم الدائرتين الحمراء والخضراء كما في الدرس، وأضف دائرة أصغر من الحمراء ودائرة أكبر من الخضراء. استخدم التكرار لضبط الحركة والانعطاف.'],
 ['square-diagonal','مشروع المربع والقطر',343,'ارسم على قماش الفن مربعًا طول ضلعه ٤٠٠ مم بأربعة ألوان. اطبع رسالة في كل دورة. اخفض سرعة القيادة والانعطاف ثم اقسم الشكل بقطر يصل زاويتين متقابلتين مستخدمًا مستشعر الموضع. اطبع رسالة النهاية.'],
 ['octagon','مثمن بلونين',331,'اختر قماش الفن وانتقل إلى (٠، ٣٠٠). ارسم ثمانية أضلاع متساوية، نصف كل ضلع بالأحمر والنصف الآخر بالأزرق.'],
 ['center','الوصول إلى منتصف الساحة',342,'ابدأ من (−٩٠٠، −٩٠٠) على شبكة الخريطة واستخدم مستشعر الموضع وزاوية الروبوت للوصول إلى (٠، ٠).'],
 ['gyro-square','المربع بإعادة ضبط زاوية المواجهة',340,'اختر شبكة الخريطة واضبط سرعتي القيادة والانعطاف على ٣٠٪. كرر أربع مرات: عندما تكون قراءة المواجهة صفرًا تقدم ٤٠٠ مم وانعطف يمينًا ٩٠ درجة ثم أعد ضبط قراءة المواجهة إلى صفر. انتظر ثانية بين الدورات وراقب دوران الروبوت.'],
 ['rectangle','رسم مستطيل على قماش الفن',342,'اختر قماش الفن وأنزل القلم وارسم مستطيلاً. تأكد من أن كل ضلعين متقابلين متساويان.']
].map(([id,title,page,instructions])=>({id,title,page,instructions}));
export const commands={
 untilUnder:['قد حتى ترصد العين السفلية القرص'],magnetOn:['التقط القرص بالمغناطيس'],magnetOff:['حرّر القرص'],
 seekBlue:['قد حتى ترى العين السفلية اللون الأزرق'],approachColor:['قد حتى ترى العين الأمامية لونًا'],ifEye:['إذا رأت العين الأمامية اللون','green'],
 untilDisk:['قد حتى ترصد العين الأمامية القرص الأخضر'],wait:['انتظر (ثوانٍ)',2],
 driveContact:['قد حتى الاصطدام أو علامة خضراء'],ifBumper:['إذا ضُغط مستشعر الاصطدام الأمامي'],ifGreen:['إذا رأت العين السفلية اللون الأخضر'],stop:['توقف عن التشغيل'],
 comment:['تعليق',''],distance:['اقرأ المسافة الأمامية بالمليمتر في متغير'],distanceInches:['اقرأ المسافة الأمامية بالبوصة في متغير'],ifNear:['إذا كانت المسافة الأمامية أقل من (مم)',200],ifFront:['إذا رأت العين الأمامية الحائط'],printBit:['اطبع قيمة العين السفلية'],
 set:['اضبط المتغير إلى',0],change:['غيّر المتغير بمقدار',1],ifOdd:['إذا كان العدد فرديًا',1],ifEven:['إذا كان العدد زوجيًا',2],printValue:['اطبع القيمة',0],
 define:['تعريف لبنتي'],finish:['نهاية التعريف'],call:['استدعِ لبنتي',0],
 speed:['اضبط سرعة القيادة ٪',50],turnSpeed:['اضبط سرعة الانعطاف ٪',50],
 drive:['قد للأمام (مم)',200],back:['قد للخلف (مم)',200],left:['انعطف يسارًا (درجة)',90],right:['انعطف يمينًا (درجة)',90],
 untilX:['قد حتى يصل موضع X إلى (مم)',0],untilY:['قد حتى يصل موضع Y إلى (مم)',0],heading:['استدر إلى الاتجاه المطلق',0],resetHeading:['اضبط قراءة زاوية المواجهة إلى (درجة)',0],resetRotation:['اضبط قراءة دوران القيادة إلى (درجة)',0],penWidth:['عرض خط القلم','medium'],penDown:['أنزل القلم'],penUp:['ارفع القلم'],color:['لون القلم','#d02a3b'],
 otherwise:['وإلا'],ifX:['إذا كان موضع X يساوي (مم)',0],ifY:['إذا كان موضع Y يساوي (مم)',0],ifAngle:['إذا كانت زاوية المواجهة تساوي (درجة)',0],endif:['نهاية الشرط'],
 print:['اطبع في وحدة العرض',''],ifCompare:['إذا تحقق الشرط','x < 30'],whileCompare:['كرر ما دام الشرط','positionY < 1000'],untilCompare:['كرر حتى يتحقق الشرط','Counter = 4'],repeat:['كرر',4],end:['نهاية التكرار']
};
export const initial=()=>({field:'grid',name:'مشروع جديد',blocks:[]});
export function execute(s){
 const start=['art','bench'].includes(s?.field)?0:-900;
 const dynamic=s?.field==='dynamic'?mazeLayout(s.mazeSeed):null;
 const rangeAt=(x,y,angle)=>dynamic?Math.min(4000,rayDistance(dynamic,x,y,angle)):distance(s.field,x,y,angle);
 let [x,y]=dynamic?dynamicStart:s?.field==='tower'?[0,-450]:s?.field==='maze'?mazeStart:s?.field==='lineE'?[700,-900]:s?.field==='encoded'?[-700,-900]:['transport','disk'].includes(s?.field)?[0,-800]:[start,start];let bumper=false;let angle=0,speed=50,turnSpeed=50,pen=false,width='medium',color='#262626',pc=0,steps=0,error='';
 let diskX=0,diskY=200,carrying=false;
 const freight=redDisks.map(pos=>[...pos]);let held=-1;
 let headingOffset=0,rotationOffset=0;
 const headingReading=()=>((angle+headingOffset)%360+360)%360;
 const variables=new Map(),definitions=new Map(),calls=[];let definition=null;
 const changes=[],readings=[],trace=[],loops=[],messages=[],ends=new Map(),alternatives=new Map(),open=[],blocks=s?.blocks;
 if(!Array.isArray(blocks)||blocks.length>160)return {error:'برنامج غير صالح',trace:[],messages:[]};
 for(const [i,b] of blocks.entries()){
  if(!b||!Object.hasOwn(commands,b.op)){error='لبنة غير معروفة';break}
  if(b.op==='define'){
   if(definition||open.length||!validName(b.name)||definitions.has(b.name)||(b.param&&!validName(b.param))){error='تحقق من اسم وتعريف لبنتي';break;}
   definition={start:i,param:b.param};definitions.set(b.name,definition);
  }
  if(b.op==='finish'){
   if(!definition||open.length){error='نهاية تعريف غير مطابقة';break;}
   definition.end=i;definition=null;
  }
  if(['repeat','whileCompare','untilCompare','ifCompare','ifX','ifY','ifAngle','ifOdd','ifEven','ifNear','ifFront','ifBumper','ifGreen','ifEye'].includes(b.op))open.push(i);
  if(b.op==='otherwise'){
   const begin=open.at(-1);
   if(!blocks[begin]?.op.startsWith('if')||alternatives.has(begin)){error='ضع وإلا مرة واحدة داخل شرط';break;}
   alternatives.set(begin,i);
  }
  if(b.op==='end'||b.op==='endif'){const begin=open.pop();if(begin===undefined||(['repeat','whileCompare','untilCompare'].includes(blocks[begin].op))!==(b.op==='end')){error='تحقق من إغلاق لبنات الشرط والتكرار';break}ends.set(begin,alternatives.get(begin)??i);if(alternatives.has(begin))ends.set(alternatives.get(begin),i)}
 }
 if(definition)error='أكمل تعريف لبنتي';
 if(open.length)error='أكمل حلقة التكرار';
 while(!error&&pc<blocks.length){
  if(++steps>3000){error='تجاوز البرنامج حد خطوات التشغيل';break}
  const {op,value,name}=blocks[pc++];let v=0;
  if(typeof commands[op][1]==='number'){
   try{v=numberValue(value,k=>calls.at(-1)?.param===k?calls.at(-1).arg:variables.get(k));}catch(err){error=err.message;break;}
  }
  if(op==='otherwise'){pc=ends.get(pc-1)+1;continue;}
  if(op==='define'){pc=definitions.get(name).end+1;continue;}
  if(op==='call'){
   const def=definitions.get(name);
   if(!def||calls.length>=16){error='تحقق من اسم اللبنة وعمق الاستدعاء';break;}
   calls.push({back:pc,name,param:def.param,arg:v});pc=def.start+1;continue;
  }
  if(op==='finish'){pc=calls.pop().back;continue;}
  if(op==='set'||op==='change'){
   if(!validName(name)||(op==='change'&&!variables.has(name))){error='أنشئ المتغير أولًا باسم صالح';break;}
   variables.set(name,op==='set'?v:variables.get(name)+v);
  }
  if(op==='set'||op==='change')changes.push({frame:trace.length,name,value:variables.get(name)});
  if(['distance','distanceInches','ifNear','ifFront'].includes(op)){
   const mm=rangeAt(x,y,angle);readings.push({op,x,y,angle,mm});
   if(op==='distance'||op==='distanceInches'){if(!validName(name)){error='أدخل اسم متغير المسافة';break;}variables.set(name,op==='distance'?Math.round(mm):Number((mm/25.4).toFixed(2)));changes.push({frame:trace.length,name,value:variables.get(name)});}
   else if(!(mm<(op==='ifFront'?250:v)))pc=ends.get(pc-1)+1;
  }
  if(op==='ifEye'){
   const color=s.field==='tower'?towerEye(x,y,angle):s.field==='colors'?frontDisk(x,y,angle)?.color:null;
   const hit=Boolean(color&&color===value);
   readings.push({op,color,hit,step:trace.length});
   if(!hit)pc=ends.get(pc-1)+1;
  }
  if(op==='stop')break;
  if(op==='ifBumper'||op==='ifGreen'){
   const hit=op==='ifBumper'?bumper:s.field==='maze'&&marker(x,y)>0;
   readings.push({op,x,y,hit});if(!hit)pc=ends.get(pc-1)+1;
  }
  if(op==='printBit'){
   const bit=s.field==='encoded'?floorBit(x,y):null;readings.push({op,x,y,bit});if(bit!==null)messages.push(bit);
  }
  if(op==='printValue')messages.push(String(v));
  if(op==='ifOdd'||op==='ifEven'){if(!Number.isInteger(v)||Math.abs(v%2)!==(op==='ifOdd'?1:0))pc=ends.get(pc-1)+1;}
  if(typeof commands[op][1]==='number'&&(!Number.isFinite(v)||Math.abs(v)>10000)){error='تحقق من قيمة اللبنة';break}
  if(op==='speed'||op==='turnSpeed'){if(v<=0||v>100){error='السرعة بين ١ و١٠٠';break}if(op==='speed')speed=v;else turnSpeed=v;}
  if(op==='penDown'||op==='penUp')pen=op==='penDown';
  if(op==='penWidth'){if(!['extraThin','thin','medium','wide','extraWide'].includes(value)){error='اختر عرضًا صالحًا للقلم';break;}width=value;}
  if(op==='color'&&/^#[a-f0-9]{6}$/i.test(value))color=value;
  if(op==='resetHeading')headingOffset=v-angle;
  if(op==='resetRotation')rotationOffset=v-angle;
  if(['ifX','ifY','ifAngle'].includes(op)){
   const observed=op==='ifX'?x:op==='ifY'?y:headingReading();
   if(op==='ifAngle')readings.push({op,observed,hit:close(observed,v),step:trace.length});
   if(!close(observed,v))pc=ends.get(pc-1)+1;
  }
  if(op==='print'){const message=String(value).slice(0,120);messages.push(message);readings.push({op,message,step:trace.length});}
  if(['ifCompare','whileCompare','untilCompare'].includes(op)){
   try{
    const sensor=s.field==='bench'?benchReadings(x,y,angle):s.field==='lineE'?{downBlue:Number(laneBlue(x,y)>=0),wallNear:Number(rangeAt(x,y,angle)<150)}:{};
    const read=key=>Object.hasOwn(sensor,key)?sensor[key]:key==='positionX'?x:key==='positionY'?y:calls.at(-1)?.param===key?calls.at(-1).arg:variables.get(key);
    const hit=conditionValue(value,read);
    if(s.field==='lineE'||op==='whileCompare'||s.field==='bench'&&op==='untilCompare')readings.push({op,x,y,hit,expression:value});
    if(op==='ifCompare'){if(!hit)pc=ends.get(pc-1)+1;}
    else if(op==='whileCompare'?hit:!hit)loops.push({condition:pc-1});
    else pc=ends.get(pc-1)+1;
   }catch(e){error=e.message;break;}
  }
  if(op==='repeat'){if(!Number.isInteger(v)||v<0||v>100){error='عدد التكرارات بين ٠ و١٠٠';break}if(v===0)pc=ends.get(pc-1)+1;else loops.push({pc,n:v});}
  if(op==='end'){const loop=loops.at(-1);if(loop.condition!==undefined){pc=loop.condition;loops.pop();}else if(--loop.n)pc=loop.pc;else loops.pop()}
  if(op==='resetHeading'||op==='resetRotation')trace.push({op,v,from:[x,y],to:[x,y],angle,heading:headingReading(),rotation:angle+rotationOffset,speed,turnSpeed,ink:null});
  if(op==='wait'){if(v<0||v>10){error='مدة الانتظار من صفر إلى عشر ثوانٍ';break;}trace.push({op,v,from:[x,y],to:[x,y],angle,heading:headingReading(),rotation:angle+rotationOffset,speed,turnSpeed,ink:null});}
  if(s.field==='transport'&&(op==='magnetOn'||op==='magnetOff')){
   if(op==='magnetOn'){
    const index=freight.findIndex(([dx,dy])=>Math.hypot(x-dx,y-dy)<=35);
    if(index<0||held>=0){error='تحقق من موضع القرص والمغناطيس';break;}
    held=index;
   }else{
    if(held<0){error='المغناطيس فارغ';break;}
    freight[held]=[x,y];held=-1;
   }
   trace.push({op,from:[x,y],to:[x,y],angle,speed,turnSpeed,freight:structuredClone(freight),held});continue;
  }
  if(op==='magnetOn'||op==='magnetOff'){
   if(s.field!=='disk'){error='اختر ساحة القرص';break;}
   if(op==='magnetOn'&&Math.hypot(x-diskX,y-diskY)>35){error='القرص خارج مدى المغناطيس';break;}
   if(op==='magnetOff'&&!carrying){error='المغناطيس لا يحمل قرصًا';break;}
   carrying=op==='magnetOn';diskX=x;diskY=y;
   readings.push({op,x,y});trace.push({op,from:[x,y],to:[x,y],angle,speed,turnSpeed,disk:[diskX,diskY]});
  }
  if(['seekBlue','approachColor','untilUnder','untilDisk','driveContact','drive','back','left','right','heading','untilX','untilY'].includes(op)){
   const from=[x,y],a=angle*Math.PI/180;
   bumper=false;
   if(op==='approachColor'||op==='seekBlue'){
    if(s.field!=='colors'){error='اختر مسار الألوان';break;}
    const limit=distance(s.field,x,y,angle);
    const detect=()=>op==='approachColor'?frontDisk(x,y,angle):routeDisks.find(d=>d.color==='blue'&&Math.hypot(x-d.x,y-d.y)<=35);
    while(!detect()&&v<limit){
     v=Math.min(limit,v+5);x=from[0]+v*Math.sin(a);y=from[1]+v*Math.cos(a);
    }
    const disk=detect();
    if(!disk){error='لا يوجد قرص أمام الروبوت في هذا الاتجاه';break;}
    readings.push({op,color:disk.color,step:trace.length});
   }else if(op==='untilUnder'){
    if(s.field==='transport'){
     if(held>=0){error='حرّر القرص المحمول أولًا';break;}
     const candidates=freight.map(([dx,dy])=>({along:(dx-x)*Math.sin(a)+(dy-y)*Math.cos(a),side:(dx-x)*Math.cos(a)-(dy-y)*Math.sin(a)})).filter(d=>d.along>=-0.01&&Math.abs(d.side)<=35).sort((a,b)=>a.along-b.along);
     if(!candidates.length){error='لا يوجد قرص في مسار العين السفلية';break;}
     v=Math.max(0,candidates[0].along);x+=v*Math.sin(a);y+=v*Math.cos(a);readings.push({op,x,y,color:'red'});
    }else{
    if(s.field!=='disk'||carrying){error='يلزم قرص حر في الساحة';break;}
    const dx=diskX-x,dy=diskY-y,along=dx*Math.sin(a)+dy*Math.cos(a),across=dx*Math.cos(a)-dy*Math.sin(a);
    if(along<0||Math.abs(across)>35){error='القرص خارج مسار العين السفلية';break;}
    v=along;x+=v*Math.sin(a);y+=v*Math.cos(a);readings.push({op,x,y});
    }
   }else if(op==='untilDisk'){
    if(s.field!=='disk'){error='اختر ملعب متاهة القرص';break;}
    const limit=Math.max(0,distance(s.field,x,y,angle)-85);
    let travel=0,detected=false;
    do{
     const dx=diskX-x,dy=diskY-y,forward=dx*Math.sin(a)+dy*Math.cos(a),side=dx*Math.cos(a)-dy*Math.sin(a);
     if(forward>=0&&forward<=180&&Math.abs(side)<=65){detected=true;break;}
     if(travel>=limit)break;
     const step=Math.min(5,limit-travel);travel+=step;x+=step*Math.sin(a);y+=step*Math.cos(a);
    }while(true);
    if(!detected){error='لم ترصد العين القرص في مسار الحركة';break;}
    v=travel;readings.push({op,x,y,color:'green'});
   }else if(op==='driveContact'){
    const available=Math.max(0,rangeAt(x,y,angle)-85);
    let travel=0;
    while(travel<available){travel=Math.min(available,travel+5);x=from[0]+Math.sin(a)*travel;y=from[1]+Math.cos(a)*travel;if(s.field==='maze'&&marker(x,y))break;}
    bumper=Math.abs(travel-available)<.001;v=travel;
   }else if(op==='drive'||op==='back'){const d=op==='drive'?v:-v;x+=Math.sin(a)*d;y+=Math.cos(a)*d}
   else if(op==='untilX'||op==='untilY'){
    const axis=op==='untilX'?x:y,direction=op==='untilX'?Math.sin(a):Math.cos(a);
    if(!close(axis,v)){
     const distance=(v-axis)/direction;
     if(Math.abs(direction)<1e-8||distance<0){error='لن يصل الروبوت إلى الإحداثي المطلوب في هذا الاتجاه';break}
     x+=Math.sin(a)*distance;y+=Math.cos(a)*distance;
    }
   }
   else angle=op==='heading'?v:angle+(op==='right'?v:-v);
   if(Math.max(Math.abs(x),Math.abs(y))>1000.01){error='وصل الروبوت إلى حدود الساحة';break}
   if(s.field==='maze'&&['drive','back','untilX','untilY'].includes(op)&&crossesWall(from,[x,y])){[x,y]=from;error='يصطدم المسار بجدار المتاهة';break;}
   const travel=Math.hypot(x-from[0],y-from[1]);
   if(dynamic&&travel>0&&(rangeAt(...from,Math.atan2(x-from[0],y-from[1])*180/Math.PI)<=travel||Math.max(Math.abs(x),Math.abs(y))>500)){error='توقف عند المخرج وتجنب عبور الجدران';break;}
   if(['tower','transport'].includes(s.field)&&travel>0&&distance(s.field,...from,Math.atan2(x-from[0],y-from[1])*180/Math.PI)<=travel){error='لامس الروبوت جدار القلعة';break;}
   if(held>=0)freight[held]=[x,y];
   if(carrying){diskX=x;diskY=y;}
   trace.push({op,v,from,to:[x,y],...(calls.length?{block:calls.at(-1).name,argument:calls.at(-1).arg}:{}),...(s.field==='transport'?{freight:structuredClone(freight),held}:{}),...(s.field==='disk'?{disk:[diskX,diskY]}:{}),angle,heading:headingReading(),rotation:angle+rotationOffset,speed,turnSpeed,width,ink:pen?color:null});
  }
 }
 return {trace,messages,readings,changes,error,x,y,angle,variables:Object.fromEntries(variables)};
}
const close=(a,b)=>Math.abs(a-b)<.01;
export function grade(s,task){
 if(taskId(task)==='sensor-program-review')return result(sensorChecks(s?.sensorAnswers));
 if(taskId(task)==='grouped-sensors'){
  const names=['a','b','c'],blocks=s?.blocks||[];
  const inputs=names.map(name=>blocks.findIndex(b=>b.op==='set'&&b.name===name));
  if(inputs.includes(-1)||!blocks.some(b=>b.op==='ifCompare'))return result([[false,'تهيئة القراءات الثلاث واستخدام شرط']]);
  const cases=[];
  for(const a of [0,1])for(const b of [0,1])for(const c of [0,1]){
   const values=[a,b,c];
   const run=execute({...s,blocks:blocks.map((block,i)=>inputs.includes(i)?{...block,value:values[inputs.indexOf(i)]}:block)});
   cases.push({expected:Boolean((a||b)&&!c),printed:run.messages.includes('تحرك'),error:run.error});
  }
  return result([true,false].map(expected=>[cases.filter(row=>row.expected===expected).every(row=>!row.error&&row.printed===expected),expected?'إصدار الأمر عند تحقق الشرط':'حجب الأمر في باقي الحالات']));
 }
 if(taskId(task)==='dynamic-maze-exit'){
  if(s?.field!=='dynamic')return result([[false,'اختيار المتاهة المتغيرة']]);
  return result([0,5,11,19].map((mazeSeed,i)=>{
   const run=execute({...s,mazeSeed}),last=run.readings?.filter(r=>r.mm!==undefined).at(-1);
   const traveled=run.trace.some(m=>m.op==='drive'&&m.v>0);
   const finish=rayDistance(mazeLayout(mazeSeed),run.x,run.y,run.angle)>3000;
   return [!run.error&&traveled&&finish&&last?.mm>3000,'الوصول إلى المخرج في المتاهة '+(i+1)];
  }));
 }
 if(['route-rules','route-counter'].includes(taskId(task)))return routeScore(s?.routeRules,taskId(task));
 const id=taskId(task),{trace,messages,readings,error,changes,variables,x,y}=execute(s);
 if(error)return {score:0,feedback:error};
 const moves=trace.filter(v=>['drive','back','untilX','untilY'].includes(v.op)),turns=trace.filter(v=>v.op==='left'||v.op==='right');
 if(id==='review-step-run'){
  const expected=[['drive',200],['right',90],['drive',100]];
  const matches=(items,i)=>items?.[i]?.[0]===expected[i][0]&&items[i][1]===expected[i][1];
  const actions=trace.map(m=>[m.op,m.v]);
  return result(expected.map((_,i)=>[s.field==='grid'&&actions.length===3&&expected.slice(0,i+1).every((_,j)=>matches(actions,j)&&matches(s.steppedActions,j)),'تنفيذ الحركة '+(i+1)+' على حدة']));
 }
 if(id==='compare-camera-readings'){
  const reached=s.field==='art'&&moves.length>0&&close(x,0)&&close(y,200);
  return result([[reached,'الوصول إلى (0، 200) من مركز القماش'],...['top','first'].map(mode=>{
   const reading=s.cameraReadings?.[mode];
   return [reached&&reading?.field==='art'&&close(reading.x,x)&&close(reading.y,y),mode==='top'?'قراءة الكاميرا العلوية':'قراءة كاميرا الشخص الأول'];
  })]);
 }
 if(id==='pen-speed-coordinates'){
  const path=s.field==='art'&&trace.filter(step=>['drive','back','left','right'].includes(step.op)).map(step=>step.op).join(',')==='drive,right,drive'&&close(moves[0].v,200)&&close(turns[0].v,90)&&close(moves[1].v,100);
  return result([[path&&close(x,100)&&close(y,200),'المسار المطلوب وإحداثيات نهايته'],[path&&moves.every(m=>m.ink),'رسم جزأي المسار بالقلم'],[path&&moves.every(m=>m.speed===60)&&turns[0].turnSpeed===30,'سرعتا القيادة والانعطاف']]);
 }
 if(id==='review-three-steps'){
  const counter=changes.filter(c=>c.name==='Counter');
  const sequence=trace.map(r=>r.op).join(',')==='drive,wait,drive,wait,drive,wait';
  return result([[counter.map(c=>c.value).join(',')==='0,1,2,3'&&s.blocks.some(b=>b.op==='untilCompare'&&/Counter/.test(b.value)),'تكرار يتحكم فيه العداد'],[moves.length===3&&moves.every(m=>m.op==='drive'&&close(m.v,200)),'ثلاث حركات أمامية بطول 200 مم'],[sequence&&trace.filter(r=>r.op==='wait').every(r=>r.v===1),'انتظار ثانية بعد كل حركة']]);
 }
 if(id==='review-triangle-call'){
  const sides=moves.length===3&&moves.every(m=>m.op==='drive'&&close(m.v,400)&&m.block==='triangle');
  const angles=turns.length===3&&turns.every(t=>t.op==='right'&&close(t.v,120));
  return result([[s.blocks.some(b=>b.op==='define'&&b.name==='triangle')&&s.blocks.filter(b=>b.op==='call'&&b.name==='triangle').length===1,'تعريف المثلث واستدعاؤه'],[sides,'ثلاثة أضلاع من اللبنة'],[sides&&angles&&moves[0].from.every((n,i)=>close(n,moves[2].to[i])),'مثلث مغلق بانعطافات 120 درجة']]);
 }
 if(id==='alternating-counter-square'){
  const art=s.field==='art',counter=changes.filter(c=>c.name==='Counter');
  const square=art&&moves.length===4&&moves.every(m=>m.op==='drive'&&close(m.v,500))&&turns.length===4&&turns.every(t=>t.op==='right'&&close(t.v,90))&&close(x,0)&&close(y,0);
  const colors=square&&moves.every((m,i)=>i%2?/^#[a-f0-9]{6}$/i.test(m.ink||'')&&parseInt(m.ink.slice(1,3),16)>2*Math.max(parseInt(m.ink.slice(3,5),16),parseInt(m.ink.slice(5),16)):['#262626','#000000'].includes(m.ink));
  return result([[square,'أربعة أضلاع طول كل منها 500 مم'],[colors,'تناوب الأسود والأحمر'],[art&&counter.map(c=>c.value).join(',')==='0,1,2,3,4'&&s.blocks.some(b=>b.op==='untilCompare'&&/Counter/.test(b.value)),'عداد يتحكم في التكرار'],[colors&&s.blocks.some(b=>['ifOdd','ifEven','ifCompare'].includes(b.op)&&/Counter/.test(b.value)),'اختيار اللون بحسب العداد']]);
 }
 if(id==='blue-line-counter'){
  const lane=s.field==='lineE',samples=changes.filter(c=>c.name==='blue_lines_counter');
  const crossings=samples.slice(1).map(c=>{const pos=trace[c.frame-1]?.to;return pos?laneBlue(...pos):-1;});
  const sensed=lane&&readings.some(r=>r.hit&&/downBlue/.test(r.expression||''));
  return result([[sensed,'استخدام العين السفلية لرصد الأزرق'],[sensed&&crossings.join(',')==='1,3'&&samples.map(c=>c.value).join(',')==='0,1,2'&&variables.blue_lines_counter===2,'عد كل خط مرة واحدة'],[lane&&close(x,700)&&y>850&&y<1000&&readings.some(r=>r.hit&&/wallNear/.test(r.expression||'')),'التوقف قبل الجدار'],[lane&&new Set(s.blocks.filter(b=>b.op==='comment'&&b.value?.trim().length>=5).map(b=>b.value.trim())).size>=2,'تعليقان عن المستشعرين يراجعهما المعلم']]);
 }
 if(id==='tower-eye-patrol'){
  const matches=(color,actions)=>{
   const samples=readings.filter(r=>r.op==='ifEye'&&r.hit&&r.color===color);
   return samples.length>0&&samples.every(r=>actions.every(([op,v],i)=>trace[r.step+i]?.op===op&&close(trace[r.step+i].v,v)));
  };
  return result([[s.field==='tower'&&matches('castle',[['right',90]]),'الانعطاف عند رصد القلعة'],
   [matches('red',[['back',260],['right',90]]),'التراجع والانعطاف عند الحافة'],
   [readings.filter(r=>r.hit&&r.color==='red').length>=2&&s.blocks.some(b=>['repeat','whileCompare','untilCompare'].includes(b.op)),'تكرار الدورية حتى مواجهة الحافة مجددًا']]);
 }
 if(id==='bench-and'||id==='bench-or'){
  const both=id==='bench-and',target=markers[both?0:1],samples=readings.filter(s=>s.op==='untilCompare'),expression=samples[0]?.expression;
  let valid=false;
  try{valid=[0,1].every(eyeNear=>[0,1].every(rangeHit=>conditionValue(expression,k=>({eyeNear,rangeHit})[k])===Boolean(both?eyeNear&&rangeHit:eyeNear||rangeHit)));}catch{}
  const last=moves.at(-1);
  return result([[s.field==='bench'&&valid,'اختبار تركيبة قراءتي المستشعر'],[valid&&turns.length===1&&turns[0].op==='right'&&turns[0].v===90&&samples.at(-1)?.hit,'الانعطاف عند تحقق الشرط'],[valid&&last&&close(last.to[0],target.x)&&close(last.to[1],target.y),'الوصول إلى الهدف '+target.key]]);
 }
 if(id==='position-bounds'){
  const samples=readings.filter(r=>r.op==='whileCompare'),expression=samples[0]?.expression;
  const covers=(x,y)=>conditionValue(expression,key=>key==='positionX'?x:key==='positionY'?y:undefined);
  let valid=false;
  try{valid=[-1001,-1000,-999,0,999,1000,1001].every(x=>[-1001,-1000,-999,0,999,1000,1001].every(y=>covers(x,y)===(Math.abs(x)<1000&&Math.abs(y)<1000)));}catch{}
  const finish=samples.at(-1);
  return result([[valid,'شرط مركب للحدود الأربعة'],[s.field==='art'&&moves.length===10&&moves.every(m=>m.op==='drive'&&m.v===100),'عشر خطوات من مركز الساحة'],[valid&&samples.length===11&&finish?.hit===false&&Math.max(Math.abs(finish.x),Math.abs(finish.y))===1000,'إعادة قراءة الموضع والتوقف على الحد']]);
 }
 if(id==='distance-monitor'){
  const [mm,inch,again]=readings.filter(r=>r.op==='distance'||r.op==='distanceInches');
  const pair=mm?.op==='distance'&&inch?.op==='distanceInches'&&close(mm.x,inch.x)&&close(mm.y,inch.y)&&close(mm.angle,inch.angle);
  return result([[s.field==='grid'&&pair,'قياس الموضع نفسه بالوحدتين'],[pair&&messages[0]===String(Math.round(mm.mm))&&messages[1]===String(Number((inch.mm/25.4).toFixed(2))),'طباعة القيم المقيسة'],[again?.op==='distance'&&pair&&close(mm.mm-again.mm,200)&&messages[2]===String(Math.round(again.mm)),'قياس المسافة بعد التقدم']]);
 }
 if(['castle-stop-200','castle-brake-seven'].includes(id)){
  const last=moves.at(-1),samples=readings.filter(r=>r.op==='distance');
  const distances=moves.map(m=>distance('tower',...m.from,m.angle));
  const finish=last&&distance('tower',...last.to,last.angle);
  const approach=s.field==='tower'&&last&&last.to[1]<0&&last.angle%360===0&&Math.abs(last.to[0])<=120&&close(finish,200);
  const speeds=id==='castle-stop-200'?moves.every(m=>m.speed===100):moves.every((m,i)=>close(m.speed,Math.min(100,distances[i]/7)));
  return result([[s.field==='tower'&&new Set(samples.map(r=>r.mm)).size>=2,'تحديث قراءات المسافة'],[approach,'التوقف على بعد 200 مم من القلعة'],[moves.length>=2&&speeds,'ضبط السرعة في خطوات الاقتراب']]);
 }
 if(id==='castle-stop'||id==='castle-brake'){
  const last=moves.at(-1),samples=readings.filter(r=>r.op==='distance');
  const finish=last&&distance('tower',...last.to,last.angle);
  const approach=s.field==='tower'&&last&&Math.abs(last.to[0])<=120&&last.to[1]<0&&last.angle%360===0&&finish>0&&finish<=50;
  const checks=[[s.field==='tower'&&samples.length>=2&&new Set(samples.map(r=>r.mm)).size>=2,'تحديث قراءة المسافة أثناء الحركة'],[approach,'التوقف قبل القلعة ضمن 50 مم']];
  if(id==='castle-brake')checks.push([moves.length>=2&&new Set(moves.map(m=>m.speed)).size>=2&&moves.every(m=>close(m.speed,distance('tower',...m.from,m.angle)/6)),'تغيير السرعة بالتناسب مع المسافة']);
  return result(checks);
 }
 if(id==='red-delivery'){
  const end=trace.at(-1);
  return result([[s.field==='transport'&&readings.filter(r=>r.color==='red'&&!inDepot(r.x,r.y)).length>=2,'اكتشاف القرصين داخل الجدران'],[end?.held===-1&&end.freight?.every(([x,y])=>inDepot(x,y)),'إيداع القرصين بالمربع الأحمر'],[moves.some(m=>m.op==='untilX'||m.op==='untilY'),'الاستعانة بمستشعر الموقع']]);
 }
 if(id==='down-blue')return result([[s.field==='colors'&&readings.some(r=>r.op==='approachColor'&&r.color==='green'),'اكتشاف الأخضر أمام الروبوت'],[trace.at(-1)?.op==='seekBlue'&&readings.at(-1)?.color==='blue','التوقف فوق الأزرق بالعين السفلية']]);
 if(id==='eye-route'||id==='eye-functions'){
  const checks=['green','blue','red'].map((color,i)=>{
   const seen=readings.find(r=>r.op==='approachColor'&&r.color===color);
   const next=seen&&trace[seen.step+1];
   const tested=seen&&readings.some(r=>r.op==='ifEye'&&r.hit&&r.color===color&&r.step===seen.step+1);
   return [seen&&(i===2?!next:tested&&next?.op===(i===0?'right':'left')&&next.v===90),['انعطاف يميني أمام الأخضر','انعطاف يساري أمام الأزرق','التوقف عند الأحمر'][i]];
  });
  if(id==='eye-functions'){
   const names=['green','blue'].map(color=>s.blocks.find((b,i)=>b.op==='call'&&s.blocks[i-1]?.op==='ifEye'&&s.blocks[i-1].value===color)?.name);
   checks.push([names.every(Boolean)&&names[0]!==names[1],'استدعاء لبنة مستقلة لكل لون']);
  }
  return result(checks);
 }
 if(id==='disk-pickup'){
  const at=trace.findIndex(m=>m.op==='untilUnder'),on=trace.findIndex(m=>m.op==='magnetOn'),off=trace.findIndex(m=>m.op==='magnetOff');
  return result([[s.field==='disk'&&at>=0,'اكتشاف القرص بالعين السفلية'],[at>=0&&on>at,'التقاط القرص بعد اكتشافه'],[on>=0&&off>on&&Math.hypot(trace[off].to[0],trace[off].to[1]+800)<=80,'تحرير القرص عند نقطة الانطلاق']]);
 }
 if(id==='distance-stop'){
  const samples=readings.filter(r=>r.op==='distance'),last=samples.at(-1);
  return result([[s.field==='grid'&&s.blocks.some(b=>b.op==='untilCompare')&&samples.length>2,'تكرار قراءة المستشعر'],[moves.length>0&&moves.every(m=>m.op==='drive'&&m.v===20)&&last?.mm>0&&last.mm<100&&close(last.y,moves.at(-1).to[1]),'التوقف قبل الحائط'],[last&&messages.at(-1)===String(Math.round(last.mm)),'طباعة القياس الأخير']]);
 }
 if(id==='annotated-drive'){
  const explained=s.blocks.some((b,i)=>b.op==='comment'&&/(200|٢٠٠)/.test(b.value)&&/تقدم|تقدّم|أمام|للأمام|يتحرك/.test(b.value)&&s.blocks[i+1]?.op==='drive');
  return result([[explained,'تعليق يشرح أمر القيادة قبله'],[s.field==='grid'&&moves.length===1&&moves[0].op==='drive'&&moves[0].v===200,'التقدم 200 مم']]);
 }
 if(id==='green-disk'){
  const at=trace.findIndex(m=>m.op==='untilDisk'),remaining=trace.slice(at+1);
  return result([[s.field==='disk'&&at>=0&&readings.some(r=>r.color==='green'),'رصد القرص بالعين الأمامية'],[at>=0&&remaining[0]?.op==='wait'&&remaining[0].v===2,'الانتظار ثانيتين'],[at>=0&&remaining[1]?.op==='back'&&close(remaining[1].v,200),'الرجوع ٢٠٠ مم بعد الانتظار']]);
 }
 if(id==='bumper-two'){
  const end=trace.at(-1)?.to,turns=trace.filter(m=>m.op==='left'||m.op==='right');
  return result([[s.field==='maze'&&readings.some(r=>r.op==='ifBumper'&&r.hit),'اكتشاف اصطدام فعلي'],[turns.length>0&&turns.every(m=>m.op==='left'&&close(m.v,90)),'انعطاف يساري عند الجدار'],[end&&marker(...end)===2&&readings.some(r=>r.op==='ifGreen'&&r.hit&&marker(r.x,r.y)===2),'التوقف عند العلامة الخضراء رقم ٢']]);
 }
 if(id==='read-bits'){
  const bits=readings.filter(r=>r.op==='printBit'&&r.bit!==null);
  return result([[s.field==='encoded'&&bits.length===8&&bits.every((r,i)=>Math.abs(r.x+700)<92&&Math.abs(r.y-(-700+i*200))<72),'قراءة ثمانية مواضع مختلفة'],[s.field==='encoded'&&messages.join('')===encodedColumns[0],'الرسالة المطبوعة'],[readings.some(r=>r.op==='ifFront'&&r.mm<250),'رصد الجدار الأمامي']]);
 }
 if(id==='wall-outline'){
  const ink=moves.filter(m=>m.ink),at=(x,y)=>ink.some(m=>Math.hypot(x-m.to[0],y-m.to[1])<30);
  const scans=readings.filter(r=>Math.abs(Math.abs(r.angle%90)-45)<.01);
  return result([[s.field==='grid'&&[[-900,900],[900,900],[900,-900]].every(([x,y])=>at(x,y)),'الوصول بالقلم إلى زوايا المسار'],[ink.length>=4&&ink.every(m=>Math.min(Math.abs(Math.abs(m.from[0])-900)+Math.abs(Math.abs(m.to[0])-900),Math.abs(Math.abs(m.from[1])-900)+Math.abs(Math.abs(m.to[1])-900))<30),'الرسم بمحاذاة الحواف'],[new Set(scans.map(r=>Math.round(r.x)+','+Math.round(r.y))).size>=32,'فحص المسافة على امتداد المسار'],[s.blocks.some(b=>b.op==='comment'&&String(b.value).trim()),'شرح البرنامج بتعليق']]);
 }
 if(['petal-refactor','flower-leaves','flower-garden'].includes(id)){
  // A petal is a closed ink path returning to its hub. Count distinct visible directions.
  const hubs=new Map();
  for(let i=0;i<moves.length;i++){
   const first=moves[i];if(!first.ink)continue;
   let far=0,direction=0;
   for(let j=i;j<Math.min(i+100,moves.length);j++){
    const m=moves[j];if(m.ink!==first.ink)break;
    const dx=m.to[0]-first.from[0],dy=m.to[1]-first.from[1],dist=Math.hypot(dx,dy);
    if(dist>far){far=dist;direction=Math.atan2(dy,dx);}
    if(j<i+2||dist>.1||far<3)continue;
    const key=[...first.from.map(Math.round),first.ink].join(',');
    if(!hubs.has(key))hubs.set(key,{x:first.from[0],color:first.ink,angles:[]});
    const h=hubs.get(key);if(!h.angles.some(a=>Math.cos(a-direction)>.99))h.angles.push(direction);break;
   }
  }
  const blooms=[...hubs.values()].filter(h=>h.angles.length>=4).sort((a,b)=>a.x-b.x);
  const colorClass=hex=>{const rgb=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));return rgb.indexOf(Math.max(...rgb));};
  const custom=s.blocks.some(b=>b.op==='define'&&(id==='petal-refactor'||b.param)&&s.blocks.some(c=>c.op==='call'&&c.name===b.name));
  const checks=[[s.field==='art'&&blooms.length>0,'بتلات مرئية حول مركز الزهرة على قماش الفن'],[custom,'تعريف لبنة الرسم واستدعاؤها']];
  if(id==='petal-refactor')checks.push([blooms.some(h=>colorClass(h.color)===2),'البتلات الزرقاء']);
  else{
   const leaves=[...hubs.values()].filter(h=>colorClass(h.color)===1&&h.angles.length>=2);
   checks.push([leaves.length>=(id==='flower-garden'?3:1),'ورقتان خضراوان تخرجان من قاعدة كل ساق']);
   if(id==='flower-garden')checks.push([blooms.some((a,i)=>colorClass(a.color)===0&&blooms.slice(i+1).some(b=>b.x>a.x+1&&colorClass(b.color)===2&&blooms.some(c=>c.x>b.x+1&&colorClass(c.color)===0))),'ثلاث زهرات مرتبة بالألوان المطلوبة']);
  }
  return result(checks);
 }
 if(id==='maze-c'){
  const used=new Set(s.blocks.filter(b=>b.op==='call').map(b=>b.name));
  const end=trace.at(-1)?.to;
  return result([[s.field==='maze'&&moves.length>0,'الانطلاق في متاهة الجدار'],[s.blocks.filter(b=>b.op==='define'&&used.has(b.name)).length>=2,'تعريف واستدعاء لبنتين للمسار'],[s.field==='maze'&&end&&end[0]<-750&&end[1]>750,'الوصول إلى C عبر ممرات المتاهة']]);
 }
 if(id==='speed-variable'){
  return result([[s.field==='grid'&&moves.length===5&&moves.every(m=>m.op==='drive'&&m.v===200),'خمس حركات أمامية على الشبكة'],
   [moves.length===5&&moves.every((m,i)=>m.speed===10+20*i),'تدرّج السرعة من 10 إلى 90'],
   [s.blocks.some(b=>b.op==='repeat')&&s.blocks.some(b=>b.op==='change'&&b.name==='speed')&&s.blocks.some(b=>b.op==='speed'&&String(b.value).trim()==='speed'),'ربط السرعة بالمتغير في التكرار']]);
 }
 if(id==='multiply-variable'){
  const i=s.blocks.findIndex(b=>b.op==='set'&&b.name==='x');
  const run=x=>execute({...s,blocks:s.blocks.map((b,j)=>i===j?{...b,value:x}:b)});
  return result([[i>=0&&execute(s).variables.x===2,'تهيئة x'],[i>=0&&[2,5].every(x=>{const r=run(x);return !r.error&&r.variables.Multiplication===6*x&&r.messages.includes(String(6*x));}),'حساب الناتج من x وطباعته']]);
 }
 if(id==='six-times'||id==='six-under-thirty'){
  const filtered=id==='six-under-thirty',expected=Array.from({length:filtered?4:10},(_,i)=>String((i+1)*6));
  const vars=execute(s).variables;
  return result([[s.blocks.some(b=>b.op==='repeat')&&vars.x===10&&vars.Multiplication===60,'إتمام عشر دورات حسابية'],
   [messages.length===expected.length&&expected.every((v,i)=>messages[i]===v),'طباعة النواتج المطلوبة بالترتيب'],
   ...filtered?[[s.blocks.some(b=>b.op==='ifCompare'),'استخدام شرط عددي']]:[]]);
 }
 if(id==='wait-counter'){
  const waits=trace.filter(b=>b.op==='wait');
  return result([[s.blocks.some(b=>b.op==='untilCompare'),'حلقة تكرار حتى'],[waits.length===6&&waits.every(b=>b.v===1),'انتظار ثانية في كل دورة'],
   [Object.values(execute(s).variables).includes(6),'تجاوز العداد خمسة']]);
 }
 if(id==='counter-square'||id==='counter-octagon'){
  const square=id==='counter-square',count=square?4:8,angle=360/count;
  return result([[s.field==='art'&&moves.length===count&&moves.every(b=>b.ink&&b.op==='drive'&&b.v===(square?400:300)),'رسم العدد والطول المطلوبين للأضلاع'],
   [turns.length===count&&turns.every(t=>t.op===turns[0].op&&t.v===angle)&&moves.length===count&&Math.hypot(...moves.at(-1).to)<0.01,'إغلاق الشكل وزواياه'],
   [s.blocks.some(b=>b.op==='untilCompare')&&s.blocks.some(b=>b.op==='change'),'حلقة بعداد'],
   ...square?[]:[[moves.length===8&&moves.every((b,i)=>i%2?/^#ff0000$/i.test(b.ink):['#000000','#262626'].includes(b.ink)),'تبادل الأسود والأحمر']]]);
 }
 if(id==='viewer-motion')return result([[trace.length===2&&trace[0].op==='drive'&&trace[0].v===200,'التقدم 200 مم'],[trace[1]?.op==='right'&&trace[1].v===90,'انعطاف يمينًا بعد الحركة']]);
 if(id==='viewer-for')return result([[s.blocks.some(b=>b.op==='repeat'),'استخدام حلقة تكرار'],[moves.length===9&&moves.every(b=>b.op==='drive'&&b.v===200&&b.speed===80),'تسع حركات أمامية بسرعة 80 بالمئة']]);
 if(id==='zigzag-step'||id==='zigzag-block'){
  const n=id==='zigzag-step'?2:9;
  const path=moves.length===2*n&&moves.every((m,i)=>m.ink&&m.op==='drive'&&close(m.v,200)&&close(m.to[0]-m.from[0],i%2?200:0)&&close(m.to[1]-m.from[1],i%2?0:200));
  const green=m=>{const rgb=[1,3,5].map(i=>parseInt(m.ink?.slice(i,i+2),16));return rgb[1]>Math.max(rgb[0],rgb[2]);};
  return result([[s.field==='grid'&&path,'خطوات مرسومة على الشبكة بالأطوال والاتجاهات الصحيحة'],[moves.length===2*n&&moves.every(m=>green(m)&&m.width==='medium'),'قلم أخضر متوسط العرض'],
   [turns.length===2*n&&turns.every((t,i)=>t.op===(i%2?'left':'right')&&close(t.v,90)),'اتجاه الروبوت بعد كل ضلع'],
   ...(n===9?[[s.blocks.some(b=>b.op==='define'&&s.blocks.some(c=>c.op==='call'&&c.name===b.name)),'استدعاء لبنة الخطوة']]:[])]);
 }
 if(['small-petals','nested-petals','separate-petals'].includes(id)){
  const flowers=new Map();
  for(let i=0;i+5<moves.length;i++){
   const edges=moves.slice(i,i+6),first=edges[0],last=edges[5];
   if(!first.ink||!edges.every(m=>m.op==='drive'&&m.ink===first.ink&&close(m.v,first.v)))continue;
   if(Math.hypot(last.to[0]-first.from[0],last.to[1]-first.from[1])>.01)continue;
   const angles=edges.map(m=>((m.angle-first.angle)%360+360)%360);
   if(!angles.every((a,j)=>close(a,[0,30,60,180,210,240][j])))continue;
   const center=first.from.map(n=>Math.round(n*100)).join(',');
   const key=center+'/'+first.v;
   if(!flowers.has(key))flowers.set(key,{center,length:first.v,directions:new Set()});
   flowers.get(key).directions.add((Math.round(first.angle)%360+360)%360);
   i+=5;
  }
  const full=[...flowers.values()].filter(f=>f.directions.size===12);
  const small=full.filter(f=>f.length===100);
  const used=s.blocks.some(b=>b.op==='define'&&b.param&&s.blocks.some(c=>c.op==='call'&&c.name===b.name));
  const checks=[[used,'تعريف لبنة بمعامل عددي واستدعاؤها'],[s.field==='art'&&small.length>0,'زهرة كاملة بطول ضلع 100 مم']];
  if(id!=='small-petals'){
   const nested=id==='nested-petals',length=nested?270:200;
   checks.push([small.some(a=>full.some(b=>b.length===length&&((a.center===b.center)===nested))),'حجم الزهرة الثانية وموضع مركزها']);
   if(!nested)checks.push([moves.some(m=>!m.ink&&m.v!==0),'الانتقال مع رفع القلم']);
  }
  return result(checks);
 }
 if(id==='petal-block'){
  const angles=[0,30,60,180,210,240];
  return result([[s.field==='art'&&moves.length===6&&moves.every((m,i)=>m.op==='drive'&&close(m.v,180)&&close((m.angle%360+360)%360,angles[i])),'هندسة البتلة ذات الأضلاع الستة'],
   [moves.length===6&&moves.every(m=>m.width==='extraThin'&&m.ink?.toLowerCase()==='#ff0000'),'رسم البتلة بقلم أحمر نحيف للغاية'],
   [s.blocks.some(b=>b.op==='define'&&s.blocks.some(c=>c.op==='call'&&c.name===b.name)),'تعريف لبنة البتلة واستدعاؤها']]);
 }
 if(id==='decelerate'){
  return result([[moves[0]?.speed===100,'بدء الحركة بسرعة ١٠٠٪'],[moves.length>=2&&moves.slice(1).every((m,i)=>m.speed<moves[i].speed),'انخفاض سرعة الحركات المتعاقبة'],[s.blocks.some(b=>b.op==='set')&&s.blocks.some(b=>b.op==='speed'&&/\p{L}/u.test(String(b.value))),'استخدام متغير لضبط السرعة']]);
 }
 if(id==='triangle-spiral'){
  const ink=moves.filter(m=>m.ink),length=m=>Math.hypot(m.to[0]-m.from[0],m.to[1]-m.from[1]);
  const angle=m=>Math.atan2(m.to[1]-m.from[1],m.to[0]-m.from[0])*180/Math.PI;
  const sweep=ink.slice(1).map((m,i)=>(angle(m)-angle(ink[i])+540)%360-180);
  return result([[s.field==='art'&&ink.length===9,'تسعة أضلاع مرسومة'],[ink.length>=3&&ink.slice(1).every((m,i)=>length(m)>length(ink[i])),'تزايد طول الضلع'],[sweep.length>=2&&sweep.every(a=>close(a,sweep[0])&&close(Math.abs(a),120)),'انعطافات الحلزون المثلثي'],[s.blocks.some(b=>b.op==='repeat')&&s.blocks.some(b=>b.op==='change'),'تكرار وتغيير متغير']]);
 }
 if(id==='difference-parity'){
  const [a,b]=s.blocks;
  if(a?.op!=='set'||b?.op!=='set'||a.name===b.name)return result([[false,'اضبط متغيرين مستقلين في بداية البرنامج']]);
  return result([[5,2],[2,6],[7,7],[0,3]].map(([x,y])=>{
   const run=execute({...s,blocks:[{...a,value:x},{...b,value:y},...s.blocks.slice(2)]});
   return [!run.error&&run.messages.length===1&&run.messages[0].trim()===(Math.abs(x-y)%2?'العدد فردي':'العدد زوجي'),'اختبار فرق '+x+' و'+y];
  }));
 }
 if(id==='parameter-square-sizes'){
  const parameters=s.blocks.filter(b=>b.op==='define'&&b.param);
  const sizes=[200,300,600];
  const checks=parameters.map(def=>sizes.map(side=>{
   const lines=moves.filter(m=>m.block===def.name&&m.argument===side&&m.ink);
   if(lines.length!==4)return false;
   return lines.every((m,i)=>{
    const next=lines[(i+1)%4],dx=m.to[0]-m.from[0],dy=m.to[1]-m.from[1];
    const nx=next.to[0]-next.from[0],ny=next.to[1]-next.from[1];
    return close(Math.hypot(dx,dy),side)&&close(dx*nx+dy*ny,0)&&close(m.to[0],next.from[0])&&close(m.to[1],next.from[1]);
   });
  })).sort((a,b)=>b.filter(Boolean).length-a.filter(Boolean).length)[0]||[];
  return result(sizes.map((side,i)=>[s.field==='art'&&checks[i],'مربع بطول ضلع '+side+' مم']));
 }
 if(['nine-squares','four-squares'].includes(id)){
  const large=id==='four-squares',n=large?4:9,side=large?400:200;
  const key=(x,y)=>Math.round(x)+','+Math.round(y),edge=(a,b)=>[a,b].sort().join(':');
  const edges=new Set(moves.filter(m=>m.ink).map(m=>edge(key(...m.from),key(...m.to))));
  const squares=Array.from({length:n},(_,i)=>{const low=-900+i*side,hi=low+side,p=[key(low,low),key(hi,low),key(hi,hi),key(low,hi)];return p.every((a,j)=>edges.has(edge(a,p[(j+1)%4])));});
  const def=s.blocks.some(b=>b.op==='define'&&(!large||b.param)&&s.blocks.some(c=>c.op==='call'&&c.name===b.name));
  return result([[s.field==='grid'&&def,'تعريف اللبنة واستدعاؤها في شبكة الخريطة'],...squares.map((ok,i)=>[ok,'اكتمال المربع '+(i+1)+' في موضعه'])]);
 }
 if(id==='accelerate')return result([[moves.length===4,'أربع حركات'],[moves.length===4&&moves.every(m=>m.op==='drive'&&m.v===400),'٤٠٠ مم للأمام كل مرة'],[moves.length===4&&moves.every((m,i)=>m.speed===25*(i+1)),'تدرّج سرعات القيادة']]);
 if(id==='reverse')return result([[moves[0]?.op==='drive'&&moves[0].v===1000&&moves[0].speed===20,'التقدم خمسة مربعات بسرعة ٢٠٪'],[turns.length===1&&turns[0].op==='left'&&turns[0].v===90&&turns[0].turnSpeed===50,'الانعطاف يسارًا بسرعة ٥٠٪'],[trace.length===3&&trace[1]===turns[0]&&moves[1]?.op==='back'&&moves[1].v===1000&&moves[1].speed===20,'الرجوع خمسة مربعات بعد الانعطاف']]);
 if(id==='gyro-square'){
  const motion=trace.filter(m=>['drive','right','resetHeading','wait'].includes(m.op));
  const sides=Array.from({length:4},(_,i)=>motion.slice(i*4,i*4+4));
  const sequence=motion.length===16&&trace.length===16&&sides.every(([m,t,r,w])=>m.op==='drive'&&m.v===400&&t.op==='right'&&t.v===90&&r.op==='resetHeading'&&r.heading===0&&w.op==='wait'&&w.v===1);
  const closed=moves.length===4&&moves.at(-1).to.every(n=>close(n,-900));
  return result([[s.field==='grid'&&sequence&&closed,'أربع دورات تعيد الروبوت إلى بدايته'],[moves.length===4&&turns.length===4&&moves.every(m=>m.speed===30)&&turns.every(m=>m.turnSpeed===30),'سرعتا القيادة والانعطاف ٣٠٪'],[sequence&&sides.every(([m])=>readings.some(r=>r.op==='ifAngle'&&r.hit&&r.observed===0&&r.step===trace.indexOf(m))),'اختبار قراءة المواجهة عند بداية كل ضلع']]);
 }
 if(id==='center'){
  const end=trace.at(-1);
  return result([[s.field==='grid'&&moves.length>0,'الحركة على شبكة الخريطة'],[moves.some(m=>['untilX','untilY'].includes(m.op)),'استخدام مستشعر الموضع'],[s.field==='grid'&&end&&end.to.every(n=>close(n,0)),'وصول الروبوت إلى المركز']]);
 }
 if(id==='pen-gap'||id==='two-color-square'){
  const ink=m=>m.ink?.toLowerCase();
  const black=m=>['#000000','#262626'].includes(ink(m));
  const dominant=(m,i)=>{
   if(!m.ink)return false;
   const rgb=[1,3,5].map(k=>parseInt(m.ink.slice(k,k+2),16));
   return rgb.every((n,j)=>i===j||n<rgb[i]);
  };
  if(id==='pen-gap'){
   const runs=[];
   for(const m of moves){
    if(!close(m.from[0],0)||!close(m.to[0],0)||m.to[1]<m.from[1])return result([[false,'التزم بالمسار المستقيم على محور Y']]);
    if(close(m.from[1],m.to[1]))continue;
    const last=runs.at(-1);
    if(last&&last.ink===m.ink)last.to=m.to;
    else runs.push({...m});
   }
   const [a,b,c]=runs,art=s.field==='art';
   return result([[art&&a&&black(a)&&close(a.from[1],0)&&close(a.to[1],150),'الخط الأسود حتى ١٥٠'],[art&&b&&!b.ink&&close(b.from[1],150)&&[250,255].some(y=>close(b.to[1],y)),'انتقال بالقلم المرفوع'],[art&&runs.length===3&&dominant(c,1)&&close(c.to[1],400),'اكتمال الخط الأخضر عند ٤٠٠']]);
  }
  const expected=[[0,0],[0,400],[400,400],[400,0],[0,0]],lines=moves.filter(m=>m.ink);
  return result(expected.slice(0,4).map((point,i)=>{
   const m=lines[i];
   return [s.field==='art'&&lines.length===4&&point.every((v,j)=>close(m.from[j],v)&&close(m.to[j],expected[i+1][j]))&&(i<2?black(m):dominant(m,0)),'موضع ولون الضلع '+(i+1)];
  }));
 }
 if(id==='triangle-messages'){
  const sides=moves.filter(m=>m.ink);
  const connected=sides.length===3&&sides.every((m,i)=>m.to.every((v,j)=>close(v,sides[(i+1)%3].from[j])));
  const [a,b,c]=sides.map(m=>m.from);
  const triangle=connected&&Math.abs((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]))>1;
  const printed=readings.filter(r=>r.op==='print');
  return result([[s.field==='grid'&&triangle,'ثلاثة أضلاع متصلة تشكل مثلثًا على الشبكة'],[sides.length>0&&printed.some(r=>r.message.trim()==='بداية المقطع البرمجي'&&r.step<=trace.indexOf(sides[0])),'رسالة البداية قبل الرسم'],[triangle&&printed.some(r=>r.message.trim()==='تم إكمال المثلث'&&r.step>trace.indexOf(sides[2])),'رسالة الإكمال بعد إغلاق المثلث']]);
 }
 if(id==='circles'||id==='two-rings'){
  const rings=[];let path=[];
  for(const m of moves){
   if(!m.ink||path[0]?.ink!==m.ink)path=[];
   if(!m.ink)continue;
   path.push(m);
   if(path.length>=8&&path[0].from.every((v,i)=>close(v,m.to[i]))){
    const origin=path[0].from,lengths=path.map(p=>Math.hypot(p.to[0]-p.from[0],p.to[1]-p.from[1]));
    const directions=path.map(p=>Math.atan2(p.to[1]-p.from[1],p.to[0]-p.from[0]));
    const turns=directions.map((v,i)=>Math.atan2(Math.sin(directions[(i+1)%path.length]-v),Math.cos(directions[(i+1)%path.length]-v)));
    if(lengths[0]>0&&lengths.every(v=>close(v,lengths[0]))&&turns.every(v=>close(v,turns[0]))&&close(Math.abs(turns[0])*path.length,Math.PI*2))rings.push({ink:m.ink,origin,step:lengths[0],count:path.length,turn:turns[0],size:Math.max(...path.map(p=>Math.hypot(p.to[0]-origin[0],p.to[1]-origin[1])))});
    path=[];
   }
  }
  const dominant=(hex,i)=>{const rgb=[1,3,5].map(k=>parseInt(hex.slice(k,k+2),16));return rgb.every((v,j)=>i===j||v<rgb[i])};
  if(id==='two-rings'){
   const [red,green]=rings;
   const matches=(ring,i,step)=>ring&&dominant(ring.ink,i)&&ring.count===36&&close(ring.step,step)&&close(ring.turn,-Math.PI/18);
   const ink=moves.filter(m=>m.ink);
   return result([[s.field==='art'&&matches(red,0,50)&&red.origin.every(v=>close(v,0)),'الدائرة الحمراء من المركز بخطوة ٥٠ مم'],[s.field==='art'&&matches(green,1,60)&&close(green.origin[0],-57)&&close(green.origin[1],0),'الدائرة الخضراء من موضعها بخطوة ٦٠ مم'],[rings.length===2&&ink.length===72&&moves.some(m=>!m.ink&&close(m.from[0],0)&&close(m.to[0],-57)),'النقل بين الدائرتين دون رسم']]);
  }
  const ordered=rings.sort((a,b)=>a.size-b.size);
  return result([[s.field==='art'&&rings.length>=4,'أربع دوائر مكتملة على قماش الفن'],[ordered.some((r,i)=>i>0&&dominant(r.ink,0)&&ordered[0].size<r.size),'دائرة أصغر من الحمراء'],[ordered.some((r,i)=>i<ordered.length-1&&dominant(r.ink,1)&&ordered.at(-1).size>r.size),'دائرة أكبر من الخضراء']]);
 }
 if(id==='square-diagonal'){
  const lines=moves.filter(m=>m.ink),sides=lines.slice(0,4),diagonal=lines[4];
  const same=(a,b)=>a&&b&&a.every((n,j)=>close(n,b[j])),vectors=sides.map(m=>m.to.map((n,j)=>n-m.from[j]));
  const square=sides.length===4&&sides.every((m,i)=>same(m.to,sides[(i+1)%4].from))&&vectors.every(([x,y],i)=>{const [dx,dy]=vectors[(i+1)%4];return close(Math.hypot(x,y),400)&&close(x*dx+y*dy,0)});
  return result([[s.field==='art'&&square,'مربع بأضلاع ٤٠٠ مم'],[square&&new Set(sides.map(m=>m.ink)).size===4,'لون لكل ضلع'],[square&&lines.length===5&&sides.some((m,i)=>same(diagonal.from,m.from)&&same(diagonal.to,sides[(i+2)%4].from)),'قطر يصل رأسين متقابلين'],[diagonal&&diagonal.speed<sides[0].speed&&diagonal.turnSpeed<sides[0].turnSpeed,'خفض سرعتي القيادة والانعطاف'],[messages.length>=5&&messages.every(v=>v.trim()),'رسائل الأضلاع والنهاية']]);
 }
 if(id==='octagon'){
  const ink=moves.filter(m=>m.ink),parts=ink.map(m=>m.to.map((v,i)=>v-m.from[i])),lengths=parts.map(([x,y])=>Math.hypot(x,y));
  const full=ink.length===16,connected=full&&ink.every((m,i)=>m.to.every((n,j)=>close(n,ink[(i+1)%16].from[j])));
  const colors=full&&ink.every((m,i)=>{const [r,g,b]=[1,3,5].map(k=>parseInt(m.ink.slice(k,k+2),16));return i%2?b>r&&b>g:r>b&&r>g});
  const angle=(a,b)=>Math.atan2(a[0]*b[1]-a[1]*b[0],a[0]*b[0]+a[1]*b[1]);
  const turn=full?angle(parts[1],parts[2]):0;
  const regular=connected&&lengths[0]>0&&lengths.every(v=>close(v,lengths[0]))&&close(Math.abs(turn),Math.PI/4)&&parts.every((a,i)=>close(angle(a,parts[(i+1)%16]),i%2?turn:0));
  return result([[s.field==='art'&&ink.length&&close(ink[0].from[0],0)&&close(ink[0].from[1],300),'بداية الرسم في الموضع المطلوب'],[regular,'مثمن مغلق منتظم بأنصاف متساوية'],[colors,'ترتيب اللونين على الأضلاع']]);
 }
 const lines=moves.filter(m=>m.ink&&m.to.some((v,i)=>!close(v,m.from[i]))),vectors=lines.map(m=>m.to.map((n,j)=>n-m.from[j]));
 const closed=lines.length===4&&lines.every((m,i)=>m.to.every((n,j)=>close(n,lines[(i+1)%4].from[j])));
 const right=closed&&vectors.every(([x,y],i)=>{const [dx,dy]=vectors[(i+1)%4];return close(x*dx+y*dy,0)});
 return result([[s?.field==='art'&&lines.length>0,'الرسم على قماش الفن'],[closed,'أربعة أضلاع متصلة ومغلقة'],[right,'أربع زوايا قائمة']]);
}
