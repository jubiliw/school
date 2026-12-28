export const studies = [
 {id:'compare-engines',page:96,title:'مقارنة نتائج محركي بحث',instructions:'ابحث عن الأمن الرقمي ثم اختر بطاقة مقارنة النتائج. افتح بينج ومحرك البحث الثاني بالعبارة نفسها. سجّل ما يعرضه كل محرك عن صفحات النتائج ومثالًا على اختلاف ترتيبها. إذا لم يظهر عدد الصفحات فاذكر ما رأيته.',keywords:'الأمن الرقمي مقارنة نتائج البحث',compare:true,fields:['عدد الصفحات الظاهر في بينج أو وصف التنقل بين النتائج','عدد الصفحات الظاهر في المحرك الثاني أو وصف التنقل','ماذا لاحظت عند مقارنة النتائج؟']},
 {id:'riyadh-trees',page:99,title:'البحث في مشروع الرياض الخضراء',instructions:'ابحث عن الهيئة الملكية لمدينة الرياض وافتح موقعها من البطاقة. انتقل إلى البرامج والمشاريع ثم الرياض الخضراء. سجّل أعداد المواقع المستهدفة بالتشجير كما تظهر في المصدر، وفسّر الهدف من المشروع.',keywords:'موقع الهيئة الملكية لمدينة الرياض الرياض الخضراء برنامج تشجير',url:'https://www.rcrc.gov.sa/',action:'زيارة الهيئة الملكية لمدينة الرياض',fields:['الحدائق','المنتزهات العامة','المساجد','المدارس','هدف المشروع في رأيك','عنوان الصفحة التي اعتمدت عليها']},

 {id:'weather-quality',page:24,title:'تقييم جودة معلومات الطقس',instructions:'ابحث عن موقع للأرصاد الجوية ثم افتح البحث في بينج واختر نشرة لمدينتك. سجّل رابطها وقيّمها وفق المعايير الخمسة مستشهدًا بما شاهدته.',keywords:'حالة الطقس الأرصاد الجوية توقعات مدينتي',fields:['رابط نشرة الطقس','الدقة: كيف تحققت من إحدى القيم؟','الملاءمة: هل تغطي النشرة موقعك؟','التوقيت: متى حُدّثت؟','مستوى التفاصيل: ما الوحدات والفترات المستخدمة؟','الكفاية: ما المعلومات المتوفرة أو الناقصة لاتخاذ قرارك؟']},

 {id:'commerce-source',page:163,title:'بحث ضوابط التسويق الإلكتروني',instructions:'ابحث عن وزارة التجارة في المكتبة وافتح صفحتها الرسمية. اقرأ المصدر وسجّل متطلبين وكيف ستطبقهما في متجر قطع حاسب تدريبي.',keywords:'وزارة التجارة التجارة الإلكترونية التسويق الإلكتروني',url:'https://mc.gov.sa/ar/ECC/Pages/default.aspx',action:'زيارة وزارة التجارة',fields:['عنوان المصدر وتاريخ الاطلاع','المتطلب الأول وتطبيقه','المتطلب الثاني وتطبيقه']},
 {id:'vision-profile',page:164,title:'قراءة مؤشرات حساب رؤية السعودية',instructions:'ابحث عن رؤية السعودية في المكتبة وافتح الحساب المشار إليه. دوّن تاريخ القراءة وبيانات الحساب ومؤشرات منشور واحد. إذا أخفت المنصة رقمًا فاذكر ذلك.',keywords:'إنستغرام رؤية السعودية 2030 مؤشرات التفاعل',url:'https://www.instagram.com/saudivision2030/',action:'فتح الحساب',fields:['تاريخ الملاحظة','عدد المتابعين','عدد المنشورات','وصف الحساب','المنشور الذي اخترته','عدد الإعجابات والتعليقات الظاهر']},

  {id:'sdaia-research',page:72,title:'البحث عن إنجازات سدايا',instructions:'ابحث عن سدايا في المتصفح. افتح موقع الهيئة من البطاقة وسجّل مثالين من إنجازاتها وعنوان الصفحة التي اعتمدت عليها.',keywords:'سدايا الهيئة السعودية للبيانات والذكاء الاصطناعي',url:'https://www.sdaia.gov.sa/',action:'زيارة موقع سدايا',fields:['إنجاز الهيئة الأول','إنجاز آخر وما فائدته؟','عنوان صفحة الدليل']},
  {id:'product-recommendations',page:72,title:'ملاحظة توصيات المنتجات',instructions:'ابحث عن لوحة مفاتيح. افتح موقع أمازون من البطاقة وابحث فيه عن المنتج. سجّل ما ظهر في التوصيات وفسّر العلاقة بين اقتراح الموقع وبحثك. يكفي تصفح المنتجات.',keywords:'أمازون امازون البحث عن لوحة مفاتيح مناسبة توصيات المنتجات',url:'https://www.amazon.com/',action:'تصفح أمازون',fields:['لوحة المفاتيح التي بحثت عنها','التوصية التي ظهرت أو ما لاحظته عند غيابها','كيف تفسّر ما ظهر؟']},

  {
    id: 'ministry-review', page: 191, title: 'تقييم موقع المديرية العامة لمكافحة المخدرات',
    instructions: 'ابحث عن المديرية العامة لمكافحة المخدرات، وافتح بطاقة الموقع الرسمي. زر الموقع وافحص صفحتي الخدمات الطبية والأحوال المدنية، ثم سجّل أدلتك.',
    keywords: 'موقع المديرية العامة لمكافحة المخدرات التابع لوزارة الداخلية',
    url: 'https://www.moi.gov.sa/', action: 'زيارة موقع وزارة الداخلية',
    fields: ['من المسؤول عن نشر المعلومات؟', 'ما الدليل على دقة المعلومات وحداثتها؟', 'ما نتيجة فتح رابط الخدمات الطبية؟', 'ما نتيجة فتح رابط الأحوال المدنية؟', 'ما وسائل التواصل التي وجدتها؟']
  },
  {
    id: 'energy-research', page: 192, title: 'البحث عن مدينة الملك سلمان للطاقة',
    instructions: 'ابحث عن مدينة الملك سلمان للطاقة. افتح البحث في بينج بالكلمات التي اخترتها، واقرأ مصدرًا آخر غير نيوم. سجّل عنوان المصدر وما وجدته.',
    keywords: 'مشروع مدينة الملك سلمان للطاقة سبارك SPARK',
    fields: ['عنوان صفحة المصدر', 'ما المعلومة التي وجدتها عن المشروع؟']
  }
];

export function studyScore(study, record = {}) {
  const answers = study.fields.map((_, i) => String(record.answers?.[i] || '').trim());
  const checks = answers.map(Boolean);
  if (!study.url && !study.compare) {
    try {
      const url = new URL(answers[0]);
      checks[0] = ['https:', 'http:'].includes(url.protocol) && !/(^|\.)bing\.com$/i.test(url.hostname) && (study.id!=='energy-research'||!/(^|\.)neom\.com$/i.test(url.hostname));
    } catch { checks[0] = false; }
  }
  if(study.compare)checks.push(record.secondQuery===record.query&&Boolean(record.query));
  checks.push(Boolean(record.opened && record.query?.trim()));
  return {score: Math.round(100 * checks.filter(Boolean).length / checks.length), feedback: 'اكتمل '+checks.filter(Boolean).length+' من '+checks.length+' من سجل البحث. يراجع المعلم الإجابات والمصدر.'};
}

export function renderStudy(article, study, record, change) {
  let draft = {...record};
  function update(values) { draft = {...draft, ...values}; change(draft); }
  const query = document.createElement('p');
  query.textContent = 'كلمات البحث: '+(draft.query || 'ارجع إلى البحث وافتح البطاقة من النتائج.');
  const link = document.createElement('a');
  link.href = study.url || 'https://www.bing.com/search?q='+encodeURIComponent(draft.query || study.keywords);
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = study.action || 'فتح البحث في بينج';
  link.onclick = () => update({opened: true});
  article.append(query, link);
  if(study.compare){
    const other=document.createElement('a');other.textContent='فتح البحث في Google';
    other.href='https://www.google.com/search?q='+encodeURIComponent(draft.query||study.keywords);
    other.target='_blank';other.rel='noopener noreferrer';
    other.onclick=()=>update({secondQuery:draft.query});
    article.append(document.createElement('br'),other);
  }
  study.fields.forEach((prompt, i) => {
    const label = document.createElement('label'), input = document.createElement('textarea');
    input.maxLength = 1500;
    input.value = draft.answers?.[i] || '';
    input.oninput = () => update({answers: {...draft.answers, [i]: input.value}});
    label.append(prompt, input);
    article.append(label);
  });
}
