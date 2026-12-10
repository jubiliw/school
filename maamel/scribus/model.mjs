export const tasks=[
 {id:'cv-layout',page:297,title:'إعداد صفحة السيرة الذاتية',instructions:'خصّص صفحة للسيرة الذاتية، واضبط الهوامش وأدلة الشبكة. نظّم عنوان السيرة ومعلومات مهنية افتراضية في إطارات نص مستقلة.'},
 {id:'attendance',page:317,title:'سجل حضور الموظفين',instructions:'أنشئ نموذج سجل حضور ببيانات وظيفية افتراضية. استخدم إطارات العناوين وجدولًا لتسجيل أيام الحضور والغياب والإجازات.'},
 {id:'school-survey',page:326,title:'استطلاع عن الحياة المدرسية',instructions:'صمّم استبانة مطبوعة عن المدرسة أو المجتمع. اكتب الأسئلة ونظّم خيارات الإجابة أو مساحات الرد ثم عاين الصفحة.'},
 {id:'annual-report',page:332,title:'تقرير أعمال توعوي',instructions:'نظّم التقرير حول الأضرار الصحية والاجتماعية وجهود المملكة في مكافحتها. أضف الملخص التنفيذي والمحتويات والتوصيات والملحقات والمراجع.'},
 {id:'book-publisher',page:333,title:'نماذج دار النشر',instructions:'صمّم نموذج طلب كتب للعميل ونموذج استطلاع رضا العملاء في صفحتين. أضف حقول الطلب وجدول الأصناف ومساحات الإجابة.'}
];
export const initial=()=>({name:'',margin:15,grid:false,pages:[{frames:[]}]});
export function grade(s,id){
 const pages=Array.isArray(s?.pages)?s.pages:[],frames=pages.flatMap(p=>p?.frames||[]),texts=frames.map(f=>String(f.text||'').trim()).filter(Boolean),words=texts.join(' ');
 const tables=frames.filter(f=>f.kind==='table'&&f.cells?.some(row=>row.some(v=>String(v).trim())));
 let checks;
 if(id==='cv-layout')checks=[Boolean(s.name?.trim()),s.margin>0&&s.margin<60,texts.length>=2,/سيرة|خبرات|مؤهلات/.test(words)];
 if(id==='attendance')checks=[/حضور/.test(words),tables.length>0,tables.some(f=>f.cells.length>=2&&f.cells[0].length>=3),/موظف|وظيف/.test(words+' '+tables.map(t=>t.cells.flat().join(' ')).join(' '))];
 if(id==='school-survey')checks=[/استطلاع|استبان|استبيان/.test(words),texts.length>=3,tables.length>0||frames.some(f=>f.kind==='box')];
 if(id==='annual-report')checks=[/صحي|صحة/.test(words)&&/اجتماعي/.test(words),/ملخص/.test(words),/محتويات|فهرس/.test(words),/توصيات/.test(words),/ملحق/.test(words),/مراجع|المصادر/.test(words)];
 if(id==='book-publisher'){
  const order=pages.find(p=>p.frames.some(f=>/طلب/.test(f.text))&&p.frames.some(f=>tables.includes(f)));
  checks=[!!order,pages.some(p=>p!==order&&p.frames.some(f=>/رضا|استطلاع/.test(f.text))),texts.length>=3];
 }
 return {score:Math.round(100*checks.filter(Boolean).length/checks.length),feedback:'تُفحص بنية الصفحات والإطارات والجداول. يراجع المعلم ملاءمة المحتوى والتصميم.'};
}
