import {el,field,select} from '../office-common/ui.mjs';

const measures=[
 ['start','قبل النص (سم)',0,12,0],['end','بعد النص (سم)',0,12,0],
 ['amount','مقدار المسافة الخاصة (سم)',0,12,1.25],
 ['before','قبل الفقرة (نقطة)',0,240,0],['after','بعد الفقرة (نقطة)',0,240,0],
 ['lines','تباعد الأسطر (مضاعف)',0.5,6,1]
];
export function layoutValues(source={}){
 const value={special:['first','hanging'].includes(source?.special)?source.special:'none'};
 for(const [key,,min,max,fallback] of measures){
  const n=source?.[key];
  value[key]=Number.isFinite(n)&&n>=min&&n<=max?n:fallback;
 }
 return value;
}
export function displayLayout(node,source){
 const value=layoutValues(source);
 node.dataset.paragraphLayout=JSON.stringify(value);
 node.style.marginInlineStart=value.start+'cm';node.style.marginInlineEnd=value.end+'cm';
 node.style.marginTop=value.before+'pt';node.style.marginBottom=value.after+'pt';
 node.style.lineHeight=String(value.lines);
 node.style.paddingInlineStart=value.special==='hanging'?value.amount+'cm':'';
 node.style.textIndent=value.special==='none'?'':(value.special==='hanging'?-value.amount:value.amount)+'cm';
}
export function readLayout(node){
 try{return layoutValues(JSON.parse(node.dataset.paragraphLayout));}catch{return undefined;}
}
export function editLayout(nodes,ui,done){
 if(!nodes.length)return ui.notify('ضع المؤشر داخل الفقرة.');
 const first=nodes[0],current=readLayout(first)??layoutValues({special:first.style.textIndent.startsWith('-')?'hanging':first.style.textIndent?'first':'none'});
 const special=select('خاصة',[['none','بلا'],['first','السطر الأول'],['hanging','معلقة']],()=>{});special.value=current.special;
 const fields=[field('المسافة البادئة الخاصة',special)],inputs={};
 for(const [key,label,min,max] of measures){
  const input=el('input');input.type='number';input.min=min;input.max=max;input.step='any';input.required=true;input.value=current[key];
  inputs[key]=input;fields.push(field(label,input));
 }
 ui.dialog('إعدادات الفقرة',fields,[['موافق',()=>{
  if(Object.values(inputs).some(input=>!input.reportValidity()))return false;
  const value={special:special.value};
  for(const [key,input] of Object.entries(inputs))value[key]=input.valueAsNumber;
  for(const node of nodes)displayLayout(node,value);
  done();
 }]]);
}
