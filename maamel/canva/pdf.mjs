// A single portrait page embeds the rendered design, including the browser's Arabic glyph shaping.
export function designPdf(jpeg,width,height,marks=false){
 const pageHeight=Number((420*height/width).toFixed(3));
 const parts=[],positions=[0];let offset=0;
 function append(bytes){const data=typeof bytes==='string'?new TextEncoder().encode(bytes):bytes;parts.push(data);offset+=data.length}
 function object(id,body){positions[id]=offset;append(id+' 0 obj\n');for(const part of body)append(part);append('\nendobj\n')}
 append('%PDF-1.4\n');object(1,['<< /Type /Catalog /Pages 2 0 R >>']);object(2,['<< /Type /Pages /Kids [3 0 R] /Count 1 >>']);
 const margin=marks?18:0,top=margin+pageHeight,right=margin+420;
 const boxes=marks?' /TrimBox [18 18 '+right+' '+top+'] /BleedBox [15 15 '+(right+3)+' '+(top+3)+']':'';
 object(3,['<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+(right+margin)+' '+(top+margin)+']'+boxes+' /Resources << /XObject << /Im 4 0 R >> >> /Contents 5 0 R >>']);
 object(4,['<< /Type /XObject /Subtype /Image /Width '+width+' /Height '+height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpeg.length+' >>\nstream\n',jpeg,'\nendstream']);
 let draw='q 420 0 0 '+pageHeight+' '+margin+' '+margin+' cm /Im Do Q';
 if(marks){
  // Repeat only the outermost source pixels into the bleed area.
  const xs=[[15,3,0,1],[18,420,0,width],[right,3,width-1,1]];
  const ys=[[15,3,0,1],[18,pageHeight,0,height],[top,3,height-1,1]];
  for(const [x,w,sx,sw] of xs)for(const [y,h,sy,sh] of ys){
   if(x===18&&y===18)continue;
   draw+=' q '+[x,y,w,h].join(' ')+' re W n '+[width*w/sw,0,0,height*h/sh,x-sx*w/sw,y-sy*h/sh].join(' ')+' cm /Im Do Q';
  }
  draw+=' 0 G 0.4 w';
  for(const x of [margin,right])for(const y of [margin,top]){
   const dx=x===margin?-1:1,dy=y===margin?-1:1;
   draw+=' '+(x+dx*5)+' '+y+' m '+(x+dx*14)+' '+y+' l S '+x+' '+(y+dy*5)+' m '+x+' '+(y+dy*14)+' l S';
  }
 }
 object(5,['<< /Length '+draw.length+' >>\nstream\n'+draw+'\nendstream']);
 const xref=offset;append('xref\n0 6\n0000000000 65535 f \n');for(const n of positions.slice(1))append(String(n).padStart(10,'0')+' 00000 n \n');
 append('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');return new Blob(parts,{type:'application/pdf'});
}
