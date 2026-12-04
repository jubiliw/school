import {el,field,select} from '../office-common/ui.mjs';
import {diagramElement,layouts} from '../word/diagram.mjs';
import {drawChart} from '../sheets/charts.mjs';

export function graphicDialog(ui,kind,old,commit){
 const diagram=kind==='diagram', nodes=[];
 if(diagram){
  const layout=select('التخطيط',Object.entries(layouts),()=>{}),color=el('input'),labels=el('textarea');
  layout.value=old?.layout||'list'; color.type='color';color.value=old?.color||'#bee6db';
  labels.rows=5;labels.maxLength=1200;labels.value=old?.labels?.join('\n')||'';
  nodes.push(field('تخطيط الرسم',layout),field('لون الأشكال',color),field('عنصر في كل سطر',labels));
  ui.dialog('SmartArt',nodes,[['تطبيق',()=>{
   const items=labels.value.split('\n').map(v=>v.trim()).filter(Boolean);
   if(!items.length||items.length>24){ui.notify('أدخل من عنصر إلى ٢٤ عنصرًا.');return false}
   commit({layout:layout.value,labels:items,color:color.value});
  }]]);return;
 }
 const table=el('table'),grid=[],unit=el('input');
 unit.type='number';unit.min='0.01';unit.step='any';unit.value=old?.unit||25;
 for(let r=0;r<5;r++){
  const row=table.insertRow();grid[r]=[];
  for(let c=0;c<5;c++){
   const cell=row.insertCell();
   if(!r&&!c){cell.textContent='الفترة';continue}
   const input=el('input');input.style.width='5em';input.maxLength=32;
   if(r&&c){input.type='number';input.step='any'}
   input.setAttribute('aria-label','صف '+(r+1)+' عمود '+(c+1));input.value=old?.grid?.[r]?.[c]??'';
   cell.append(input);grid[r][c]=input;
  }
 }
 const wrap=el('div');wrap.style.overflowX='auto';wrap.append(table);
 ui.dialog('بيانات المخطط الخطي',[wrap,field('الوحدة الرئيسية للمحور الرأسي',unit)],[['تطبيق',()=>{
  const data=grid.map((row,r)=>Array.from({length:5},(_,c)=>row[c]?.value.trim()||''));
  const step=Number(unit.value);
  if(!(step>0&&Number.isFinite(step))||data.some((row,r)=>row.some((v,c)=>(r||c)&&(!v||(r&&c&&!Number.isFinite(Number(v))))))){ui.notify('أكمل أسماء الفئات والسلاسل والقيم ووحدة المحور.');return false}
  commit({grid:data,unit:step});
 }]]);
}
export function slideGraphic(o){
 if(o.kind==='diagram')return diagramElement({...o,items:o.labels});
 const node=el('div'),[names,...rows]=o.grid;
 drawChart(node,{kind:'line',title:'المخطط الخطي',unit:o.unit},{labels:rows.map(r=>r[0]),series:names.slice(1).map((name,i)=>({name,points:rows.map(r=>Number(r[i+1]))}))});
 const svg=node.querySelector('svg');if(svg){svg.style.width='100%';svg.style.height='auto'}return node;
}
