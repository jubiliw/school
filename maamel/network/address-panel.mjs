import {el,field,button} from '../office-common/ui.mjs';
export function addressPanel(state,change){
 const panel=el('fieldset');panel.append(el('legend','تمثيل عنوان IPv4'));
 const values=Array.from({length:4},(_,i)=>Number(state.octets?.[i])||0),rows=el('div'),output=el('output');
 function update(){state.octets=[...values];change(structuredClone(state));draw();}
 function draw(){
  rows.replaceChildren();values.forEach((value,i)=>{
   const row=el('div'),input=el('input');row.dir='ltr';input.type='number';input.min=0;input.max=255;input.value=value;
   input.onchange=()=>{if(input.value===''||!Number.isInteger(input.valueAsNumber)||!input.checkValidity()){input.reportValidity();return;}values[i]=input.valueAsNumber;update();};
   row.append(field('المقطع '+(i+1),input));
   for(let j=7;j>=0;j--){
    const mask=1<<j,on=(value&mask)!==0,b=button(on?'1':'0',()=>{values[i]^=mask;update();rows.children[i].children[8-j].focus();});
    b.setAttribute('aria-label','المقطع '+(i+1)+'، وزن '+mask);b.setAttribute('aria-pressed',String(on));row.append(b);
   }
   rows.append(row);
  });
  output.dir='ltr';output.textContent=values.join('.')+' = '+values.map(n=>n.toString(2).padStart(8,'0')).join(' ');
 }
 panel.append(rows,output);draw();return panel;
}
