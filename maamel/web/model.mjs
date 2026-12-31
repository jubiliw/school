import {gradeLinks} from './link-count.mjs';
import {studies,studyScore} from './source-study.mjs';
import {playedResult} from './video-search.mjs';
import {savedFilteredImage} from './image-search.mjs';
import {translatorResult} from './translator.mjs';
import {totals} from './shop.mjs';
import {calculate,exercises,vocabulary} from './search-tools.mjs';
export const HOME='https://بحث.test/';
export const parkURL='https://حدائق.test/مشروع-حديقة-الملك-سلمان';
export const ienURL='https://www.ien.edu.sa/';
export const internetTerms=[
 ['HTTP','Hypertext Transfer Protocol','بروتوكول نقل النص التشعبي'],
 ['WWW','World Wide Web','الشبكة العنكبوتية العالمية'],
 ['ISP','Internet Service Provider','مزود خدمة الإنترنت'],
 ['URL','Uniform Resource Locator','محدد موقع الموارد الموحد'],
 ['IP','Internet Protocol','بروتوكول الإنترنت'],
 ['com','commercial','نطاق تجاري'],
 ['edu','education','نطاق تعليمي'],
 ['org','organization','نطاق المنظمات'],
 ['HTTPS','Hypertext Transfer Protocol Secure','بروتوكول نقل النص التشعبي الآمن']
];
export const pages=[
 {url:'https://موسوعة.test/الروبوتات',title:'الروبوتات',publisher:'موسوعة معامل التعليمية',text:'الروبوت آلة تنفذ سلسلة أوامر. تستقبل المستشعرات معلومات عن البيئة وتستخدم المحركات للتحرك.'},
 {url:'https://معرفة.test/الأمن-الرقمي',title:'الأمن الرقمي',publisher:'مكتبة معامل التعليمية',text:'الأمن الرقمي هو حماية الأجهزة والحسابات والملفات. نستخدم كلمات مرور قوية ونستعين بشخص بالغ عند تلقي رسالة مريبة.'},
 {url:'https://معرفة.test/الخصوصية',title:'الخصوصية',publisher:'مكتبة معامل التعليمية',text:'الخصوصية هي حق الإنسان في التحكم في معلوماته الشخصية وتحديد من يمكنه الاطلاع عليها.'},
 {url:'https://معرفة.test/الصلاة',title:'الصلاة',publisher:'مكتبة معامل التعليمية',text:'الصلاة ركن من أركان الإسلام. يؤدي المسلم الصلوات الخمس في أوقاتها.'},
 {url:'https://دليل.test/الدرعية',title:'معالم الدرعية',publisher:'دليل معامل التعليمي',text:'تقع الدرعية على ضفاف وادي حنيفة. يعرض حي الطريف نماذج من العمارة النجدية.',links:[5]},
 {url:'https://دليل.test/الطريف',title:'حي الطريف',publisher:'دليل معامل التعليمي',text:'تتميز مباني حي الطريف بجدرانها الطينية وأفنيتها الداخلية. يمكن للزائر ملاحظة تفاصيل العمارة النجدية.',links:[4]},
 {url:'https://مدونة.test/معالم',title:'معالم أعجبتني',publisher:'تدوينة بلا اسم أو مراجع',text:'أعجبني لون المباني القديمة. هذه ملاحظة شخصية من رحلة.'},
 {url:'https://www.vision2030.gov.sa/ar',title:'رؤية المملكة العربية السعودية 2030',publisher:'صفحة تدريب على التنقل',text:'تعرّف إلى محاور الرؤية، ثم اتبع الرابط لقراءة البطاقة التالية.',links:[8]},
 {url:'https://رؤية.test/المحاور',title:'محاور الرؤية',publisher:'صفحة تدريب على التنقل',text:'مجتمع حيوي، اقتصاد مزدهر، وطن طموح.'},
 {url:'https://www.neom.com/ar-sa',title:'نيوم',publisher:'صفحة تدريب على التنقل',text:'تعرّف إلى موقع نيوم شمال غرب المملكة العربية السعودية.'},
 {url:'https://معرفة.test/السلامة',title:'السلامة في المختبر',publisher:'مكتبة معامل التعليمية',text:'نستخدم أدوات المختبر وفق إرشادات المعلم.'},
 {url:'https://معرفة.test/عبور',title:'السلامة المرورية عند العبور',publisher:'مكتبة معامل التعليمية',text:'ننتظر عند ممر المشاة ونتأكد من توقف المركبات.'},
 {url:'https://معرفة.test/المرور',title:'السلامة المرورية في المملكة العربية السعودية',publisher:'مكتبة معامل التعليمية',text:'تجمع هذه البطاقة التدريبية أمثلة على سلامة المشاة والركاب وقراءة الإشارات.'},
 {url:parkURL,title:'مشروع حديقة الملك سلمان',publisher:'بطاقة تدريب محلية',text:'تدرّب على العثور على صفحة المشروع باستخدام اسمه ضمن نتائج البحث.'},
 {url:ienURL,title:'بوابة عين التعليمية',publisher:'بطاقة تدريب محلية',text:'صفحة تعليمية للتدرب على حفظ عنوان بوابة عين والعودة إليه من المفضلة.'},
 {url:'https://معرفة.test/التنمر',title:'التنمر الإلكتروني',publisher:'مكتبة معامل التعليمية',text:'التنمر الإلكتروني هو استخدام وسائل التواصل الرقمي لإيذاء شخص أو تهديده أو إحراجه بصورة متكررة. يمكن طلب المساندة من شخص موثوق.'},
 ...studies.map(study=>({url:'https://معرفة.test/'+study.id,title:study.title,text:study.keywords,publisher:'بطاقة بحث ميداني',study:study.id})),
 ...internetTerms.map(([term,en,ar])=>({url:'https://معرفة.test/مصطلح/'+term,title:term,publisher:'قاموس الشبكات',text:en+' · '+ar}))
];
export const safety=[
 {question:'أي اسم تختار لحسابك التدريبي؟',options:['رقمي الشخصي','اسم شخصية خيالية','عنوان منزلي'],correct:1},
 {question:'وصلتك رسالة مزعجة تكررت. كيف تتصرف؟',options:['أنشرها للجميع','أرسل معلوماتي','أخبر شخصًا بالغًا أثق به'],correct:2},
 {question:'كيف تحافظ على فعالية برنامج مكافحة الفيروسات؟',options:['أحدّثه دوريًا','أغلقه عند الاتصال','أحذفه بعد تثبيته'],correct:0}
];
export function favorites(state){
 const urls=Array.isArray(state?.favorites)?state.favorites:[];
 return [...new Set(urls.filter(url=>pages.some(page=>page.url===url)))];
}
export function toggleFavorite(state,url){
 const saved=favorites(state);
 if(!pages.some(page=>page.url===url))return state;
 return {...state,favorites:saved.includes(url)?saved.filter(item=>item!==url):[...saved,url]};
}
export const trafficQueries=['السلامة','السلامة المرورية','السلامة المرورية في المملكة العربية السعودية'];
export const geoURL='https://www.geoportal.sa/';
export const tasks=[
 {id:'count-article-links',page:91,title:'تمييز المتصفح والارتباطات',instructions:'افتح مجلّة الصف من رئيسة المتصفح. حدّد التطبيق المناسب للتصفح وعدّ الارتباطات في نص المجلة ثم افتح أحدها واستخدم الرجوع.'},
 ...studies,
 {id:'neom-home',page:192,title:'تعيين صفحة بدء المتصفح',instructions:'زر صفحة نيوم في متصفح معامل. من إعدادات المتصفح اجعلها صفحتك الرئيسة. انتقل إلى البحث ثم اضغط الرئيسة واختبر العنوان.'},
 {id:'bullying-document',page:193,title:'مستند توعوي عن التنمر الإلكتروني',instructions:'ابحث عن التنمر الإلكتروني. انسخ تعريفه وأدرج مصدره في مستند البحث. من بحث الصور اختر رسمًا صغيرًا متاحًا للمشاركة واحفظه، ثم أدرجه في المستند واحفظ المستند باسم تختاره.'},
 {id:'video-search',title:'البحث عن فيديو وتشغيله',page:188,instructions:'افتح بحث الفيديوهات التدريبية وابحث عن جدة، ثم اختر أحد المقاطع وشغّله.'},
 {id:'image-license',title:'تصفية الصور ومعاينتها وحفظها',page:188,instructions:'افتح بحث الصور التدريبية وابحث عن مخطط. رشّح النتائج إلى الصور المتاحة للتعديل والمشاركة، ثم عاين إحدى الصور واحفظها بصيغة PNG.'},
 {id:'internet-terms',title:'البحث عن معاني مصطلحات الإنترنت',page:189,instructions:'ابحث عن كل اختصار في قاموس المتصفح، واكتب معناه العربي أو الإنجليزي في جدول النتائج.'},
 {id:'geoportal-survey',page:360,title:'استكشاف المنصة الجيومكانية الوطنية',instructions:'افتح بطاقة المنصة الجيومكانية من الصفحة الرئيسة للمتصفح التدريبي. زر الموقع الرسمي، ثم سجّل أنواع الخرائط التي وجدتها والميزة التي اخترتها وسبب اختيارها لعرضها على زملائك.'},
 {id:'privacy-day-proof',title:'مسح آخر يوم وتوثيق الإعدادات',page:40,instructions:'افتح إعدادات المتصفح التدريبي وفعّل حظر النوافذ المنبثقة. اختر آخر 24 ساعة وسجل التصفح وملفات الارتباط ثم امسحها. التقط دليل الإعدادات واحفظ الصورة. يمكن استعادة عينات السجل من الإعدادات لإعادة التجربة.'},
 {id:'browser-clear',title:'مسح بيانات التصفح التدريبية',page:30,instructions:'افتح إعدادات الخصوصية في المتصفح التدريبي، وحدد سجل التصفح وملفات الارتباط وكلمات المرور المحفوظة ثم احذف البيانات المحددة.'},
 {id:'browser-popups',title:'حظر النوافذ المنبثقة',page:32,instructions:'من إعدادات الخصوصية فعّل حظر النوافذ المنبثقة ثم اختبر طلب فتح نافذة تدريبية.'},
 {id:'park-search',title:'البحث عن مشروع حديقة الملك سلمان',page:246,instructions:'ابحث عن مشروع حديقة الملك سلمان. افتح بطاقة المشروع ثم أدرج عنوانها في حقل المصدر.'},
 {id:'ien-favorite',title:'حفظ بوابة عين في المفضلة',page:249,instructions:'اكتب www.ien.edu.sa في شريط العنوان. أضف الصفحة إلى المفضلة واختر اسمًا يسهل تذكّره.'},
 {id:'translator-phrase',title:'ترجمة عبارة',page:250,instructions:'افتح المترجم التدريبي. اختر العربية أو الكشف التلقائي لغةً للمصدر والإنجليزية للترجمة، ثم اكتب «المخدرات طريق إلى الموت».'},
 {id:'keyword-counts',title:'تضييق البحث بالكلمات الأساسية',page:98,instructions:'سجّل توقعك لعدد النتائج لكل عبارة، ثم ابحث عنها في مكتبة التدريب المحلية وسجّل العدد الظاهر. اكتب كيف تغيّرت النتائج واختر مصدرًا تراه موثوقًا وعلّل اختيارك.'},
 {id:'neom-visit',title:'استكشاف موقع نيوم',page:93,instructions:'انتقل إلى https://www.neom.com/ar-sa في المتصفح التدريبي. سجّل عنوان الصفحة ووصفًا لها ورأيك مع السبب، ثم احفظ مستندك.'},
 {id:'shop-sort',page:107,title:'فرز المنتجات واختيار العرض',instructions:'افتح المتجر التدريبي ورتّب المنتجات من الأقل سعرًا، ثم أضف كوبًا واحدًا بالسعر المخفّض وراجع السلة.'},
 {id:'shop-address',page:120,title:'تحديث عنوان الشحن',instructions:'افتح سلة المتجر واختر عنوان شحن تدريبيًا. حدّث العنوان وتحقق من ظهوره كعنوان محفوظ.'},
 {id:'shop-logout',page:123,title:'إنهاء جلسة الشراء',instructions:'نفّذ طلبًا تدريبيًا بالدفع عند الاستلام، ثم سجّل الخروج من شاشة الإيصال.'},
 {id:'shop-cart',title:'اختيار منتج وإضافته إلى السلة',page:106,instructions:'افتح المتجر التدريبي ثم اذهب للتسوق. اختر منتجًا وأضفه إلى السلة. اعرض السلة واضبط الكمية وراجع الإجمالي.'},
 {id:'shop-order',title:'إتمام طلب تدريبي',page:122,instructions:'أضف منتجًا ثم حدّث عنوان الشحن التجريبي في السلة. تقدم لإتمام الطلب واختر اسمًا تدريبيًا والدفع نقدًا عند الاستلام ثم أكّد الطلب.'},
 {id:'search-math',title:'الحساب في محرك البحث',page:254,instructions:'اكتب كل معادلة في البحث، ثم سجّل ناتجها في الجدول.'},
 {id:'search-translation',title:'ترجمة الكلمات',page:254,instructions:'ابحث عن الكلمات الخمس وسجّل ترجمتها الإنجليزية في الجدول.'},
 {id:'three-favorites',title:'مواقعي المفضلة',page:254,instructions:'اختر ثلاثة مواقع مختلفة من مكتبة التدريب. افتح كل صفحة وأضفها إلى المفضلة، ثم افتح إحداها من قائمة المفضلة.'},
 {id:'safety',title:'السلامة عند استخدام الإنترنت',instructions:'اقرأ مواقف التواصل الرقمي واختر التصرف المناسب في كل موقف، ثم احفظ إجاباتك.',page:112},
 {id:'robot',title:'البحث عن الروبوتات',instructions:'ابحث عن الروبوتات. افتح بطاقة الموسوعة وسجّل عنوان الصفحة في حقل المصدر.',page:97,target:0},
 {id:'privacy',title:'مستند عن الخصوصية',instructions:'ابحث عن الخصوصية وانقل تعريفها إلى مستند. اذكر عنوان المصدر، واختر اسمًا للملف ثم احفظه.',page:106,target:2},
 {id:'security',title:'مستند عن الأمن الرقمي',instructions:'ابحث عن الأمن الرقمي وانقل تعريفه إلى مستند. سجّل عنوان المصدر واحفظ الملف باسم مناسب.',page:105,target:1},
 {id:'prayer',title:'مصدر عن الصلاة',instructions:'ابحث عن الصلاة، وانقل معلومة عنها، ثم دوّن عنوان المصدر واحفظ المستند.',page:104,target:3},
 {id:'landmark',title:'مشروع معلم من بلادي',instructions:'ابحث عن معالم الدرعية، واختر مصدرًا تعليميًا. اكتب معلومة منه في مستند باسم من اختيارك وسجّل عنوان المصدر.',page:114,target:4},
 {id:'vision',title:'زيارة موقع الرؤية',instructions:'اكتب https://www.vision2030.gov.sa/ar في شريط العنوان، وافتح ارتباط المحاور. سجّل عنوان الصفحة الجديدة وموضوعها في مستندك.',page:92,target:8}
];
export function initial(){return {history:[HOME],cursor:0,filename:'',source:'',note:'',saved:null};}
const norm=s=>String(s??'').replace(/[ًٌٍَُِّْ]/g,'').replace(/[أإآ]/g,'ا').trim().toLowerCase();
export function search(q){
 const terms=[...norm(q).matchAll(/"([^"]+)"|“([^”]+)”|«([^»]+)»|([^\s]+)/g)].map(m=>m[1]||m[2]||m[3]||m[4]);
 return terms.length?pages.filter(p=>terms.every(term=>norm(p.title+' '+p.text+' '+p.publisher).includes(term))):[];
}
export function navigate(s,url){return {...s,history:[...s.history.slice(0,s.cursor+1),url].slice(-64),cursor:Math.min(s.cursor+1,63)};}
export function save(s){return {...s,saved:{filename:s.filename.trim(),source:s.source.trim(),note:s.note.trim(),...(s.documentPicture?{picture:structuredClone(s.documentPicture)}:{})}};}
export function grade(s,id){
 if(id==='count-article-links')return gradeLinks(s);
 const study=studies.find(item=>item.id===id);
 if(study)return studyScore(study,s?.studies?.[id]);
 if(id==='neom-home'){
  const correct=s.homePage==='https://www.neom.com/ar-sa';
  return {score:correct?(s.homeVisit===s.homePage?100:50):0,feedback:'استخدم زر الرئيسة للعودة إلى عنوان نيوم الذي حفظته.'};
 }
 if(id==='bullying-document'){
  const doc=s.saved,source=pages.find(p=>p.title==='التنمر الإلكتروني');
  const checks=[!!doc?.filename,doc?.source===source.url,doc?.note?.includes('وسائل التواصل الرقمي')&&doc.note.includes('لإيذاء'),doc?.picture?.id==='support'&&doc.picture.filters?.size==='320'&&savedFilteredImage({saved:doc.picture})];
  return {score:Math.round(checks.filter(Boolean).length*25),feedback:'احفظ النص مع عنوان مصدره والرسم الصغير من نتائج التصفية.'};
 }
 if(id==='video-search')return {score:playedResult(s?.videoSearch?.played)?100:0,feedback:'يُسجّل تشغيل المقطع من نتائج البحث.'};
 if(id==='image-license')return {score:savedFilteredImage(s?.imageSearch)?100:0,feedback:'يُفحص سجل حفظ الصورة من نتائج البحث بعد تطبيق ترخيص إعادة الاستخدام.'};
 if(id==='internet-terms'){
  const correct=internetTerms.filter(([,en,ar],i)=>[en,ar].some(value=>norm(value)===norm(s.responses?.[i])));
  return {score:Math.round(100*correct.length/internetTerms.length),feedback:'المعاني المطابقة للقاموس: '+correct.length+' من '+internetTerms.length};
 }
 if(id==='geoportal-survey'){
  const note=s?.geo||{},types=new Set(String(note.types||'').split(/[,،\n]/).map(t=>t.trim()).filter(Boolean));
  const criteria=[note.visited===true,types.size>0,Boolean(note.feature?.trim()),Boolean(note.reason?.trim())];
  return {score:Math.round(criteria.filter(Boolean).length*25),feedback:'اكتمال سجل الاستكشاف '+criteria.filter(Boolean).length+' من 4. يراجع المعلم دقة الملاحظات.'};
 }
 if(id==='privacy-day-proof'){
  const privacy=s?.privacy||{},last=privacy.lastClear;
  const day=last?.period==='day'&&last.selected?.length===2&&['history','cookies'].every(k=>last.selected.includes(k));
  const kept=day&&['history','cookies'].every(k=>privacy.records?.some(r=>r.kind===k));
  const evidence=privacy.evidence;
  const checks=[privacy.blockPopups===true,day,kept,day&&evidence?.blocked&&evidence.period==='day'&&evidence.categories?.length===2&&['history','cookies'].every(k=>evidence.categories.includes(k))];
  return {score:25*checks.filter(Boolean).length,feedback:'حظر النوافذ وتحديد الفترة والفئات وبقاء البيانات الأقدم وتوثيق الإعدادات.'};
 }
 if(id==='browser-clear'){
  const cleared=['history','cookies','passwords'].filter(k=>s?.privacy?.cleared?.includes(k));
  return {score:Math.round(100*cleared.length/3),feedback:'فئات البيانات التي مُسحت: '+cleared.length+' من 3'};
 }
 if(id==='browser-popups'){
  const blocked=s?.privacy?.blockPopups===true;
  return {score:blocked?(s.privacy.testedBlocked?100:50):0,feedback:blocked?'حظر النوافذ مفعّل.':'فعّل حظر النوافذ من الإعدادات.'};
 }
 if(id==='park-search')return {score:s?.source===parkURL?100:0,feedback:'أدرج عنوان صفحة مشروع الحديقة في حقل المصدر.'};
 if(id==='ien-favorite'){
  const saved=favorites(s).includes(ienURL);
  return {score:saved?(s.favoriteNames?.[ienURL]?.trim()?100:50):0,feedback:'يُفحص عنوان بوابة عين والاسم المحفوظ في المفضلة.'};
 }
 if(id==='translator-phrase'){
  const draft=s?.translator??{};
  const ok=translatorResult(draft)==='Drugs are the way to death.';
  return {score:ok?100:0,feedback:'تحقق من نص العبارة ومن اختيار الإنجليزية لغة للنتيجة.'};
 }
 if(id==='keyword-counts'){
  const number=v=>String(v??'').trim().replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632);
  const marks=trafficQueries.flatMap((q,i)=>{const row=s.traffic?.[i]||{},observed=number(row.observed);const urls=s.trafficResults?.[i],expected=search(q).map(p=>p.url);
    const searched=Array.isArray(urls)?JSON.stringify(urls)===JSON.stringify(expected):s.history?.includes(HOME+'?q='+encodeURIComponent(q));
    return [/^\d+$/.test(number(row.predicted)),searched&&/^\d+$/.test(observed)&&Number(observed)===expected.length];});
  for(const key of ['comparison','source'])marks.push(typeof s.trafficDiscussion?.[key]==='string'&&!!s.trafficDiscussion[key].trim());
  return {score:Math.round(100*marks.filter(Boolean).length/marks.length),feedback:'يراجع المعلم التفسير وسبب اختيار المصدر. يُقارن العدد المسجّل بنتائج العبارة في مكتبة التدريب. يُقبل أي توقع عددي.'};
 }
 if(id==='neom-visit'){
  const saved=s.saved||{},url=pages.find(p=>p.title==='نيوم').url;
  const marks=[saved.source===url,!!saved.filename?.trim(),saved.note?.trim().length>=15&&/نيوم/.test(saved.note)];
  return {score:Math.round(100*marks.filter(Boolean).length/3),feedback:'يراجع المعلم وصف الموقع والرأي وسببه في المستند المحفوظ.'};
 }
 if(id==='shop-sort'){const ok=s?.shop?.sort==='low'&&s.shop.cart?.cup===1;return {score:ok?100:0,feedback:ok?'رتّبت المنتجات واخترت العرض.':'رتّب المنتجات وأضف كوبًا واحدًا.'};}
 if(id==='shop-address')return {score:['training-1','training-2'].includes(s?.shop?.address)?100:0,feedback:'تحقّق من عنوان الشحن المحفوظ في السلة.'};
 if(id==='shop-logout')return {score:s?.shop?.signedOut&&s.shop.completedTotal>0&&!s.shop.receipt?100:0,feedback:'أتمّ الطلب وأنهِ الجلسة من الإيصال.'};
 if(id==='shop-cart'){const basket=totals(s?.shop?.cart);return {score:basket.lines.length&&basket.total>0?100:0,feedback:basket.lines.length?'السلة تحتوي على منتجات وكميات.':'أضف منتجًا إلى السلة.'};}
 if(id==='shop-order'){
  const r=s?.shop?.receipt,lines=Array.isArray(r?.lines)?r.lines:[],calculated=totals(Object.fromEntries(lines.map(l=>[l.id,l.qty])));
  const checks=[calculated.total>0&&r?.total===calculated.total,['training-1','training-2'].includes(r?.address),['customer-1','customer-2'].includes(r?.customer)&&r?.payment==='cash'];
  return {score:Math.round(100*checks.filter(Boolean).length/3),feedback:checks.every(Boolean)?'تضمّن الإيصال إجمالي السلة والشحن والدفع عند الاستلام.':'راجع السلة والعنوان وخيار الدفع ثم أكّد الطلب.'};
 }
 if(['search-math','search-translation'].includes(id)){
  const expected=id==='search-math'?exercises.map(calculate):vocabulary.map(pair=>pair[1]);
  const count=expected.filter((answer,i)=>{
   const input=String(s?.responses?.[i]??'').trim().toLowerCase();
   if(typeof answer==='string')return input===answer||(answer==='image'&&input==='picture');
   return !!input&&Number(input.replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace('٫','.'))===answer;
  }).length;
  return {score:Math.round(100*count/expected.length),feedback:'عدد النتائج الصحيحة '+count+' من '+expected.length};
 }
 if(id==='three-favorites'){
  const sites=new Set(favorites(s).map(url=>new URL(url).hostname));
  return {score:Math.round(Math.min(3,sites.size)*100/3),feedback:sites.size>=3?'حفظت ثلاثة مواقع مختلفة.':'احفظ صفحات من ثلاثة مواقع مختلفة.'};
 }
if(id==='safety'){const count=safety.filter((q,i)=>s?.safetyAnswers?.[i]===q.correct).length;return {score:Math.round(100*count/safety.length),feedback:count===safety.length?'تعاملك مع المواقف يحمي خصوصيتك.':'راجع الاسم المستعار، وطريقة طلب المساعدة، وتحديث الحماية.'};}const t=tasks.find(x=>x.id===id)||tasks.find(x=>x.id==='robot'), p=pages[t.target], doc=t.id==='robot'?s:s?.saved;
 const src=doc?.source?.trim()===p.url; const correctNote=typeof doc?.note==='string'&&doc.note.trim().length>=10&&norm(p.text+' '+p.title).includes(norm(doc.note).replace(/[.،]+$/,''));
 const checks=t.id==='robot'?[src]:[src,correctNote,Boolean(doc?.filename?.trim())];
 return {score:Math.round(100*checks.filter(Boolean).length/checks.length),feedback:checks.every(Boolean)?'استوفيت معايير النشاط.':!src?'راجع عنوان المصدر المحدد في النشاط.':!correctNote?'انقل عبارة ذات معنى من البطاقة التعليمية.':'اختر اسمًا للمستند ثم احفظه.'};}

// Existing saved drafts store the active tab's history directly on the root.
export function tabAction(state, action, target) {
 const tabs = [...(state.tabs ?? [null])];
 let selected = state.tabIndex ?? 0;
 tabs[selected] = { history:[...state.history], cursor:state.cursor };
 if(action==='add'){
   if(tabs.length>=8)return state;
   tabs.push({history:[HOME],cursor:0});
   selected=tabs.length-1;
 } else if(action==='close'){
   if(tabs.length===1)return state;
   tabs.splice(selected,1);
   selected=Math.min(selected,tabs.length-1);
 } else if(action==='select' && Number.isInteger(target) && target>=0 && target<tabs.length){
   selected=target;
 } else return state;
 return {...state,tabs,tabIndex:selected,...tabs[selected]};
}
