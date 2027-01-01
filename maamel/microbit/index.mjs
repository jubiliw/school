import {el,field,select,button} from '../office-common/ui.mjs';
import {initial,execute,board,icons,coordinateHints,coordinatePair} from './model.mjs';
import {compilePython} from './python.mjs';
const events={start:'عند بدء التشغيل',tick:'باستمرار',A:'عند ضغط A',B:'عند ضغط B',AB:'عند ضغط A+B',shake:'عند الاهتزاز'};
const ops={spriteCreate:'إنشاء كائن (x,y)',spriteMove:'تحريك الكائن أفقيًا',showVariable:'عرض قيمة متغير كنص',assign:'تعيين متغير من تعبير',ifExpression:'إذا تحققت المقارنة',showExpression:'عرض ناتج تعبير',text:'عرض نص',icon:'عرض أيقونة',number:'عرض N',set:'تعيين N',add:'تغيير N بمقدار',ifKey:'إذا كان الزر مضغوطًا',ifN:'إذا كانت قيمة N',ifTemp:'إذا كانت درجة الحرارة',else:'وإلا',end:'نهاية',loop:'كرر بالعداد من 1 إلى N',square:'عرض مربع العداد'};
const choices={icon:{heart:'قلب',duck:'بطة',happy:'سعيد',confused:'حائر'},ifKey:{A:'A',B:'B',AB:'A+B'}};
export function mount(host,input,change){
 const s=structuredClone(input||initial());let current='start',device=board(),on=false,timer,queue=[];
 const root=el('section'),controls=el('section'),editor=el('section'),list=el('ol'),display=el('output'),led=el('div'),notice=el('output');root.dir='rtl';
 root.className='mb-lab';const css=el('style');css.textContent='.mb-lab{display:flex;gap:1rem;flex-wrap:wrap}.mb-lab section{padding:1rem;border-radius:1rem;background:#edf5f5;flex:1 1 17rem}.mb-lab li{margin:.5rem 0}.mb-lab button,.mb-lab select,.mb-lab input{margin:.15rem}.mb-led{direction:ltr;display:grid;grid-template-columns:repeat(5,1rem);gap:.35rem;background:#173747;width:max-content;padding:1rem;border-radius:1rem}.mb-led i{height:1rem;border-radius:50%}.mb-lab output{display:block;min-height:1.6em}';led.className='mb-led';display.setAttribute('aria-live','polite');
 function renderScreen(frame){display.textContent=frame?.text??choices.icon[frame?.icon]??'';const bits=icons[frame?.icon]||'';led.replaceChildren(...Array.from({length:25},(_,i)=>{const light=el('i');light.style.background=(bits[i]==='1'||frame?.pixels?.includes(i))?'#ffac83':'#486371';return light;}));}
 function halt(){on=false;clearInterval(timer);queue=[];}
 function stop(){halt();notice.textContent='متوقف';}
 function run(event){try{queue.push(...execute(s,device,event));}catch(e){halt();notice.textContent=e.message;}}
 function next(){if(!host.isConnected){halt();return;}if(!queue.length)run('tick');if(queue.length)renderScreen(queue.shift());}
 function start(){halt();if(s.mode==='python'){try{s.scripts=compilePython(s.python).scripts;}catch(e){notice.textContent=e.message;return;}}device=board();device.temperature=Number(temp.value);on=true;notice.textContent='قيد التشغيل';renderScreen(null);run('start');if(on){next();timer=setInterval(next,320);}}
 const temp=el('input');temp.type='number';temp.value=24;temp.min=-40;temp.max=85;temp.oninput=()=>{device.temperature=Number(temp.value);};
 controls.append(el('h2','لوحة micro:bit'),led,display,button('تشغيل',start),button('إيقاف',stop),field('الحرارة °C',temp));
 for(const key of ['A','B','AB']){const label=key==='AB'?'A+B':key;const b=button(label,()=>{});let pressed=false;
  const press=()=>{if(!on||pressed)return;pressed=true;device.key=key;queue=[];run(key);if(on)next();};
  const release=()=>{pressed=false;if(device.key===key)device.key='';};b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);press();};b.onpointerup=b.onpointercancel=b.onblur=release;b.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();press();}};b.onkeyup=release;b.onclick=e=>{if(e.detail===0&&!pressed){press();release();}};controls.append(b);}
 const simulationInput=el('input');simulationInput.type='number';simulationInput.value='0';
 controls.append(field('قيمة N للتجربة',simulationInput),button('تطبيق القيمة',()=>{if(on&&simulationInput.value!==''&&Number.isFinite(simulationInput.valueAsNumber)){device.n=simulationInput.valueAsNumber;notice.textContent='قيمة N = '+device.n;}}));
 controls.append(button('محاكاة الاهتزاز',()=>{if(on){queue=[];run('shake');if(on)next();}}),notice);const opts=obj=>Object.entries(obj),event=select('مجموعة الأوامر',opts(events),v=>{current=v;draw();}),op=select('نوع اللبنة',opts(ops),()=>{});
 function save(){stop();change(structuredClone(s));}
 const coordinatePanel=el('details'),grid=el('div');
 coordinatePanel.append(el('summary','شبكة إحداثيات LED'),grid);
 grid.dir='ltr';grid.style.cssText='display:grid;grid-template-columns:repeat(5,minmax(0,3rem));gap:.2rem';
 for(let index=0;index<25;index++){
  const box=el('input');
  box.style.cssText='width:100%;min-width:0;box-sizing:border-box;text-align:center;margin:0';
  box.maxLength=12;box.readOnly=coordinateHints.has(index);
  box.value=box.readOnly?coordinatePair(index):s.coordinates?.[index]||'';
  box.setAttribute('aria-label','الصف '+(Math.floor(index/5)+1)+'، العمود '+(index%5+1));
  box.oninput=()=>{s.coordinates??={};s.coordinates[index]=box.value;save();};
  grid.append(box);
 }
 controls.append(coordinatePanel);
 function draw(){list.replaceChildren();const blocks=s.scripts[current]??=[];blocks.forEach((b,i)=>{const row=el('li',ops[b.op]+' ');
  if(['assign','spriteCreate','spriteMove'].includes(b.op)){
   const name=el('input');name.value=b.name||'';name.maxLength=32;name.setAttribute('aria-label','اسم المتغير');name.oninput=()=>{b.name=name.value;save();};row.append(name);
  }
  if(['ifTemp','ifN'].includes(b.op)){const n=select('المقارنة',[['ge','≥'],['gt','>'],['le','≤'],['lt','<']],v=>{b.compare=v;save();});n.value=b.compare||'ge';row.append(n);}
  if(choices[b.op]){const n=select('القيمة',opts(choices[b.op]),v=>{b.value=v;save();});n.value=b.value;row.append(n);}
  else if(['add','set','text','ifTemp','ifN','assign','spriteMove','spriteCreate','showVariable','ifExpression','showExpression'].includes(b.op)){const n=el('input');n.type=['text','assign','spriteMove','spriteCreate','showVariable','ifExpression','showExpression'].includes(b.op)?'text':'number';n.value=b.value;n.maxLength=100;n.setAttribute('aria-label',ops[b.op]);n.oninput=()=>{b.value=n.value;save();};row.append(n);}
  for(const [label,offset] of [['↑',-1],['↓',1]]){const j=i+offset;const move=button(label,()=>{[blocks[i],blocks[j]]=[blocks[j],blocks[i]];save();draw();});move.disabled=j<0||j>=blocks.length;row.append(move);}
  row.append(button('حذف',()=>{blocks.splice(i,1);save();draw();}));list.append(row);});}
 const code=el('textarea');code.dir='ltr';code.rows=15;code.style.width='100%';code.setAttribute('aria-label','MakeCode Python');code.value=s.python||'';code.placeholder='basic.show_string("Hello")';code.oninput=()=>{s.python=code.value;save();};
 const palette=el('div');const mode=select('لغة المشروع',[['blocks','اللبنات'],['python','MakeCode Python']],v=>{s.mode=v;if(v==='blocks')s.scripts=structuredClone(s.blocks||initial().scripts);else s.blocks=structuredClone(s.scripts);save();draw();showMode();});
 function showMode(){mode.value=s.mode||'blocks';code.hidden=mode.value!=='python';palette.hidden=!code.hidden;}
 editor.append(el('h2','برمجة اللوحة'),mode,code,palette);palette.append(event,list,op,button('إضافة لبنة',()=>{if(s.scripts[current].length>=160)return;const kind=op.value;s.scripts[current].push({op:kind,value:choices[kind]?Object.keys(choices[kind])[0]:kind==='text'?'':1});save();draw();}));root.append(css,controls,editor);host.replaceChildren(root);draw();showMode();renderScreen(null);return halt;
}
