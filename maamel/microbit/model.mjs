import {compilePython} from './python.mjs';
import {result} from '../office-common/model.mjs';
export const tasks=[
 ['welcome',422,'رسالة الترحيب والقلب','اعرض Hello KSA عند بدء التشغيل، ثم أظهر أيقونة القلب.'],
 ['duck',439,'صوت البطة','أظهر البطة باستمرار، وعند الضغط على B اعرض Quack.'],
 ['button-face',451,'مشاعر اللوحة','اعرض الوجه السعيد أثناء الضغط على A والوجه الحائر عند تركه.'],
 ['temperature',452,'درجة حرارة البيئة','اعرض hot weather إذا بلغت الحرارة 30 فأكثر، وcold weather عند 20 فأقل، وgood temperature بينهما.'],
 ['squares',454,'مربعات الأرقام','استخدم A لزيادة N وB لإنقاصه. عند الضغط على A+B اعرض مربعات الأرقام من 1 إلى N.']
].map(([id,page,title,instructions])=>({id,page,title,instructions}));
export const initial=()=>({scripts:{start:[],tick:[],A:[],B:[],AB:[]}});
export const icons={heart:'0101011111111110111000100',duck:'0110001110111000111100110',happy:'0000001010000001000101110',confused:'0000001010000000110010010'};
export const board=()=>({n:0,temperature:24,key:'',screen:null});
export function execute(project,device,event){
 const script=project?.scripts?.[event];if(!Array.isArray(script))return [];
 const frames=[],stack=[];let active=true,steps=0;
 for(let i=0;i<script.length&&i<160;i++){
  if(++steps>4000)throw Error('تجاوز البرنامج حد التكرار');
  const b=script[i];if(!b)continue;
  const value=Number(b.value)||0;
  if(b.op==='ifTemp'||b.op==='ifKey'){
   const pass=b.op==='ifKey'?device.key===b.value: b.compare==='lt'?device.temperature<value:b.compare==='le'?device.temperature<=value:b.compare==='gt'?device.temperature>value:device.temperature>=value;
   stack.push({kind:'if',outer:active,pass});active=active&&pass;
  }else if(b.op==='else'){
   const f=stack.at(-1);if(f?.kind!=='if'||f.other)throw Error('راجع موضع وإلا');f.other=true;active=f.outer&&!f.pass;
  }else if(b.op==='loop'){
   stack.push({kind:'loop',outer:active,index:1,max:Math.min(100,Math.floor(device.n)),start:i});active=active&&device.n>=1;
  }else if(b.op==='end'){
   const f=stack.at(-1);if(!f)throw Error('نهاية بلا شرط أو تكرار');
   if(f.kind==='loop'&&active&&++f.index<=f.max){i=f.start;continue;}stack.pop();active=f.outer;
  }else if(active){
   if(b.op==='set')device.n=value;
   if(b.op==='add')device.n+=value;
   let screen=null;
   if(b.op==='text')screen={text:String(b.value||'').slice(0,100)};
   if(b.op==='icon'&&Object.hasOwn(icons,b.value))screen={icon:b.value};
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
 if(project?.mode==='python')project=compilePython(project.python);
 const d=board(),run=e=>execute(project,d,e),last=()=>d.screen||{},start=run('start');let checks=[];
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
