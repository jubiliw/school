import test from 'node:test';
import assert from 'node:assert/strict';
import {tasks,initial,grade} from './model.mjs';
import {run} from './runtime.mjs';
const flag={op:'flag'},down={op:'down'},up={op:'up'};
const move=n=>({op:'move',n}),turn=(n,op='cw')=>({op,n}),say=(text,seconds=2)=>({op:'say',text,seconds}),sound=sound=>({op:'sound',sound}),repeat=(n,...body)=>({op:'repeat',n,body});
const balloon=costume=>({costume,blocks:[{op:'clicked'},{op:'ask',text:'ما لوني؟'},{op:'reply',prefix:'لوني ',suffix:'',seconds:3}]});
const ball=costume=>({costume,blocks:[flag,{op:'forever',body:[move(10),{op:'edge'}]},{op:'clicked'},{op:'stopOther'},say('لقد حصلت على الكرة')]});
function classificationExample(labels,count=false){
 const model=labels.map((label,i)=>({label,center:Array(48).fill(i*200)}));
 const examples=model.map((c,i)=>({expected:c.label,vector:Array(48).fill(i*200+5)}));
 const blocks=[flag,{op:'classifyImages'}];
 for(const label of labels){blocks.push({op:'classBucket',label});if(count)blocks.push({op:'classCount',label});}
 return {imageModel:{format:'maamel-image-model-1',model,examples},blocks};
}
const examples={
 'session-countdown':[{op:'setVar',name:'time',operand:'30'},{op:'setVar',name:'points',operand:'5'},repeat(30,{op:'wait',n:1},{op:'changeVar',name:'time',operand:'-1'}),{op:'stopAll'},flag,{op:'untilVar',name:'points',value:0,body:[]},{op:'stopAll'}],
 'blue-dots':[{op:'color',n:60},repeat(4,down,up,move(30))],
 'red-markers':[{op:'color',n:0},repeat(4,{op:'size',n:5},down,up,{op:'size',n:1},down,move(30),up)],
 'corner-prints':[{op:'color',n:60},down,repeat(4,{op:'stamp'},move(80),turn(90))],
 'rainbow-ring':[down,repeat(36,move(10),turn(10),{op:'colorBy',n:10})],
 'purple-curve':[{op:'color',n:76},down,repeat(36,move(10),turn(10),{op:'sizeBy',n:1})],
 'dashed-line':{x:-200,blocks:[flag,repeat(10,down,move(20),up,move(20))]},
 'color-line':[down,{op:'color',n:0},repeat(10,move(20),{op:'colorBy',n:10})],
 'width-line':{x:-200,blocks:[flag,down,{op:'size',n:1},repeat(5,move(80),{op:'sizeBy',n:10})]},
 'stamp-row':[{op:'erase'},repeat(20,move(10),{op:'stamp'})],
 'stamp-triangle':[down,repeat(3,{op:'stamp'},move(200),turn(120))],
 'pen-stairs':{x:-200,y:-140,blocks:[flag,down,{op:'color',n:50},repeat(5,move(40),turn(90),move(40),turn(90,'ccw'))]},
 'count-transport':classificationExample(['Cars','Planes'],true),
 'ship-train':classificationExample(['Ships','Trains']),
 'sort-wildlife':classificationExample(['صقر','ثعلب']),
 'until-space':[{op:'untilKey',key:' ',body:[move(10)]}],
 'until-s':[{op:'untilKey',key:'s',body:[move(10)]}],
 'turn-until-key':[{op:'untilKey',key:'any',body:[turn(30)]}],
 'dive-catch':{title:'غوص',scene:'sea',costume:'diver',blocks:[flag,{op:'setVar',name:'points',operand:'0'},{op:'forever',body:[['key-blue',1],['fish',-1],['jelly',-1]].map(([target,delta])=>({op:'ifTouch',target,body:[{op:'changeVar',name:'points',operand:String(delta)}]}))},...[['ArrowUp','changeY',10],['ArrowDown','changeY',-10],['ArrowRight','changeX',10],['ArrowLeft','changeX',-10]].flatMap(([key,op,n])=>[{op:'key',key},{op,n}])],others:['key-blue','fish','jelly'].map(costume=>({costume,blocks:[flag,{op:'forever',body:[{op:'changeX',n:-3},{op:'nextCostume'}]}]}))},
 'rocket-points':{costume:'rocket-a',others:['star','cloud-a','building-a'].map(costume=>({costume,blocks:[]})),blocks:[flag,{op:'setVar',name:'points',operand:'5'},{op:'untilVar',name:'points',value:0,body:[{op:'ifTouch',target:'star',body:[{op:'changeVar',name:'points',operand:'1'}]},{op:'ifCondition',operator:'or',left:'touch:cloud-a',right:'touch:building-a',body:[{op:'changeVar',name:'points',operand:'-1'}]}]},{op:'stopAll'}]},
 'rocket-arrows':{costume:'rocket-a',blocks:[{op:'key',key:'ArrowUp'},{op:'changeY',n:10},{op:'costume',costume:'rocket-a'},{op:'key',key:'ArrowDown'},{op:'changeY',n:-10},{op:'costume',costume:'rocket-b'}]},
 'city-scroll':{scene:'blue-sky',blocks:[],others:[['cloud',120,115,-5],['building',-40,125,-4]].map(([kind,y,n,delta])=>({costume:kind+'-a',blocks:[flag,{op:'setY',n:y},{op:'forever',body:[{op:'setX',n:250},{op:'nextCostume'},repeat(n,{op:'changeX',n:delta})]}]}))},
 'wait-pointer':[{op:'waitCondition',operator:'one',left:'pointer'},{op:'costume',costume:'slate'},move(30)],
 'two-keys-stamp':[{op:'waitCondition',left:' ',operator:'and',right:'ArrowRight'},repeat(5,{op:'stamp'},move(45))],
 'instant-origin':[{op:'goRandom'},{op:'wait',n:1},{op:'gotoXY',x:0,y:0}],
 'glide-origin':[{op:'goRandom'},{op:'wait',n:1},{op:'glideXY',x:0,y:0,seconds:1}],
 'place-sports':{costume:'basketBall',blocks:[flag,{op:'gotoXY',x:-50,y:-20}],others:[{costume:'baseball',blocks:[flag,{op:'gotoXY',x:-80,y:-20}]}]},
 'choose-turn':[{op:'ask',text:'إلى أين؟'},{op:'ifElseText',text:'يمين',body:[{op:'untilKey',key:'m',body:[turn(15)]}],otherwise:[{op:'untilKey',key:'w',body:[turn(15,'ccw')]}]}],
 'football-to-edge':{scene:'football',costume:'ben-a',x:-120,blocks:[flag,{op:'untilCondition',operator:'one',left:'sprite',body:[move(5)]}],others:[{costume:'soccer',x:0,blocks:[flag,{op:'waitCondition',operator:'one',left:'sprite'},{op:'untilCondition',operator:'one',left:'edge',body:[move(10)]}]}]},
 'walk-until-click':{blocks:[flag,say('مرحبًا'),{op:'ask',text:'هل تريد أن أمشي؟'},{op:'ifTextAnswer',text:'نعم',body:[{op:'untilCondition',operator:'one',left:'mouse-down',body:[move(2)]}]}],plan:{steps:'ألق التحية\nاسأل المستخدم\nكرر المشي'}},
 'larger-number':[{op:'ask',text:'الأول؟'},{op:'setVar',name:'x',operand:'الإجابة'},{op:'ask',text:'الثاني؟'},{op:'setVar',name:'y',operand:'الإجابة'},{op:'compareValues',comparison:'gt',left:'x',right:'y',body:[{op:'sayVar',name:'x'}],otherwise:[{op:'sayVar',name:'y'}]}],
 'food-total':{blocks:[flag,{op:'setVar',name:'total',operand:'0'},...['الحليب','الشوفان','العصير','البيض'].flatMap(text=>[{op:'ask',text},{op:'changeVar',name:'total',operand:'الإجابة'}]),{op:'sayVar',name:'total'}],plan:{steps:'أدخل الأسعار\nخزن الإجابات\nاجمع الأسعار\nاعرض الإجمالي'}},
 'rain-umbrella':{blocks:[flag,{op:'ask',text:'هل تمطر السماء؟'},{op:'ifElseText',text:'نعم',body:[{op:'say',text:'افتح المظلة'}],otherwise:[{op:'say',text:'ضع المظلة في حقيبتك'}]}],plan:{steps:'اسأل المستخدم\nتحقق من الجواب\nاعرض القرار'}},
 'bird-obstacles':{costume:'flying-bird',blocks:[flag,{op:'setVar',name:'points',operand:'5'},{op:'forever',body:['tree-obstacle','blueBalloon'].map(target=>({op:'ifTouch',target,body:[{op:'changeVar',name:'points',operand:'-1'}]}))},{op:'key',key:'ArrowUp'},{op:'changeY',n:10},{op:'key',key:'ArrowDown'},{op:'changeY',n:-10}],others:['tree-obstacle','blueBalloon'].map(costume=>({costume,blocks:[]}))},
 'license-age':{blocks:[flag,{op:'ask',text:'كم عمرك؟'},{op:'setVar',name:'age',operand:'الإجابة'},{op:'compareValues',left:'age',comparison:'gte',right:'18',body:[{op:'say',text:'يمكنك التقدم بطلب للحصول على رخصة قيادة السيارة',secs:2}],otherwise:[]}]},
 'age-from-years':{plan:{steps:'اطلب سنة الميلاد\nاطلب السنة الحالية\nاطرح سنة الميلاد'},blocks:[flag,{op:'ask',text:'سنة ميلادك؟'},{op:'setVar',name:'birth',operand:'الإجابة'},{op:'ask',text:'السنة الحالية؟'},{op:'calculate',name:'age',operator:'-',left:'الإجابة',right:'birth'},{op:'sayVar',name:'age'}]},
 'random-coordinate-log':{plan:{steps:'-100، 20\n30، -50\n0، 80'},blocks:[flag,{op:'goRandom'},{op:'sayPosition',axis:'x',seconds:2},{op:'sayPosition',axis:'y',seconds:2}]},
 'touch-either-ball':{costume:'orange',blocks:[flag,{op:'forever',body:[{op:'goRandom'},{op:'ifElseCondition',left:'touch:baseball',operator:'or',right:'touch:basketBall',body:[say('ألمس الكرة')],otherwise:[say('قريبة جدًا')]}]}],others:[{costume:'baseball',blocks:[]},{costume:'basketBall',blocks:[]}]},
 'key-color-lines':{blocks:[flag,{op:'erase'},...[['r',100,0],['b',-100,60]].flatMap(([key,n,color])=>[{op:'key',key},up,{op:'gotoXY',x:0,y:0},down,{op:'color',n:color},{op:'glideXY',x:n,y:n,seconds:1}])]},
 'water-decision':{scene:'drawing',drawing:{fill:'#398a41',circles:[{color:'#6578ba',x:30,y:-80,radius:45}]},blocks:[flag,{op:'goRandom'},{op:'ifColorElse',color:'#6578ba',body:[say('وجدت ماء')],otherwise:[say('لم أجد ماء')]}]},
 'egg-counter':{scene:'hen-maze',costume:'hen-c',blocks:[flag,{op:'setVar',name:'counter',operand:'0'}],others:[{costume:'bowl',blocks:[]},...[0,40,80,120].map(x=>({costume:'egg',x,y:0,blocks:[flag,{op:'show'},{op:'forever',body:[{op:'ifTouch',target:'hen-c',body:[{op:'changeVar',name:'counter',operand:'1'},{op:'hide'}]}]}]}))]},
 'arithmetic-seven':[['-',8,6],['*',3,7],['/',8,2],['/',9,3],['+',5,4],['+','r',4],['*',2,9],['-','r',3],['/',8,4],['+','r',7]].map(([operator,left,right])=>({op:'calculate',name:'r',operator,left:String(left),right:String(right)})),
 'compare-loop':[{op:'setVar',name:'x',operand:'3'},{op:'setVar',name:'y',operand:'0'},{op:'untilComparison',left:'3',comparison:'lt',right:'y',body:[{op:'changeVar',name:'x',operand:'1'},{op:'changeVar',name:'y',operand:'2'}]}],
 'sum-inputs':[{op:'ask',text:'العدد الأول؟'},{op:'setVar',name:'x',operand:'الإجابة'},{op:'ask',text:'العدد الثاني؟'},{op:'setVar',name:'y',operand:'الإجابة'},{op:'calculate',name:'sum',operator:'+',left:'x',right:'y'},{op:'sayVar',name:'sum'}],
 'baseball-catch':{costume:'baseball',x:-100,blocks:[{op:'key',key:' '},move(200),{op:'ifTouch',target:'glove',body:[{op:'costume',costume:'ball-a'}]}],others:[{costume:'glove',x:100,blocks:[]}]},
 'basketball-loop':{costume:'basketBall',blocks:[flag,{op:'forever',body:[move(10),turn(15),{op:'edge'}]}]},
 'favorite-balloon':{plan:{steps:'اطلب اللون المفضل\nللأزرق اختر المظهر الأزرق\nللأصفر اعرض المظهر الأصفر\nللبنفسجي اختر المظهر البنفسجي',nodes:[],edges:[]},costume:'blueBalloon',blocks:[{op:'clicked'},{op:'ask',text:'ما لونك المفضل؟'},...[['أزرق','blueBalloon'],['أصفر','yellowBalloon'],['بنفسجي','purpleBalloon']].map(([text,costume])=>({op:'ifTextAnswer',text,body:[{op:'costume',costume},say('لوني '+text,4)]}))]},
 'cat-mouse':{scene:'rays',costume:'cat2',x:-100,blocks:[flag,say('أهلًا',1),{op:'broadcastWait',message:'حوار'},{op:'broadcast',message:'لعب'},{op:'forever',body:[move(4),{op:'edge'}]}],others:[
 {costume:'mouse1',blocks:[{op:'receive',message:'حوار'},say('لنبدأ',1),{op:'receive',message:'لعب'},{op:'forever',body:[{op:'ifTouch',target:'sprite',body:[{op:'stopAll'}]}]},...[[90,'ArrowRight'],[-90,'ArrowLeft'],[0,'ArrowUp'],[180,'ArrowDown']].flatMap(([direction,key])=>[{op:'key',key},{op:'point',direction},move(10)])]},
 ...[-60,60].map(y=>({costume:'greenButton',y,blocks:[{op:'receive',message:'لعب'},{op:'forever',body:[turn(15),{op:'wait',n:.1}]}]}))]},
 'soccer-kick':{title:'لعبة كرة القدم',scene:'football',costume:'ben-a',x:-120,blocks:[flag,{op:'repeat',n:10,body:[move(10),{op:'ifTouch',target:'soccer',body:[{op:'costume',costume:'ben-b'},say('سجلت هدفًا')]}]}],others:[{costume:'soccer',x:0,blocks:[flag,{op:'forever',body:[{op:'ifTouch',target:'sprite',body:[move(10)]}]}]}]},
 'giga-talk':{title:'الكائن Giga يتكلم',scene:'space',costume:'giga-a',blocks:[flag,{op:'forever',body:[{op:'ifTouch',target:'pointer',body:[say('مرحبًا، اسمي Giga')]}]},flag,{op:'forever',body:[{op:'ifTouch',target:'pointer',body:[{op:'costume',costume:'giga-b'},{op:'wait',n:.3},{op:'costume',costume:'giga-a'},{op:'wait',n:.3}]}]}]},
 ...Object.fromEntries([
  ['touch-balloon',{op:'ifTouch',target:'blueBalloon'}],
  ['touch-balloon-color',{op:'ifColor',color:'#279bd2'}],
  ['touch-balloon-pair',{op:'ifColorPair',source:'#e69256',color:'#279bd2'}]
 ].map(([id,condition])=>[id,{blocks:[flag,{op:'forever',body:[move(5),{...condition,body:[say('لقد لمسته')]}]}],others:[{costume:'blueBalloon',x:90,blocks:[]}]}])),
 ...Object.fromEntries(['color-bottles','color-bottles-pair'].map(id=>[id,{
  title:'لعبة الألوان',scene:'light',blocks:[flag,{op:'forever',body:[move(5),{op:'nextCostume'}]},flag,{op:'forever',body:
   [['#70c657','أخضر'],['#459bc9','أزرق'],['#7653aa','بنفسجي']].map(([color,text])=>({op:id==='color-bottles'?'ifColor':'ifColorPair',color,source:'#e69256',body:[say(text)]}))}],
  others:['greenBottle','blueBottle','purpleBottle'].map(costume=>({costume,blocks:[]}))
 }])),
 'gobo-talk':{costume:'gobo-a',blocks:[flag,say('حاول الإمساك بي'),repeat(2,{op:'costume',costume:'gobo-b'},{op:'wait',n:.3},{op:'costume',costume:'gobo-c'},{op:'wait',n:.3}),{op:'costume',costume:'gobo-a'}]},
 'gobo-follow':{costume:'gobo-a',blocks:[flag,say('المسني بالمؤشر واسحبني'),{op:'forever',body:[{op:'ifTouch',target:'pointer',body:[{op:'goPointer'}]}]}]},
 'pointer-dodge':{costume:'gobo-a',scene:'tunnel',blocks:[flag,{op:'forever',body:[{op:'ifTouch',target:'pointer',body:[{op:'goRandom'}]}]}]},
 'city-dialog':{costume:'pico',scene:'night-city',blocks:[flag,move(10),say('مرحبا'),{op:'broadcast',message:'سؤال'},{op:'receive',message:'جواب'},say('شكرا')],others:[{costume:'nano',blocks:[{op:'receive',message:'سؤال'},say('أهلا'),{op:'broadcast',message:'جواب'}]}]},
 'space-dialog':{costume:'pico',scene:'spaceship',blocks:[flag,say('مرحبًا'),{op:'broadcastWait',message:'ابدأ'}],others:[{costume:'nano',blocks:[{op:'receive',message:'ابدأ'},say('أهلًا')]}]},
 'catch-balls':{...ball('beachBall'),others:[ball('baseball'),ball('basketBall')]},
 'arrow-cat':{plan:{steps:'اضغط السهم الأعلى\nحرك القطة للأعلى\nاضغط السهم الأسفل\nحرك القطة للأسفل',nodes:[{id:1,kind:'terminal',text:'السهم الأعلى'},{id:2,kind:'process',text:'تحرك للأعلى'},{id:3,kind:'terminal',text:'السهم الأسفل'},{id:4,kind:'process',text:'تحرك للأسفل'}],edges:[{from:1,to:2,label:''},{from:3,to:4,label:''}]},blocks:[['ArrowUp',0,'أعلى'],['ArrowDown',180,'أسفل'],['ArrowRight',90,'يمين'],['ArrowLeft',-90,'يسار']].flatMap(([key,direction,text])=>[{op:'key',key},{op:'point',direction},move(10),say(text)])},
 'balloon-colors':{scene:'light',...balloon('blueBalloon'),others:[balloon('yellowBalloon'),balloon('purpleBalloon')]},
 'age-dialog':{plan:{steps:'اسأل عن العمر\nاعرض إجابة المستخدم',nodes:[],edges:[]},blocks:[{op:'clicked'},{op:'ask',text:'كم عمرك؟'},{op:'reply',prefix:'عمرك ',suffix:' سنة'}]},
 'exam-result':{plan:{steps:'اقرأ الدرجة\nقارن مع خمسين\nاعرض نتيجة الاختبار',nodes:[],edges:[]},blocks:[flag,{op:'ask',text:'كم درجتك؟'},...['lt','eq','gt'].map(comparison=>({op:'ifAnswer',comparison,value:50,body:[say(comparison==='lt'?'راسب':'ناجح')]}))]},
 aquarium:{scene:'sea',costume:'fish',blocks:[flag,move(12)],others:[{costume:'jelly',blocks:[flag,turn(90),move(25)]},{costume:'puffer',blocks:[flag,repeat(3,move(10))]}]},
 'class-presentation-plan':{plan:{steps:'اختر الموضوع\nجهز الشرائح\nراجع العرض',nodes:[],edges:[]}},
 'feeding-hen':{scene:'farm',blocks:[flag,repeat(10,{op:'costume',costume:'hen-c'},{op:'wait',n:.3},{op:'costume',costume:'hen-d'},{op:'wait',n:.3})]},
 'red-triangle-center':[{op:'color',n:0},down,repeat(3,move(100),turn(120)),up,turn(30),move(55),sound('cat')],
 'edge-count':[repeat(47,move(5))],
 'farm-scene':{title:'مزرعتي',scene:'farm'},
 'fix-square':[repeat(4,move(100),{op:'wait',n:1},turn(90),{op:'wait',n:1})],
 space:{title:'الفضاء',scene:'space'},football:{title:'كرة القدم',scene:'football',x:-140},
 speak:[say('مرحبًا بكم في سكراتش',5)],bird:[move(30),say('لنستمع لصوت العصفور'),sound('bird')],greet:[say('السلام عليكم'),move(30)],turn:[turn(40),say('أنا أستدير')],picnic:[say('لنقم بنزهة'),sound('door'),move(200)],loop:[repeat(10,move(5))],
 walk:{title:'قطة تمشي',scene:'grass',x:-150,blocks:[flag,repeat(5,move(10),say('مرحبًا'))]},turns:{title:'كيفية الاستدارة',blocks:[flag,repeat(6,say('سأستدير إلى اليمين'),turn(15),say('سأستدير إلى اليسار'),turn(15,'ccw'))]},
 line:[down,move(150)],square:[down,repeat(4,move(100),turn(90))],triangle:[down,repeat(3,move(100),turn(120))],
 circle:[down,repeat(36,move(10),turn(10))],dashed:[{op:'color',n:16},repeat(3,repeat(4,down,move(10),up,move(10)),turn(120))],
 'review-dashes':{x:-170,blocks:[flag,{op:'erase'},{op:'size',n:2},{op:'color',n:77},repeat(5,down,move(30),up,move(30))]},
 basketball:{scene:'basketball',blocks:[flag,repeat(10,down,move(10),sound('bounce'),up,move(10))]}
};
for(const task of tasks)test('Scratch textbook p'+task.page+' '+task.id,()=>{const model=examples[task.id];const s={...initial(),...(Array.isArray(model)?{blocks:[flag,...model]}:model)};assert.equal(grade(JSON.parse(JSON.stringify(s)),task.id).score,100);assert.ok(grade(initial(),task.id).score<100);});
test('ordered behaviour, partial feedback and ignoring forged trace',()=>{
 const s={...initial(),blocks:[flag,move(30),say('السلام عليكم')],score:100};assert.equal(grade(s,'greet').score,67);
 assert.equal(grade({blocks:[move(30)],trace:[]},'greet').score,0);assert.equal(grade({...initial(),blocks:[flag,repeat(100,repeat(100,move(1)))]},'square').score,0);
});
test('pen states, nested loop, stamps, clear, width and turn direction',()=>{
 const r=run({...initial(),blocks:[flag,down,move(20),{op:'erase'},turn(90,'ccw'),{op:'size',n:4},{op:'color',n:30},move(20),{op:'stamp'}]},'scratch');assert.equal(r.valid,true);assert.equal(r.stamps.length,1);assert.equal(r.segments.length,1);assert.equal(r.segments[0].color,30);assert.equal(r.segments[0].width,4);assert.equal(Math.round(r.y),-20);
});
test('different start positions and wait retained in playback',()=>{
 const r=run({...initial(),x:-45,blocks:[flag,{op:'wait',n:2},move(30)]},'scratch');assert.equal(r.frames[0].startTime,2000);assert.equal(r.x,-15);
});

test('تستمر الكرة الأخرى بعد الصيد ويعود اتجاه الحركة عند الحافة',async()=>{
 const {createMotionScene}=await import('./continuous.mjs');
 const scene=createMotionScene([{...ball('basketBall'),x:220},{...ball('baseball'),x:-100}]);
 scene.tick(0);scene.tick(160);scene.tick(320);
 assert.ok(scene.sprites[0].angle===180||scene.sprites[0].angle===-180);
 scene.click(0,321);scene.tick(321);
 const [first,second]=scene.sprites.map(s=>s.x);scene.tick(1000);
 assert.equal(scene.sprites[0].x,first);assert.notEqual(scene.sprites[1].x,second);
});
test('لا يتابع المرسل قبل انتهاء مقطع المستقبِل عند البث والانتظار',async()=>{
 const {createMotionScene}=await import('./continuous.mjs');
 const scene=createMotionScene([{blocks:[flag,{op:'broadcastWait',message:'دورك'},say('انتهى')]},{blocks:[{op:'receive',message:'دورك'},say('أجيب',1)]}]);
 scene.tick(0);scene.tick(500);assert.equal(scene.sprites[0].speech,'');assert.equal(scene.sprites[1].speech,'أجيب');
 scene.tick(1000);scene.tick(1016);assert.equal(scene.sprites[0].speech,'انتهى');
});

test('مقارنة الإجابة النصية تنتظر الإدخال ولا تنفذ فرعًا مختلفًا',()=>{
 const state=examples['favorite-balloon'];
 assert.ok(run(state,'scratch',[],'clicked').pending);
 for(const text of ['أزرق','أصفر','بنفسجي']){const r=run(state,'scratch',[text],'clicked');assert.equal(r.trace.filter(e=>e.op==='costume').length,1);assert.equal(r.trace.filter(e=>e.op==='say').length,1);assert.equal(r.time,4000);}
 assert.equal(run(state,'scratch',['أخضر'],'clicked').trace.filter(e=>e.op==='say').length,0);
});

test('مشروع المطاردة يفقد درجاته دون إيقاف أو ارتداد',()=>{
 const original=examples['cat-mouse'];
 for(const op of ['stopAll','edge']){const changed=JSON.parse(JSON.stringify(original));const remove=list=>list.filter(b=>b.op!==op).map(b=>({...b,...(b.body?{body:remove(b.body)}:{})}));for(const a of [changed,...changed.others])a.blocks=remove(a.blocks);assert.ok(grade(changed,'cat-mouse').score<100);}
});

test('the supplied square debugging exercise starts with the turn outside the loop',()=>{assert.ok(grade(initial('fix-square'),'fix-square').score<100);});

test('extra steps at the right edge are distinguishable from first arrival',()=>{assert.ok(grade({...initial(),blocks:[flag,repeat(48,move(5))]},'edge-count').score<100);});

test('program alone earns partial credit for exercises with a written algorithm',()=>{
 for(const id of ['age-dialog','exam-result','arrow-cat']){
  const {plan,...program}=examples[id];
  const partial=grade(program,id).score;
  assert.ok(partial>0 && partial<100);
 }
 const arrows=structuredClone(examples['arrow-cat']);
 arrows.plan.edges=[];
 assert.ok(grade(arrows,'arrow-cat').score<100);
});

test('تمييز ملامسة الكائن عن ملامسة اللونين وترتيب اللونين',()=>{
 const pair=structuredClone(examples['touch-balloon-pair']);
 assert.ok(grade(examples['touch-balloon'],'touch-balloon-pair').score<100);
 const sensor=pair.blocks[1].body[1];
 [sensor.source,sensor.color]=[sensor.color,sensor.source];
 assert.ok(grade(pair,'touch-balloon-pair').score<100);
});

test('يفقد برنامج كرة السلة معيار الارتداد إذا استمر بالدوران فقط',()=>{
 const project=structuredClone(examples['basketball-loop']);
 project.blocks[1].body.pop();
 assert.ok(grade(project,'basketball-loop').score<100);
});
