export function emptyBoard(){
 return Array.from({length:4},()=>({script:'',shots:Array.from({length:2},()=>({description:'',lines:[]}))}));
}

export function showBoard(host,board,save){
 host.replaceChildren();
 function editor(label,value,update){
  if(!save){
   const block=document.createElement('div'),heading=document.createElement('strong'),body=document.createElement('p');
   heading.textContent=label;body.textContent=value;body.style.whiteSpace='pre-wrap';block.append(heading,body);return block;
  }
  const field=document.createElement('label'),input=document.createElement('textarea');
  input.maxLength=600;input.value=value;input.oninput=()=>{update(input.value);save()};
  field.append(label,input);return field;
 }
 board.forEach((scene,i)=>{
  const group=document.createElement('fieldset'),legend=document.createElement('legend');
  legend.textContent='المشهد '+(i+1);group.append(legend,editor('السيناريو والحوار',scene.script,v=>scene.script=v));host.append(group);
  scene.shots.forEach((shot,j)=>{
   const title='اللقطة '+(2*i+j+1),canvas=document.createElement('canvas'),undo=document.createElement('button');
   canvas.width=240;canvas.height=150;canvas.style.cssText='background:white;border:1px solid #697780;max-width:100%;touch-action:none';
   canvas.setAttribute('aria-label','رسم '+title);undo.textContent='تراجع عن آخر خط';undo.type='button';
   group.append(editor(title,shot.description,v=>shot.description=v),canvas);if(save)group.append(undo);
   const ctx=canvas.getContext('2d');
   function paint(){
    ctx.clearRect(0,0,240,150);ctx.lineWidth=2;
    for(const line of shot.lines){ctx.beginPath();line.forEach(([x,y],k)=>k?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke()}
    undo.disabled=!shot.lines.length;
   }
   if(!save){paint();return;}
   let pointer=null,line;
   function sample(e){
    const r=canvas.getBoundingClientRect();
    const x=Math.max(0,Math.min(240,Math.round((e.clientX-r.left)*240/r.width)));
    const y=Math.max(0,Math.min(150,Math.round((e.clientY-r.top)*150/r.height)));
    const prev=line.at(-1);
    if(line.length<128&&(!prev||prev[0]!==x||prev[1]!==y))line.push([x,y]);
   }
   canvas.onpointerdown=e=>{if(pointer!==null||shot.lines.length>=48)return;pointer=e.pointerId;canvas.setPointerCapture(pointer);line=[];shot.lines.push(line);sample(e)};
   canvas.onpointermove=e=>{if(pointer===e.pointerId){sample(e);paint()}};
   canvas.onlostpointercapture=e=>{if(pointer!==e.pointerId)return;pointer=null;if(line.length<2)shot.lines.pop();paint();save()};
   undo.onclick=()=>{if(pointer===null){shot.lines.pop();paint();save()}};
   paint();
  });
 });
}
