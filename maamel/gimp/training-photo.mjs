export function trainingPhoto(kind){
 const canvas=document.createElement('canvas');canvas.width=360;canvas.height=216;
 const ctx=canvas.getContext('2d');
 const sky=ctx.createLinearGradient(0,0,0,100);sky.addColorStop(0,'#7199bf');sky.addColorStop(1,'#c5e4ee');
 ctx.fillStyle=sky;ctx.fillRect(0,0,360,110);
 ctx.fillStyle='#689155';ctx.beginPath();ctx.moveTo(0,100);ctx.quadraticCurveTo(90,68,185,94);ctx.quadraticCurveTo(270,105,360,80);ctx.lineTo(360,216);ctx.lineTo(0,216);ctx.fill();
 if(kind==='field'){
  let seed=17;
  const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  for(let i=0;i<1050;i++){
   const x=random()*360,y=105+random()*111,r=(y-85)/65*(0.4+random());
   ctx.fillStyle=['#c74333','#e86742','#774234','#719f44'][i%4];ctx.beginPath();ctx.ellipse(x,y,r,r*.65,0,0,Math.PI*2);ctx.fill();
  }
  ctx.fillStyle='#f6dfb2';ctx.fillRect(195,163,8,4);
 }else{
  ctx.fillStyle='#94a1a5';ctx.fillRect(150,72,9,132);
  ctx.beginPath();for(let j=0;j<8;j++){
   const angle=(j+.5)*Math.PI/4,x=155+51*Math.cos(angle),y=78+51*Math.sin(angle);if(j)ctx.lineTo(x,y);else ctx.moveTo(x,y);
  }
  ctx.closePath();ctx.fillStyle='#397a88';ctx.fill();ctx.strokeStyle='white';ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle='white';ctx.font='bold 25px sans-serif';ctx.textAlign='center';ctx.fillText('قف',155,85);
 }
 return canvas;
}
