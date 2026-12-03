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
