import {el,button} from '../office-common/ui.mjs';
const names=['أ','ب','ج','د','هـ'];
export function topologyType(links=[]){
 const degree=names.map(()=>0),edges=new Set(links);
 for(const key of edges){
  if(!/^[0-4]-[0-4]$/.test(key))return '';
  const [a,b]=key.split('-').map(Number);
  if(a>=b)return '';
  degree[a]++;degree[b]++;
 }
 if(degree.every(n=>n===2))return 'ring';
 if(degree.every(n=>n===4))return 'mesh';
 if(degree.includes(4)&&degree.filter(n=>n===1).length===4)return 'star';
 return '';
}
export function topologyPanel(state,change){
 const box=el('fieldset'),controls=el('div'),out=el('output'),ns='http://www.w3.org/2000/svg';
 const board=document.createElementNS(ns,'svg');board.setAttribute('viewBox','0 0 330 210');board.style.cssText='width:min(100%,330px);display:block';board.setAttribute('aria-label','رسم توصيلات الأجهزة الخمسة');
 const points=[[165,25],[285,78],[245,177],[85,177],[45,78]];
 const links=new Set(state.topologyLinks||[]);
 function shape(tag,attrs){const s=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))s.setAttribute(k,v);board.append(s);return s;}
 function draw(){
  board.replaceChildren();
  for(const key of links){const [a,b]=key.split('-').map(Number);if(!points[a]||!points[b])continue;shape('line',{x1:points[a][0],y1:points[a][1],x2:points[b][0],y2:points[b][1],stroke:'#437c80','stroke-width':3});}
  points.forEach(([x,y],i)=>{shape('circle',{cx:x,cy:y,r:16,fill:'#e1f3ed',stroke:'#294a50'});shape('text',{x,y:y+5,'text-anchor':'middle'}).textContent=names[i];});
  for(const b of controls.children)b.setAttribute('aria-pressed',String(links.has(b.dataset.edge)));
  out.textContent=({ring:'حلقة',star:'نجمة',mesh:'شبكة كاملة'})[topologyType([...links])]||'توصيلات مخصصة';
 }
 for(let a=0;a<5;a++)for(let b=a+1;b<5;b++){
  const key=a+'-'+b,control=button(names[a]+' ↔ '+names[b],()=>{if(links.has(key))links.delete(key);else links.add(key);state.topologyLinks=[...links];change(structuredClone(state));draw();});
  control.dataset.edge=key;controls.append(control);
 }
 box.append(el('legend','توصيل مخطط الشبكة'),board,controls,out);draw();return box;
}
