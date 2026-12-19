import {algorithmGrade} from './algorithms.mjs';
import {taskId,result} from '../office-common/model.mjs';
export const tasks=[
 {id:'two-number-mean',page:127,title:'مخطط متوسط رقمين',instructions:'رتّب خطوات إدخال رقمين وحساب متوسطهما وعرضه. مثّل الإدخال والإخراج بمتوازي الأضلاع والحساب بمستطيل، ثم صل الأشكال بين البداية والنهاية.'},
 {id:'three-grade-mean',page:128,title:'مخطط متوسط درجات ثلاث مواد',instructions:'ارسم تسلسل إدخال ثلاث درجات، ثم حساب مجموعها وقسمته على ثلاثة، ثم طباعة المتوسط. أضف البداية والنهاية ووصل الأسهم.'},
 {id:'km-to-miles',page:129,title:'مخطط التحويل من كيلومترات إلى أميال',instructions:'اكتب خطوات تحويل المسافة داخل الأشكال المناسبة. ابدأ بإدخال الكيلومترات ثم اقسمها على 1.61 واعرض الناتج بالأميال. صل الخطوات من البداية إلى النهاية.'},
{id:'format-shape',page:80,title:'تنسيق نص الشكل',instructions:'أدخل نصًا في شكل مستدير. اختر خط Tahoma بحجم 24 وطبّق الغامق.'},{id:'farm-flow',page:88,title:'سير عمل الإنتاج الزراعي',instructions:'مثّل خطوات الإنتاج الزراعي بأشكال مناسبة واربطها بأسهم تبين ترتيبها.'},{id:'nutrition-analysis',page:109,title:'تحليل تطبيق غذائي',instructions:'ارسم سير تحليل متطلبات التطبيق لحساب السعرات واقتراح الخطط والنصائح. صدّر المخطط إلى PDF مع تضمين نسخة قابلة للتحرير.'}];
export const shapes={terminal:'بداية أو نهاية',io:'إدخال أو إخراج',process:'عملية',decision:'قرار',document:'مستند',text:'مربع نص'};
export const initial=()=>({name:'',nodes:[],edges:[]});
export function grade(s,task){
 const nodes=Array.isArray(s?.nodes)?s.nodes:[],edges=Array.isArray(s?.edges)?s.edges:[];
 const used=nodes.filter(n=>Object.hasOwn(shapes,n.type)&&n.label?.trim()),ids=new Set(used.map(n=>n.id)),links=edges.filter(e=>e.from!==e.to&&ids.has(e.from)&&ids.has(e.to));
 const algorithm=algorithmGrade(taskId(task),used,links);if(algorithm)return algorithm;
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
