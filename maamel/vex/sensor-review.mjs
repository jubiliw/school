import {el,field,select} from '../office-common/ui.mjs';

const snippets=[
 ['distance','تقدّم. انتظر حتى تصبح المسافة أقل من 50 مم. توقف.'],
 ['object','إذا اكتشف مستشعر المسافة جسمًا فتراجع، وإلا فانعطف يسارًا.'],
 ['bumper','تقدّم. عند ضغط المصد الأيسر انعطف يمينًا 90 درجة.'],
 ['eyes','تقدّم. انتظر حتى ترى العين الأمامية والعين السفلية اللون الأخضر معًا. توقف.']
];
const choices=[
 ['','اختر الوصف'],['eyes','يقف عند رؤية الأخضر بالعينين معًا'],['bumper','يغيّر اتجاهه عند ملامسة المصد'],
 ['wrong','يقف عندما يكتشف مستشعر المسافة اللون الأخضر'],['distance','يتوقف قبل العائق عندما يقل البعد عن 50 مم'],
 ['object','يتراجع عند اكتشاف جسم ويتجه يسارًا عند غيابه']
];
export function sensorChecks(answers={}){
 return snippets.map(([id],i)=>[answers?.[id]===id,'تفسير المقطع '+(i+1)]);
}
export function decisions({mm,object,bumper,front,down}){
 return [mm<50?'توقف':'تقدّم',object?'تراجع':'انعطف يسارًا',bumper?'انعطف يمينًا 90 درجة':'تقدّم',front&&down?'توقف':'تقدّم'];
}
export function sensorPanel(root,state,change,open){
 const panel=el('details'),controls=el('fieldset'),outputs=[],values={mm:100,object:false,bumper:false,front:false,down:false};
 panel.open=open;panel.append(el('summary','تتبّع قرارات المستشعرات'),controls);
 controls.append(el('legend','غيّر قراءات التجربة'));
 function draw(){decisions(values).forEach((action,i)=>{outputs[i].textContent='قرار الروبوت: '+action;});}
 for(const [key,label] of [['mm','المسافة بالمليمتر'],['object','اكتُشف جسم'],['bumper','المصد الأيسر مضغوط'],['front','الأمامية ترى الأخضر'],['down','السفلية ترى الأخضر']]){
  const input=el('input');input.type=key==='mm'?'number':'checkbox';
  if(key==='mm'){input.min=0;input.max=3000;input.value=values.mm;}
  input.oninput=()=>{if(!input.validity.valid||key==='mm'&&!input.value)return;values[key]=key==='mm'?input.valueAsNumber:input.checked;draw();};
  controls.append(field(label,input));
 }
 for(const [id,snippet] of snippets){
  const row=el('fieldset'),label='المقطع '+(outputs.length+1),output=el('output');
  const choice=select('وصف '+label,choices,value=>{state.sensorAnswers={...state.sensorAnswers,[id]:value};change(structuredClone(state));});
  choice.value=state.sensorAnswers?.[id]||'';outputs.push(output);
  row.append(el('legend',label),el('p',snippet),output,field('تفسير المقطع',choice));panel.append(row);
 }
 draw();root.append(panel);
}
