import {members} from './assembly.mjs';
import {views,projection,movement} from './views.mjs';
import {applyCut,defaultColors,faces,initial,labels,solid} from './model.mjs';
export function mountReview(host,input){
 return renderLab(host,input,null,true);
}
export function mount(host,input,onChange){
 return renderLab(host,input,onChange,false);
}
function renderLab(host,input,onChange,review){
 const state=structuredClone(input??initial()),root=document.createElement('section');
 root.dir='rtl';root.className='cad-lab';
 root.innerHTML='<style>.cad-lab{background:#eff6f7;color:#16313c;padding:12px}.cad-lab nav,.cad-lab aside{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.cad-lab label{display:grid}.cad-lab input{width:6em}.cad-lab canvas{display:block;width:100%;height:auto;background:#dbf1f5;touch-action:none;margin-block:10px}</style><nav aria-label="الأشكال الأساسية"></nav><canvas width="900" height="500" aria-label="لوحة العمل ثلاثية الأبعاد"></canvas><aside></aside><output role="status"></output>';
 host.replaceChildren(root);
 const nav=root.querySelector('nav'),canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d'),panel=root.querySelector('aside');
 let targetId=null,selected=state.objects.at(-1)?.id,drag=null,lengthHandle=null,axisHandles=[],hits=[],clipboard=null,selectAll=false;
 const chosen=o=>selectAll?state.objects:members(state.objects,o);
 const palette={red:[353,'أحمر'],orange:[29,'برتقالي'],green:[107,'أخضر'],pink:[325,'وردي'],blue:[206,'أزرق'],purple:[277,'بنفسجي']};
 function button(parent,title,fn){const b=document.createElement('button');b.type='button';b.textContent=title;b.onclick=fn;parent.append(b);}
 function save(){onChange(structuredClone(state));}
 function project(point){return projection(point,state.view);}
 function path(vertices){const p=new Path2D();vertices.map(project).forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));return p;}
 function draw(){
  ctx.clearRect(0,0,900,500);ctx.strokeStyle='#a9cbd0';
  for(let i=-150;i<=150;i+=10){ctx.stroke(path([[i,-120,0],[i,120,0]]));ctx.stroke(path([[-150,i,0],[150,i,0]]));}
  hits=[];
  const polys=state.objects.flatMap(o=>faces(o).map((f,i)=>({o,f,i,depth:f.reduce((s,point)=>s+project(point)[2],0)/f.length}))).sort((a,b)=>a.depth-b.depth);
  const active=state.objects.find(item=>item.id===selected);const highlighted=new Set(active?chosen(active):[]);
  for(const {o,f,i} of polys){const p=path(f);p.closePath();ctx.fillStyle='hsl('+palette[o.color||defaultColors[o.kind]][0]+' 68% '+(i===1?60:40+Math.round(8*Math.cos(i)))+'%)';ctx.globalAlpha=o.hole ? .35 : 1;ctx.fill(p);ctx.globalAlpha=1;ctx.strokeStyle=highlighted.has(o)?'#204956':'#46737e';ctx.lineWidth=highlighted.has(o)?1.2:.5;ctx.stroke(p);hits.push({id:o.id,p});}
  lengthHandle=null;
  axisHandles=[];
  if(active&&!active.group&&!selectAll){
   const [cx,cy]=project([active.x,active.y,active.z+active.height]);
   function handle(kind,x,y,label){
    axisHandles.push({kind,x,y,cx,cy,part:active});
    ctx.fillStyle='#164a62';ctx.beginPath();ctx.arc(x,y,9,0,2*Math.PI);ctx.fill();
    ctx.fillStyle='white';ctx.font='bold 13px sans-serif';ctx.textAlign='center';ctx.fillText(label,x,y+4);
   }
   if(!['top','bottom'].includes(state.view)){
    handle('lift',cx,cy-24,'↑');
    if(!active.rx&&!active.ry)handle('height',cx,cy,'↕');
   }
   handle('rotate',cx+34,cy-28,'↻');
  }
  if(active&&!active.group&&!selectAll&&!active.rx&&!active.ry&&!active.rz){
   const [x,y]=project([active.x+active.length/2,active.y,active.z+active.height]);
   const [ax,ay]=project([active.x+active.length/2+1,active.y,active.z+active.height]);
   if(Math.hypot(ax-x,ay-y)>.01){
    lengthHandle={x,y,dx:ax-x,dy:ay-y,part:active};
    ctx.fillStyle='white';ctx.fillRect(x-5,y-5,10,10);ctx.strokeStyle='#124c68';ctx.strokeRect(x-5,y-5,10,10);
   }
  }
 }
 function controls(){
  panel.replaceChildren();const o=state.objects.find(s=>s.id===selected);if(!o)return;
  const list=document.createElement('select');list.setAttribute('aria-label','العنصر المحدد');state.objects.forEach((s,i)=>list.add(new Option(labels[s.kind]+' '+(i+1),s.id)));list.value=o.id;panel.append(list);list.onchange=()=>{selectAll=false;selected=list.value;controls();draw();};
  const label=document.createElement('label'),paint=document.createElement('select');label.textContent='اللون';label.append(paint);panel.append(label);
  paint.add(new Option('لون الشكل',''));for(const [value,[,name]] of Object.entries(palette))paint.add(new Option(name,value));paint.value=o.color||defaultColors[o.kind];paint.onchange=()=>{for(const part of chosen(o))part.color=paint.value;save();draw();};
  button(panel,'تحديد الكل',()=>{selectAll=true;root.querySelector('output').textContent='عدد الأشكال المحددة: '+state.objects.length;controls();draw();});
  if(selectAll&&state.objects.length>1)button(panel,'تجميع الأجزاء',()=>{const group=crypto.randomUUID();for(const part of state.objects)part.group=group;selectAll=false;save();controls();draw();});
  const partners=state.objects.filter(part=>part.id!==o.id&&!part.group&&!part.hole);
  if(!o.group&&!o.hole&&!selectAll&&partners.length){
   const partner=document.createElement('select');partner.setAttribute('aria-label','الشكل الثاني للتجميع');
   for(const part of partners)partner.add(new Option(labels[part.kind]+' '+(state.objects.indexOf(part)+1),part.id));
   panel.append(partner);button(panel,'تجميع الشكلين',()=>{
    const part=partners.find(item=>item.id===partner.value);if(!part)return;
    part.group=o.group=crypto.randomUUID();save();controls();draw();
   });
  }
  if(o.group)button(panel,'فك تجميع الأجزاء',()=>{for(const part of members(state.objects,o))delete part.group;selectAll=false;save();controls();draw();});
  if(!o.bore&&!o.cut){
   button(panel,o.hole?'تحويل إلى مجسّم':'تحويل إلى فراغ',()=>{o.hole=!o.hole;save();controls();draw();});
   if(o.hole){
    const targets=state.objects.filter(a=>a.id!==o.id&&!a.hole&&!a.cut&&!a.bore);
    const pair=document.createElement('select');pair.setAttribute('aria-label','المجسّم المراد محاذاته');targets.forEach(a=>pair.add(new Option(labels[a.kind]+' '+(state.objects.indexOf(a)+1),a.id)));if(targets.some(a=>a.id===targetId))pair.value=targetId;pair.onchange=()=>{targetId=pair.value;};panel.append(pair);
    const target=()=>targets.find(a=>a.id===pair.value);
    button(panel,'محاذاة المركز',()=>{const t=target();if(t){o.x=t.x;o.y=t.y;save();controls();draw();}});
    button(panel,'تجميع',()=>{const t=target();if(!applyCut(t,o)){root.querySelector('output').textContent='حدّد مجسمًا يتقاطع مع الفراغ، وحاذِ مركز الفراغ وتحقق من أبعاده وارتفاعه.';return;}root.querySelector('output').textContent='تم إنشاء التجويف.';state.objects=state.objects.filter(a=>a.id!==o.id);selected=t.id;save();controls();draw();});
   }
  }
  if(!o.hole&&state.objects.length>1){
   const partners=state.objects.filter(a=>a.id!==o.id&&!a.hole),anchor=document.createElement('select');
   anchor.setAttribute('aria-label','المجسم المرجعي');partners.forEach(a=>anchor.add(new Option(labels[a.kind]+' '+(state.objects.indexOf(a)+1),a.id)));panel.append(anchor);
   button(panel,'محاذاة فوق المجسم',()=>{const t=partners.find(a=>a.id===anchor.value);if(!t)return;o.x=t.x;o.y=t.y;o.z=t.z+t.height;save();controls();draw();});
  }
  for(const [k,label] of Object.entries({length:'الطول',width:'العرض',height:'الارتفاع',x:'الموضع X',y:'الموضع Y',z:'الرفع',rx:'دوران X',ry:'دوران Y',rz:'دوران Z'})){
   const wrap=document.createElement('label'),field=document.createElement('input');wrap.textContent=label;wrap.append(field);panel.append(wrap);field.type='number';field.step='any';field.value=o[k];
   field.min=['length','width','height'].includes(k)?1:-360;field.max=360;
   field.onchange=()=>{if(field.value!==''&&field.validity.valid){const next=Number(field.value);if(['x','y','z'].includes(k)){const delta=next-o[k];for(const part of chosen(o))part[k]+=delta;}else o[k]=next;save();draw();}else field.value=o[k];};
  }
  button(panel,'نسخ',()=>{clipboard=structuredClone(chosen(o));root.querySelector('output').textContent='نُسخ الشكل.';});
  button(panel,'نسخ ومضاعفة',()=>insertCopy(chosen(o),0));
  button(panel,'حذف',()=>{const targets=new Set(chosen(o));state.objects=state.objects.filter(s=>!targets.has(s));selectAll=false;selected=state.objects.at(-1)?.id;save();controls();draw();});
 }
 const view=document.createElement('select');view.setAttribute('aria-label','زاوية عرض النموذج');
 for(const [id,[label]] of Object.entries(views))view.add(new Option(label,id));
 view.value=state.view||'iso';view.onchange=()=>{state.view=view.value;if(!review)save();draw();};nav.append(view);
 if(review){
  selected=null;nav.setAttribute('aria-label','فحص النموذج المسلّم');
  const list=document.createElement('ul');
  for(const o of state.objects){
   const item=document.createElement('li');
   item.textContent=[labels[o.kind],o.hole?'فراغ':'مجسّم',palette[o.color||defaultColors[o.kind]][1]].join(' · ')+
    '، الطول '+o.length+'، العرض '+o.width+'، الارتفاع '+o.height+' مم';
   list.append(item);
  }
  if(!state.objects.length)root.querySelector('output').textContent='لا توجد مجسّمات في المحاولة.';
  panel.append(list);draw();return;
 }
 for(const [kind,label] of Object.entries(labels))button(nav,label,()=>{const o=solid(kind,(state.objects.length%5-2)*26);selectAll=false;selected=o.id;state.objects.push(o);save();controls();draw();});
 function insertCopy(source,offset){
  const copies=structuredClone(source),groups=new Map();
  for(const copy of copies){copy.id=crypto.randomUUID();copy.x+=offset;if(copy.group){if(!groups.has(copy.group))groups.set(copy.group,crypto.randomUUID());copy.group=groups.get(copy.group);}}
  selectAll=false;state.objects.push(...copies);selected=copies[0].id;save();controls();draw();
 }
 button(nav,'لصق',()=>{if(clipboard)insertCopy(clipboard,4);else root.querySelector('output').textContent='انسخ شكلًا أولًا.';});

 function point(e){const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*900/r.width,(e.clientY-r.top)*500/r.height];}
 canvas.onpointerdown=e=>{const [x,y]=point(e),handle=lengthHandle;
  const axis=axisHandles.find(h=>Math.hypot(x-h.x,y-h.y)<=11);
  if(axis){
   drag={axis,x,y,z:axis.part.z,height:axis.part.height,angle:axis.part.rz,start:Math.atan2(y-axis.cy,x-axis.cx)};
   canvas.setPointerCapture(e.pointerId);return;
  }
  if(handle&&Math.hypot(x-handle.x,y-handle.y)<=12){
   drag={handle,x,y,length:handle.part.length,origin:handle.part.x};canvas.setPointerCapture(e.pointerId);return;
  }
  const hit=hits.findLast(h=>ctx.isPointInPath(h.p,x,y));if(!hit)return;selectAll=false;selected=hit.id;const o=state.objects.find(s=>s.id===selected);drag={x,y,parts:chosen(o).map(part=>({part,ox:part.x,oy:part.y,oz:part.z}))};canvas.setPointerCapture(e.pointerId);controls();draw();};
 canvas.onpointermove=e=>{if(!drag)return;const [x,y]=point(e);
  if(drag.axis){
   const {kind,part,cx,cy}=drag.axis,delta=Math.round((drag.y-y)/3);
   let message;
   if(kind==='rotate'){
    const degrees=(Math.atan2(y-cy,x-cx)-drag.start)*180/Math.PI;
    part.rz=Math.round((drag.angle+degrees)/5)*5%360;message='دوران Z '+part.rz+'°';
   }else if(kind==='lift'){part.z=Math.max(-360,Math.min(360,drag.z+delta));message='الرفع '+part.z+' مم';}
   else{part.height=Math.max(1,Math.min(360,drag.height+delta));message='الارتفاع '+part.height+' مم';}
   root.querySelector('output').textContent=message;draw();return;
  }
  if(drag.handle){
   const {dx,dy,part}=drag.handle;
   const delta=((x-drag.x)*dx+(y-drag.y)*dy)/(dx*dx+dy*dy);
   part.length=Math.max(1,Math.min(200,Math.round(drag.length+delta)));part.x=drag.origin+(part.length-drag.length)/2;
   root.querySelector('output').textContent='الطول '+part.length+' مم';draw();return;
  }
  const [dx,dy,dz]=movement(x-drag.x,y-drag.y,state.view);for(const {part,ox,oy,oz} of drag.parts){part.x=ox+Math.round(dx);part.y=oy+Math.round(dy);part.z=oz+Math.round(dz);}draw();};
 canvas.onlostpointercapture=()=>{if(drag){drag=null;save();controls();}};
 controls();draw();
}
