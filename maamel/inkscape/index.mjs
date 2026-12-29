import {magnifier} from './magnifier.mjs';
import {el,field,button,select} from '../office-common/ui.mjs';
import {initial} from './model.mjs';
const ns='http://www.w3.org/2000/svg';
function svg(tag,attrs={}){const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n;}
function paint(o){
 const group=svg('g',{transform:'translate('+o.x+' '+o.y+')'}),style={fill:o.fill,stroke:o.stroke,'stroke-width':o.line};
 let node;
 if(o.kind==='rect')node=svg('rect',{width:o.w,height:o.h,...style});
 if(o.kind==='ellipse')node=svg('ellipse',{cx:o.w/2,cy:o.h/2,rx:o.w/2,ry:o.h/2,...style});
 if(o.kind==='path')node=svg('path',{d:o.points.map(([x,y],i)=>(i?'L':'M')+x*o.w+' '+y*o.h).join(' ')+' Z',...style});
 if(o.kind==='image')node=svg('image',{href:o.src,width:o.w,height:o.h});
 if(o.kind==='text'){
  node=svg('text',{x:o.w,y:o.size,direction:'rtl','font-size':o.size,'font-family':o.font,fill:o.fill});node.textContent=o.text;
  if(o.shadow){const shadow=node.cloneNode(true);shadow.setAttribute('transform','translate(3 3)');shadow.setAttribute('fill','#777');group.append(shadow);}
 }
 if(node)group.append(node);return group;
}
export function mount(host,input,change){
 const s=structuredClone(input||initial()),root=el('section'),bar=el('nav'),tools=el('aside'),work=el('div'),msg=el('output'),page=svg('svg');let selected=-1,drag=null;
 root.dir='rtl';root.className='vector-studio';page.setAttribute('role','img');page.setAttribute('aria-label','صفحة الرسم');
 const css=el('style');css.textContent='.vector-studio nav,.vector-studio aside{display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;margin:.6rem 0}.vector-studio input[type=number]{width:5rem}.vector-studio svg{display:block;background:white;max-width:100%;max-height:62vh;touch-action:none;border:1px solid #acbfbe}.vector-studio>div{background:#dce6e7;padding:1rem;overflow:auto}.vector-studio button:focus-visible{outline:3px solid #276e83}';
 function save(){s.revision++;change(structuredClone(s));}
 function add(kind,more={}){if(s.objects.length>=80)return;const offset=s.objects.length%8*12;s.objects.push({kind,x:32+offset,y:28+offset,w:130,h:70,fill:'#167d78',stroke:'#164854',line:2,text:'',font:'Tahoma',size:28,shadow:false,...more});selected=s.objects.length-1;save();draw();}
 const item=()=>s.objects[selected];
 function number(title,value,min,max,fn){const n=el('input');n.type='number';n.value=value;n.min=min;n.max=max;n.onchange=()=>{const v=n.valueAsNumber;if(!Number.isFinite(v))return;fn(Math.min(max,Math.max(min,v)));save();draw();};return field(title,n);}
 function drawPage(){page.replaceChildren();page.setAttribute('viewBox','0 0 '+s.width+' '+s.height);page.setAttribute('width',s.width);page.setAttribute('height',s.height);
  s.objects.forEach((o,i)=>{const g=paint(o);g.dataset.item=i;page.append(g);});
  const o=item();if(!o)return;page.append(svg('rect',{x:o.x,y:o.y,width:o.w,height:o.h,fill:'none',stroke:'#007db7','stroke-dasharray':'4 3','pointer-events':'none'}));
  if(o.kind==='path')o.points.forEach(([x,y],i)=>{const n=svg('circle',{cx:o.x+x*o.w,cy:o.y+y*o.h,r:5,fill:'#ffe9a6',stroke:'#135'});n.dataset.node=i;page.append(n);});
 }
 function draw(){
  drawPage();tools.replaceChildren(number('عرض الصفحة',s.width,40,2400,v=>s.width=v),number('ارتفاع الصفحة',s.height,40,2400,v=>s.height=v));
  if(s.objects.length){const list=select('العنصر',s.objects.map((o,i)=>[String(i),String(i+1)+' · '+({text:'نص',rect:'مستطيل',ellipse:'شكل بيضاوي',path:'مسار',image:'صورة'})[o.kind]]),v=>{selected=Number(v);draw();});list.value=String(selected);tools.append(list);}
  const o=item();if(!o)return;
  for(const [k,label,min,max] of [['x','س',-2400,2400],['y','ص',-2400,2400],['w','العرض',1,2400],['h','الارتفاع',1,2400]])tools.append(number(label,o[k],min,max,v=>o[k]=v));
  for(const [key,title] of [['fill','التعبئة'],['stroke','الحد']]){const n=el('input');n.type='color';n.value=o[key];n.oninput=()=>{o[key]=n.value;save();drawPage();};tools.append(field(title,n));}
  if(o.kind==='text'){const n=el('input');n.value=o.text;n.maxLength=320;n.oninput=()=>{o.text=n.value;save();drawPage();};const f=select('الخط',['Tahoma','Arial','serif','monospace'].map(v=>[v,v]),v=>{o.font=v;save();drawPage();});f.value=o.font;
   tools.append(field('النص',n),f,number('حجم الخط',o.size,6,160,v=>o.size=v),button(o.shadow?'إزالة الظل':'تظليل الحروف',()=>{o.shadow=!o.shadow;save();draw();}));
  }
  if(o.kind==='rect')tools.append(button('تحويل إلى مسار',()=>{o.kind='path';o.points=[[0,0],[1,0],[1,1],[0,1]];save();draw();}));
  if(o.kind==='path')tools.append(button('إضافة عقدة بين عقدتين',()=>{if(o.points.length>=64)return;const i=Math.max(0,Math.min(o.points.length-1,o.node||0)),a=o.points[i],b=o.points[(i+1)%o.points.length];o.points.splice(i+1,0,[(a[0]+b[0])/2,(a[1]+b[1])/2]);o.node=i+1;save();draw();}));
  tools.append(button('إلى المقدمة',()=>{s.objects.splice(selected,1);s.objects.push(o);selected=s.objects.length-1;save();draw();}),button('حذف',()=>{s.objects.splice(selected,1);selected=s.objects.length-1;save();draw();}));
 }
 function point(e){const p=page.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(page.getScreenCTM().inverse());}
 page.onpointerdown=e=>{const node=e.target.dataset.node,g=e.target.closest('[data-item]');if(node==null&&!g)return;if(g)selected=Number(g.dataset.item);const o=item(),p=point(e);if(node!=null)o.node=Number(node);drag={p,x:o.x,y:o.y,node:node==null?null:Number(node)};page.setPointerCapture(e.pointerId);draw();};
 page.onpointermove=e=>{if(!drag)return;const p=point(e),o=item();if(drag.node==null){o.x=Math.round(drag.x+p.x-drag.p.x);o.y=Math.round(drag.y+p.y-drag.p.y);}else o.points[drag.node]=[(p.x-o.x)/o.w,(p.y-o.y)/o.h];drawPage();};
 page.onpointerup=page.onpointercancel=()=>{if(drag){drag=null;save();draw();}};
 const file=el('input');file.type='file';file.accept='image/png,image/jpeg,image/webp';file.onchange=async()=>{const f=file.files[0];if(!f)return;let url;try{
  if(f.size>12e6)throw Error('اختر صورة أصغر');url=URL.createObjectURL(f);const img=new Image();img.src=url;await img.decode();const c=document.createElement('canvas'),scale=Math.min(1,420/Math.max(img.width,img.height));c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));c.getContext('2d').drawImage(img,0,0,c.width,c.height);const src=c.toDataURL('image/png');if(src.length>370000)throw Error('قلّل أبعاد الصورة');if(host.contains(file))add('image',{src,w:c.width,h:c.height});
 }catch(e){msg.textContent=e.message;}finally{if(url)URL.revokeObjectURL(url);file.value='';}};
 function download(blob,name){const a=el('a'),url=URL.createObjectURL(blob);a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);}
 async function exportArt(png){const rev=s.revision,art=svg('svg',{width:s.width,height:s.height,viewBox:'0 0 '+s.width+' '+s.height});for(const o of s.objects)art.append(paint(o));const blob=new Blob([new XMLSerializer().serializeToString(art)],{type:'image/svg+xml'});if(!png)download(blob,'drawing.svg');else{const url=URL.createObjectURL(blob);try{const img=new Image();img.src=url;await img.decode();const c=document.createElement('canvas');c.width=s.width;c.height=s.height;c.getContext('2d').drawImage(img,0,0);const b=await new Promise(r=>c.toBlob(r));if(!b)throw Error('تعذر التصدير');download(b,'drawing.png');}finally{URL.revokeObjectURL(url);}}if(host.isConnected&&s.revision===rev){s.exported=rev;change(structuredClone(s));}}
 for(const [k,t] of [['rect','مستطيل'],['ellipse','شكل بيضاوي'],['text','نص']])bar.append(button(t,()=>add(k)));
 bar.append(button('زوج تدريبي للمقارنة',()=>{
  if(s.objects.length>78){msg.textContent='تحتاج إلى مكان لعنصرين.';return;}
  const canvas=el('canvas');canvas.width=canvas.height=16;const ctx=canvas.getContext('2d');
  ctx.fillStyle='#167d78';ctx.beginPath();ctx.arc(8,8,7,0,Math.PI*2);ctx.fill();
  const side=Math.min(100,s.width*.36,s.height*.65),y=s.height*.12;
  add('image',{src:canvas.toDataURL('image/png'),x:s.width*.06,y,w:side,h:side});
  add('ellipse',{x:s.width*.55,y:y+side/16,w:side*7/8,h:side*7/8,line:0});
 }));
 bar.append(field('استيراد صورة',file));for(const [t,p] of [['تصدير SVG',false],['تصدير PNG',true]])bar.append(button(t,()=>exportArt(p).catch(e=>msg.textContent=e.message)));
 work.append(page);root.append(css,el('h2','محرر الرسومات المتجهة'),bar,work,tools,magnifier(s,item,paint,change),msg);host.replaceChildren(root);draw();
}
