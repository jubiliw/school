// A single portrait page embeds the rendered design, including the browser's Arabic glyph shaping.
export function designPdf(jpeg,width,height){
 const pageHeight=Number((420*height/width).toFixed(3));
 const parts=[],positions=[0];let offset=0;
 function append(bytes){const data=typeof bytes==='string'?new TextEncoder().encode(bytes):bytes;parts.push(data);offset+=data.length}
 function object(id,body){positions[id]=offset;append(id+' 0 obj\n');for(const part of body)append(part);append('\nendobj\n')}
 append('%PDF-1.4\n');object(1,['<< /Type /Catalog /Pages 2 0 R >>']);object(2,['<< /Type /Pages /Kids [3 0 R] /Count 1 >>']);
 object(3,['<< /Type /Page /Parent 2 0 R /MediaBox [0 0 420 '+pageHeight+'] /Resources << /XObject << /Im 4 0 R >> >> /Contents 5 0 R >>']);
 object(4,['<< /Type /XObject /Subtype /Image /Width '+width+' /Height '+height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpeg.length+' >>\nstream\n',jpeg,'\nendstream']);
 const draw='q 420 0 0 '+pageHeight+' 0 0 cm /Im Do Q';object(5,['<< /Length '+draw.length+' >>\nstream\n'+draw+'\nendstream']);
 const xref=offset;append('xref\n0 6\n0000000000 65535 f \n');for(const n of positions.slice(1))append(String(n).padStart(10,'0')+' 00000 n \n');
 append('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');return new Blob(parts,{type:'application/pdf'});
}
