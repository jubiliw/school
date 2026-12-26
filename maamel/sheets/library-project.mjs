import {worksheets} from './workbook.mjs';
import {bounds,rowVisible} from './table.mjs';
import {result} from '../office-common/model.mjs';

const text=(page,address)=>String(page.cells?.[address]?.raw??'').trim();

export function libraryLog(){
 return {sheetName:'أسئلة المكتبة',dir:'rtl',cells:{A1:{raw:'السؤال'},B1:{raw:'الجدول المستخدم'},C1:{raw:'الإجابة بالفرز أو التصفية'}},widths:{A:220,B:160,C:240},heights:{}};
}

export function gradeLibrary(body,design){
 const pages=worksheets(body||{});
 const tables=[];
 for(const page of pages){
  const range=bounds(page.table?.source);
  if(!range)continue;
  const columns=[];
  for(let c=range.left.charCodeAt(0);c<=range.right.charCodeAt(0);c++)columns.push(String.fromCharCode(c));
  const fields=columns.map(col=>text(page,col+range.top));
  const records=[];
  for(let row=range.top+1;row<=range.bottom;row++)if(columns.filter(col=>text(page,col+row)).length>=2)records.push(row);
  tables.push({page,fields,records});
 }
 const hasField=pattern=>tables.some(t=>t.fields.some(f=>pattern.test(f)));
 const namedTables=tables.filter(t=>t.page.sheetName&&!/^ورقة\s*\d+$/.test(t.page.sheetName)&&new Set(t.fields.filter(Boolean)).size>=2);
 if(design)return result([[namedTables.length>=2,'ورقتان مسمّاتان على الأقل لكل منهما جدول وحقول مميزة'],
  [hasField(/عنوان|كتاب|كتب/),'حقول الكتب'],[hasField(/طالب|طلبة|طلاب|مستعير/),'حقول الطلبة'],[hasField(/استعار|إعار|اعار|إرجاع|إعادة/),'حقول الاستعارة']]);
 const log=pages.find(p=>text(p,'A1')==='السؤال'&&text(p,'B1')==='الجدول المستخدم');
 const questions=new Set();
 if(log)for(let r=2;r<=6;r++){
  const question=text(log,'A'+r),source=text(log,'B'+r);
  if(question&&text(log,'C'+r)&&tables.some(t=>source===t.page.sheetName))questions.add(question);
 }
 return result([[hasField(/عنوان|كتاب|كتب/),'حقل الكتاب'],[hasField(/طالب|طلاب|مستعير|استعار|إعار/),'بيانات الاستعارة'],
  [tables.some(t=>t.records.length>=2),'سجلات بيانات تجريبية'],
  [tables.some(({page,records})=>records.length>1&&(page.table.sortLevels?.length||records.some(r=>rowVisible(page,r))&&records.some(r=>!rowVisible(page,r)))),'فرز السجلات أو تصفيتها'],
  [questions.size===5,'خمسة أسئلة مختلفة مع اسم الورقة والإجابة؛ يراجع المعلم مضمونها']]);
}
