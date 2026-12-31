import {classFileFlow,gradeFlow,absoluteFlow,liftFlow} from './grade-flow.mjs';
import {algorithmGrade} from './algorithms.mjs';
import {taskId,result} from '../office-common/model.mjs';
export const tasks=[
 {id:'decision-process-document',page:81,title:'إضافة أشكال سير العمل',instructions:'من لوحة الأشكال أضف معين قرار وخطوة معالجة وشكل مستند. اسحب الأشكال إلى مواضع متباعدة أو أضفها بالأزرار. سمّ القرار بالسؤال الذي تختبره، والعملية بما ستنفذه، والمستند باسم المخرج.'},
 {id:'driving-age-flow',page:128,title:'مخطط التحقق من العمر',instructions:'في هذا التمرين الحد 18. صل البداية بإدخال age ثم بقرار age>=18 أو age<18. سمّ سهمي القرار نعم ولا، واكتب YES أو NO في شكلي الإخراج ثم صلهما بالنهاية.'},
 {id:'class-file-flow',page:214,title:'مخطط فرز نتائج الصف',instructions:'صل «بداية» بقرار «طالب آخر؟». صل نعم بشكل إدخال «الاسم،الدرجة» ولا بشكل «نهاية». بعد الإدخال ارسم قرار «الدرجة>=50». صل نعم بإخراج Success.txt ولا بإخراج Fails.txt، وأعد الفرعين إلى قرار «طالب آخر؟».'},
 {id:'lift-flow',page:453,title:'مخطط قرار حمولة المصعد',instructions:'أدخل capacity,a,b,c في شكل إدخال واحد. احسب total=a+b+c، ثم اختبر total<=capacity. سمّ سهمي القرار نعم ولا واكتب OK أو OVER في شكلي الإخراج. صلهما بالنهاية.'},
 {id:'absolute-value-flow',page:136,title:'مخطط تحويل العدد السالب إلى موجب',instructions:'أدخل num ثم اختبر num>=0 في معين قرار. سمّ الفرعين نعم ولا. في الفرع السالب بدّل الإشارة بعملية num=-num ثم اطبع num. صل المخارج بالنهاية واختبر المخطط عند 18 و−7 والصفر.'},
 {id:'grade-flow',page:135,title:'رسم مخطط تصنيف الدرجة',instructions:'صل البداية بإدخال g. مثّل الشروط g<0 or g>10 وg>=8 وg>=5 بمعينات، وسمّ سهمي كل قرار نعم ولا. اجعل مخارج الطباعة «درجة غير صالحة» أو «ممتاز» أو «جيد جدا» أو «اجتهد أكثر»، وصلها بالنهاية. يختبر المعمل مسارات مخططك عند الحدود.'},
 {id:'internet-path',page:190,title:'مخطط اتصال أجهزة الحاسب بالإنترنت',instructions:'أضف شكلين لجهازي حاسب وشكلًا لجهاز التوجيه وآخر للإنترنت. صل كل حاسب بجهاز التوجيه وسمّ الوصلة اتصالًا سلكيًا، ثم صل جهاز التوجيه بالإنترنت وسمّ الوصلة خط هاتف.'},
 {id:'system-use-cases',page:70,title:'مخطط حالات استخدام النظام',instructions:'مثّل مستخدم النظام بشكل الممثل. أضف حالتي استخدام مختلفتين، واكتب على كل شكل بيضاوي ما يريد المستخدم إنجازه. اربط الممثل بكل حالة بخط ارتباط.'},
 {id:'portable-diagram',page:86,title:'تصدير نسخة من مخطط سير العمل',instructions:'سمّ المخطط وأضف خطوتين مسمّاتين واربطهما. صدّره بصيغة PNG أو صفحة HTML مستقلة وافتح النسخة لمعاينتها.'},
 {id:'save-maintenance',page:78,title:'حفظ مخطط صيانة التطبيق',instructions:'سمّ مخطط صيانة التطبيق. أضف شكل بداية يحمل اسم الخطوة، ثم احفظ نسخة XML قابلة للتحرير.'},
 {id:'color-start',page:79,title:'تلوين بداية سير العمل',instructions:'اكتب تسمية للبداية في مستطيل مستدير وغيّر تعبئته إلى لون أخضر.'},
 {id:'connector-types',page:82,title:'أنواع موصلات المخطط',instructions:'أضف ثلاثة أشكال مسماة. صل شكلين بسهم اتجاهي وصل زوجًا آخر بسهم ثنائي الاتجاه.'},
 {id:'decision-paths',page:85,title:'تسمية مخرجات القرار',instructions:'أضف معين قرار مسمّى وصله بخطوتين مختلفتين. اكتب نعم على موصل الخطوة الأولى ولا على الآخر.'},
 {id:'two-number-mean',page:127,title:'مخطط متوسط رقمين',instructions:'رتّب خطوات إدخال رقمين وحساب متوسطهما وعرضه. مثّل الإدخال والإخراج بمتوازي الأضلاع والحساب بمستطيل، ثم صل الأشكال بين البداية والنهاية.'},
 {id:'three-grade-mean',page:128,title:'مخطط متوسط درجات ثلاث مواد',instructions:'ارسم تسلسل إدخال ثلاث درجات، ثم حساب مجموعها وقسمته على ثلاثة، ثم طباعة المتوسط. أضف البداية والنهاية ووصل الأسهم.'},
 {id:'km-to-miles',page:129,title:'مخطط التحويل من كيلومترات إلى أميال',instructions:'اكتب خطوات تحويل المسافة داخل الأشكال المناسبة. ابدأ بإدخال الكيلومترات ثم اقسمها على 1.61 واعرض الناتج بالأميال. صل الخطوات من البداية إلى النهاية.'},
{id:'format-shape',page:80,title:'تنسيق نص الشكل',instructions:'أدخل نصًا في شكل مستدير. اختر خط Tahoma بحجم 24 وطبّق الغامق.'},{id:'farm-flow',page:88,title:'سير عمل الإنتاج الزراعي',instructions:'مثّل خطوات الإنتاج الزراعي بأشكال مناسبة واربطها بأسهم تبين ترتيبها.'},{id:'nutrition-analysis',page:109,title:'تحليل تطبيق غذائي',instructions:'ارسم سير تحليل متطلبات التطبيق لحساب السعرات واقتراح الخطط والنصائح. صدّر المخطط إلى PDF مع تضمين نسخة قابلة للتحرير.'}];
export const shapes={actor:'ممثل النظام',usecase:'حالة استخدام',terminal:'بداية أو نهاية',io:'إدخال أو إخراج',process:'عملية',decision:'قرار',document:'مستند',text:'مربع نص'};
export const initial=()=>({name:'',nodes:[],edges:[]});
export function grade(s,task){
 const nodes=Array.isArray(s?.nodes)?s.nodes:[],edges=Array.isArray(s?.edges)?s.edges:[];
 const used=nodes.filter(n=>Object.hasOwn(shapes,n.type)&&n.label?.trim()),ids=new Set(used.map(n=>n.id)),links=edges.filter(e=>e.from!==e.to&&ids.has(e.from)&&ids.has(e.to));
 const id=taskId(task);
 if(id==='driving-age-flow')return gradeFlow(used,links,true);
 if(id==='class-file-flow')return classFileFlow(used,links);
 if(id==='lift-flow')return liftFlow(used,links);
 if(id==='absolute-value-flow')return absoluteFlow(used,links);
 if(id==='grade-flow')return gradeFlow(used,links);
 if(id==='internet-path'){
  const named=pattern=>used.filter(node=>pattern.test(node.label));
  const computers=named(/حاسب|حاسوب|كمبيوتر|computer|^pc/i);
  const routers=named(/توجيه|راوتر|router/i),internet=named(/[إا]نترنت|internet/i);
  const joined=(a,b,label)=>links.some(edge=>((edge.from===a.id&&edge.to===b.id)||(edge.to===a.id&&edge.from===b.id))&&label.test(edge.label||''));
  const checks=routers.map(router=>[computers.length>=2&&internet.length>0,
   computers.filter(pc=>joined(pc,router,/سلك|wired/i)).length>=2,
   internet.some(net=>joined(net,router,/هاتف|تلفون|phone/i))]);
  const best=checks.sort((a,b)=>b.filter(Boolean).length-a.filter(Boolean).length)[0]||[false,false,false];
  return result(best.map((ok,i)=>[ok,['عناصر الشبكة','وصلتان سلكيتان إلى الموجّه','خط هاتف من الموجّه إلى الإنترنت'][i]]));
 }
 if(id==='system-use-cases'){
  const actors=used.filter(n=>n.type==='actor'),cases=used.filter(n=>n.type==='usecase');
  const names=items=>new Set(items.map(n=>n.label.trim())).size;
  const connected=actors.some(actor=>names(cases.filter(c=>links.some(e=>e.kind==='line'&&((e.from===actor.id&&e.to===c.id)||(e.to===actor.id&&e.from===c.id)))))>=2);
  return result([[actors.length>0,'ممثل مسمّى'],[names(cases)>=2,'حالتا استخدام مختلفتان'],[connected,'ارتباط المستخدم بالحالتين']]);
 }
 if(id==='portable-diagram')return result([[s?.name?.trim()&&links.length>0,'خطوتان مترابطتان في مخطط مسمى'],[['png','html'].includes(s.exportedDiagram?.format)&&s.exportedDiagram.snapshot===JSON.stringify([s.name,nodes,edges]),'تصدير النسخة الحالية']]);
 if(id==='save-maintenance')return result([[s?.name?.trim(),'اسم المخطط'],[used.some(n=>n.type==='terminal'),'بداية مسماة'],[s?.savedXML===JSON.stringify([s?.name,nodes,edges]),'حفظ النسخة الحالية']]);
 if(id==='color-start'){
  const green=used.some(n=>{if(n.type!=='terminal'||n.color==='#dcf1ed'||!/^#[a-f0-9]{6}$/i.test(n.color))return false;const [r,g,b]=n.color.slice(1).match(/../g).map(x=>parseInt(x,16));return g>r+15&&g>b+15;});
  return result([[used.some(n=>n.type==='terminal'),'شكل بداية مسمّى'],[green,'تعبئة خضراء']]);
 }
 if(id==='connector-types'){
  const directed=links.filter(e=>!e.kind||e.kind==='forward'),both=links.filter(e=>e.kind==='both');
  return result([[used.length>=3,'ثلاثة أشكال مسماة'],[directed.length>0,'سهم اتجاهي'],[both.some(a=>directed.some(b=>new Set([a.from,a.to,b.from,b.to]).size>=3)),'سهم ثنائي بين زوج آخر']]);
 }
 if(id==='decision-paths'){
  const choices=used.filter(n=>n.type==='decision');
  const complete=choices.some(n=>{const paths=links.filter(e=>e.from===n.id&&(!e.kind||e.kind==='forward'));return paths.some(y=>y.label?.trim()==='نعم'&&paths.some(no=>no.to!==y.to&&no.label?.trim()==='لا'));});
  return result([[choices.length>0,'معين قرار مسمّى'],[complete,'مسارا نعم ولا إلى خطوتين مختلفتين']]);
 }
 const algorithm=algorithmGrade(taskId(task),used,links);if(algorithm)return algorithm;
 if(taskId(task)==='decision-process-document'){
  return result([['decision','القرار'],['process','العملية'],['document','المستند']].map(([kind,label])=>[used.some(n=>n.type===kind),'إضافة '+label+' وتسميته']));
 }
 if(taskId(task)==='format-shape'){
  const candidates=used.filter(n=>n.type==='terminal');const matches=n=>[true,n.font==='Tahoma',n.size===24,!!n.bold];
  const best=candidates.map(matches).sort((a,b)=>b.filter(Boolean).length-a.filter(Boolean).length)[0]||[false,false,false,false];
  return result(best.map((v,i)=>[v,['شكل مستدير يتضمن نصًا','خط Tahoma','حجم 24','غامق'][i]]));
 }
 const start=used.find(n=>!links.some(e=>e.to===n.id)),visited=new Set(),pending=start?[start.id]:[];
 while(pending.length){const id=pending.pop();if(visited.has(id))continue;visited.add(id);for(const e of links)if(e.from===id)pending.push(e.to);}
 const content=used.map(n=>n.label).join(' ');
 const checks=[[used.length>=3,'ثلاث خطوات مسماة على الأقل'],[used.length>=3&&visited.size===used.length,'أسهم متصلة توضح مسار العمل'],[new Set(used.map(n=>n.type)).size>=2,'أشكال تناسب الخطوات']];
 if(taskId(task)==='nutrition-analysis')checks.push([/سعر|حرار/.test(content),'السعرات'],[/خط[ةط]|غذا/.test(content)&&/نصائح|نصيحة|إرشاد/.test(content),'الخطط والنصائح']);
 else checks.push([/زرع|زراع|حصاد|محصول|بذر|بذور|ريّ/.test(content),'عمليات الإنتاج الزراعي']);
 return result(checks);
}
