// Split a convex face by a plane whose normal points outside the solid.
const epsilon=1e-7;
const dot=(a,b)=>a.reduce((n,v,i)=>n+v*b[i],0);
const diff=(a,b)=>a.map((v,i)=>v-b[i]);
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
function planes(mesh){
 const vertices=mesh.flat(),center=[0,1,2].map(i=>vertices.reduce((n,p)=>n+p[i],0)/vertices.length);
 const result=[];
 for(const face of mesh){
  const raw=cross(diff(face[1],face[0]),diff(face[2],face[0])),length=Math.hypot(...raw);
  if(length<epsilon)continue;
  const normal=raw.map(v=>v/length*(dot(raw,diff(center,face[0]))>0?-1:1));
  const offset=dot(normal,face[0]);
  if(!result.some(p=>Math.abs(p.offset-offset)<epsilon&&dot(p.normal,normal)>1-epsilon))result.push({normal,offset});
 }
 return result;
}
function split(face,{normal,offset}){
 const inside=[],outside=[];
 for(let i=0;i<face.length;i++){
  const a=face[i],b=face[(i+1)%face.length],da=dot(a,normal)-offset,db=dot(b,normal)-offset;
  if(da<=epsilon)inside.push(a);
  if(da>epsilon)outside.push(a);
  if(da*db<0&&Math.abs(da)>epsilon&&Math.abs(db)>epsilon){
   const f=da/(da-db),p=a.map((v,k)=>v+f*(b[k]-v));
   inside.push(p);outside.push(p);
  }else if(Math.abs(da)<=epsilon)outside.push(a);
 }
 return [inside,outside];
}
function partition(face,bounds){
 const exterior=[];let core=face;
 for(const p of bounds){
  if(core.length<3)break;
  if(core.every(v=>dot(v,p.normal)<=p.offset+epsilon))continue;
  const [inside,outside]=split(core,p);
  if(outside.length>=3)exterior.push(outside);
  core=inside;
 }
 return {core,exterior};
}
export function subtract(a,b){
 const outer=planes(a),cut=planes(b),walls=[];
 for(const face of b){
  if(outer.some(p=>face.every(v=>Math.abs(dot(v,p.normal)-p.offset)<epsilon)))continue;
  const {core}=partition(face,outer);if(core.length>=3)walls.push(core.reverse());
 }
 if(!walls.length)return null;
 return [...a.flatMap(face=>partition(face,cut).exterior),...walls];
}
