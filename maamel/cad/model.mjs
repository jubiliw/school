export const dimensions={box:[40,20,20],cylinder:[30,30,20],roof:[20,20,30]};
export const labels={box:'صندوق',cylinder:'أسطوانة',roof:'سقف'};
export const tasks=[
 {id:'size-solids',title:'تغيير حجم الأشكال',page:34,instructions:'اضبط الطول والعرض والارتفاع بالملليمتر. الصندوق ٤٠ × ٢٠ × ٢٠، الأسطوانة ٣٠ × ٣٠ × ٢٠، والسقف ٢٠ × ٢٠ × ٣٠.'},
 {id:'turn-solids',title:'تدوير الأشكال',page:35,instructions:'دوّر كل شكل من أشكال التدريب السابق بزاوية قائمة. اجعل الأسطوانة أفقية كما في صورة الكتاب.'}
];
export function solid(kind,x=0){
 return {id:crypto.randomUUID(),kind,x,y:0,z:0,length:20,width:20,height:20,rx:0,ry:0,rz:0};
}
export function initial(task){
 return {objects:task==='turn-solids'?Object.keys(labels).map((kind,i)=>{
  const obj=solid(kind,(i-1)*45);
  [obj.length,obj.width,obj.height]=dimensions[kind];
  return obj;
 }):[]};
}
export function grade(state,task){
 const missing=[];
 for(const [kind,sizes] of Object.entries(dimensions)){
  const ok=(state?.objects||[]).some(o=>{
   if(o.kind!==kind||!sizes.every((v,i)=>o[['length','width','height'][i]]===v))return false;
   if(task==='size-solids')return true;
   const angles=[o.rx,o.ry,o.rz].map(a=>Math.abs(a)%360);
   return angles.every(a=>[0,90,270].includes(a))&&angles.filter(Boolean).length===1&&(kind!=='cylinder'||angles[2]===0);
  });
  if(!ok)missing.push(labels[kind]);
 }
 return {score:Math.round(100*(3-missing.length)/3),feedback:missing.length?'راجع '+missing.join('، '):'تطابقت الأشكال الثلاثة مع المعيار.'};
}
export function faces(o){
 const {length:l,width:w,height:h}=o;
 let section;
 if(o.kind==='roof'){
  const cap=y=>[[-l/2,y,0],[l/2,y,0],[0,y,h]];
  section=[cap(-w/2),cap(w/2)];
 }else{
  const n=o.kind==='cylinder'?32:4;
  const ring=z=>Array.from({length:n},(_,i)=>o.kind==='box'?
   [[-l/2,-w/2,z],[l/2,-w/2,z],[l/2,w/2,z],[-l/2,w/2,z]][i]:
   [l/2*Math.cos(2*Math.PI*i/n),w/2*Math.sin(2*Math.PI*i/n),z]);
  section=[ring(0),ring(h)];
 }
 const [a,b]=section;
 const mesh=[a,b,...a.map((p,i)=>[p,a[(i+1)%a.length],b[(i+1)%a.length],b[i]])];
 const trig=v=>[Math.cos(v*Math.PI/180),Math.sin(v*Math.PI/180)];
 const [cx,sx]=trig(o.rx),[cy,sy]=trig(o.ry),[cz,sz]=trig(o.rz);
 const transform=([x,y,z])=>{
  z-=h/2;[y,z]=[y*cx-z*sx,y*sx+z*cx];[x,z]=[x*cy+z*sy,-x*sy+z*cy];
  return [o.x+x*cz-y*sz,o.y+x*sz+y*cz,o.z+z+h/2];
 };
 return mesh.map(f=>f.map(transform));
}
