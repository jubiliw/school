import test from 'node:test';
import assert from 'node:assert/strict';
import {initial,start,step,grade,sculpt,hasCentralLake} from './model.mjs';
test('playing leaves saved world intact and each entry triggers collision once',()=>{
 const s=initial();s.objects=[{id:'a',kind:'fish',x:0,y:0,rules:[{when:'arrows',act:'move'},{when:'star',act:'score',points:2}]},{id:'b',kind:'star',x:1,y:0}];
 const run=start(s);step(run,'ArrowRight');assert.equal(run.points,2);step(run,'ArrowUp');assert.equal(run.points,2);step(run,'ArrowLeft');step(run,'ArrowRight');assert.equal(run.points,4);assert.equal(s.objects[0].x,0);
});
test('jump allows climbing a raised tile once',()=>{
 const s=initial();s.terrain[1].height=1;s.objects=[{id:'a',kind:'cycle',x:0,y:0,rules:[{when:'wasd',act:'move'},{when:'c',act:'jump'}]}];const r=start(s);step(r,'d');assert.equal(r.world.objects[0].x,0);step(r,'c');step(r,'d');assert.equal(r.world.objects[0].x,1);assert.ok(!r.jumping.size);
});
test('underwater task needs correct objects, lake and fish program',()=>{
 const s=initial();assert.equal(grade(s,'underwater').score,0);
 sculpt(s,6,6,'down',2);s.terrain[78].water=true;s.objects=[{kind:'fish',rules:[{when:'arrows',act:'move'},{when:'star',act:'score',points:2},{when:'grass',act:'score',points:-1}]},...['grass','grass','grass','grass','star','star','star'].map(kind=>({kind}))];assert.equal(grade(s,'underwater').score,100);
});

test('water must occupy an enclosed central depression',()=>{
 const s=initial();s.terrain[78].water=true;
 assert.equal(hasCentralLake(s.terrain),false);
 sculpt(s,6,6,'down',2);assert.equal(hasCentralLake(s.terrain),true);
 for(let x=0;x<6;x++)sculpt(s,x,6,'down');
 assert.equal(hasCentralLake(s.terrain),false);
});
