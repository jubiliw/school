export function startGlobals(project){
 return new Map((project.variables||[]).map(v=>[v.id,structuredClone(v.value)]));
}
export function pickerItems(project,component,globals){
 if(!component.listVariable)return component.items||[];
 const value=(globals||startGlobals(project)).get(component.listVariable);
 return Array.isArray(value)?value:[];
}
export function pick(project,component,value,globals){
 if(!pickerItems(project,component,globals).includes(value))return false;
 if(component.selectionVariable&&typeof globals.get(component.selectionVariable)==='string')globals.set(component.selectionVariable,value);
 return true;
}
