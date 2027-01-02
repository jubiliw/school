const encode=s=>new TextEncoder().encode(s);
const escape=s=>String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const crcTable=Array.from({length:256},(_,n)=>{for(let b=0;b<8;b++)n=n&1?(n>>>1)^0xedb88320:n>>>1;return n>>>0});
export function archive(entries,type='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',align=false){
 const local=[],central=[];let pos=0,centralSize=0;
 for(const [path,value] of entries){
  const name=encode(path),data=value instanceof Uint8Array?value:encode(value);let crc=0xffffffff;for(const b of data)crc=crcTable[(crc^b)&255]^(crc>>>8);crc=(crc^0xffffffff)>>>0;
  function header(length,signature){const a=new Uint8Array(length+name.length),v=new DataView(a.buffer);v.setUint32(0,signature,true);a.set(name,length);return [a,v]}
  const [lh,l]=header(30,0x04034b50),[ch,c]=header(46,0x02014b50);l.setUint16(4,20,true);c.setUint16(4,20,true);c.setUint16(6,20,true);
  for(const [v,b] of [[l,0],[c,2]]){v.setUint16(6+b,0x800,true);v.setUint32(14+b,crc,true);v.setUint32(18+b,data.length,true);v.setUint32(22+b,data.length,true);v.setUint16(26+b,name.length,true)}
  const padding=align&&(pos+lh.length)%4?new Uint8Array(6+(4-(pos+lh.length+6)%4)%4):new Uint8Array();
  if(padding.length){const extra=new DataView(padding.buffer);extra.setUint16(0,0xd935,true);extra.setUint16(2,padding.length-4,true);extra.setUint16(4,4,true);l.setUint16(28,padding.length,true);}
  c.setUint32(42,pos,true);local.push(lh,padding,data);central.push(ch);pos+=lh.length+padding.length+data.length;centralSize+=ch.length;
 }
 const end=new Uint8Array(22),v=new DataView(end.buffer);v.setUint32(0,0x06054b50,true);v.setUint16(8,entries.length,true);v.setUint16(10,entries.length,true);v.setUint32(12,centralSize,true);v.setUint32(16,pos,true);
 return new Blob([...local,...central,end],{type});
}
export function column(n){let out='';while(n>0){n--;out=String.fromCharCode(65+n%26)+out;n=Math.floor(n/26)}return out}
export function workbookFile(sheets,{formulas=false}={}){
 const main='http://schemas.openxmlformats.org/spreadsheetml/2006/main',rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
 const relationships=body=>'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+body+'</Relationships>';
 const entries=[],tabs=[],refs=[],types=[];
 sheets.forEach(([title,cells],i)=>{
  const n=i+1,file='worksheets/sheet'+n+'.xml';tabs.push('<sheet name="'+escape(title)+'" sheetId="'+n+'" r:id="rId'+n+'"/>');refs.push('<Relationship Id="rId'+n+'" Type="'+rel+'/worksheet" Target="'+file+'"/>');types.push('<Override PartName="/xl/'+file+'" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>');
  const rows=new Map();
  for(const [addr,value] of Object.entries(cells)){const m=/^([A-Z]{1,3})([1-9]\d*)$/.exec(addr);if(!m||value==null)continue;
   const row=Number(m[2]);if(!rows.has(row))rows.set(row,[]);const numeric=typeof value==='number'&&Number.isFinite(value);
   const xml=numeric?'<v>'+value+'</v>':typeof value==='boolean'?'t="b"><v>'+Number(value)+'</v>':formulas&&typeof value==='string'&&value.startsWith('=')?'<f>'+escape(value.slice(1))+'</f>':'t="inlineStr"><is><t xml:space="preserve">'+escape(value)+'</t></is>';
   rows.get(row).push([m[1],'<c r="'+addr+'"'+(xml.startsWith('t=')?' ':'>')+xml+'</c>']);
  }
  const ordered=Array.from(rows.keys()).sort((a,b)=>a-b).map(r=>'<row r="'+r+'">'+rows.get(r).sort(([a],[b])=>a.length-b.length||a.localeCompare(b)).map(x=>x[1]).join('')+'</row>');
  entries.push(['xl/'+file,'<worksheet xmlns="'+main+'"><sheetData>'+ordered.join('')+'</sheetData></worksheet>']);
 });
 entries.push(['xl/workbook.xml','<workbook xmlns="'+main+'" xmlns:r="'+rel+'"><sheets>'+tabs.join('')+'</sheets></workbook>'],['xl/_rels/workbook.xml.rels',relationships(refs.join(''))],['_rels/.rels',relationships('<Relationship Id="rId1" Type="'+rel+'/officeDocument" Target="xl/workbook.xml"/>')],['[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'+types.join('')+'</Types>']);
 return archive(entries);
}
export function downloadWorkbook(name,sheets,options){
 const url=URL.createObjectURL(workbookFile(sheets,options)),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
}
