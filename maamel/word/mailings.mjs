import {button,el,field,group,select} from '../office-common/ui.mjs';
import {newList,mergedPages,envelopeSizes} from './mail-merge.mjs';
export function mailings(ui,state,insert,writeDoc,applyPage){
 const list=()=>state.body.mailings||newList();
 function envelope(){
  const size=select('حجم المغلف',[['','مستند عادي'],...Object.entries(envelopeSizes).map(([k,[w,h]])=>[k,k+' · '+w+' × '+h+' مم'])],()=>{});
  size.value=state.body.page?.envelope||'';
  ui.dialog('إعداد المغلفات',[field('حجم المغلف',size)],[['تطبيق',()=>{
   const page=state.body.page||={};if(size.value)page.envelope=size.value;else delete page.envelope;
   applyPage();ui.touch();
  }]]);
 }
 function recipients(){
  const draft=structuredClone(list()),panel=el('div'),notice=el('output');
  function draw(){panel.replaceChildren();
   const table=el('table'),head=table.insertRow();panel.append(table);
   for(const [col,name] of draft.fields.entries()){
    const cell=head.insertCell(),input=el('input');input.value=name;input.maxLength=32;input.ariaLabel='اسم الحقل';input.oninput=()=>draft.fields[col]=input.value;
    cell.append(input,button('حذف الحقل',()=>{if(draft.fields.length<=1)return;draft.fields.splice(col,1);draft.rows.forEach(r=>r.splice(col,1));draw();}));
   }
   for(const [i,record] of draft.rows.entries()){
    const row=table.insertRow();for(const [j,name] of draft.fields.entries()){
     const cell=row.insertCell(),input=el('input');input.value=record[j]||'';input.maxLength=100;input.ariaLabel=name;input.oninput=()=>record[j]=input.value;cell.append(input);
    }
    row.insertCell().append(button('حذف المستلم',()=>{draft.rows.splice(i,1);draw();}));
   }
   panel.append(button('إدخال جديد',()=>{if(draft.rows.length<40)draft.rows.push(draft.fields.map(()=>''));draw();}),button('إضافة حقل',()=>{if(draft.fields.length>=8)return;draft.fields.push('حقل '+(draft.fields.length+1));draft.rows.forEach(r=>r.push(''));draw();}));
  }
  draw();ui.dialog('تحرير قائمة المستلمين',[panel,notice],[['حفظ القائمة',()=>{draft.fields=draft.fields.map(f=>f.trim());if(draft.fields.some(f=>!f||/[«»]/.test(f))||new Set(draft.fields).size!==draft.fields.length){notice.textContent='اختر اسمًا مختلفًا لكل حقل.';return false;}
   draft.rows=draft.rows.filter(row=>row.some(v=>v.trim()));state.body.mailings=draft;ui.touch();
  }]]);
 }
 function preview(finish){
  const pages=mergedPages(state.body.paragraphs,list());if(!pages.length){ui.notify('أضف مستلمًا أولًا.');return;}
  const preview=el('article'),index=select('المستلم',pages.map((_,i)=>[String(i),String(i+1)]),v=>writeDoc(preview,pages[Number(v)]));writeDoc(preview,pages[0]);
  ui.dialog(finish?'إنهاء ودمج':'معاينة النتائج',[field('المستلم',index),preview],finish?[['إنشاء مستند مدمج',()=>{
   const paragraphs=pages.flatMap((p,i)=>p.map((para,j)=>i&&j===0?{...para,newPage:true}:para));
   const body={paragraphs,page:structuredClone(state.body.page||{})};
   if(new Blob([JSON.stringify({...state,output:body})]).size>450000){ui.notify('قلّل حجم الصور أو عدد المستلمين.');return false;}
   const files=state.files||=[],base=(state.name||'رسائل')+' - مدمج';let name=base,n=1;while(files.some(f=>f.name===name))name=base+' '+(++n);
   if(files.length>=8){ui.notify('بلغت حد الملفات في النشاط.');return false;}
   (state.files??=[]).push({name,folder:'docs',body});ui.touch();ui.notify('حُفظ '+name+' في ملف ← فتح.');
  }]]:[]);
 }
 ui.ribbon.append(group('بدء دمج المراسلات',button('مغلفات',envelope),button('تحديد المستلمين',recipients)),group('كتابة الحقول وإدراجها',button('إدراج حقل دمج',()=>{const pick=select('الحقل',list().fields.map(n=>[n,n]),()=>{});ui.dialog('إدراج حقل دمج',[pick],[['إدراج',()=>setTimeout(()=>insert('«'+pick.value+'»'),0)]]);})),group('النتائج',button('معاينة النتائج',()=>preview(false)),button('إنهاء ودمج',()=>preview(true))));
}
