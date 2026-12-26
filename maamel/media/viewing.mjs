export const questions = [
 'كم حصانًا يركض على الشاطئ؟', 'كم حصانًا أبيض رأيت؟',
 'كم طائرًا يراقب الطيور الأخرى ويطير؟', 'كم فقمة رأيت؟',
 'ما لون صغير الفقمة؟', 'ماذا يأكل القندس؟', 'ماذا يفعل الكوالا؟'
];

export function mountViewing(host, saved, change) {
 const form = document.createElement('section');
 host.replaceChildren(form);
 const picker = document.createElement('input');
 picker.type = 'file';
 picker.accept = 'video/*';
 const label = document.createElement('label');
 label.textContent = 'اختر مقطع الكتاب من جهازك ';
 label.append(picker);
 const video = document.createElement('video');
 video.controls = true;
 video.playsInline = true;
 video.style.cssText = 'display:block;width:100%;max-width:620px';
 const status = document.createElement('p');
 let answers = questions.map((_, i) => String(saved?.answers?.[i] ?? ''));
 let filename = saved?.filename || '';
 let url;
 status.textContent = filename ? 'أعد اختيار المقطع للمتابعة: ' + filename : 'شاهد المقطع وأوقفه عند التفاصيل التي تحتاجها.';
 form.append(label, video, status);
 picker.onchange = () => {
  const file = picker.files[0];
  if (!file) return;
  if (url) URL.revokeObjectURL(url);
  url = URL.createObjectURL(file);
  video.src = url;
  filename = file.name;
  status.textContent = filename;
  change({filename, answers});
 };
 video.onerror = () => {status.textContent = 'تعذّر تشغيل هذا الملف في المتصفح.';};
 questions.forEach((question, i) => {
  const label = document.createElement('label');
  label.style.display = 'block';
  label.textContent = question + ' ';
  const input = document.createElement('input');
  input.maxLength = 300;
  input.value = answers[i];
  input.oninput = () => {
   answers = answers.map((answer, index) => index === i ? input.value : answer);
   change({filename, answers});
  };
  label.append(input);
  form.append(label);
 });
 return () => {video.pause(); video.onerror = null; video.removeAttribute('src'); video.load(); if (url) URL.revokeObjectURL(url);};
}
