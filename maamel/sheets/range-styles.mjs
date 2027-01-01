export const rangeStyles=[
 ['bar','شريط بيانات'],['above','أعلى من المتوسط'],['max','أكبر قيمة'],['min','أصغر قيمة'],['duplicate','قيم مكررة'],['unique','قيم فريدة']
];
export function rangeStatistics(cells,read){
 const groups=new Map();
 for(const [address,cell] of Object.entries(cells)){
  if(!cell.rangeStyle?.group || !String(cell.raw??'').trim())continue;
  const key=cell.rangeStyle.group,value=read(address);
  if(!groups.has(key))groups.set(key,{min:Infinity,max:-Infinity,sum:0,count:0,frequency:new Map()});
  const stats=groups.get(key);
  stats.frequency.set(value,(stats.frequency.get(value)||0)+1);
  if(Number.isFinite(value)){stats.min=Math.min(stats.min,value);stats.max=Math.max(stats.max,value);stats.sum+=value;stats.count++;}
 }
 return groups;
}
export function rangePaint(mode,value,stats){
 if(!stats)return {};
 const count=stats.frequency.get(value);
 if(mode==='duplicate'||mode==='unique')return {highlight:mode==='duplicate'?count>1:count===1};
 if(!Number.isFinite(value))return {};
 if(mode==='bar'){
  const max=Math.max(Math.abs(stats.min),Math.abs(stats.max));
  return {percent:max?100*Math.abs(value)/max:0};
 }
 return {highlight:mode==='above'?value>stats.sum/stats.count:mode==='min'?value===stats.min:mode==='max'&&value===stats.max};
}
