import {result,taskId} from '../office-common/model.mjs';
export const tasks=[
 ['io-infographic','تصميم مخطط لأجهزة الإدخال والإخراج',397,'اطلب من مساعد التصميم التدريبي مخططًا رأسيًا عن أجهزة الإدخال والإخراج. راجع توزيع الأجهزة وعدّل التسميات بما يوضح وظيفة كل فئة.'],
 ['peripheral-graphics','رسومات الأجهزة الملحقة بالحاسب',97,'ابحث في مكتبة الرسومات وأضف لوحة المفاتيح والفأرة والشاشة والطابعة إلى مخطط الأجهزة. رتب الرسومات بجانب الفئات المناسبة كما في المثال.'],

 ['custom-canvas','إنشاء تصميم بمقاس مخصص',90,'ابدأ بتصميم فارغ واضبط عرضه على ١٠٢٤ بكسل وارتفاعه على ٧٦٨ بكسل كما في مثال الكتاب.'],
 ['vision-brief','مخطط معلومات عن مشروع من رؤية ٢٠٣٠',457,'نظّم خلاصة بحثك في مخطط يتناول أهداف المشروع وجدوله الزمني وفوائده للمملكة والتحديات المحتملة. يراجع المعلم دقة المعلومات.'],
 ['ewaste-poster','ملصق النفايات الرقمية',153,'صمّم ملصقًا لحملة مدرستك عن التلوث الناجم عن النفايات الرقمية. أدرج صورة مناسبة، وأضف رسمًا من تصميمك.'],
 ['zakat','مخطط الزكاة',89,'اختر قالبًا، ثم وضح فكرة الزكاة وفائدتها ومن يعطيها ومن يأخذها. أضف صورًا وأشكالًا ومصادر ثم صدّر PDF.'],
 ['kingdom','صورة معلوماتية عن المملكة',89,'اختر قالبًا واجعل الصورة أساسًا للتصميم. أضف أهم المعلومات التي اخترتها عن المملكة ثم صدّر PDF.'],
 ['alzheimers','مخطط تشريحي حول الزهايمر',89,'اختر قالبًا وعدّل عناصره. اكتب التعريف والأعراض وطرق التعامل مع المرضى وأضف صورًا وأشكالًا ومصادر، ثم صدّر PDF.'],
 ['education','استخدامات التقنية في التعليم',103,'صمّم مخططًا بخلفية وصور ورسومات ونص عن استخدام التقنية في التعليم. وثّق مصادرك وصدّر PDF ثم اطبعه.'],
 ['conduct','قواعد السلوك الرقمي',103,'اعرض أهم قواعد السلوك الرقمي على الإنترنت باستخدام خلفية وصور ونص مختصر.'],
 ['trip','رحلة في المملكة لأربعة أيام',103,'أنشئ مخططًا يعرض برنامج رحلة أربعة أيام إلى المملكة العربية السعودية.'],
 ['team','مشروع مخطط المعلومات',104,'اختر الألعاب الإلكترونية أو السلامة المرورية أو التراث الشعبي. بعد مراجعة المسودة مع المعلم صمم المخطط مع مجموعتك ووثق مصادرك ثم صدره واطبعه.']
].map(([id,title,page,instructions])=>({id,title,page,instructions}));
export const initial=()=>({name:'تصميمي',template:'',background:'#ffffff',items:[],revision:0,pdfRevision:null});
export function grade(s,task){
 const id=taskId(task),items=Array.isArray(s?.items)?s.items:[],texts=items.filter(o=>['title','text','source'].includes(o.kind)&&typeof o.text==='string'&&o.text.trim()),words=texts.map(o=>o.text).join(' ');
 if(id==='io-infographic')return result([
  [Boolean(s?.ioPrompt)&&(s.height||1080)>(s.width||720),'استخدام التوجيه في تصميم رأسي'],
  [/إدخال|ادخال/.test(words)&&/إخراج|اخراج/.test(words),'تسمية الفئتين'],
  ...['keyboard','mouse','display','printer'].map(symbol=>[items.some(o=>o.kind==='graphic'&&o.symbol===symbol&&o.opacity>0),'إدراج '+({keyboard:'لوحة المفاتيح',mouse:'الفأرة',display:'الشاشة',printer:'الطابعة'})[symbol]])
 ]);
 if(id==='peripheral-graphics')return result([['keyboard','لوحة المفاتيح'],['mouse','الفأرة'],['display','الشاشة'],['printer','الطابعة']].map(([symbol,title])=>[items.some(o=>o.kind==='graphic'&&o.symbol===symbol&&o.opacity>0&&o.x<(s.width||720)&&o.y<(s.height||1080)),title]));
 if(id==='custom-canvas')return result([[!s?.template,'البدء دون قالب جاهز'],[s?.width===1024,'العرض ١٠٢٤ بكسل'],[s?.height===768,'الارتفاع ٧٦٨ بكسل']]);
 if(id==='vision-brief')return result([[texts.some(o=>o.kind==='title'&&o.text.trim().length>2),'اسم المشروع'],[/هدف|أهداف|اهداف/.test(words),'الأهداف'],[/زمني|المرحلة|عام|سنة|موعد/.test(words)&&/[0-9٠-٩]/.test(words),'الجدول الزمني'],[/فائدة|فوائد|منفع|وظائف|فرص/.test(words),'الفوائد'],[/تحد|عقبة|صعوب/.test(words),'التحديات']]);
 if(id==='ewaste-poster')return result([[/نفايات|مخلفات/.test(words)&&/رقمي|إلكترون|الكترون/.test(words),'موضوع الملصق'],[items.some(o=>o.kind==='image'&&o.src?.startsWith('data:image/')),'صورة'],[items.some(o=>o.kind==='shape'),'رسم تعبيري']]);
 const terms={zakat:/زكاة|زكاه/,kingdom:/المملكة|السعودية/,alzheimers:/زهايمر|زهايمر/,education:/تعليم|تعلّم|التعلم/,conduct:/السلوك|رقمي/,trip:/رحلة|السعودية|المملكة/,team:/الألعاب|العاب|سلامة|السلامة|تراث/};
 const checks=[[terms[id]?.test(words)&&texts.some(o=>o.kind==='title'),'عنوان يتصل بالموضوع'],[texts.filter(o=>o.kind==='text').some(o=>o.text.trim().length>=12),'شرح في جسم التصميم']];
 if(['zakat','kingdom','alzheimers'].includes(id))checks.push([['cards','journey'].includes(s?.template),'قالب مختار']);
 if(['zakat','kingdom','alzheimers','education','conduct'].includes(id))checks.push([items.some(o=>o.kind==='image'&&/^data:image\/jpeg;base64,/.test(o.src)),'صورة مدرجة']);
 if(['zakat','alzheimers','education'].includes(id))checks.push([items.some(o=>o.kind==='shape'),'رسم أو شكل']);
 if(['education','conduct'].includes(id))checks.push([s?.background!=='#ffffff'&&/^#[0-9a-f]{6}$/i.test(s?.background),'خلفية مخصصة']);
 if(['education','alzheimers','zakat','team'].includes(id))checks.push([texts.some(o=>o.kind==='source'&&o.text.trim().length>=6),'مصدر موثق في التصميم']);
 if(id==='trip')checks.push([['الأول','الثاني','الثالث','الرابع'].every((v,i)=>words.includes(v)||words.includes('اليوم '+(i+1))||words.includes('اليوم '+'١٢٣٤'[i])),'برنامج الأيام الأربعة']);
 if(!['trip','conduct'].includes(id))checks.push([s?.revision>0&&s.pdfRevision===s.revision,'تصدير النسخة الحالية إلى PDF']);
 return result(checks);
}
