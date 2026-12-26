export const driveBlocks=Object.freeze(['A','B','A',null,'C','B',null,'C','A',null,'B',null]);
export function compact(blocks){
 const files=[...new Set(blocks.filter(Boolean))];
 return [...files.flatMap(file=>blocks.filter(value=>value===file)),...blocks.filter(value=>value===null)];
}
export function displayDrive(body,state,h,btn,apply,render){
 let step=0;
 const draw=()=>{
  body.replaceChildren(h('h3',['هذا الكمبيوتر الشخصي','خصائص القرص المحلي C','أدوات القرص','تحسين محركات الأقراص'][step]));
  if(step>0)body.append(btn('رجوع',()=>{step--;draw();}));
  if(step<3){
   body.append(btn(['خصائص القرص المحلي C','أدوات','تحسين محركات الأقراص'][step],()=>{step++;draw();}));
   return;
  }
  const blocks=state.settings.driveOptimized?compact(driveBlocks):driveBlocks;
  const grid=h('div');grid.dir='ltr';grid.setAttribute('aria-label','توزيع ملفات التدريب على القرص');
  for(const block of blocks){
   const cell=h('span',block||'—');cell.style.cssText='display:inline-block;text-align:center;padding:.5em;margin:.1em;border:1px solid currentColor';grid.append(cell);
  }
  body.append(h('p','القرص المحلي C · محرك أقراص ثابتة تدريبي'),grid);
  if(state.settings.driveOptimized)body.append(h('output','اكتمل التحسين. أصبحت أجزاء كل ملف متجاورة.'));
  else body.append(btn('تحسين القرص C',()=>{if(apply({type:'settings',settings:{driveOptimized:true}}))render();}));
 };
 if(state.settings.driveOptimized)step=3;
 draw();
}
