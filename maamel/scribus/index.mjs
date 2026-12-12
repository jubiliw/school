import {el,field,button} from '../office-common/ui.mjs';
import {initial} from './model.mjs';
export function mount(host,input,change){
 const s=structuredClone(input||initial());let current=0,selected=null,preview=false,drag=null;
 const root=el('section'),bar=el('header'),nav=el('nav'),work=el('div'),sheet=el('div'),props=el('aside');
 root.dir='rtl';root.className='publishing';const css=el('style');css.textContent='.publishing header,.publishing nav{display:flex;align-items:center;gap:.4rem;flex-wrap:wrap;padding:.6rem 0}.publishing main{display:flex;flex-wrap:wrap;align-items:start;gap:1rem}.pub-sheet{width:min(100%,510px);aspect-ratio:210/297;background:white;color:#1c2a33;position:relative;overflow:hidden;border:1px solid #adb4bb}.pub-frame{position:absolute;white-space:pre-wrap;overflow:hidden;box-sizing:border-box;touch-action:none}.pub-frame table{width:100%;height:100%;border-collapse:collapse}.pub-frame td{border:1px solid #667;padding:.1rem}.publishing aside{display:grid;gap:.4rem}.publishing input[type=number]{width:5em}';sheet.className='pub-sheet';const main=el('main');main.append(sheet,props);root.append(css,el('h2','النشر المكتبي'),bar,nav,main);host.replaceChildren(root);
 const page=()=>s.pages[current],item=()=>page().frames.find(f=>f.id===selected),touch=()=>change(structuredClone(s));
 function number(label,value,min,max,fn){const n=el('input');n.type='number';n.min=min;n.max=max;n.value=value;n.onchange=()=>{const v=Math.min(max,Math.max(min,Number(n.value)||min));fn(v);touch();draw();};return field(label,n);}
 function add(kind){if(page().frames.length>=50)return;const f={id:crypto.randomUUID(),kind,text:'',x:s.margin,y:Math.min(240,s.margin+page().frames.length*20),w:140,h:kind==='table'?60:23,size:16,color:'#20394a',cells:[['',''],['','']]};page().frames.push(f);selected=f.id;touch();draw();}
 function table(f){const t=el('table');for(const values of f.cells){const row=t.insertRow();for(const v of values)row.insertCell().textContent=v;}return t;}
 function place(n,f){Object.assign(n.style,{left:f.x/210*100+'%',top:f.y/297*100+'%',width:f.w/210*100+'%',height:f.h/297*100+'%',fontSize:f.size+'px',color:f.color});}
 function drawSheet(){sheet.replaceChildren();sheet.style.backgroundImage=s.grid&&!preview?'radial-gradient(#aaa .7px,transparent 1px)':'';sheet.style.backgroundSize='12px 12px';
  if(!preview){const guide=el('div');guide.style.cssText='pointer-events:none;position:absolute;border:1px dashed #94aeb7;inset:'+s.margin/297*100+'% '+s.margin/210*100+'%';sheet.append(guide);}
  for(const f of page().frames){const n=el('div',null,'pub-frame');place(n,f);if(f.kind==='table')n.append(table(f));else n.textContent=f.text;
   n.style.border=f.kind==='box'?'1px solid '+f.color:preview?'none':f.id===selected?'2px solid #16776e':'1px dotted #82939d';
   if(!preview){n.tabIndex=0;n.setAttribute('aria-label',f.text||'إطار');n.onfocus=()=>{selected=f.id;drawProps();};n.onpointerdown=e=>{selected=f.id;drawProps();n.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,left:f.x,top:f.y};};n.onpointermove=e=>{if(!drag||!n.hasPointerCapture(e.pointerId))return;const r=sheet.getBoundingClientRect();f.x=Math.round(Math.max(0,Math.min(210-f.w,drag.left+(e.clientX-drag.x)*210/r.width)));f.y=Math.round(Math.max(0,Math.min(297-f.h,drag.top+(e.clientY-drag.y)*297/r.height)));place(n,f);};n.onpointerup=n.onpointercancel=()=>{if(drag){drag=null;touch();drawSheet();drawProps();}};}
   sheet.append(n);
  }
 }
 function drawProps(){props.replaceChildren();const f=item();if(!f||preview)return;
  props.append(number('الموقع الأفقي (مم)',f.x,0,210-f.w,v=>f.x=v),number('الموقع الرأسي (مم)',f.y,0,297-f.h,v=>f.y=v),number('العرض (مم)',f.w,5,210-f.x,v=>f.w=v),number('الارتفاع (مم)',f.h,5,297-f.y,v=>f.h=v));
  if(f.kind==='table'){
   props.append(number('صفوف',f.cells.length,1,20,v=>{while(f.cells.length<v)f.cells.push(Array(f.cells[0].length).fill(''));f.cells.length=v;}),number('أعمدة',f.cells[0].length,1,10,v=>f.cells.forEach(row=>{while(row.length<v)row.push('');row.length=v;})));
   f.cells.forEach((row,i)=>row.forEach((v,j)=>{const n=el('input');n.maxLength=100;n.value=v;n.oninput=()=>{row[j]=n.value;touch();drawSheet();};props.append(field('خلية '+(i+1)+'، '+(j+1),n));}));
  }else if(f.kind==='text'){const n=el('textarea');n.value=f.text;n.maxLength=4800;n.oninput=()=>{f.text=n.value;touch();drawSheet();};props.append(field('نص الإطار',n),number('حجم الخط',f.size,8,56,v=>f.size=v));}
  const color=el('input');color.type='color';color.value=f.color;color.oninput=()=>{f.color=color.value;touch();drawSheet();};props.append(field('اللون',color),button('تكرار الإطار',()=>{if(page().frames.length>=50)return;const n=structuredClone(f);n.id=crypto.randomUUID();n.y=Math.min(297-n.h,n.y+8);page().frames.push(n);selected=n.id;touch();draw();}));
 }
 function draw(){nav.replaceChildren();s.pages.forEach((p,i)=>{const b=button('صفحة '+(i+1),()=>{current=i;selected=null;draw();});b.setAttribute('aria-pressed',String(current===i));nav.append(b);});drawSheet();drawProps();}
 const name=el('input');name.maxLength=80;name.value=s.name;name.oninput=()=>{s.name=name.value;touch();};
 bar.append(field('اسم المستند',name),number('الهامش (مم)',s.margin,0,60,v=>s.margin=v),button('الشبكة',()=>{s.grid=!s.grid;touch();draw();}),button('إطار نص',()=>add('text')),button('مستطيل',()=>add('box')),button('جدول',()=>add('table')),button('إضافة صفحة',()=>{if(s.pages.length>=30)return;s.pages.push({frames:[]});current=s.pages.length-1;selected=null;touch();draw();}),button('تبديل المعاينة',()=>{preview=!preview;draw();}));draw();
}
