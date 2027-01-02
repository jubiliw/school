export function positionAt(clip,t){
 const frames=clip?.titleFrames;
 if(!frames?.length)return {x:clip?.motion?100-t:50,y:90};
 const right=frames.findIndex(frame=>frame.at>=t);
 if(right<0)return frames.at(-1);
 if(right===0)return frames[0];
 const a=frames[right-1],b=frames[right];
 let p=(t-a.at)/(b.at-a.at);
 if(a.smooth)p=p*p*(3-2*p);
 return {x:a.x+(b.x-a.x)*p,y:a.y+(b.y-a.y)*p};
}
export function editFrame(clip,frame){
 clip.titleFrames=(clip.titleFrames||[]).filter(f=>f.at!==frame.at).concat(frame).sort((a,b)=>a.at-b.at);
}
export function titleMoves(clip,wildlife){
 const first=positionAt(clip,0),last=positionAt(clip,100);
 if(wildlife)return first.x>=70&&last.x<=30&&first.y>=70&&last.y>=70;
 return (clip.titleFrames||[last]).some(p=>p.x!==first.x||p.y!==first.y);
}
