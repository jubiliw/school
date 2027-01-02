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
 const sublist=component.sublists?.find(rule=>rule.choice===value);
 if(sublist&&Array.isArray(globals.get(component.listVariable))&&Array.isArray(sublist.items)&&sublist.items.length){
  globals.set(component.listVariable,[...sublist.items]);
 }
 return true;
}
