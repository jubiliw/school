import {el,field,button,select} from '../office-common/ui.mjs';
import {initial,serialize,outline} from './model.mjs';
export function mount(host,input,onChange){
 const s=structuredClone(input||initial()),root=el('section'),bar=el('nav'),canvas=el('div'),status=el('output');let selected='root',linkStart=null,explicitSelection=false;
 root.dir='rtl';root.className='fp-map';host.replaceChildren(root);
 const style=el('style');style.textContent='.fp-map{background:#fff;color:#203546;padding:1rem}.fp-map nav{background:#eaf1f6;display:flex;gap:.45rem;flex-wrap:wrap;padding:.6rem}.fp-map .canvas{overflow:auto;min-height:18rem;display:flex;align-items:center}.fp-map ul{list-style:none;padding-inline-start:1.4rem;border-inline-start:1px solid #9fbaca}.fp-map li{display:flex;align-items:center;gap:.4rem;padding:.35rem}.fp-map [aria-pressed=true]{outline:3px solid #3373a4}.fp-map .map-sides{display:grid;grid-template-columns:minmax(5em,1fr) auto minmax(5em,1fr);align-items:center;width:max-content;min-width:100%}.fp-map .map-sides>ul{padding:.25rem;min-height:3em;border:0}.fp-map .map-sides>[data-side=right]{direction:ltr}.fp-map .map-sides button{direction:rtl}.fp-map label{display:inline-flex;gap:.3rem;align-items:center}';canvas.className='canvas';root.append(style,el('h2','الخرائط الذهنية · Freeplane'),bar,canvas,status);
 const notify=()=>onChange(structuredClone(s)),label=el('input'),color=el('input'),filename=el('input'),file=el('input');label.maxLength=120;color.type='color';filename.maxLength=100;filename.value=s.name;file.type='file';file.accept='.mm';
 const font=select('خط العقدة',[['sans-serif','بلا زوائد'],['serif','بزوائد'],['Tahoma','Tahoma'],['Arial','Arial']],v=>{current().font=v;notify();draw();});
 const size=el('input');size.type='number';size.min=8;size.max=72;size.onchange=()=>{if(!Number.isFinite(size.valueAsNumber))return;current().size=Math.max(8,Math.min(72,size.valueAsNumber));notify();draw();};
 const bold=button('غامق',()=>{current().bold=!current().bold;notify();draw();});
 const italic=button('مائل',()=>{current().italic=!current().italic;notify();draw();});
 function current(){return s.nodes.find(n=>n.id===selected);}
 function move(id,side){
  const node=s.nodes.find(n=>n.id===id&&n.parent==='root');if(!node)return;
  selected=id;node.side=side;notify();draw();
 }
 const left=button('نقل الفرع إلى اليسار',()=>move(selected,'left')),right=button('نقل الفرع إلى اليمين',()=>move(selected,'right'));
 function connectNodes(){
  if(linkStart===null){linkStart=selected;status.textContent='اختر العقدة الأخرى ثم اضغط ربط عقدتين.';draw();return;}
  if(selected===linkStart)return;
  const source=s.nodes.find(n=>n.id===linkStart);
  source.links=[...new Set([...(source.links||[]),selected])];linkStart=null;notify();draw();status.textContent='تم ربط العقدتين.';
 }
 root.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.code==='KeyL'&&linkStart&&selected!==linkStart){e.preventDefault();connectNodes();}};
 let observer;
 function draw(){
  const item=current();left.disabled=right.disabled=item.parent!=='root';label.value=item.label;color.value=item.color;font.value=item.font||'sans-serif';size.value=item.size||16;bold.setAttribute('aria-pressed',String(!!item.bold));italic.setAttribute('aria-pressed',String(!!item.italic));
  function branch(n){const row=el('li'),pick=button(n.label,e=>{if((e.ctrlKey||e.metaKey)&&!linkStart)linkStart=explicitSelection?selected:n.id;selected=n.id;explicitSelection=true;draw();label.focus();label.select();});pick.dataset.node=n.id;pick.style.fontFamily=n.font||'';pick.style.fontSize=(n.size||16)+'px';pick.style.fontWeight=n.bold?'bold':'normal';pick.style.fontStyle=n.italic?'italic':'normal';pick.style.borderBottom='3px solid '+n.color;pick.setAttribute('aria-pressed',String(selected===n.id||linkStart===n.id));pick.onkeydown=e=>{if(['Insert','Enter'].includes(e.key)){e.preventDefault();selected=n.id;add(e.key==='Enter');}};row.append(pick);
   for(const id of n.links||[]){const target=s.nodes.find(x=>x.id===id);if(target){
    const unlink=()=>{n.links=n.links.filter(link=>link!==id);notify();draw();};
    row.append(button('↗ '+target.label,()=>{selected=id;draw();}),button('إزالة الرابط إلى '+target.label,unlink));
   }}if(n.parent==='root'){
    pick.draggable=true;pick.ondragstart=e=>{e.dataTransfer.setData('text/x-maamel-branch',n.id);e.dataTransfer.effectAllowed='move';};
   }
   const children=s.nodes.filter(x=>x.parent===n.id);if(children.length){const toggle=button(n.folded?'+':'−',()=>{n.folded=!n.folded;selected=n.id;notify();draw();});toggle.setAttribute('aria-label',(n.folded?'إظهار فروع ':'طي فروع ')+n.label);toggle.setAttribute('aria-expanded',String(!n.folded));row.append(toggle);}if(n.id!=='root'&&children.length&&!n.folded){const group=el('ul');group.append(...children.map(branch));row.append(group);}return row;}
  const center=s.nodes.find(n=>n.id==='root'),tree=el('div');tree.className='map-sides';
  function sidePanel(side){
   const list=el('ul');list.dataset.side=side;list.setAttribute('aria-label',side==='right'?'الفروع اليمنى':'الفروع اليسرى');
   if(!center.folded)list.append(...s.nodes.filter(n=>n.parent==='root'&&(n.side||'left')===side).map(branch));
   list.ondragover=e=>{if(e.dataTransfer.types.includes('text/x-maamel-branch'))e.preventDefault();};
   list.ondrop=e=>{e.preventDefault();move(e.dataTransfer.getData('text/x-maamel-branch'),side);};
   return list;
  }
  const middle=el('ul');middle.append(branch(center));tree.append(sidePanel('right'),middle,sidePanel('left'));canvas.replaceChildren(tree);
  observer?.disconnect();tree.style.position='relative';tree.style.isolation='isolate';
  const ns='http://www.w3.org/2000/svg',overlay=document.createElementNS(ns,'svg');
  overlay.setAttribute('aria-hidden','true');overlay.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1';tree.prepend(overlay);
  function drawLinks(){
   if(!tree.isConnected)return;
   overlay.replaceChildren();const rect=tree.getBoundingClientRect(),positions=new Map();
   tree.querySelectorAll('[data-node]').forEach(button=>positions.set(button.dataset.node,button.getBoundingClientRect()));
   for(const source of s.nodes)for(const id of source.links||[]){
    const a=positions.get(source.id),b=positions.get(id);if(!a||!b)continue;
    const path=document.createElementNS(ns,'path'),x=a.left+a.width/2-rect.left,y=a.top+a.height/2-rect.top,tx=b.left+b.width/2-rect.left,ty=b.top+b.height/2-rect.top;
    path.setAttribute('d','M '+x+' '+y+' Q '+(Math.min(x,tx)-24)+' '+((y+ty)/2)+' '+tx+' '+ty);path.setAttribute('fill','none');path.setAttribute('stroke','#397da1');path.setAttribute('stroke-width','2');overlay.append(path);
   }
  }
  observer=new ResizeObserver(drawLinks);observer.observe(tree);drawLinks();
 }
 function add(sibling){const parent=sibling?current().parent:selected;if(!parent||s.nodes.length>=150)return;const n={id:crypto.randomUUID(),parent,label:'عقدة جديدة',color:current().color};s.nodes.find(x=>x.id===parent).folded=false;s.nodes.push(n);selected=n.id;notify();draw();label.focus();label.select();}
 label.oninput=()=>{const n=current();n.label=label.value;notify();const b=[...canvas.querySelectorAll('[data-node]')].find(button=>button.dataset.node===n.id);if(b)b.textContent=n.label;};
 color.oninput=()=>{current().color=color.value;notify();draw();};
 function save(asText=false){const name=filename.value.trim();if(!name){filename.focus();status.textContent='أدخل اسم الخريطة.';return;}const url=URL.createObjectURL(new Blob([asText?outline(s.nodes):serialize(s.nodes)],{type:asText?'text/plain;charset=utf-8':'application/xml'})),a=el('a');a.download=name+(asText?'.txt':'.mm');a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);s.name=name;if(asText)s.exportedOutline=outline(s.nodes);else s.savedMap=serialize(s.nodes);notify();status.textContent='تم تصدير الخريطة.';}
 file.onchange=async()=>{const f=file.files[0];if(!f)return;try{if(f.size>200000)throw Error();const xml=new DOMParser().parseFromString(await f.text(),'application/xml');if(xml.documentElement.tagName!=='map'||xml.doctype)throw Error();const nodes=[],ids=new Map();
 function read(x,parent){if(nodes.length>=150||!x.hasAttribute('TEXT'))throw Error();const id=parent?crypto.randomUUID():'root',color=x.getAttribute('COLOR');if(x.hasAttribute('ID'))ids.set(x.getAttribute('ID'),id);const links=[...x.children].filter(c=>c.tagName==='arrowlink').map(c=>c.getAttribute('DESTINATION'));const f=[...x.children].find(c=>c.tagName==='font'),font=f?.getAttribute('NAME'),size=Number(f?.getAttribute('SIZE'));const format=f?{font:['sans-serif','serif','Arial','Tahoma'].includes(font)?font:'sans-serif',size:Math.min(72,Math.max(8,size||16)),bold:f.getAttribute('BOLD')==='true',italic:f.getAttribute('ITALIC')==='true'}:{};nodes.push({id,parent,links,...(parent==='root'&&['left','right'].includes(x.getAttribute('POSITION'))?{side:x.getAttribute('POSITION')}:{}),...format,folded:x.getAttribute('FOLDED')==='true',label:x.getAttribute('TEXT').slice(0,120),color:/^#[0-9a-f]{6}$/i.test(color)?color:'#315979'});for(const c of x.children)if(c.tagName==='node')read(c,id);}
 const roots=[...xml.documentElement.children].filter(c=>c.tagName==='node');if(roots.length!==1)throw Error();read(roots[0],null);for(const n of nodes)n.links=n.links.map(k=>ids.get(k)).filter(k=>k&&k!==n.id);linkStart=null;explicitSelection=false;s.nodes=nodes;s.name=f.name.replace(/\.mm$/i,'');filename.value=s.name;selected='root';notify();draw();status.textContent='فُتحت الخريطة.';}catch{status.textContent='تعذّر فتح هذه الخريطة.';}finally{file.value='';}};
 bar.append(field('فتح خريطة',file),button('عقدة فرعية',()=>add(false)),button('عقدة شقيقة',()=>add(true)),left,right,field('عنوان العقدة',label),field('لون العقدة',color),font,field('حجم الخط',size),bold,italic,button('ربط عقدتين',connectNodes),field('اسم الملف',filename),button('حفظ باسم',()=>save()),button('تصدير مخطط نصي',()=>save(true)));draw();return ()=>observer?.disconnect();
}
