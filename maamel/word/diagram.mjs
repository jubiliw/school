export const layouts={list:'قائمة صندوقية عمودية',process:'معالجة',hierarchy:'هيكلي',pyramid:'هرمي',cycle:'دائري',relationship:'علاقة',matrix:'مصفوفة'}
export function diagramElement(model){
  const figure=document.createElement('figure')
  const layout=Object.hasOwn(layouts,model.layout)?model.layout:'list'
  figure.dataset.diagram=layout;figure.setAttribute('aria-label',layouts[layout])
  const color=/^#[0-9a-f]{6}$/i.test(model.color)?model.color:'#bee6db'
  figure.dataset.color=color
  const items=model.items.slice(0,24)
  figure.style.cssText='display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:.4rem;margin:1rem auto'
  figure.style.flexDirection=layout==='process'?'row':'column'
  if(layout==='cycle'){
    figure.style.position='relative';figure.style.width='min(100%,32rem)';figure.style.aspectRatio='1';figure.style.borderRadius='50%';figure.style.border='2px dashed #97b2ac'
  }else if(['matrix','hierarchy','relationship'].includes(layout)){
    figure.style.display='grid';figure.style.gridTemplateColumns='repeat(2,minmax(0,1fr))';figure.style.maxWidth='32rem'
  }
  items.forEach((text,i)=>{
    const box=document.createElement('div');box.dataset.item='';box.textContent=text
    box.style.cssText='box-sizing:border-box;text-align:center;padding:.45rem;border:1px solid #536970;color:#172b38;min-height:2em;overflow-wrap:anywhere'
    box.style.backgroundColor=color
    box.style.width=layout==='process'?'auto':layout==='pyramid'?((i+1)/items.length*75+20)+'%':layout==='hierarchy'?(i===0?'45%':'68%'):'85%'
    if(layout==='hierarchy')box.style.alignSelf=i===0?'center':'end'
    if(layout==='cycle'){
      const angle=2*Math.PI*i/items.length-Math.PI/2
      box.style.position='absolute';box.style.left=(50+35*Math.cos(angle))+'%';box.style.top=(50+35*Math.sin(angle))+'%'
      box.style.transform='translate(-50%,-50%)';box.style.width='28%';box.style.borderRadius='1rem';box.style.fontSize=items.length>10?'.7em':'1em'
    }else if(layout==='hierarchy'){box.style.width='100%';if(i===0)box.style.gridColumn='1 / -1'}
    else if(layout==='matrix'||layout==='relationship'){box.style.width='100%';if(layout==='relationship')box.style.borderRadius='45%'}
    if(layout==='process'&&i){const arrow=document.createElement('span');arrow.setAttribute('aria-hidden','true');arrow.contentEditable='false';arrow.textContent='←';figure.append(arrow)}
    figure.append(box)
  })
  return figure
}
export function readDiagram(figure){
  return {type:'diagram',layout:figure.dataset.diagram,color:figure.dataset.color,items:Array.from(figure.querySelectorAll('[data-item]'),n=>n.textContent.slice(0,500))}
}
