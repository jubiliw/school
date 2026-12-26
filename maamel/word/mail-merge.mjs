export const newList=()=>({fields:['الاسم الأول','اسم العائلة'],rows:[]});
export function mergedPages(paragraphs,list){
 return list.rows.filter(row=>row.some(v=>v.trim())).map(row=>{
  const ps=structuredClone(paragraphs);
  function replace(block){
   if(block.type==='table'){for(const cells of block.rows)for(const cell of cells)cell.blocks.forEach(replace);return;}
   for(const run of block.runs||[])if(typeof run.text==='string')run.text=run.text.replace(/«([^«»]+)»/g,(token,field)=>{const i=list.fields.indexOf(field);return i<0?token:row[i]||'';});
  }
  ps.forEach(replace);return ps;
 });
}

export const envelopeSizes={DL:[220,110],C5:[229,162],C6:[162,114]};
export function envelopeSize(page){return Object.hasOwn(envelopeSizes,page?.envelope)?envelopeSizes[page.envelope]:null;}
