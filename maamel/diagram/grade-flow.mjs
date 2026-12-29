import {result} from '../office-common/model.mjs';
const clean=value=>String(value??'').toLowerCase().replace(/[٠-٩]/g,c=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(c))).replace(/[أإآ]/g,'ا').replace(/[\u064b-\u065f؟?\s]/g,'').replaceAll('≥','>=');
const tests=new Map([['g<0org>10',g=>g<0||g>10],['g<0اوg>10',g=>g<0||g>10],['g>=8',g=>g>=8],['g>=5',g=>g>=5]]);
const ageTests=new Map([['age>=18',n=>n>=18],['age<18',n=>n<18]]);
export function gradeFlow(nodes,edges,driving=false){
 const directed=edges.filter(e=>!e.kind||e.kind==='forward'),index=new Map(nodes.map(n=>[n.id,n]));
 function evaluate(g){
  let n=nodes.find(n=>n.type==='terminal'&&!directed.some(e=>e.to===n.id)),answer='',input=false;
  const seen=new Set();
  while(n&&!seen.has(n.id)){
   seen.add(n.id);const links=directed.filter(e=>e.from===n.id),label=clean(n.label);
   if(n.type==='terminal'&&seen.size>1)return !links.length&&input?answer:'';
   let outgoing=links;
   if(n.type==='decision'){
    const condition=(driving?ageTests:tests).get(label);if(!condition||!input||links.length!==2)return '';
    outgoing=links.filter(e=>clean(e.label)===(condition(g)?'نعم':'لا'));
   }else if(n.type==='io'){
    if(!input&&(driving?/^(ادخل|اقرا|input)?age$/.test(label):label.includes('g')))input=true;
    else if(input&&!answer)answer=label.replace(/^اطبع/,'');
    else return '';
   }
   n=outgoing.length===1?index.get(outgoing[0].to):null;
  }
  return '';
 }
 if(driving)return result([15,17,18,22].map(age=>[evaluate(age)===(age>=18?'yes':'no'),'تتبّع العمر '+age]));
 return result([[-1,'درجة غير صالحة'],[11,'درجة غير صالحة'],[0,'اجتهد أكثر'],[4,'اجتهد أكثر'],[5,'جيد جدا'],[7,'جيد جدا'],[8,'ممتاز'],[10,'ممتاز']].map(([g,answer])=>[evaluate(g)===clean(answer),'تتبّع الدرجة '+g]));
}

export function absoluteFlow(nodes,edges){
 const directed=edges.filter(e=>!e.kind||e.kind==='forward');
 const byId=new Map(nodes.map(n=>[n.id,n]));
 const start=nodes.find(n=>n.type==='terminal'&&!directed.some(e=>e.to===n.id));
 function trace(input){
  let node=start,value=input,read=false,decided=false,output;
  const seen=new Set();
  while(node&&!seen.has(node.id)){
   seen.add(node.id);
   const label=clean(node.label);let next=directed.filter(e=>e.from===node.id);
   if(node.type==='terminal'&&node!==start)return !next.length&&decided&&output===Math.abs(input);
   if(node.type==='io'){
    if(!read&&/^(ادخل|اقرا|input)num$/.test(label))read=true;
    else if(decided&&output===undefined&&/^(اطبعnum|print\(num\))$/.test(label))output=value;
    else return false;
   }else if(node.type==='decision'){
    if(!read||decided||!['num>=0','num<0'].includes(label)||next.length!==2)return false;
    decided=true;
    const condition=label==='num<0'?value<0:value>=0;
    next=next.filter(e=>clean(e.label)===(condition?'نعم':'لا'));
   }else if(node.type==='process'){
    if(!decided||output!==undefined||!['num=-num','num=num*-1','num=num*(-1)'].includes(label))return false;
    value=-value;
   }else if(node!==start)return false;
   node=next.length===1?byId.get(next[0].to):undefined;
  }
  return false;
 }
 return result([18,-7,0,-12].map(input=>[trace(input),'اختبار المدخل '+input]));
}

export function liftFlow(nodes,edges){
 const directed=edges.filter(e=>!e.kind||e.kind==='forward');
 const next=id=>directed.filter(e=>e.from===id);
 const byId=new Map(nodes.map(n=>[n.id,n]));
 const first=nodes.find(n=>n.type==='terminal'&&!directed.some(e=>e.to===n.id));
 const inputs=new Set(['capacity','a','b','c']);
 function follows(total,capacity){
  let node=first,stage=0;
  while(node&&stage<=6){
   const label=clean(node.label).replaceAll('≤','<=');
   let outgoing=next(node.id);
   if(stage===0&&node.type!=='terminal')return false;
   if(stage===1){
    if(node.type!=='io')return false;
    const names=new Set(label.replace(/^(ادخل|اقرا|input)/,'').split(/[,،]/));
    if(names.size!==4||![...inputs].every(k=>names.has(k)))return false;
   }
   if(stage===2){
    if(node.type!=='process'||!label.startsWith('total='))return false;
    if(label.slice(6).split('+').sort().join(',')!=='a,b,c')return false;
   }
   if(stage===3){
    if(node.type!=='decision'||outgoing.length!==2)return false;
    const allowed=total<=capacity;
    const test={'total<=capacity':allowed,'capacity>=total':allowed,'total>capacity':!allowed,'capacity<total':!allowed};
    if(!Object.hasOwn(test,label))return false;
    outgoing=outgoing.filter(e=>clean(e.label)===(test[label]?'نعم':'لا'));
   }
   if(stage===4&&(node.type!=='io'||label.replace(/^اطبع/,'')!==(total<=capacity?'ok':'over')))return false;
   if(stage===5)return node.type==='terminal'&&node!==first&&!outgoing.length;
   node=outgoing.length===1?byId.get(outgoing[0].to):null;
   stage++;
  }
  return false;
 }
 return result([190,200,201].map(total=>[follows(total,200),'تتبّع حمولة '+total+' وسعة 200']));
}

export function classFileFlow(nodes,edges){
 const normal=s=>String(s||'').trim().toLowerCase().replace(/\s+/g,'').replaceAll('≥','>=').replaceAll('؟','');
 const find=(type,label)=>nodes.find(n=>n.type===type&&normal(n.label)===label);
 const start=find('terminal','بداية'),end=find('terminal','نهاية');
 const more=find('decision','طالبآخر'),read=find('io','الاسم،الدرجة')||find('io','الاسم,الدرجة');
 const pass=find('decision','الدرجة>=50'),success=find('io','success.txt'),fails=find('io','fails.txt');
 const next=n=>n?edges.filter(e=>e.from===n.id&&(!e.kind||e.kind==='forward')):[];
 const leads=(a,b,label)=>b&&next(a).some(e=>e.to===b.id&&(!label||normal(e.label)===label));
 return result([
  [next(start).length===1&&leads(start,more),'بدء حلقة المرور على الطلبة'],
  [next(more).length===2&&leads(more,read,'نعم')&&leads(more,end,'لا')&&!next(end).length,'القراءة أو الإنهاء حسب بقاء سجل'],
  [next(read).length===1&&leads(read,pass),'اختبار درجة الطالب المقروء'],
  [next(pass).length===2&&leads(pass,success,'نعم')&&leads(pass,fails,'لا'),'توجيه الحالات إلى الملف الصحيح'],
  [next(success).length===1&&next(fails).length===1&&leads(success,more)&&leads(fails,more),'فحص بقاء سجل جديد بعد الكتابة في أي ملف']
 ]);
}
