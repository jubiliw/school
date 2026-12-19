import {el,field,select} from '../office-common/ui.mjs';

const patterns={diamonds:'معينات',stripes:'خطوط مائلة',double:'خط مزدوج'};
const colorPattern=/^#[0-9a-f]{6}$/i;
export function validPageBorder(border){
 return border&&Object.hasOwn(patterns,border.pattern)&&colorPattern.test(border.color)
  &&Number.isFinite(border.width)&&border.width>=2&&border.width<=16;
}
export function paintPageBorder(element,border){
 if(!validPageBorder(border)){element.style.border='';element.style.borderImage='';return;}
 const {pattern,color,width}=border;
 element.style.border=width+'px '+(pattern==='double'?'double':'solid')+' '+color;
 element.style.borderImage='';
 if(pattern==='double')return;
 const drawing=pattern==='diamonds'?'<path d="M8 0l8 8-8 8-8-8Z"/>':'<path d="M0 0h7L0 7Zm16 0v7L7 16H0Z"/>';
 const tile='<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><defs><pattern id="p" width="16" height="16" patternUnits="userSpaceOnUse"><g fill="'+color+'">'+drawing+'</g></pattern></defs><rect width="48" height="48" fill="url(#p)"/></svg>';
 element.style.borderImage='url("data:image/svg+xml,'+encodeURIComponent(tile)+'") 16 round';
}
export function pageBorderDialog(ui,previous,save){
 const sample=el('div','معاينة حدود الصفحة');sample.style.padding='1em';
 const pattern=select('النقش',[['none','بلا حدود'],...Object.entries(patterns)],preview);
 const color=el('input'),width=el('input');
 const original=validPageBorder(previous)?previous:null;
 pattern.value=original?.pattern??'none';color.type='color';color.value=original?.color??'#337455';
 width.type='number';width.required=true;width.min=2;width.max=16;width.value=original?.width??6;
 function value(){return {pattern:pattern.value,color:color.value,width:width.valueAsNumber};}
 function preview(){paintPageBorder(sample,value());}
 color.oninput=width.oninput=preview;preview();
 ui.dialog('حدود الصفحة',[field('النقش',pattern),field('لون الإطار',color),field('عرض الإطار بالبكسل',width),sample],[['موافق',()=>{
  if(pattern.value==='none'){save(null);return;}
  if(!width.reportValidity())return false;
  save(value());
 }]]);
}
