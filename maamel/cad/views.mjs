export const views={
 iso:['منظور',[1,-.48,0],[0,.5,-1],[.48,1,.5]],
 top:['أعلى',[1,0,0],[0,1,0],[0,0,1]],
 bottom:['أسفل',[-1,0,0],[0,1,0],[0,0,-1]],
 front:['أمام',[1,0,0],[0,0,-1],[0,1,0]],
 back:['خلف',[-1,0,0],[0,0,-1],[0,-1,0]],
 right:['يمين',[0,-1,0],[0,0,-1],[1,0,0]],
 left:['يسار',[0,1,0],[0,0,-1],[-1,0,0]]
};
const dot=(p,v)=>p.reduce((sum,x,i)=>sum+x*v[i],0);
export function projection(p,view){const [,h,v,d]=views[view]||views.iso;return [450+3*dot(p,h),295+3*dot(p,v),dot(p,d)];}
export function movement(dx,dy,view){
 if(!views[view]||view==='iso'){const y=dy/1.5;return [dx/3+.48*y,y,0];}
 const [,h,v]=views[view];return h.map((k,i)=>(dx*k+dy*v[i])/3);
}
