import {result} from '../office-common/model.mjs';
const clean=value=>String(value??'').toLowerCase().replace(/[٠-٩]/g,c=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(c))).replace(/[أإآ]/g,'ا').replace(/[\u064b-\u065f؟?\s]/g,'').replaceAll('≥','>=');
const tests=new Map([['g<0org>10',g=>g<0||g>10],['g<0اوg>10',g=>g<0||g>10],['g>=8',g=>g>=8],['g>=5',g=>g>=5]]);
export function gradeFlow(nodes,edges){
 const directed=edges.filter(e=>!e.kind||e.kind==='forward'),index=new Map(nodes.map(n=>[n.id,n]));
 function evaluate(g){
  let n=nodes.find(n=>n.type==='terminal'&&!directed.some(e=>e.to===n.id)),answer='',input=false;
  const seen=new Set();
  while(n&&!seen.has(n.id)){
   seen.add(n.id);const links=directed.filter(e=>e.from===n.id),label=clean(n.label);
   if(n.type==='terminal'&&seen.size>1)return !links.length&&input?answer:'';
   let outgoing=links;
   if(n.type==='decision'){
    const condition=tests.get(label);if(!condition||!input||links.length!==2)return '';
    outgoing=links.filter(e=>clean(e.label)===(condition(g)?'نعم':'لا'));
   }else if(n.type==='io'){
    if(!input&&label.includes('g'))input=true;
    else if(input&&!answer)answer=label.replace(/^اطبع/,'');
    else return '';
   }
   n=outgoing.length===1?index.get(outgoing[0].to):null;
  }
  return '';
 }
 return result([[-1,'درجة غير صالحة'],[11,'درجة غير صالحة'],[0,'اجتهد أكثر'],[4,'اجتهد أكثر'],[5,'جيد جدا'],[7,'جيد جدا'],[8,'ممتاز'],[10,'ممتاز']].map(([g,answer])=>[evaluate(g)===clean(answer),'تتبّع الدرجة '+g]));
}
