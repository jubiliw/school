// Historical values from the workbook screenshot on printed page 338.
export const countries=[
 ['الجزائر',43053054,'الجزائر'],['البحرين',1501635,'الرفاع'],
 ['المغرب',36910560,'الدار البيضاء'],['المملكة العربية السعودية',34268528,'الرياض'],
 ['تونس',11694719,'تونس'],['جيبوتي',973560,'جيبوتي'],['جزر القمر',850886,'موروني'],
 ['مصر',100388073,'القاهرة'],['موريتانيا',4525696,'نواكشوط']
];
export function countryRecord(cell){
 return countries.find(([name])=>name===cell?.raw?.trim());
}
export function linkCountries(cells,addresses){
 let count=0;
 for(const address of addresses){
  if(countryRecord(cells[address])){cells[address].geography=true;count++;}
 }
 return count;
}
export function extractField(body,area,column,field){
 if(body.protected||!area||column<area.left||column>area.right||!['population','city'].includes(field))return false;
 const dest=String.fromCharCode(area.right.charCodeAt(0)+1);
 if(dest>'Z')return false;
 const values=[];
 for(let row=area.top;row<=area.bottom;row++){
  if(body.cells[dest+row]?.raw||body.cells[dest+row]?.icon)return false;
  if(row===area.top){values.push(field==='population'?'عدد السكان':'أكبر مدينة');continue;}
  const cell=body.cells[column+row],record=countryRecord(cell);
  if(!cell?.geography||!record)return false;
  values.push(String(record[field==='population'?1:2]));
 }
 values.forEach((raw,i)=>body.cells[dest+(area.top+i)]={...body.cells[dest+(area.top+i)],raw});
 body.table.source=area.left+area.top+':'+dest+area.bottom;
 return true;
}
