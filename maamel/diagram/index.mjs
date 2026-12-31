import {diagramXML,parseDiagramXML} from './xml.mjs';
import {diagramCanvas,renderPDF,readProjectPDF} from './pdf.mjs';
import {el,button,field,select} from '../office-common/ui.mjs';
import {initial,shapes} from './model.mjs';
const ns='http://www.w3.org/2000/svg';
function svg(tag,attrs){const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));return n;}
export function mount(host,input,change){
 const s=structuredClone(input||initial()),title=el('input'),bar=el('nav'),panel=el('section'),status=el('output'),board=svg('svg',{viewBox:'0 0 960 640',role:'group','aria-label':'لوحة رسم المخطط'});
 let active=null,drag=null,zoom=1;
 board.style.cssText='width:100%;max-height:70vh;background:white;border:1px solid #a7c1ba;touch-action:none';
 const section=el('section');section.dir='rtl';title.value=s.name;title.maxLength=160;title.oninput=()=>{s.name=title.value;save();};const scroll=el('div');scroll.style.cssText='overflow:auto;max-height:70vh';scroll.append(board);section.append(field('اسم المخطط',title),bar,scroll,panel,status);host.replaceChildren(section);
 function save(){change(structuredClone(s));}
 function add(type,position){if(s.nodes.length>=150)return;const pos=s.nodes.length;const node={id:crypto.randomUUID(),type,label:'',x:110+180*(pos%5),y:65+95*(Math.floor(pos/5)%6),color:'#dcf1ed'};
  if(position){node.x=Math.max(80,Math.min(880,position.x));node.y=Math.max(35,Math.min(605,position.y));}
  s.nodes.push(node);active=node.id;save();draw();}
 for(const [type,name] of Object.entries(shapes)){
  const tool=button(name,()=>add(type));tool.draggable=true;
  tool.ondragstart=e=>{e.dataTransfer.setData('text/x-maamel-shape',type);e.dataTransfer.effectAllowed='copy';};bar.append(tool);
 }
 board.ondragover=e=>{if(e.dataTransfer.types.includes('text/x-maamel-shape'))e.preventDefault();};
 board.ondrop=e=>{e.preventDefault();const type=e.dataTransfer.getData('text/x-maamel-shape');if(Object.hasOwn(shapes,type))add(type,point(e));};
 function point(e){const m=board.getScreenCTM();return new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());}
 function canvas(){
  board.replaceChildren();board.style.width=(zoom*100)+'%';board.style.maxHeight='none';
  for(const edge of s.edges){const a=s.nodes.find(n=>n.id===edge.from),b=s.nodes.find(n=>n.id===edge.to);if(!a||!b)continue;
   const dx=b.x-a.x,dy=b.y-a.y,dist=Math.hypot(dx,dy);if(dist<1)continue;
   const t=Math.min(75/Math.max(.001,Math.abs(dx)),28/Math.max(.001,Math.abs(dy)),.47),x=b.x-dx*t,y=b.y-dy*t;
   const startX=a.x+dx*t,startY=a.y+dy*t;
   board.append(svg('line',{x1:startX,y1:startY,x2:x,y2:y,stroke:'#366c65','stroke-width':3}));
   function head(px,py,sign){
    const vx=sign*dx/dist,vy=sign*dy/dist;
    board.append(svg('polygon',{points:[px+','+py,(px-12*vx-5*vy)+','+(py-12*vy+5*vx),(px-12*vx+5*vy)+','+(py-12*vy-5*vx)].join(' '),fill:'#366c65'}));
   }
   if(edge.kind!=='line')head(x,y,1);
   if(edge.kind==='both')head(startX,startY,-1);
   if(edge.label){const text=svg('text',{x:(a.x+b.x)/2,y:(a.y+b.y)/2-8,'text-anchor':'middle','font-size':15});text.textContent=edge.label;board.append(text);}
  }
  for(const n of s.nodes){const g=svg('g',{transform:'translate('+n.x+' '+n.y+')',tabindex:0,role:'button','aria-label':n.label||shapes[n.type]});
   const shape=n.type==='actor'?svg('path',{d:'M0 -29a6 6 0 1 0 0 12a6 6 0 1 0 0 -12z M0 -17v18m-13 -12h26M0 1l-11 13M0 1l11 13'}):n.type==='usecase'?svg('ellipse',{rx:76,ry:28}):n.type==='io'?svg('polygon',{points:'-58,-28 78,-28 58,28 -78,28'}):n.type==='decision'?svg('polygon',{points:'0,-33 78,0 0,33 -78,0'}):n.type==='document'?svg('path',{d:'M-75 -28h150v50q-38 -12 -75 0t-75 0z'}):svg('rect',{x:-75,y:-28,width:150,height:56,rx:n.type==='terminal'?28:2});
   shape.setAttribute('fill',n.type==='text'?'transparent':n.color);shape.setAttribute('stroke',active===n.id?'#056f60':n.type==='text'?'none':'#667f78');shape.setAttribute('stroke-width',active===n.id?'3':'1.5');
   const label=svg('text',{'text-anchor':'middle',y:n.type==='actor'?30:5,'font-size':n.size||14,'font-family':n.font||'sans-serif','font-weight':n.bold?'bold':'normal'});label.textContent=(n.label||shapes[n.type]).slice(0,24);const full=svg('title',{});full.textContent=n.label;g.append(shape,label,full);board.append(g);
   g.onkeydown=e=>{if(e.key==='Enter'){active=n.id;draw();panel.querySelector('input')?.focus();}};
   g.onpointerdown=e=>{const p=point(e);active=n.id;drag={id:n.id,dx:p.x-n.x,dy:p.y-n.y};board.setPointerCapture(e.pointerId);draw();};
  }
 }
 board.onpointermove=e=>{if(!drag)return;const p=point(e),n=s.nodes.find(n=>n.id===drag.id);n.x=Math.max(80,Math.min(880,p.x-drag.dx));n.y=Math.max(35,Math.min(605,p.y-drag.dy));canvas();};
 board.onpointerup=board.onpointercancel=()=>{if(drag){drag=null;save();}};
 function draw(){canvas();panel.replaceChildren();const n=s.nodes.find(n=>n.id===active);if(!n)return;
  const label=el('input');label.value=n.label;label.maxLength=200;label.oninput=()=>{n.label=label.value;save();canvas();};const color=el('input');color.type='color';color.value=n.color;color.oninput=()=>{n.color=color.value;save();canvas();};panel.append(field('نص الشكل',label),field('اللون',color));
  const font=select('الخط',['sans-serif','Tahoma','Helvetica','Arial','serif'].map(k=>[k,k]),v=>{n.font=v;save();canvas();});font.value=n.font||'sans-serif';
  const size=select('الحجم',[12,14,18,24,32].map(k=>[String(k),String(k)]),v=>{n.size=Number(v);save();canvas();});size.value=String(n.size||14);
  const bold=el('input');bold.type='checkbox';bold.checked=!!n.bold;bold.onchange=()=>{n.bold=bold.checked;save();canvas();};
  panel.append(field('الخط',font),field('الحجم',size),field('غامق',bold),button('نسخ الشكل',()=>{if(s.nodes.length>=150)return;const copy={...n,id:crypto.randomUUID(),x:Math.min(880,n.x+30),y:Math.min(605,n.y+30)};s.nodes.push(copy);active=copy.id;save();draw();}));
  const labelEdge=el('input');labelEdge.maxLength=80;
  const kind=select('نوع الموصل',[['forward','سهم اتجاهي'],['both','سهم ثنائي الاتجاه'],['line','خط']],()=>{});
  const target=select('وجهة الموصل',[['','اختر الشكل التالي'],...s.nodes.filter(q=>q!==n).map(q=>[q.id,q.label||shapes[q.type]])],()=>{
   const edge=s.edges.find(e=>e.from===n.id&&e.to===target.value);labelEdge.value=edge?.label||'';kind.value=edge?.kind||'forward';
  });
  panel.append(target,field('نوع الموصل',kind),field('نص الموصل',labelEdge),button('حفظ الموصل',()=>{
   if(!target.value)return;
   const old=s.edges.find(e=>e.from===n.id&&e.to===target.value);
   const edge={from:n.id,to:target.value,kind:kind.value,label:labelEdge.value.trim()};
   if(old)Object.assign(old,edge);else s.edges.push(edge);
   save();canvas();
  }),button('حذف السهم المحدد',()=>{s.edges=s.edges.filter(e=>!(e.from===n.id&&e.to===target.value));save();draw();}),button('حذف الشكل',()=>{s.edges=s.edges.filter(e=>e.from!==n.id&&e.to!==n.id);s.nodes=s.nodes.filter(q=>q!==n);active=null;save();draw();}));
 }
 bar.append(button('تكبير',()=>{zoom=Math.min(3,zoom+.25);canvas();}),button('تصغير',()=>{zoom=Math.max(.5,zoom-.25);canvas();}));
 const open=el('input');open.type='file';open.accept='.pdf,.xml';open.onchange=async()=>{
  try{const f=open.files[0];if(!f)return;if(f.size>500000)throw Error('ملف أكبر من الحد');const project=/\.xml$/i.test(f.name)?parseDiagramXML(await f.text()):readProjectPDF(new Uint8Array(await f.arrayBuffer()));
   if(s.nodes.length&&!window.confirm('استبدال المخطط المفتوح بالملف المختار؟'))return;Object.assign(s,project);active=null;title.value=s.name;save();draw();status.textContent='فُتح المخطط ويمكن تحريره';}
  catch(e){status.textContent=e.message;}finally{open.value='';}
 };
 async function exportDiagram(format){
  try{
   active=null;draw();
   const snapshot=JSON.stringify([s.name,s.nodes,s.edges]),name=s.name||'مخطط';
   let blob;
   if(format==='pdf'){
    blob=new Blob([await renderPDF(board,structuredClone(s))],{type:'application/pdf'});
   }else{
    const canvas=await diagramCanvas(board);
    if(format==='png')blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
    else{
     const doc=document.implementation.createHTMLDocument(name);doc.documentElement.lang='ar';doc.documentElement.dir='rtl';
     const meta=doc.createElement('meta');meta.setAttribute('charset','utf-8');doc.head.prepend(meta);
     const image=doc.createElement('img');image.src=canvas.toDataURL('image/png');image.alt=name;image.style.maxWidth='100%';doc.body.append(image);
     blob=new Blob(['<!doctype html>'+doc.documentElement.outerHTML],{type:'text/html;charset=utf-8'});
    }
   }
   const url=URL.createObjectURL(blob),link=el('a');link.href=url;link.download=name+'.'+format;link.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
   s.exportedDiagram={format,snapshot};save();status.textContent='صُدّر المخطط بصيغة '+format.toUpperCase();
  }catch{status.textContent='تعذّر تصدير المخطط';}
 }
 bar.append(field('فتح مخطط XML أو PDF',open),button('حفظ نسخة XML',()=>{
  if(!s.name.trim()){status.textContent='اكتب اسم المخطط قبل الحفظ.';return;}
  const url=URL.createObjectURL(new Blob([diagramXML(s)],{type:'application/xml'})),a=el('a');a.href=url;a.download=s.name+'.xml';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
  s.savedXML=JSON.stringify([s.name,s.nodes,s.edges]);save();status.textContent='حُفظت نسخة XML قابلة للتحرير.';
 }),button('تصدير PDF قابل للتحرير',()=>exportDiagram('pdf')),button('تصدير PNG',()=>exportDiagram('png')),button('تصدير صفحة HTML',()=>exportDiagram('html')));draw();
}
