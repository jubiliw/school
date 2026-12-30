export function displayValue(value,cell={}){
 if(typeof value!=='number')return String(value);
 const raw=String(cell.raw||'').trim().toUpperCase();
 const style=cell.numberStyle&&cell.numberStyle!=='auto'?cell.numberStyle:
  raw==='=TODAY()'?'date':raw==='=NOW()'?'datetime':'';
 const digits=Number.isInteger(cell.decimals)?Math.min(10,Math.max(0,cell.decimals)):undefined;
 if(style==='percent')return new Intl.NumberFormat('ar-SA',{style:'percent',minimumFractionDigits:digits??0,maximumFractionDigits:digits??0}).format(value);
 if(style==='sar')return new Intl.NumberFormat('ar-SA',{style:'currency',currency:'SAR'}).format(value);
 if(['date','datetime','hijri','hijri-datetime'].includes(style)&&Math.abs(value)<1000000){
  const instant=new Date(Math.round((value-25569)*86400000));
  return new Intl.DateTimeFormat('ar-SA',{calendar:style.startsWith('hijri')?'islamic-umalqura':'gregory',timeZone:'UTC',dateStyle:'short',...(style.endsWith('datetime')?{timeStyle:'short'}:{})}).format(instant);
 }
 return digits===undefined?String(value):value.toFixed(digits);
}
