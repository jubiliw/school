import test from 'node:test';
import assert from 'node:assert/strict';
import {overlapPixels} from './sensing.mjs';
import {createMotionScene} from './continuous.mjs';
test('الملامسة تتبع البكسلات المعتمة والألوان المطلوبة',()=>{
 const orange=[230,146,86,255],green=[112,198,87,255],clear=[0,0,0,0];
 assert.equal(overlapPixels(orange,green,null,'#70c657'),true);
 assert.equal(overlapPixels(orange,green,'#e69256','#70c657'),true);
 assert.equal(overlapPixels(orange,green,'#ffffff','#70c657'),false);
 assert.equal(overlapPixels(orange,green,null,'#000000'),false);
 assert.equal(overlapPixels([...orange,...clear],[...clear,...green]),false);
});
test('شرط اللون يعيد تقييم المشهد أثناء التكرار',()=>{
 let touching=false;
 const scene=createMotionScene([{blocks:[{op:'flag'},{op:'forever',body:[{op:'ifColor',color:'#70c657',body:[{op:'say',text:'أخضر',seconds:1}]}]}]}],{sensing:()=>touching});
 scene.tick(0);assert.equal(scene.sprites[0].speech,'');
 touching=true;scene.tick(20);assert.equal(scene.sprites[0].speech,'أخضر');
 touching=false;scene.tick(1040);assert.equal(scene.sprites[0].speech,'');
});
test('تشغيل مقطعين مستقلين عند العلم',()=>{
 const scene=createMotionScene([{blocks:[{op:'flag'},{op:'forever',body:[{op:'move',n:5}]},{op:'flag'},{op:'say',text:'أتحرك',seconds:2}]}]);
 scene.tick(0);assert.equal(scene.sprites[0].speech,'أتحرك');scene.tick(200);assert.ok(scene.sprites[0].x>=10);
});
test('الأسهم أثناء تشغيل كائن آخر وإيقاف الكل يمنع إعادة الحركة',()=>{
 const scene=createMotionScene([{blocks:[{op:'flag'},{op:'forever',body:[{op:'move',n:2}]}]},{blocks:[{op:'key',key:'ArrowRight'},{op:'move',n:10},{op:'clicked'},{op:'stopAll'}]}]);
 scene.tick(0);scene.key('ArrowLeft',10);scene.tick(10);assert.equal(scene.sprites[1].x,0);
 scene.key('ArrowRight',20);scene.tick(20);assert.equal(scene.sprites[1].x,10);
 scene.click(1,30);scene.tick(30);const positions=scene.sprites.map(s=>s.x);
 scene.key('ArrowRight',40);scene.tick(500);assert.deepEqual(scene.sprites.map(s=>s.x),positions);
});
test('السؤال ينتظر الإجابة بينما تستمر الكائنات الأخرى ويختبر النص',()=>{
 const scene=createMotionScene([{blocks:[{op:'flag'},{op:'ask',text:'اختر اللون'},{op:'ifTextAnswer',text:'أزرق',body:[{op:'costume',costume:'blueBalloon'}]},{op:'reply',prefix:'اخترت ',seconds:1}]},{blocks:[{op:'flag'},{op:'forever',body:[{op:'move',n:5}]}]}]);
 scene.tick(0);const question=scene.pending(),x=scene.sprites[1].x;scene.tick(500);
 assert.equal(question.text,'اختر اللون');assert.ok(scene.sprites[1].x>x);assert.equal(scene.sprites[0].costume,undefined);
 assert.equal(scene.respond(question.id+1,'أزرق',500),false);assert.equal(scene.respond(question.id,'أزرق',500),true);
 scene.tick(500);assert.equal(scene.sprites[0].costume,'blueBalloon');assert.equal(scene.sprites[0].speech,'اخترت أزرق');assert.equal(scene.pending(),null);
});
test('تُعرض الأسئلة المتزامنة بالترتيب وتقبل المقارنة الرقمية أرقامًا عربية',()=>{
 const scene=createMotionScene([{blocks:[{op:'flag'},{op:'ask',text:'الأول'},{op:'ifAnswer',comparison:'gt',value:10,body:[{op:'move',n:10}]}]},{blocks:[{op:'flag'},{op:'ask',text:'الثاني'},{op:'reply',prefix:'',seconds:1}]}]);
 scene.tick(0);const first=scene.pending();assert.equal(first.text,'الأول');scene.respond(first.id,'١٢',100);scene.tick(100);assert.equal(scene.sprites[0].x,10);
 const next=scene.pending();assert.equal(next.text,'الثاني');scene.respond(next.id,'إجابة ثانية',120);scene.tick(120);assert.equal(scene.sprites[1].speech,'إجابة ثانية');
});
test('إيقاف الكل يلغي السؤال ولا يقبل إجابة متأخرة',()=>{
 const scene=createMotionScene([{blocks:[{op:'flag'},{op:'ask',text:'انتظر'},{op:'move',n:10}]},{blocks:[{op:'flag'},{op:'wait',n:1},{op:'stopAll'}]}]);
 scene.tick(0);const q=scene.pending();scene.tick(1100);assert.equal(scene.pending(),null);assert.equal(scene.respond(q.id,'نعم',1200),false);assert.equal(scene.sprites[0].x,0);
});
test('حدث المسافة يبدأ المقطع المحدد دون تشغيل العلم',()=>{
 const actor={blocks:[{op:'flag'},{op:'move',n:50},{op:'key',key:' '},{op:'move',n:20}]};
 const scene=createMotionScene([actor],{event:'key',message:' '});scene.tick(0);assert.equal(scene.sprites[0].x,20);
 scene.tick(1000);scene.key(' ',1100);scene.tick(1100);assert.equal(scene.sprites[0].x,40);
});
test('نقر الكائن بعد خمول المقاطع يبقى فعالًا ويستهدف الكائن المختار',()=>{
 const actors=[0,1].map(()=>({blocks:[{op:'clicked'},{op:'move',n:10}]}));
 const scene=createMotionScene(actors,{event:'clicked',actorIndex:1});scene.tick(0);assert.deepEqual(scene.sprites.map(a=>a.x),[0,10]);
 scene.tick(1000);scene.click(0,1100);scene.tick(1100);assert.deepEqual(scene.sprites.map(a=>a.x),[10,10]);
});
