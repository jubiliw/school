import {el,field,select,button} from '../office-common/ui.mjs';

const icons=[
 ['asia','آسيا','🌏','اسيا آسيا قارة قارات continent asia'],
 ['africa','أفريقيا','🌍','افريقيا إفريقيا أفريقيا قارة قارات continent africa'],
 ['americas','الأمريكتان','🌎','أمريكا امريكا قارة قارات continent america'],
 ['calendar','تقويم','🗓','تاريخ موعد calendar date'],
 ['clock','ساعة','◷','وقت موعد clock'],
 ['tasks','قائمة مهام','☑','مشروع مشاريع تدريب واجب task checklist'],
 ['note','ملاحظة','✎','ورقة واجب مشروع note'],
 ['celebration','احتفال','★','يوم التأسيس احتفالات celebration']
];
export function findIcons(query=''){
 const term=query.trim().toLowerCase();
 return icons.filter(([,label,,keywords])=>(label+' '+keywords).toLowerCase().includes(term));
}
export function iconElement(icon){
 const item=icons.find(([id])=>id===icon?.id);
 if(!item)return null;
 const span=el('span',item[2]);span.setAttribute('role','img');span.setAttribute('aria-label',item[1]);
 span.style.display='inline-block';span.style.marginInline='0.2em';
 span.style.fontSize=Math.min(64,Math.max(12,Number(icon.size)||20))+'px';
 span.style.transform='rotate('+Math.max(-180,Math.min(180,Number(icon.angle)||0))+'deg)';
 if(icon.shadow)span.style.textShadow='1px 2px 3px #657478';
 return span;
}
export function chooseIcon(ui,previous,save){
 const search=el('input'),list=el('div'),sample=el('output'),notice=el('p');
 let id=previous?.id;
 search.type='search';search.placeholder='تقويم، مشروع، تاريخ…';
 const size=el('input');size.type='number';size.min=12;size.max=64;size.required=true;size.value=previous?.size||20;
 const angle=select('التدوير',[-90,-45,0,45,90,180].map(n=>[String(n),n+'°']),preview);angle.value=String(previous?.angle??0);
 const shadow=el('input');shadow.type='checkbox';shadow.checked=!!previous?.shadow;
 const value=()=>({id,size:size.valueAsNumber,angle:Number(angle.value),shadow:shadow.checked});
 function preview(){sample.replaceChildren();const icon=iconElement(value());if(icon)sample.append(icon);}
 function results(){
  list.replaceChildren();for(const [key,label,symbol] of findIcons(search.value)){
   const pick=button(symbol+' '+label,()=>{id=key;notice.textContent='';results();preview();});pick.setAttribute('aria-pressed',String(key===id));list.append(pick);
  }
  if(!list.children.length)list.textContent='لا توجد أيقونة مطابقة.';
 }
 size.oninput=shadow.onchange=preview;search.oninput=results;results();preview();
 ui.dialog('أيقونات المعمل',[field('بحث في الأيقونات',search),list,field('الحجم',size),field('زاوية الدوران',angle),field('ظل',shadow),sample,notice],[
  ['تطبيق',()=>{if(!size.reportValidity())return false;if(!id){notice.textContent='اختر أيقونة.';return false;}save(value());}],
  ...(previous?[['إزالة الأيقونة',()=>save(null)]]:[])
 ]);
}
