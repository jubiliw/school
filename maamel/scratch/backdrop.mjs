const color=value=>typeof value==='string'&&/^#[0-9a-f]{6}$/i.test(value);
const bounded=(v,min,max)=>Number.isFinite(v)&&v>=min&&v<=max;
export function validDrawing(d){
 return d&&color(d.fill)&&Array.isArray(d.circles)&&d.circles.length<=32&&d.circles.every(c=>c&&color(c.color)&&bounded(c.x,-240,240)&&bounded(c.y,-180,180)&&bounded(c.radius,2,180));
}
export function drawBackground(ctx,d){
 ctx.fillStyle=d?.fill??'#ffffff';ctx.fillRect(-240,-180,480,360);
 for(const c of d?.circles??[]){ctx.fillStyle=c.color;ctx.beginPath();ctx.arc(c.x,c.y,c.radius,0,2*Math.PI);ctx.fill();}
}
export function editBackground(dialog,original,save){
 const d=structuredClone(original??{fill:'#ffffff',circles:[]});
 const canvas=document.createElement('canvas');canvas.width=480;canvas.height=360;
 const ctx=canvas.getContext('2d');ctx.translate(240,180);
 const paint=()=>drawBackground(ctx,d);
 function input(label,type,value,min,max){
  const text=document.createElement('label'),field=document.createElement('input');field.type=type;field.value=value;
  if(type==='number'){field.min=min;field.max=max;}
  text.append(label+' ',field);dialog.append(text);return field;
 }
 function action(label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;dialog.append(b);}
 const fill=input('لون الخلفية','color',d.fill),ink=input('لون الدائرة','color','#687bc9'),radius=input('نصف القطر','number',48,2,180);
 const x=input('س','number',0,-240,240),y=input('ص','number',0,-180,180);
 function add(){if(d.circles.length>=32||![radius,x,y].every(f=>f.checkValidity()&&Number.isFinite(f.valueAsNumber)))return;
  d.circles.push({color:ink.value,x:x.valueAsNumber,y:-y.valueAsNumber,radius:radius.valueAsNumber});paint();
 }
 fill.oninput=()=>{d.fill=fill.value;paint();};canvas.onpointerdown=e=>{const box=canvas.getBoundingClientRect();x.value=Math.round((e.clientX-box.left)/box.width*480-240);y.value=Math.round(180-(e.clientY-box.top)/box.height*360);add();};
 action('ارسم دائرة',add);action('تراجع عن آخر دائرة',()=>{d.circles.pop();paint();});dialog.append(canvas);
 action('اعتمد الخلفية',()=>{save(d);dialog.close();});paint();
}
