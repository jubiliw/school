import {validDrawing} from './backdrop.mjs';
import {validPlan} from './planner.mjs';
import {createMotionScene} from './continuous.mjs';
import {run,assess,near,polygon} from './runtime.mjs';
import {penExercises,gradePenExercise} from './pen-exercises.mjs';
export const tasks=[
 ...penExercises,
 ['class-presentation-plan','خوارزمية إعداد عرض صفي',168,'افتح تبويب الخوارزمية والمخطط. اكتب خطوات إعداد عرضك بترتيب التنفيذ، كل خطوة في سطر. احفظ الخطة كي يراجع المعلم محتواها وترتيبها.'],
 ['count-transport','عدّ السيارات والطائرات',92,'اختبر صورًا من الفئتين في معمل تعلم الآلة ثم صدّر النموذج. استورده هنا وأضف لبنات التصنيف وتجميع الفئات وعرض عدد كل فئة عند تشغيل العلم.'],
 ['ship-train','فرز السفن والقطارات',92,'درّب نموذجًا وأضف صور اختبار للسفن والقطارات ثم استورده. برمج فرز صور الاختبار إلى مجموعتين تطابقان فئتي النموذج.'],
 ['sort-wildlife','فرز صور الحيوانات',93,'استورد النموذج الذي درّبته على الحيوانين مع مثال اختبار لكل حيوان. استخدم لبنات تعلم الآلة لفرز الصور في مجموعتين.'],
 ['dive-catch','الغوص وصيد الأسماك',191,'سمّ مشروع الغوص واختر خلفية البحر. حرّك الغواص بلوحة المفاتيح. اجعل المفتاح والسمكة وقنديل البحر تتحرك يسارًا وتتبدل مظاهرها. عند التقاط المفتاح اكسب نقطة وعند ملامسة السمكة أو القنديل افقد نقطة.'],
 ['rocket-points','نقاط المركبة الفضائية',187,'ابدأ بخمس نقاط. زِد points عند التقاط نجمة، وأنقصه عند ملامسة سحابة أو مبنى. اختبر اللعبة حتى نفاد النقاط.'],
 ['rocket-arrows','حركة المركبة الفضائية',181,'اختر المركبة. غيّر ص بمقدار ١٠ عند ضغط السهم العلوي وبمقدار −١٠ عند ضغط السهم السفلي. بدّل إلى مظهر المركبة الموافق للاتجاه.'],
 ['city-scroll','تحريك السحب والمباني',182,'على خلفية السماء اجعل السحب عند ص ١٢٠ والمباني عند ص −٤٠. تحرّك بالسحب والمباني من اليمين إلى اليسار بمقدار ٥ و٤ خطوات على الترتيب ثم أعد الحركة بمظهر مختلف.'],
 ['wait-pointer','الانتظار حتى يلمس المؤشر القطة',176,'عند نقر العلم انتظر ملامسة مؤشر الفأرة، ثم غيّر مظهر الكائن وتحرك ٣٠ خطوة.'],
 ['two-keys-stamp','الطباعة بشرط مفتاحين',179,'انتظر ضغط المسافة والسهم الأيمن معًا. كرّر خمس مرات: اطبع الكائن ثم تحرك ٤٥ خطوة.'],
 ['instant-origin','الانتقال إلى نقطة الأصل',164,'عند العلم انتقل إلى موضع عشوائي، انتظر ثانية، ثم اذهب مباشرة إلى س = ٠، ص = ٠.'],
 ['glide-origin','الانزلاق إلى نقطة الأصل',164,'عند العلم انتقل إلى موضع عشوائي، انتظر ثانية، ثم انزلق خلال ثانية إلى نقطة الأصل.'],
 ['place-sports','تصحيح إحداثيات الكرات',170,'أضف كرة السلة والبيسبول. عند العلم انقل كرة السلة إلى س = −٥٠ وص = −٢٠، والبيسبول إلى س = −٨٠ وص = −٢٠.'],
 ['football-to-edge','تمرير الكرة حتى الحافة',141,'أنشئ ملعبًا فيه لاعب وكرة قدم. برمج اللاعب ليتحرك حتى يلمس الكرة، ثم اجعل الكرة تتحرك حتى حافة المنصة.'],
 ['random-coordinate-log','قراءة إحداثيات ثلاثة مواضع عشوائية',170,'عند نقر العلم انتقل إلى موضع عشوائي. قل س لمدة ثانيتين ثم ص لمدة ثانيتين. شغّل المقطع ثلاث مرات وسجّل في تبويب الخوارزمية زوج الإحداثيات لكل مرة، مثل 20، -15.'],
 ['touch-either-ball','ملامسة إحدى الكرتين',178,'أضف كرة السلة والبيسبول. اجعل القطة تنتقل باستمرار إلى موضع عشوائي وتقول «ألمس الكرة» عند ملامسة أي كرة وإلا تقول «قريبة جدًا» لمدة ثانيتين. جرّب تغيير أو إلى و وقارن السلوك.'],
 ['key-color-lines','رسم خطين بالمفتاحين R وB',171,'امسح الرسم عند نقر العلم. برمج R ليرسم خطًا أحمر من المركز إلى (100، 100)، وB ليرسم بالأزرق إلى (−100، −100). يستغرق انزلاق كل خط ثانية واحدة.'],
 ['water-decision','البحث عن الماء',159,'ارسم خلفية خضراء عليها دائرة زرقاء. عند النقر على العلم ينتقل الكائن إلى موضع عشوائي، ثم يخبرك لمدة ثانيتين هل وجد ماءً بحسب اللون الذي يلمسه.'],
 ['egg-counter','جمع البيض في المتاهة',150,'أضف الدجاجة والوعاء إلى المتاهة. برمج بيضة لتظهر عند البدء وتزيد العداد مرة واحدة وتختفي عند لمس الدجاجة. ضاعفها ثلاث مرات ووزّع البيض على المسرح.'],
 ['arithmetic-seven','تطبيق المعاملات الحسابية',151,'استخدم لبنات العمليات لحساب التعابير السبعة بالترتيب: 8 − 6، 3 × 7، 8 ÷ 2، 9 ÷ 3، 5 + 4 + 4، 2 × 9 − 3، 8 ÷ 4 + 7. خزّن النتائج في متغيرات وشغّل المقطع.'],
 ['compare-loop','تتبّع متغيرين في التكرار',151,'ابدأ بقيمتي x = 3 وy = 0. كرّر زيادة x بمقدار 1 وy بمقدار 2 حتى يصبح y أكبر من 3. توقّع القيمتين النهائيتين ثم شغّل البرنامج وقارنهما بتوقعك.'],
 ['bird-obstacles','لعبة الطائر والعوائق',189,'أضف الطائر المحلّق وشجرة وبالونًا أزرق. استخدم السهمين لتحريك الطائر إلى أعلى وأسفل. ابدأ متغير points بخمس نقاط، ثم اخصم نقطة عند لمس كل عائق. اختبر اللعبة بتحريك الطائر بين العوائق.'],
 ['license-age', 'شرط السن في سكراتش',188,'اسأل عن العمر وخزّن الإجابة في age. قارن age بالعدد 18. إذا كان العمر 18 فأكثر فليقل الكائن «يمكنك التقدم بطلب للحصول على رخصة قيادة السيارة». اختبر 17 و18 وجرب عمرًا آخر.'],
 ['age-from-years','حساب العمر من سنتين',152,'دوّن الخوارزمية ثم برمج الكائن ليسأل عن سنة الميلاد ثم السنة الحالية ويقول الفرق بينهما.'],
 ['walk-until-click','إيقاف المشي بزر الفأرة',141,'دوّن الخوارزمية، ثم برمج الكائن ليقول مرحبًا لمدة ثانيتين ويسأل عن المشي. إذا كانت الإجابة نعم فليتحرك خطوتين في كل مرة حتى يُضغط زر الفأرة.'],
 ['larger-number','عرض العدد الأكبر',157,'اسأل المستخدم عن عددين وخزنهما. استخدم المقارنة ولبنة إذا وإلا لعرض العدد الأكبر عند التشغيل.'],
 ['food-total','حساب ثمن المشتريات',158,'دوّن خوارزمية إدخال أسعار الحليب والشوفان والعصير والبيض وحفظها وجمعها وعرض المجموع، ثم نفّذ البرنامج.'],
 ['session-countdown','إيقاف المشروع عند انتهاء الوقت أو النقاط',190,'سمّ متغير الوقت time ومتغير النقاط points. ابدأ بثلاثين ثانية وخمس نقاط. أنقص الوقت كل ثانية، وأوقف الكل عندما يصل الوقت أو النقاط إلى صفر. جرّب خفض النقاط أثناء التشغيل.'],
 ['rain-umbrella','قرار المظلة',190,'اكتب خطوات خوارزمية تسأل هل السماء تمطر، ثم نفّذها. عند الإجابة بنعم اعرض «افتح المظلة»، وعند الإجابة بلا اعرض «ضع المظلة في حقيبتك».'],
 ['choose-turn','الدوران باتخاذ قرار',154,'اسأل عن اتجاه الدوران. عند كتابة «يمين» استدر يمينًا ١٥ درجة حتى ضغط m، ولأي إجابة أخرى استدر يسارًا حتى ضغط w.'],
 ['sum-inputs','جمع عددين باستخدام المتغيرات',148,'اسأل عن عددين وخزّن كل إجابة في متغير مختلف. اجمع القيمتين في متغير ثالث ثم اجعل الكائن يقول النتيجة.'],
 ['until-space','توقف الحركة عند ضغط المسافة',140,'عند نقر العلم كرّر التحرك ١٠ خطوات إلى أن يضغط اللاعب مفتاح المسافة.'],
 ['until-s','توقف الحركة بالحرف S',140,'غيّر شرط التكرار ليوقف الحركة عند ضغط المفتاح S، وجرّب المسافة أيضًا للتحقق من الفرق.'],
 ['turn-until-key','دوران حتى ضغط أي مفتاح',140,'عند نقر العلم استدر ٣٠ درجة في كل دورة، وتوقف عند ضغط أي مفتاح.'],
 ['baseball-catch','الكرة والقفاز',237,'أضف كرة البيسبول والقفاز. عند ضغط المسافة حرّك الكرة ٢٠٠ خطوة، ثم اختبر ملامسة القفاز وغيّر مظهر الكرة إلى Ball-a إذا تحقق الشرط.'],
 ['basketball-loop','كرة تتحرك حول المسرح',236,'استخدم العلم والتكرار المستمر. اجعل كرة السلة تتحرك ١٠ خطوات وتستدير ١٥ درجة وترتد عند الحافة.'],
 ['favorite-balloon','بالون اللون المفضل',235,'عند نقر البالون اسأل عن اللون المفضل: أزرق أو أصفر أو بنفسجي. قارن الإجابة بالنص وغيّر المظهر إلى اللون المختار وقل اسم اللون أربع ثوانٍ. في تبويب الخوارزمية اشرح وظيفة السؤال وفروع الألوان الثلاثة، كل جزء في سطر.'],
 ['cat-mouse','مشروع القطة والفأر',225,'أضف Cat2 وMouse1 وزرين أخضرين وخلفية الأشعة الصفراء. برمج حوارًا بالبث ثم حركة القطة وارتدادها، ودوران الزرين، والتحكم بالفأر بالأسهم. أوقف الكل عندما يلامس الفأر القطة أو أحد الزرين.'],
 ['soccer-kick','ركلة نحو الهدف',224,'سمّ المشروع لعبة كرة القدم وأضف Ben والكرة وملعب كرة القدم. اجعل اللاعب يجري ثم يركل عند ملامسة الكرة، وتتحرك الكرة عند ملامسة اللاعب.'],
 ['giga-talk','الكائن Giga يتكلم',224,'سمّ المشروع «الكائن Giga يتكلم»، واختر خلفية الفضاء وأضف Giga. اجعله يقول «مرحبًا، اسمي Giga» عندما يلامسه مؤشر الفأرة، ويفتح فمه ويغلقه أثناء الكلام باستخدام مقطعين.'],
 ['touch-balloon','تحسس ملامسة البالون',218,'ضع القطة والبالون الأزرق على المنصة. عند العلم اجعل القطة تكرّر الحركة خمس خطوات وتقول «لقد لمسته» ثانيتين عند ملامسة كائن البالون.'],
 ['touch-balloon-color','تحسس لون البالون',219,'حرّك القطة خمس خطوات باستمرار. التقط اللون الأزرق من البالون واستخدم شرط ملامسة اللون لإظهار «لقد لمسته» مدة ثانيتين.'],
 ['touch-balloon-pair','ملامسة لون القطة للون البالون',219,'اختر لون جسم القطة ولون البالون الأزرق في لبنة ملامسة لون للون. حرّك القطة خمس خطوات باستمرار وأظهر «لقد لمسته» ثانيتين عند تحقق الشرط.'],
 ['color-bottles-pair','لعبة الألوان بملامسة لون للون',223,'أعد لعبة الألوان مستخدمًا لون جسم القطة ولون السائل في كل زجاجة. حرّك القطة وبدّل مظهر مشيها أثناء اللعب.'],
 ['color-bottles','لعبة الألوان',223,'سمّ المشروع لعبة الألوان. أضف الزجاجات الخضراء والزرقاء والبنفسجية وخلفية الضوء. اجعل القطة تمشي وتعلن لون السائل عند ملامسته، وجرّب ملامسة اللون ثم ملامسة لون للون.'],
 ['gobo-talk','تبديل مظاهر Gobo',222,'عند العلم اطلب من اللاعب الإمساك بالكائن. بدّل بين مظهري الكلام مرتين مع انتظار ٠٫٣ ثانية بينهما ثم أعد المظهر الأول.'],
 ['gobo-follow','تتبّع مؤشر الفأرة',222,'عند العلم اطلب من اللاعب لمس Gobo بالمؤشر وسحبه، ثم استخدم شرط الملامسة داخل التكرار ليذهب إلى موضع المؤشر كلما لامسه.'],
 ['pointer-dodge','تجنب مؤشر الفأرة',222,'اختر خلفية النفق وأضف Gobo بدل القطة. استخدم التكرار المستمر وشرط ملامسة مؤشر الفأرة لينتقل الكائن إلى موضع عشوائي عند ملامسته.'],
 ['city-dialog','حوار برسالتين في المدينة الليلية',209,'ضع Pico وNano في المدينة الليلية. حرّك Pico وابدأ الحوار، ثم نسّق رد Nano واستئناف كلام Pico برسالتين مختلفتين. شغّل المشهد بالعلم.'],
 ['space-dialog','حوار في سفينة الفضاء',216,'اختر سفينة الفضاء وأضف Pico وNano. اكتب حوارًا من اختيارك، واستخدم رسالة لانتقال الكلام من أحدهما إلى الآخر.'],
 ['catch-balls','اضغط على الكرة',204,'ابدأ بثلاث كرات متحركة ترتد عن الحافة. عند نقر أي كرة أوقف حركتها واجعلها تقول «لقد حصلت على الكرة».'],
 ['arrow-cat','تحريك القطة بالأسهم',205,'ارسم مسارين في تبويب المخطط، واحدًا للسهم الأعلى وآخر للأسفل. اكتب خطوات كل مسار ثم برمج القطة لتتحرك وتعلن اتجاهها عند ضغط السهم الموافق.'],
 ['balloon-colors','ألوان البالونات',190,'اختر خلفية الضوء وأضف ثلاثة بالونات مختلفة الألوان. عند نقر كل بالون يسأل عن لونه ثم يعلن إجابتك ثلاث ثوان.'],
 ['age-dialog','حوار عن العمر',189,'دوّن خطوات السؤال وعرض الإجابة في تبويب الخوارزمية، كل خطوة في سطر. ثم برمج الكائن ليسأل عن العمر عند نقره ويعرض الإجابة ضمن جملة.'],
 ['exam-result','نتيجة الاختبار',192,'دوّن خطوات إدخال الدرجة واتخاذ القرار وعرض النتيجة في تبويب الخوارزمية. برمج الكائن ليسأل عن الدرجة. اعرض راسب للدرجة الأقل من ٥٠ وناجح عند ٥٠ أو أعلى.'],
 ['aquarium','رسوم متحركة تحت الماء',181,'اختر قاع البحر وأضف سمكة المهرج وقنديل البحر والسمكة المنتفخة. أنشئ لكل منها مقطع حركة مختلفًا يبدأ بالعلم.'],
 ['feeding-hen','الدجاجة تأكل',180,'اختر خلفية المزرعة. عند نقر العلم كرر عشر مرات التبديل بين مظهري الدجاجة hen-c وhen-d وانتظر ٠٫٣ ثانية بعد كل مظهر.'],
 ['red-triangle-center','القطة داخل المثلث الأحمر',169,'ارسم بالقلم مثلثًا أحمر كبيرًا. ارفع القلم وحرك القطة داخل المثلث وشغّل صوتًا وهي بداخله.'],
 ['farm-scene','مزرعتي',129,'أنشئ مشروعًا بخلفية المزرعة واحفظه باسم «مزرعتي».'],
 ['fix-square','خطأ في التكرار',146,'شغّل المقطع ثم صحّح موضع الاستدارة حتى تسير القطة على أضلاع مربع طول ضلعه ١٠٠ خطوة.'],
 ['space','مشهد الفضاء',128,'اختر خلفية الفضاء، وضع القطة في المنتصف وسم المشروع «الفضاء».'],
 ['football','كرة القدم',128,'اختر ملعب كرة القدم، واسحب القطة إلى اليسار وسمّ المشروع «كرة القدم».'],
 ['speak','فقاعة الترحيب',132,'عند نقر العلم، اجعل القطة تقول «مرحبا بكم في سكراتش» لخمس ثوانٍ.'],
 ['bird','صوت العصفور',140,'حرّك القطة ٣٠ خطوة، واجعلها تقول «لنستمع لصوت العصفور» وتشغّل صوت العصفور.'],
 ['greet','تحية ثم حركة',140,'عند العلم قل «السلام عليكم»، ثم تحرك ٣٠ خطوة إلى الأمام.'],
 ['turn','استدارة القطة',140,'استدر مع عقارب الساعة ٤٠ درجة ثم قل «أنا أستدير».'],
 ['picnic','نزهتي',140,'قل «لنقم بنزهة»، وشغّل صوتًا ثم تحرّك ٢٠٠ خطوة.'],
 ['loop','التكرار الثابت',142,'داخل لبنة كرّر، حرّك القطة ٥ خطوات في كل دورة، عشر مرات.'],
 ['edge-count','عدد التكرارات للوصول إلى الحافة',145,'شغّل المقطع ثم غيّر عدد التكرارات حتى تصل القطة إلى الحافة اليمنى بخطوات طول كل منها ٥. أوقف الحركة عند أول وصول.'],
 ['walk','قطة تمشي',145,'سمّ المشروع «قطة تمشي»، واختر خلفية العشب. ضع القطة يسار المنصة ثم كرّر حركتها وكلامها خمس مرات.'],
 ['turns','كيفية الاستدارة',146,'سمّ المشروع «كيفية الاستدارة». كرّر ست مرات بالترتيب: قل «سأستدير إلى اليمين»، استدر يمينًا، قل «سأستدير إلى اليسار»، ثم استدر يسارًا.'],
 ['line','أول خط بالقلم',148,'أنزل القلم وارسم خطًا مستقيمًا طوله ١٥٠ خطوة.'],
 ['square','مربّع بالتكرار',152,'أنزل القلم وكرّر الحركة والاستدارة لرسم مربع طول ضلعه ١٠٠ خطوة.'],
 ['triangle','مثلث بالقلم',153,'ارسم مثلثًا متساوي الأضلاع بتكرار الحركة ثم استدارة مقدارها ١٢٠ درجة.'],
 ['circle','دائرة باستدارات صغيرة',153,'أغلق دائرة باستخدام القلم و٣٦ حركة، وبين كل حركتين استدارة ١٠ درجات. اسحب القطة إلى مكان مناسب قبل التشغيل.'],
 ['dashed','مثلث أصفر متقطّع',155,'بدّل بين رفع القلم وإنزاله لتترك فراغات على الأضلاع الثلاثة لمثلث متساوي الأضلاع، واختر لونًا أصفر.'],
 ['review-dashes','أكمل رسم الشرطات البنفسجية',169,'ضع القطة قرب اليسار. استخدم العلم وامسح الرسم السابق، ثم اختر قلمًا بنفسجيًا بحجم ٢. كرّر خمس مرات: أنزل القلم، تحرك ٣٠ خطوة، ارفع القلم، وتحرك ٣٠ خطوة.'],
 ['basketball','مشروع ملعب السلة',157,'اختر ملعب السلة وضع القطة في المنتصف. كرّر الحركة ٢٠ مرة بمقدار ١٠ خطوات، واترك مسارًا متقطعًا وشغّل صوت ارتداد الكرة أثناء الحركة.']
].map(([id,title,page,instructions])=>({id,title,page,instructions}));
export function initial(task){
 const blocks=task==='fix-square' ? [
  {op:'flag'},
  {op:'repeat',n:4,body:[{op:'move',n:100},{op:'wait',n:1}]},
  {op:'cw',n:90},{op:'wait',n:1}
 ] : task==='edge-count' ? [{op:'flag'},{op:'repeat',n:1,body:[{op:'move',n:5}]}] : [];
 const left=['dashed-line','width-line','pen-stairs'].includes(task);
 return {v:1,title:'مشروع جديد',x:left?-200:0,y:task==='pen-stairs'?-140:0,scene:'plain',blocks};
}
const norm=t=>String(t??'').replace(/[أإآ]/g,'ا').replace(/[ً-ْـ!؟.]/g,'').trim();
function planSteps(plan,min){
 const steps=new Set(String(plan?.steps??'').split(/\r?\n/).map(norm).filter(t=>t.split(/\s+/).length>=2));
 return ['تدوين خطوات مستقلة (يراجع المعلم مضمونها)',steps.size>=min];
}
export function grade(s,id){
 if(id==='football-to-edge'){
  const actors=[s,...(s?.others??[])],ball=actors.find(a=>a.costume==='soccer'),player=actors.find(a=>a!==ball);
  const checks=[['مشهد الملعب واللاعب والكرة',s.scene==='football'&&Boolean(ball&&player)]];
  if(!ball||!player)return assess([...checks,['حركة اللاعب',false],['حركة الكرة',false]]);
  let approaches=true,kicks=true;
  for(const delay of [640,1280]){
   let contact=false;
   const scene=createMotionScene([player,ball],{sensing:(sprite,all,b)=>contact&&b.op==='ifTouch'&&(b.target==='sprite'||b.target===all.find(other=>other!==sprite).actor.costume)});
   const [runner,rolling]=scene.sprites,start={x:runner.x,y:runner.y},origin={x:rolling.x,y:rolling.y};
   for(let t=0;t<delay;t+=40)scene.tick(t);
   const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
   approaches &&= distance(runner,origin)<distance(start,origin);
   kicks &&= distance(rolling,origin)===0;
   contact=true;
   for(let t=delay;t<=delay+400;t+=40)scene.tick(t);
   const stop={x:runner.x,y:runner.y};
   contact=false;
   for(let t=delay+440;t<=delay+45000;t+=40)scene.tick(t);
   approaches &&= distance(runner,stop)===0;
   kicks &&= distance(rolling,origin)>0&&(Math.abs(rolling.x)>=230||Math.abs(rolling.y)>=170);
  }
  return assess([...checks,['يتقدم اللاعب ويتوقف عند لمس الكرة',approaches],['تنتظر الكرة اللمس ثم تصل إلى الحافة',kicks]]);
 }
 if(id==='walk-until-click'){
  const checks=[planSteps(s.plan,3)];
  for(const answer of ['نعم','لا']){
   const scene=createMotionScene([s]);scene.tick(0);
   const actor=scene.sprites[0],x=actor.x;
   const greeting=norm(actor.speech).includes('مرحبا')&&actor.until===2000;
   scene.tick(2000);const question=scene.pending();if(question)scene.respond(question.id,answer,2000);scene.tick(2000);
   const step=actor.x-x;scene.setPointer({x:actor.x,y:actor.y});
   for(let t=2020;t<=2400;t+=20)scene.tick(t);
   const before=actor.x;scene.setMouseDown(true);
   for(let t=2420;t<=2700;t+=20)scene.tick(t);
   scene.setMouseDown(false);scene.tick(3000);
   if(answer==='نعم')checks.push(['التحية ثم سؤال المستخدم',greeting&&!!question],['المشي بخطوتين واستمراره عند ملامسة المؤشر',step===2&&before>x+2],['التوقف بالضغط دون استئناف بعد الإفلات',before>x+2&&actor.x===before]);
   else checks.push(['عدم المشي عند الرفض',!!question&&actor.x===x]);
  }
  return assess(checks);
 }
 if(id==='class-presentation-plan'){
  const steps=String(s?.plan?.steps||'').split(/\r?\n/).map(norm).filter(Boolean);
  const actions=new Set(steps.filter(v=>v.split(/\s+/).length>=2));
  return {score:Math.round(Math.min(3,actions.size)*100/3),feedback:'خطوات مستقلة مدوّنة: '+actions.size+'. يراجع المعلم ملاءمتها وترتيبها.'}
 }
 const result=run(s,'scratch'), a=result.trace;
 if(penExercises.some(([key])=>key===id))return gradePenExercise(id,result);
 if(['count-transport','ship-train','sort-wildlife'].includes(id)){
  const file=s?.imageModel,names=file?.model?.map?.(m=>m.label)||[],patterns=id==='count-transport'?[/سيار|cars?/i,/طائر|طيران|planes?/i]:id==='ship-train'?[/سف|ships?/i,/قطار|trains?/i]:[];
  const matches=result.valid&&Array.isArray(file?.examples)&&file.examples.length>=2;
  const targets=patterns.length?patterns.map(p=>names.find(n=>p.test(n))):names;
  const buckets=result.buckets||{};
  return assess([['فئات النموذج',targets.length===2&&targets.every(Boolean)],['تصنيف صور الاختبار',matches&&a.some(e=>e.op==='classifyImages')],
   ...targets.map(n=>['مجموعة '+(n||'الفئة المطلوبة'),matches&&buckets[n]?.length>0&&buckets[n].every(i=>file.examples[i]?.expected===n)&&file.examples.every((e,i)=>e.expected!==n||buckets[n].includes(i))]),
   ...(id==='count-transport'?[['عدادا الفئتين',targets.every(n=>buckets[n]?.length>0&&result.counts[n]===buckets[n].length)]]:[])]);
 }
 if(id==='bird-obstacles'){
  const actors=[s,...(s.others||[])],bird=actors.find(a=>a.costume==='flying-bird');
  if(!bird)return assess([['اختيار الطائر',false]]);
  const movement=['ArrowUp','ArrowDown'].every((key,i)=>{
   const scene=createMotionScene([{...bird,x:0,y:0}],{event:'key',message:key});scene.tick(0);
   return i?scene.sprites[0].y>0:scene.sprites[0].y<0;
  });
  const checks=[['التحكم بالسهمين',movement]];
  for(const target of ['tree-obstacle','blueBalloon']){
   let contact=false,seen=false;
   const scene=createMotionScene(actors,{sensing:(sprite,_all,b)=>{
    if(contact&&!seen&&sprite.actor===bird&&b.op==='ifTouch'&&[target,'sprite'].includes(b.target)){seen=true;return true;}return false;
   }});
   for(let t=0;t<=240;t+=16)scene.tick(t);
   const initialPoints=Number(scene.variables.get('points'));contact=true;
   for(let t=256;t<=560;t+=16)scene.tick(t);
   if(target==='tree-obstacle')checks.push(['خمس نقاط قبل ملامسة العائق',initialPoints===5]);
   checks.push([target==='tree-obstacle'?'خصم نقطة عند الشجرة':'خصم نقطة عند البالون',actors.some(a=>a.costume===target)&&seen&&initialPoints===5&&Number(scene.variables.get('points'))===4]);
  }
  return assess(checks);
 }
 if(id==='dive-catch'){
  const actors=[s,...(s.others??[])],diver=actors.find(a=>a.costume==='diver'),checks=[['خلفية بحرية واسم للمشروع',s.scene==='sea'&&s.title?.trim()&&s.title!=='مشروع جديد']];
  if(!diver)return assess([...checks,['وجود الغواص',false],['حركة الغواص',false],['حركة الكائنات',false],['النقاط',false]]);
  const available=[...new Set((diver.blocks??[]).filter(b=>b.op==='key').map(b=>b.key))],directions=new Set();
  for(const key of available){const sc=createMotionScene([{...diver,x:0,y:0}],{event:'key',message:key});for(let t=0;t<=250;t+=16)sc.tick(t);const a=sc.sprites[0];if(a.x!==0&&a.y===0)directions.add(a.x>0?'r':'l');if(a.y!==0&&a.x===0)directions.add(a.y>0?'d':'u');}
  checks.push(['حركة الغواص في أربعة اتجاهات',directions.size===4]);
  for(const [kind,delta] of [['key-blue',1],['fish',-1],['jelly',-1]]){
   const actor=actors.find(a=>a.costume===kind);let contact=false,used=false;
   const sc=createMotionScene(actors,{sensing:(p,_all,b)=>{if(actor&&contact&&!used&&p.actor===diver&&b.op==='ifTouch'&&b.target===kind){used=true;return true;}return false;}});
   const piece=sc.sprites.find(a=>a.actor===actor);let previous=piece?.x,left=false,change=false;
   for(let t=0;t<=2200;t+=20){sc.tick(t);if(piece){left||=piece.x<previous;previous=piece.x;change||=Boolean(piece.costume&&piece.costume!==actor.costume);}}
   const prior=n=>Number(n??0),initial=new Map(sc.variables);contact=true;
   for(let t=2220;t<=4500;t+=20)sc.tick(t);
   checks.push(['حركة وتبديل مظهر '+kind,left&&change],['النقاط عند ملامسة '+kind,used&&[...sc.variables].some(([k,v])=>Number(v)===prior(initial.get(k))+delta)]);
  }
  return assess(checks);
 }
 if(id==='session-countdown'){
  const actors=[s,...(s.others??[])];
  const scene=createMotionScene(actors);
  scene.tick(0);
  const initial=Number(scene.variables.get('time'))===30&&Number(scene.variables.get('points'))===5;
  let paced=true;
  for(let t=50;t<=30500;t+=50){
   scene.tick(t);
   if(t%1000===500&&t<30000) paced&&=Number(scene.variables.get('time'))===30-Math.floor(t/1000)&&!scene.stopped;
  }
  const early=createMotionScene(actors);
  early.tick(0);early.tick(500);
  early.variables.set('points',0);
  for(let t=550;t<=1500;t+=50)early.tick(t);
  return assess([['قيم البداية',initial],['تناقص الوقت مرة في الثانية',paced],['إيقاف الكل عند انتهاء الوقت',scene.stopped&&Number(scene.variables.get('time'))===0],['إيقاف مبكر عند نفاد النقاط',early.stopped&&Number(early.variables.get('time'))>0]]);
 }
 if(id==='rocket-points'){
  const actors=[s,...(s.others??[])],rocket=actors.find(a=>['rocket-a','rocket-b'].includes(a.costume));
  if(!rocket)return assess([['اختيار المركبة',false]]);
  const checks=[];
  for(const [kind,delta] of [['star',1],['cloud-a',-1],['building-a',-1]]){
   let contact=false,consumed=false;
   const exists=actors.some(a=>a.costume===kind);
   const sc=createMotionScene(actors,{sensing:(p,_all,b)=>{
    if(contact&&!consumed&&exists&&p.actor===rocket&&b.op==='ifTouch'&&b.target===kind){consumed=true;return true;}return false;
   }});
   for(let t=0;t<3000;t+=20)sc.tick(t);
   const prior=Number(sc.variables.get('points'));contact=true;
   for(let t=3000;t<6000;t+=20)sc.tick(t);
   checks.push(['تغير النقاط عند ملامسة '+kind,prior===5&&consumed&&Number(sc.variables.get('points'))===prior+delta]);
  }
  return assess(checks);
 }
 if(id==='rocket-arrows'){
  const rocket=[s,...(s.others??[])].find(a=>['rocket-a','rocket-b'].includes(a.costume));if(!rocket)return assess([['اختيار المركبة',false]]);
  const sc=createMotionScene([{...rocket,x:0,y:0}]),p=sc.sprites[0],checks=[];
  for(const [key,expectedY,costume,t] of [['ArrowUp',-10,'rocket-a',0],['ArrowDown',0,'rocket-b',250]]){
   sc.key(key,t);sc.tick(t);sc.tick(t+20);sc.release(key);checks.push(['موضع المركبة عند '+key,p.y===expectedY&&p.x===0],['مظهر المركبة عند '+key,p.costume===costume]);
  }
  return assess(checks);
 }
 if(id==='city-scroll'){
  const checks=[['خلفية السماء',s.scene==='blue-sky']];
  for(const [kind,y,step] of [['cloud',-120,5],['building',40,4]]){
   const actor=[s,...(s.others??[])].find(a=>a.costume===kind+'-a'||a.costume===kind+'-b');
   if(!actor){checks.push([kind,false],[kind,false]);continue;}
   const sc=createMotionScene([actor]),p=sc.sprites[0];let advancing=0,wrapped=false,lastX=null,lastPose=null,switched=false;
   for(let t=0;t<=2600;t+=16){sc.tick(t);if(p.y===y&&lastX-p.x===step)advancing++;if(lastX!==null&&p.x-lastX>200)wrapped=true;if(lastPose&&p.costume!==lastPose)switched=true;lastX=p.x;lastPose=p.costume;}
   checks.push(['الحركة الأفقية '+kind,advancing>10],['استئناف الحركة بمظهر جديد '+kind,wrapped&&switched]);
  }
  return assess(checks);
 }
 if(id==='wait-pointer'||id==='two-keys-stamp'){
  const start={...s,x:-100,y:0},scene=createMotionScene([start]),sprite=scene.sprites[0];scene.tick(0);
  if(id==='wait-pointer'){
   scene.setPointer({x:100,y:30});scene.tick(200);const waiting=sprite.x===-100&&!sprite.costume;
   scene.setPointer({x:-100,y:0});for(let t=220;t<=600;t+=20)scene.tick(t);
   return assess([['ينتظر الملامسة أولًا',waiting&&sprite.x!==-100],['حركة ٣٠ خطوة',sprite.x===-70],['تغيّر المظهر',Boolean(sprite.costume&&sprite.costume!==s.costume)]]);
  }
  scene.key(' ',1);scene.tick(160);const spaceOnly=!sprite.stamps.length;
  scene.release(' ');scene.key('ArrowRight',161);scene.tick(320);const arrowOnly=!sprite.stamps.length;
  scene.key(' ',321);for(let t=340;t<=1800;t+=20)scene.tick(t);
  return assess([['الحاجة إلى المفتاحين في الوقت نفسه',spaceOnly&&arrowOnly&&sprite.stamps.length>0],['خمس طبعات متباعدة ٤٥ خطوة',sprite.stamps.length===5&&sprite.stamps.every((p,i)=>p.x===-100+45*i&&p.y===0)],['موضع نهاية الحركة',sprite.x===125]]);
 }
 if(id==='instant-origin'||id==='glide-origin'){
  const trace=result.trace,idx=trace.findIndex(e=>e.op==='goRandom'),dest=trace.at(-1);
  return assess([['نقطة بداية عشوائية',idx>=0],['انتظار ثانية قبل العودة',idx>=0&&trace.slice(idx+1,-1).some(e=>e.op==='wait'&&e.end-e.start===1000)],
   ['عودة إلى الأصل بالتوقيت المطلوب',dest?.op===(id==='glide-origin'?'glideXY':'gotoXY')&&dest.toX===0&&dest.toY===0&&dest.end-dest.start===(id==='glide-origin'?1000:0)]]);
 }
 if(id==='place-sports'){
  return assess([['basketBall',-50],['baseball',-80]].map(([costume,x])=>{
   const actor=[s,...(s.others??[])].find(o=>o.costume===costume);
   const ok=actor&&[[0,0],[100,-50]].every(([a,b])=>{const r=run({...actor,x:a,y:b},'scratch');return r.valid&&r.x===x&&r.y===20;});
   return [costume==='basketBall'?'موضع كرة السلة':'موضع كرة البيسبول',ok];
  }));
 }
 if(id==='choose-turn'){
  const checks=[];
  for(const [answer,sign,exit,other] of [['يمين',1,'m','w'],['يسار',-1,'w','m'],['اتجاه آخر',-1,'w','m']]){
   const scene=createMotionScene([s]);scene.tick(0);const q=scene.pending();
   if(q)scene.respond(q.id,answer,0);
   scene.tick(0);const sprite=scene.sprites[0],first=sprite.angle;
   scene.key(other,1);for(let t=20;t<=220;t+=20)scene.tick(t);
   const before=sprite.angle;scene.release(other);scene.key(exit,221);
   for(let t=240;t<=600;t+=20)scene.tick(t);
   checks.push(['اتجاه الدوران بعد «'+answer+'»',!!q&&first===sign*15&&sign*before>15],
    ['توقف الفرع بالمفتاح '+exit,sign*before>15&&sprite.angle===before]);
  }
  return assess(checks);
 }
 if(['larger-number','food-total','rain-umbrella'].includes(id)){
  const cases=id==='rain-umbrella'?[[['نعم'],'افتح المظلة'],[['لا'],'ضع المظلة في حقيبتك']]:id==='food-total'?[[[2,3,4,5],14],[[4.5,0,2,1.5],8]]:[[[8,3],8],[[2,9],9],[[-3,-8],-3],[[4,4],4]];
  const checks=[];
  if(id!=='larger-number')checks.push(planSteps(s.plan,id==='food-total'?4:3));
  for(const [inputs,expected] of cases){
   const scene=createMotionScene([s]);scene.tick(0);let count=0;
   for(const value of inputs){const q=scene.pending();if(!q)break;scene.respond(q.id,String(value),0);scene.tick(0);count++;}
   const speech=String(scene.sprites[0].speech||'').trim();
   checks.push(['نتيجة المدخلات '+inputs.join('، '),count===inputs.length&&!scene.pending()&&(typeof expected==='number'?speech!==''&&Number(speech)===expected:norm(speech).includes(norm(expected)))]);
  }
  return assess(checks);
 }
 if(id==='random-coordinate-log'){
  const checks=[];
  for(const [x,y] of [[-120,50],[37,-81],[80,110]]){
   const values=[(x+220)/440,(-y+160)/320];let calls=0;
   const sc=createMotionScene([s],{random:()=>values[calls++%2]});sc.tick(0);
   const a=sc.sprites[0],first=a.speech===String(x)&&a.until===2000;sc.tick(2000);
   checks.push(['عرض س ثم ص للموضع '+x+'، '+y,calls===2&&first&&a.speech===String(y)&&a.until===4000]);
  }
  const entries=String(s.plan?.steps??'').trim().replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-1632)).split(/\r?\n/);
  checks.push(['تدوين ثلاث مشاهدات ضمن حدود المنصة',entries.length===3&&entries.every(line=>{
   const pair=line.trim().match(/^\(?\s*(-?\d+)\s*[,،]\s*(-?\d+)\s*\)?$/);return pair&&Math.abs(+pair[1])<=240&&Math.abs(+pair[2])<=180;
  })]);
  return assess(checks);
 }
 if(id==='touch-either-ball'){
  const actors=[s,...(s.others??[])],cat=actors.find(a=>['orange','orange-walk'].includes(a.costume??'orange'));
  const checks=[['إضافة الكرتين والقطة',Boolean(cat)&&['basketBall','baseball'].every(c=>actors.some(a=>a.costume===c))]];
  if(!cat)return assess([...checks,['حوار القطة',false]]);
  let target='',moves=0;
  const sc=createMotionScene([cat],{random:()=>{moves++;return .5;},sensing:(_,__,b)=>b.op==='ifTouch'&&b.target===target});
  for(const [i,contact] of ['','baseball','basketBall',''].entries()){
   target=contact;const before=moves;
   for(let t=i?((i-1)*2016+16):0;t<=i*2016;t+=16)sc.tick(t);
   const a=sc.sprites[0],speech=norm(a.speech);
   checks.push([contact?'يعلن لمس '+contact:'يتعرف على غياب الملامسة',moves>before&&a.until-i*2016===2000&&(contact?speech.includes('الكرة'):speech.includes('قريب'))]);
  }
  return assess(checks);
 }
 if(id==='key-color-lines'){
  const checks=[['المسح عند النقر على العلم',run(s,'scratch').trace.some(e=>e.op==='erase')]];
  for(const [key,n] of [['r',100],['b',-100]]){
   const result=run({...s,x:35,y:-25},'scratch',[],key),line=result.segments[0];
   checks.push(['مسار المفتاح '+key,Boolean(line&&result.segments.length===1&&line.from.x===0&&line.from.y===0&&line.to.x===n&&line.to.y===-n&&line.time-line.start===1000)],
    ['لون المفتاح '+key,Boolean(line&&(key==='r'?line.color<=5||line.color>=95:line.color>=54&&line.color<=69))]);
  }
  return assess(checks);
 }
 if(id==='water-decision'){
  const drawing=s.scene==='drawing'&&validDrawing(s.drawing)?s.drawing:null;
  const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  const dominant=(h,i)=>rgb(h).every((n,j,a)=>j===i||a[i]>n+12);
  const water=drawing?.circles.find(c=>dominant(c.color,2));
  const checks=[['خلفية خضراء ودائرة زرقاء',Boolean(water&&dominant(drawing.fill,1))]];
  if(!water)return assess([...checks,['قرار عند ملامسة الماء',false],['قرار خارج الماء',false]]);
  const dry=[[-210,-140],[210,140],[-210,140],[210,-140]].find(([x,y])=>Math.hypot(x-water.x,y-water.y)>water.radius+20);
  for(const [inside,point] of [[true,[water.x,water.y]],[false,dry??[0,0]]]){
   const [x,y]=point,values=[(x+220)/440,(y+160)/320];let calls=0;
   const scene=createMotionScene([s],{random:()=>Math.max(0,Math.min(1,values[calls++%2])),sensing:(a,_,b)=>b.op==='ifColor'&&b.color.toLowerCase()===water.color.toLowerCase()&&Math.hypot(a.x-water.x,a.y-water.y)<=water.radius});
   scene.tick(0);const actor=scene.sprites[0],said=norm(actor.speech),negative=/(لم|لا|لن|ما)\s/.test(said);
   checks.push([inside?'الإعلان عن وجود الماء':'الإعلان عن غياب الماء',calls>=2&&said.includes('ماء')&&negative!==inside&&actor.until===2000]);
  }
  return assess(checks);
 }
 if(id==='egg-counter'){
  const actors=[s,...(s.others??[])],eggs=actors.filter(a=>a.costume==='egg'),hen=actors.find(a=>['hen-c','hen-d'].includes(a.costume));
  const checks=[['متاهة ودجاجة ووعاء',s.scene==='hen-maze'&&Boolean(hen)&&actors.some(a=>a.costume==='bowl')],['أربع بيضات في مواضع مختلفة',eggs.length===4&&new Set(eggs.map(a=>[a.x,a.y].join(','))).size===4]];
  let touching=null;
  const sc=createMotionScene(actors,{sensing:(sprite,_all,b)=>!sprite.hidden&&sprite.actor===touching&&Boolean(hen)&&b.op==='ifTouch'&&['sprite',hen.costume].includes(b.target)});
  sc.tick(0);
  const counters=[...sc.variables.keys()].filter(k=>Number(sc.variables.get(k))===0);
  checks.push(['تصفير العداد عند البدء',counters.length>0]);
  let candidates=counters;
  for(const [i,egg] of eggs.slice(0,4).entries()){
   const sprite=sc.sprites.find(a=>a.actor===egg),visible=!sprite.hidden;
   touching=egg;sc.tick(64*(i+1));sc.tick(64*(i+1)+32);
   candidates=candidates.filter(k=>Number(sc.variables.get(k))===i+1);
   checks.push(['اختفاء البيضة '+(i+1)+' وزيادة العداد مرة واحدة',visible&&sprite.hidden&&candidates.length>0]);
  }
  if(eggs.length===0)checks.push(['جمع البيض',false]);
  return assess(checks);
 }
 if(id==='arithmetic-seven'){
  const expressions=[['8 − 6',[['-',8,6]]],['3 × 7',[['*',3,7]]],['8 ÷ 2',[['/',8,2]]],['9 ÷ 3',[['/',9,3]]],['5 + 4 + 4',[['+',5,4],['+',9,4]]],['2 × 9 − 3',[['*',2,9],['-',18,3]]],['8 ÷ 4 + 7',[['/',8,4],['+',2,7]]]];
  const steps=expressions.map(()=>0);
  const scene=createMotionScene([s],{onCalculate:(block,a,b)=>{
   for(const [i,[,operations]] of expressions.entries()){
    const expected=operations[steps[i]];if(!expected)continue;
    const [op,x,y]=expected;
    if(op===block.operator&&(a===x&&b===y||['+','*'].includes(op)&&a===y&&b===x))steps[i]++;
   }
  }});
  for(let t=0;t<=30000&&scene.sprites[0].threads.length;t+=40)scene.tick(t);
  return assess(expressions.map(([label,operations],i)=>[label,steps[i]===operations.length]));
 }
 if(id==='compare-loop'){
  const sc=createMotionScene([s]);sc.tick(0);
  const pair=()=>[Number(sc.variables.get('x')),Number(sc.variables.get('y'))].join(',');
  const first=pair();sc.tick(16);const second=pair();sc.tick(32);sc.tick(1000);
  return assess([['زيادة المتغيرين في الدورة الأولى',first==='4,2'],['الدورة الثانية',second==='5,4'],['التوقف بالقيم الصحيحة',pair()==='5,4'&&!sc.sprites[0].threads.length]]);
 }
 if(id==='license-age'){
  const checks=[17,18,25].map(age=>{
   const scene=createMotionScene([s]);scene.tick(0);const question=scene.pending();
   if(!question?.text?.trim())return ['اختبار العمر '+age,false];
   scene.respond(question.id,String(age),0);scene.tick(0);
   const eligible=/رخصة/.test(scene.sprites[0].speech)&&/قياد/.test(scene.sprites[0].speech);
   return ['اختبار العمر '+age,Number(scene.variables.get('age'))===age&&eligible===(age>=18)];
  });
  return assess(checks);
 }
 if(id==='age-from-years'){
  const checks=[planSteps(s.plan,3)];
  for(const [birth,current] of [[2014,2026],[2014,2030],[2011,2026]]){
   const scene=createMotionScene([s]);scene.tick(0);
   let answers=0;
   for(const year of [birth,current]){
    const q=scene.pending();if(!q?.text.trim())break;
    scene.respond(q.id,year,0);scene.tick(0);answers++;
   }
   const numbers=scene.sprites[0].speech.replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-1632)).match(/-?\d+/g)??[];
   checks.push(['حساب العمر بين '+birth+' و'+current,answers===2&&numbers.length===1&&Number(numbers[0])===current-birth]);
  }
  return assess(checks);
 }
 if(id==='sum-inputs'){
  const checks=[];
  for(const [left,right] of [[3,8],[-2,7],[1.5,4]]){
   const scene=createMotionScene([s]);scene.tick(0);
   let n=0;
   for(const v of [left,right]){const q=scene.pending();if(!q)break;scene.respond(q.id,v,0);scene.tick(0);n++;}
   checks.push(['تخزين العددين والناتج',n===2&&scene.variables.size>=3&&[left,right,left+right].every(v=>[...scene.variables.values()].some(x=>Number(x)===v))],
    ['قول مجموع '+left+' و'+right,n===2&&scene.sprites[0].speech===String(left+right)]);
  }
  return assess(checks);
 }
 if(['until-space','until-s','turn-until-key'].includes(id)){
  const turning=id==='turn-until-key',expected=id==='until-s'?'s':' ';
  const trials=turning?[['s',true],['ArrowDown',true]]:[[expected,true],[expected===' '?'s':' ',false]];
  const checks=[];
  for(const [key,stop] of trials){
   const scene=createMotionScene([{...s,x:0,y:0}]),sprite=scene.sprites[0],measure=()=>turning?sprite.angle:sprite.x;
   scene.tick(0);const first=measure();for(let t=20;t<=200;t+=20)scene.tick(t);
   const before=measure();checks.push(['مقدار الحركة وتكرارها',Math.abs(first)===(turning?30:10)&&Math.abs(before)>Math.abs(first)]);
   scene.key(key,201);for(let t=220;t<=600;t+=20)scene.tick(t);
   checks.push([stop?'توقف عند المفتاح المطلوب':'استمرار مع مفتاح مختلف',Math.abs(first)>0&&(stop?measure()===before:Math.abs(measure())>Math.abs(before))]);
  }
  return assess(checks);
 }
 if(id==='baseball-catch'){
  const actors=[s,...(s.others??[])],ball=actors.find(a=>a.costume==='baseball'),glove=actors.find(a=>a.costume==='glove');
  const checks=[['الكرة والقفاز',Boolean(ball&&glove)]];
  if(!ball||!glove)return assess(checks);
  for(const contact of [false,true]){
   const scene=createMotionScene([ball,glove],{event:'key',message:' ',sensing:(sprite,_all,b)=>sprite.actor===ball&&contact&&b.op==='ifTouch'&&['glove','sprite'].includes(b.target)});
   for(let t=0;t<=1000;t+=20)scene.tick(t);
   const result=scene.sprites[0];
   checks.push([contact?'يتغير المظهر عند ملامسة القفاز':'لا يتغير المظهر دون ملامسة',contact?result.costume==='ball-a':result.costume===undefined||result.costume==='baseball']);
   if(contact)checks.push(['حركة ٢٠٠ خطوة بالمسافة',Math.abs(Math.hypot(result.x-(ball.x??0),result.y-(ball.y??0))-200)<1]);
  }
  return assess(checks);
 }
 if(id==='basketball-loop'){
  const track=x=>{
   const scene=createMotionScene([{...s,x,y:0}]),sprite=scene.sprites[0],frames=[];
   for(let t=0;t<1600;t+=16){scene.tick(t);frames.push([sprite.x,sprite.y,sprite.angle]);}
   return {frames,active:sprite.threads.length>0};
  };
  const mid=track(0),edge=track(225);
  return assess([['كائن كرة السلة',s.costume==='basketBall'],
   ['حركة عشر خطوات مع استمرار المقطع',mid.active&&mid.frames.some(([x,y])=>near(x,10)&&near(y,0))],
   ['الاستدارة خمس عشرة درجة',mid.frames.some(([, ,angle])=>near(angle,15))],
   ['الارتداد عند الحافة',edge.frames.some(([x])=>x>=230)&&edge.frames.some(([x,,angle])=>x<225&&Math.cos(angle*Math.PI/180)<0)]]);

 }
 if(id==='favorite-balloon'){
  const checks=[planSteps(s?.plan,4)];
  for(const [color,costume] of [['أزرق','blueBalloon'],['أصفر','yellowBalloon'],['بنفسجي','purpleBalloon']]){
   const r=run(s,'scratch',[color],'clicked');
   checks.push(['مظهر وكلام اللون '+color,r.valid&&r.trace.some(e=>e.op==='ask')&&r.trace.filter(e=>e.op==='costume').length===1&&r.trace.some(e=>e.op==='costume'&&e.costume===costume)&&r.trace.filter(e=>e.op==='say').length===1&&r.trace.some(e=>e.op==='say'&&norm(e.text).includes(norm(color))&&e.end-e.start===4000)]);
  }
  const unknown=run(s,'scratch',['غير موجود'],'clicked');
  checks.push(['لا يختار لونًا عند إجابة غير مطابقة',unknown.valid&&!unknown.trace.some(e=>e.op==='costume')]);
  return assess(checks);
 }
 if(id==='cat-mouse'){
  const actors=[s,...(Array.isArray(s?.others)?s.others.slice(0,11):[])];
  const cat=actors.find(a=>a.costume==='cat2'),mouse=actors.find(a=>a.costume==='mouse1'),buttons=actors.filter(a=>a.costume==='greenButton');
  const checks=[['خلفية الأشعة والقطة والفأر وزران',s.scene==='rays'&&Boolean(cat&&mouse)&&buttons.length===2]];
  if(!cat||!mouse||buttons.length!==2)return assess(checks);
  const order=[cat,mouse,...buttons];let touched='';
  const scene=createMotionScene(order,{sensing:(sprite,_all,b)=>sprite.actor===mouse&&b.op==='ifTouch'&&Boolean(touched)&&(b.target===touched||b.target==='sprite')});
  const spoken=new Set();let moved=false,rotated=[false,false],reversed=false,lastX=cat.x??0,lastDelta=0;
  for(let t=0;t<=30000;t+=20){scene.tick(t);const dx=scene.sprites[0].x-lastX;if(dx&&lastDelta&&dx*lastDelta<0)reversed=true;if(dx)lastDelta=dx;lastX=scene.sprites[0].x;scene.sprites.forEach((a,i)=>{if(a.speech)spoken.add(i);});moved ||= scene.sprites[0].x!==(cat.x??0)||scene.sprites[0].y!==(cat.y??0);for(let i=0;i<2;i++)rotated[i] ||= scene.sprites[i+2].angle!==0;}
  checks.push(['حوار القطة والفأر',spoken.has(0)&&spoken.has(1)],['حركة القطة ودوران الزرين',moved&&rotated.every(Boolean)],['استمرار القطة مع عكس اتجاهها',reversed]);
  const speechMessages=cat.blocks.filter(b=>['broadcast','broadcastWait'].includes(b.op)).map(b=>b.message);
  const answers=mouse.blocks.some((b,i,blocks)=>b.op==='receive'&&speechMessages.includes(b.message)&&blocks.slice(i+1).find(c=>['receive','key','flag','say'].includes(c.op))?.op==='say');
  checks.push(['تنسيق الحوار برسالة بين الكائنين',answers||mouse.blocks.some(b=>['broadcast','broadcastWait'].includes(b.op)&&cat.blocks.some(c=>c.op==='receive'&&c.message===b.message))]);
  checks.push(['دوران الزرين في موضعيهما',rotated.every(Boolean)&&buttons.every((a,i)=>scene.sprites[i+2].x===(a.x??0)&&scene.sprites[i+2].y===(a.y??0))]);
  let arrows=true,time=30020;
  for(const [key,axis,sign] of [['ArrowRight','x',1],['ArrowLeft','x',-1],['ArrowUp','y',-1],['ArrowDown','y',1]]){
   const before=scene.sprites[1][axis];scene.key(key,time);for(let t=time;t<time+500;t+=20)scene.tick(t);arrows &&= (scene.sprites[1][axis]-before)*sign>0;time+=500;
  }
  checks.push(['التحكم بالفأر بالأسهم الأربعة',arrows]);
  for(const target of ['cat2','greenButton']){
   touched=target;const probe=createMotionScene(order,{sensing:(sprite,_all,b)=>sprite.actor===mouse&&b.op==='ifTouch'&&(b.target===touched||b.target==='sprite')});
   for(let t=0;t<=14000;t+=20)probe.tick(t);
   const before=probe.sprites.map(a=>[a.x,a.y,a.angle]);probe.key('ArrowRight',14020);probe.tick(14500);
   checks.push(['إيقاف الكل عند ملامسة '+(target==='cat2'?'القطة':'الزر'),probe.sprites.every((a,i)=>!a.threads.length&&a.x===before[i][0]&&a.y===before[i][1]&&a.angle===before[i][2])]);
  }
  return assess(checks);
 }
 if(id==='soccer-kick'){
  const actors=[s,...(Array.isArray(s?.others)?s.others.slice(0,11):[])],player=actors.find(a=>a?.costume==='ben-a'||a?.costume==='ben-b'),ball=actors.find(a=>a?.costume==='soccer');
  const checks=[['عنوان المشروع والملعب',norm(s?.title)==='لعبة كرة القدم'&&s?.scene==='football'],['اللاعب والكرة',Boolean(player&&ball)]];
  if(player&&ball){
   let contact=false;const scene=createMotionScene([player,ball],{sensing:(sprite,_all,b)=>contact&&b.op==='ifTouch'&&(b.target==='sprite'||b.target===(sprite.actor===player?'soccer':'ben-a')||sprite.actor===ball&&b.target==='ben-b')});
   scene.tick(0);const first=scene.sprites.map(a=>a.x);scene.tick(320);const running=scene.sprites[0].x!==first[0],waiting=scene.sprites[1].x===first[1];
   contact=true;let kicked=false,said=false;for(let t=340;t<=3000;t+=20){scene.tick(t);kicked ||= scene.sprites[0].costume==='ben-b';said ||= norm(scene.sprites[0].speech).includes('هدف');}
   checks.push(['يجري اللاعب ثم يركل ويعلن الهدف',running&&kicked&&said],['تتحرك الكرة عند الملامسة',waiting&&scene.sprites[1].x!==first[1]]);
  }else checks.push(['حركة اللاعب والكرة',false]);
  return assess(checks);
 }
 if(id==='giga-talk'){
  const scene=createMotionScene([{...s,x:0,y:0}]);scene.tick(0);
  const silent=!scene.sprites[0].speech;scene.setPointer({x:0,y:0});
  const poses=new Set();let spoke=false;
  for(let t=20;t<2100;t+=20){scene.tick(t);const sprite=scene.sprites[0];if(sprite.speech.includes('Giga')){spoke=true;poses.add(sprite.costume??s.costume);}}
  return assess([['اسم المشروع وخلفية الفضاء',norm(s?.title)==='الكائن Giga يتكلم'&&s?.scene==='space'],['الكائن Giga',s?.costume==='giga-a'||s?.costume==='giga-b'],['يتحدث عند ملامسة المؤشر',silent&&spoke],['يفتح فمه ويغلقه أثناء كلامه',poses.has('giga-a')&&poses.has('giga-b')]]);
 }
 if(['touch-balloon','touch-balloon-color','touch-balloon-pair'].includes(id)){
  const actors=[s,...(Array.isArray(s?.others)?s.others.slice(0,11):[])];
  const catColors={orange:'#e69256',slate:'#82939b',sand:'#dabe87'};
  const cat=actors.find(a=>Object.hasOwn(catColors,a?.costume??'orange'));
  const balloon=actors.find(a=>a?.costume==='blueBalloon');
  let touching=false;
  const scene=createMotionScene(cat?[{...cat,x:0,y:0}]:[],{sensing:(_sprite,_all,b)=>{
   if(!touching||!balloon)return false;
   if(id==='touch-balloon')return b.op==='ifTouch'&&b.target==='blueBalloon';
   if(b.color?.toLowerCase()!=='#279bd2')return false;
   return id==='touch-balloon-color'?b.op==='ifColor':b.op==='ifColorPair'&&b.source?.toLowerCase()===catColors[cat.costume??'orange'];
  }});
  const sprite=scene.sprites[0];scene.tick(0);
  const positions=new Set([sprite?.x]);
  let quiet=true;
  for(let t=16;t<=320;t+=16){scene.tick(t);positions.add(sprite?.x);quiet&&=!sprite?.speech;}
  const walking=positions.has(5)&&positions.has(10);
  touching=true;
  let said=false;
  for(let t=336;t<=1000;t+=16){
   scene.tick(t);
   if(sprite?.speech){said=norm(sprite.speech).includes('لمسته')&&sprite.until-t===2000;break;}
  }
  touching=false;if(said)scene.tick(sprite.until);
  return assess([['القطة والبالون الأزرق',Boolean(cat&&balloon)],['تكرار الحركة خمس خطوات',walking],['يظهر الكلام ثانيتين عند الملامسة المطلوبة',quiet&&said&&!sprite.speech]]);
 }
 if(id==='color-bottles'||id==='color-bottles-pair'){
  const actors=[s,...(Array.isArray(s?.others)?s.others.slice(0,11):[])];
  const cat=actors.find(a=>['orange','orange-walk','slate','sand'].includes(a?.costume??'orange'));
  const colors=[['greenBottle','#70c657','اخضر'],['blueBottle','#459bc9','ازرق'],['purpleBottle','#7653aa','بنفسج']];
  const checks=[['عنوان المشروع وخلفية الضوء',norm(s?.title)==='لعبة الالوان'&&s?.scene==='light']];
  const walk=createMotionScene(cat?[{...cat,x:0,y:0}]:[]),frames=new Set();
  let moved=false;
  for(let t=0;t<=2000;t+=20){
   walk.tick(t);const sprite=walk.sprites[0];if(!sprite)break;
   frames.add(sprite.costume??cat.costume??'orange');moved||=sprite.x!==0||sprite.y!==0;
  }
  checks.push(['تتحرك القطة ويتغير مظهر المشي',moved&&frames.has('orange')&&frames.has('orange-walk')]);
  for(const [costume,color,label] of colors){
   checks.push(['وجود '+label,actors.some(a=>a?.costume===costume)]);
   let touched=false;const seen=[];
   const scene=createMotionScene(cat?[cat]:[],{sensing:(_s,_all,b)=>touched&&b.color?.toLowerCase()===color&&(id==='color-bottles'?b.op==='ifColor':b.op==='ifColorPair'&&b.source?.toLowerCase()==='#e69256')});
   scene.tick(0);const quiet=!scene.sprites[0]?.speech;
   touched=true;for(let t=20;t<2200;t+=20){scene.tick(t);seen.push(norm(scene.sprites[0]?.speech));}
   checks.push(['تعرف '+label+' عند الملامسة',quiet&&seen.some(text=>text.includes(label))]);
  }
  return assess(checks);
 }
 if(id==='gobo-talk'||id==='gobo-follow'){
  const scene=createMotionScene([{...s,x:0,y:0}]),actor=scene.sprites[0];
  scene.tick(0);
  const checks=[['اختيار Gobo',s?.costume==='gobo-a'],['تعليمات اللاعب لثانيتين',Boolean(actor.speech.trim())&&actor.until===2000]];
  if(id==='gobo-talk'){
   let switches=0,last='';const timings=[];
   for(let t=0;t<=4000;t+=20){
    scene.tick(t);
    const pose=actor.costume??s?.costume;
    if(pose!==last){
     if(['gobo-b','gobo-c'].includes(pose)){switches++;timings.push(t);}
     last=pose;
    }
   }
   checks.push(['تبديل مظهري الكلام مرتين',switches===4&&timings.slice(1).every((t,i)=>Math.abs(t-timings[i]-300)<=20)],['العودة إلى المظهر الأول',switches>0&&last==='gobo-a']);
  }else{
   scene.setPointer({x:100,y:100});scene.tick(2100);const far=actor.x===0&&actor.y===0;
   let follows=true;
   for(const x of [8,16,24]){scene.setPointer({x,y:3});scene.tick(2100+x*8);follows&&=actor.x===x&&actor.y===3;}
   checks.push(['يتوقف بعيدًا عن المؤشر',far],['يتبع موضع المؤشر عند ملامسته',follows]);
  }
  return assess(checks);
 }
 if(id==='pointer-dodge'){
  const scene=createMotionScene([{...s,x:0,y:0}],{random:()=>.9});scene.tick(0);
  const actor=scene.sprites[0],idle=actor.x===0&&actor.y===0;
  scene.setPointer({x:200,y:150});scene.tick(20);const away=actor.x===0&&actor.y===0;
  scene.setPointer({x:0,y:0});scene.tick(40);const moved=actor.x!==0||actor.y!==0;
  return assess([['النفق وكائن Gobo',s?.scene==='tunnel'&&s?.costume==='gobo-a'],['يبقى في مكانه دون ملامسة',idle&&away],['يتحرك عند ملامسة المؤشر',moved],['يكرر فحص الملامسة',s.blocks.some(b=>b.op==='forever'&&b.body?.some(c=>c.op==='ifTouch'&&c.target==='pointer'&&c.body?.some(d=>d.op==='goRandom')))]]);
 }
 if(id==='space-dialog'||id==='city-dialog'){
  const actors=[s,...(Array.isArray(s?.others)?s.others.slice(0,11):[])].filter(Boolean);
  const city=id==='city-dialog';
  const checks=[['خلفية المشهد والكائنان',s?.scene===(city?'night-city':'spaceship')&&actors.length===2&&['pico','nano'].every(key=>actors.some(a=>a.costume===key))]];
  const scene=createMotionScene(actors),spoke=new Set();let exchanged=false,previous='';
  for(let t=0;t<=30000;t+=100){
   scene.tick(t);for(const sprite of scene.sprites)if(sprite.speech.trim()){
    spoke.add(sprite.actor.costume);if(previous&&previous!==sprite.actor.costume)exchanged=true;previous=sprite.actor.costume;
   }
  }
  const signals=actors.flatMap(a=>a.blocks.filter(b=>b.op==='broadcast'||b.op==='broadcastWait').map(b=>({from:a,message:b.message})));
  if(city){
   const delivered=signals.filter(v=>actors.some(a=>a!==v.from&&a.blocks.some(b=>b.op==='receive'&&b.message===v.message)));
   checks.push(['رسالتان مختلفتان بين الكائنين',delivered.some(v=>delivered.some(w=>w.from!==v.from&&w.message!==v.message))]);
   const pico=scene.sprites.find(sprite=>sprite.actor.costume==='pico');
   checks.push(['حركة Pico عند التشغيل',Boolean(pico&&pico.x!==(pico.actor.x||0))]);
  }
  return assess([...checks,['بث واستقبال رسالة مشتركة',signals.some(v=>actors.some(a=>a!==v.from&&a.blocks.some(b=>b.op==='receive'&&b.message===v.message)))],['كلام الكائنين عند التشغيل',exchanged&&spoke.has('pico')&&spoke.has('nano')]]);
 }
 if(id==='catch-balls'){
  const actors=[s,...(Array.isArray(s?.others)?s.others.slice(0,11):[])];
  const checks=[['ثلاث كرات مختلفة',new Set(actors.map(a=>a.costume).filter(id=>['beachBall','baseball','basketBall'].includes(id))).size===3]];
  for(const [i,actor] of actors.slice(0,3).entries()){
   const trial=createMotionScene([actor]);trial.tick(0);const ball=trial.sprites[0],x=ball.x,y=ball.y;trial.tick(320);
   const moving=ball.x!==x||ball.y!==y;trial.click(0,321);trial.tick(321);const stopX=ball.x,stopY=ball.y,said=norm(ball.speech).includes('الكره')||norm(ball.speech).includes('الكرة');trial.tick(1500);
   checks.push(['حركة مستمرة وارتداد الكرة '+(i+1),moving&&actor.blocks.some(b=>b.op==='forever'&&b.body?.some(v=>v.op==='edge'))],['اصطياد الكرة '+(i+1),moving&&said&&ball.x===stopX&&ball.y===stopY]);
  }
  return assess(checks);
 }
 if(id==='arrow-cat'){
  const directions=[['ArrowUp',0,-1,'اعلى'],['ArrowDown',0,1,'اسفل']];
  const plan=s?.plan,checks=[planSteps(plan,2)];
  const drawn=plan && validPlan(plan);
  for(const name of ['اعلى','اسفل']){
   const describes=t=>norm(t).includes(name);
   const path=drawn&&plan.edges.some(e=>{
    const from=plan.nodes.find(n=>n.id===e.from),to=plan.nodes.find(n=>n.id===e.to);
    return from!==to && from.text.trim() && to.text.trim() && (describes(from.text)||describes(to.text));
   });
   checks.push(['مسار مرسوم للسهم '+name,Boolean(path)]);
  }
  for(const [key,dx,dy,name] of directions){
   const r=run({...s,x:0,y:0},'scratch',[],key);
   checks.push(['حركة '+name,r.valid&&(dx?r.x*dx>0&&near(r.y,0):r.y*dy>0&&near(r.x,0))],['قول الاتجاه '+name,r.valid&&r.trace.some(e=>e.op==='say'&&norm(e.text).includes(name))]);
  }return assess(checks);
 }
 if(id==='balloon-colors'){
  const actors=[s,...(Array.isArray(s?.others)?s.others.slice(0,11):[])];
  const checks=[['خلفية الضوء',s?.scene==='light'],['إزالة القطة من المنصة',actors.length===3&&actors.every(a=>a?.costume?.endsWith('Balloon'))]];
  for(const [key,label] of [['blueBalloon','الأزرق'],['yellowBalloon','الأصفر'],['purpleBalloon','البنفسجي']]){
   const actor=actors.find(a=>a?.costume===key),start=run(actor,'scratch',[],'clicked');
   const responds=['أخضر','بنفسجي'].every(input=>{const r=run(actor,'scratch',[input],'clicked');return r.valid&&!r.pending&&r.trace.some(e=>e.op==='say'&&e.text.includes(input)&&e.text.length>input.length&&e.end-e.start===3000);});
   checks.push(['سؤال وإجابة البالون '+label,start.valid&&Boolean(start.pending?.text.trim())&&responds]);
  }return assess(checks);
 }
 if(id==='age-dialog'||id==='exam-result'){
  const event=id==='age-dialog'?'clicked':'flag',start=run(s,'scratch',[],event);
  const checks=[planSteps(s?.plan,id==='age-dialog'?2:3),['سؤال ينتظر إدخال المستخدم',start.valid&&Boolean(start.pending?.text.trim())]];
  const samples=id==='age-dialog'?[[11,'11'],[14,'14']]:[[49,'راسب'],[50,'ناجح'],[82,'ناجح']];
  for(const [input,expected] of samples){
   const replay=run(s,'scratch',[input],event),words=replay.trace.filter(e=>e.op==='say').map(e=>norm(e.text));
   const match=id==='age-dialog'?words.some(w=>w.includes(expected)&&w.length>expected.length):words.some(w=>w.includes(expected))&&!words.some(w=>w.includes(expected==='ناجح'?'راسب':'ناجح'));
   checks.push(['الاستجابة للقيمة '+input,replay.valid&&!replay.pending&&match]);
  }
  return assess(checks);
 }
 if(id==='aquarium'){
  const actors=[s,...(Array.isArray(s?.others)?s.others.slice(0,11):[])],paths=new Set(),checks=[['خلفية قاع البحر',s?.scene==='sea']];
  for(const [key,name] of [['fish','سمكة المهرج'],['jelly','قنديل البحر'],['puffer','السمكة المنتفخة']]){
   const actor=actors.find(x=>x?.costume===key),r=run(actor,'scratch');
   const frames=r.valid?r.frames.map(f=>[Math.round(f.x-r.origin.x),Math.round(f.y-r.origin.y),f.angle,f.time]):[];
   const moved=frames.some(([x,y])=>x||y);checks.push(['مقطع يحرك '+name,moved]);if(moved)paths.add(JSON.stringify(frames));
  }
  return assess([...checks,['حركة مختلفة لكل كائن',paths.size===3]]);
 }
 if(!result.valid&&!['space','football','farm-scene'].includes(id))return {score:0,feedback:result.error?'تجاوز المقطع حدود التشغيل أو يحتوي لبنة غير صالحة.':'ضع لبنة العلم في بداية المقطع.'};
 const moves=a.filter(e=>e.op==='move'),loops=a.filter(e=>e.op==='repeat'), lines=result.segments, speech=a.filter(e=>e.op==='say');
 const move=d=>moves.find(e=>e.n===d), say=t=>speech.find(e=>norm(e.text)===norm(t)), named=t=>norm(s?.title)===norm(t);
 const before=(x,y)=>x&&y&&a.indexOf(x)<a.indexOf(y);
 const count=(op,n)=>a.filter(e=>e.op===op).length===n;
 const centered=Number.isFinite(s?.x)&&Number.isFinite(s?.y)&&Math.abs(s.x)<=10&&Math.abs(s.y)<=10;
 const sound=a.find(e=>e.op==='sound');
 let checks=[];
 switch(id){
 case 'feeding-hen':{
  const changes=a.filter(e=>e.op==='costume'), waits=a.filter(e=>e.op==='wait');
  const poses=changes.length===20&&changes.every((e,i)=>e.costume===(i%2?'hen-d':'hen-c'));
  checks=[['خلفية المزرعة',s.scene==='farm'],['تكرار الحركة عشر مرات',loops.some(e=>e.n===10)&&poses],['ظهور الدجاجة بمظهريها',changes.some(e=>e.costume==='hen-c')&&changes.some(e=>e.costume==='hen-d')],['انتظار ٠٫٣ ثانية بين المظاهر',poses&&waits.length===20&&changes.every((e,i)=>waits[i].start===e.start&&near(waits[i].n,.3)&&(i===19||near(changes[i+1].start-e.start,300)))]];break;
 }
 case 'red-triangle-center':{
  const cross=(a,b,p)=>(b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x);
  const vertices=lines.map(l=>l.from);
  const closed=lines.length===3&&lines.every((l,i)=>Math.hypot(l.to.x-vertices[(i+1)%3].x,l.to.y-vertices[(i+1)%3].y)<1);
  const area=closed?Math.abs(cross(vertices[0],vertices[1],vertices[2]))/2:0;
  function inside(p){if(!area)return false;const sides=vertices.map((v,i)=>cross(v,vertices[(i+1)%3],p));return sides.every(v=>v>1)||sides.every(v=>v< -1);}
  checks=[['مثلث مغلق يتسع للقطة',area>=900],['رسم الأضلاع بالأحمر',closed&&lines.every(l=>l.color<4||l.color>96)],['وقوف القطة داخل المثلث',inside({x:result.x,y:result.y})],['تشغيل صوت داخل المثلث',a.some(e=>e.op==='sound'&&inside(e))]];break;
 }
 case 'farm-scene':checks=[['خلفية المزرعة',s?.scene==='farm'],['اسم المشروع',named('مزرعتي')]];break;
 case 'fix-square':{
  const path=moves.map(e=>({from:{x:e.x,y:e.y},to:{x:e.toX,y:e.toY}}));
  checks=[['تكرار الحركة أربع مرات',loops.some(e=>e.n===4)&&moves.length===4],['طول كل ضلع ١٠٠ خطوة',moves.length===4&&moves.every(e=>e.n===100)],['مسار مربع مغلق',polygon(path,4)]];
  break;
 }
 case 'space':case 'football':{const space=id==='space';checks=[['الخلفية',s?.scene===id],['موضع القطة',space?centered:s?.x<-100],['اسم المشروع',named(space?'الفضاء':'كرة القدم')]];break;}
 case 'speak':{const e=say('مرحبا بكم في سكراتش');checks=[['نص الترحيب',!!e],['المدة خمس ثوانٍ',e&&near(e.end-e.start,5000)]];break;}
 case 'bird':checks=[['الحركة ٣٠ خطوة',!!move(30)],['نص الفقاعة',!!say('لنستمع لصوت العصفور')],['تشغيل صوت العصفور',a.some(e=>e.sound==='bird')]];break;
 case 'greet':checks=[['نص التحية',!!say('السلام عليكم')],['الحركة ٣٠ خطوة',!!move(30)],['التحية قبل الحركة',before(say('السلام عليكم'),move(30))]];break;
 case 'turn':{const turn=a.find(e=>e.op==='cw'&&e.n===40);checks=[['٤٠ درجة مع عقارب الساعة',!!turn],['نص الفقاعة',!!say('أنا أستدير')],['الكلام بعد الدوران',before(turn,say('أنا أستدير'))]];break;}
 case 'picnic':checks=[['الدعوة للنزهة',!!say('لنقم بنزهة')],['صوت ثم حركة ٢٠٠ خطوة',before(sound,move(200))],['تسلسل القصة',before(say('لنقم بنزهة'),sound)]];break;
 case 'loop':checks=[['تكرار عشر مرات',loops.some(e=>e.n===10)],['عشر حركات من خمس خطوات',moves.length===10&&moves.every(e=>e.n===5)]];break;
 case 'edge-count':{
  const expected=Math.ceil((235-result.origin.x)/5);
  const steps=moves.length>0&&moves.every(e=>e.n===5);
  checks=[['تكرار حركة من خمس خطوات',steps&&loops.length===1&&loops[0].n===moves.length],['الوصول إلى الحافة',steps&&moves.at(-1).toX===235],['التوقف عند أول وصول',steps&&moves.length===expected&&moves.at(-1).toX===235&&moves.every(e=>e.x<235)]];
  break;
 }
 case 'walk':checks=[['اسم المشروع',named('قطة تمشي')],['الخلفية والموضع',s.scene==='grass'&&s.x<-100],['تكرار خمس مرات',loops.some(e=>e.n===5)],['حركة وكلام في كل دورة',alternates(a,['move','say'],5)]];break;
 case 'turns':checks=[['اسم المشروع',named('كيفية الاستدارة')],['تكرار ست مرات',loops.some(e=>e.n===6)],['ترتيب الكلام والاستدارات',alternates(a,['say','cw','say','ccw'],6)&&speech.every((e,i)=>norm(e.text)===norm(i%2?'سأستدير إلى اليسار':'سأستدير إلى اليمين'))]];break;
 case 'line':checks=[['رسم بالقلم',lines.length>0],['خط واحد طوله ١٥٠',lines.length===1&&near(Math.hypot(lines[0].to.x-lines[0].from.x,lines[0].to.y-lines[0].from.y),150)]];break;
 case 'square':case 'triangle':{const n=id==='square'?4:3;checks=[['استخدام التكرار المناسب',loops.some(e=>e.n===n)],['عدد الأضلاع المرسومة',lines.length===n],['تساوي الأضلاع والزوايا وإغلاق الشكل',polygon(lines,n)],...(n===4?[['طول الضلع ١٠٠',lines.length===4&&lines.every(l=>near(Math.hypot(l.to.x-l.from.x,l.to.y-l.from.y),100))]]:[])];break;}
 case 'circle':checks=[['٣٦ حركة متساوية',moves.length===36&&moves.every(e=>e.n>0&&e.n===moves[0].n)],['استدارات من ١٠ درجات',a.filter(e=>['cw','ccw'].includes(e.op)&&Math.abs(e.n)===10).length===36],['دائرة مغلقة',polygon(lines,36)]];break;
 case 'dashed':{const paths=moves.map(e=>({from:{x:e.x,y:e.y},to:{x:e.toX,y:e.toY},angle:e.angle}));const sides=[];for(const p of paths){const prev=sides.at(-1);if(prev&&near(prev.angle,p.angle))prev.to=p.to;else sides.push({...p});}
 const dotted=sides.map(p=>moves.filter(e=>near(e.angle,p.angle))).every(side=>{const ink=side.filter(e=>lines.some(l=>near(l.from.x,e.x)&&near(l.from.y,e.y)&&near(l.to.x,e.toX)&&near(l.to.y,e.toY)));return ink.length>=2&&ink.length<side.length;});checks=[['لون أصفر',lines.length&&lines.every(l=>l.color>=12&&l.color<=19)],['فراغات داخل كل ضلع',sides.length===3&&dotted],['مسار بشكل مثلث',polygon(sides,3)]];break;}
 case 'review-dashes':{
  const lengths=lines.map(l=>Math.hypot(l.to.x-l.from.x,l.to.y-l.from.y));
  const spaced=lines.slice(1).every((l,i)=>near(l.from.x-lines[i].to.x,30)&&near(l.from.y,lines[i].to.y));
  checks=[['مسح المنصة قبل الرسم',a.some(e=>e.op==='erase'&&e.start<=(lines[0]?.start??-1))],['قلم بنفسجي بحجم ٢',lines.length>0&&lines.every(l=>l.color>=70&&l.color<=85&&l.width===2)],['خمس شرطات أفقية طول كل منها ٣٠',lines.length===5&&lengths.every(n=>near(n,30))&&lines.every(l=>near(l.to.x-l.from.x,30)&&near(l.to.y,l.from.y))],['فراغات متساوية من ٣٠ خطوة',lines.length===5&&spaced],['تكرار خمس دورات كاملة',loops.some(e=>e.n===5)&&moves.length===10&&moves.every(e=>e.n===30)]];
  break;
 }
 case 'basketball':checks=[['ملعب السلة والبدء من المنتصف',s.scene==='basketball'&&centered],['عشرون حركة من عشر خطوات',loops.length&&moves.length===20&&moves.every(e=>e.n===10)],['خط متقطع',lines.length===10&&moves.length===20&&moves.every((e,i)=>lines.some(l=>near(l.from.x,e.x)&&near(l.from.y,e.y))=== (i%2===0))],['ارتداد الكرة أثناء التسلسل',a.some(e=>e.sound==='bounce'&&moves.some(m=>m.start<=e.start)&&moves.some(m=>m.start>=e.start))]];break;
 default:return {score:0,feedback:'نشاط غير معروف.'};
 }
 return assess(checks);
}
function alternates(trace,pattern,n){
 const seq=trace.filter(e=>pattern.includes(e.op));
 return seq.length===pattern.length*n&&seq.every((e,i)=>e.op===pattern[i%pattern.length]);
}
