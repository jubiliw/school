import {initial,signal} from './model.mjs';
import {el,button,field,select} from '../office-common/ui.mjs';
export function mount(host,input,onChange){
 const state=structuredClone(input||initial()),root=el('section',null,'box');host.replaceChildren(root);
 function change(fn){fn();onChange(structuredClone(state));draw();}
 function draw(){
  root.replaceChildren(el('h2','مختبر الدارات المنطقية'));const inputs=el('div',null,'row');inputs.dir='ltr';root.append(inputs);
  for(const [k,label] of [['a','A'],['b','B']]){const b=button(label+' = '+state[k],()=>change(()=>state[k]=1-state[k]));b.setAttribute('aria-pressed',String(!!state[k]));inputs.append(b);}
  for(const [i,name] of ['C1','C2'].entries()){const gate=select('بوابة '+name,['','AND','OR','XOR','NOT'].map(v=>[v,v||'اختر بوابة']),v=>change(()=>state.gates[i]=v));gate.value=state.gates[i];const row=el('p',null,'row');row.dir='ltr';row.append(el('span',gate.value==='NOT'?'A →':'A, B →'),field(name,gate),el('output',' → '+(signal(gate.value,state.a,state.b)??'؟')));root.append(row);}
  const table=el('table'),head=table.createTHead().insertRow();for(const v of ['A','B','C1','C2'])head.append(el('th',v));
  table.dir='ltr';for(let n=0;n<4;n++){const a=n>>1,b=n%2,row=table.insertRow();for(const v of [a,b,...state.gates.map(g=>signal(g,a,b)??'؟')])row.insertCell().textContent=v;if(a===state.a&&b===state.b)row.style.background='#d4f3e8';}root.append(table);
 }draw();
}
