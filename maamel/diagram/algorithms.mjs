import {result} from '../office-common/model.mjs';

const start=['terminal',/بدا|ابدا|start/i,'بداية المخطط'];
const finish=['terminal',/نهاي|انهاء|انته|end/i,'نهاية المخطط'];
const show=['io',/اطبع|اعرض|عرض|اظهر|اظهار|print|output/i,'إخراج النتيجة'];
const descriptions={
 'two-number-mean':[['io',/رقم|عدد|input/i,'إدخال الرقمين'],['process',/متوسط|معدل|average|\/\s*2/i,'حساب المتوسط'],show],
 'three-grade-mean':[['io',/درج|مواد|input/i,'إدخال الدرجات'],['process',/مجموع|جمع|sum|\+/i,'حساب المجموع'],['process',/متوسط|معدل|average|\/\s*3/i,'قسمة المجموع على ثلاثة'],show],
 'km-to-miles':[['io',/كيلو|km/i,'إدخال المسافة بالكيلومترات'],['process',/(?:قسم|اقسم|تقسيم|\/|÷).*1[.٫]61/i,'القسمة على 1.61'],show]
};
export function algorithmGrade(id,nodes,edges){
 if(!Object.hasOwn(descriptions,id))return null;
 const steps=[start,...descriptions[id],finish];
 const matches=steps.map(([type,pattern])=>nodes.filter(n=>n.type===type&&pattern.test(n.label.normalize('NFKC').replace(/[أإآ]/g,'ا').replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)))));
 const checks=steps.map((step,i)=>[matches[i].length>0,step[2]]);
 const next=new Map(edges.map(e=>[e.from,e.to]));
 let ordered=nodes.length===steps.length&&edges.length===steps.length-1&&next.size===edges.length;
 if(ordered){
  let node=matches[0][0];const visited=new Set();
  for(const candidates of matches){
   if(!node||visited.has(node.id)||!candidates.includes(node)){ordered=false;break;}
   visited.add(node.id);node=nodes.find(n=>n.id===next.get(node.id));
  }
 }
 return result([...checks,[ordered,'الأسهم تصل الخطوات بالتسلسل الصحيح']]);
}
