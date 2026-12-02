import {faces,initial,labels,solid} from './model.mjs';
export function mount(host,input,onChange){
 const state=structuredClone(input??initial()),root=document.createElement('section');
 root.dir='rtl';root.className='cad-lab';
 root.innerHTML='<style>.cad-lab{background:#eff6f7;color:#16313c;padding:12px}.cad-lab nav,.cad-lab aside{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.cad-lab label{display:grid}.cad-lab input{width:6em}.cad-lab canvas{display:block;width:100%;height:auto;background:#dbf1f5;touch-action:none;margin-block:10px}</style><nav aria-label="الأشكال الأساسية"></nav><canvas width="900" height="500" aria-label="لوحة العمل ثلاثية الأبعاد"></canvas><aside></aside>';
 host.replaceChildren(root);
 const nav=root.querySelector('nav'),canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d'),panel=root.querySelector('aside');
 let selected=state.objects.at(-1)?.id,drag=null,hits=[];
 const colors={box:353,cylinder:29,roof:107};
 function button(parent,title,fn){const b=document.createElement('button');b.type='button';b.textContent=title;b.onclick=fn;parent.append(b);}
 function save(){onChange(structuredClone(state));}
 function project([x,y,z]){return [450+3*(x-y*.48),295+3*(y*.5-z)];}
 function path(vertices){const p=new Path2D();vertices.map(project).forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));return p;}
 function draw(){
  ctx.clearRect(0,0,900,500);ctx.strokeStyle='#a9cbd0';
  for(let i=-150;i<=150;i+=10){ctx.stroke(path([[i,-120,0],[i,120,0]]));ctx.stroke(path([[-150,i,0],[150,i,0]]));}
  hits=[];
  const polys=state.objects.flatMap(o=>faces(o).map((f,i)=>({o,f,i,depth:f.reduce((s,[x,y,z])=>s+x*.48+y+z*.5,0)/f.length}))).sort((a,b)=>a.depth-b.depth);
  for(const {o,f,i} of polys){const p=path(f);p.closePath();ctx.fillStyle='hsl('+colors[o.kind]+' 68% '+(i===1?60:40+Math.round(8*Math.cos(i)))+'%)';ctx.fill(p);ctx.strokeStyle=o.id===selected?'#204956':'#46737e';ctx.lineWidth=o.id===selected?1.2:.5;ctx.stroke(p);hits.push({id:o.id,p});}
 }
 function controls(){
  panel.replaceChildren();const o=state.objects.find(s=>s.id===selected);if(!o)return;
  const list=document.createElement('select');list.setAttribute('aria-label','العنصر المحدد');state.objects.forEach((s,i)=>list.add(new Option(labels[s.kind]+' '+(i+1),s.id)));list.value=o.id;panel.append(list);list.onchange=()=>{selected=list.value;controls();draw();};
  for(const [k,label] of Object.entries({length:'الطول',width:'العرض',height:'الارتفاع',x:'الموضع X',y:'الموضع Y',z:'الرفع',rx:'دوران X',ry:'دوران Y',rz:'دوران Z'})){
   const wrap=document.createElement('label'),field=document.createElement('input');wrap.textContent=label;wrap.append(field);panel.append(wrap);field.type='number';field.step='any';field.value=o[k];
   field.min=['length','width','height'].includes(k)?1:-360;field.max=360;
   field.onchange=()=>{if(field.value!==''&&field.validity.valid){o[k]=Number(field.value);save();draw();}else field.value=o[k];};
  }
  button(panel,'نسخ',()=>{const copy={...o,id:crypto.randomUUID(),x:o.x+10};state.objects.push(copy);selected=copy.id;save();controls();draw();});
  button(panel,'حذف',()=>{state.objects=state.objects.filter(s=>s.id!==o.id);selected=state.objects.at(-1)?.id;save();controls();draw();});
 }
 for(const [kind,label] of Object.entries(labels))button(nav,label,()=>{const o=solid(kind,(state.objects.length%5-2)*26);selected=o.id;state.objects.push(o);save();controls();draw();});
 function point(e){const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*900/r.width,(e.clientY-r.top)*500/r.height];}
 canvas.onpointerdown=e=>{const [x,y]=point(e),hit=hits.findLast(h=>ctx.isPointInPath(h.p,x,y));if(!hit)return;selected=hit.id;const o=state.objects.find(s=>s.id===selected);drag={x,y,ox:o.x,oy:o.y,o};canvas.setPointerCapture(e.pointerId);controls();draw();};
 canvas.onpointermove=e=>{if(!drag)return;const [x,y]=point(e),dy=(y-drag.y)/1.5;drag.o.y=Math.round(drag.oy+dy);drag.o.x=Math.round(drag.ox+(x-drag.x)/3+.48*dy);draw();};
 canvas.onlostpointercapture=()=>{if(drag){drag=null;save();controls();}};
 controls();draw();
}
