// The front reference marker can be detected at a longer range than the color eye.
export const referenceMarker=[0,800];
export const markers=[{key:'A',x:500,y:600},{key:'B',x:500,y:0}];
export function benchReadings(x,y,angle){
 const rad=angle*Math.PI/180,dx=referenceMarker[0]-x,dy=referenceMarker[1]-y;
 const ahead=dx*Math.sin(rad)+dy*Math.cos(rad),side=dx*Math.cos(rad)-dy*Math.sin(rad);
 const aligned=Math.abs(side)<50&&ahead>=0;
 return {eyeNear:Number(aligned&&ahead<=200),rangeHit:Number(aligned&&ahead<=900)};
}
