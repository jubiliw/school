export const tasks=[{id:'computer-map',title:'خريطة جهاز الحاسب',page:114,instructions:'ضع جهاز الحاسب في المركز وفرّع منه الأجهزة والبرامج. أضف إلى كل فئة أمثلة أو أنواعًا، ونسّق العقد. احفظ الخريطة باسم جهاز الحاسب.'}];
tasks.push({id:'renewable-map',title:'مصادر الطاقة المتجددة',page:113,instructions:'ابدأ من المفهوم المركزي، وأضف مصادر للطاقة وفروعًا تشرحها. حدد عقدتين مرتبطتين وأنشئ رابطًا بينهما.'});
export const initial=task=>({nodes:[{id:'root',parent:null,label:task==='renewable-map'?'مصادر الطاقة المتجددة':'موضوع مركزي',color:'#315979'}],name:''});
const normalize=s=>String(s||'').trim().replace(/[أإآ]/g,'ا').replace(/\s+/g,' ');
export function grade(s,task){
 const nodes=Array.isArray(s?.nodes)?s.nodes:[],root=nodes.find(n=>n?.id==='root'&&n.parent===null);
 if(task==='renewable-map'){
  const named=n=>typeof n?.label==='string'&&n.label.trim()&&n.label!=='عقدة جديدة';
  const sources=nodes.filter(n=>n?.parent==='root'&&named(n));
  const total=new Set(sources.map(n=>normalize(n.label))).size;
  const detail=sources.some(p=>nodes.some(n=>n.parent===p.id&&named(n)));
  const linked=nodes.some(n=>named(n)&&nodes.some(other=>other.id!==n.id&&named(other)&&n.links?.includes(other.id)));
  return {score:25*Math.min(total,2)+25*Number(detail)+25*Number(linked),feedback:'تُفحص المصادر المختلفة والتفاصيل والرابط. يراجع المعلم صحة المصادر وعلاقتها.'};
 }
 const branch=title=>nodes.find(n=>n?.parent==='root'&&normalize(n.label)===normalize(title));
 const hardware=branch('الأجهزة'),software=branch('البرامج');
 const detailed=b=>Boolean(b&&nodes.some(n=>n?.parent===b.id&&normalize(n.label)&&n.label!=='عقدة جديدة'));
 const score=20*Number(normalize(root?.label)==='جهاز الحاسب')+15*Number(!!hardware)+15*Number(!!software)+15*Number(detailed(hardware))+15*Number(detailed(software))+20*Number(normalize(s?.name)==='جهاز الحاسب');
 return {score,feedback:'يُفحص المفهوم المركزي والفرعان وتفاصيلهما واسم الخريطة المحفوظة. يراجع المعلم صحة الأمثلة.'};
}
export function serialize(nodes){
 const escape=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'})[c]);
 function write(n){return '<node ID="'+escape(n.id)+'" TEXT="'+escape(n.label)+'" COLOR="'+escape(n.color)+'">'+(n.links||[]).map(id=>'<arrowlink DESTINATION="'+escape(id)+'"/>').join('')+nodes.filter(child=>child.parent===n.id).map(write).join('')+'</node>';}
 return '<?xml version="1.0" encoding="UTF-8"?><map version="freeplane 1.9.0">'+write(nodes.find(n=>n.parent===null))+'</map>';
}
