import {conversionTable} from './radix.mjs';
import {initial,signal,combinedSignal,recordSignal} from './model.mjs';
import {el,button,field,select} from '../office-common/ui.mjs';
export function mount(host,input,onChange,task){
 const state=structuredClone(input||initial()),root=el('section',null,'box');host.replaceChildren(root);
 if((task?.id||task)==='convert-bases'){
  root.append(conversionTable(state,()=>onChange(structuredClone(state))));return;
 }
 function change(fn){fn();onChange(structuredClone(state));draw();}
 function draw(){
  root.replaceChildren(el('h2','مختبر الدارات المنطقية'));const inputs=el('div',null,'row');inputs.dir='ltr';root.append(inputs);
  for(const [k,label] of [['a','A'],['b','B']]){const b=button(label+' = '+state[k],()=>change(()=>state[k]=1-state[k]));b.setAttribute('aria-pressed',String(!!state[k]));inputs.append(b);}
  for(const [i,name] of ['C1','C2'].entries()){const gate=select('بوابة '+name,['','AND','OR','XOR','NOT'].map(v=>[v,v||'اختر بوابة']),v=>change(()=>state.gates[i]=v));gate.value=state.gates[i];const row=el('p',null,'row');row.dir='ltr';row.append(el('span',gate.value==='NOT'?'A →':'A, B →'),field(name,gate),el('output',' → '+(signal(gate.value,state.a,state.b)??'؟')));root.append(row);}
  const finalGate=select('البوابة النهائية',[['','غير موصولة'],...['AND','OR','XOR','NOT'].map(g=>[g,g])],v=>change(()=>state.finalGate=v));
  finalGate.value=state.finalGate||'';
  root.append(field('توصيل مخرجي C1 وC2 بالبوابة F',finalGate));
  if(state.finalGate)root.append(el('output','F = '+(combinedSignal(state.gates,state.finalGate,state.a,state.b)??'؟')));
  const table=el('table'),head=table.createTHead().insertRow();for(const v of ['A','B','C1','C2',...(state.finalGate?['F']:[])])head.append(el('th',v));
  table.dir='ltr';for(let n=0;n<4;n++){const a=n>>1,b=n%2,row=table.insertRow();for(const v of [a,b,...state.gates.map(g=>signal(g,a,b)??'؟'),...(state.finalGate?[combinedSignal(state.gates,state.finalGate,a,b)??'؟']:[])])row.insertCell().textContent=v;if(a===state.a&&b===state.b)row.style.background='#d4f3e8';}root.append(table);
  const save=button('سجّل قراءة المدخلات الحالية',()=>change(()=>recordSignal(state)));
  save.disabled=!state.gates.some(Boolean);root.append(save);
  if(state.samples&&Object.keys(state.samples).length){
   const log=el('table');log.dir='ltr';log.createCaption().textContent='القراءات المسجّلة';
   const header=log.createTHead().insertRow();for(const label of ['A','B','C1','C2'])header.append(el('th',label));
   for(const [key,outputs] of Object.entries(state.samples)){
    const [g1,g2,a,b]=key.split(':'),row=log.insertRow();
    for(const item of [a,b,g1?g1+' = '+outputs[0]:'—',g2?g2+' = '+outputs[1]:'—'])row.insertCell().textContent=item;
   }
   root.append(log);
  }
  if(state.finalGate&&state.finalSamples){
   const readings=el('ul');
   for(const [key,value] of Object.entries(state.finalSamples)){
    const [left,right,gate,a,b]=key.split(':');
    if(left===state.gates[0]&&right===state.gates[1]&&gate===state.finalGate)readings.append(el('li','A='+a+' · B='+b+' · F='+value));
   }
   if(readings.childElementCount)root.append(readings);
  }
 }draw();
}
