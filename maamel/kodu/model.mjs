export const tasks=[
 {"id": "object-when-do", "page": 325, "title": "اختبار قاعدتي عندما ونفّذ", "instructions": "ضع عربة جوالة واختر أداة برمجة كائن. اربط مفاتيح WASD بالحركة ومفتاح المسافة بالقفز. اخرج من البرمجة بمفتاح Esc ثم شغّل العالم وجرّب التحكم."},
 {id:'apple-score',page:326,title:'لون النقاط وقيمة التفاحة',instructions:'ضع عربة وتفاحة في خليتين متجاورتين. برمج العربة للتحرك بالأسهم ولإضافة نقطتين زرقاوين عند لمس التفاحة، ثم شغّل العالم.'},
 {id:'race-world',title:'عالم لعبة السباقات',page:313,instructions:'أنشئ تضاريس السباق، ثم أضف الدراجة والقلوب وبقع الحبر واحفظ عالمك.'},
 {id:'race-program',title:'برمجة لعبة السباقات',page:326,instructions:'برمج الدراجة للتحرك باستخدام WASD وببطء بالأسهم، وللقفز بمفتاح C. اجعل لمس القلب يكسب نقطة ولمس الحبر يخصم نقطة.'},
 {id:'underwater',title:'تحت سطح الماء',page:328,instructions:'استخدم فرشاة التضاريس لتشكيل حوض مغلق في وسط العالم وأضف إليه الماء (ص327)، ثم أضف سمكة وأربعة أعشاب وثلاثة نجوم بحر. حرّك السمكة بالأسهم، واجعل لمس النجم يكسب نقطتين ولمس العشب يخصم نقطة.'}
];
export const kinds={cycle:'دراجة',heart:'قلب',ink:'بقعة حبر',rover:'عربة جوالة',apple:'تفاحة',rock:'صخرة',fish:'سمكة',grass:'عشب بحري',star:'نجم بحر'};
export const actors=['cycle','rover','fish'];
export const size=12;
export function initial(){return {name:'',terrain:Array.from({length:size*size},()=>({height:0,water:false})),objects:[]};}
export function sculpt(world,x,y,tool,radius=0){
 for(let row=Math.max(0,y-radius);row<=Math.min(size-1,y+radius);row++){
  for(let col=Math.max(0,x-radius);col<=Math.min(size-1,x+radius);col++){
   if(Math.hypot(row-y,col-x)>radius)continue;
   const tile=world.terrain[row*size+col];
   tile.height=Math.max(-4,Math.min(4,tile.height+(tool==='up'?1:-1)));
  }
 }
}
function basin(terrain,i){
 const pending=[i],visited=new Set(pending);
 for(let n=0;n<pending.length;n++){
  const j=pending[n],col=j%size,row=Math.floor(j/size);
  if(col===0||row===0||col===size-1||row===size-1)return [];
  for(const k of [j-1,j+1,j-size,j+size]){
   if(visited.has(k)||terrain[k].height>terrain[i].height)continue;
   visited.add(k);pending.push(k);
  }
 }
 return pending;
}
export function toggleWater(terrain,i){
 const area=basin(terrain,i),water=!terrain[i].water;
 for(const cell of area.length?area:[i])terrain[cell].water=water;
}
function centralLakeCells(terrain){
 const cells=new Set();
 if(terrain.length!==size*size)return cells;
 const center=(size-1)/2;
 for(let i=0;i<terrain.length;i++){
  if(!terrain[i].water||cells.has(i)||Math.abs(i%size-center)>2||Math.abs(Math.floor(i/size)-center)>2)continue;
  for(const cell of basin(terrain,i))if(terrain[cell].water)cells.add(cell);
 }
 return cells;
}
export function hasCentralLake(terrain){return centralLakeCells(terrain).size>0;}
export function start(world){return {world:structuredClone(world),points:0,jumping:new Set(),contacts:new Set()};}
export const directions={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowRight:[1,0],ArrowLeft:[-1,0],w:[0,-1],s:[0,1],d:[1,0],a:[-1,0]};
export function step(run,key){
 for(const actor of run.world.objects.filter(o=>actors.includes(o.kind))){
  const rules=actor.rules||[],jump=rules.some(r=>r.when===key&&r.act==='jump');
  if(jump){run.jumping.add(actor.id);continue;}
  const delta=directions[key],when=key.startsWith('Arrow')?'arrows':'wasd',rule=rules.find(r=>r.when===when&&['move','slow'].includes(r.act));
  if(!delta||!rule)continue;
  actor.tick=(actor.tick||0)+1;if(rule.act==='slow'&&actor.tick%2===0)continue;
  const x=Math.min(size-1,Math.max(0,actor.x+delta[0])),y=Math.min(size-1,Math.max(0,actor.y+delta[1]));
  const previous=run.world.terrain[actor.y*size+actor.x],next=run.world.terrain[y*size+x];
  if(next.height>previous.height&&!run.jumping.has(actor.id))continue;
  actor.x=x;actor.y=y;run.jumping.delete(actor.id);
  for(const obj of run.world.objects.filter(o=>o.id!==actor.id)){
   const pair=actor.id+'|'+obj.id;if(obj.x!==x||obj.y!==y){run.contacts.delete(pair);continue;}
   if(run.contacts.has(pair))continue;run.contacts.add(pair);
   for(const r of rules.filter(r=>r.when===obj.kind&&r.act==='score')){run.points+=Number(r.points)||0;run.scoreColor=r.color==='blue'?'blue':'green';}
  }
 }
}
export function grade(s,task){
 const objects=Array.isArray(s?.objects)?s.objects:[],terrain=Array.isArray(s?.terrain)?s.terrain:[];
 const count=kind=>objects.filter(o=>o.kind===kind).length;
 const modified=terrain.some(t=>t.height||t.water);let checks=[];
 if(task==='apple-score'){
  const rover=objects.find(o=>o.kind==='rover'&&o.rules?.some(r=>r.when==='apple'&&r.act==='score'&&r.points===2&&r.color==='blue'));
  checks=[Boolean(rover),Boolean(rover?.rules?.some(r=>r.when==='arrows'&&r.act==='move')),Boolean(rover&&objects.some(o=>o.kind==='apple'&&Math.abs(o.x-rover.x)+Math.abs(o.y-rover.y)===1))];
 }else if(task==='object-when-do'){
  const scores=objects.filter(o=>o.kind==='rover').map(o=>[
   o.rules?.some(r=>r.when==='wasd'&&r.act==='move'),o.rules?.some(r=>r.when===' '&&r.act==='jump')
  ]);
  checks=scores.sort((a,b)=>b.filter(Boolean).length-a.filter(Boolean).length)[0]||[false,false];
 }else if(task==='race-world')checks=[!!s?.name?.trim(),modified,count('cycle')>0,count('heart')>0,count('ink')>0];
 else{
  const fish=task==='underwater',actor=fish?'fish':'cycle';
  const rulesets=objects.filter(o=>o.kind===actor).map(o=>Array.isArray(o.rules)?o.rules:[]);
  const goals=fish?[['arrows','move'],['star','score',2],['grass','score',-1]]:[['wasd','move'],['arrows','slow'],['c','jump'],['heart','score',1],['ink','score',-1]];
  const matches=rulesets.map(rs=>goals.map(([when,act,points])=>rs.some(r=>r.when===when&&r.act===act&&(points===undefined||r.points===points))));
  checks=matches.sort((a,b)=>b.filter(Boolean).length-a.filter(Boolean).length)[0]||goals.map(()=>false);
  if(fish){
   const lake=centralLakeCells(terrain);
   const inside=o=>Number.isInteger(o.x)&&Number.isInteger(o.y)&&o.x>=0&&o.x<size&&lake.has(o.y*size+o.x);
   checks.push(lake.size>0,...[['fish',1],['grass',4],['star',3]].map(([kind,n])=>count(kind)===n&&objects.filter(o=>o.kind===kind).every(inside)));
  }else checks.push(count('heart')>0,count('ink')>0);
 }
 return {score:Math.round(100*checks.filter(Boolean).length/checks.length),feedback:'تُفحص تضاريس العالم وكائناته وقواعد الشخصية بحسب المهمة.'};
}
