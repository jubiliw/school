// Rotate a copy of the playground around the robot, then project horizontal
// ground strips. Distances below are in playground texture pixels.
export function drawCamera(ctx,scene,oriented,mode,x,y,angle){
 const ground=oriented.getContext('2d');
 ground.fillStyle='#d1dfdf';
 ground.fillRect(0,0,1000,1000);
 ground.save();
 ground.translate(500,500);
 ground.rotate(-angle*Math.PI/180);
 ground.drawImage(scene,-x,-y);
 ground.restore();
 const horizon=mode==='first'?185:95;
 const height=mode==='first'?13:70;
 const setback=mode==='first'?0:110;
 ctx.fillStyle='#d9f0ff';
 ctx.fillRect(0,0,500,horizon);
 for(let row=horizon;row<500;row+=2){
  const depth=Math.min(480,height*270/(row-horizon+1));
  const width=depth*1.6;
  ctx.drawImage(oriented,500-width/2,500+setback-depth,width,1,0,row,500,2);
 }
}
