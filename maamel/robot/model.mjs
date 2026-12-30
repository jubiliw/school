import {gradeMaze} from './maze.mjs';
import {gradeRoad,roadScene,junctionMap,mapStart} from './road.mjs';
import {parkingChecks,parkingStart} from './parking.mjs';
import {patternChecks} from './patterns.mjs';
import {houseChecks} from './house.mjs';
import {sensors,defaultObjects} from './scene.mjs';
import {run,assess,near} from '../scratch/runtime.mjs';
export const tasks=[
 ['reopen-program','فتح نسخة الروبوت من برامجي',289,'أضف لبنة قيادة وحدد اتجاهها ومسافتها. اكتب اسمًا لبرنامجك واحفظه من تحرير في برامجي. افتح مشروعًا جديدًا ثم استعد النسخة من قائمة برامجي وتحقق من لبنة القيادة.'],
 ['obstacle-turn','الانعطاف عند العوائق',376,'ضع العوائق المثلثة والمستطيلة كما في خريطة الكتاب واعرض مسار الروبوت. اجعله يستدير يمينًا ٩٠ درجة عند اكتشاف عائق على مسافة ١٠ سم أو أقل.'],
 ['exit-maze','الخروج من المتاهة',377,'أنشئ متاهة بعوائق مستطيلة وفتحة في أعلاها. ضع مساحة حمراء داخل المتاهة وأخرى صفراء خارجها، ثم استخدم مستشعري المسافة واللون للخروج والتوقف على الأصفر.'],
 ['guard','مشروع الروبوت الحارس',378,'ارسم طريقًا حول المنزل واختر نقطة الانطلاق. تحرك بسرعة ٣٠٪ مع إضاءة خضراء، واستشعر الشخص في الطريق. أوقف المحركات وأضئ الأحمر عندما تصل المسافة إلى ١٠ سم أو أقل.'],
 ['stop-25','أكمل برنامج مستشعر المسافة',393,'أكمل شرط القالب: واصل القيادة بسرعة ٣٠٪ ما دامت المسافة ٢٥ سم أو أكثر، وإلا فأوقف المحركات.'],
 ['stop-green','أكمل برنامج مستشعر اللون',393,'اختر اللون الصحيح في لبنة الانتظار حتى تنتهي القيادة على المنطقة الخضراء بسرعة ٣٠٪.'],
 ['red-route','ترتيب برنامج الطريق إلى الأحمر',394,'قد للأمام بسرعة ٣٠٪ حتى يقرأ مستشعر المسافة ٣٠ سم أو أقل، ثم تقدّم ٢٠ سم بسرعة ٣٠٪ وانعطف يمينًا ٩٠ درجة بسرعة ٣٠٪. استأنف القيادة وانتظر اللون الأحمر.'],
 ['stop-red','ترتيب لبنات التوقف على الأحمر',394,'رتب لبنات الحركة والانتظار والتوقف لكي يتوقف الروبوت على الأحمر.'],
 ['avoid-wall','انعطاف الروبوت عند العائق',362,'تحرك نحو العائق. عند مسافة ٢٥ سم أو أقل أوقف المحرك وانتظر ١٠٠٠ مللي ثانية ثم استدر ١٨٠ درجة.'],
 ['signal-brown','التوقف على الأسود',375,'أضف مساحتين بنية وسوداء إلى الخريطة. برمج الحركة وإضاءة الضوء الأحمر على البني، ثم التوقف على الأسود.'],
 ['green-signal','إشارة مستشعر اللون',362,'برمج الروبوت للتحرك من النقطة A. اجعله يومض بالأخضر عند قراءة سطح أخضر وبالبرتقالي عند قراءة أي لون آخر.'],

 ['road-decisions','قرارات القيادة على الطريق',355,'كرّر القيادة بسرعة ٣٠٪. عند الأبيض انعطف يمينًا ٩٠ درجة بسرعة ١٠٪، وعند الأحمر توقف ثانية. عند عائق على مسافة ١٠ سم أو أقل انعطف يمينًا ١٨٠ درجة بسرعة ٣٠٪.'],
 ['junction-map','تشغيل برنامج الطريق على خريطة التقاطعات',374,'ابدأ من المربع الأخضر واختبر برنامج القيادة ص359 على خريطة التقاطعات. راقب الإشارة على الرمادي، والتوقف على الأحمر والانعطاف عند العوائق. يمكنك تغيير عناصر الخريطة وإعادة التشغيل.'],
 ['road-lights','إشارات الروبوت على الطريق',359,'نفّذ قرارات القيادة نفسها: انعطف يمينًا ٩٠ درجة على الأبيض بسرعة ١٠٪ وتوقف ثانية على الأحمر. قد بسرعة ٣٠٪ وانعطف يمينًا ١٨٠ درجة بسرعة ٣٠٪ عند مسافة ٢٠ سم أو أقل. أضئ الأخضر باستمرار على الرمادي واجعل الأحمر يومض خارجه.'],
 ['sense-15','اختبار مستشعر الموجات فوق الصوتية',339,'قد الروبوت للأمام بسرعة ٣٠٪ وانتظر حتى تصبح قراءة المسافة أقل من ١٥ سم. اعرض قراءات المستشعرات وقارن المسافة قبل الحركة وعند التوقف.'],
 ['sense-red','اختبار مستشعر اللون',342,'قد الروبوت للأمام بسرعة ٣٠٪ وانتظر حتى يقرأ اللون الأحمر. افتح قراءات المستشعرات وراقب تغيّر اللون على الشرائط.'],
 ['stop-before-rock','توقّف قبل العائق',347,'برمج الروبوت ليتقدم وينتظر حتى تصبح المسافة أمامه أقل من ٢٠ سم ثم أوقف المحركات. حرّك العائق وأعد اختبار البرنامج.'],
 ['stop-on-yellow','توقّف عند اللون الأصفر',347,'حرّك الروبوت للأمام حتى يكتشف المستشعر المساحة الصفراء ثم أوقفه.'],

 ['house-tree','مشروع المنزل والشجرة',409,'ارسم سقفًا مثلثًا وجدران المنزل، ثم الأرض وجذع الشجرة وتاجها الدائري بسرعة منخفضة. فعّل المسار واعرض قبل رسم كل جزء رسالته: السطح، المبنى، الأرض، جذع الشجرة، أوراق الشجرة. يعتمد فحص السرعة في المعمل حدًا تدريبيًا قدره ٤٠٪.'],
 ['hexagon-step-order','ترتيب تعليمات المضلع السداسي',403,'في القالب لبنات للحركة والاستدارة وحلقة فارغة. ضع الحركة داخل التكرار قبل الاستدارة: تقدّم مسافة ضلع، ثم استدر يمينًا 60 درجة. كرر الزوج ست مرات واختبر إغلاق المسار.'],
 ['hexagon-message-order','قارن برنامجي السداسي',404,'شغّل البرنامج الأول ولاحظ الرسالة وعدد النغمات. عدّله ليعرض «المضلع السداسي» مرة واحدة لمدة ثانيتين ثم يمسح الشاشة قبل الرسم. أبق الحركة في حلقة من ست دورات، وانقل النغمة إلى ما بعد نهاية الحلقة. شغّل النسخة الثانية وقارن النتيجة.'],
 ['square-right-diagonal','مسار المربع يمين نقطة البداية',406,'من الأصل استدر يسارًا 45 درجة، ثم كرر أربع مرات: تقدم 56.5 سم وانعطف يمينًا 90 درجة. استخدم سرعة 30٪ وراقب أي رسم في الصفحة يطابق المسار.'],
 ['opposite-wheel-arcs','مسار الدائرتين المتجاورتين',406,'من الأصل استدر يمينًا 90 درجة بسرعة 30٪. وجّه المحركين للأمام بسرعتي 75 و47 لمسافة 246 سم، ثم بدّل سرعتيهما للمسافة نفسها. شغّل البرنامج وقارن اتجاه المسار بالصورة.'],
 ['cube','رسم مكعب ورسائل شاشة EV3',400,'استدر ٣٠ درجة وارسم سداسيًا طول ضلعه ٤٠ سم. اعرض «اكتمل المضلع السداسي» لمدة ٢٠٠٠ مللي ثانية وامسح الشاشة. ارسم المعين بزاويتي ١٢٠ و٦٠، وأصدر النغمات وفق الشكل ثم اعرض «اكتمل المكعب».'],
 ['pentagon','الرسم الخماسي',405,'اعرض اسم المضلع الخماسي لمدة ٣٠٠٠ مللي ثانية. ارسم خمسة أضلاع طول كل منها ٣٠ سم، واستدر ٧٢ درجة وأصدر نغمة بعد كل انعطاف.'],
 ['octagon','الرسم الثماني',405,'اعرض اسم المضلع الثماني لمدة ٣٠٠٠ مللي ثانية. ارسم ثمانية أضلاع طول كل منها ٣٠ سم، واستدر ٤٥ درجة وأصدر نغمة بعد كل انعطاف.'],
 ['nearest-parking','قيادة الروبوت إلى أقرب موقف',380,'تقدم من بداية الطريق وانعطف عند التقاطع. اتبع الطريق إلى أقرب علامة P وتوقف داخل الموقف.'],
 ['small-rectangle','رسم المستطيل الصغير',381,'فعّل المسار وارسم بالتكرار مستطيل الصورة الأولى. استعن بتدريج المحاور لتقدير أبعاده بنحو ٧٠ في ٤٠ سم.'],
 ['large-rectangle','تكبير المستطيل',381,'استخدم لبنات التكرار نفسها وغيّر مسافتي القيادة لمضاعفة عرض المستطيل الصغير وارتفاعه، إلى نحو ١٤٠ في ٨٠ سم.'],
 ['house-blocks','ترتيب لبنات رسم منزل',382,'رتب حلقة المثلث، والاستدارة، وحلقة المستطيل لترسم سقفًا طول ضلعه ٤٠ سم وجدارين بطول ٨٠ سم. استعمل القيم والاتجاهات في مجموعات اللبنات المصورة.'],
 ['square-pattern','رسم نمط المربعات',407,'فعّل المسار وابدأ من الأصل. تحرّك يسارًا وارسم مربّعين ارتفاعهما وعرضهما ٢٠ سم فوق المحور، بين −٢٠ و−٤٠ ثم −٦٠ و−٨٠.'],
 ['triangle-pattern','رسم نمط المثلثات',407,'فعّل المسار وارسم أربعة مثلثات متتالية فوق المحور إلى يسار الأصل. طول القاعدة والارتفاع لكل مثلث ٢٠ سم كما في الصورة الثانية.'],
 ['diamond-path','رسم مربع مائل على المحاور',408,'ابدأ من نقطة الأصل وارسم المربع المائل إلى يسارها كما في الصورة الأولى، ثم أعد الروبوت إلى الأصل.'],
 ['diamond-circle','إحاطة المربع المائل بدائرة',408,'ارسم المربع المائل ثم أضف دائرة تمر برؤوسه الأربعة كما في الصورة الثانية. ابدأ من نقطة الأصل وعد إليها.'],
 ['wheel-circle','دائرة بسرعتين محددتين',367,'وجّه الروبوت للأمام بسرعة ٦٠ للمحرك الأيسر و٢٨ للأيمن. عدّل المسافة حتى يعود إلى البداية بعد دورة واحدة.'],
 ['loop-triangle','مثلث باستخدام التكرار',372,'كرّر التقدم ٨٠ سم والاستدارة يمينًا ١٢٠ درجة ثلاث مرات لرسم مثلث مغلق.'],
 ['loop-rectangle','مستطيل باستخدام التكرار',378,'كرّر مرتين: تقدم ١٠٠ سم، استدر يمينًا ٩٠ درجة، تقدم ٥٠ سم، ثم استدر يمينًا ٩٠ درجة.'],
 ['loop-hexagon','رسم الشكل السداسي',389,'كرّر التقدم ٤٠ سم والاستدارة يمينًا ٦٠ درجة ثم إصدار نغمة، حتى ترسم ستة أضلاع متساوية.'],
 ['return','الذهاب والعودة',287,'تحرك للأمام ١٠٠ سم بسرعة ٣٠، ثم عُد إلى موضع البداية بالسرعة والمسافة نفسيهما.'],
 ['backward-30','تحرّك للخلف',291,'ركّب لبنة القيادة للخلف بسرعة ٦٠٪ ولمسافة ٣٠ سم. شغّل المحاكاة وتحقق من موضع التوقف.'],
 ['draw-first-path','مسار التوجيه بعد خط طويل',296,'تقدم ١٠٠ سم بسرعة ٥٠، ثم وجّه للأمام مسافة ٦٠ سم بسرعة ١٠ للمحرك الأيسر و٥٠ للأيمن. قارن الأثر بصورة الكتاب.'],
 ['draw-angle-path','الاستدارة ثم الرجوع',296,'تقدم ٣٠ سم بسرعة ٥٠، واستدر يمينًا ٤٥ درجة بسرعة ٥٠، ثم ارجع ٣٠ سم بسرعة ٣٠. قارن الأثر بصورة الكتاب.'],
 ['draw-loop-path','التوجيه بين خطين',296,'تقدم ٣٠ سم بسرعة ٥٠، ثم وجّه للأمام مسافة ١٢٥ سم بسرعتي ٢٥ و٥٠ للمحركين الأيسر والأيمن. تقدم ٣٠ سم أخرى بسرعة ٥٠.'],
 ['compare-motors','قارن القيادة بالتوجيه',297,'اختبر الحركة المستقيمة ٢٠ سم بسرعة ٣٠، ثم التوجيه للأمام ٢٠ سم بسرعة ١٠ للمحرك الأيسر و٣٠ للأيمن. لاحظ كيف تتغير زاوية الروبوت.'],
 ['speed','غيّر سرعة الروبوت',291,'تقدّم ٥٠ سم بسرعة ٥٠، ثم تابع ٥٠ سم أخرى بسرعة ١٠٠.'],
 ['steering','منعطفا المسار',295,'تقدم ٨٠ سم بسرعة ٥٠. وجّه لمسافة ٦٨ سم بالسرعتين ١٠٠ و٤٠ للمحركين الأيسر والأيمن. تابع ٨٠ سم بسرعتين متساويتين ٥٠، ثم وجّه لمسافة ٥٠ سم بسرعتي ٦٥ و٢٠.'],
 ['circle','دائرة كاملة',298,'استخدم لبنة التوجيه بمحركين غير متساويين. عدّل المسافة حتى تغلق مسارًا دائريًا واحدًا.'],
 ['two-circles','دائرتان على خط',299,'تقدم على خط وارسم دائرتين مختلفتي الحجم بلبنتي توجيه، مع تقدم مستقيم بينهما ثم بعدهما.'],
 ['square','مشروع المربّع',300,'برمج أربع حركات مستقيمة متساوية وأربع استدارات يمينية قائمة، واختبر إغلاق المسار.']
].map(([id,title,page,instructions])=>({id,title,page,instructions}));
function starterBlocks(task){
 if(task==='hexagon-step-order')return [{op:'turn',direction:'right',n:60,speed:30},{op:'repeat',n:6,body:[]},{op:'drive',direction:'forward',speed:30,distance:40}];
 if(task==='hexagon-message-order')return [{op:'repeat',n:6,body:[
  {op:'lcd',text:'تقدم إلى الأمام وانعطف'},{op:'pauseMs',ms:2000},{op:'clearLCD'},
  {op:'drive',speed:30,distance:40,direction:'forward'},{op:'turn',speed:30,n:60,direction:'right'},{op:'tone',hz:300,ms:100}
 ]}];
 if(task==='stop-25')return [{op:'monitor',body:[{op:'ifRangeAtLeast',limit:10,body:[{op:'motorsOn',speed:30}],otherwise:[{op:'motorsOff'}]}]}];
 if(task==='stop-green')return [{op:'motorsOn',speed:30},{op:'waitColor',target:'#ff0000'}];
 return [];
}
export const initial=(task)=>task==='junction-map'?{v:1,title:'خريطة التقاطعات',...mapStart,scene:'grid',objects:junctionMap(),blocks:[]}:task==='nearest-parking'?{v:1,title:'طريق المواقف',...parkingStart,scene:'parking',objects:[],blocks:[]}:({v:1,title:'برنامج الروبوت',x:0,y:0,scene:'grid',objects:task==='red-route'?[{shape:'box',x:110,y:0,color:'#40aeba'},{shape:'area',x:73,y:80,color:'#ff0000'}]:['road-decisions','road-lights'].includes(task)?roadScene():['sense-15','stop-25','stop-before-rock','avoid-wall'].includes(task)?[{shape:'disc',x:130,y:0,color:'#706651'}]:['sense-red','stop-green','stop-red','stop-on-yellow','green-signal'].includes(task)?['#0000ff','#ffff00','#00ff00','#ff0000'].map((color,i)=>({shape:'area',x:32+36*i,y:0,color})):defaultObjects(),blocks:starterBlocks(task)});
export function grade(s,id){
 if(id==='reopen-program'){
  const saved=s.programs?.find(p=>p.title===s.title.trim()&&p.blocks.some(b=>b.op==='drive'&&b.distance>0));
  return assess([['تسمية نسخة تحتوي على أمر قيادة وحفظها',!!saved],['فتح النسخة واستعادة المقطع',!!saved&&s.lastOpened===saved.title&&JSON.stringify(s.blocks)===JSON.stringify(saved.blocks)]]);
 }
 if(id==='junction-map')return gradeRoad(s,true,true);
 if(id==='road-decisions'||id==='road-lights')return gradeRoad(s,id==='road-lights');
 const r=run(s,'robot'),tr=r.trace.filter(e=>['drive','turn','steer'].includes(e.op));
 if(id==='exit-maze')return gradeMaze(s,r);
 if(id==='guard'||id==='obstacle-turn'){
  const guard=id==='guard',checks=r.trace.filter(e=>e.op==='ifRange'&&e.condition&&e.limit===10);
  const after=(op,predicate)=>checks.some(c=>r.trace.some(e=>e.op===op&&e.start>=c.start&&e.end<=c.end&&predicate(e)));
  if(!guard)return assess([['تحديد العوائق المطلوبة',s.objects?.some(o=>o.shape==='triangle')&&s.objects?.filter(o=>o.shape==='box').length>=2],['إظهار المسار',s.trail===true],['حركة باتجاه العائق',r.frames.some(f=>Math.hypot(f.x-r.origin.x,f.y-r.origin.y)>1)],['استدارة عند الاكتشاف',r.valid&&after('turn',e=>near(e.toAngle-e.angle,90))]]);
  return assess([['وجود طريق وعائق',s.objects?.some(o=>o.shape==='area')&&s.objects?.some(o=>!o.shape.startsWith('area'))],['الحركة بسرعة ٣٠',r.trace.some(e=>e.op==='motorsOn'&&e.speed===30)&&r.frames.length>0],['الضوء الأخضر أثناء الجولة',r.trace.some(e=>e.op==='evLight'&&e.lamp==='green'&&e.start<(checks[0]?.start??0))],['التوقف عند الشخص',r.valid&&after('motorsOff',e=>e.x===r.x&&e.y===r.y)],['ضوء الإنذار',after('evLight',e=>e.lamp==='red')]]);
 }
 if(id==='avoid-wall'){
  const passes=r.trace.filter(e=>e.op==='ifRange'&&e.condition);
  const reaction=passes.find(e=>{const events=r.trace.filter(t=>t.start>=e.start&&t.end<=e.end);const stop=events.find(t=>t.op==='motorsOff'),wait=events.find(t=>t.op==='pauseMs'&&t.end-t.start===1000);return stop&&wait&&stop.start<=wait.start&&events.some(t=>t.op==='turn'&&near(Math.abs(t.toAngle-t.angle),180)&&t.start>=wait.end);});
  return assess([['تقدم نحو العائق',r.frames.some(f=>f.x>r.origin.x)],['قرار عند ٢٥ سم',passes.some(e=>e.limit===25)],['توقف وانتظار ثم انعطاف عند الاكتشاف',!!reaction],['تنفيذ سليم',r.valid&&!!reaction&&passes.some(e=>e.limit===25)]]);
 }
 if(id==='signal-brown'){
  const here=e=>sensors(s.objects,e).color.toLowerCase(),lit=r.trace.find(e=>e.op==='evLight'&&e.lamp==='red'&&here(e)==='#a52a2a');
  const stop=r.trace.find(e=>e.op==='motorsOff'&&here(e)==='#000000'&&lit&&e.start>=lit.start);
  return assess([['مساحة بنية وأخرى سوداء', ['#a52a2a','#000000'].every(c=>s.objects?.some(o=>o.shape?.startsWith('area')&&o.color.toLowerCase()===c))],['إضاءة حمراء على البني',!!lit],['توقف على الأسود بعد المرور بالبني',r.valid&&!!stop&&near(stop.x,r.x)&&near(stop.y,r.y)]]);
 }
 if(id==='green-signal'){
  const lights=r.trace.filter(e=>e.op==='evLight'),onGreen=e=>sensors(s.objects,e).color.toLowerCase()==='#00ff00';
  return assess([['تحرك الروبوت',r.valid&&r.frames.length>0],['وميض أخضر على الأخضر',lights.some(e=>onGreen(e)&&e.lamp==='green'&&e.mode==='flash')],['وميض برتقالي في غير ذلك',lights.some(e=>!onGreen(e)&&e.lamp==='orange'&&e.mode==='flash')],['متابعة اللون أثناء الحركة',r.valid&&lights.some(onGreen)&&lights.some(e=>!onGreen(e))&&lights.every(e=>e.mode==='flash'&&e.lamp===(onGreen(e)?'green':'orange'))]]);
 }
 if(id==='red-route'){
  const ops=r.trace.filter(e=>e.op!=='motorsOff');
  const [drive,range,advance,turn,again,color]=ops;
  const forward=e=>e?.op==='motorsOn'&&e.speed===30;
  const sensed=range?.op==='waitRangeAtMost'&&range.limit===30&&range.reached&&!range.startedAtTarget;
  return assess([['حركة أولى بسرعة ٣٠٪',forward(drive)],['استشعار مسافة ٣٠ سم أو أقل',sensed],['التقدم عشرين سنتيمترًا',advance?.op==='drive'&&advance.direction==='forward'&&advance.distance===20&&advance.left===30],['استدارة يمينًا ٩٠ درجة',turn?.op==='turn'&&turn.direction==='right'&&turn.n===90&&turn.speed===30],['استئناف القيادة بسرعة ٣٠٪',forward(again)],['انتهاء المسار على الأحمر',ops.length===6&&color?.op==='waitColor'&&color.target==='#ff0000'&&color.reached&&!color.startedAtTarget&&r.valid&&r.x===color.toX&&r.y===color.toY]]);
 }
 if(id==='stop-25'&&r.trace.some(e=>e.op==='ifRangeAtLeast')){
  const checks=r.trace.filter(e=>e.op==='ifRangeAtLeast'&&e.limit===25);
  const motors=r.trace.filter(e=>e.op==='motorsOn'||e.op==='motorsOff');
  const last=motors.at(-1),range=sensors(s.objects,r).range;
  return assess([['تكرار فحص المسافة',checks.length>1],['قيادة بسرعة ٣٠٪ قبل العائق',checks.some(e=>e.condition)&&motors.some(e=>e.op==='motorsOn'&&e.speed===30)&&r.frames.length>0],['التوقف تحت ٢٥ سم',r.valid&&checks.some(e=>!e.condition)&&last?.op==='motorsOff'&&range!==null&&range<25&&range>0]]);
 }
 if(['sense-15','sense-red','stop-green'].includes(id)){
  const distance=id==='sense-15';
  const index=r.trace.findIndex(e=>e.op===(distance?'waitRange':'waitColor'));
  const wait=r.trace[index];
  const drive=r.trace.slice(0,Math.max(0,index)).filter(e=>e.op==='motorsOn'||e.op==='motorsOff').at(-1);
  const target=distance?wait?.limit===15:wait?.target===(id==='stop-green'?'#00ff00':'#ff0000');
  return assess([['القيادة للأمام بسرعة ٣٠٪',drive?.op==='motorsOn'&&drive.speed===30],['ضبط شرط المستشعر',target],['بلوغ الهدف أثناء القيادة',target&&r.valid&&wait.reached&&!wait.startedAtTarget&&Math.hypot(wait.toX-wait.x,wait.toY-wait.y)>0&&r.x===wait.toX&&r.y===wait.toY]]);
 }
 if(['stop-25','stop-red','stop-before-rock','stop-on-yellow'].includes(id)){
  const range=['stop-25','stop-before-rock'].includes(id),op=range?'waitRange':'waitColor',idx=r.trace.findIndex(e=>e.op===op),e=r.trace[idx];
  return assess([['قيادة مستمرة قبل الانتظار',idx>0&&r.trace.slice(0,idx).some(b=>b.op==='motorsOn')],['ضبط شرط المستشعر',!!e&&(range?e.limit===(id==='stop-25'?25:20):e.target===({'stop-red':'#ff0000','stop-green':'#00ff00','stop-on-yellow':'#ffff00'}[id]))],['اكتشاف الهدف بعد الحركة',r.valid&&e?.reached&&!e.startedAtTarget&&Math.hypot(e.toX-e.x,e.toY-e.y)>0],['إيقاف الروبوت عند الهدف',r.valid&&e?.reached&&r.trace[idx+1]?.op==='motorsOff'&&r.x===e.toX&&r.y===e.toY]]);
 }
 if(!r.valid||!tr.length)return {score:0,feedback:'أضف لبنات حركة صحيحة ثم اختبر المسار.'};
 const back=Math.hypot(r.x-r.origin.x,r.y-r.origin.y)<2;
 const drive=(e,n,v,d)=>e&&e.direction===d&&e.distance===n&&e.left===v&&e.right===v;
 const forward=e=>e&&(e.op==='drive'||e.op==='steer')&&e.left===e.right&&e.left>0&&e.direction==='forward'&&e.distance>0;
 const circle=e=>e?.op==='steer'&&Math.abs(Math.abs(e.toAngle-e.angle)-360)<6 && Math.hypot(e.toX-e.x,e.toY-e.y)<3;
 let c;
 switch(id){
 case 'house-tree':c=houseChecks(r,s.trail);break;
 case 'hexagon-step-order':{
  const edges=tr.filter((_,i)=>i%2===0),turns=tr.filter((_,i)=>i%2===1);
  const loop=s.blocks?.find(b=>b.op==='repeat'&&b.n===6);
  c=[['القيادة ثم الاستدارة داخل التكرار',loop?.body?.[0]?.op==='drive'&&loop.body[1]?.op==='turn'],
     ['ستة أضلاع مستقيمة متساوية',edges.length===6&&edges.every(e=>forward(e)&&near(e.distance,edges[0].distance))],
     ['العودة إلى البداية بعد ست استدارات',r.valid&&back&&turns.length===6&&turns.every(e=>e.op==='turn'&&near(e.toAngle-e.angle,60))]];
  break;
 }
 case 'hexagon-message-order':{
  const sequence=r.trace.filter(e=>e.op!=='repeat'),[label,wait,clear]=sequence;
  const ring=tr.length===12&&tr.every((e,i)=>i%2?e.op==='turn'&&e.n===60&&e.direction==='right'&&e.speed===30:drive(e,40,30,'forward'));
  const sound=sequence.at(-1);
  c=[['رسالة واحدة لمدة ثانيتين ثم مسحها قبل الرسم',label?.op==='lcd'&&label.text.includes('السداسي')&&wait?.op==='pauseMs'&&wait.end-wait.start===2000&&clear?.op==='clearLCD'&&sequence.filter(e=>e.op==='lcd').length===1],
     ['ست دورات ترسم السداسي',r.valid&&back&&ring&&s.blocks.some(b=>b.op==='repeat'&&b.n===6)],
     ['نغمة واحدة بعد آخر انعطاف',ring&&sound?.op==='tone'&&sound.hz===300&&sound.ms===100&&sequence.filter(e=>e.op==='tone').length===1]];
  break;
 }
 case 'square-right-diagonal':{
  const first=tr[0],sides=tr.slice(1);
  c=[['الاستدارة الابتدائية يسارًا',first?.op==='turn'&&first.direction==='left'&&first.n===45&&first.speed===30],
     ['الأضلاع الأربعة ودوران الزوايا',sides.length===8&&sides.every((e,i)=>i%2?e.op==='turn'&&e.direction==='right'&&e.n===90&&e.speed===30:drive(e,56.5,30,'forward'))],
     ['مسار مغلق بحلقة تكرار',r.valid&&back&&sides.length===8&&s.blocks.some(b=>b.op==='repeat'&&b.n===4)]];
  break;
 }
 case 'opposite-wheel-arcs':{
  const [start,a,b]=tr,arc=(e,left,right)=>e?.op==='steer'&&e.direction==='forward'&&e.left===left&&e.right===right&&e.distance===246;
  c=[['توجيه الروبوت إلى اليمين',start?.op==='turn'&&start.direction==='right'&&start.n===90&&start.speed===30],
     ['الدائرة الأولى',arc(a,75,47)],['تبديل سرعتي المحركين للدائرة الثانية',r.valid&&tr.length===3&&arc(b,47,75)]];
  break;
 }
 case 'cube':{
  const motion=tr.slice(1),edges=motion.filter((_,i)=>i%2===0),turns=motion.filter((_,i)=>i%2);
  const angles=[60,60,60,60,60,60,120,60,120,60];
  const firstText=r.trace.find(e=>e.op==='lcd'&&e.text==='اكتمل المضلع السداسي'),last=r.trace.at(-1),clear=r.trace.find(e=>e.op==='clearLCD');
  c=[['الاتجاه الأولي للسداسي',tr[0]?.op==='turn'&&near(tr[0].toAngle-tr[0].angle,30)],['عشرة أضلاع بطول ٤٠',edges.length===10&&edges.every(e=>forward(e)&&e.distance===40)],['زوايا السداسي والمعين',turns.length===10&&turns.every((e,i)=>e.op==='turn'&&near(e.toAngle-e.angle,angles[i]))&&back],['رسالة السداسي ثم انتظار ومسح',firstText&&turns.length===10&&firstText.start>=turns[5].end&&clear&&clear.start-firstText.start===2000&&clear.start<=edges[6].start],['النغمات أثناء الرسم',r.trace.filter(e=>e.op==='tone').length===8],['رسالة النهاية',last?.op==='lcd'&&last.text==='اكتمل المكعب']];break;
 }
 case 'pentagon':case 'octagon':{
  const count=id==='pentagon'?5:8,edges=tr.filter((_,i)=>i%2===0),turns=tr.filter((_,i)=>i%2),events=r.trace.filter(e=>e.op!=='repeat'),name=count===5?'خماسي':'ثماني';
  c=[['اسم الشكل على الشاشة قبل الحركة',events[0]?.op==='lcd'&&events[0].text.includes(name)&&tr[0].start-events[0].start===3000],['عدد الأضلاع وأطوالها',edges.length===count&&edges.every(e=>forward(e)&&e.distance===30)],['زوايا المضلع وإغلاقه',back&&turns.length===count&&turns.every(e=>e.op==='turn'&&near(e.toAngle-e.angle,360/count))],['نغمة بعد كل انعطاف',turns.length===count&&turns.every(e=>events[events.indexOf(e)+1]?.op==='tone')]];break;
 }
 case 'nearest-parking':c=parkingChecks(s,r);break;
 case 'small-rectangle':case 'large-rectangle':{
  const scale=id==='small-rectangle'?1:2,edges=tr.filter(e=>e.op!=='turn');
  const target=[40*scale,70*scale],lengths=edges.map(e=>e.distance).sort((a,b)=>a-b);
  const dimensions=edges.length===4&&edges.every(forward)&&lengths.every((v,i)=>Math.abs(v-target[Math.floor(i/2)])<=4*scale);
  const rightAngles=dimensions&&edges.every((e,i)=>Math.abs(Math.cos((e.angle-edges[(i+1)%4].angle)*Math.PI/180))<.02);
  c=[['حركة متكررة مع إظهار المسار',s.trail===true&&r.trace.some(e=>e.op==='repeat')],['أطوال الأضلاع حسب تدريج الرسم',dimensions],['أربع زوايا قائمة ومسار مغلق',rightAngles&&back]];break;
 }
 case 'house-blocks':{
  const edges=tr.filter(e=>e.op==='drive'),verts=(e)=>[[e.x,e.y],[e.toX,e.toY]];
  const same=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])<1;
  const identical=(a,b)=>verts(a).every(p=>verts(b).some(q=>same(p,q)));
  const loops=r.trace.filter(e=>e.op==='repeat').map(e=>edges.filter(v=>v.start>=e.start&&v.end<=e.end));
  const roof=loops.find(es=>es.length===3),walls=loops.find(es=>es.length===4);
  const closed=es=>es&&same(verts(es[0])[0],verts(es.at(-1))[1]);
  const correctRoof=closed(roof)&&roof.every(e=>drive(e,40,30,'forward'));
  const correctWalls=closed(walls)&&walls.every((e,i)=>drive(e,i%2?40:80,30,'forward'))&&walls.every((e,i)=>Math.abs(Math.cos((e.angle-walls[(i+1)%4].angle)*Math.PI/180))<.02);
  const shared=correctRoof&&correctWalls&&roof.find(e=>walls.some(w=>identical(e,w)));
  const side=(p)=>shared&&(shared.toX-shared.x)*(p[1]-shared.y)-(shared.toY-shared.y)*(p[0]-shared.x);
  const center=es=>[es.reduce((n,e)=>n+e.x,0)/es.length,es.reduce((n,e)=>n+e.y,0)/es.length];
  c=[['رسم مثلث مغلق بثلاثة تكرارات',correctRoof],['رسم مستطيل مغلق بتكرارين',correctWalls],['اتصال السقف بالجدار من الخارج',shared&&side(center(roof))*side(center(walls))<0&&edges.length===7&&tr.filter(e=>e.op==='steer').length===0]];break;
 }
 case 'square-pattern':case 'triangle-pattern':c=patternChecks(tr,r.origin,s.trail,id==='triangle-pattern');break;
 case 'diamond-path':case 'diamond-circle':{
  const edges=tr.filter(e=>e.op!=='turn'&&e.left===e.right&&e.distance>0);
  const arcs=tr.filter(e=>e.op==='steer'&&e.left!==e.right);
  const radius=edges.length?edges[0].distance/Math.SQRT2:0;
  const vertices=[[0,0],[-radius,radius],[-2*radius,0],[-radius,-radius]];
  const point=(x,y)=>vertices.findIndex(([vx,vy])=>Math.hypot(x-vx,y-vy)<Math.max(.01,radius*.04));
  const links=edges.map(e=>[point(e.x,e.y),point(e.toX,e.toY)]);
  const square=radius>0&&links.length===4&&links.every(([a,b])=>a>=0&&b>=0&&Math.abs(a-b)%2===1)&&new Set(links.map(([a,b])=>[a,b].sort().join(','))).size===4;
  c=[['انطلاق من الأصل وعودة إليه',back&&r.origin.x===0&&r.origin.y===0],['أربعة أضلاع مائلة متساوية إلى يسار الأصل',square]];
  if(id==='diamond-circle'){
   const arc=arcs[0],frames=arc?r.frames.filter(f=>f.time>arc.start&&f.time<=arc.end):[];
   c.push(['دائرة واحدة تمر برؤوس المربع',square&&arcs.length===1&&circle(arc)&&frames.length>4&&frames.every(f=>Math.abs(Math.hypot(f.x+radius,f.y)-radius)<radius*.06)]);
  }else c.push(['المسار المستقيم بين الرؤوس',square&&arcs.length===0]);
  break;
 }
 case 'wheel-circle':c=[['سرعتا المحركين ٦٠ و٢٨',tr.length===1&&tr[0].op==='steer'&&tr[0].direction==='forward'&&tr[0].left===60&&tr[0].right===28],['دائرة مغلقة واحدة',tr.length===1&&circle(tr[0])]];break;
 case 'loop-triangle':case 'loop-rectangle':case 'loop-hexagon':{
  const rectangle=id==='loop-rectangle',hex=id==='loop-hexagon',sides=rectangle?4:hex?6:3,count=rectangle?2:sides;
  const lengths=rectangle?[100,50]:hex?[40]:[80];
  const moves=hex&&tr[0]?.op==='turn'&&near(tr[0].toAngle-tr[0].angle,30)?tr.slice(1):tr;
  const turns=moves.filter((_,i)=>i%2),edges=moves.filter((_,i)=>i%2===0);
  c=[['لبنة تكرار تحيط بالحركات',s.blocks.some(b=>b.op==='repeat'&&b.n===count&&b.body?.some(a=>a.op==='drive')&&b.body?.some(a=>a.op==='turn'))],['أطوال الأضلاع',edges.length===sides&&edges.every((e,i)=>forward(e)&&near(e.distance,lengths[i%lengths.length]))],['زوايا الاستدارة وإغلاق المسار',back&&turns.length===sides&&turns.every(e=>e.op==='turn'&&near(e.toAngle-e.angle,360/sides))]];
  if(hex)c.push(['نغمة عند كل رأس',r.trace.filter(e=>e.op==='tone').length===6&&s.blocks.some(b=>b.op==='repeat'&&b.body?.at(-1)?.op==='tone')]);break;
 }
 case 'return':c=[['قيادة للأمام',drive(tr[0],100,30,'forward')],['قيادة للخلف',drive(tr[1],100,30,'back')],['العودة بنهاية حركتين',tr.length===2&&back]];break;
 case 'backward-30':c=[['قيادة للخلف بسرعة ٦٠',tr[0]?.direction==='back'&&tr[0].left===60&&tr[0].right===60],['التوقف بعد ٣٠ سم للخلف',tr.length===1&&near(r.x-r.origin.x,-30)&&near(r.y,r.origin.y)]];break;
 case 'draw-angle-path':c=[['تقدم ٣٠ سم',drive(tr[0],30,50,'forward')],['استدارة ٤٥ درجة يمينًا',tr[1]?.op==='turn'&&tr[1].speed===50&&near(tr[1].toAngle-tr[1].angle,45)],['رجوع ٣٠ سم',tr.length===3&&drive(tr[2],30,30,'back')]];break;
 case 'draw-first-path':case 'draw-loop-path':case 'compare-motors':{
  const first=id==='draw-first-path',loop=id==='draw-loop-path',steer=tr[1];
  const [distance,speed,left,right,arc]=first?[100,50,10,50,60]:loop?[30,50,25,50,125]:[20,30,10,30,20];
  c=[['حركة مستقيمة بالسرعة والمسافة المحددتين',drive(tr[0],distance,speed,'forward')],['توجيه بالمحركين مع تغير اتجاه الروبوت',steer?.op==='steer'&&steer.direction==='forward'&&steer.left===left&&steer.right===right&&steer.distance===arc&&!near(steer.toAngle,steer.angle)],['نهاية المسار',loop?tr.length===3&&drive(tr[2],30,50,'forward'):tr.length===2]];
  break;
 }
 case 'speed':c=[['الجزء الأول',drive(tr[0],50,50,'forward')],['الجزء الثاني',drive(tr[1],50,100,'forward')],['المسافة الإجمالية ١٠٠ سم',tr.length===2&&near(r.x-r.origin.x,100)]];break;
 case 'steering':c=[['تقدم ٨٠ سم',drive(tr[0],80,50,'forward')],['الانعطاف الأول',tr[1]?.op==='steer'&&tr[1].left===100&&tr[1].right===40&&tr[1].distance===68&&tr[1].direction==='forward'],['تقدم بعد المنعطف',drive(tr[2],80,50,'forward')],['الانعطاف الثاني',tr.length===4&&tr[3]?.left===65&&tr[3]?.right===20&&tr[3]?.distance===50&&tr[3]?.direction==='forward']];break;
 case 'circle':c=[['التوجيه بسرعتين مختلفتين',tr.some(e=>e.op==='steer'&&e.left!==e.right)],['دورة واحدة مغلقة',tr.length===1&&circle(tr[0])]];break;
 case 'two-circles':c=[['ثلاث مراحل مستقيمة',tr.length===5&&[0,2,4].every(i=>forward(tr[i]))],['الدائرة الأولى',circle(tr[1])],['الدائرة الثانية بحجم مختلف',circle(tr[3])&&Math.abs(tr[3].distance-(tr[1]?.distance??0))>5]];break;
 case 'square':{
 const straights=tr.filter(forward), corners=tr.filter(e=>['turn','steer'].includes(e.op)&&near(e.toAngle-e.angle,90,4));
 c=[['أربعة أضلاع متساوية',straights.length===4&&straights.every(e=>near(e.distance,straights[0].distance,.5))],['أربع زوايا قائمة يمينًا',corners.length===4],['تعاقب الأضلاع والزوايا وإغلاق المسار',tr.length===8&&tr.every((e,i)=>i%2?corners.includes(e):forward(e))&&back]];break;
 }
 default:return {score:0,feedback:'نشاط غير معروف.'};
 }
 return assess(c);
}
