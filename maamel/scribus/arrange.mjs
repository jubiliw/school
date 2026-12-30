export function arrange(frames,mode){
 if(frames.length<2)return false;
 if(mode==='right'){
  const right=Math.max(...frames.map(f=>f.x+f.w));
  for(const f of frames)f.x=right-f.w;
  return true;
 }
 const order=[...frames].sort((a,b)=>a.y-b.y),first=order[0],last=order.at(-1);
 const gap=(last.y+last.h-first.y-order.reduce((sum,f)=>sum+f.h,0))/(order.length-1);
 if(gap<0)return false;
 let y=first.y;
 for(const f of order){f.y=y;y+=f.h+gap;}
 return true;
}
