import {lessonReferences,placements,gradeNames,termNames} from './course-catalog.mjs';
export const names={windows:'سطح المكتب · Windows',word:'معالجة النصوص · Word',sheets:'الجداول الإلكترونية · Excel',slides:'العروض التقديمية · PowerPoint',scratch:'البرمجة المرئية · Scratch',robot:'مختبر الروبوت · Open Roberta',web:'متصفح الويب',av:'مسجل الصوت ومشغل الفيديو',media:'محرر الصور',ai:'أداة القصاصة',review:'تقويم الوحدة'};
Object.assign(names,{erp:'إدارة المشتريات والمستودع',imagecreator:'منشئ الصور · Bing',inventor:"تطوير تطبيقات الهاتف",diagram:"رسم المخططات",gantt:"مخطط المشروعات",campaign:"حملات البريد · Mailchimp",inkscape:"الرسم المتجهي · Inkscape",ml:"تعلّم الآلة بالصور",microbit:"برمجة المايكروبت",network:"محاكاة الشبكات",scribus:'النشر المكتبي · Scribus',pencil2d:'الرسوم المتحركة · Pencil2D',gimp:'تحرير الصور بالطبقات · GIMP',notebook:'دفتر الملاحظات · OneNote',freeplane:'الخرائط الذهنية · Freeplane',logic:'الدارات المنطقية',gdrive:'الملفات · Google Drive',localwp:'إدارة المتاجر · LocalWP',access:'قواعد البيانات · Access',forms:'النماذج · Forms',canva:'التصميم · Canva',vex:'برمجة روبوت VEXcode VR',mail:'البريد والتقويم · Mail',kodu:'تصميم الألعاب · Kodu',siteslab:'إنشاء المواقع · Google Sites',cad:'التصميم ثلاثي الأبعاد · Tinkercad',clipchamp:'إنشاء فيلم · Clipchamp',blog:'التدوين · Blogger',cloud:'محرك الملفات · OneDrive',teams:'التواصل · Teams',audacity:'تحرير الصوت · Audacity',python:'محرر Python',html:'محرر HTML',video:'مونتاج الفيديو · Shotcut',av:'مسجل الصوت'});
const glyph={erp:'▥',imagecreator:'▧',inventor:"▣",diagram:"◇",gantt:"▥",campaign:"✉",inkscape:"◇",ml:"ML",microbit:"µ",network:"LAN",scribus:'S',pencil2d:'P',gimp:'G',notebook:'N',freeplane:'⑂',logic:'01',gdrive:'D',localwp:'W',access:'A',forms:'F',canva:'C',vex:'VR',mail:'✉',kodu:'◆',siteslab:'▦',cad:'⬡',clipchamp:'▷',blog:'✎',cloud:'☁',teams:'◌',audacity:'∿',python:'Py',html:'</>',video:'▷',windows:'▤',word:'Aa',sheets:'ƒx',slides:'▧',scratch:'{ }',robot:'⌁',web:'◎',av:'◖))',media:'◩',ai:'⌗',review:'✓'};
const desc={erp:'إصدار أوامر الشراء واستلام الأصناف ومتابعة الرصيد',imagecreator:'إعداد وصف الصورة ومقارنة نتائج التوليد',logic:'توصيل البوابات وتجربة المدخلات ومشاهدة جدول الحقيقة',gdrive:'إدارة الملفات المشتركة والتعليقات وأذونات الزملاء',localwp:'تصميم متجر وإدارة المنتجات والطلبات التجريبية',access:'تصميم الجداول وربط السجلات وبناء النماذج',forms:'إنشاء الاستبيانات وجمع الردود وتصديرها',canva:'تصميم مخطط معلومات وتصديره إلى PDF',vex:'برمجة حركة الروبوت واختبارها على الشبكة وقماش الفن',mail:'إرسال الرسائل بين صناديق تدريبية وإدارة جهات الاتصال والتقويم',kodu:'تشكيل تضاريس اللعبة وبرمجة شخصياتها واختبارها',siteslab:'تصميم صفحات مترابطة ومعاينة الموقع ونشره داخل المعمل',cad:'بناء مجسمات وضبط أبعادها على لوحة العمل',clipchamp:'تركيب فيلم من الصور واختيار نمطه وتصديره',blog:'كتابة المشاركات ومعاينتها ونشرها داخل المعمل',cloud:'تنظيم الملفات ومشاركتها',teams:'المحادثات والمكالمات التدريبية',audacity:'تحرير مسارات الصوت ومزجها وتصديرها',python:'كتابة البرامج وتشغيلها في نافذة المخرجات',html:'تحرير صفحات الويب ومعاينتها',video:'ترتيب المقاطع وقصها وتصدير الفيلم',windows:'الملفات والمجلدات وإعدادات الجهاز',word:'تحرير المستند وتنسيق النص والفقرات',sheets:'الخلايا والصيغ والعمليات الحسابية',slides:'تصميم الشرائح وتشغيل العرض',scratch:'اللبنات والأحداث والرسم بالقلم',robot:'برمجة المحركات واختبار المسار',web:'التصفح والبحث عن المعلومات',av:'تسجيل المقاطع وتشغيل الوسائط',media:'تحسين الصور واقتصاصها وحفظها',ai:'تحديد منطقة واستخراج نصها',review:'أسئلة الوحدات والتصحيح الفوري'};
const color={erp:'#286779',imagecreator:'#376f78',inventor:"#386f74",diagram:"#356b84",gantt:"#26746e",campaign:"#8c551d",inkscape:"#217977",ml:"#35588a",microbit:"#22667a",network:"#186e83",scribus:'#32726f',pencil2d:'#567142',gimp:'#506374',notebook:'#754386',freeplane:'#315979',logic:'#266353',gdrive:'#227459',localwp:'#276f69',access:'#88344e',forms:'#19736b',canva:'#096a83',vex:'#226787',mail:'#2668a8',kodu:'#497746',siteslab:'#416699',cad:'#217b83',clipchamp:'#6753a5',blog:'#ae5024',cloud:'#1478aa',teams:'#534980',audacity:'#425699',python:'#34638d',html:'#a74439',video:'#385a7b',windows:'#097e77',word:'#295ab2',sheets:'#23835a',slides:'#ba512e',scratch:'#8a5aaa',robot:'#336888',web:'#1379a3',av:'#925590',media:'#137c7b',ai:'#6b688d',review:'#667250'};
function esc(v){const n=document.createElement('span');n.textContent=String(v??'');return n.innerHTML}
export function desktopPrograms(catalog){
 return [...new Set([...catalog.map(lab=>lab.id),'python','html','video'])].filter(id=>id!=='review' && Object.hasOwn(names,id));
}
const families=[
 ['office','الإنتاجية المكتبية',['erp','scribus','word','sheets','slides','access']],
 ['code','البرمجة والروبوت',['inventor','ml','microbit','python','html','scratch','kodu','vex','robot']],
 ['media','الوسائط والتصميم',['imagecreator','inkscape','canva','cad','media','pencil2d','gimp','video','clipchamp','av','audacity','ai']],
 ['system','النظام والويب',['diagram','gantt','campaign','network','windows','web','teams','cloud','mail','forms','notebook','freeplane','logic','siteslab','gdrive','localwp','blog']]
];
const appTitles={erp:'إدارة المشتريات',imagecreator:'منشئ الصور',inventor:"تطوير تطبيقات الهاتف",diagram:"رسم المخططات",gantt:"مخطط المشروعات",campaign:"حملات البريد",inkscape:"الرسم المتجهي",ml:"تعلّم الآلة",microbit:"لوحة المايكروبت",network:"الشبكة المحلية",scribus:'النشر المكتبي',pencil2d:'التحريك ثنائي الأبعاد',gimp:'محرر الصور بالطبقات',notebook:'دفتر الملاحظات',freeplane:'الخرائط الذهنية',logic:'الدارات المنطقية',gdrive:'الملفات المشتركة',localwp:'إدارة متجر',access:'قواعد البيانات',forms:'النماذج',canva:'تصميم المخططات',vex:'روبوت فيكس',mail:'البريد والتقويم',kodu:'تصميم الألعاب',siteslab:'إنشاء المواقع',cad:'التصميم ثلاثي الأبعاد',clipchamp:'إنشاء فيلم',blog:'التدوين',cloud:'محرك الملفات',teams:'التواصل',audacity:'محرر الصوت',word:'معالج النصوص',sheets:'الجداول الإلكترونية',slides:'العروض التقديمية',windows:'سطح المكتب',python:'محرر بايثون',html:'محرر الويب',scratch:'البرمجة المرئية',robot:'مختبر الروبوت',media:'محرر الصور',video:'مونتاج الفيديو',av:'مسجل الصوت',ai:'أداة القصاصة',web:'المتصفح'};
const english={erp:'ERP',imagecreator:'Bing Image Creator',inventor:"App Inventor",diagram:"draw.io",gantt:"GanttProject",campaign:"Mailchimp",inkscape:"Inkscape",ml:"Machine Learning",microbit:"micro:bit",network:"Network Lab",scribus:'Scribus',pencil2d:'Pencil2D',gimp:'GIMP',notebook:'OneNote',freeplane:'Freeplane',logic:'Logic Lab',gdrive:'Google Drive',localwp:'LocalWP',access:'Access',forms:'Forms',canva:'Canva',vex:'VEXcode VR',mail:'Mail',kodu:'Kodu Game Lab',siteslab:'Google Sites',cad:'Tinkercad',clipchamp:'Clipchamp',blog:'Blogger',cloud:'OneDrive',teams:'Teams',audacity:'Audacity',word:'Word',sheets:'Excel',slides:'PowerPoint',windows:'Windows',python:'Python',html:'HTML',scratch:'Scratch',robot:'Open Roberta',media:'Photo Editor',video:'Shotcut',av:'Audio Recorder',ai:'Snipping Tool',web:'Web Browser'};
const strokes={erp:'M3 10l11-7 11 7v14H3z M9 24V13h10v11 M9 18h10',imagecreator:'M3 5h22v18H3z M4 20l7-8 5 5 4-4 5 5 M18 10h2',access:'M4 7c0-5 20-5 20 0s-20 5-20 0v13c0 5 20 5 20 0V7 M4 14c0 5 20 5 20 0',logic:'M2 7h7v14H2 M9 7c12 0 12 14 0 14 M18 14h8',forms:'M5 3h19v22H5z M8 8h12 M8 13h2 M14 13h6 M8 18h2 M14 18h6',canva:'M5 3h18v22H5z M8 8h12 M8 13h5 M8 17h5 M16 12h4v7h-4z',vex:'M4 8h20v13H4z M8 14h3 M18 14h2 M8 21v3 M21 21v3',mail:'M3 6h22v16H3z M3 7l11 9L25 7',kodu:'M3 16l11-7 11 7-11 8z M14 4v5 M7 14v-3',siteslab:'M3 4h22v19H3z M3 10h22 M17 10v13',cad:'M3 8l11-6 11 6v12l-11 6-11-6z M3 8l11 6 11-6 M14 14v12',clipchamp:'M3 4h22v20H3z M11 9l8 5-8 5z',blog:'M4 4h20v20H4z M8 10h12 M8 15h10 M8 20h8',cloud:'M4 19c-4-5 0-10 5-9 2-8 12-7 13 0 7 0 7 10 0 10H6z',teams:'M3 4h22v14H12l-7 6v-6H3z',audacity:'M2 14h4l2-9 4 17 4-18 3 16 2-6h5',
 word:'M7 3h10l5 5v17H7z M16 3v6h6 M10 13h9 M10 17h9 M10 21h6',
 sheets:'M3 5h22v19H3z M3 11h22 M3 17h22 M10 11v13 M17 11v13',
 slides:'M3 4h22v15H3z M14 19v5 M8 26l6-3 6 3 M8 15v-4 M13 15V8 M18 15v-6',
 windows:'M3 5h22v16H3z M10 25h9 M14 21v4',python:'M10 8l-6 6 6 6 M18 8l6 6-6 6 M16 5l-4 18',
 html:'M9 8l-6 6 6 6 M19 8l6 6-6 6 M16 5l-4 18',scratch:'M3 8h7q-2-7 3-6 4 0 3 6h7v6q-6-2-6 2t6 2v6H3z',
 robot:'M4 10h20v13H4z M14 10V5 M12 4h4 M8 15h2 M18 15h2 M10 19h8',
 media:'M3 5h22v18H3z M4 21l7-8 5 5 3-4 6 7 M18 10h2',video:'M3 9h22v15H3z M3 9l-1-5 21-3 1 5z M10 4l3 4 M17 3l3 4 M11 13l6 4-6 4z',
 av:'M10 11V7a4 4 0 0 1 8 0v5a4 4 0 0 1-8 0z M6 12a8 8 0 0 0 16 0 M14 20v5 M10 25h8',
 ai:'M5 3v18h20 M2 7h19v18 M11 15l12-12',web:'M25 14a11 11 0 1 1-22 0 11 11 0 0 1 22 0z M3 14h22 M14 3q-9 11 0 22 9-11 0-22z'
};
function appIcon(id){return '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+strokes[id]+'"/></svg>'}
function hero(guest,teacher,featured){
 const buttons=featured.map((id,i)=>'<button type="button" data-preview="'+id+'" aria-pressed="'+(i===0)+'">'+appIcon(id)+'<span lang="en">'+english[id]+'</span></button>').join('');
 const current=featured[0]||'word';
 const images=featured.length?featured:[current];
 const art=images.map((id,i)=>'<img class="scene-render" data-scene="'+id+'" src="/ui/scene-'+id+'.webp" alt="" width="840" height="650"'+(i?' hidden':' fetchpriority="high"')+'>').join('');
 return '<section class="portal-hero"><div class="hero-text"><h1>'+(guest?'معملك الرقمي،<br><em>بين يديك.</em>':'معامل الحاسب')+'</h1><p>'+(guest?'جرّب برامج الحاسب وطبّق دروسك من المدرسة أو البيت.':'اختر معملك وابدأ تطبيق مهاراتك.')+'</p><div class="hero-actions"><a class="main-action" href="'+(guest?'#student':'#dashboard')+'">'+(guest?'دخول الطالب':teacher?'فصولي':'واجباتي')+'</a><a class="browse-action" href="#programs">استكشف المعامل</a></div></div><div class="live-scene"><div class="scene-stage"><div class="scene-shadow"></div><div class="scene-model">'+art+'</div></div>'+(buttons?'<div class="preview-dock" role="group" aria-label="معاينة البرامج">'+buttons+'</div>':'')+'</div></section>';
}
export function showLibrary(main,catalog,allowed=desktopPrograms(catalog),guestEntry=false,teacher=false){
 const order=['erp','imagecreator','inventor','diagram','gantt','campaign','inkscape','ml','microbit','network','canva','cad','scribus','word','sheets','slides','access','python','windows','html','scratch','kodu','media','pencil2d','gimp','video','clipchamp','vex','robot','av','audacity','web','teams','cloud','mail','forms','notebook','freeplane','logic','siteslab','gdrive','localwp','blog','ai'];
 const programs=order.filter(id=>allowed.includes(id));
 const groups=families.filter(([, ,ids])=>ids.some(id=>programs.includes(id)));
 const featured=['word','sheets','python'].filter(id=>programs.includes(id));
 main.innerHTML=hero(Boolean(guestEntry),teacher,featured)+'<section id="program-list" class="app-library"><div class="library-heading"><h2>'+(guestEntry?'استكشف المعامل':'المعامل المتاحة')+'</h2><span>'+new Intl.NumberFormat('ar-SA').format(programs.length)+' معمل</span></div><div class="family-filter" aria-label="تصفية المعامل">'+[['all','الكل'],...groups].map(([key,title],i)=>'<button type="button" aria-pressed="'+(i===0)+'" data-family="'+key+'">'+title+'</button>').join('')+'</div><div class="launch-grid"></div></section>';
 const grid=main.querySelector('.launch-grid');
 function paint(family){
 const ids=family==='all'?programs:programs.filter(id=>groups.find(([key])=>key===family)[2].includes(id));
 grid.innerHTML=ids.map(id=>'<a class="launch-tile" style="--tone:'+color[id]+'" href="#lab/'+id+'"><span class="launch-icon">'+appIcon(id)+'</span><span class="launch-titles"><small lang="en" dir="ltr">'+english[id]+'</small><strong>'+appTitles[id]+'</strong></span><span class="launch-open" aria-hidden="true">↗</span><p>'+desc[id]+'</p></a>').join('')||'<p>تظهر المعامل هنا عندما يتيحها المعلم للفصل.</p>';
 }
 main.querySelector('.family-filter').onclick=e=>{const chip=e.target.closest('[data-family]');if(!chip)return;main.querySelectorAll('[data-family]').forEach(b=>b.setAttribute('aria-pressed',String(b===chip)));paint(chip.dataset.family)};
 paint('all');
 const stage=main.querySelector('.scene-stage');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 stage.onpointermove=e=>{
  if(motion.matches||e.pointerType==='touch')return;
  const bounds=stage.getBoundingClientRect();
  stage.style.setProperty('--tilt',((e.clientX-bounds.left)/bounds.width*10-5)+'deg');
  stage.style.setProperty('--lift',((e.clientY-bounds.top)/bounds.height*6-3)+'deg');
 };
 stage.onpointerleave=()=>{stage.style.removeProperty('--tilt');stage.style.removeProperty('--lift')};
 const dock=main.querySelector('.preview-dock');
 if(dock)dock.onclick=e=>{
  const button=e.target.closest('[data-preview]');if(!button)return;
  dock.querySelectorAll('button').forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
  stage.querySelectorAll('[data-scene]').forEach(image=>{image.hidden=image.dataset.scene!==button.dataset.preview});
  stage.dataset.active=button.dataset.preview;
 };
 main.querySelector('.browse-action').onclick=e=>{e.preventDefault();main.querySelector('#program-list').scrollIntoView({behavior:motion.matches?'instant':'smooth'})};
 if(guestEntry)grid.onclick=e=>{const tile=e.target.closest('.launch-tile');if(tile){e.preventDefault();location.hash='student/'+tile.hash.split('/')[1]}};

}
export function showProgram(main,catalog,id,grade,term){
 const lab=catalog.find(program=>program.id===id);
 if(!lab)throw Error('لم يتم العثور على المعمل.');
 const scopes=placements([lab]);
 const selected=scopes.find(p=>p.grade===Number(grade)&&p.term===Number(term))||scopes[0];
 if(!selected)throw Error('لا توجد أنشطة مرتبطة بهذا المعمل.');
 const courseLink=p=>'#program/'+p.grade+'/'+p.term+'/'+id;
 const options=scopes.map(p=>'<option value="'+courseLink(p)+'"'+(p===selected?' selected':'')+'>'+gradeNames[p.grade]+' · '+termNames[p.term]+'</option>').join('');
 const rows=lab.tasks.flatMap(task=>lessonReferences(task,selected.grade,selected.term).map(p=>({task,p}))).sort((a,b)=>a.p.page-b.p.page);
 main.innerHTML='<div class="lead"><a href="#lab/'+id+'">العمل الحر</a><h1>'+esc(names[id])+'</h1><label>أنشطة الكتاب <select>'+options+'</select></label></div><div class="box">'+rows.map(({task,p})=>
  '<div class="listrow"><div><strong>'+esc(task.title)+'</strong><small class="meta">'+esc(p.unit)+' · '+esc(p.lesson)+' · ص '+esc(p.pageLabel)+'</small></div><a class="primary" href="#practice/'+id+'/'+encodeURIComponent(task.id)+'/'+p.grade+'/'+p.term+'/'+p.page+'">فتح التدريب</a></div>'
 ).join('')+'</div>';
 main.querySelector('select').onchange=e=>{location.hash=e.target.value};
}
