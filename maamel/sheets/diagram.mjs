import {button,el,field,select} from '../office-common/ui.mjs';
const palettes={green:['#176052','#247365'],blue:['#204a74','#30618d'],color:['#27588b','#386344','#834758']};
export function diagramEditor(ui,body,refresh,current){
 const labels=el('textarea');labels.rows=5;labels.maxLength=1800;labels.value=(current?.items||[]).join('\n');
 const layout=select('التخطيط',[['list','قائمة'],['vertical','قائمة مربعات عمودية'],['process','عملية']],()=>{}),tone=select('الألوان',[['green','أخضر'],['blue','أزرق'],['color','ألوان متعددة']],()=>{}),style=select('النمط',[['flat','مسطح'],['raised','بارز'],['cartoon','رسوم متحركة']],()=>{});
 layout.value=current?.layout||'list';tone.value=current?.tone||'green';style.value=current?.style||'flat';
 ui.dialog('رسم SmartArt',[layout,field('نص كل شكل في سطر مستقل',labels),tone,style],[['تطبيق',()=>{
  const items=labels.value.split('\n').map(v=>v.trim()).filter(Boolean);
  if(!items.length)return false;
  const drawing={layout:layout.value,tone:tone.value,style:style.value,items};
  if(current)Object.assign(current,drawing);else (body.diagrams||=[]).push(drawing);
  ui.touch();refresh();
 }]]);
}
export function drawDiagrams(host,ui,body,refresh){
 for(const d of body.diagrams||[]){
  const section=el('section'),shapes=el('ol');shapes.setAttribute('aria-label','رسم SmartArt');
  shapes.style.cssText='display:flex;flex-wrap:wrap;gap:12px;margin:12px;padding:0;list-style:none';
  if(d.layout==='vertical'){shapes.style.flexDirection='column';shapes.style.maxWidth='34rem';}
  const palette=palettes[d.tone]||palettes.green;
  for(const [i,v] of d.items.entries()){
   const node=el('li',(d.layout==='process'?(i+1)+' · ':'')+v);
   node.style.cssText='padding:10px 18px;white-space:pre-wrap;overflow-wrap:anywhere;border-radius:8px;color:white';
   node.style.background=palette[i%palette.length];if(d.style==='raised')node.style.boxShadow='0 4px 0 #233c48';if(d.style==='cartoon'){node.style.border='3px solid #22303a';node.style.boxShadow='4px 4px 0 #22303a';}shapes.append(node);
  }
  section.append(shapes,button('تعديل الرسم',()=>diagramEditor(ui,body,refresh,d)),button('حذف الرسم',()=>{body.diagrams.splice(body.diagrams.indexOf(d),1);ui.touch();refresh();}));host.append(section);
 }
}
