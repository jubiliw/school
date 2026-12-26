export function retouch(data,width,height,edit){
 const {x,y}=edit;
 if(!Number.isInteger(x)||!Number.isInteger(y)||x<0||y<0||x>=width||y>=height)return;
 if(edit.type==='recolor'){
  if(!/^#[0-9a-f]{6}$/i.test(edit.color))return;
  const rgb=[1,3,5].map(i=>parseInt(edit.color.slice(i,i+2),16));
  const start=y*width+x,base=data.slice(start*4,start*4+3),seen=new Uint8Array(width*height),queue=new Int32Array(width*height);
  let head=0,tail=0;
  function visit(index){
   if(seen[index])return;
   seen[index]=1;
   const i=index*4;
   if(!data[i+3]||base.some((c,k)=>Math.abs(c-data[i+k])>edit.tolerance))return;
   queue[tail++]=index;
  }
  visit(start);
  while(head<tail){
   const index=queue[head++],col=index%width,i=index*4;
   const shade=(data[i]-base[0]+data[i+1]-base[1]+data[i+2]-base[2])/3;
   for(let c=0;c<3;c++)data[i+c]=rgb[c]+shade;
   if(col>0)visit(index-1);
   if(col+1<width)visit(index+1);
   if(index>=width)visit(index-width);
   if(index+width<width*height)visit(index+width);
  }
  return;
 }
 if(edit.type==='grow'||edit.type==='shrink'){
  const r=edit.radius;
  if(!Number.isInteger(r)||r<1||r>100)return;
  const src=new Uint8ClampedArray(data);
  for(let py=Math.max(0,y-r);py<=Math.min(height-1,y+r);py++){
   for(let px=Math.max(0,x-r);px<=Math.min(width-1,x+r);px++){
    const dx=px-x,dy=py-y,t=Math.hypot(dx,dy)/r;
    if(t>=1)continue;
    const scale=1+(edit.type==='grow'?-.6:.6)*(1-t)**2;
    const sx=Math.max(0,Math.min(width-1,Math.round(x+dx*scale))),sy=Math.max(0,Math.min(height-1,Math.round(y+dy*scale)));
    const from=(sy*width+sx)*4,to=(py*width+px)*4;
    for(let c=0;c<4;c++)data[to+c]=src[from+c];
   }
  }
  return;
 }
 if(!['clone','heal'].includes(edit.type))return;
 const {sx,sy,radius}=edit;
 if(sx<0||sx>=width||sy<0||sy>=height||!(radius>=1&&radius<=100))return;
 const before=new Uint8ClampedArray(data);
 const offset=[0,0,0];let samples=0;
 if(edit.type==='heal'){
  for(let i=0;i<24;i++){
   const a=i*Math.PI/12,dx=Math.round(radius*Math.cos(a)),dy=Math.round(radius*Math.sin(a));
   if([x+dx,sx+dx].some(v=>v<0||v>=width)||[y+dy,sy+dy].some(v=>v<0||v>=height))continue;
   const from=((sy+dy)*width+sx+dx)*4,to=((y+dy)*width+x+dx)*4;
   for(let c=0;c<3;c++)offset[c]+=before[to+c]-before[from+c];
   samples++;
  }
 }
 for(let dy=-radius;dy<=radius;dy++)for(let dx=-radius;dx<=radius;dx++){
  const d=Math.hypot(dx,dy);
  if(d>radius||[x+dx,sx+dx].some(v=>v<0||v>=width)||[y+dy,sy+dy].some(v=>v<0||v>=height))continue;
  const from=((sy+dy)*width+sx+dx)*4,to=((y+dy)*width+x+dx)*4;
  const alpha=edit.type==='heal'?Math.min(1,2*(1-d/radius)):1;
  for(let c=0;c<3;c++)data[to+c]=before[to+c]*(1-alpha)+(before[from+c]+offset[c]/Math.max(1,samples))*alpha;
  if(edit.type==='clone')data[to+3]=before[from+3];
 }
}
export function filterPixels(data,width,height,kind){
 if(!['sharpen','cartoon'].includes(kind))return;
 const src=new Uint8ClampedArray(data);
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const i=(y*width+x)*4,left=x?i-4:i,right=x+1<width?i+4:i,up=y?i-width*4:i,down=y+1<height?i+width*4:i;
  for(let c=0;c<3;c++){
   const edge=4*src[i+c]-src[left+c]-src[right+c]-src[up+c]-src[down+c];
   data[i+c]=kind==='sharpen'?src[i+c]+edge*.6:Math.round(src[i+c]/32)*32-Math.min(100,Math.abs(edge));
  }
 }
}

// Map a rectangular frame onto a trapezoid with independently sized horizontal edges.
export function perspective(data,width,height,top,bottom){
 if(!top&&!bottom)return;
 const a=1+top/100,b=1+bottom/100,src=new Uint8ClampedArray(data);
 for(let y=0;y<height;y++){
  const t=height>1?y/(height-1):0,scale=a+(b-a)*t;
  const sy=Math.round((height-1)*b*t/scale);
  for(let x=0;x<width;x++){
   const sx=Math.round((x-(width-1)/2)/scale+(width-1)/2),to=(y*width+x)*4;
   if(sx<0||sx>=width){data[to+3]=0;continue;}
   const from=(sy*width+sx)*4;
   for(let c=0;c<4;c++)data[to+c]=src[from+c];
  }
 }
}
