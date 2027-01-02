export function documentText(body){
 function text(p){
  if(p.type==='rectangle')return p.title||'';
  if(p.type==='toc')return (p.entries||[]).join('\n');
  if(p.type==='diagram')return (p.items||[]).join('\n');
  if(p.type==='table')return p.rows.map(row=>row.map(cell=>cell.blocks.map(text).join('\n')).join('\t')).join('\n');
  return (p.runs||[]).map(r=>r.kind==='break'?'\n':r.kind==='picture'?(r.alt||''):r.text||'').join('');
 }
 const page=body.page||{};
 return [page.cover,page.header,...body.paragraphs.map(text),page.footer].filter(v=>v!=null).join('\n');
}
