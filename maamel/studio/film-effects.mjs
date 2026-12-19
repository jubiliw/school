import {positionAt} from './title-motion.mjs';
export function audioLevel(track,time,length){
 const gain=Math.max(0,Math.min(1,(track?.volume??100)/100));
 return gain*Math.min(1,track?.fadeIn?Math.max(0,time)/track.fadeIn:1,track?.fadeOut?Math.max(0,length-time)/track.fadeOut:1);
}
export function drawOverlay(ctx,clip,time){
 if(!clip?.caption)return;
 const {width,height}=ctx.canvas,progress=Math.min(1,Math.max(0,time/(clip.end-clip.start)));
 ctx.save();ctx.direction='rtl';ctx.textAlign='left';ctx.font='bold '+Math.round(height*.065)+'px sans-serif';
 const room=width*.92,textWidth=Math.min(room,ctx.measureText(clip.caption).width);
 const position=positionAt(clip,progress*100);
 const x=width*.04+(room-textWidth)*position.x/100,y=height*(.08+.82*position.y/90);
 ctx.lineWidth=height*.009;ctx.strokeStyle='#222';ctx.fillStyle='#fff';ctx.strokeText(clip.caption,x,y,room);ctx.fillText(clip.caption,x,y,room);ctx.restore();
}
