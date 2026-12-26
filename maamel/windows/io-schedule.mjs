export const jobs=[[2,3],[4,5],[3,4],[1,2]];
export function schedule(parallel){
 let diskEnd=0,printEnd=0;
 return jobs.map(([read,print])=>{
  const disk=parallel?diskEnd:printEnd;
  diskEnd=disk+read;
  const printer=Math.max(diskEnd,printEnd);
  printEnd=printer+print;
  return {disk:disk+1,printer:printer+1,end:printEnd};
 });
}
export function drawSchedule(body,state,parallel,save,h){
 const expected=schedule(parallel),mode=parallel?'parallel':'serial';
 const recorded=state.ioTimes?.[mode]||{};
 const table=h('table'),head=table.createTHead().insertRow();
 for(const label of ['البرنامج','مدة القراءة','مدة الطباعة','بداية القراءة','بداية الطباعة'])head.append(h('th',label));
 const output=h('p');output.setAttribute('role','status');
 const timeline=h('div');timeline.dir='ltr';timeline.style.overflowX='auto';
 const inputs=[];
 for(const [i,[read,print]] of jobs.entries()){
  const row=table.insertRow();for(const v of ['P'+(i+1),read,print])row.insertCell().textContent=v;
  inputs.push(['disk','printer'].map(key=>{
   const input=h('input');input.type='number';input.min=1;input.max=24;input.required=true;input.style.width='4em';
   input.value=recorded[i]?.[key]??'';input.setAttribute('aria-label',(key==='disk'?'بداية قراءة ':'بداية طباعة ')+'P'+(i+1));row.insertCell().append(input);return input;
  }));
 }
 function display(times){
  const grid=h('table');const header=grid.createTHead().insertRow();header.append(h('th','الوحدة'));
  for(let t=1;t<=24;t++)header.append(h('th',String(t)));
  for(const [k,key] of ['disk','printer'].entries()){
   const row=grid.insertRow();row.append(h('th',k?'الطابعة':'القرص'));
   for(let t=1;t<=24;t++){
    const owners=jobs.flatMap((dur,i)=>t>=times[i]?.[key]&&t<times[i][key]+dur[k]?['P'+(i+1)]:[]);
    const cell=row.insertCell();cell.textContent=owners.join('/')||'·';if(owners.length>1)cell.style.background='#ffd5cb';
   }
  }
  timeline.replaceChildren(grid);
 }
 const run=h('button','اعرض الجدول وتحقق');run.onclick=()=>{
  const times=[];
  for(const [disk,printer] of inputs){if(!disk.reportValidity()||!printer.reportValidity())return;times.push({disk:disk.valueAsNumber,printer:printer.valueAsNumber});}
  save(mode,times);display(times);
  const correct=expected.filter((r,i)=>times[i].disk===r.disk&&times[i].printer===r.printer).length;
  output.textContent=correct===4?'اكتمل الجدول في '+expected[3].end+' وحدة زمنية.':'تطابق أوقات '+correct+' من أربعة برامج. راجع انتظار الطابعة وترتيب القراءة.';
 };
 body.append(h('p','ابدأ العد من 1. أدخل وقت بدء كل عملية حسب ترتيب البرامج.'),table,run,output,timeline);
 if(recorded.length===4)display(recorded);
}
