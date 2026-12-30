export function colorRange(ranges,start,end,color){
 const result=[];
 for(const run of ranges||[]){
  if(run.end<=start||run.start>=end){result.push(run);continue;}
  if(run.start<start)result.push({...run,end:start});
  if(run.end>end)result.push({...run,start:end});
 }
 if(color&&end>start)result.push({start,end,color});
 return result.sort((a,b)=>a.start-b.start);
}
export function editRanges(before,after,ranges){
 let left=0,right=0;
 while(left<Math.min(before.length,after.length)&&before[left]===after[left])left++;
 while(right<Math.min(before.length,after.length)-left&&before.at(-right-1)===after.at(-right-1))right++;
 const oldEnd=before.length-right,shift=after.length-before.length,result=[];
 for(const run of ranges||[]){
  if(run.start<left)result.push({...run,end:Math.min(left,run.end)});
  if(run.end>oldEnd)result.push({...run,start:Math.max(oldEnd,run.start)+shift,end:run.end+shift});
 }return result;
}
export function showText(node,frame){
 let offset=0;
 for(const run of frame.ranges||[]){
  node.append(document.createTextNode(frame.text.slice(offset,run.start)));
  const span=document.createElement('span');span.style.color=run.color;span.textContent=frame.text.slice(run.start,run.end);node.append(span);offset=run.end;
 }node.append(document.createTextNode(frame.text.slice(offset)));
}
