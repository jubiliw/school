import test from 'node:test';
import assert from 'node:assert/strict';
import {execute,grade} from './model.mjs';
const program=(field,blocks)=>({field,blocks:blocks.map(([op,value])=>({op,value}))});
test('grade motion and speed from executed blocks',()=>{
 const s=program('grid',[25,50,75,100].flatMap(v=>[['speed',v],['drive',400]]));
 assert.equal(grade(s,'accelerate').score,100);s.blocks[0].value=20;assert.ok(grade(s,'accelerate').score<100);
 assert.equal(grade(program('grid',[['speed',20],['drive',1000],['turnSpeed',50],['left',90],['back',1000]]),'reverse').score,100);
});
test('coordinate sensors, loops and geometry',()=>{
 assert.equal(grade(program('grid',[['untilY',0],['right',90],['untilX',0]]),'center').score,100);
 assert.equal(grade(program('art',[['penDown'],['repeat',2],['drive',200],['left',90],['drive',300],['left',90],['end']]),'rectangle').score,100);
 const blocks=[['untilY',300],['penDown'],['repeat',8],['color','#ff0000'],['drive',50],['color','#0000ff'],['drive',50],['right',45],['end']];
 assert.equal(grade(program('art',blocks),'octagon').score,100);
 blocks[7][1]=90;assert.ok(grade(program('art',blocks),'octagon').score<100);
 assert.ok(execute(program('grid',[['untilX',0]])).error);
 assert.ok(execute(program('grid',[['end']])).error);
});
test('checks geometric results of the circle and square projects',()=>{
 const circles=[['penDown']];
 for(const [color,length] of [['#222222',10],['#ff0000',20],['#00ff00',30],['#0000ff',40]])circles.push(['color',color],['repeat',36],['drive',length],['right',10],['end']);
 assert.equal(grade(program('art',circles),'circles').score,100);
 const square=[['penDown'],['repeat',4]];
 for(const [angle,color] of [[0,'#ff0000'],[90,'#00ff00'],[180,'#0000ff'],[270,'#111111']])square.push(['ifAngle',angle],['color',color],['endif']);
 square.push(['print','ضلع'],['drive',400],['right',90],['end'],['speed',25],['turnSpeed',25],['heading',45],['untilX',400],['print','النهاية']);
 assert.equal(grade(program('art',square),'square-diagonal').score,100);
});
test('numeric variables, arithmetic, parity and parameterized motion',()=>{
 const parity=program('grid',[['set',7],['set',3],['ifOdd','a-b'],['print','العدد فردي'],['endif'],['ifEven','a-b'],['print','العدد زوجي'],['endif']]);
 parity.blocks[0].name='a';parity.blocks[1].name='b';assert.equal(grade(parity,'difference-parity').score,100);
 const spiral=program('art',[['set',20],['penDown'],['repeat',9],['drive','side'],['change',10],['right',120],['end']]);spiral.blocks[0].name=spiral.blocks[4].name='side';assert.equal(grade(spiral,'triangle-spiral').score,100);
 for(const [n,length,id] of [[4,400,'four-squares'],[9,200,'nine-squares']]){
  const s=program('grid',[['penDown'],['repeat',n],['call',length],['penUp'],['drive',length],['right',90],['drive',length],['left',90],['penDown'],['end'],['define'],['repeat',4],['drive','side'],['right',90],['end'],['finish']]);
  s.blocks[2].name=s.blocks[10].name='square';s.blocks[10].param='side';assert.equal(grade(s,id).score,100);
 }
});
test('gyro reference resets preserve physical direction around the grid square',()=>{
 const blocks=[['speed',30],['turnSpeed',30],['repeat',4],['ifAngle',0],['drive',400],['right',90],['resetHeading',0],['endif'],['wait',1],['end']];
 const s=program('grid',blocks),run=execute(s);
 assert.equal(grade(s,'gyro-square').score,100);
 assert.equal(run.trace.at(-1).rotation,360);
 assert.equal(run.trace.at(-1).heading,0);
 s.blocks[6].op='heading';
 assert.ok(grade(s,'gyro-square').score<100);
 const reset=execute(program('grid',[['right',90],['resetRotation',0],['drive',400]])).trace.at(-1);
 assert.deepEqual([reset.heading,reset.rotation,Math.round(reset.to[0])],[90,0,-500]);
});
test('triangle closes before the completion message',()=>{
 const blocks=[['print','بداية المقطع البرمجي'],['penDown'],['heading',45],['drive',200],['right',90],['drive',200],['heading',270],['drive',Math.sqrt(2)*200],['print','تم إكمال المثلث']];
 assert.equal(grade(program('grid',blocks),'triangle-messages').score,100);
 blocks.unshift(blocks.pop());
 assert.ok(grade(program('grid',blocks),'triangle-messages').score<100);
});
test('both versions of the textbook pen gap and the two-colour square',()=>{
 for(const gap of [100,105]){
  const blocks=[['penDown'],['drive',150],['penUp'],['drive',gap],['color','#008000'],['penDown'],['untilY',400]];
  assert.equal(grade(program('art',blocks),'pen-gap').score,100);
  blocks.splice(2,1);
  assert.ok(grade(program('art',blocks),'pen-gap').score<100);
 }
 const pair=[['repeat',2],['drive',400],['right',90],['end']];
 const blocks=[['penDown'],...pair,['color','#ff0000'],...pair];
 assert.equal(grade(program('art',blocks),'two-color-square').score,100);
 blocks[5]=['color','#0000ff'];
 assert.ok(grade(program('art',blocks),'two-color-square').score<100);
});
test('page 329 rings retain lengths and the pen-up relocation',()=>{
 const ring=step=>[['repeat',36],['drive',step],['right',10],['end']];
 const s=program('art',[['color','#ff0000'],['penDown'],...ring(50),['penUp'],['left',90],['drive',57],['right',90],['color','#008000'],['penDown'],...ring(60)]);
 assert.equal(grade(s,'two-rings').score,100);
 s.blocks[8].value=50;
 assert.ok(grade(s,'two-rings').score<100);
});

test('the same wall follower finds the open exit in four changing layouts',()=>{
 const range={op:'distance',name:'r'};
 const blocks=[range,{op:'whileCompare',value:'r < 3000'},{op:'left',value:90},range,
  {op:'whileCompare',value:'r < 250'},{op:'right',value:90},range,{op:'end'},
  {op:'ifCompare',value:'r < 3000'},{op:'drive',value:250},{op:'endif'},range,{op:'end'}];
 assert.equal(grade({field:'dynamic',blocks},'dynamic-maze-exit').score,100);
 assert.equal(grade({field:'dynamic',blocks:[range]},'dynamic-maze-exit').score,0);
});

test('tower patrol responds to both front-eye events through repeated passes',()=>{
 const routine=[['repeat',85],['ifEye','castle'],['right',90],['endif'],['ifEye','red'],
  ['back',260],['right',90],['endif'],['drive',50],['end']];
 assert.equal(grade(program('tower',routine),'tower-eye-patrol').score,100);
 routine[5]=['back',100];
 assert.ok(grade(program('tower',routine),'tower-eye-patrol').score<100);
});

test('grouped comparisons and negation work for all eight input combinations',()=>{
 const blocks=['a','b','c'].map(name=>({op:'set',name,value:0}));
 blocks.push({op:'ifCompare',value:'(a = 1 or b = 1) and not (c + 1 > 1)'},{op:'print',value:'تحرك'},{op:'endif'});
 assert.equal(grade({blocks},'grouped-sensors').score,100);
 blocks[3].value='a = 1 or b = 1 and c = 0';
 assert.ok(grade({blocks},'grouped-sensors').score<100);
});
