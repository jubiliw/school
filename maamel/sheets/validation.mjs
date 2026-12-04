export function listOptions(text){
 return [...new Set(text.split(/[,،\n]/).map(x=>x.trim()).filter(Boolean))].slice(0,64);
}
export function accepts(body,address,value){
 const cell=body.cells[address];
 if(body.protected&&cell?.locked)return false;
 return !value||!cell?.choices?.length||cell.choices.includes(value);
}
