export function sequence(slide){
 const nodes=[slide,...slide.items].filter(node=>{
  const effect=node===slide?node.textAnimation:node.animation;
  return effect&&effect!=='none';
 });
 return nodes.sort((a,b)=>(a.motionOrder??Infinity)-(b.motionOrder??Infinity));
}

export function reorderEffect(slide,node,offset){
 const nodes=sequence(slide),from=nodes.indexOf(node),to=from+offset;
 if(from<0||to<0||to>=nodes.length)return false;
 nodes.splice(to,0,nodes.splice(from,1)[0]);
 nodes.forEach((entry,index)=>{entry.motionOrder=index;});
 return true;
}

export function motionStarts(slide){
 const starts=new Map();
 let elapsed=0;
 for(const entry of sequence(slide)){
  if(entry.motionTrigger==='click')continue;
  elapsed+=Number(entry.delay)||0;
  starts.set(entry,elapsed);
  elapsed+=Number(entry.motionDuration)||0.8;
 }
 return starts;
}
