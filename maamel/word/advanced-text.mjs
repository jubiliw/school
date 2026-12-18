export const visionSizes=[72,48,36,24,18,13,10,8,6,4]
export const visionSpacing=[31,27,23,22,20,19.5,14.5,12,10,8]
export const visionLines=['أ ث ط د','ث ش ك أ ج','ط ي خ ء ط ظ','ش ص ع ز ح ق ط','ذ ع ذ ر س ك د ش ز','ح ن ط ذ ز ب ك ص','خ ع ط س ن ج ل م ث','ب ث ع غ ف ق س ص ك','ذ ض ظ ط ج د خ ر ن و','ك ت ظ ر خ ث ع ش ح ن ب']
export const festivalLines=['مهرجان الملك عبد العزيز للصقور','يجمع المهرجان هواة الصقور في المملكة ويستقبل مشاركين من دول أخرى.','يسهم اللقاء في التعريف بالصقارة وطرق العناية بالصقور.','يتبادل المشاركون الخبرات في تربية الصقور.','يتيح المهرجان للزوار التعرف على هذا التراث.']
export function spaceSelection(doc,range,points){
 return formatSelection(doc,range,span=>{span.style.letterSpacing=points+'pt'})
}
export function formatSelection(doc,range,decorate){
 if(!range||range.collapsed||!doc.contains(range.commonAncestorContainer))return false
 const walker=document.createTreeWalker(doc,NodeFilter.SHOW_TEXT),pieces=[]
 while(walker.nextNode()){
  const text=walker.currentNode
  if(!range.intersectsNode(text)||text.parentElement.closest('[contenteditable=false]'))continue
  const from=text===range.startContainer?range.startOffset:0,to=text===range.endContainer?range.endOffset:text.length
  if(to>from)pieces.push([text,from,to])
 }
 let first,last
 for(const [text,from,to] of pieces){
  if(to<text.length)text.splitText(to)
  const part=from?text.splitText(from):text
  const span=document.createElement('span');decorate(span);part.before(span);span.append(part)
  first??=part;last=part
 }
 if(!first)return false
 range.setStart(first,0);range.setEnd(last,last.length)
 const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);return true
}
