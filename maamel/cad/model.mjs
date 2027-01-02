import {organizerScore} from './assembly.mjs';
import {subtract} from './subtract.mjs';
export const dimensions={box:[40,20,20],cylinder:[30,30,20],roof:[20,20,30]};
export const labels={pyramid:'هرم رباعي',roundRoof:'سقف قوسي',box:'صندوق',cylinder:'أسطوانة',roof:'سقف',sphere:'كرة',cone:'مخروط',wedge:'وتد',polygon:'مضلع سداسي',parabola:'قطاع مكافئ'};
export const defaultColors={pyramid:'green',roundRoof:'blue',box:'red',cylinder:'orange',roof:'green',sphere:'pink',cone:'purple',wedge:'blue',polygon:'purple',parabola:'green'};
export const tasks=[
 {id:'space-ornament',page:55,title:'تركيب مجسم فضائي بالأشكال',instructions:'رتّب صندوقًا رأسيًا وفوقه هرم رباعي بقاعدة مطابقة. ضع وتدًا عند كل جانب من أسفل الصندوق، واجعل الحافة المرتفعة لكل وتد ملاصقة للجسم. يمكنك تجويف نافذة باستخدام أسطوانة أفقية.'},
 {id:'lift-roof',title:'رفع السقف عن مستوى العمل',page:25,instructions:'أضف سقفًا وارفعه بمقبض السهم إلى 20 مم فوق مستوى العمل. حافظ على ارتفاع المجسّم نفسه.'},
 {id:'chimney-size',title:'ضبط أبعاد المدخنة',page:28,instructions:'أضف أسطوانة وحدّد طولها وعرضها بمقدار 2 مم، واضبط ارتفاعها بمقبض الارتفاع أو الحقل إلى 10 مم.'},
 {id:'stretch-box',title:'إطالة صندوق على محور X',page:24,instructions:'أضف صندوقًا ثم اسحب المقبض الأبيض لزيادة طوله إلى 40 مم. حافظ على عرض 20 مم وارتفاع 20 مم.'},
 {id:'roof-house',title:'نمذجة المنزل والمدخنتين',page:31,instructions:'أنشئ قاعدة صندوق ٤٠ × ٢٠ × ٢٠ مم، وضع سقفين متجاورين فوقها برفع ٢٠ مم. دوّر السقفين ٩٠ درجة. انسخ أسطوانة قطرها ٢ مم وارتفاعها ١٠ مم والصقها لتصنع مدخنتين بين السقفين على ارتفاع ٢٠ مم.'},
 {id:'finish-organizer',title:'تجميع حامل المستلزمات المكتبية',page:52,instructions:'رتّب الحوامل الثلاثة فوق القاعدة دون تداخل، ثم حدّد الأجزاء الأربعة ولوّنها بالأزرق واجمعها لتتحرك كقطعة واحدة.'},
 {id:'organizer-view',title:'فحص حامل الأقلام من أعلى',page:45,instructions:'افتح نموذج حامل الأقلام المجوّف واستخدم زاوية العرض العليا لفحص الفتحة والقاعدة.'},
 {id:'kingdom-centre',title:'تصميم مركز المملكة',page:56,instructions:'أنشئ جسمًا طويلًا لمركز المملكة. استخدم قطاعًا مكافئًا مفرغًا لصنع فتحة نافذة في الجزء العلوي مع بقاء الجسر فوقها.'},
 {id:'hex-opening',title:'دمج الأشكال الصلبة والفارغة',page:55,instructions:'أضف صندوقًا ومضلعًا سداسيًا. حوّل المضلع إلى فراغ يمر عبر الصندوق، ثم حاذِ الشكلين واجمعهما للحصول على فتحة في المركز.'},
 {id:'drink-holder',title:'تجويف الوتد',page:51,instructions:'أضف وتدًا بطول ٣٠ مم وارفعه ٢ مم. دوّره ١٨٠ درجة ثم انسخه وحوّل النسخة إلى فراغ بطول ٢٨ وعرض ١٨ مم. حاذِ المركز واجمع القطعتين.'},
 {id:'murabba-cube',title:'مجسم المكعب',page:53,instructions:'استخدم الصندوق لإنشاء مكعب متساوي الأضلاع، واختر اللون البرتقالي وفق صورة مشروع المربع الجديد.'},
 {id:'color-solids',title:'تغيير الألوان',page:54,instructions:'أنشئ صندوقًا أخضر وأسطوانة حمراء وكرة وردية كما في الصورة.'},
 {id:'stack-solids',title:'محاذاة الأشكال',page:54,instructions:'ضع صندوقًا على اللوحة وضع أسطوانة فوقه ثم مخروط فوق الأسطوانة. حاذِ مراكز الأشكال بحيث تتلامس.'},
 {id:'hollow-cup',title:'تجويف حامل الأقلام',page:44,instructions:'انسخ أسطوانة حامل الأقلام وحوّل النسخة إلى فراغ. اضبط قطرها على ٣٨ مم، وحاذِ مركزي الأسطوانتين ثم اجمعهما.'},
 {id:'hollow-box',title:'تصميم صندوق الحامل',page:48,instructions:'أضف صندوقًا بأبعاد ٤٠ × ٤٠ × ٣٠ مم وارفعه ٢ مم. اصنع تجويفًا بأبعاد ٣٨ × ٣٨ مم باستخدام المحاذاة والتجميع.'},
 {id:'desk-base',title:'قاعدة حامل المستلزمات',page:38,instructions:'أضف أسطوانة قطرها ١٠٠ مم، واضبط ارتفاعها على ٢ مم لتصنع قاعدة الحامل.'},
 {id:'pencil-holder',title:'وضع حامل الأقلام فوق القاعدة',page:40,instructions:'على القاعدة، ضع أسطوانة ثانية بقطر ٤٠ مم وارتفاع ٨٠ مم. ارفعها ٢ مم لتستقر فوق القاعدة.'},
 {id:'size-solids',title:'تغيير حجم الأشكال',page:34,instructions:'اضبط الطول والعرض والارتفاع بالملليمتر. الصندوق ٤٠ × ٢٠ × ٢٠، الأسطوانة ٣٠ × ٣٠ × ٢٠، والسقف ٢٠ × ٢٠ × ٣٠.'},
 {id:'three-buildings',title:'تركيب ثلاثة مبانٍ',page:35,instructions:'ركب سقفًا قوسيًا فوق صندوق، ومخروطًا فوق أسطوانة، وسقفًا مثلثًا فوق صندوق آخر. استخدم الأحجام الافتراضية، وضع كل سقف فوق مركز قاعدته على ارتفاع 20 مم. اجمع كل زوج مستقلًا واترك مسافة بين المباني.'},
 {id:'turn-solids',title:'تدوير الأشكال',page:35,instructions:'دوّر كل شكل من أشكال التدريب السابق بزاوية قائمة. اجعل الأسطوانة أفقية كما في صورة الكتاب.'}
];
export function solid(kind,x=0){
 return {id:crypto.randomUUID(),kind,x,y:0,z:0,length:20,width:20,height:20,rx:0,ry:0,rz:0};
}
export function initial(task){
 if(task==='finish-organizer'){
  const s=initial('drink-holder');
  s.objects.push({...solid('wedge',55),width:20,length:30,z:2,rz:180,cut:{kind:'wedge',x:0,y:0,z:0,length:28,width:18,height:20,rx:0,ry:0,rz:0,base:[30,20,20]}});
  return s;
 }
 if(task==='organizer-view')return initial('hollow-box');
 if(task==='drink-holder'){
  const s=initial('hollow-box');
  s.objects.push({...solid('box',17),y:-12,z:2,length:40,width:40,height:30,bore:{length:.95,width:.95}});
  return s;
 }
 if(task==='hollow-cup'||task==='hollow-box'){
  const s=initial('pencil-holder');
  const cup={...solid('cylinder',-23),length:40,width:40,height:80,z:2};
  if(task==='hollow-box')cup.bore={length:.95,width:.95};
  s.objects.push(cup);
  return s;
 }
 if(task==='pencil-holder')return {objects:[{...solid('cylinder'),length:100,width:100,height:2}]};
 return {objects:task==='turn-solids'?Object.keys(dimensions).map((kind,i)=>{
  const obj=solid(kind,(i-1)*45);
  [obj.length,obj.width,obj.height]=dimensions[kind];
  return obj;
 }):[]};
}
// Full-height, concentric cuts for the organizer project.
export function cutOpening(outer,hole){
 if(!outer||!hole||outer.hole||!hole.hole||outer.kind!==hole.kind||!['box','cylinder'].includes(outer.kind))return false;
 if(outer.x!==hole.x||outer.y!==hole.y||outer.z<hole.z||outer.z+outer.height>hole.z+hole.height)return false;
 if([outer,hole].some(o=>o.rx||o.ry||o.rz)||hole.length>=outer.length||hole.width>=outer.width||hole.length<=0||hole.width<=0)return false;
 outer.bore={length:hole.length/outer.length,width:hole.width/outer.width};
 return true;
}
export function applyCut(outer,hole){
 if(!outer||!hole||outer.hole||!hole.hole||outer.cut||outer.bore||hole.cut||hole.bore)return false;
 if(cutOpening(outer,hole))return true;
 // Store the cut relative to its parent so translations, rotations and scaling survive reopening.
 if(outer.rx||outer.ry)return false;
 const yaw=-outer.rz*Math.PI/180,dx=hole.x-outer.x,dy=hole.y-outer.y;
 const local={...hole,x:dx*Math.cos(yaw)-dy*Math.sin(yaw),y:dx*Math.sin(yaw)+dy*Math.cos(yaw),z:hole.z-outer.z,rz:hole.rz-outer.rz};
 const base={...outer,x:0,y:0,z:0,rx:0,ry:0,rz:0};
 const mesh=subtract(faces(base),faces(local));if(!mesh?.length)return false;
 outer.cut={kind:local.kind,x:local.x,y:local.y,z:local.z,length:local.length,width:local.width,height:local.height,rx:local.rx,ry:local.ry,rz:local.rz,base:[outer.length,outer.width,outer.height]};
 return true;
}
export function grade(state,task){
 const solids=(Array.isArray(state?.objects)?state.objects:[]).filter(o=>o&&!o.hole);
 if(task==='space-ornament'){
  const close=(a,b)=>Math.abs(a-b)<=0.5;
  const upright=solids.filter(o=>!o.rx&&!o.ry);
  let best=0;
  for(const body of upright.filter(o=>o.kind==='box'&&o.height>o.length&&!(o.rz%180))){
   const roof=upright.some(o=>o.kind==='pyramid'&&!(o.rz%180)&&close(o.x,body.x)&&close(o.y,body.y)&&close(o.z,body.z+body.height)&&close(o.length,body.length)&&close(o.width,body.width));
   const wings=[-1,1].map(side=>upright.some(o=>o.kind==='wedge'&&close(o.x,body.x+side*(body.length+o.length)/2)&&close(o.y,body.y)&&close(o.z,body.z)&&o.height<body.height&&((o.rz%360)+360)%360===(side===1?0:180)));
   best=Math.max(best,25*(1+Number(roof)+wings.filter(Boolean).length));
  }
  return {score:best,feedback:'تُفحص محاذاة الهرم وتلامس الوتدين مع جانبي الصندوق واتجاه كل منهما.'};
 }
 if(task==='three-buildings'){
  const matches=[];
  for(const [base,roof] of [['box','roundRoof'],['cylinder','cone'],['box','roof']]){
   const pair=solids.find(b=>b.kind===base&&b.z===0&&b.group&&!matches.some(prior=>prior.group===b.group||(Math.abs(prior.x-b.x)<=20&&Math.abs(prior.y-b.y)<=20))&&
    solids.filter(o=>o.group===b.group).length===2&&solids.some(r=>r.kind===roof&&r.group===b.group&&r.x===b.x&&r.y===b.y&&r.z===20&&
    [r,b].every(o=>o.width===20&&o.length===20&&o.height===20&&!o.rx&&!o.ry)));
   if(pair)matches.push(pair);
  }
  return {score:Math.round(100*matches.length/3),feedback:'مبانٍ مستقلة مطابقة للمقاس والتركيب: '+matches.length+' من 3.'};
 }
 if(task==='finish-organizer')return {score:organizerScore(solids),feedback:'تُفحص مواضع الحوامل فوق القاعدة وتباعدها ولونها وانتماؤها إلى المجموعة نفسها.'};
 if(task==='organizer-view')return {score:state.view==='top'&&solids.some(o=>o.kind==='cylinder'&&o.bore)?100:0,feedback:'اعرض حامل الأقلام المجوف من الأعلى.'};
 if(task==='lift-roof')return {score:solids.some(o=>o.kind==='roof'&&o.z===20&&o.height===20)?100:0,feedback:'ارفع السقف إلى مستوى 20 مم مع إبقاء ارتفاع المجسم 20 مم.'};
 if(task==='chimney-size')return {score:solids.some(o=>o.kind==='cylinder'&&o.length===2&&o.width===2&&o.height===10)?100:0,feedback:'اضبط الأسطوانة إلى 2 × 2 × 10 مم.'};
 if(task==='stretch-box')return {score:solids.some(o=>o.kind==='box'&&o.length===40&&o.width===20&&o.height===20)?100:0,feedback:'أبعاد الصندوق المطلوبة 40 × 20 × 20 مم.'};
 if(task==='roof-house'){
  const base=solids.find(o=>o.kind==='box'&&o.length===40&&o.width===20&&o.height===20&&o.z===0&&!o.rx&&!o.ry&&!o.rz);
  const roofs=solids.filter(o=>base&&o.kind==='roof'&&o.length===20&&o.width===20&&o.z===20&&o.y===base.y&&!o.rx&&!o.ry);
  const pair=base&&[-10,10].map(dx=>roofs.find(o=>o.x===base.x+dx&&Math.abs(o.rz)%180===90));
  const pipes=solids.filter(o=>base&&o.kind==='cylinder'&&o.length===2&&o.width===2&&o.height===10&&o.z===20&&!o.rx&&!o.ry&&Math.abs(o.x-base.x)<=2&&Math.abs(o.y-base.y)<=9);
  return {score:25*Number(!!base)+25*Number(roofs.some(o=>Math.abs(o.x-base.x)===10))+25*Number(!!pair&&pair.every(Boolean))+25*Number(pipes.some(a=>pipes.some(b=>Math.abs(a.y-b.y)>=2))),feedback:'تُفحص أبعاد القاعدة ومواقع السقفين ودورانهما ومقاسات المدخنتين وتباعدهما.'};
 }
 if(task==='kingdom-centre'){
  const towers=solids.filter(o=>['box','cylinder'].includes(o.kind)&&o.height>Math.max(o.width,o.length)&&!o.rx&&!o.ry);
  const done=towers.some(o=>{
   const c=o.cut;if(c?.kind!=='parabola'||c.rx||c.ry||c.rz)return false;
   const [l,w,h]=c.base;
   return c.z>=h/2&&c.z+c.height<h&&c.z+c.height>h*.75&&Math.abs(c.x)+c.length/2<l/2&&c.width/2>=w/2+Math.abs(c.y);
  });
  return {score:done?100:towers.length?40:0,feedback:'يُفحص جسم البرج والفتحة المكافئة النافذة ووجود جسر فوقها. يراجع المعلم التشابه المعماري.'};
 }
 if(task==='hex-opening'||task==='drink-holder'){
  const hex=task==='hex-opening',kind=hex?'box':'wedge';
  const targets=solids.filter(o=>o.kind===kind&&(hex||o.length===30&&o.z===2&&Math.abs(o.rz)%360===180));
  const match=targets.some(o=>{const c=o.cut;if(!c||Math.hypot(c.x,c.y)>.01||c.kind!==(hex?'polygon':'wedge'))return false;
   return c.z<=0&&c.z+c.height>=o.height&&c.length<o.length&&c.width<o.width&&(hex||c.length===28&&c.width===18);
  });
  return {score:match?100:targets.length?35:0,feedback:match?'الفتحة مطابقة.':'راجع المجسّم وأبعاد الفراغ وموضعه ثم اجمع الشكلين.'};
 }
 if(task==='murabba-cube'){
  const cubes=solids.filter(o=>o.kind==='box'&&o.width>0&&o.width===o.height&&o.width===o.length&&!o.bore);
  return {score:cubes.some(o=>o.color==='orange')?100:cubes.length?50:0,feedback:'يُفحص تساوي الأبعاد الثلاثة واللون البرتقالي.'};
 }
 if(task==='color-solids'){
  const matches=[['box','green'],['cylinder','red'],['sphere','pink']].filter(([k,c])=>solids.some(o=>o.kind===k&&(o.color||defaultColors[o.kind])===c));
  return {score:Math.round(100*matches.length/3),feedback:'المعيار مطابقـة شكل ولون كل مجسم للصورة.'};
 }
 if(task==='stack-solids'){
  const atop=(a,b)=>a.x===b.x&&a.y===b.y&&a.z===b.z+b.height;
  const upright=solids.filter(o=>!o.rx&&!o.ry&&!o.bore);
  const boxes=upright.filter(o=>o.kind==='box'&&o.z===0);
  const cans=upright.filter(o=>o.kind==='cylinder'&&boxes.some(b=>atop(o,b)));
  const cone=upright.some(o=>o.kind==='cone'&&cans.some(c=>atop(o,c)));
  return {score:cone?100:cans.length?65:boxes.length?25:0,feedback:'يُفحص تماس المجسمات وترتيبها ومحاذاة مراكزها.'};
 }
 if(task==='hollow-box'||task==='hollow-cup'){
  const objs=Array.isArray(state?.objects)?state.objects:[];
  const box=task==='hollow-box',kind=box?'box':'cylinder',height=box?30:80;
  const base=objs.find(o=>o.kind==='cylinder'&&!o.hole&&!o.bore&&o.z===0&&o.height===2&&o.length===100&&o.width===100);
  const targets=objs.filter(o=>o.kind===kind&&!o.hole&&o.rx===0&&o.ry===0&&o.length===40&&o.width===40&&o.height===height);
  const placed=targets.filter(o=>o.z===2&&base&&(box?Math.hypot(Math.abs(o.x-base.x)+20,Math.abs(o.y-base.y)+20):Math.hypot(o.x-base.x,o.y-base.y)+20)<=50);
  const done=placed.some(o=>o.bore?.length===.95&&o.bore?.width===.95);
  return {score:(targets.length?25:0)+(placed.length?25:0)+(done?50:0),feedback:done?'أبعاد التجويف والموضع صحيحة.':'تحقق من المقاس والموضع ومحاذاة الفراغ وتجميعه.'};
 }
 if(task==='desk-base'||task==='pencil-holder'){
  const objects=Array.isArray(state?.objects)?state.objects:[];
  const cylinders=objects.filter(o=>o?.kind==='cylinder'&&!o.hole&&o.rx%180===0&&o.ry%180===0);
  const bases=cylinders.filter(o=>o.length===100&&o.width===100&&o.height===2&&o.z===0);
  if(task==='desk-base')return {score:bases.length?100:0,feedback:bases.length?'القاعدة مطابقة.':'ضع الأسطوانة على سطح العمل واضبط القطر والارتفاع.'};
  const cups=cylinders.filter(o=>o.length===40&&o.width===40&&o.height===80);
  const rests=cups.some(c=>c.z===2&&bases.some(b=>Math.hypot(c.x-b.x,c.y-b.y)<=30));
  return {score:(bases.length?25:0)+(cups.length?35:0)+(rests?40:0),feedback:rests?'استقر حامل الأقلام على القاعدة.':'تحقق من مقاسات القطعتين وموقع الأسطوانة بالكامل فوق القاعدة.'};
 }
 const missing=[];
 for(const [kind,sizes] of Object.entries(dimensions)){
  const ok=(state?.objects||[]).some(o=>{
   if(o.hole||o.kind!==kind||!sizes.every((v,i)=>o[['length','width','height'][i]]===v))return false;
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
 if(o.kind==='roundRoof'){
  const cap=y=>Array.from({length:25},(_,i)=>{const t=Math.PI*i/24;return [l/2*Math.cos(t),y,h*Math.sin(t)];});
  section=[cap(-w/2),cap(w/2)];
 }else if(o.kind==='parabola'){
  const cap=y=>Array.from({length:25},(_,i)=>{const x=i/12-1;return [x*l/2,y,x*x*h];});
  section=[cap(-w/2),cap(w/2)];
 }else if(['roof','wedge'].includes(o.kind)){
  const cap=y=>[[-l/2,y,0],[l/2,y,0],[o.kind==='wedge'?-l/2:0,y,h]];
  section=[cap(-w/2),cap(w/2)];
 }else{
  const square=['box','pyramid'].includes(o.kind);
  const n=square?4:o.kind==='polygon'?6:32;
  const ring=z=>Array.from({length:n},(_,i)=>square?
   [[-l/2,-w/2,z],[l/2,-w/2,z],[l/2,w/2,z],[-l/2,w/2,z]][i]:
   [l/2*Math.cos(2*Math.PI*i/n),w/2*Math.sin(2*Math.PI*i/n),z]);
  section=[ring(0),ring(h)];
 }
 const [a,b]=section;
 let mesh=[a,b,...a.map((p,i)=>[p,a[(i+1)%a.length],b[(i+1)%a.length],b[i]])];
 if(['cone','pyramid'].includes(o.kind))mesh=[a,...a.map((p,i)=>[p,a[(i+1)%a.length],[0,0,h]])];
 if(o.kind==='sphere'){
  const lat=(i,j)=>{const v=Math.PI*i/12-Math.PI/2,t=2*Math.PI*j/24;return [Math.cos(v)*Math.cos(t)*l/2,Math.cos(v)*Math.sin(t)*w/2,(1+Math.sin(v))*h/2];};
  mesh=Array.from({length:288},(_,k)=>{const i=Math.floor(k/24),j=k%24;return [lat(i,j),lat(i+1,j),lat(i+1,j+1),lat(i,j+1)];});
 }
 if(o.bore&&['box','cylinder'].includes(o.kind)){
  const inner=ring=>ring.map(([x,y,z])=>[x*o.bore.length,y*o.bore.width,z]);
  const ia=inner(a),ib=inner(b);
  mesh=a.flatMap((p,i)=>{
   const j=(i+1)%a.length;
   return [[p,a[j],b[j],b[i]],[ia[i],ia[j],ib[j],ib[i]],[b[i],b[j],ib[j],ib[i]],[p,a[j],ia[j],ia[i]]];
  });
 }
 if(o.cut){
  const c=o.cut,[length,width,height]=c.base;
  const source=faces({...o,x:0,y:0,z:0,rx:0,ry:0,rz:0,cut:null,length,width,height});
  const clipped=subtract(source,faces(c));
  if(clipped)mesh=clipped.map(f=>f.map(([x,y,z])=>[x*l/length,y*w/width,z*h/height]));
 }
 const trig=v=>[Math.cos(v*Math.PI/180),Math.sin(v*Math.PI/180)];
 const [cx,sx]=trig(o.rx),[cy,sy]=trig(o.ry),[cz,sz]=trig(o.rz);
 const transform=([x,y,z])=>{
  z-=h/2;[y,z]=[y*cx-z*sx,y*sx+z*cx];[x,z]=[x*cy+z*sy,-x*sy+z*cy];
  return [o.x+x*cz-y*sz,o.y+x*sz+y*cz,o.z+z+h/2];
 };
 return mesh.map(f=>f.map(transform));
}
