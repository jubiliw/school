const n=(key,label,value,min,max)=>({key,label,value,min,max,type:'number'});
const choice=(key,label,value,options)=>({key,label,value,options,type:'select'});
const movement=n('n','خطوة',10,-480,480), degree=n('n','درجة',15,0,360), time=n('seconds','ثانية',2,.1,60);
const distance=n('distance','المسافة (سم)',20,0,350), speed=n('speed','السرعة %',30,0,100);
const direction=choice('direction','الاتجاه','forward',[['forward','إلى الأمام'],['back','إلى الخلف']]);
export const sounds=[['bird','العصفور'],['bounce','ارتداد الكرة'],['door','صرير الباب'],['cat','مواء']];
export const poses=[['flying-bird','طائر محلّق'],['tree-obstacle','شجرة'],['gobo-a','Gobo · ساكن'],['gobo-b','Gobo · يتحدث'],['gobo-c','Gobo · يغلق فمه'],['diver','غواص'],['key-blue','مفتاح ذهبي'],['key-tilt','مفتاح مائل'],['fish-swim','سمكة تسبح'],['jelly-pulse','قنديل متحرك'],['rocket-a','مركبة صاعدة'],['rocket-b','مركبة هابطة'],['cloud-a','سحابة أولى'],['cloud-b','سحابة ثانية'],['building-a','برج'],['building-b','مبنى'],['star','نجمة'],['egg','بيضة'],['bowl','وعاء'],['glove','قفاز'],['ball-a','كرة ملتقطة · Ball-a'],['cat2','قطة المطاردة · Cat2'],['mouse1','فأر · Mouse1'],['greenButton','زر أخضر · Button'],['orange','قطة برتقالية'],['orange-walk','قطة برتقالية · خطوة ثانية'],['slate','قطة رمادية'],['sand','قطة رملية'],['hen-c','دجاجة · hen-c'],['hen-d','دجاجة · hen-d'],['fish','سمكة المهرج'],['puffer','السمكة المنتفخة'],['jelly','قنديل البحر'],['giga-a','Giga · فم مغلق'],['giga-b','Giga · فم مفتوح'],['ben-a','Ben · يجري'],['ben-b','Ben · يركل'],['soccer','كرة القدم'],['greenBottle','زجاجة خضراء'],['blueBottle','زجاجة زرقاء'],['purpleBottle','زجاجة بنفسجية'],['pico','Pico · رائد الفضاء'],['nano','Nano · الرفيق'],['beachBall','كرة شاطئ'],['baseball','كرة بيسبول'],['basketBall','كرة سلة'],['blueBalloon','بالون أزرق'],['yellowBalloon','بالون أصفر'],['purpleBalloon','بالون بنفسجي']];
const contactOptions=[['mouse-down','زر الفأرة مضغوط'],['pointer','ملامسة مؤشر الفأرة'],['edge','ملامسة الحافة'],['sprite','ملامسة كائن آخر'],[' ','ضغط المسافة'],['ArrowRight','ضغط السهم الأيمن'],['ArrowUp','ضغط السهم العلوي'],['ArrowLeft','ضغط السهم الأيسر'],['ArrowDown','ضغط السهم السفلي'],...poses.map(([id,name])=>['touch:'+id,'ملامسة '+name])];
const logicFields=[choice('left','الشرط الأول',' ',contactOptions),choice('operator','المعامل','and',[['and','و'],['or','أو'],['not','ليس الشرط الأول'],['one','الشرط الأول فقط']]),choice('right','الشرط الثاني','ArrowRight',contactOptions)];
export const scratchTools=[
 ['ifCondition','التحكم','إذا تحقق الشرط',...logicFields],
 ['ifElseCondition','التحكم','إذا تحقق الشرط … وإلا',...logicFields],
 ['untilVar','التحكم','كرّر حتى قيمة المتغير',{key:'name',type:'text',label:'اسم المتغير',value:'points'},n('value','تساوي',0,-99999,99999)],
 ['waitCondition','التحكم','انتظر حتى',...logicFields],
 ['untilCondition','التحكم','كرّر حتى',...logicFields],
 ['classifyImages','تعلم الآلة','صنّف صور الاختبار باستخدام النموذج'],
 ['classBucket','تعلم الآلة','اجمع صور الفئة في مجموعة',{key:'label',label:'اسم الفئة',type:'text',value:'Cars'}],
 ['classCount','تعلم الآلة','اعرض عدد صور المجموعة',{key:'label',label:'اسم الفئة',type:'text',value:'Cars'}],
 ['flag','الأحداث','عند نقر العلم'],
 ...[['receive','عندما أتلقى'],['broadcast','بث'],['broadcastWait','بث وانتظر']].map(([op,label])=>[op,'الأحداث',label,{key:'message',label:'اسم الرسالة',type:'text',value:'رسالة 1'}]),
 ['key','الأحداث','عند ضغط مفتاح',choice('key','المفتاح','ArrowUp',[['r','R'],['b','B'],[' ','المسافة'],['ArrowUp','السهم الأعلى'],['ArrowDown','السهم الأسفل'],['ArrowRight','السهم الأيمن'],['ArrowLeft','السهم الأيسر']])],
 ['point','الحركة','اتجه نحو الاتجاه',n('direction','درجة',90,-180,180)],['edge','الحركة','ارتد إذا كنت عند الحافة'],
 ['gotoXY','الحركة','اذهب إلى الموضع',n('x','س',0,-240,240),n('y','ص',0,-180,180)],
 ['glideXY','الحركة','انزلق إلى الموضع',time,n('x','س',0,-240,240),n('y','ص',0,-180,180)],
 ...[['setX','اجعل س مساويًا'],['setY','اجعل ص مساويًا'],['changeX','غيّر س بمقدار'],['changeY','غيّر ص بمقدار']].map(([op,label])=>[op,'الحركة',label,n('n','القيمة',10,-480,480)]),
 ['sayPosition','الهيئة','قل موضع الكائن',choice('axis','الإحداثي','x',[['x','س'],['y','ص']]),time],
 ['move','الحركة','تحرّك',movement],['cw','الحركة','استدر يمينًا',degree],['ccw','الحركة','استدر يسارًا',degree],
 ['clicked','الأحداث','عند نقر هذا الكائن'],
 ['ifColor','الاستشعار','إذا كان ملامسًا للون',{key:'color',label:'اللون',type:'color',value:'#70c657'}],
 ['ifColorElse','الاستشعار','إذا كان ملامسًا للون … وإلا',{key:'color',label:'اللون',type:'color',value:'#70c657'}],
 ['ifColorPair','الاستشعار','إذا كان اللون ملامسًا للون',{key:'source',label:'لون الكائن',type:'color',value:'#e69256'},{key:'color',label:'اللون الآخر',type:'color',value:'#70c657'}],
 ['ifTouch','الاستشعار','إذا كان ملامسًا',choice('target','الهدف','pointer',[['pointer','مؤشر الفأرة'],['edge','الحافة'],['sprite','كائن آخر'],...poses.map(([id,title])=>[id,title])])],
 ['goPointer','الحركة','اذهب إلى مؤشر الفأرة'],['goRandom','الحركة','اذهب إلى موضع عشوائي'],
 ['ask','الاستشعار','اسأل وانتظر',{key:'text',type:'text',label:'السؤال',value:'كم عمرك؟'}],
 ['reply','الهيئة','قل إجابة مع نص',{key:'prefix',type:'text',label:'قبل الإجابة',value:'عمرك '},{key:'suffix',type:'text',label:'بعد الإجابة',value:' سنة'},time],
 ['compareValues','التحكم','إذا تحققت مقارنة عددية … وإلا',{key:'left',type:'text',label:'الطرف الأول',value:'x'},choice('comparison','المقارنة','gt',[['gt','أكبر من'],['lt','أقل من'],['eq','يساوي'],['gte','أكبر من أو يساوي'],['lte','أقل من أو يساوي']]),{key:'right',type:'text',label:'الطرف الثاني',value:'y'}],
 ['untilComparison','التحكم','كرّر حتى تتحقق مقارنة عددية',{key:'left',type:'text',label:'الطرف الأول',value:'x'},choice('comparison','المقارنة','gt',[['gt','أكبر من'],['lt','أقل من'],['eq','يساوي'],['gte','أكبر من أو يساوي'],['lte','أقل من أو يساوي']]),{key:'right',type:'text',label:'الطرف الثاني',value:'y'}],
 ['ifElseText','التحكم','إذا كانت الإجابة تساوي … وإلا',{key:'text',type:'text',label:'قيمة الإجابة',value:'يمين'}],
 ['ifTextAnswer','التحكم','إذا كانت الإجابة تساوي النص',{key:'text',type:'text',label:'النص',value:'أزرق'}],
 ['ifAnswer','التحكم','إذا كانت الإجابة',choice('comparison','المقارنة','lt',[['lt','أقل من'],['eq','تساوي'],['gt','أكبر من']]),n('value','القيمة',50,-99999,99999)],
 ['nextCostume','الهيئة','المظهر التالي'],['hide','الهيئة','اختفِ'],['show','الهيئة','اظهر'],
 ['costume','الهيئة','غيّر المظهر إلى',choice('costume','المظهر','hen-c',poses)],
 ['say','الهيئة','قل',{key:'text',type:'text',label:'النص',value:'مرحبًا!'},time],
 ['sound','الصوت','شغّل الصوت حتى انتهائه',choice('sound','الصوت','bird',sounds)],
 ['setVar','المتغيرات','اجعل قيمة المتغير',{key:'name',type:'text',label:'اسم المتغير',value:'x'},{key:'operand',type:'text',label:'عدد أو اسم متغير أو الإجابة',value:'0'}],
 ['changeVar','المتغيرات','غيّر المتغير بمقدار',{key:'name',type:'text',label:'اسم المتغير',value:'counter'},{key:'operand',type:'text',label:'المقدار',value:'1'}],
 ['calculate','العمليات','خزّن نتيجة العملية',{key:'name',type:'text',label:'المتغير',value:'sum'},{key:'left',type:'text',label:'الحد الأول',value:'x'},choice('operator','العملية','+',[['+','جمع'],['-','طرح'],['*','ضرب'],['/','قسمة']]),{key:'right',type:'text',label:'الحد الثاني',value:'y'}],
 ['sayVar','الهيئة','قل قيمة المتغير',{key:'name',type:'text',label:'اسم المتغير',value:'sum'},time],
 ['untilKey','التحكم','كرّر حتى ضغط المفتاح',choice('key','المفتاح',' ',[[' ','المسافة'],['s','s'],['m','m'],['w','w'],['any','أي مفتاح'],['ArrowUp','السهم الأعلى'],['ArrowDown','السهم الأسفل'],['ArrowLeft','السهم الأيسر'],['ArrowRight','السهم الأيمن']])],
 ['forever','التحكم','كرّر باستمرار'],['stopAll','التحكم','أوقف الكل'],['stopOther','التحكم','أوقف المقاطع الأخرى في الكائن'],
 ['repeat','التحكم','كرّر',n('n','مرة',10,0,200)],['wait','التحكم','انتظر',n('n','ثانية',1,0,60)],
 ['down','القلم','أنزل القلم'],['up','القلم','ارفع القلم'],['erase','القلم','امسح الكل'],['stamp','القلم','اطبع'],
 ['color','القلم','اجعل لون القلم',n('n','من ٠ إلى ١٠٠',60,0,100)],['colorBy','القلم','غيّر اللون بمقدار',n('n','مقدار التغيير',10,-100,100)],
 ['size','القلم','اجعل حجم القلم',n('n','السُمك',1,1,80)],['sizeBy','القلم','غيّر حجم القلم',n('n','التغيير',1,-80,80)]
];
const surfaceColor=choice('target','السطح','#00ff00',[['#00ff00','أخضر'],['#ff0000','أحمر'],['#ffff00','أصفر'],['#ffffff','أبيض'],['#808080','رمادي'],['#000000','أسود'],['#a52a2a','بني']]);
export const robotTools=[
 ['monitor','التحكم','كرر مراقبة المشهد · معاينة ٢٠ ثانية'],
 ['ifRange','التحكم','إذا كانت المسافة أقل من أو تساوي',n('limit','سم',25,1,200)],
 ['ifRangeAtLeast','التحكم','إذا كانت المسافة أكبر من أو تساوي · وإلا',n('limit','سم',10,1,200)],
 ['ifSurface','التحكم','إذا كان لون السطح · وإلا',surfaceColor],
 ['evLight','الحدث','ضوء الروبوت',choice('lamp','اللون','green',[['green','أخضر'],['orange','برتقالي'],['red','أحمر']]),choice('mode','النمط','flash',[['flash','وميض'],['on','مستمر']])],

 ['motorsOn','الحدث','قيادة مستمرة · Drive',speed],
 ['waitRange','المستشعرات','انتظر حتى · مسافة أقل من',n('limit','المسافة (سم)',20,1,200)],
 ['waitRangeAtMost','المستشعرات','انتظر حتى · مسافة أقل من أو تساوي',n('limit','المسافة (سم)',30,1,200)],
 ['waitColor','المستشعرات','انتظر حتى · لون السطح',choice('target','اللون','#ff0000',[['#ff0000','أحمر'],['#ffff00','أصفر'],['#00ff00','أخضر'],['#0000ff','أزرق'],['#ffffff','أبيض']])],
 ['motorsOff','الحدث','إيقاف المحركات · Stop'],

 ['lcd','الحدث','عرض نص · show text',{key:'text',label:'النص',type:'text',value:'Hello'},n('column','العمود',0,0,17),n('row','السطر',0,0,7)],
 ['clearLCD','الحدث','مسح شاشة الروبوت'],
 ['pauseMs','التحكم','انتظر',n('ms','مللي ثانية',2000,1,60000)],
 ['drive','الحدث','قيادة · Drive',direction,speed,distance],
 ['tone','الصوت','تشغيل نغمة',n('hz','التردد Hz',300,20,10000),n('ms','المدة ms',100,1,5000)],
 ['repeat','التحكم','كرّر · repeat',n('n','مرة',2,0,100)],
 ['steer','الحدث','توجيه · Steer',direction,n('left','المحرك الأيسر %',50,0,100),n('right','المحرك الأيمن %',30,0,100),distance],
 ['turn','الحدث','استدارة · Turn',choice('direction','الاتجاه','right',[['right','يمين'],['left','يسار']]),speed,degree]
];
export const scenes={scratch:[['drawing','خلفيتي المرسومة'],['hen-maze','متاهة الدجاجة'],['tunnel','نفق اللعبة'],['blue-sky','سماء زرقاء'],['xy','شبكة الإحداثيات'],['rays','أشعة صفراء · Rays'],['plain','بيضاء'],['space','الفضاء'],['spaceship','سفينة الفضاء'],['night-city','مدينة ليلية · Night City'],['football','كرة القدم'],['basketball','ملعب السلة'],['grass','العشب'],['farm','المزرعة'],['sea','قاع البحر'],['light','ضوء · Light'],['castle','القلعة']],robot:[['parking','خريطة المواقف'],['grid','شبكة القياس'],['plain','لوحة الرسم']]};
export function newBlock(def){const block={op:def[0]};if(['monitor','ifRange','ifRangeAtLeast','ifSurface','ifCondition','untilVar','untilComparison','repeat','untilCondition','untilKey','ifAnswer','ifTextAnswer','forever','ifTouch','ifColor','ifColorPair'].includes(block.op))block.body=[];if(['ifElseCondition','ifColorElse','compareValues','ifElseText','ifSurface','ifRangeAtLeast'].includes(block.op)){block.body=[];block.otherwise=[];}for(const field of def.slice(3))block[field.key]=field.value;return block;}
