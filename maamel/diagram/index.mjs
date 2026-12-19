import {renderPDF,readProjectPDF} from './pdf.mjs';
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
 function add(type){if(s.nodes.length>=150)return;const pos=s.nodes.length;const node={id:crypto.randomUUID(),type,label:'',x:110+180*(pos%5),y:65+95*(Math.floor(pos/5)%6),color:'#dcf1ed'};s.nodes.push(node);active=node.id;save();draw();}
 for(const [type,name] of Object.entries(shapes))bar.append(button(name,()=>add(type)));
 function point(e){const m=board.getScreenCTM();return new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());}
 function canvas(){
  board.replaceChildren();board.style.width=(zoom*100)+'%';board.style.maxHeight='none';
  for(const edge of s.edges){const a=s.nodes.find(n=>n.id===edge.from),b=s.nodes.find(n=>n.id===edge.to);if(!a||!b)continue;
   const dx=b.x-a.x,dy=b.y-a.y,dist=Math.hypot(dx,dy);if(dist<1)continue;
   const t=Math.min(75/Math.max(.001,Math.abs(dx)),28/Math.max(.001,Math.abs(dy)),.47),x=b.x-dx*t,y=b.y-dy*t;
   board.append(svg('line',{x1:a.x,y1:a.y,x2:x,y2:y,stroke:'#366c65','stroke-width':3}),svg('polygon',{points:`${x},${y} ${x-(12*dx+5*dy)/dist},${y-(12*dy-5*dx)/dist} ${x-(12*dx-5*dy)/dist},${y-(12*dy+5*dx)/dist}`,fill:'#366c65'}));
  }
  for(const n of s.nodes){const g=svg('g',{transform:'translate('+n.x+' '+n.y+')',tabindex:0,role:'button','aria-label':n.label||shapes[n.type]});
   const shape=n.type==='io'?svg('polygon',{points:'-58,-28 78,-28 58,28 -78,28'}):n.type==='decision'?svg('polygon',{points:'0,-33 78,0 0,33 -78,0'}):n.type==='document'?svg('path',{d:'M-75 -28h150v50q-38 -12 -75 0t-75 0z'}):svg('rect',{x:-75,y:-28,width:150,height:56,rx:n.type==='terminal'?28:2});
   shape.setAttribute('fill',n.type==='text'?'transparent':n.color);shape.setAttribute('stroke',active===n.id?'#056f60':n.type==='text'?'none':'#667f78');shape.setAttribute('stroke-width',active===n.id?'3':'1.5');
   const label=svg('text',{'text-anchor':'middle',y:5,'font-size':n.size||14,'font-family':n.font||'sans-serif','font-weight':n.bold?'bold':'normal'});label.textContent=(n.label||shapes[n.type]).slice(0,24);const full=svg('title',{});full.textContent=n.label;g.append(shape,label,full);board.append(g);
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
  const target=select('وجهة السهم',[['','اختر الشكل التالي'],...s.nodes.filter(q=>q!==n).map(q=>[q.id,q.label||shapes[q.type]])],()=>{});panel.append(target,button('إضافة سهم',()=>{if(target.value&&!s.edges.some(e=>e.from===n.id&&e.to===target.value)){s.edges.push({from:n.id,to:target.value});save();draw();}}),button('حذف السهم المحدد',()=>{s.edges=s.edges.filter(e=>!(e.from===n.id&&e.to===target.value));save();draw();}),button('حذف الشكل',()=>{s.edges=s.edges.filter(e=>e.from!==n.id&&e.to!==n.id);s.nodes=s.nodes.filter(q=>q!==n);active=null;save();draw();}));
 }
 bar.append(button('تكبير',()=>{zoom=Math.min(3,zoom+.25);canvas();}),button('تصغير',()=>{zoom=Math.max(.5,zoom-.25);canvas();}));
 const open=el('input');open.type='file';open.accept='.pdf';open.onchange=async()=>{
  try{const f=open.files[0];if(!f)return;if(f.size>500000)throw Error('ملف أكبر من الحد');const project=readProjectPDF(new Uint8Array(await f.arrayBuffer()));
   if(s.nodes.length&&!window.confirm('استبدال المخطط المفتوح بالملف المختار؟'))return;Object.assign(s,project);active=null;title.value=s.name;save();draw();status.textContent='فُتح المخطط ويمكن تحريره';}
  catch(e){status.textContent=e.message;}finally{open.value='';}
 };
 bar.append(field('فتح مخطط PDF',open),button('تصدير PDF قابل للتحرير',async()=>{
  try{active=null;draw();const data=await renderPDF(board,structuredClone(s)),url=URL.createObjectURL(new Blob([data],{type:'application/pdf'})),a=el('a');a.href=url;a.download=(s.name||'مخطط')+'.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);status.textContent='صُدّر المخطط مع نسخة قابلة للتحرير';}
  catch{status.textContent='تعذّر تصدير المخطط';}
 }));draw();
}
