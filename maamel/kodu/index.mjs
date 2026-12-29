import {initial,start,step,size,kinds,actors,directions,sculpt,toggleWater} from './model.mjs';
const icons={cycle:'🚲',heart:'♥',ink:'●',rover:'🚙',apple:'🍎',rock:'🪨',fish:'🐟',grass:'🌿',star:'⭐'};
export function mount(host,input,onChange){
 const world=structuredClone(input||initial()),root=document.createElement('section');root.dir='rtl';host.replaceChildren(root);
 let radius=0,tool='object',kind='cycle',selected=null,run=null;
 function add(parent,tag,title){const el=document.createElement(tag);if(title)el.textContent=title;parent.append(el);return el;}
 function btn(parent,title,fn){const b=add(parent,'button',title);b.type='button';b.onclick=fn;return b;}
 function save(){onChange(structuredClone(world));}
 function options(parent,title,items,value,apply){const l=add(parent,'label',title),sel=add(l,'select');for(const [k,v] of Object.entries(items)){const opt=add(sel,'option',v);opt.value=k;}sel.value=value;sel.onchange=()=>apply(sel.value);}
 const title=add(root,'label','اسم العالم '),name=add(title,'input');name.value=world.name;name.maxLength=100;name.oninput=()=>{world.name=name.value;save();};
 const board=add(root,'canvas');board.width=800;board.height=520;board.style.cssText='display:block;width:100%;max-width:800px;touch-action:manipulation;background:#b8e2e0';board.tabIndex=0;board.setAttribute('aria-label','عالم اللعبة. حرّك مؤشر التحرير بالأسهم واضغط إدخال لوضع العنصر.');
 const bar=add(root,'nav'),panel=add(root,'div'),score=add(root,'output');let cursor={x:5,y:5};
 function location(x,y){return [400+(x-y)*29,60+(x+y)*16];}
 function paint(){
  const w=run?.world||world,ctx=board.getContext('2d');ctx.clearRect(0,0,800,520);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   const tile=w.terrain[y*size+x],[cx,base]=location(x,y),cy=base-tile.height*6;
   ctx.beginPath();ctx.moveTo(cx,cy-16);ctx.lineTo(cx+29,cy);ctx.lineTo(cx,cy+16);ctx.lineTo(cx-29,cy);ctx.closePath();
   ctx.fillStyle=tile.water?'#54a9cd':tile.height<0?'#998870':tile.height>0?'#649751':'#a0c96d';ctx.fill();ctx.strokeStyle=(!run&&cursor.x===x&&cursor.y===y)?'#163e68':'#728e66';ctx.stroke();
   for(const o of w.objects.filter(o=>o.x===x&&o.y===y)){ctx.font='22px sans-serif';ctx.textAlign='center';ctx.fillStyle=o.kind==='heart'?'#be3557':'#334259';ctx.fillText(icons[o.kind],cx,cy-(run?.jumping.has(o.id)?18:0));}
  }score.style.color=run?(run.scoreColor==='blue'?'#1454ac':'#216e43'):'';score.textContent=run?'النقاط '+run.points:'الموضع '+(cursor.x+1)+'، '+(cursor.y+1);
 }
 function edit(x,y){
  if(run)return;cursor={x,y};const obj=world.objects.find(o=>o.x===x&&o.y===y);
  if(tool==='object'&&!obj)world.objects.push({id:crypto.randomUUID(),kind,x,y,rules:[]});
  if(tool==='remove'&&obj)world.objects.splice(world.objects.indexOf(obj),1);
  if(tool==='up'||tool==='down')sculpt(world,x,y,tool,radius);
  if(tool==='water')toggleWater(world.terrain,y*size+x);
  if(tool==='program')selected=obj?.id;
  save();controls();paint();
 }
 board.onclick=e=>{if(run)return;const rect=board.getBoundingClientRect(),px=(e.clientX-rect.left)*800/rect.width,py=(e.clientY-rect.top)*520/rect.height;
  for(let y=size-1;y>=0;y--)for(let x=size-1;x>=0;x--){const [cx,cy]=location(x,y);if(Math.abs(px-cx)/29+Math.abs(py-cy+world.terrain[y*size+x].height*6)/16<=1){edit(x,y);return;}}};
 function key(k){if(run){step(run,k);paint();}else if(k==='Enter')edit(cursor.x,cursor.y);else if(directions[k]){const [dx,dy]=directions[k];cursor.x=Math.max(0,Math.min(size-1,cursor.x+dx));cursor.y=Math.max(0,Math.min(size-1,cursor.y+dy));paint();}}
 root.onkeydown=e=>{
  if(e.key==='Escape'&&(run||tool==='program')){
   e.preventDefault();run=null;selected=null;tool='object';controls();paint();board.focus();
  }
 };
 board.onkeydown=e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;if(Object.hasOwn(directions,k)||['c',' ','Enter'].includes(k)){e.preventDefault();key(k);}};
 function controls(){
  bar.replaceChildren();panel.replaceChildren();name.disabled=!!run;
  btn(bar,run?'العودة للتحرير':'▶ تشغيل',()=>{run=run?null:start(world);controls();paint();board.focus();});
  if(run){for(const [k,t] of Object.entries({...Object.fromEntries(Object.keys(directions).map(k=>[k,k])),c:'C',' ':'مسافة'}))btn(panel,t,()=>key(k));return;}
  options(bar,'أداة ',{object:'إضافة كائن',up:'رفع التضاريس',down:'خفض التضاريس',water:'ماء',program:'برمجة كائن',remove:'حذف كائن'},tool,v=>{tool=v;controls();});
  if(tool==='up'||tool==='down')options(bar,'حجم الفرشاة المستديرة ',{0:'خلية',2:'متوسط',4:'كبير'},String(radius),v=>radius=Number(v));
  if(tool==='object')options(bar,'الكائن ',kinds,kind,v=>kind=v);
  if(tool!=='program')return;
  const obj=world.objects.find(o=>o.id===selected);
  if(!obj||!actors.includes(obj.kind)){add(panel,'p','اختر شخصية في العالم لفتح قواعدها.');return;}
  add(panel,'strong','برمجة '+kinds[obj.kind]);
  const conditions={arrows:'أسهم لوحة المفاتيح',wasd:'WASD',c:'C',' ':'مسافة',...Object.fromEntries(Object.entries(kinds).filter(([k])=>!actors.includes(k)).map(([k,v])=>[k,'لمس '+v]))};
  for(const [i,r] of obj.rules.entries()){
   const row=add(panel,'div');options(row,'عندما ',conditions,r.when,v=>{r.when=v;r.act=['arrows','wasd'].includes(v)?'move':['c',' '].includes(v)?'jump':'score';save();controls();});
   const acts=['arrows','wasd'].includes(r.when)?{move:'تحرّك',slow:'تحرّك ببطء'}:['c',' '].includes(r.when)?{jump:'اقفز'}:{score:'تغيير النقاط'};
   options(row,'نفّذ ',acts,r.act,v=>{r.act=v;save();});if(r.act==='score')options(row,'لون النقاط ',{green:'أخضر',blue:'أزرق'},r.color||'green',v=>{r.color=v;save();});if(r.act==='score')options(row,'النقاط ',{'-2':'−٢','-1':'−١',1:'+١',2:'+٢'},String(r.points),v=>{r.points=Number(v);save();});
   btn(row,'حذف القاعدة',()=>{obj.rules.splice(i,1);save();controls();});
  }
  btn(panel,'إضافة قاعدة',()=>{obj.rules.push({when:'arrows',act:'move',points:1});save();controls();});
 }
 controls();paint();
}
