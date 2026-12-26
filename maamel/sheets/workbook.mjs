export function worksheets(body){
 const {otherSheets=[],sheetIndex=0,...current}=body;
 const pages=otherSheets.slice();pages.splice(sheetIndex,0,current);return pages;
}
export function activate(pages,index){
 const others=pages.slice(),[sheet]=others.splice(index,1);
 return {...sheet,sheetIndex:index,otherSheets:others};
}
export function nextName(pages){
 let n=1;const names=new Set(pages.map(p=>p.sheetName));
 while(names.has('ورقة '+n))n++;
 return 'ورقة '+n;
}
