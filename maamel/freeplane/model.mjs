export const tasks=[{id:'computer-map',title:'خريطة جهاز الحاسب',page:114,instructions:'ضع جهاز الحاسب في المركز وفرّع منه الأجهزة والبرامج. أضف إلى كل فئة أمثلة أو أنواعًا، ونسّق العقد. احفظ الخريطة باسم جهاز الحاسب.'}];
tasks.push({id:'repair-map-link',page:110,title:'تعديل رابط في الخريطة',instructions:'أزل الرابط بين الشمس والرياح. حدّد الشمس ثم الماء باستخدام Ctrl واضغط Ctrl+L لربطهما، أو استخدم زر ربط عقدتين. احفظ الخريطة بعد تعديلها.'});
tasks.push({id:'branch-sides',page:108,title:'نقل فروع الخريطة بين الجانبين',instructions:'أضف فرعين باسمين مختلفين إلى المركز وتفصيلًا لأحدهما. اسحب الفرع المفصّل إلى يمين المركز واترك الآخر على يساره. يمكنك استخدام زري نقل الفرع. احفظ الخريطة بصيغة MM.'});
tasks.push({id:'renewable-map',title:'مصادر الطاقة المتجددة',page:113,instructions:'ابدأ من المفهوم المركزي، وأضف مصادر للطاقة وفروعًا تشرحها. حدد عقدتين مرتبطتين وأنشئ رابطًا بينهما.'});
tasks.push({id:'fold-energy',title:'طيّ فرع من خريطة الطاقة',page:111,instructions:'أضف إلى خريطة الطاقة فرعين مختلفين، ثم أضف تفصيلًا لأحدهما. اطوِ الفرع المفصّل واترك الفرع الآخر ظاهرًا.'},
 {id:'energy-outline',title:'تصدير خريطة الطاقة',page:112,instructions:'أنشئ خريطة بمصدرين مختلفين للطاقة وتفصيل لأحدهما. اكتب اسم الملف وصدّر المخطط النصي للخريطة.'});
tasks.push({id:'ml-careers',page:74,title:'تعلم الآلة والوظائف الجديدة',instructions:'ضع تعلم الآلة في مركز الخريطة. أضف فرعين لوظيفتين جديدتين يرتبط عملهما بالذكاء الاصطناعي، واكتب تحت كل وظيفة مهمة توضح علاقتها بتعلم الآلة.'});
tasks.push({id:'food-map-format',page:113,title:'استكشاف خريطة الغذاء وتنسيق عقدها',instructions:'استعرض فروع الخريطة التدريبية البديلة، ثم أضف عقدة غذاء فرعية جديدة بخط غامق ومائل. غيّر خط المركز وحجمه، واربط عقدتين من اختيارك. احفظ خريطتك بصيغة MM.'});
export function outline(nodes){
 const root=nodes.find(n=>n?.id==='root'&&n.parent===null);
 if(!root)return '';
 const lines=[],seen=new Set();
 function visit(n,depth){if(seen.has(n.id))return;seen.add(n.id);lines.push('  '.repeat(depth)+n.label);for(const child of nodes.filter(x=>x?.parent===n.id))visit(child,depth+1);}
 visit(root,0);return lines.join('\n');
}
const foodNodes=[
 ['root',null,'الغذاء'],['veg','root','الخضراوات'],['carrot','veg','الجزر'],['tomato','veg','الطماطم'],
 ['oil','root','الزيوت'],['olive','oil','زيت الزيتون'],['protein','root','اللحوم والفاصوليا'],['beans','protein','الفاصوليا']
];
export const initial=task=>task==='repair-map-link'?{name:'مصادر الطاقة',nodes:[['root',null,'الطاقة'],['sun','root','الشمس'],['wind','root','الرياح'],['water','root','الماء']].map(([id,parent,label])=>({id,parent,label,color:'#315979',side:id==='water'?'right':'left',links:id==='sun'?['wind']:[]}))}:task==='food-map-format'?{name:'',nodes:foodNodes.map(([id,parent,label])=>({id,parent,label,color:'#315979',folded:id!=='root'}))}:({nodes:[{id:'root',parent:null,label:['renewable-map','fold-energy','energy-outline'].includes(task)?'مصادر الطاقة المتجددة':'موضوع مركزي',color:'#315979'}],name:''});
const normalize=s=>String(s||'').trim().replace(/[أإآ]/g,'ا').replace(/\s+/g,' ');
export function grade(s,task){
 const nodes=Array.isArray(s?.nodes)?s.nodes:[],root=nodes.find(n=>n?.id==='root'&&n.parent===null);
 if(task==='repair-map-link'){
  const source=nodes.find(n=>n.label==='الشمس'),wind=nodes.find(n=>n.label==='الرياح'),water=nodes.find(n=>n.label==='الماء');
  const removed=source&&wind&&!source.links?.includes(wind.id),linked=source&&water&&source.links?.includes(water.id);
  const checks=[removed,linked,removed&&linked&&s.savedMap===serialize(nodes)];
  return {score:Math.round(100*checks.filter(Boolean).length/3),feedback:'تُفحص إزالة الرابط السابق وحفظ الرابط الجديد.'};
 }
 if(task==='branch-sides'){
  const branches=nodes.filter(n=>n.parent==='root'&&n.label?.trim()&&n.label!=='عقدة جديدة');
  const right=branches.filter(n=>n.side==='right'&&nodes.some(c=>c.parent===n.id&&c.label?.trim()&&c.label!=='عقدة جديدة'));
  const split=right.some(n=>branches.some(b=>b.side!=='right'&&normalize(n.label)!==normalize(b.label)));
  const checks=[right.length>0,split,split&&!!s.name?.trim()&&s.savedMap===serialize(nodes)];
  return {score:Math.round(100*checks.filter(Boolean).length/3),feedback:'يتحقق المعمل من موقع الفرعين وانتقال التفصيل مع فرعه وحفظ الترتيب الحالي.'};
 }
 if(task==='food-map-format'){
  const original=new Set(foodNodes.map(n=>n[2]));
  const checks=[nodes.some(n=>n.parent==='root'&&n.bold&&n.italic&&n.label.trim()&&n.label!=='عقدة جديدة'&&!original.has(n.label)),
   root?.font&&Number(root?.size)>0,nodes.some(n=>n.links?.some(id=>id!==n.id&&nodes.some(other=>other.id===id))),!!s.name?.trim()&&s.savedMap===serialize(nodes)];
  return {score:checks.filter(Boolean).length*25,feedback:'تُفحص العقدة المضافة وتنسيق المركز والرابط وحفظ الملف الحالي.'};
 }
 if(task==='ml-careers'){
  const named=n=>typeof n?.label==='string'&&n.label.trim()&&n.label!=='عقدة جديدة';
  const branches=nodes.filter(n=>n.parent==='root'&&named(n));
  const detailed=branches.filter(b=>nodes.some(n=>n.parent===b.id&&named(n)));
  const checks=[/تعلم|تعلّم|تعليم/.test(root?.label||''),new Set(branches.map(n=>normalize(n.label))).size>=2,new Set(detailed.map(n=>normalize(n.label))).size>=2];
  return {score:Math.round(100*checks.filter(Boolean).length/3),feedback:'يراجع المعلم أمثلة الوظائف وعلاقتها بتعلم الآلة.'};
 }
 if(task==='fold-energy'||task==='energy-outline'){
  const branches=nodes.filter(n=>n?.parent==='root'&&typeof n.label==='string'&&n.label.trim()&&n.label!=='عقدة جديدة'),detail=n=>nodes.some(c=>c?.parent===n.id&&typeof c.label==='string'&&c.label.trim()&&c.label!=='عقدة جديدة');
  const checks=[new Set(branches.map(n=>normalize(n.label))).size>=2,branches.some(detail),task==='fold-energy'?branches.some(n=>n.folded&&detail(n))&&branches.some(n=>!n.folded)&&root&&!root.folded:root&&s.exportedOutline===outline(nodes)&&!!s.name?.trim()];
  return {score:Math.round(100*checks.filter(Boolean).length/3),feedback:'تُفحص بنية الخريطة وحالة الفرع أو الملف المصدّر.'};
 }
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
 function write(n){return '<node ID="'+escape(n.id)+'" TEXT="'+escape(n.label)+'" COLOR="'+escape(n.color)+'"'+(n.parent==='root'&&['left','right'].includes(n.side)?' POSITION="'+n.side+'"':'')+(n.folded?' FOLDED="true"':'')+'>'+((n.font||n.size||n.bold||n.italic)?'<font NAME="'+escape(n.font||'sans-serif')+'" SIZE="'+(Number(n.size)||16)+'" BOLD="'+Boolean(n.bold)+'" ITALIC="'+Boolean(n.italic)+'"/>':'')+(n.links||[]).map(id=>'<arrowlink DESTINATION="'+escape(id)+'"/>').join('')+nodes.filter(child=>child.parent===n.id).map(write).join('')+'</node>';}
 return '<?xml version="1.0" encoding="UTF-8"?><map version="freeplane 1.9.0">'+write(nodes.find(n=>n.parent===null))+'</map>';
}
