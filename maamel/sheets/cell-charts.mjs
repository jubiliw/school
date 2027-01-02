export function sparkColumns(input){
 const m=/^([A-Z]):([A-Z])$/i.exec(String(input).trim());
 if(!m)return [];
 const ends=[m[1].toUpperCase().charCodeAt(0),m[2].toUpperCase().charCodeAt(0)].sort((a,b)=>a-b);
 if(ends[0]===ends[1])return [];
 return Array.from({length:ends[1]-ends[0]+1},(_,i)=>String.fromCharCode(ends[0]+i));
}
export function sparkValues(cells,row,columns,read){
 return sparkColumns(columns).map(c=>read(cells,c+row)).map(v=>Number.isFinite(v)?v:null);
}
export function matchesRule(rule,value){
 return rule&&Number.isFinite(value)&&value>=rule.min&&value<=rule.max;
}
export function drawSpark(td,values,markers,lineColor,markerColor){
 const numbers=values.filter(Number.isFinite);if(!numbers.length)return;
 const min=Math.min(...numbers),max=Math.max(...numbers);
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
 svg.setAttribute('viewBox','0 0 100 25');svg.setAttribute('width','80');svg.setAttribute('height','24');
 svg.setAttribute('role','img');svg.setAttribute('aria-label','اتجاه القيم '+values.join('، '));
 const points=values.map((n,i)=>Number.isFinite(n)?[3+94*i/(values.length-1),max===min?12:22-(n-min)/(max-min)*19]:null);
 const path=document.createElementNS(ns,'path');path.setAttribute('d',points.map((p,i)=>p?(i&&points[i-1]?'L':'M')+p.join(' '):'').join(' '));
 path.setAttribute('stroke',/^#[0-9a-f]{6}$/i.test(lineColor)?lineColor:'#156481');path.setAttribute('fill','none');path.setAttribute('stroke-width','2');svg.append(path);
 for(const p of points)if(p&&(markers||numbers.length===1)){const dot=document.createElementNS(ns,'circle');dot.setAttribute('cx',p[0]);dot.setAttribute('cy',p[1]);dot.setAttribute('r','2.5');dot.setAttribute('fill',/^#[0-9a-f]{6}$/i.test(markerColor)?markerColor:'#912f46');svg.append(dot);}
 td.append(svg);
}
