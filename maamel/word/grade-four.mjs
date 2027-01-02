import {named,result} from '../office-common/model.mjs';
export const activities=[
 {id:'museum-find',page:69,title:'البحث عن كلمة في مستند الزيارة',instructions:'افتح مستند الزيارة التدريبي. ابحث عن كلمة متحف باستخدام أمر بحث أو Ctrl+F. اختر النتيجة الثانية من قائمة النتائج للانتقال إلى مكانها في النص.'},
 {id:'keyboard-map',page:51,title:'مطابقة مفاتيح لوحة المفاتيح',instructions:'أكمل المفاتيح بالاستعانة بلوحة جهازك، ثم حدّد الأرقام والحروف المطلوبة.'},
 {id:'format-tools',page:72,title:'معنى التنسيق وأدواته',instructions:'أجب عن الأسئلة الثلاثة ثم طابق كل رمز بوظيفته. يراجع معلمك الإجابات المفتوحة.'},
 {id:'illustrated-profile',page:263,title:'مستند وليد المصوّر',instructions:'أنشئ مستندًا يعرّف بوليد ومدينته جدة وحبه لجميع أنواع الأطعمة وفاكهته المفضلة الفراولة. حرّر أربع صور مناسبة في معمل الصور ثم أدرجها بجوار النص واحفظ الملف.'},
 {id:'english-direction',page:50,title:'اتجاه الفقرة الإنجليزية',instructions:'افتح مستندًا فارغًا، واختر اتجاه النص من اليسار إلى اليمين، ثم اكتب hello.'},
 {id:'keyboard-lines',page:52,title:'الكتابة في أسطر جديدة',instructions:'اكتب اسمًا وعمرًا خياليين كلًا في سطر. ثم اكتب الكلمات في أسطر متتابعة: تفاحة، مدرسة، كوب، قلم، كتاب، مسطرة، منزل.'},
 {id:'kindness',page:79,title:'تنسيق نص الرفق',instructions:'اكتب نص الرفق من الصفحة 79. وسّط العنوان بلون أبيض على تظليل أخضر واجعل الشاهدين بارزين باللون الأخضر كما في الصورة.'},
 {id:'english-capitals',page:64,title:'كتابة الحروف الكبيرة',instructions:'اكتب Hello mom ثم Hello dad في سطر جديد. عدّل أول حرف في كلمتي Mom وDad إلى حرف كبير.'},
 {id:'arabic-punctuation',page:65,title:'كتابة الرموز الخاصة',instructions:'اكتب «مرحبًا، أنا جاهز لبث العرض.» وانتبه إلى موضع الفاصلة والهمزة والنقطة.'},
 {id:'climate-article',page:73,title:'تنسيق فقرات المقال',instructions:'افتح المقال التدريبي البديل من ملف ← فتح. اجعل العنوان غامقًا ومائلًا وتحته خط وبتمييز أصفر وحجم 16. في أول فقرة لوّن النص بالأزرق، واجعل الاحتباس الحراري غامقًا وضع خطًا تحت الجملة الثانية. اختر لونًا للفقرتين التاليتين واجعل الأخيرة مائلة. اختر نوع الخط واجعل حجم المتن 14 ثم احفظ.'},
 {id:'letter-format',page:82,title:'تنسيق رسالة إلى صديقة',instructions:'افتح الرسالة التدريبية البديلة. طبّق نموذج الصفحات 80–82 وضع إطارًا وتظليلًا أصفر للمدينة والتاريخ، واضبط محاذاة متن الرسالة ووسّط التوقيع. احتفظ بمحتوى الرسالة.'}
];
const starters={
 'climate-article':['التغير المناخي','يسهم الاحتباس الحراري في ارتفاع درجات الحرارة. نراقب أثر هذا التغير في مدينتنا.','نقارن بين قراءات الحرارة خلال العام.','يساعد ترشيد الطاقة في خفض الانبعاثات.'],
 'letter-format':['الرياض','15 صفر 1442هـ','عزيزتي سارة،','السلام عليكم ورحمة الله وبركاته.','شكرًا لك على دعوتك إلى معرض المدرسة. سررت بزيارة ركن العلوم، وأتطلع إلى لقائك في النشاط القادم.','والسلام عليكم،','لمياء']
};
export function starter(id){
 if(id==='museum-find')return {version:1,name:'زيارة الصف',body:{paragraphs:['زيارة الصف','بدأت الزيارة في متحف المدينة.','دوّن الطلاب أسماء المعروضات.','اختتم الطلاب جولتهم في متحف العلوم.'].map(text=>({runs:[{text}]}))},files:[]};
 if(!Object.hasOwn(starters,id))return null;
 const name=id==='letter-format'?'رسالة غير منسقة':'G4.S1.2.3_Climate_Change';
 const body={paragraphs:starters[id].map(text=>({runs:[{text}]}))};
 return {version:1,name:'',body:{paragraphs:[{runs:[{text:''}]}]},files:[{name,body}]};
}
const plain=p=>(p?.runs||[]).map(r=>r.text||'').join('');
const all=(p,fn)=>{const rs=p?.runs?.filter(r=>r.text?.trim())||[];return rs.length>0&&rs.every(fn);};
function phrase(p,needle,key){
 const offset=plain(p).indexOf(needle);if(offset<0)return false;
 let pos=0;for(const r of p.runs){const end=pos+(r.text||'').length;if(pos<offset+needle.length&&end>offset&&!r[key])return false;pos=end;}return true;
}
export function assess(state,id){
 const ps=state?.body?.paragraphs||[],raw=ps.map(plain);
 if(id==='museum-find'){
  const evidence=state?.body?.museumFind,occurrences=raw.reduce((n,t)=>n+t.split('متحف').length-1,0);
  return result([[occurrences>=2&&evidence?.count===occurrences,'العثور على مواضع الكلمة'],[occurrences>=2&&evidence?.count===occurrences&&evidence?.selected===2,'الانتقال إلى النتيجة الثانية']]);
 }
 if(id==='english-direction')return result([[raw.some(t=>t.trim()==='hello'),'كتابة hello'],[ps.some(p=>plain(p).trim()==='hello'&&p.dir==='ltr'),'اتجاه الفقرة من اليسار لليمين']]);
 if(id==='keyboard-lines'){
  const expected=['تفاحة','مدرسة','كوب','قلم','كتاب','مسطرة','منزل'];
  return result([[/^\p{L}[\p{L}\p{M} ]*$/u.test(raw[0]?.trim()||''),'اسم تدريبي في سطر'],[/^[0-9٠-٩]{1,2}$/.test(raw[1]?.trim()||''),'عمر تدريبي في سطر'],...expected.map((v,i)=>[(raw[i+2]||'').trim().replace(/[.。]$/,'')===v,'سطر '+v])]);
 }
 if(id==='kindness'){
  const strip=t=>t.replace(/[\u064b-\u065f\u0670]/g,'').replace(/[أإآ]/g,'ا');
  const channels=v=>{const hex=/^#([0-9a-f]{6})$/i.exec(v||'');if(hex)return hex[1].match(/../g).map(x=>parseInt(x,16));return (String(v).match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/)||[]).slice(1).map(Number);};
  const green=v=>{const [r,g,b]=channels(v);return g>r&&g>b;};
  function quote(needle){return ps.some(p=>strip(plain(p)).includes(needle)&&strip((p.runs||[]).map(r=>green(r.color)?r.text:' ').join('')).includes(needle));}
  return result([[raw[0]?.trim()==='الرفق'&&ps[0]?.align==='center','توسيط عنوان الرفق'],[green(ps[0]?.fill)&&all(ps[0],r=>channels(r.color).every(x=>x===255)&&channels(r.color).length===3),'عنوان أبيض وتظليل أخضر'],[raw.filter(t=>t.trim()).length>=5,'فقرات النص والشاهدان'],[quote('من لا يرحم الناس'),'لون الشاهد الأول'],[quote('في كل ذات كبد رطبة اجر'),'لون الشاهد الثاني']]);
 }
 if(id==='english-capitals')return result([[raw[0]?.trim()==='Hello Mom','السطر الأول Hello Mom'],[raw[1]?.trim()==='Hello Dad','السطر الثاني Hello Dad']]);
 if(id==='arabic-punctuation'){
  const t=raw.join(' ').replace(/[\u064b-\u0652]/g,'').trim();return result([[/^مرحبا،/.test(t),'فاصلة عربية بعد التحية'],[/\sأنا\s/.test(t),'همزة أنا'],[/جاهز لبث العرض\.$/.test(t),'بقية الجملة والنقطة']]);
 }
 if(id==='letter-format'){
  const [city,date]=ps,signature=ps.find(p=>plain(p).trim()==='لمياء'),body=ps.find(p=>plain(p).includes('معرض المدرسة'));
  return result([[starters[id].every(t=>raw.some(s=>s.trim()===t)),'محتوى الرسالة'],[[city,date].every(p=>p?.border&&p.fill),'حدود وتظليل المدينة والتاريخ'],[body?.align==='justify','ضبط متن الرسالة'],[signature?.align==='center','توسيط التوقيع']]);
 }
 if(id==='climate-article'){
  const [title,first,second,last]=ps,original=starters[id];
  return result([[original.every((t,i)=>raw[i]?.trim()===t),'نص المقال وترتيبه'],[all(title,r=>r.bold&&r.italic&&r.underline&&Number(r.size)===16&&['yellow','#ffff00','rgb(255, 255, 0)'].includes(r.highlight)),'تنسيق العنوان'],[phrase(first,'الاحتباس الحراري','bold'),'غامق للمصطلح'],[phrase(first,'نراقب أثر هذا التغير في مدينتنا.','underline'),'تسطير الجملة الثانية'],[all(first,r=>['blue','#0000ff','rgb(0, 0, 255)'].includes(r.color)),'لون الفقرة الأولى أزرق'],[[second,last].every(p=>all(p,r=>!!r.color))&&all(last,r=>r.italic),'لون الفقرتين وميل الأخيرة'],[[first,second,last].every(p=>all(p,r=>Number(r.size)===14))&&[title,first,second,last].every(p=>all(p,r=>!!r.font)),'خط المقال وحجم المتن'],[named(state),'حفظ النسخة المنسقة']]);
 }
 return null;
}
