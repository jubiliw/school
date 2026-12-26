import {train,validVector} from './model.mjs';
export function classifierFile(state){
 const model=train(state.groups);if(JSON.stringify(model)!==JSON.stringify(state.model))throw Error('درّب النموذج قبل تصديره');
 return {format:'maamel-image-model-1',model,examples:(state.tests||[]).slice(0,40).map(({expected,vector})=>({expected,vector}))};
}
export function checkFile(file){
 if(file?.format!=='maamel-image-model-1'||!Array.isArray(file.model)||file.model.length<2||file.model.length>8)return false;
 const names=new Set();for(const c of file.model){
  if(!c||typeof c.label!=='string'||!c.label.trim()||c.label.length>60||names.has(c.label)||c.center?.length!==48||!Array.isArray(c.center)||!c.center.every(v=>Number.isFinite(v)&&v>=0&&v<=255))return false;names.add(c.label);
 }
 return Array.isArray(file.examples)&&file.examples.length<=40&&file.examples.every(e=>names.has(e?.expected)&&validVector(e?.vector));
}
