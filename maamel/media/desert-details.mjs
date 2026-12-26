// Coordinates are in the original 600 by 360 image. Both drawings use the same view.
const places=[[485,60,30],[280,220,36],[88,158,26],[415,292,24]];
export function matchedDetails(points){
 const used=new Set();
 for(const p of (Array.isArray(points)?points:[]).slice(0,4)){
  const i=places.findIndex(([x,y,r])=>Math.hypot(Number(p?.x)-x,Number(p?.y)-y)<=r);
  if(i>=0)used.add(i);
 }
 return used.size;
}
export function desertDrawing(g,second){
 const sky=g.createLinearGradient(0,0,0,360);sky.addColorStop(0,'#93d9e3');sky.addColorStop(1,'#ffdc94');
 g.fillStyle=sky;g.fillRect(0,0,600,360);
 const oval=(x,y,rx,ry,color)=>{g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();};
 oval(485,60,22,22,'#ffdf7c');
 if(second)oval(494,52,19,18,'#a7dce0');
 for(const [x,y,rx,ry,c] of [[150,289,330,90,'#e3af67'],[480,307,325,118,'#da9e55'],[200,352,530,93,'#f5ca86']])oval(x,y,rx,ry,c);
 g.lineCap='round';const line=(x,y,a,b,width,color)=>{g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke();};
 line(92,220,88,161,9,'#966f3c');
 for(let i=0;i<7;i++){const a=i*.44-3;line(88,161,88+48*Math.cos(a),161+33*Math.sin(a),7,'#428369');}
 if(second){oval(87,164,6,8,'#a64427');oval(97,165,5,7,'#a64427');}
 for(const [x,y] of [[231,249],[246,249],[308,249],[320,249]])line(x,y,x-3,290,7,'#84502f');
 oval(275,241,56,23,'#ac6e3e');oval(271,226,19,30,'#ac6e3e');
 line(317,240,341,190,14,'#ac6e3e');oval(350,189,16,8,'#ac6e3e');oval(352,187,2,2,'#34281f');
 line(224,234,209,252,4,'#84502f');g.fillStyle=second?'#367994':'#af443a';g.fillRect(265,215,31,16);
 if(!second){oval(416,293,14,6,'#9c795c');oval(427,293,6,4,'#b79573');}
}
export function mountComparison(host,state,change){
 const root=document.createElement('section');root.dir='rtl';host.replaceChildren(root);
 let points=Array.isArray(state?.points)?state.points.slice(0,4):[],second=false;
 const el=(t,txt)=>{const n=document.createElement(t);if(txt)n.textContent=txt;return n;};
 const caption=el('p','رسمان تدريبيان أصليان لمشهد الإبل. تنقّل بينهما وكبّر الصورة، ثم حدّد مواضع الاختلاف الأربعة.');
 const prev=el('button','السابق'),next=el('button','التالي'),zoom=el('input'),label=el('label','تكبير الصورة '),box=el('div'),canvas=el('canvas'),status=el('output'),undo=el('button','إزالة آخر علامة');
 zoom.type='range';zoom.min=100;zoom.max=250;zoom.value=100;label.append(zoom);
 box.style.cssText='max-width:650px;overflow:auto;direction:ltr';canvas.width=600;canvas.height=360;canvas.style.cssText='display:block;width:100%;max-width:none;cursor:crosshair';canvas.tabIndex=0;
 canvas.setAttribute('aria-label','استخدم الأسهم لتحريك المؤشر وأدخل لتثبيت العلامة');box.append(canvas);root.append(caption,prev,next,label,box,undo,status);
 let cursor={x:300,y:180};
 function draw(){const g=canvas.getContext('2d');desertDrawing(g,second);
  for(const p of points){g.strokeStyle='#611f73';g.lineWidth=3;g.beginPath();g.arc(p.x,p.y,14,0,2*Math.PI);g.stroke();}
  if(document.activeElement===canvas){g.strokeStyle='#192121';g.strokeRect(cursor.x-4,cursor.y-4,8,8);}
  prev.disabled=!second;next.disabled=second;undo.disabled=!points.length;status.textContent='الصورة '+(second?'٢':'١')+' من ٢ · العلامات '+points.length+' من ٤';}
 function add(p){if(points.length>=4)return;points=[...points,{...p}];change({points});draw();}
 canvas.onclick=e=>{const r=canvas.getBoundingClientRect();add({x:(e.clientX-r.left)*600/r.width,y:(e.clientY-r.top)*360/r.height});};
 canvas.onkeydown=e=>{const delta={ArrowLeft:[-5,0],ArrowRight:[5,0],ArrowUp:[0,-5],ArrowDown:[0,5]}[e.key];if(delta){e.preventDefault();cursor={x:Math.min(600,Math.max(0,cursor.x+delta[0])),y:Math.min(360,Math.max(0,cursor.y+delta[1]))};draw();}else if(e.key==='Enter'){e.preventDefault();add(cursor);}};
 canvas.onfocus=canvas.onblur=draw;zoom.oninput=()=>{canvas.style.width=zoom.value+'%';};
 prev.onclick=next.onclick=()=>{second=!second;draw();};undo.onclick=()=>{points=points.slice(0,-1);change({points});draw();};draw();
}
