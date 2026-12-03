export const tasks=[
 {id:'race-world',title:'عالم لعبة السباقات',page:313,instructions:'أنشئ تضاريس السباق، ثم أضف الدراجة والقلوب وبقع الحبر واحفظ عالمك.'},
 {id:'race-program',title:'برمجة لعبة السباقات',page:326,instructions:'برمج الدراجة للتحرك باستخدام WASD وببطء بالأسهم، وللقفز بمفتاح C. اجعل لمس القلب يكسب نقطة ولمس الحبر يخصم نقطة.'},
 {id:'underwater',title:'تحت سطح الماء',page:328,instructions:'أنشئ بحيرة وسمكة وأربعة أعشاب وثلاثة نجوم بحر. حرّك السمكة بالأسهم، واجعل لمس النجم يكسب نقطتين ولمس العشب يخصم نقطة.'}
];
export const kinds={cycle:'دراجة',heart:'قلب',ink:'بقعة حبر',rover:'عربة جوالة',apple:'تفاحة',rock:'صخرة',fish:'سمكة',grass:'عشب بحري',star:'نجم بحر'};
export const actors=['cycle','rover','fish'];
export const size=12;
export function initial(){return {name:'',terrain:Array.from({length:size*size},()=>({height:0,water:false})),objects:[]};}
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
   for(const r of rules.filter(r=>r.when===obj.kind&&r.act==='score'))run.points+=Number(r.points)||0;
  }
 }
}
export function grade(s,task){
 const objects=Array.isArray(s?.objects)?s.objects:[],terrain=Array.isArray(s?.terrain)?s.terrain:[];
 const count=kind=>objects.filter(o=>o.kind===kind).length;
 const modified=terrain.some(t=>t.height||t.water);let checks=[];
 if(task==='race-world')checks=[!!s?.name?.trim(),modified,count('cycle')>0,count('heart')>0,count('ink')>0];
 else{
  const fish=task==='underwater',actor=fish?'fish':'cycle';
  const rulesets=objects.filter(o=>o.kind===actor).map(o=>Array.isArray(o.rules)?o.rules:[]);
  const goals=fish?[['arrows','move'],['star','score',2],['grass','score',-1]]:[['wasd','move'],['arrows','slow'],['c','jump'],['heart','score',1],['ink','score',-1]];
  const matches=rulesets.map(rs=>goals.map(([when,act,points])=>rs.some(r=>r.when===when&&r.act===act&&(points===undefined||r.points===points))));
  checks=matches.sort((a,b)=>b.filter(Boolean).length-a.filter(Boolean).length)[0]||goals.map(()=>false);
  checks.push(...(fish?[terrain.some(t=>t.water),count('grass')===4,count('star')===3]:[count('heart')>0,count('ink')>0]));
 }
 return {score:Math.round(100*checks.filter(Boolean).length/checks.length),feedback:'تُفحص تضاريس العالم وكائناته وقواعد الشخصية بحسب المهمة.'};
}
