import {compilePython} from './python.mjs';
import {result} from '../office-common/model.mjs';
import {numberValue,validName} from '../vex/values.mjs';
function expressionValue(value,lookup){
 const parts=/^([^<>=!]+)(<=|>=|==|!=|<|>)([^<>=!]+)$/.exec(String(value));
 if(!parts)return numberValue(value,lookup);
 const a=numberValue(parts[1],lookup),b=numberValue(parts[3],lookup);
 return {'<':a<b,'>':a>b,'==':a===b,'!=':a!==b,'<=':a<=b,'>=':a>=b}[parts[2]];
}
export const coordinateHints=new Set([0,19,21]);
export const coordinatePair=index=>(index%5)+','+Math.floor(index/5);
export const tasks=[
 ['led-coordinates',466,'إحداثيات مصابيح اللوحة','افتح شبكة إحداثيات LED. اكتب في كل خانة زوج الإحداثيات (x,y)، مستعينًا بالأمثلة الثلاثة. يبدأ العد من الصفر في الزاوية العليا اليسرى.'],
 ['three-button-arithmetic',466,'حساب التعبير عند ضغط الزر','عيّن x إلى 12 وy إلى 8 عند البدء. اعرض x+y بالزر A، و18+x*y بالزر B، ومربع ناتج قسمة x على y عند الضغط على الزرين معًا.'],
 ['led-move-right',436,'تحريك نقطة على شبكة LED','أنشئ الكائن player في الوسط عند (2،2). حرّكه خانة واحدة يمينًا في كل مرة تضغط فيها الزر B. جرّب الضغط ثلاث مرات ولاحظ الحد الأيمن للشاشة.'],
 ['exam-category',450,'تصنيف درجة الاختبار','استخدم مدخل المحاكاة N لدرجة بين 0 و100. عند ضغط A اعرض ممتاز من 90، وجيد من 75، ومقبول من 50، وغير مجتاز لما دون ذلك. اختبر عند الحدود.'],
 ['boolean-display',449,'عرض نتائج المقارنة','أنشئ المتغير a من مقارنة 5 > 7 والمتغير b من 8 <= 8. احسب c من مقارنة a == b. اعرض المتغيرات الثلاثة بالترتيب كنصوص على اللوحة.'],
 ['lift-capacity',453,'حمولة ثلاثة ركاب','عيّن capacity وa وb وc عند البدء إلى 200 و60 و75 و65. عند ضغط A احسب المجموع في total. اعرض OK عندما يكون ضمن السعة، وOVER عند تجاوزها. اختبر عند الحد نفسه.'],
 ['arithmetic-order',436,'أولوية العمليات على اللوحة','اعرض نتائج التعبيرات الثلاثة في جدول ص436 بالتتابع عند بدء التشغيل. اكتب العمليات نفسها واستخدم الأقواس كما في الجدول.'],
 ["three-button-display", 421, "قراءة أحداث أزرار اللوحة", "برمج أحداث ص421 ثم اختبر كل زر. يعرض A كلمة Left وB كلمة Right، ويعرض ضغطهما معًا الوجه السعيد."],
 ["shake-face", 423, "مستشعر الاهتزاز", "اعرض الوجه السعيد عند البدء ثم اعرض الوجه الحائر عند هز اللوحة. استخدم زر محاكاة الاهتزاز للاختبار."],
 ["decrement-button", 423, "الإنقاص بالزر B", "عيّن N إلى 5 عند البدء. عند كل ضغطة على B أنقصه بواحد ثم اعرض قيمته الجديدة."],
 ["button-messages", 424, "رسائل الضغط المفرد والمزدوج", "اعرض Left عند ضغط A وRight عند ضغط B. عند الضغط على الزرين معًا اعرض A+B."],
 ['number-sign',450,'اختبار إشارة عدد','عيّن N إلى 12 عند البدء. عند ضغط A اختبر إشارة N واعرض positive number للقيمة الموجبة وnegative number للسالبة وzero للصفر. جرّب القيم الثلاث.'],
 ['welcome',422,'رسالة الترحيب والقلب','اعرض Hello KSA عند بدء التشغيل، ثم أظهر أيقونة القلب.'],
 ['duck',439,'صوت البطة','أظهر البطة باستمرار، وعند الضغط على B اعرض Quack.'],
 ['button-face',451,'مشاعر اللوحة','اعرض الوجه السعيد أثناء الضغط على A والوجه الحائر عند تركه.'],
 ['temperature',452,'درجة حرارة البيئة','اعرض hot weather إذا بلغت الحرارة 30 فأكثر، وcold weather عند 20 فأقل، وgood temperature بينهما.'],
 ['squares',454,'مربعات الأرقام','استخدم A لزيادة N وB لإنقاصه. عند الضغط على A+B اعرض مربعات الأرقام من 1 إلى N.']
].map(([id,page,title,instructions])=>({id,page,title,instructions}));
export const initial=()=>({scripts:{start:[],tick:[],A:[],B:[],AB:[],shake:[]}});
export const icons={heart:'0101011111111110111000100',duck:'0110001110111000111100110',happy:'0000001010000001000101110',confused:'0000001010000000110010010'};
export const board=()=>({n:0,temperature:24,key:'',screen:null});
export function execute(project,device,event){
 const script=project?.scripts?.[event];if(!Array.isArray(script))return [];
 const frames=[],stack=[];let active=true,steps=0;
 for(let i=0;i<script.length&&i<160;i++){
  if(++steps>4000)throw Error('تجاوز البرنامج حد التكرار');
  const b=script[i];if(!b)continue;
  const value=Number(b.value)||0;
  const lookup=name=>{const n=name==='N'?device.n:device.variables?.get(name);return typeof n==='boolean'?Number(n):n;};
  if(b.op==='ifExpression'){
   let pass=false;
   if(active){
    const parts=/^([^<>=!]+)(<=|>=|==|!=|<|>)([^<>=!]+)$/.exec(String(b.value));
    if(!parts)throw Error('اكتب مقارنة عددية بين تعبيرين');
    pass=expressionValue(b.value,lookup);
   }
   stack.push({kind:'if',outer:active,pass});active=active&&pass;
  }else if(['ifN','ifTemp','ifKey'].includes(b.op)){
   const reading=b.op==='ifN'?device.n:device.temperature;
   const pass=b.op==='ifKey'?device.key===b.value: b.compare==='lt'?reading<value:b.compare==='le'?reading<=value:b.compare==='gt'?reading>value:reading>=value;
   stack.push({kind:'if',outer:active,pass});active=active&&pass;
  }else if(b.op==='else'){
   const f=stack.at(-1);if(f?.kind!=='if'||f.other)throw Error('راجع موضع وإلا');f.other=true;active=f.outer&&!f.pass;
  }else if(b.op==='loop'){
   stack.push({kind:'loop',outer:active,index:1,max:Math.min(100,Math.floor(device.n)),start:i});active=active&&device.n>=1;
  }else if(b.op==='end'){
   const f=stack.at(-1);if(!f)throw Error('نهاية بلا شرط أو تكرار');
   if(f.kind==='loop'&&active&&++f.index<=f.max){i=f.start;continue;}stack.pop();active=f.outer;
  }else if(active){
   if(b.op==='spriteCreate'||b.op==='spriteMove'){
    if(!validName(b.name))throw Error('أدخل اسمًا للكائن');
    device.sprites??=new Map();
    if(b.op==='spriteCreate'){
     const coords=String(b.value).split(/[,،]/).map(v=>numberValue(v,lookup));
     if(coords.length!==2||coords.some(n=>!Number.isInteger(n)||n<0||n>4))throw Error('أدخل إحداثيين صحيحين من 0 إلى 4');
     device.sprites.set(b.name,coords);
    }else{
     const pos=device.sprites.get(b.name),n=numberValue(b.value,lookup);
     if(!pos||!Number.isInteger(n))throw Error('أنشئ الكائن أولًا وأدخل عدد خطوات صحيحًا');
     pos[0]=Math.max(0,Math.min(4,pos[0]+n));
    }
    device.screen={pixels:[...device.sprites.values()].map(([x,y])=>5*y+x)};
    frames.push(device.screen);
   }
   if(b.op==='assign'){
    if(!validName(b.name))throw Error('أدخل اسم متغير صالحًا');
    const n=expressionValue(b.value,lookup);
    if(b.name==='N')device.n=n;
    else{device.variables??=new Map();device.variables.set(b.name,n);}
   }
   if(b.op==='set')device.n=value;
   if(b.op==='add')device.n+=value;
   let screen=null;
   if(b.op==='text')screen={text:String(b.value||'').slice(0,100)};
   if(b.op==='icon'&&Object.hasOwn(icons,b.value))screen={icon:b.value};
   if(b.op==='showVariable'){
    const v=b.value==='N'?device.n:device.variables?.get(b.value);
    if(v===undefined)throw Error('متغير غير معرّف');
    screen={text:typeof v==='boolean'?(v?'True':'False'):String(v)};
   }
   if(b.op==='showExpression')screen={text:String(numberValue(b.value,lookup))};
   if(b.op==='number')screen={text:String(device.n)};
   if(b.op==='square'){const f=stack.findLast(f=>f.kind==='loop');if(!f)throw Error('ضع مربع العداد داخل التكرار');screen={text:String(f.index*f.index)};}
   if(screen){device.screen=screen;frames.push(screen);}
  }
 }
 if(stack.length)throw Error('أضف نهاية للشرط أو التكرار');
 return frames;
}
export function grade(project,id){
 try{
 if(id==='led-coordinates'){
  const checks=[];
  for(let index=0;index<25;index++){
   if(coordinateHints.has(index))continue;
   const raw=String(project?.coordinates?.[index]??'').trim();
   const normalized=raw.replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-1632)).replace(/،/g,',').replace(/\s/g,'').replace(/^\((.*)\)$/,'$1');
   checks.push([normalized===coordinatePair(index),'الصف '+(Math.floor(index/5)+1)+'، العمود '+(index%5+1)]);
  }
  return result(checks);
 }
 if(project?.mode==='python')project=compilePython(project.python);
 const d=board(),run=e=>execute(project,d,e),last=()=>d.screen||{},start=run('start');let checks=[];
 if(id==='three-button-arithmetic'){
  checks.push([d.variables?.get('x')===12&&d.variables?.get('y')===8,'تهيئة المتغيرين عند البدء']);
  for(const [x,y] of [[12,8],[6,3]]){
   for(const [event,expected] of [['A',x+y],['B',18+x*y],['AB',(x/y)**2]]){
    const sim=board();execute(project,sim,'start');
    if(x!==12){sim.variables??=new Map();sim.variables.set('x',x);sim.variables.set('y',y);}
    const frames=execute(project,sim,event);
    checks.push([frames.length===1&&frames[0].text===String(expected),'الزر '+event+' عند x='+x+' وy='+y]);
   }
  }
 }
 if(id==='led-move-right'){
  checks.push([d.sprites?.get('player')?.join(',')==='2,2','نقطة البدء وسط الشاشة']);
  for(const x of [3,4,4]){
   const frames=run('B');
   checks.push([frames.at(-1)?.pixels?.includes(10+x)&&d.sprites?.get('player')?.join(',')===x+',2','موضع النقطة بعد الضغط '+x]);
  }
 }
 if(id==='exam-category'){
  for(const n of [0,49,50,74,75,89,90,100]){
   d.n=n;const frames=run('A'),expected=n>=90?'ممتاز':n>=75?'جيد':n>=50?'مقبول':'غير مجتاز';
   checks.push([frames.length===1&&frames[0].text===expected,'التقدير عند '+n]);
  }
 }
 if(id==='boolean-display'){
  const values=d.variables;
  checks=[[values?.get('a')===false&&values?.get('b')===true&&values?.get('c')===false,'حفظ القيم المنطقية'],[start.map(f=>f.text).join('|')==='False|True|False','عرض النتائج بالترتيب']];
 }
 if(id==='shake-face'){
  checks.push([start.at(-1)?.icon==='happy','الوجه عند البدء'],[run('shake').at(-1)?.icon==='confused','تغير الوجه عند الاهتزاز']);
 }
 if(id==='decrement-button'){
  checks.push([d.n===5,'بدء العداد من خمسة']);
  for(const expected of [4,3,2])checks.push([run('B').at(-1)?.text===String(expected)&&d.n===expected,'الإنقاص إلى '+expected]);
 }
 if(id==='button-messages'||id==='three-button-display'){
  for(const [event,value] of [['A','Left'],['B','Right'],['AB',id==='button-messages'?'A+B':'happy']]){
   const frame=run(event).at(-1);
   checks.push([value==='happy'?frame?.icon===value:frame?.text===value,'الاستجابة للزر '+event]);
  }
 }
 if(id==='arithmetic-order'){
  const expressions=project.scripts.start.filter(b=>b.op==='showExpression');
  checks=[[expressions.length===3&&expressions.every(b=>/[+*/-]/.test(b.value)),'إدخال العمليات الثلاث'],[start.map(f=>f.text).join('|')==='29|120|6.25','النواتج وترتيبها']];
 }
 if(id==='lift-capacity'){
  const vars=d.variables??new Map();
  checks.push([['capacity','a','b','c'].every((name,i)=>vars.get(name)===[200,60,75,65][i]),'تهيئة السعة والأوزان']);
  for(const [cap,a,b,c] of [[200,60,75,65],[200,60,75,66],[210,59,75,66],[180,75,75,65]]){
   const sim=board();execute(project,sim,'start');sim.variables=new Map([['capacity',cap],['a',a],['b',b],['c',c]]);
   const frames=execute(project,sim,'A');
   checks.push([sim.variables.get('total')===a+b+c&&frames.length===1&&frames[0].text===(a+b+c<=cap?'OK':'OVER'),'تجربة مجموع '+(a+b+c)+' وسعة '+cap]);
  }
 }
 if(id==='number-sign'){
  checks.push([d.n===12,'القيمة الابتدائية']);
  for(const n of [-10,0,12]){d.n=n;const frames=run('A');checks.push([frames.length===1&&frames[0].text===(n<0?'negative number':n>0?'positive number':'zero'),'الناتج عند N = '+n]);}
 }
 if(id==='welcome'){const i=start.findIndex(f=>f.text==='Hello KSA');checks=[[i>=0,'رسالة الترحيب'],[i>=0&&start.slice(i+1).some(f=>f.icon==='heart'),'القلب بعد الترحيب']];}
 if(id==='duck'){run('tick');checks.push([last().icon==='duck','عرض البطة']);d.key='B';checks.push([run('B').some(f=>f.text==='Quack')||run('tick').some(f=>f.text==='Quack'),'رسالة الزر B']);}
 if(id==='button-face'){for(const key of ['','A','']){d.key=key;run('tick');checks.push([last().icon===(key?'happy':'confused'),key?'عند الضغط':'عند ترك الزر']);}}
 if(id==='temperature'){for(const t of [20,17,21,29,30,34]){const sim=board();sim.temperature=t;execute(project,sim,'start');execute(project,sim,'tick');checks.push([sim.screen?.text===(t<=20?'cold weather':t>=30?'hot weather':'good temperature'),'درجة '+t]);}}
 if(id==='squares'){
 const before=d.n;run('A');checks.push([d.n===before+1,'الزيادة']);const incremented=d.n;run('B');checks.push([d.n===incremented-1,'الإنقاص']);
 for(const n of [2,4]){d.n=n;checks.push([JSON.stringify(run('AB').map(f=>f.text))===JSON.stringify(Array.from({length:n},(_,i)=>String((i+1)**2))),'تسلسل المربعات حتى '+n]);}}
 return checks.length?result(checks):{score:0,feedback:'تدريب غير معروف'};
 }catch(error){return {score:0,feedback:error.message};}
}
