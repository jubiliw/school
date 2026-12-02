import {named,result,taskId} from '../office-common/model.mjs';
const marks=[
 ['درجات سعد'],['المواد الدراسية','الاختبار الأول','الاختبار الثاني','الاختبار الثالث','الاختبار النهائي','مجموع الدرجات'],
 ['القرآن الكريم والدراسات الإسلامية',100,98,100,100],['اللغة العربية',98,96,97,97],['اللغة الإنجليزية',90,95,92,92],
 ['الرياضيات',94,95,93,94],['العلوم',97,96,100,98],['الدراسات الاجتماعية',99,100,100,100],['التربية الفنية',100,99,98,100]
];
export const tasks=[
 {id:'marks-format',title:'تنسيق خلايا جدول الدرجات',page:298,instructions:'ارفع ارتفاع الصفوف ٣–٩، وفعّل التفاف النص في E2. وسّط الدرجات في B3:E9. اكتب Max في A11 وMin في A12 واضبط زاوية النص للخليتين على ٤٥ درجة.'},
 {id:'marks-sum',title:'مجموع درجات المادة',page:304,instructions:'في F3 استخدم دالة SUM لجمع درجات المادة من B3 إلى E3. غيّر إحدى الدرجات ولاحظ تحديث المجموع.'},
 {id:'marks-table',title:'إنشاء جدول درجات سعد',page:287,instructions:'أعد إنشاء جدول الدرجات المعروض في الصفحة ٢٨٧، ابتداءً من A1. لوّن صف رؤوس الأعمدة واترك خلايا مجموع الدرجات فارغة.'},
 {id:'marks-width',title:'ضبط عرض أعمدة الدرجات',page:289,instructions:'وسّع عمود المواد الدراسية A حتى تظهر الأسماء، ثم حدد B2 واستخدم الاحتواء التلقائي لعرض العمود من أدوات الخلايا.'},
 {id:'secret',title:'الرسالة السرية',page:224,instructions:'اكتب الحرف المناسب في كل خلية: A2 ا، B3 ل، C4 ح، D5 ا، E6 س، F7 ب. اقرأ الكلمة من أعلى لأسفل.'},
 {id:'travel',title:'وجهات السفر المفضلة',page:234,instructions:'في جدول الوجهات، كبّر خط رؤوس الأعمدة واجعلها غامقة وملونة. وسّط أسماء الوجهات واختر لون تعبئة لكل منها، ثم احفظ المصنف باسم مناسب.'},
 {id:'votes',title:'احسب أصوات الرحلة',page:237,instructions:'اكتب في D2:D6 صيغ جمع تصويت الفصلين لكل وجهة. احسب مجموع كل فصل في B7 وC7. أضف صوتين لحصن نجران في الفصل أ، وراقب تغير الإجماليات. احفظ المصنف.'},
 {id:'cost',title:'ميزانية الرحلة',page:238,instructions:'تكلفة الطالب 400 ريال. اكتب صيغًا في B8 وC8 تعتمد على مجموع كل فصل في الصف 7. اجمع التكلفتين في D8 واحفظ الملف.'}
];
export const trip=[['الوجهة','الفصل أ','الفصل ب','إجمالي عدد الطلبة'],['الحِجر',1,3],['قلعة مارد',9,3],['قصر المصمك',3,7],['الدرعية التاريخية',7,7],['حصن نجران',2,6],['المجموع'],['التكلفة الإجمالية']];
export function initial(task){
 const id=taskId(task)||'secret', cells={};
 if(['marks-width','marks-format','marks-sum'].includes(id)){marks.forEach((row,i)=>row.forEach((v,j)=>cells['ABCDEF'[j]+(i+1)]={raw:String(v)}));}
 if(['travel','votes','cost'].includes(id)){trip.forEach((row,i)=>row.forEach((v,j)=>cells['ABCD'[j]+(i+1)]={raw:String(v)}));}
 if(id==='cost'){for(const col of ['B','C'])cells[col+'7']={raw:'='+[2,3,4,5,6].map(n=>col+n).join('+')};}
 return {version:1,name:'',files:[],body:{sheetName:'ورقة 1',dir:'rtl',cells,widths:{A:146},heights:{}}};
}
const error={cycle:'#CYCLE!',value:'#VALUE!',zero:'#DIV/0!',ref:'#REF!'};
function arabicDigits(s){return s.replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/٫/g,'.');}
export function evaluate(cells,address,stack=new Set(),cache=new Map()){
 if(cache.has(address))return cache.get(address);
 if(stack.has(address)||stack.size>=60)return error.cycle;
 const value=cells?.[address]?.raw??'';
 if(typeof value!=='string'||value.length>350)return error.value;
 const src=arabicDigits(value.trim());
 if(!src.startsWith('='))return src!==''&&Number.isFinite(Number(src))?Number(src):value;
 const tokens=src.slice(1).toUpperCase().match(/[A-Z]+[1-9]\d*|[A-Z]+|(?:\d*\.\d+|\d+)|[^\s]/g)||[];
 let pos=0;stack.add(address);
 function aggregate(name){
  if(tokens[pos++]!=='(')throw error.value;
  const numbers=[];
  do{
   const first=tokens[pos];
   if(/^[A-Z][1-9]\d*$/.test(first)&&tokens[pos+1]===':'){
    const last=tokens[pos+2];if(!/^[A-Z][1-9]\d*$/.test(last)||+first.slice(1)>10000||+last.slice(1)>10000)throw error.ref;
    pos+=3;
    const lo=Math.min(+first.slice(1),+last.slice(1)),hi=Math.max(+first.slice(1),+last.slice(1));
    const left=first[0]<last[0]?first[0]:last[0],right=first[0]>last[0]?first[0]:last[0];
    for(const key of Object.keys(cells)){
     const row=+key.slice(1);if(key[0]<left||key[0]>right||row<lo||row>hi)continue;
     const v=evaluate(cells,key,stack,cache);if(Object.values(error).includes(v))throw v;if(typeof v==='number')numbers.push(v);
    }
   }else if(/^[A-Z][1-9]\d*$/.test(first)&&[',',';',')'].includes(tokens[pos+1])){
    pos++;if(+first.slice(1)>10000)throw error.ref;
    const v=evaluate(cells,first,stack,cache);if(Object.values(error).includes(v))throw v;if(typeof v==='number')numbers.push(v);
   }else numbers.push(sum());
   if(tokens[pos]===')')break;
   if(![',',';'].includes(tokens[pos++]))throw error.value;
  }while(pos<tokens.length);
  if(tokens[pos++]!==')')throw error.value;
  if(name==='COUNT')return numbers.length;
  if(name==='MIN')return numbers.length?numbers.reduce((a,b)=>Math.min(a,b)):0;
  if(name==='MAX')return numbers.length?numbers.reduce((a,b)=>Math.max(a,b)):0;
  const total=numbers.reduce((a,b)=>a+b,0);
  if(name==='AVERAGE'&&!numbers.length)throw error.zero;
  return name==='AVERAGE'?total/numbers.length:total;
 }
 function atom(){
  const t=tokens[pos++];
  if(['SUM','AVERAGE','COUNT','MIN','MAX'].includes(t))return aggregate(t);
  if(t==='+'||t==='-')return (t==='-'?-1:1)*atom();
  if(t==='('){const n=sum();if(tokens[pos++]!==')')throw error.value;return n;}
  if(/^\d*\.?\d+$/.test(t))return Number(t);
  if(/^[A-Z][1-9]\d{0,4}$/.test(t)&&Number(t.slice(1))<=10000){
   const v=evaluate(cells,t,stack,cache);
   if(v==='')return 0;
   if(typeof v!=='number')throw Object.values(error).includes(v)?v:error.value;
   return v;
  }
  throw /^[A-Z]+\d+$/.test(t)?error.ref:error.value;
 }
 function mul(){let n=atom();while(['*','/'].includes(tokens[pos])){const op=tokens[pos++],v=atom();if(op==='/'&&!v)throw error.zero;n=op==='*'?n*v:n/v;}return n;}
 function sum(){let n=mul();while(['+','-'].includes(tokens[pos])){const op=tokens[pos++],v=mul();n=op==='+'?n+v:n-v;}return n;}
 let out;try{out=sum();if(pos!==tokens.length||!Number.isFinite(out))out=error.value;}catch(e){out=Object.values(error).includes(e)?e:error.value;}
 stack.delete(address);cache.set(address,out);return out;
}
function formulaWorks(cells,address,inputs,expected){
 if(!cells?.[address]?.raw?.startsWith('='))return false;
 const values=inputs.map(a=>evaluate(cells,a));if(values.some(v=>typeof v!=='number'))return false;
 if(evaluate(cells,address)!==expected(values))return false;
 return inputs.every((a,i)=>{const copy={...cells,[a]:{raw:String(values[i]+3)}};const changed=values.slice();changed[i]+=3;return evaluate(copy,address)===expected(changed);});
}
const sum=xs=>xs.reduce((a,b)=>a+b,0);
export function grade(state,task){
 const cells=state?.body?.cells||{};const id=taskId(task)||'secret',checks=[];
 if(id==='marks-table'){
  marks.forEach((row,i)=>row.forEach((v,j)=>{const a='ABCDEF'[j]+(i+1);checks.push([String(evaluate(cells,a)).trim()===String(v),a]);}));
  checks.push([[...'ABCDEF'].every(c=>cells[c+'2']?.fill&&cells[c+'2'].fill!=='#ffffff'),'تعبئة صف الرؤوس'],[Array.from({length:7},(_,i)=>cells['F'+(i+3)]?.raw??'').every(v=>v===''),'ترك عمود المجموع فارغًا']);
 }else if(id==='marks-sum'){
  checks.push([/^=\s*SUM\s*\(/i.test(cells.F3?.raw||''),'استخدام دالة SUM'],[formulaWorks(cells,'F3',['B3','C3','D3','E3'],sum),'جمع درجات المادة الأربع وتحديث النتيجة عند تغيرها']);
 }else if(id==='marks-format'){
  const rows=[3,4,5,6,7,8,9];
  checks.push([rows.every(n=>state?.body?.heights?.[n]>30),'زيادة ارتفاع جميع الصفوف المطلوبة'],[cells.E2?.wrap===true,'التفاف نص رأس الاختبار النهائي'],[rows.every(n=>[...'BCDE'].every(c=>cells[c+n]?.align==='center')),'توسيط الدرجات'],[['Max','Min'].every((v,i)=>{const cell=cells['A'+(11+i)];return cell?.raw===v&&cell.angle===45;}),'توجيه نص Max وMin بزاوية ٤٥ درجة']);
 }else if(id==='marks-width'){
  const w=state?.body?.widths||{};
  checks.push([w.A>=182,'اتساع عمود المواد'],[Number.isFinite(w.B)&&w.B!==85&&w.B>=60,'ضبط عرض عمود الاختبار'],[marks.every((row,i)=>row.every((v,j)=>String(evaluate(cells,'ABCDEF'[j]+(i+1)))===String(v))),'بقاء البيانات الأصلية']);
 }else if(id==='secret')Object.entries({A2:'ا',B3:'ل',C4:'ح',D5:'ا',E6:'س',F7:'ب'}).forEach(([a,v])=>checks.push([cells[a]?.raw?.trim()===v,a+' = '+v]));
 else if(id==='travel'){
  for(const col of ['A','B','C']){const c=cells[col+'1'];checks.push([!!c?.bold&&c.size>14&&!!c.color,'تنسيق رأس '+col]);}
  for(let i=2;i<=6;i++)checks.push([!!cells['A'+i]?.fill&&cells['A'+i]?.align==='center','تعبئة وتوسيط A'+i]);checks.push([named(state),'حفظ المصنف']);
 } else if(id==='votes'){
  for(let i=2;i<=6;i++)checks.push([formulaWorks(cells,'D'+i,['B'+i,'C'+i],sum),'صيغة جمع في D'+i]);
  for(const col of ['B','C'])checks.push([formulaWorks(cells,col+'7',[2,3,4,5,6].map(i=>col+i),sum),'مجموع الفصل في '+col+'7']);
  checks.push([evaluate(cells,'B6')===4,'إضافة الصوتين إلى B6'],[named(state),'حفظ المصنف']);
 } else if(id==='cost'){
  for(const col of ['B','C'])checks.push([formulaWorks(cells,col+'8',[col+'7'],v=>v[0]*400),'حساب التكلفة في '+col+'8']);
  checks.push([formulaWorks(cells,'D8',['B8','C8'],sum),'جمع التكلفتين في D8'],[named(state),'حفظ المصنف']);
 }else return {score:0,feedback:'تدريب غير معروف'};
 return result(checks);
}
