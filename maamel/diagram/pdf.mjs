// The embedded file is independently editable. Offsets and lengths in a PDF count bytes.
const bytes=value=>new TextEncoder().encode(value);
function combine(chunks){const out=new Uint8Array(chunks.reduce((n,c)=>n+c.length,0));let pos=0;for(const c of chunks){out.set(c,pos);pos+=c.length;}return out;}
const validText=(v,max)=>typeof v==='string'&&v.length<=max;
export function projectCopy(p){
 if(!validText(p?.name,160)||!Array.isArray(p.nodes)||!Array.isArray(p.edges)||p.nodes.length>150||p.edges.length>22500)throw Error('بيانات المخطط غير صالحة');
 const nodes=p.nodes.map(n=>{
  if(!validText(n.id,100)||!n.id||!['terminal','io','process','decision','document','text','actor','usecase'].includes(n.type)||!validText(n.label,200)||!Number.isFinite(n.x)||!Number.isFinite(n.y)||!/^#[a-f0-9]{6}$/i.test(n.color))throw Error('شكل غير صالح');
  return {id:n.id,type:n.type,label:n.label,x:Math.min(880,Math.max(80,n.x)),y:Math.min(605,Math.max(35,n.y)),color:n.color,font:['Tahoma','Helvetica','Arial','serif'].includes(n.font)?n.font:'sans-serif',size:[12,14,18,24,32].includes(n.size)?n.size:14,bold:n.bold===true};
 });
 const ids=new Set(nodes.map(n=>n.id));if(ids.size!==nodes.length)throw Error('شكل مكرر');
 const edges=p.edges.map(({from,to,kind,label})=>{if(!ids.has(from)||!ids.has(to)||from===to||(kind!==undefined&&!['forward','both','line'].includes(kind))||(label!==undefined&&!validText(label,80)))throw Error('سهم غير صالح');return {from,to,...(kind&&kind!=='forward'?{kind}:{}),...(label?{label}:{})};});
 return {name:p.name,nodes,edges};
}
export function diagramPDF(project,jpeg){
 const payload=bytes(JSON.stringify(projectCopy(project))),chunks=[],offsets=[0];let length=0;
 function put(value){const c=typeof value==='string'?bytes(value):value;chunks.push(c);length+=c.length;}
 function obj(id,...parts){offsets[id]=length;put(id+' 0 obj\n');for(const part of parts)put(part);put('\nendobj\n');}
 put('%PDF-1.7\n%MaamelDiagram1\n');
 obj(1,'<< /Type /Catalog /Pages 2 0 R /Names << /EmbeddedFiles << /Names [(diagram.json) 6 0 R] >> >> >>');
 obj(2,'<< /Type /Pages /Count 1 /Kids [3 0 R] >>');
 obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 720 480] /Resources << /XObject << /Diagram 4 0 R >> >> /Contents 5 0 R >>');
 obj(4,'<< /Type /XObject /Subtype /Image /Width 960 /Height 640 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpeg.length+' >>\nstream\n',jpeg,'\nendstream');
 const paint='q 720 0 0 480 0 0 cm /Diagram Do Q';obj(5,'<< /Length '+paint.length+' >>\nstream\n'+paint+'\nendstream');
 obj(6,'<< /Type /Filespec /F (diagram.json) /EF << /F 7 0 R >> >>');
 obj(7,'<< /Type /EmbeddedFile /Length '+payload.length+' >>\nstream\n',payload,'\nendstream');
 const xref=length;put('xref\n0 8\n0000000000 65535 f \n');for(const offset of offsets.slice(1))put(String(offset).padStart(10,'0')+' 00000 n \n');
 put('trailer\n<< /Root 1 0 R /Size 8 >>\nstartxref\n'+xref+'\n%%EOF\n');return combine(chunks);
}
export function readProjectPDF(data){
 if(data.length>500000||new TextDecoder().decode(data.slice(0,25))!=='%PDF-1.7\n%MaamelDiagram1\n')throw Error('اختر ملف PDF صادرًا من معمل المخططات');
 const tail=new TextDecoder().decode(data.slice(-260)),match=/startxref\n(\d+)\n%%EOF\n$/.exec(tail);if(!match)throw Error('ملف ناقص');
 const table=new TextDecoder().decode(data.slice(Number(match[1]))).split('\n');if(table[0]!=='xref'||table[1]!=='0 8')throw Error('فهرس غير صالح');
 const offset=Number(table[9].slice(0,10)),header=/^7 0 obj\n<< \/Type \/EmbeddedFile \/Length (\d+) >>\nstream\n/.exec(new TextDecoder().decode(data.slice(offset,offset+100)));
 if(!header)throw Error('تعذرت قراءة بيانات المخطط');const start=offset+header[0].length;
 return projectCopy(JSON.parse(new TextDecoder().decode(data.slice(start,start+Number(header[1])))));
}
export async function diagramCanvas(board){
 const svg=board.cloneNode(true);svg.removeAttribute('style');svg.setAttribute('width','960');svg.setAttribute('height','640');svg.setAttribute('direction','rtl');
 const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml'}));
 try{const img=new Image();img.src=url;await img.decode();const c=document.createElement('canvas');c.width=960;c.height=640;const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,960,640);ctx.drawImage(img,0,0);return c;}finally{URL.revokeObjectURL(url);}
}
export async function renderPDF(board,project){
 const canvas=await diagramCanvas(board);
 const jpg=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.82));
 return diagramPDF(project,new Uint8Array(await jpg.arrayBuffer()));
}
export function verifyAttachment(data){
 if(data.length>150000)throw Error('حجم المرفق يتجاوز 150 كيلوبايت');
 const p=readProjectPDF(data),prefix=new TextDecoder().decode(data.slice(0,900));
 const match=/4 0 obj\n<< [^\n]*\/Length (\d+) >>\nstream\n/.exec(prefix);if(!match)throw Error('صورة المخطط غير موجودة');
 const start=match.index+match[0].length,jpeg=data.slice(start,start+Number(match[1]));
 if(jpeg[0]!==255||jpeg[1]!==216||jpeg.at(-2)!==255||jpeg.at(-1)!==217)throw Error('صورة غير صالحة');
 const canonical=diagramPDF(p,jpeg);
 if(canonical.length!==data.length||!canonical.every((b,i)=>data[i]===b))throw Error('اختر الملف الأصلي الذي صدّرته من معمل المخططات');
 return p;
}
