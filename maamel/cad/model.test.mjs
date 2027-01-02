import test from 'node:test';
import assert from 'node:assert/strict';
import {initial,solid,grade,faces} from './model.mjs';
test('dimension and rotation tasks evaluate restored scene geometry',()=>{
 const s=initial('turn-solids');
 assert.equal(grade(s,'size-solids').score,100);
 assert.equal(grade(s,'turn-solids').score,0);
 for(const o of s.objects){o.ry=90;assert(faces(o).flat(2).every(Number.isFinite));}
 assert.equal(grade(JSON.parse(JSON.stringify(s)),'turn-solids').score,100);
});
test('organizer requires an upright cup supported by the actual base',()=>{
 const s=initial('pencil-holder');
 assert.equal(grade(s,'desk-base').score,100);
 const cup={...solid('cylinder'),x:20,z:2,width:40,length:40,height:80};s.objects.push(cup);
 assert.equal(grade(s,'pencil-holder').score,100);
 cup.x=31;assert.equal(grade(s,'pencil-holder').score,60);
 cup.x=0;cup.rx=90;assert.equal(grade(s,'pencil-holder').score,25);
});
test('a centered through-cut changes the geometry and earns the cup score',async()=>{
 const {cutOpening}=await import('./model.mjs');
 const s=initial('hollow-cup'),cup=s.objects[1];
 const hole={...cup,hole:true,length:38,width:38,x:0};
 assert.equal(cutOpening(cup,hole),false);
 hole.x=cup.x;const before=faces(cup).length;
 assert.equal(cutOpening(cup,hole),true);assert(faces(cup).length>before);
 assert.equal(grade(JSON.parse(JSON.stringify(s)),'hollow-cup').score,100);
});
test('stack assessment checks actual surface contact and centers',()=>{
 const box=solid('box'),cylinder={...solid('cylinder'),z:20},cone={...solid('cone'),z:40};
 const s={objects:[box,cylinder,cone]};assert.equal(grade(s,'stack-solids').score,100);
 cone.x++;assert.equal(grade(s,'stack-solids').score,65);
});
test('color assessment honors the visible default sphere color',()=>{
 const s={objects:[{...solid('box'),color:'green'},{...solid('cylinder'),color:'red'},solid('sphere')]};
 assert.equal(grade(s,'color-solids').score,100);
});
test('hexagonal cutter creates persistent walls inside the box',async()=>{
 const {applyCut}=await import('./model.mjs');
 const box=solid('box'),hole={...solid('polygon'),hole:true,width:12,length:12};
 assert(applyCut(box,hole));assert(faces(box).length>6);
 assert.equal(grade({objects:[box]},'hex-opening').score,100);
 box.x=40;assert(faces(box).flat().every(([x])=>x>=30-1e-7&&x<=50+1e-7));
});
test('rotated wedge and its centered duplicate form a hollow holder',async()=>{
 const {applyCut}=await import('./model.mjs');
 const wedge={...solid('wedge'),length:30,rz:180,z:2};
 const inside={...wedge,hole:true,width:18,length:28};assert(applyCut(wedge,inside));
 assert.equal(grade({objects:[wedge]},'drink-holder').score,100);
});
test('Kingdom Centre requires a through-opening below the skybridge',async()=>{
 const {applyCut}=await import('./model.mjs');
 const tower={...solid('cylinder'),height:100,length:45,width:24};
 const slot={...solid('parabola'),length:32,width:28,z:65,height:30,hole:true};
 assert(applyCut(tower,slot));assert.equal(grade({objects:[tower]},'kingdom-centre').score,100);
 const openTop={...tower,cut:null};slot.z=75;assert(applyCut(openTop,slot));
 assert.equal(grade({objects:[openTop]},'kingdom-centre').score,40);
});
