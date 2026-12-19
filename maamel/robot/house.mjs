// Evaluate the geometry in each labelled phase of the student's program.
export function houseChecks(run,trail){
 const labels=['السطح','المبنى','الأرض','جذع الشجرة','أوراق الشجرة'];
 const phases=labels.map(()=>[]);
 let current=-1;
 for(const event of run.trace){
  if(event.op==='lcd'){const label=event.text.trim();if(label===labels[current+1])current++;continue;}
  if(current>=0&&['drive','steer'].includes(event.op)&&event.distance>0)phases[current].push(event);
 }
 const straight=e=>e.left===e.right&&e.left>0;
 const close=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)<2;
 const end=e=>({x:e.toX,y:e.toY});
 const edge=(e,a,b)=>straight(e)&&((close(e,a)&&close(end(e),b))||(close(e,b)&&close(end(e),a)));
 const [roof,building,ground,trunk,leaves]=phases;
 const corners=roof.map(e=>({x:e.x,y:e.y})).sort((a,b)=>b.y-a.y);
 const [left,right]=corners.slice(0,2).sort((a,b)=>a.x-b.x);
 const roofOK=roof.length===3&&roof.every(straight)&&close(end(roof[2]),roof[0])&&Math.abs(left.y-right.y)<2&&right.x-left.x>5&&corners[2].y<left.y-3;
 let baseY=roofOK?Math.max(left.y,...building.map(e=>e.toY)):0;
 const bottomLeft={x:left?.x,y:baseY},bottomRight={x:right?.x,y:baseY};
 const wallsOK=roofOK&&baseY>left.y+4&&[[left,bottomLeft],[bottomLeft,bottomRight],[bottomRight,right]].every(([a,b])=>building.some(e=>edge(e,a,b)));
 const floor=ground[0],stem=trunk[0],leaf=leaves[0];
 const groundOK=wallsOK&&ground.length===1&&straight(floor)&&close(floor,bottomRight)&&floor.toX>floor.x+4&&Math.abs(floor.toY-floor.y)<2;
 const stemOK=groundOK&&trunk.length===1&&straight(stem)&&close(stem,end(floor))&&stem.toY<stem.y-4&&Math.abs(stem.toX-stem.x)<2;
 const crownOK=stemOK&&leaves.length===1&&leaf.op==='steer'&&close(leaf,end(stem))&&Math.abs(Math.abs(leaf.toAngle-leaf.angle)-360)<6&&close(end(leaf),leaf)&&run.frames.some(f=>f.time>leaf.start&&f.y<leaf.y-4);
 return [['رسائل مراحل البناء الخمس بالترتيب',current===4],['سقف مثلث مغلق',roofOK],['جدران تتصل بقاعدة السقف',wallsOK],['أرض تمتد من أسفل المبنى',groundOK],['جذع قائم عند نهاية الأرض',stemOK],['تاج دائري مغلق فوق الجذع',crownOK],['إظهار الرسم وسرعة منخفضة',trail!==false&&phases.every(list=>list.length&&list.every(e=>Math.max(e.left,e.right)<=40))]];
}
