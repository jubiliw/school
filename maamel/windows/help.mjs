export function printerStep(previous,event){
 const p=previous||{};
 if(event.kind==='describe'){
  const query=String(event.query||'').trim().slice(0,160);
  return {query,stage:/طبع|طباع|طابع|print/i.test(query)?'confirm':'clarify'};
 }
 if(event.kind==='reset')return {};
 if(p.stage==='confirm'&&event.kind==='confirm')return {...p,stage:'topics'};
 if(p.stage==='topics'&&event.kind==='guide')return {...p,stage:'guide'};
 if(p.stage==='guide'&&event.kind==='online')return {...p,online:true};
 if(p.stage==='guide'&&event.kind==='print')return {...p,testPage:p.online?'printed':'queued'};
 return p;
}
