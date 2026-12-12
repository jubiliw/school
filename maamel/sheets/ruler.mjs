// All coordinates use the same 50-unit-per-centimetre scale as the ruler.
export function measurementBoard(){
 const wrap=document.createElement('details'),title=document.createElement('summary');title.textContent='الأشكال ومسطرة القياس';wrap.append(title);wrap.open=true;
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
 function item(parent,name,attrs,text){const el=document.createElementNS(ns,name);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);if(text)el.textContent=text;parent.append(el);return el;}
 svg.setAttribute('viewBox','0 0 590 390');svg.style.cssText='width:min(100%,600px);background:#fafafa;touch-action:none';svg.setAttribute('aria-label','أشكال القياس ومسطرة بالسنتيمتر');wrap.append(svg);
 item(svg,'rect',{x:35,y:28,width:223.5,height:120.5,fill:'#3f789b'});
 item(svg,'polygon',{points:'330,28 330,178 530,178',fill:'#4d8298'});
 item(svg,'polygon',{points:'75,340 317,340 377,198 135,198',fill:'#418984'});
 const ruler=item(svg,'g',{});item(ruler,'rect',{width:300,height:24,fill:'#fff3b0',stroke:'#735c23'});
 for(let i=0;i<=60;i++){const x=i*5;item(ruler,'path',{d:'M'+x+' 0v'+(i%10===0?13:i%5===0?10:5),stroke:'#3e362b'});if(i%10===0)item(ruler,'text',{x:x+1,y:22,'font-size':10},String(i/10));}
 let x=32,y=160,vertical=false,start=null;
 const paint=()=>ruler.setAttribute('transform','translate('+x+' '+y+') rotate('+(vertical?90:0)+')');
 const point=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
 ruler.onpointerdown=e=>{const p=point(e);start=[p.x-x,p.y-y];ruler.setPointerCapture(e.pointerId);};
 ruler.onpointermove=e=>{if(!start)return;const p=point(e);x=p.x-start[0];y=p.y-start[1];paint();};
 ruler.onlostpointercapture=()=>{start=null;};
 ruler.setAttribute('tabindex','0');ruler.setAttribute('aria-label','حرّك المسطرة بمفاتيح الأسهم');ruler.onkeydown=e=>{const delta={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowRight:[1,0],ArrowLeft:[-1,0]}[e.key];if(delta){e.preventDefault();x+=delta[0]*(e.shiftKey?10:1);y+=delta[1]*(e.shiftKey?10:1);paint();}};
 const rotate=document.createElement('button');rotate.type='button';rotate.textContent='تدوير المسطرة';rotate.onclick=()=>{vertical=!vertical;paint();};wrap.append(rotate);paint();return wrap;
}
