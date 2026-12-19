// Read the small, value-oriented .xlsx workbooks used by the Python lab.
export async function readWorkbook(file){
 if(file.size>4e6)throw Error('اختر مصنفًا أصغر من ٤ ميغابايت');
 const data=new Uint8Array(await file.arrayBuffer()),view=new DataView(data.buffer),decoder=new TextDecoder();
 const u16=i=>view.getUint16(i,true),u32=i=>view.getUint32(i,true);
 let end=data.length-22;
 while(end>=Math.max(0,data.length-65557)&&u32(end)!==0x06054b50)end--;
 if(end<0||u32(end)!==0x06054b50||u16(end+10)>512)throw Error('تنسيق المصنف غير مدعوم');
 const entries=new Map();let pos=u32(end+16);
 for(let i=0;i<u16(end+10);i++){
  if(u32(pos)!==0x02014b50)throw Error('ملف ZIP غير صالح');
  const n=u16(pos+28),name=decoder.decode(data.subarray(pos+46,pos+46+n));
  entries.set(name,{offset:u32(pos+42),length:u32(pos+20),method:u16(pos+10)});pos+=46+n+u16(pos+30)+u16(pos+32);
 }
 let total=0;
 async function xml(path){
  const e=entries.get(path);if(!e)throw Error('تعذر قراءة مكونات المصنف');
  const h=e.offset,begin=h+30+u16(h+26)+u16(h+28);
  if(begin+e.length>data.length||![0,8].includes(e.method))throw Error('طريقة ضغط غير مدعومة');
  let stream=new Blob([data.subarray(begin,begin+e.length)]).stream();
  if(e.method===8)stream=stream.pipeThrough(new DecompressionStream('deflate-raw'));
  const reader=stream.getReader();let content='';const utf=new TextDecoder();
  for(;;){const {value,done}=await reader.read();if(done)break;total+=value.length;if(total>6e6){await reader.cancel();throw Error('تجاوز المصنف حجم القراءة المتاح')}content+=utf.decode(value,{stream:true})}
  const doc=new DOMParser().parseFromString(content+utf.decode(),'application/xml');if(doc.getElementsByTagName('parsererror').length)throw Error('تعذرت قراءة XML');return doc;
 }
 const tags=(el,name)=>Array.from(el.getElementsByTagNameNS('*',name));
 const wb=await xml('xl/workbook.xml'),rels=await xml('xl/_rels/workbook.xml.rels'),paths=new Map(tags(rels,'Relationship').filter(r=>!r.hasAttribute('TargetMode')).map(r=>[r.getAttribute('Id'),new URL(r.getAttribute('Target'),'https://local.invalid/xl/workbook.xml').pathname.slice(1)]));
 const shared=entries.has('xl/sharedStrings.xml')?tags(await xml('xl/sharedStrings.xml'),'si').map(n=>tags(n,'t').map(t=>t.textContent).join('')):[];
 const sheets=[];let count=0;
 for(const sheet of tags(wb,'sheet')){
  const path=paths.get(sheet.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id'));
  if(!path?.startsWith('xl/worksheets/'))continue;
  const cells={};
  for(const c of tags(await xml(path),'c')){
   const ref=c.getAttribute('r'),type=c.getAttribute('t'),v=tags(c,'v')[0]?.textContent,formula=tags(c,'f')[0];
   if(!/^[A-Z]{1,3}[1-9]\d{0,4}$/.test(ref)||++count>12000)throw Error('أبعاد المصنف تتجاوز مساحة النشاط');
   let value=formula?'='+formula.textContent:type==='inlineStr'?tags(c,'t').map(t=>t.textContent).join(''):v==null?null:type==='s'?shared[Number(v)]:type==='b'?v==='1':!type||type==='n'?Number(v):v;
   if(value!=null)cells[ref]=value;
  }
  sheets.push([sheet.getAttribute('name'),cells]);
 }
 if(!sheets.length||JSON.stringify(sheets).length>240000)throw Error('اختر مصنف بيانات مدرسيًا أصغر');
 return sheets;
}
