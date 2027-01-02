export function members(objects,selected){
 return selected.group?objects.filter(o=>o.group===selected.group):[selected];
}
export function organizerScore(objects){
 const base=objects.find(o=>o.kind==='cylinder'&&!o.hole&&!o.bore&&o.length===100&&o.width===100&&o.height===2&&o.z===0);
 if(!base)return 0;
 const parts=['cylinder','box','wedge'].map(kind=>objects.find(o=>o.kind===kind&&!o.hole&&o.z===2&&(kind==='wedge'?o.cut?.kind==='wedge':o.bore)));
 if(!parts.every(Boolean))return 0;
 const all=[base,...parts];
 const inside=parts.every(o=>{
  const dx=Math.abs(o.x-base.x),dy=Math.abs(o.y-base.y);
  if(o.kind==='cylinder')return Math.hypot(dx,dy)+Math.max(o.width,o.length)/2<=50;
  const a=(o.rz||0)*Math.PI/180;
  return [-1,1].every(sx=>[-1,1].every(sy=>{
   const x=sx*o.length/2,y=sy*o.width/2;
   return Math.hypot(o.x-base.x+x*Math.cos(a)-y*Math.sin(a),o.y-base.y+x*Math.sin(a)+y*Math.cos(a))<=50;
  }));
 });
 const distinct=parts.every((o,i)=>parts.slice(i+1).every(p=>Math.abs(o.x-p.x)>=(o.length+p.length)/2||Math.abs(o.y-p.y)>=(o.width+p.width)/2));
 return 25*Number(inside)+25*Number(distinct)+25*Number(all.every(o=>o.color==='blue'))+25*Number(!!base.group&&all.every(o=>o.group===base.group));
}
