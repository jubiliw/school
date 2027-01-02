const samples=[
 {name:'ملخص الدرس.txt',signature:0},
 {name:'عينة توضيحية أ',signature:1},
 {name:'رسم الفصل.png',signature:0},
 {name:'عينة توضيحية ب',signature:2}
];
export function scanSamples(version,quarantine=[]){
 return samples.filter(f=>f.signature>0&&f.signature<=version&&!quarantine.includes(f.name)).map(f=>f.name);
}
export function protectionPanel(body,current,update,h,btn){
 const state={version:1,history:[],quarantine:[],...current};
 body.append(h('p','يفحص هذا التدريب أربعة ملفات افتراضية داخل المعمل.'),h('p','إصدار التعريفات '+state.version));
 body.append(btn('فحص الملفات',()=>{
  const found=scanSamples(state.version,state.quarantine);
  update({...state,history:[...state.history,{version:state.version,found}].slice(-12)});
 }),btn('تحديث تعريفات الحماية',()=>update({...state,version:2})));
 for(const scan of state.history){body.append(h('p','فحص بالإصدار '+scan.version+' · '+(scan.found.join('، ')||'لم تُكتشف عينات')));}
 const latest=state.history.at(-1);
 for(const name of latest?.found||[])if(!state.quarantine.includes(name)){
  body.append(btn('عزل '+name,()=>update({...state,quarantine:[...state.quarantine,name]})));
 }
}
