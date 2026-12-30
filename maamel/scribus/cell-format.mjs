import {el,field,select,button} from '../office-common/ui.mjs';

export function paintCell(cell,style){
 if(!style)return;
 cell.style.backgroundColor=style.fill||'';
 if(style.rightInset!==undefined)cell.style.paddingRight='calc(var(--pub-mm, 1mm) * '+style.rightInset+')';
 cell.style.verticalAlign=style.align||'';
 if(style.border)cell.style.borderStyle=style.border;
 if(style.width!==undefined)cell.style.borderWidth=style.width+'px';
 if(style.shade!==undefined)cell.style.borderColor='color-mix(in srgb, #334155 '+style.shade+'%, white)';
}

export function insertColumns(frame,index,count){
 const width=frame.cells[0].length;
 if(!Number.isInteger(index)||index<0||index>width||!Number.isInteger(count)||count<1||width+count>10)return false;
 for(const row of frame.cells)row.splice(index,0,...Array(count).fill(''));
 const styles={};
 for(const [key,style] of Object.entries(frame.cellStyles||{})){
  const [r,c]=key.split(',').map(Number);styles[r+','+(c<index?c:c+count)]=style;
 }
 frame.cellStyles=styles;return true;
}
export function formatPanel(host,frame,save,render,rebuild){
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
  const count=el('input');count.type='number';count.value='1';count.min=1;count.max=10-frame.cells[0].length;
  const where=select('موضع الإدراج',[['first','بداية الجدول'],['before','قبل الخلية المحددة'],['after','بعد الخلية المحددة']],()=>{});
  const insert=button('إدراج أعمدة',()=>{const col=Number(key.split(',')[1]);
   if(insertColumns(frame,where.value==='first'?0:col+Number(where.value==='after'),count.valueAsNumber)){save();rebuild();}
  });insert.disabled=frame.cells[0].length>=10;
  panel.replaceChildren(field('عدد الأعمدة الجديدة',count),field('موضع الإدراج',where),insert,numeric('مسافة النص من اليمين (مم)','rightInset',0,20),field('تعبئة الخلية',color),choice('نوع حد الخلية','border',[['solid','متصل'],['dashed','متقطع'],['double','مزدوج']],'solid'),numeric('عرض حد الخلية','width',1,12),numeric('تظليل حد الخلية (%)','shade',100,100),choice('محاذاة نص الخلية','align',[['top','أعلى'],['middle','الوسط'],['bottom','أسفل']],'top'));
 }
 show();
}
