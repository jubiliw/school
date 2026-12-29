// Translate the supported MakeCode Python statements into the board's event program.
import {initial,icons} from './model.mjs';
const buttons={A:'A',B:'B',A_B:'AB',AB:'AB'};
export function compilePython(source){
 const s=initial(),functions=new Map(),bindings=[],globals=s.scripts.start;
 let body=globals,base=0,open=[];
 const fail=(line,msg)=>{throw Error('السطر '+line+' · '+msg);};
 function finish(){while(open.length){body.push({op:'end'});open.pop();}}
 for(const [index,raw] of String(source).split('\n').entries()){
  const text=raw.trim(),line=index+1;if(!text||text.startsWith('#'))continue;
  const indent=raw.replace(/\t/g,'    ').match(/^ */)[0].length;
  if(indent%4)fail(line,'استخدم أربع مسافات لكل مستوى');
  if(indent===0&&body!==globals){finish();body=globals;base=0;}
  const level=(indent-base)/4;if(level<0)fail(line,'راجع المسافة البادئة');
  while(open.length>level&&!(text==='else:'&&open.length===level+1)){body.push({op:'end'});open.pop();}
  if(text==='else:'){
   if(open.length!==level+1||open.at(-1)!=='if')fail(line,'وإلا تحتاج إلى شرط سابق');body.push({op:'else'});open[open.length-1]='else';continue;
  }
  if(level!==open.length)fail(line,'مستوى غير متوقع');
  let m;
  if(indent===0&&(m=/^def (\w+)\(\):$/.exec(text))){
   if(functions.has(m[1]))fail(line,'اسم الدالة مكرر');body=[];functions.set(m[1],body);base=4;continue;
  }
  if(indent===0&&(m=/^basic\.forever\((\w+)\)$/.exec(text))){bindings.push(['tick',m[1],line]);continue;}
  if(indent===0&&(m=/^input\.on_gesture\(Gesture\.SHAKE,\s*(\w+)\)$/.exec(text))){bindings.push(['shake',m[1],line]);continue;}
  if(indent===0&&(m=/^input\.on_button_pressed\(Button\.(A_B|AB|A|B),\s*(\w+)\)$/.exec(text))){bindings.push([buttons[m[1]],m[2],line]);continue;}
  if(/^global [A-Za-z_]\w*(?:,\s*[A-Za-z_]\w*)*$/.test(text)||text==='pass')continue;
  let b;
  if((m=/^basic\.show_string\((["'])(.*?)\1\)$/.exec(text)))b={op:'text',value:m[2]};
  else if((m=/^basic\.show_icon\(IconNames\.(\w+)\)$/.exec(text))&&Object.hasOwn(icons,m[1].toLowerCase()))b={op:'icon',value:m[1].toLowerCase()};
  else if(text==='basic.show_number(N)')b={op:'number'};
  else if((m=/^N\s*(=|\+=|-=)\s*(-?\d+)$/.exec(text)))b={op:m[1]==='='?'set':'add',value:Number(m[2])*(m[1]==='-='?-1:1)};
  else if((m=/^if N\s*(>=|<=|<|>)\s*(-?\d+)\s*:$/.exec(text))){b={op:'ifN',compare:{'>=':'ge','<=':'le','>':'gt','<':'lt'}[m[1]],value:Number(m[2])};open.push('if');}
  else if((m=/^if input\.button_is_pressed\(Button\.(A|B|A_B)\):$/.exec(text))){b={op:'ifKey',value:buttons[m[1]]};open.push('if');}
  else if((m=/^if input\.temperature\(\)\s*(>=|<=|<|>)\s*(-?\d+):$/.exec(text))){b={op:'ifTemp',compare:{'>=':'ge','<=':'le','>':'gt','<':'lt'}[m[1]],value:Number(m[2])};open.push('if');}
  else if(/^for i in range\(1,\s*N\s*\+\s*1\):$/.test(text)){b={op:'loop'};open.push('loop');}
  else if(/^basic\.show_number\(i\s*(?:\*\s*i|\*\*\s*2)\)$/.test(text))b={op:'square'};
  else if((m=/^basic\.show_string\(str\(([A-Za-z_]\w*)\)\)$/.exec(text)))b={op:'showVariable',value:m[1]};
  else if((m=/^basic\.show_number\((.+)\)$/.exec(text)))b={op:'showExpression',value:m[1]};
  else if((m=/^([A-Za-z_]\w*)\s*=\s*game\.create_sprite\(([^,]+),\s*(.+)\)$/.exec(text)))b={op:'spriteCreate',name:m[1],value:m[2]+','+m[3]};
  else if((m=/^([A-Za-z_]\w*)\.move\((.+)\)$/.exec(text)))b={op:'spriteMove',name:m[1],value:m[2]};
  else if((m=/^([A-Za-z_]\w*)\s*=\s*(.+)$/.exec(text)))b={op:'assign',name:m[1],value:m[2]};
  else if((m=/^if (.+?)\s*:$/.exec(text))){b={op:'ifExpression',value:m[1]};open.push('if');}
  else fail(line,'هذه التعليمة غير مدعومة في محرر اللوحة');
  body.push(b);
 }
 finish();
 for(const [event,name,line] of bindings){
  if(!functions.has(name))fail(line,'الدالة غير معرفة');s.scripts[event].push(...functions.get(name));
 }
 return s;
}
