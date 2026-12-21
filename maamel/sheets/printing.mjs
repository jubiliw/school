import {rowVisible} from './table.mjs';
import {evaluate} from './model.mjs';
export const defaults={orientation:'portrait',top:2.5,right:1.9,bottom:2.5,left:1.9,centerX:false,centerY:false};
export function printRange(cells,selection){
 const addresses=selection||Object.keys(cells).filter(key=>cells[key]?.raw!=='');
 if(!addresses.length)return [];
 let left=26,right=0,top=10001,bottom=0;
 for(const a of addresses){if(!/^[A-Z][1-9]\d{0,4}$/.test(a))continue;const col=a.charCodeAt(0)-65,row=Number(a.slice(1));left=Math.min(left,col);right=Math.max(right,col);top=Math.min(top,row);bottom=Math.max(bottom,row);}
 if((bottom-top+1)*(right-left+1)>20000)throw Error('حدّد نطاقًا أصغر للطباعة.');
 const rows=[],cache=new Map();
 for(let r=top;r<=bottom;r++){const line=[];for(let c=left;c<=right;c++){const a=String.fromCharCode(65+c)+r;line.push({a,value:evaluate(cells,a,new Set(),cache)});}rows.push(line);}
 return rows;
}
export function preview(body,selection){
 const rows=printRange(body.cells,selection||body.printArea).filter(line=>rowVisible(body,Number(line[0].a.slice(1))));if(!rows.length)throw Error('أدخل بيانات قبل الطباعة.');
 const tab=window.open('','_blank');if(!tab)throw Error('اسمح بفتح نافذة معاينة الطباعة.');tab.opener=null;
 const doc=tab.document,settings={...defaults,...body.print};
 doc.title='معاينة طباعة '+body.sheetName;doc.documentElement.dir=body.dir||'rtl';
 const margin=['top','right','bottom','left'].map(k=>Math.min(5,Math.max(0,Number(settings[k])||0))+'cm').join(' ');
 const landscape=settings.orientation==='landscape',height=landscape?21:29.7;
 const css=doc.createElement('style');css.textContent='@page{size:A4 '+(landscape?'landscape':'portrait')+';margin:'+margin+'}body{font:14px system-ui;margin:0}main{display:flex;flex-direction:column;align-items:'+(settings.centerX?'center':'start')+';justify-content:'+(settings.centerY?'center':'start')+';min-height:calc('+height+'cm - '+margin.split(' ')[0]+' - '+margin.split(' ')[2]+')}table{border-collapse:collapse}td{padding:4px;border:1px solid #aaa}tr{break-inside:avoid}@media print{button{display:none}}';doc.head.append(css);
 const print=doc.createElement('button');print.textContent='طباعة';print.onclick=()=>tab.print();
 const main=doc.createElement('main'),table=doc.createElement('table');if(body.headerText||body.headerDateTime){const header=doc.createElement('header');header.textContent=[body.headerText,body.headerDateTime&&new Intl.DateTimeFormat('ar-SA',{dateStyle:'medium',timeStyle:'short'}).format(new Date())].filter(Boolean).join(' · ');main.append(header);}main.append(table);if(body.footerText){const footer=doc.createElement('footer');footer.textContent=body.footerText;main.append(footer);}doc.body.append(print,main);
 for(const line of rows){const tr=table.insertRow();for(const {a,value} of line){const td=tr.insertCell(),cell=body.cells[a];td.textContent=typeof value==='number'&&Number.isInteger(cell?.decimals)?value.toFixed(cell.decimals):String(value);if(cell?.fill)td.style.backgroundColor=cell.fill;if(cell?.bold)td.style.fontWeight='bold';}}
}
