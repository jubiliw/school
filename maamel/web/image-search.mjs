import {el,button,select,field} from '../office-common/ui.mjs';

export const imageURL='https://صور.test/';
const images=[
 {id:'support',title:'التنمر الإلكتروني · طلب المساندة',kind:'drawing',size:320,color:'blue',reuse:true,shape:'message'},
 {id:'cycle',title:'مخطط دورة',kind:'diagram',size:720,color:'blue',reuse:true,shape:'cycle'},
 {id:'tree',title:'مخطط شجرة',kind:'diagram',size:960,color:'green',reuse:false,shape:'tree'},
 {id:'steps',title:'مخطط خطوات',kind:'diagram',size:320,color:'grey',reuse:true,shape:'steps'},
 {id:'leaf',title:'ورقة شجر',kind:'drawing',size:320,color:'green',reuse:true,shape:'leaf'}
];
export function results(filters={}){
 const words=String(filters.query||'').trim().split(/\s+/);
 return images.filter(p=>words.every(word=>p.title.includes(word))&&(!filters.color||p.color===filters.color)&&(!filters.size||String(p.size)===filters.size)&&(!filters.kind||p.kind===filters.kind)&&(!filters.license||p.reuse));
}
export function savedFilteredImage(state){
 const receipt=state?.saved;
 return !!receipt?.filters?.query?.trim()&&receipt.filters.license==='reuse'&&results(receipt.filters).some(p=>p.id===receipt.id&&p.reuse);
}
function picture(p){
 const canvas=el('canvas');canvas.width=p.size;canvas.height=p.size/2;canvas.style.cssText='width:100%;height:auto';canvas.setAttribute('aria-label',p.title);
 const c=canvas.getContext('2d');c.scale(p.size/320,p.size/320);c.fillStyle='#f7faf9';c.fillRect(0,0,320,160);c.strokeStyle=c.fillStyle={blue:'#2865a1',green:'#327550',grey:'#53606b'}[p.color];c.lineWidth=4;
 const points={cycle:[[160,28],[228,112],[92,112],[160,28]],tree:[[160,32],[75,117],[160,32],[245,117]],steps:[[50,115],[145,80],[245,45]]};
 if(p.shape==='message'){
  c.fillRect(50,37,122,55);c.beginPath();c.moveTo(66,90);c.lineTo(66,105);c.lineTo(88,90);c.fill();
  c.fillStyle='#43956f';c.fillRect(153,74,105,54);c.beginPath();c.moveTo(235,127);c.lineTo(251,140);c.lineTo(250,127);c.fill();
  c.strokeStyle='white';c.beginPath();c.moveTo(185,101);c.lineTo(198,112);c.lineTo(221,86);c.stroke();
 }else if(p.shape==='leaf'){c.beginPath();c.moveTo(78,120);c.bezierCurveTo(75,36,174,26,241,31);c.bezierCurveTo(223,113,159,142,78,120);c.fill();c.strokeStyle='#eef7ed';c.beginPath();c.moveTo(89,116);c.lineTo(225,42);c.stroke();}
 else{const nodes=points[p.shape];c.beginPath();nodes.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();for(const [x,y] of nodes){c.beginPath();c.arc(x,y,15,0,Math.PI*2);c.fill();}}
 return canvas;
}
export function drawImageSearch(host,state,update){
 const filters=state.filters||{},query=el('input'),form=el('form'),list=el('section'),preview=el('section');
 query.value=filters.query||'';query.maxLength=100;const search=el('button','بحث');form.append(field('كلمات البحث',query),search);form.onsubmit=e=>{e.preventDefault();update({...state,filters:{...filters,query:query.value.trim()},selected:null});};
 host.append(el('h3','بحث الصور التدريبية'),form);
 for(const [key,label,options] of [
  ['license','الترخيص',[['reuse','متاح للتعديل والمشاركة']]],
  ['kind','النوع',[['diagram','مخطط'],['drawing','رسم']]],
  ['size','العرض',[['320','320 بكسل'],['720','720 بكسل'],['960','960 بكسل']]],
  ['color','اللون',[['blue','أزرق'],['grey','رمادي'],['green','أخضر']]]
 ]){
  const picker=select(label,[['','الكل'],...options],value=>update({...state,filters:{...filters,[key]:value},selected:null}));picker.value=filters[key]||'';host.append(field(label,picker));
 }
 const hits=results(filters);list.style.cssText='display:flex;flex-wrap:wrap;gap:8px';
 host.append(el('p',hits.length+' نتائج'),list,preview);
 for(const item of hits){const tile=button(item.title,()=>update({...state,selected:item.id}));tile.style.width='9rem';tile.prepend(picture(item));list.append(tile);}
 const chosen=hits.find(p=>p.id===state.selected);if(!chosen)return;
 const canvas=picture(chosen);preview.append(el('h4',chosen.title),canvas,el('p',chosen.size+' × '+canvas.height+' بكسل · '+(chosen.reuse?'متاح للتعديل والمشاركة':'للعرض في التمرين')));
 if(chosen.reuse)preview.append(button('حفظ صورة PNG',()=>canvas.toBlob(blob=>{
  if(!blob||!preview.isConnected)return;
  const link=el('a'),url=URL.createObjectURL(blob);link.href=url;link.download=chosen.title+'.png';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  update({...state,saved:{id:chosen.id,filters:{...filters}}});
 },'image/png')));
}

export function savedPicture(receipt){
 const item=results(receipt?.filters||{}).find(p=>p.id===receipt?.id&&p.reuse);
 return item?{id:item.id,title:item.title,url:picture(item).toDataURL('image/png')}:null;
}
