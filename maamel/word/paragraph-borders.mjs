import {el,field,select} from '../office-common/ui.mjs';
export const sides=['Top','Bottom','Left','Right'];
const styles=['solid','double','dashed','dotted'];
export function applyEdges(node,edges){
 for(const side of sides){
  const edge=edges[side];
  node.style['border'+side]=edge&&styles.includes(edge.style)&&Number.isFinite(edge.width)&&edge.width>0&&edge.width<=12&&/^#[0-9a-f]{6}$/i.test(edge.color)
   ?edge.width+'pt '+edge.style+' '+edge.color:'';
 }
}
function hex(color){
 if(/^#[0-9a-f]{6}$/i.test(color))return color;
 const rgb=color.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
 return rgb?'#'+rgb.slice(1).map(v=>Number(v).toString(16).padStart(2,'0')).join(''):'#47616a';
}
export function readEdges(node){
 const edges={};
 for(const side of sides){
  const style=node.style['border'+side+'Style'];
  if(!styles.includes(style))continue;
  const width=node.style['border'+side+'Width'];
  edges[side]={style,color:hex(node.style['border'+side+'Color']),width:parseFloat(width)*(width.endsWith('pt')?1:.75)};
 }
 return edges;
}
export function editBorders(nodes,ui,done){
 if(!nodes.length)return ui.notify('ضع المؤشر داخل الفقرة.');
 const current=readEdges(nodes[0]),first=Object.values(current)[0];
 const style=select('نمط الخط',[['solid','متصل'],['double','مزدوج'],['dashed','متقطع'],['dotted','منقط']],()=>{});
 const width=el('input'),color=el('input');width.type='number';width.step='any';width.min=.25;width.max=12;width.required=true;
 style.value=first?.style??'solid';width.value=first?.width??2;color.type='color';color.value=first?.color??'#47616a';
 const controls=[field('النمط',style),field('العرض بالنقاط',width),field('اللون',color)],boxes={};
 for(const [i,side] of sides.entries()){
  const box=el('input');box.type='checkbox';box.checked=!!current[side];boxes[side]=box;
  controls.push(field(['الحد العلوي','الحد السفلي','الحد الأيسر','الحد الأيمن'][i],box));
 }
 ui.dialog('حدود الفقرة وتظليلها',controls,[['موافق',()=>{
  if(!width.reportValidity())return false;
  const edges={};
  for(const side of sides)if(boxes[side].checked)edges[side]={style:style.value,width:width.valueAsNumber,color:color.value};
  for(const node of nodes)applyEdges(node,edges);
  done();
 }]]);
}
