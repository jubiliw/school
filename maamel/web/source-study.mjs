export const studies = [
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
  if (!study.url) {
    try {
      const url = new URL(answers[0]);
      checks[0] = ['https:', 'http:'].includes(url.protocol) && !/(^|\.)(neom|bing)\.com$/i.test(url.hostname);
    } catch { checks[0] = false; }
  }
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
  study.fields.forEach((prompt, i) => {
    const label = document.createElement('label'), input = document.createElement('textarea');
    input.maxLength = 1500;
    input.value = draft.answers?.[i] || '';
    input.oninput = () => update({answers: {...draft.answers, [i]: input.value}});
    label.append(prompt, input);
    article.append(label);
  });
}
