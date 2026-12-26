const styles={bold:1,italic:2,underline:4};

export function runs(text,marks=[]){
 const runs=[];
 for(let start=0;start<text.length;){
  const style=(marks[start]||0)&7;
  let end=start+1;
  while(end<text.length&&((marks[end]||0)&7)===style)end++;
  runs.push({text:text.slice(start,end),style});
  start=end;
 }
 return runs;
}

export function toggle(text,marks,start,end,key){
 const flag=styles[key];
 if(!flag||start>=end)return marks;
 const result=Array.from({length:text.length},(_,i)=>(marks[i]||0)&7);
 const remove=result.slice(start,end).every(mask=>mask&flag);
 for(let i=start;i<end;i++)result[i]=remove?result[i]&~flag:result[i]|flag;
 return result;
}

export function editMarks(before,after,marks,start,end){
 if(!marks.length)return [];
 // Use the selection to disambiguate insertions inside repeated words.
 let prefix=0,suffix=0;
 while(prefix<start&&prefix<after.length&&before[prefix]===after[prefix])prefix++;
 while(suffix<before.length-Math.max(prefix,end)&&suffix<after.length-prefix&&before[before.length-1-suffix]===after[after.length-1-suffix])suffix++;
 return [...marks.slice(0,prefix),...Array(after.length-prefix-suffix).fill(marks[prefix-1]||0),...marks.slice(before.length-suffix)];
}
