import {displayValue} from './display-value.mjs';
import {rowVisible} from './table.mjs';
import {evaluate} from './model.mjs';
export const paperSizes={A4:[21,29.7],A5:[14.8,21],A3:[29.7,42],Letter:[21.59,27.94]};
export const defaults={paper:'A4',orientation:'portrait',top:2.5,right:1.9,bottom:2.5,left:1.9,centerX:false,centerY:false};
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
export function preview(body,selection,chosen=[body]){
 const pages=chosen.map(sheet=>({sheet,rows:printRange(sheet.cells,selection||sheet.printArea).filter(line=>rowVisible(sheet,Number(line[0].a.slice(1))))})).filter(page=>page.rows.length);
 if(!pages.length)throw Error('أدخل بيانات في الأوراق المحددة قبل الطباعة.');
 const tab=window.open('','_blank');if(!tab)throw Error('اسمح بفتح نافذة معاينة الطباعة.');tab.opener=null;
 const doc=tab.document;
 doc.title='معاينة طباعة '+pages.map(page=>page.sheet.sheetName).join('، ');
 doc.documentElement.dir='rtl';
 const css=doc.createElement('style');
 css.textContent='body{font:14px system-ui;margin:0}main{display:flex;flex-direction:column}main+main{break-before:page}table{border-collapse:collapse}td{padding:4px;border:1px solid #aaa}tr{break-inside:avoid}@media print{button{display:none}}';
 doc.head.append(css);
 const print=doc.createElement('button');print.textContent='طباعة';print.onclick=()=>tab.print();doc.body.append(print);
 pages.forEach(({sheet,rows},index)=>{
  const settings={...defaults,...sheet.print},landscape=settings.orientation==='landscape';
  const paper=Object.hasOwn(paperSizes,settings.paper)?settings.paper:'A4',dimensions=paperSizes[paper];
  const margins=['top','right','bottom','left'].map(k=>Math.min(5,Math.max(0,Number(settings[k])||0))+'cm');
  const position=sheet.pageNumberPosition;
  const numbering=['left','center','right'].includes(position)?'@bottom-'+position+'{content:counter(page) " / " counter(pages);direction:ltr;font:10pt sans-serif}':'';
  css.textContent+='@page sheet' +index+'{size:'+paper+' '+(landscape?'landscape':'portrait')+';margin:'+margins.join(' ')+';'+numbering+'}';
  const main=doc.createElement('main'),table=doc.createElement('table');
  main.style.page='sheet'+index;main.dir=sheet.dir||'rtl';
  main.style.alignItems=settings.centerX?'center':'start';main.style.justifyContent=settings.centerY?'center':'start';
  main.style.minHeight='calc('+dimensions[landscape?0:1]+'cm - '+margins[0]+' - '+margins[2]+')';
  if(sheet.headerText||sheet.headerDateTime){const header=doc.createElement('header');header.textContent=[sheet.headerText,sheet.headerDateTime&&new Intl.DateTimeFormat('ar-SA',{dateStyle:'medium',timeStyle:'short'}).format(new Date())].filter(Boolean).join(' · ');main.append(header);}
  main.append(table);
  for(const line of rows){const tr=table.insertRow();for(const {a,value} of line){const td=tr.insertCell(),cell=sheet.cells[a];td.textContent=displayValue(value,cell);if(cell?.fill)td.style.backgroundColor=cell.fill;if(cell?.bold)td.style.fontWeight='bold';}}
  if(sheet.footerText){const footer=doc.createElement('footer');footer.textContent=sheet.footerText;main.append(footer);}
  doc.body.append(main);
 });
 return pages.map(page=>page.sheet.sheetName);
}
