export function pageNumbers(mode,range,current,total){
 if(!Number.isInteger(total)||total<1)return []
 if(mode==='current')return [current].filter(n=>Number.isInteger(n)&&n>0&&n<=total)
 if(mode==='all')return Array.from({length:total},(_,i)=>i+1)
 const text=String(range).replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/،/g,',')
 const pages=new Set()
 for(const part of text.split(',')){
  const hit=part.trim().match(/^(\d+)(?:\s*[-–]\s*(\d+))?$/)
  if(!hit)return []
  const from=Number(hit[1]),to=Number(hit[2]||hit[1])
  if(from<1||to<from||to>total)return []
  for(let n=from;n<=to;n++)pages.add(n)
 }
 return [...pages].sort((a,b)=>a-b)
}
export function sheetGroups(doc,cover){
 const groups=[[]]
 if(cover){const title=document.createElement('h1');title.textContent=cover;groups[0].push(title);groups.push([])}
 for(const block of doc.children){
  if(block.dataset.pageBreak==='true'&&groups.at(-1).length)groups.push([])
  const copy=block.cloneNode(true);copy.style.breakBefore='auto';groups.at(-1).push(copy)
 }
 return groups
}
