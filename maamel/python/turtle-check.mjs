// Deterministic geometry for the straight-line and range-loop examples in chapter one.
export function traceTurtle(source){
 if(typeof source!=='string'||source.length>10000)return null;
 const commands=[],aliases=new Set(),vars=new Map();let ops=0,active=false;
 const lines=source.split(/\r?\n/).map(line=>line.replace(/#.*$/,'').trimEnd()).filter(l=>l.trim());
 const value=s=>vars.has(s)?vars.get(s):Number(s);
 function block(lo,hi,depth){
  if(depth>4)throw Error();
  for(let i=lo;i<hi;i++){
   if(++ops>2000)throw Error();const raw=lines[i],stmt=raw.trim();let m;
   if(/^from turtle import (?:\*|Turtle)$|^import turtle$/.test(stmt)){active=true;continue;}
   if((m=/^(\w+)\s*=\s*(?:turtle\.)?Turtle\(\)$/.exec(stmt))&&active){aliases.add(m[1]);continue;}
   if((m=/^(\w+)\s*=\s*(-?\d+(?:\.\d+)?)$/.exec(stmt))){vars.set(m[1],Number(m[2]));continue;}
   if((m=/^for (\w+) in range\((\d+)\):$/.exec(stmt))){
    const indent=raw.length-raw.trimStart().length;let j=i+1;while(j<hi&&lines[j].length-lines[j].trimStart().length>indent)j++;
    if(j===i+1||Number(m[2])>80)throw Error();
    for(let k=0;k<Number(m[2]);k++){vars.set(m[1],k);block(i+1,j,depth+1);}i=j-1;continue;
   }
   m=/^(\w+)\.(\w+)\((.*)\)$/.exec(stmt);if(!m||!aliases.has(m[1]))throw Error();
   commands.push([m[1],m[2],m[3].split(',').map(s=>value(s.trim())),m[3]]);
  }
 }
 try{block(0,lines.length,0);}catch{return null;}
 const actors=new Map(),segments=[],circles=[],arcs=[],labels=[],filledCircles=[];
 for(const [id,op,args,raw] of commands){
  if(!actors.has(id))actors.set(id,{x:0,y:0,a:0,pen:true});const t=actors.get(id),[n,y]=args;
  if(op==='write'){
   const literal=/^\s*(["'])(.*?)\1(?:\s*,|\s*$)/u.exec(raw);
   if(!literal)return null;
   labels.push({text:literal[2],x:t.x,y:t.y});continue;
  }
  if(op==='begin_fill'){t.fillPath=[];continue;}
  if(op==='end_fill'){
   if(t.fillPath?.length===1)filledCircles.push([...t.fillPath[0],t.fill||'black']);
   t.fillPath=null;continue;
  }
  if(op==='color'||op==='fillcolor'){
   const colors=raw.split(',').map(c=>c.trim().replace(/^['"]|['"]$/g,'').toLowerCase());
   t.fill=colors.at(-1);continue;
  }
  if(['shape','shapesize','pencolor','pensize','hideturtle','showturtle'].includes(op))continue;
  if(op==='penup'||op==='up'){t.pen=false;continue;}if(op==='pendown'){t.pen=true;continue;}
  if(!Number.isFinite(n)||Math.abs(n)>2000)return null;
  if(['left','lt','right','rt'].includes(op)){t.a+=(op==='left'||op==='lt'?n:-n)*Math.PI/180;continue;}
  if(op==='circle'){
   const extent=args.length===1?360:y;
   if(args.length>2||!Number.isFinite(extent)||Math.abs(extent)>3600)return null;
   const cx=t.x-n*Math.sin(t.a),cy=t.y+n*Math.cos(t.a);
   if(t.pen&&n!==0){
    if(Math.abs(extent)===360){const circle=[cx,cy,Math.abs(n)];circles.push(circle);t.fillPath?.push(circle);}
    else if(extent)arcs.push([cx,cy,Math.abs(n),extent]);
   }
   t.a+=Math.sign(n)*extent*Math.PI/180;
   t.x=cx+n*Math.sin(t.a);t.y=cy-n*Math.cos(t.a);continue;
  }
  let nx,ny;if(op==='goto'&&Number.isFinite(y)){nx=n;ny=y;}
  else if(['forward','fd','backward','bk'].includes(op)){const d=['fd','forward'].includes(op)?n:-n;nx=t.x+d*Math.cos(t.a);ny=t.y+d*Math.sin(t.a);}else return null;
  if(t.pen&&Math.hypot(t.x-nx,t.y-ny)>.01)segments.push([[t.x,t.y],[nx,ny]]);
  t.x=nx;t.y=ny;
 }
 return {segments,circles,arcs,labels,filledCircles};
}
export function rectangle(segments){
 if(segments.length!==4)return false;
 const near=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])<.01;
 const vectors=segments.map(([p,q])=>[q[0]-p[0],q[1]-p[1]]);
 return segments.every(([,end],i)=>{const j=(i+1)%4,a=vectors[i],b=vectors[j];return near(end,segments[j][0])&&Math.abs(a[0]*b[0]+a[1]*b[1])<.01;});
}
