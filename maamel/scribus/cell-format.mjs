import {el,field,select} from '../office-common/ui.mjs';

export function paintCell(cell,style){
 if(!style)return;
 cell.style.backgroundColor=style.fill||'';
 cell.style.verticalAlign=style.align||'';
 if(style.border)cell.style.borderStyle=style.border;
 if(style.width!==undefined)cell.style.borderWidth=style.width+'px';
 if(style.shade!==undefined)cell.style.borderColor='color-mix(in srgb, #334155 '+style.shade+'%, white)';
}

export function formatPanel(host,frame,save,render){
 const options=frame.cells.flatMap((row,i)=>row.map((_,j)=>[i+','+j,'صف '+(i+1)+'، عمود '+(j+1)]));
 const panel=el('div'),choose=select('حدد خلية للتنسيق',options,show);
 host.append(field('حدد خلية للتنسيق',choose),panel);
 function show(){
  const key=choose.value,style=frame.cellStyles?.[key]||{};
  function set(name,value){frame.cellStyles??={};frame.cellStyles[key]={...frame.cellStyles[key],[name]:value};save();render();}
  const color=el('input');color.type='color';color.value=style.fill||'#ffffff';color.oninput=()=>set('fill',color.value);
  function choice(label,key,values,initial){
   const n=select(label,values,v=>set(key,v));n.value=style[key]||initial;return field(label,n);
  }
  function numeric(label,key,initial,max){
   const n=el('input');n.type='number';n.min=0;n.max=max;n.value=style[key]??initial;n.onchange=()=>{n.value=Math.min(max,Math.max(0,Math.round(Number(n.value)||0)));set(key,Number(n.value));};return field(label,n);
  }
  panel.replaceChildren(field('تعبئة الخلية',color),choice('نوع حد الخلية','border',[['solid','متصل'],['dashed','متقطع'],['double','مزدوج']],'solid'),numeric('عرض حد الخلية','width',1,12),numeric('تظليل حد الخلية (%)','shade',100,100),choice('محاذاة نص الخلية','align',[['top','أعلى'],['middle','الوسط'],['bottom','أسفل']],'top'));
 }
 show();
}
