import {el,button,field,select} from '../office-common/ui.mjs';
const labels={edge:'العين السفلية فوق الأحمر',contact:'المصد الأيسر مضغوط',ahead:'كتلة أمام مستشعر المسافة',clear:'المسار خالٍ'};
const actions=[['','اختر الحركة'],['drive','تقدّم'],['pushLeft','تقدّم ثم انعطف يسارًا'],['right','انعطف يمينًا'],['correct','تراجع وصحّح الاتجاه']];
const arenas=[["5,4","8,1","7,0","7,2"],["4,3","6,1","6,2","6,0"],["1,8","5,4","1,5","2,7"],["7,7","5,6","7,8","4,7"],["5,3","7,6","8,6","3,3"],["4,1","3,3","1,3","1,0"]];
export function runRoute(rules,seed=0){
 let x=4,y=4,d=0,counter=0;
 const directions=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];
 const blocks=new Set(arenas[Number.isInteger(seed)&&seed>=0?seed%arenas.length:0]);
 const frames=[],hits=new Set();
 for(let step=0;step<180;step++){
  const [dx,dy]=directions[d],at=(n)=>blocks.has((x+n*dx)+','+(y+n*dy));
  const sensor=Math.min(x,y,8-x,8-y)===0?'edge':at(1)?'contact':at(2)||at(3)?'ahead':'clear';
  const action=rules?.[sensor];frames.push({x,y,d,sensor,action,blocks:[...blocks]});
  if(!actions.some(([key])=>key&&key===action))break;
  hits.add(sensor);
  if(action==='correct'){
   x-=dx;y-=dy;const second=counter++%2===1;
   const turn=second?(rules.secondTurn||'left'):(rules.firstTurn||'right');
   d=(d+(turn==='left'?5:3))%8;
  }
  if(action==='drive'||action==='pushLeft'){x+=dx;y+=dy;blocks.delete(x+','+y);}
  if(action==='pushLeft')d=(d+6)%8;
  if(action==='right')d=(d+1)%8;
  if(Math.min(x,y)<0||Math.max(x,y)>8)break;
  if(!blocks.size){frames.push({x,y,d,sensor:'done',blocks:[]});break;}
 }
 return {frames,hits,removed:4-blocks.size};
}
export function routeScore(record={},task='route-rules'){
 const expected={ahead:'drive',contact:'pushLeft',clear:'right',edge:'correct'};
 const complete=Object.entries(expected).filter(([key,value])=>record.rules?.[key]===value).length;
 const trial=runRoute(record.rules,record.seed);
 if(task==='route-counter'){
  const runs=Array.isArray(record.cleared)?record.cleared.filter(seed=>Number.isInteger(seed)&&seed>=0&&seed<arenas.length&&runRoute(record.rules,seed).removed===4):[];
  const distinct=new Set(runs).size;
  const specified=['left','right'].includes(record.rules?.firstTurn)&&['left','right'].includes(record.rules?.secondTurn)&&record.rules.firstTurn!==record.rules.secondTurn;
  return {score:(specified?40:0)+30*Math.min(2,distinct),feedback:'ساحات أُزيلت كل كتلها: '+distinct+' · يلزم مساران مختلفان لقيمتي العداد.'};
 }
 const tested=record.played===true&&trial.removed>0;
 return {score:20*(complete+Number(tested)),feedback:'قواعد مطابقة: '+complete+' من 4. الكتل التي أزيحت في التجربة: '+trial.removed};
}
export function routePanel(root,record,save,open){
 const panel=el('details'),board=el('canvas'),out=el('output');
 panel.open=open;panel.append(el('summary','برمجة تصحيح المسار بالمستشعرات'));board.width=board.height=252;out.setAttribute('aria-live','polite');
 let state={seed:0,...record,rules:{...record?.rules}},trial,index=0;
 function reset(){trial=runRoute(state.rules,state.seed);index=0;draw();}
 function draw(){
  const f=trial.frames[index],ctx=board.getContext('2d');
  ctx.fillStyle='#d78279';ctx.fillRect(0,0,252,252);ctx.fillStyle='#edf5ee';ctx.fillRect(28,28,196,196);
  ctx.fillStyle='#96602f';for(const point of f.blocks){const [x,y]=point.split(',').map(Number);ctx.fillRect(x*28+4,y*28+4,20,20);}
  ctx.save();ctx.translate(f.x*28+14,f.y*28+14);ctx.rotate(f.d*Math.PI/4);ctx.fillStyle='#164769';ctx.beginPath();ctx.moveTo(12,0);ctx.lineTo(-9,-9);ctx.lineTo(-9,9);ctx.fill();ctx.restore();
  if(f.sensor==='done'){out.textContent='أُزيلت الكتل الأربع.';return;}
  out.textContent='الخطوة '+(index+1)+' · '+labels[f.sensor]+' · '+(actions.find(([id])=>id===f.action)?.[1]||'الحركة غير معيّنة');
 }
 for(const [key,name] of Object.entries(labels)){
  const control=select(name,actions,v=>{state.rules[key]=v;state.played=false;state.cleared=[];save(state);reset();});control.value=state.rules[key]||'';panel.append(field(name,control));
 }
 for(const [key,label] of [['firstTurn','التصحيح عند العداد ١'],['secondTurn','التصحيح عند العداد ٢']]){
  const selectTurn=select(label,[['','الاتجاه الافتراضي'],['right','يمينًا ١٣٥°'],['left','يسارًا ١٣٥°']],v=>{state.rules[key]=v;state.cleared=[];state.played=false;save(state);reset();});
  selectTurn.value=state.rules[key]||'';panel.append(field(label,selectTurn));
 }
 panel.append(button('تشغيل البرنامج',()=>{reset();index=trial.frames.length-1;state.played=true;if(trial.removed===4)state.cleared=[...new Set([...(state.cleared||[]),state.seed])];save(state);draw();}),button('الخطوة السابقة',()=>{index=Math.max(0,index-1);draw();}),button('الخطوة التالية',()=>{index=Math.min(trial.frames.length-1,index+1);draw();}),button('تغيير مواقع الكتل',()=>{state.seed=(state.seed+1)%6;state.played=false;save(state);reset();}),board,out);
 root.append(panel);reset();
}
