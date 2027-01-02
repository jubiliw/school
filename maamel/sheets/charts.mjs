import {evaluate} from './model.mjs';
export function chartData(cells,source,byRows=false){
 const pair=/^([A-Z])([1-9]\d*):([A-Z])\2\s*[,;]\s*\1([1-9]\d*):\3\4$/i.exec(source.trim());
 if(pair){
  const [,first,labelRow,last,valueRow]=pair,left=first.toUpperCase().charCodeAt(0),right=last.toUpperCase().charCodeAt(0);
  if(left>right||+labelRow>10000||+valueRow>10000||labelRow===valueRow)throw Error('أدخل نطاق العناوين ثم نطاق القيم المطابق.');
  const cols=Array.from({length:right-left+1},(_,i)=>String.fromCharCode(left+i));
  const labels=cols.map(c=>String(evaluate(cells,c+labelRow))),points=cols.map(c=>{const n=evaluate(cells,c+valueRow);return Number.isFinite(n)?n:null;});
  return {labels,series:[{name:'الإجمالي',points}]};
 }
 const match=/^([A-Z])([1-9]\d{0,4}):([A-Z])([1-9]\d{0,4})$/i.exec(source.trim());
 if(!match)throw Error('اكتب نطاقًا مثل A1:B6.');
 const letters=[match[1],match[3]].map(x=>x.toUpperCase().charCodeAt(0)).sort((a,b)=>a-b);
 const rows=[+match[2],+match[4]].sort((a,b)=>a-b);
 if(rows[1]>10000||rows[1]-rows[0]>100||letters[1]-letters[0]>8)throw Error('اختر حتى ١٠١ صف و٩ أعمدة للمخطط.');
 const cols=Array.from({length:letters[1]-letters[0]+1},(_,i)=>String.fromCharCode(letters[0]+i)),cache=new Map();
 const value=(col,row)=>evaluate(cells,col+row,new Set(),cache);
 const keys=cols.length>1?cols.slice(1):cols;
 if(rows[0]+1<rows[1]&&cols.length>1&&keys.every(c=>value(c,rows[0])==='')&&keys.every(c=>typeof value(c,rows[0]+1)==='string'&&value(c,rows[0]+1)!==''))rows[0]++;
 const header=keys.every(col=>typeof value(col,rows[0])==='string'&&value(col,rows[0])!=='');
 const series=keys.map(col=>({name:header?String(value(col,rows[0])):col,points:[]})),labels=[];
 for(let r=rows[0]+Number(header);r<=rows[1];r++){
  labels.push(cols.length>1?String(value(cols[0],r)):String(r));
  keys.forEach((col,i)=>{const v=value(col,r);series[i].points.push(Number.isFinite(v)?v:null)});
 }
 if(byRows)return {labels:series.map(s=>s.name),series:labels.map((name,i)=>({name,points:series.map(s=>s.points[i])}))};
 return {series,labels};
}
const colors=['#246b94','#b05623','#278057','#774da0','#a13c63','#596f24','#327a85','#675930'];
function svgNode(tag,attrs,txt){
 const node=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [name,v] of Object.entries(attrs))node.setAttribute(name,v);
 if(txt!=null)node.textContent=txt;return node;
}
function drawCircular(container,chart,labels,series){
 const values=series.points.map(v=>Math.abs(v||0)),total=values.reduce((a,b)=>a+b,0);
 if(!total){container.textContent='لا توجد قيم غير صفرية لعرضها.';return;}
 const svg=svgNode('svg',{viewBox:'0 0 240 240',width:240,height:240,role:'img','aria-label':chart.title});
 const legend=document.createElement('ul'),r=chart.kind==='doughnut'?76:50,stroke=chart.kind==='doughnut'?48:100,circumference=2*Math.PI*r;
 let fraction=0;
 values.forEach((value,i)=>{
  if(!value)return;
  const portion=value/total,color=colors[i%colors.length],pct=Number((100*portion).toFixed(1))+'%';
  const sector=svgNode('circle',{cx:120,cy:120,r,fill:'none',stroke:color,'stroke-width':stroke,'stroke-dasharray':portion*circumference+' '+circumference,'stroke-dashoffset':-fraction*circumference,transform:'rotate(-90 120 120)'});
  sector.append(svgNode('title',{},labels[i]+' '+pct));svg.append(sector);
  const item=document.createElement('li');item.textContent=labels[i]+(chart.labels?' · '+pct:'');item.style.borderInlineStart='5px solid '+color;legend.append(item);
  fraction+=portion;
 });
 if(chart.labels){
  let used=0;
  values.forEach(v=>{if(!v)return;const portion=v/total,angle=(used+portion/2)*Math.PI*2-Math.PI/2;used+=portion;
   svg.append(svgNode('text',{x:120+78*Math.cos(angle),y:124+78*Math.sin(angle),'text-anchor':'middle','font-size':11,fill:'white',stroke:'#283b45','stroke-width':2,'paint-order':'stroke'},Number((100*portion).toFixed(1))+'%'));
  });
 }
 container.append(svg,legend);
}
export function drawChart(container,chart,data){
 const {labels,series}=data,values=series.flatMap(s=>s.points).filter(Number.isFinite);
 if(!values.length){container.textContent='لا توجد قيم رقمية في النطاق.';return;}
 if(['pie','doughnut'].includes(chart.kind)){drawCircular(container,chart,labels,series[0]);return;}
 const w=Math.max(440,labels.length*48+70),h=205;
 const unit=Number(chart.unit),minimum=Math.min(0,...values),maximum=Math.max(0,...values);
 const ticked=unit>0&&Number.isFinite(unit)&&(maximum-minimum)/unit<=40;
 const lo=ticked?Math.floor(minimum/unit)*unit:minimum,hi=ticked?Math.ceil(maximum/unit)*unit:maximum,step=(w-58)/labels.length;
 const y=v=>12+(hi-v)/(hi-lo||1)*141,x=i=>42+(i+.5)*step;
 const left=chart.yTitle?24:0;
 const svg=svgNode('svg',{viewBox:[-left,0,w+left,h].join(' '),width:w+left,height:h,role:'img','aria-label':chart.title});
 if(chart.xTitle)svg.append(svgNode('text',{x:w/2,y:200,'text-anchor':'middle','font-size':13},chart.xTitle));
 if(chart.yTitle)svg.append(svgNode('text',{transform:'translate(-8 83) rotate(-90)','text-anchor':'middle','font-size':13},chart.yTitle));
 svg.append(svgNode('line',{x1:40,x2:w-14,y1:y(0),y2:y(0),stroke:'#73838d'}));
 const ticks=ticked?Array.from({length:Math.round((hi-lo)/unit)+1},(_,i)=>Number((lo+i*unit).toPrecision(12))):new Set([lo,hi]);
 for(const value of ticks)svg.append(svgNode('text',{x:34,y:y(value)+4,'text-anchor':'end','font-size':11},String(value)));
 labels.forEach((label,i)=>svg.append(svgNode('text',{x:x(i),y:181,'text-anchor':'middle','font-size':11},label.slice(0,12))));
 const legend=document.createElement('p');
 series.forEach((s,j)=>{
  const color=chart.seriesColors?.[j]||colors[j%colors.length],bw=.74*step/series.length;let last=null;
  const item=document.createElement('span');item.style.borderInlineStart='6px solid '+color;item.style.paddingInline='6px';item.textContent=s.name;legend.append(item);
  s.points.forEach((v,i)=>{if(v==null){last=null;return;}let mark;
   if(chart.kind==='line'){
    if(last)svg.append(svgNode('line',{x1:last.x,y1:last.y,x2:x(i),y2:y(v),stroke:color,'stroke-width':2}));
    last={x:x(i),y:y(v)};mark=svgNode('circle',{cx:x(i),cy:y(v),r:3,fill:color});
   }else{
    const left=x(i)-.37*step+j*bw,top=Math.min(y(v),y(0)),height=Math.max(1,Math.abs(y(0)-y(v)));
    mark=svgNode('rect',{x:left,y:top,width:bw,height,fill:color});
    if(chart.kind==='column3d'){
     const edge=left+bw,depth=Math.min(6,bw*.28);
     svg.append(svgNode('polygon',{points:[[left,top],[left+depth,top-depth],[edge+depth,top-depth],[edge,top]].join(' '),fill:color,opacity:.65}),
      svgNode('polygon',{points:[[edge,top],[edge+depth,top-depth],[edge+depth,top+height-depth],[edge,top+height]].join(' '),fill:color,style:'filter:brightness(.72)'}));
    }
   }
   mark.append(svgNode('title',{},s.name+' · '+labels[i]+': '+v));svg.append(mark);
   if(chart.labels)svg.append(svgNode('text',{x:chart.kind==='line'?x(i):x(i)-.37*step+(j+.5)*bw,y:y(v)+(v<0?12:-4),'text-anchor':'middle','font-size':10},String(v)));
  });
 });
 if(chart.layout==='values')container.append(svg,legend);else container.append(legend,svg);
}
