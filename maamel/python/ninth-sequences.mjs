import {replay} from './check-program.mjs';

const grades=[89,88,98,95];
const angle=Math.PI/3;
export const ninthSequences=[
 {id:'nested-final-read',page:227,title:'تتبّع الفهرسين في قوائم متداخلة',instructions:'اكتب القوائم الثلاث الواردة في السؤال الحادي عشر ص227. اقرأ العنصر [2][1] من الأولى ثم [1][0] من الثانية ثم [0][1] من الثالثة. اطبع النتائج في ثلاثة أسطر بالترتيب.',expected:['e','a',2],operations:['index']},
 {id:'nested-positions',page:196,title:'فهرسة قائمة تحتوي على قائمة',instructions:'عرّف القائمة ["a","b",["c","d"],"e","f"]. اطبع طولها، ثم العنصر ذا الفهرس 3، ثم العنصر ذا الفهرس −3.',expected:[5,'e',['c','d']],operations:['len','index','index-negative']},
 {id:'nested-rows',page:197,title:'القراءة من صفوف متعددة',instructions:'أنشئ القائمة [[1,2],["c","d"],[15,62,79]]. اطبع كل صف ثم عناصره كلًا في سطر حسب ترتيب الصفوف.',expected:[[1,2],1,2,['c','d'],'c','d',[15,62,79],15,62,79],operations:['index']},
 {id:'nested-numbers',page:198,title:'المرور على شبكة الأعداد',instructions:'استخدم حلقتين متداخلتين لقراءة صفوف القائمة [[1,2,3],[4,5,6],[7,8,9]] وطباعة كل عدد منفردًا من 1 إلى 9.',expected:[1,2,3,4,5,6,7,8,9],operations:['nested-for']},
 {id:'fruit-indices',page:136,title:'فهارس الفاكهة وتعديل عنصر',instructions:'ابدأ بقائمة apple وorange وbanana. اطبع العنصر الثالث ثم غيّر الثاني إلى grape واطبعه. استخدم الفهارس السالبة لطباعة العنصر الأخير ثم الذي قبله.',expected:['banana','grape','banana','grape'],operations:['index','index-negative','set-index']},
 {id:'grade-statistics',page:137,title:'عدد الدرجات ومجموعها وحدودها',instructions:'استخدم القائمة [89,88,98,95]. اطبع عدد الدرجات ثم مجموعها ثم أعلى درجة وأقل درجة، كل نتيجة في سطر باستخدام الدالة المناسبة.',expected:[4,370,98,88],operations:['len','sum','max','min']},
 {id:'grades-extend',page:139,title:'الإضافة إلى نهاية قائمة الدرجات',instructions:'أنشئ قائمة 89 و88 و98 و95. أضف إليها 100 ثم 73 باستدعاء append لكل درجة واطبع القائمة بعد الإضافتين.',expected:[[...grades,100,73]],operations:['list.append']},
 {id:'fruit-tuple-indices',page:143,title:'قراءة صف الفاكهة',instructions:'أنشئ صف بيانات من apple وorange وbanana. اطبع العنصر الثاني ثم الأخير ثم ما قبل الأخير باستخدام الفهارس، وبعدها اطبع العناصر الثلاثة بحلقة.',expected:['orange','banana','orange','apple','orange','banana'],operations:['tuple-index','index-negative','for']},
 {id:'math-constants',page:158,title:'ثوابت الرياضيات وتحويل الزوايا',instructions:'استورد math ثم اطبع pi وe. حوّل 60 درجة إلى راديان وأعد تحويل الناتج إلى درجات، واطبع التحويلين كلًا في سطر.',expected:[Math.PI,Math.E,angle,60],operations:['math.pi','math.e','math.radians','math.degrees']},
 {id:'math-trig',page:159,title:'النسب المثلثية لزاوية',instructions:'استورد math وحوّل 60 درجة إلى راديان. اطبع الجيب ثم جيب التمام ثم الظل باستخدام sin وcos وtan.',expected:[Math.sin(angle),Math.cos(angle),Math.tan(angle)],operations:['math.radians','math.sin','math.cos','math.tan']},
 {id:'math-powers',page:159,title:'اللوغاريتمات والقوى والجذور',instructions:'باستخدام math اطبع اللوغاريتم الطبيعي للعدد 10 ثم اللوغاريتم العشري له، ثم 2 أس 8 والجذر التربيعي للعدد 20.',expected:[Math.log(10),1,256,Math.sqrt(20)],operations:['math.log','math.log10','math.pow','math.sqrt']},
 {id:'math-rounding',page:160,title:'التقريب لأعلى ولأسفل',instructions:'استورد math. اطبع السقف ثم الأرضية للقيمة 10.1657، وبعدهما الأرضية للقيمة السالبة −10.1657.',expected:[11,10,-11],operations:['math.ceil','math.floor']}
];
export function gradeSequence(source,task){
 try{
  const run=replay(source,[]),values=run.lines.map(row=>row.at(-1));
  const correct=task.expected.map((want,i)=>typeof want==='number'?Number.isFinite(values[i])&&Math.abs(values[i]-want)<1e-7:JSON.stringify(values[i])===JSON.stringify(want));
  const operations=task.operations.every(op=>run.trace.has(op));
  return {score:Math.round(100*(correct.filter(Boolean).length+Number(operations))/(correct.length+1)),feedback:correct.every(Boolean)&&operations?'تطابقت العمليات والمخرجات.':'راجع الدوال والفهارس وترتيب النتائج المطبوعة.'};
 }catch{return {score:0,feedback:'تحقق من الشيفرة واستيراد المكتبة عند الحاجة ثم أعد التشغيل.'};}
}
