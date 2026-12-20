import {result} from '../office-common/model.mjs';
const food=['الماء','الحليب','الخبز','الشاي','السكر'];
const goods=['حذاء رياضي','قميص','قبعة','حقيبة ظهر'];
const prices=[299,159,95,165];
export const priceReferences={
 'relative-prices':[['المنتج','السعر','الكمية','السعر الإجمالي'],...food.map((v,i)=>[v,[0.5,4.5,2.5,0.45,6.25][i],[6,2,2,3,2][i]])],
 'absolute-tax':[['المنتج','السعر بدون الضريبة','السعر شامل الضريبة','','','معامل الضريبة'],...food.map((v,i)=>[v,'',[0.5,4.5,2.5,10.45,6.25][i],...(!i?['','',1.15]:[])])],
 'fixed-row':[['المنتج','السعر','السعر بعد التخفيض'],...goods.map((v,i)=>[v,prices[i]]),[],['التخفيض',0.5]],
 'fixed-column':[['المنتج',...goods,'','التخفيض'],['السعر',...prices,'',0.5],['السعر بعد التخفيض']]
};
export function seedPrices(cells,id){
 priceReferences[id].forEach((row,i)=>row.forEach((v,j)=>{
  if(v!=='')cells[String.fromCharCode(65+j)+(i+1)]={raw:String(v)};
 }));
 if(id==='fixed-row'||id==='fixed-column')cells[id==='fixed-row'?'B7':'G2'].numberStyle='percent';
}
export function gradePrices(cells,id,formulaWorks){
 const across=id==='fixed-column',total=['relative-prices','absolute-tax'].includes(id)?5:4;
 const checks=[];
 for(let i=0;i<total;i++){
  const row=i+2,col=String.fromCharCode(66+i);
  const [dest,a,b,op]=id==='relative-prices'?['D'+row,'B'+row,'C'+row,'*']:
   id==='absolute-tax'?['B'+row,'C'+row,'$F$2','/']:
   across?[col+'3',col+'2','$G2','*']:['C'+row,'B'+row,'B$7','*'];
  const formula=String(cells[dest]?.raw||'').toUpperCase();
  const refs=formula.match(/\$?[A-Z]+\$?[1-9]\d*/g)||[];
  const inputs=[a,b].map(k=>k.replaceAll('$',''));
  checks.push([refs.includes(a)&&refs.includes(b)&&formulaWorks(cells,dest,inputs,([x,y])=>op==='/'?x/y:x*y),'الصيغة ومراجعها في '+dest]);
 }
 return result(checks);
}
