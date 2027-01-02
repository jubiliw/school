import {run} from './runtime.mjs';

function* instructions(blocks,depth=0,condition=()=>false){
 if(depth>5)return;
 for(const block of blocks){
  if(block.op==='ifElseCondition'||block.op==='ifColorElse'||block.op==='ifElseText'||block.op==='compareValues'){
   yield* instructions(condition(block)?block.body:block.otherwise,depth+1,condition);continue;
  }
  if(['ifCondition','ifTouch','ifColor','ifColorPair','ifAnswer','ifTextAnswer'].includes(block.op)){
   if(condition(block))yield* instructions(block.body??[],depth+1,condition);
   continue;
  }
  if(block.op==='waitCondition'){while(!condition(block))yield {op:'yield'};continue;}
  if(['untilKey','untilCondition','untilComparison','untilVar'].includes(block.op)){
   while(!condition(block)){yield* instructions(block.body??[],depth+1,condition);yield {op:'yield'};}
   continue;
  }
  if(block.op==='forever'){while(true){yield* instructions(block.body??[],depth+1,condition);yield {op:'yield'};}}
  if(block.op==='repeat'){for(let i=0;i<Math.min(200,block.n);i++){yield* instructions(block.body??[],depth+1,condition);yield {op:'slice'};}}
  else yield block;
 }
}
function scripts(actor,event,message){
 const groups=[];
 let current=null;
 for(const block of actor.blocks??[]){
  if(['flag','key','clicked','receive'].includes(block.op)){
   current=block.op===event&&((event!=='receive'||block.message===message)&&(event!=='key'||block.key===message))?[]:null;
   if(current)groups.push(current);
  }else if(current)current.push(block);
 }
 return groups;
}
export function createMotionScene(actors,{random=Math.random,sound=()=>{},sensing=()=>false,event='flag',message,actorIndex=null,onCalculate}={}){
 let pointer=null,mouseDown=false,stopped=false,answer='',questionId=0;
 const questions=[],held=new Set(),variables=new Map();
 const read=value=>{
  const key=String(value??'').trim();
  if(key==='الإجابة'||key==='answer')return answer;
  return variables.has(key)?variables.get(key):key;
 };
 const numeric=v=>Number(String(v).replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-1632)).replace('٫','.'))||0;
 const sprites=actors.map(actor=>({actor,x:actor.x??0,y:actor.y??0,angle:0,threads:[],speech:'',until:0,stamps:[]}));
 const condition=sprite=>block=>{
  if(block.op==='compareValues'||block.op==='untilComparison'){
   const a=numeric(read(block.left)),b=numeric(read(block.right));
   return ({gt:a>b,lt:a<b,eq:a===b,gte:a>=b,lte:a<=b})[block.comparison]===true;
  }
  if(block.op==='ifColorElse')return sensing(sprite,sprites,{...block,op:'ifColor'});
  if(block.op==='untilVar')return numeric(variables.get(String(block.name).trim()))===Number(block.value);
  if(['ifElseCondition','ifCondition','waitCondition','untilCondition'].includes(block.op)){
   const sensor=k=>k==='mouse-down'?mouseDown:String(k).startsWith('touch:')?condition(sprite)({op:'ifTouch',target:k.slice(6)}):['pointer','edge','sprite'].includes(k)?condition(sprite)({op:'ifTouch',target:k}):held.has(k);
   const left=sensor(block.left);return block.operator==='one'?left:block.operator==='not'?!left:block.operator==='or'?left||sensor(block.right):left&&sensor(block.right);
  }
  if(block.op==='untilKey')return block.key==='any'?held.size>0:held.has(block.key);
  if(block.op==='ifTextAnswer'||block.op==='ifElseText')return answer.trim().toLocaleLowerCase()===String(block.text??'').trim().toLocaleLowerCase();
  if(block.op==='ifAnswer'){
   const digits=answer.trim().replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-1632)).replace('٫','.');
   const a=digits===''?NaN:Number(digits),v=Number(block.value);
   return Number.isFinite(a)&&Number.isFinite(v)&&(block.comparison==='lt'?a<v:block.comparison==='eq'?a===v:block.comparison==='gt'&&a>v);
  }
  if(block.op!=='ifTouch'||!['pointer','edge'].includes(block.target))return sensing(sprite,sprites,block);
  return block.target==='edge'?Math.abs(sprite.x)>=230||Math.abs(sprite.y)>=170:Boolean(pointer&&Math.hypot(pointer.x-sprite.x,pointer.y-sprite.y)<=18);
 };
 const iterator=(sprite,blocks)=>instructions(blocks,0,condition(sprite));
 for(const [i,sprite] of sprites.entries())for(const code of scripts(sprite.actor,event==='clicked'&&i!==actorIndex?'inactive':event,message))sprite.threads.push({iter:iterator(sprite,code),due:0});
 function setPointer(point){pointer=point&&Number.isFinite(point.x)&&Number.isFinite(point.y)?point:null;}
 function key(value,now){if(stopped)return;held.add(value);for(const sprite of sprites)for(const code of scripts(sprite.actor,'key',value))if(sprite.threads.length<16)sprite.threads.push({iter:iterator(sprite,code),due:now});}
 function click(i,now){if(stopped)return;const s=sprites[i];if(!s)return;for(const code of scripts(s.actor,'clicked'))if(s.threads.length<16)s.threads.push({iter:iterator(s,code),due:now});}
 function pending(){while(questions.length&&!questions[0].sprite.threads.includes(questions[0].thread))questions.shift();const q=questions[0];return q?{id:q.id,text:q.text}:null;}
 function respond(id,value,now){const q=pending();if(stopped||!q||q.id!==id||!Number.isFinite(now))return false;const entry=questions.shift();answer=String(value??'').slice(0,180);entry.thread.waiting=false;entry.thread.due=now;return true;}
 function tick(now){
  const exists=t=>sprites.some(sprite=>sprite.threads.includes(t));
  for(const sprite of sprites){
   if(sprite.glide){
    const {from,to,start,end}=sprite.glide,t=Math.min(1,Math.max(0,(now-start)/(end-start)));
    sprite.x=from.x+(to.x-from.x)*t;sprite.y=from.y+(to.y-from.y)*t;if(t===1)delete sprite.glide;
   }
   if(now>=sprite.until)sprite.speech='';
   for(const thread of [...sprite.threads]){
    let budget=64;
    while(thread.due<=now&&budget--&&sprite.threads.includes(thread)){
     if(thread.waiting)break;
     if(thread.join?.some(exists))break;
     if(thread.join){thread.due=now;delete thread.join;}
     const {done,value:b}=thread.iter.next();
     if(done){sprite.threads=sprite.threads.filter(t=>t!==thread);break;}
     if(['setVar','changeVar','calculate','sayVar'].includes(b.op)){
      const name=String(b.name??'').trim().slice(0,80);
      if(!name||(!variables.has(name)&&variables.size>=100))continue;
      if(b.op==='sayVar'){sprite.speech=String(variables.get(name)??0);thread.due+=1000*Math.max(.1,Math.min(60,Number(b.seconds)||2));sprite.until=thread.due;}
      else if(b.op==='setVar')variables.set(name,read(b.operand));
      else if(b.op==='changeVar')variables.set(name,numeric(variables.get(name))+numeric(read(b.operand)));
      else {const a=numeric(read(b.left)),v=numeric(read(b.right));variables.set(name,b.operator==='+'?a+v:b.operator==='-'?a-v:b.operator==='*'?a*v:a/v);onCalculate?.(b,a,v,variables.get(name));}
      continue;
     }
     if(b.op==='ask'){thread.waiting=true;questions.push({id:++questionId,text:String(b.text??'').slice(0,180),sprite,thread});break;}
     if(b.op==='reply'){sprite.speech=String(b.prefix??'')+answer+String(b.suffix??'');thread.due+=1000*Math.max(.1,Math.min(60,Number(b.seconds)||2));sprite.until=thread.due;continue;}
     if(b.op==='broadcast'||b.op==='broadcastWait'){
      const listeners=[];
      for(const actor of sprites)for(const code of scripts(actor.actor,'receive',b.message)){
       if(!code.length||actor.threads.length>=16)continue;
       const child={iter:iterator(actor,code),due:thread.due};actor.threads.push(child);listeners.push(child);
      }
      if(b.op==='broadcastWait')thread.join=listeners;
      continue;
     }
     if(b.op==='goPointer'){if(pointer){sprite.x=Math.max(-220,Math.min(220,pointer.x));sprite.y=Math.max(-160,Math.min(160,pointer.y));}continue;}
     if(b.op==='goRandom'){sprite.x=Math.round(random()*440-220);sprite.y=Math.round(random()*320-160);continue;}
     if(b.op==='show'||b.op==='hide'){sprite.hidden=b.op==='hide';continue;}
     if(b.op==='nextCostume'){
      const current=sprite.costume??sprite.actor.costume??'orange';
      const pair=[['key-blue','key-tilt'],['fish','fish-swim'],['jelly','jelly-pulse'],['cloud-a','cloud-b'],['building-a','building-b'],['rocket-a','rocket-b'],['hen-c','hen-d'],['orange','orange-walk'],['slate','orange']].find(g=>g.includes(current));
      if(pair)sprite.costume=pair[1-pair.indexOf(current)];continue;
     }
     if(b.op==='stamp'){if(sprite.stamps.length>=1200)sprite.stamps.shift();sprite.stamps.push({x:sprite.x,y:sprite.y,angle:sprite.angle,costume:sprite.costume??sprite.actor.costume,time:0});continue;}
     if(b.op==='erase'){for(const a of sprites)a.stamps=[];continue;}
     if(b.op==='costume'){sprite.costume=b.costume;continue;}
     if(b.op==='slice')continue;
     if(b.op==='yield'){thread.due+=16;continue;}
     if(b.op==='stopAll'){stopped=true;questions.length=0;for(const other of sprites)other.threads=[];return;}
     if(b.op==='stopOther'){sprite.threads=[thread];continue;}
     if(b.op==='glideXY'){
      const end=thread.due+1000*Math.max(.1,Math.min(60,Number(b.seconds)||1));
      sprite.glide={from:{x:sprite.x,y:sprite.y},to:{x:Math.max(-240,Math.min(240,Number(b.x)||0)),y:-Math.max(-180,Math.min(180,Number(b.y)||0))},start:thread.due,end};
      thread.due=end;continue;
     }
     if(b.op==='sound'){sound(b.sound);thread.due+=300;continue;}
     if(b.op==='sayPosition'){sprite.speech=String(Math.round(b.axis==='y'?-sprite.y:sprite.x));thread.due+=1000*Math.max(.1,Math.min(60,Number(b.seconds)||2));sprite.until=thread.due;continue;}
     if(b.op==='say'){sprite.speech=String(b.text??'');thread.due+=1000*Math.max(.1,Math.min(60,Number(b.seconds)||2));sprite.until=thread.due;continue;}
     const r=run({x:sprite.x,y:sprite.y,blocks:[{op:'flag'},b]},'scratch',[],'flag',{x:sprite.x,y:sprite.y,angle:sprite.angle});
     if(!r.valid){sprite.threads=sprite.threads.filter(t=>t!==thread);break;}
     sprite.x=r.x;sprite.y=r.y;sprite.angle=r.angle;thread.due+=r.time||(['changeX','changeY'].includes(b.op)?16:0);
    }
   }
  }
 }
 return {get stopped(){return stopped;},variables,sprites,tick,click,key,release:value=>held.delete(value),releaseAll:()=>{held.clear();mouseDown=false;},setMouseDown:value=>{mouseDown=Boolean(value);},setPointer,pending,respond};
}
