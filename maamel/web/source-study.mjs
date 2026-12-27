export const studies = [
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
