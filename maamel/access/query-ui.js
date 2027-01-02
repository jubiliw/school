function savedObjects(){
 const host=$('objects');
 for(const type of ['queries','reports'])for(const spec of db[type]||[]){
  const b=document.createElement('button');b.className='item';b.textContent=(type==='queries'?'استعلام · ':'تقرير · ')+spec.name;
  b.onclick=()=>showResult(type,spec);host.append(b);
 }
}
function objectWizard(type,existing){
 const refs=db.tables.flatMap(t=>t.fields.map(f=>[t.name,f.name]));
 if(!refs.length){msg('أنشئ جدولًا وأضف حقولًا أولًا');return;}
 const label=i=>esc(refs[i].join(' · ')),key=f=>JSON.stringify(f);
 const options=chosen=>'<option value="">—</option>'+refs.map((r,i)=>'<option value="'+i+'" '+(key(r)===key(chosen)?'selected':'')+'>'+label(i)+'</option>').join('');
 const pick=(title,id,chosen)=>'<label class="field">'+title+'<select id="'+id+'">'+options(chosen)+'</select></label>';
 const title=type==='queries'?'معالج الاستعلام':'معالج التقارير';
 const content='<label class="field">الاسم<input id="qname" maxlength="80" value="'+esc(existing?.name||'')+'"></label><fieldset><legend>الحقول المعروضة</legend>'+refs.map((r,i)=>'<label><input type="checkbox" class="qfield" value="'+i+'" '+(existing?.fields.some(f=>key(f)===key(r))?'checked':'')+'>'+label(i)+'</label>').join(' ')+'</fieldset><div class="grid">'+pick('حقل معيار التصفية','qfilter',existing?.filter)+'<label class="field">المقارنة<select id="qop"><option value="eq">يساوي</option><option value="lt">أقل من</option><option value="gt">أكبر من</option></select></label><label class="field">قيمة المعيار<input id="qvalue" value="'+esc(existing?.value||'')+'"></label>'+[0,1,2].map(i=>pick('ترتيب '+(i+1),'qsort'+i,existing?.sort?.[i])+'<label><input type="checkbox" id="qdesc'+i+'" '+(existing?.descending?.includes(key(existing.sort?.[i]))?'checked':'')+'>تنازلي</label>').join('')+(type==='reports'?pick('تجميع حسب','qgroup',existing?.group)+pick('ثم تجميع حسب','qsubgroup',existing?.subgroup)+'<label class="field">تخطيط التقرير<select id="qlayout"><option value="table">جدولي</option><option value="outline">مفصل</option></select></label>':'')+'</div><output id="qerror"></output>';
 modal(title,content,'حفظ وتشغيل',()=>{
  const selected=id=>$(id).value===''?null:refs[Number($(id).value)];
  const spec={name:$('qname').value.trim(),fields:[...document.querySelectorAll('.qfield:checked')].map(n=>refs[+n.value]),filter:selected('qfilter'),value:$('qvalue').value,operator:$('qop').value,descending:[0,1,2].filter(i=>$('qdesc'+i).checked&&selected('qsort'+i)).map(i=>key(selected('qsort'+i))),sort:[0,1,2].map(i=>selected('qsort'+i)).filter(Boolean),group:type==='reports'?selected('qgroup'):null,subgroup:type==='reports'?selected('qsubgroup'):null,layout:$('qlayout')?.value};
  try{
   if(!spec.name)throw Error('اكتب اسمًا');const items=db[type]||=[];
   if(items.some(o=>o!==existing&&o.name===spec.name))throw Error('الاسم مستخدم');
   if(type==='reports'&&existing?.format)spec.format=existing.format;
   queryRows(db,spec);
   if(existing)items[items.indexOf(existing)]=spec;else items.push(spec);
   save();closeModal();renderObjects();showResult(type,spec);
  }catch(e){$('qerror').textContent=e.message;}
 });
 $('qop').value=existing?.operator||'eq';
 if($('qlayout'))$('qlayout').value=existing?.layout||'table';
}
const reportPointSizes=[10,12,14,16,18,20,24,28,32];
function sizeMenu(id,size){
 return '<label>حجم الخط بالنقاط <select id="'+id+'"><option value="">تلقائي</option>'+reportPointSizes.map(pt=>'<option value="'+pt+'" '+(size===pt?'selected':'')+'>'+pt+'</option>').join('')+'</select></label>';
}
function formatReport(spec){
 const format=spec.format||{};
 const rows=spec.fields.map((ref,i)=>{
  const style=format.fields?.[JSON.stringify(ref)]||{};
  return '<fieldset><legend>'+esc(ref.join(' · '))+'</legend><label><input type="checkbox" id="hide'+i+'" '+(style.hide?'checked':'')+'>إخفاء تسمية الحقل</label> <label><input id="bold'+i+'" type="checkbox" '+(style.bold?'checked':'')+'>خط غامق</label> '+sizeMenu('size'+i,style.size)+' <label>إزاحة القيم يمينًا أو يسارًا <input id="shift'+i+'" type="range" min="-40" max="40" value="'+(Number(style.shift)||0)+'"></label> <label>محاذاة القيم <select id="align'+i+'"><option value="start">تلقائي</option><option value="right">يمين</option><option value="center">وسط</option><option value="left">يسار</option></select></label></fieldset>';
 });
 modal('تنسيق تخطيط التقرير','<label><input id="titlebold" type="checkbox" '+(format.bold?'checked':'')+'>عنوان التقرير بخط غامق</label>'+sizeMenu('titlesize',format.titleSize)+rows.join(''),'تطبيق',()=>{
  spec.format={bold:$('titlebold').checked,titleSize:Number($('titlesize').value),fields:Object.fromEntries(spec.fields.map((ref,i)=>[JSON.stringify(ref),{hide:$('hide'+i).checked,bold:$('bold'+i).checked,align:$('align'+i).value,shift:Number($('shift'+i).value),size:Number($('size'+i).value)}]))};
  save();closeModal();showResult('reports',spec);
 });
 spec.fields.forEach((ref,i)=>{$('align'+i).value=format.fields?.[JSON.stringify(ref)]?.align||'start';});
}
function showResult(type,spec){
 active='';view='result';const host=$('work');host.replaceChildren();
 const title=document.createElement('h2');title.textContent=spec.name;if(type==='reports')title.style.fontWeight=spec.format?.bold?'bold':'normal';if(type==='reports'&&reportPointSizes.includes(spec.format?.titleSize))title.style.fontSize=spec.format.titleSize+'pt';host.append(title);
 const edit=document.createElement('button');edit.textContent='تعديل التصميم';edit.onclick=()=>objectWizard(type,spec);host.append(edit);
 let rows;try{rows=queryRows(db,spec);}catch(e){msg(e.message);return;}
 const table=document.createElement('table'),header=table.insertRow();
 const styles=spec.fields.map(ref=>type==='reports'?spec.format?.fields?.[JSON.stringify(ref)]||{}:{});
 for(const [i,[,f]] of spec.fields.entries()){const th=document.createElement('th');th.scope='col';th.textContent=styles[i].hide?'':f;if(styles[i].hide)th.setAttribute('aria-label',f);if(styles[i].bold)th.style.fontWeight='bold';header.append(th);}
 let group,subgroup;
 for(const row of rows){
  if(spec.group&&group!==row.group){group=row.group;subgroup=undefined;const cell=table.insertRow().insertCell();cell.colSpan=spec.fields.length;cell.textContent=group;cell.style.fontWeight='bold';}
  if(spec.subgroup&&subgroup!==row.subgroup){subgroup=row.subgroup;const cell=table.insertRow().insertCell();cell.colSpan=spec.fields.length;cell.textContent=subgroup;cell.style.paddingInlineStart="1.4rem";}
  const tr=table.insertRow();for(const [i,v] of row.values.entries()){const td=tr.insertCell();td.textContent=v;
   if(type==='reports'){
    const value=document.createElement('span');value.textContent=v;td.replaceChildren(value);
    const key=JSON.stringify(spec.fields[i]),shift=Math.min(40,Math.max(-40,Number(styles[i].shift)||0));
    value.style.cssText='display:inline-block;position:relative;cursor:ew-resize;touch-action:none';value.style.left=shift+'px';value.title='اسحب لتغيير موضع قيم الحقل';
    value.onpointerdown=event=>{
     if(event.button!==0)return;
     const start=event.clientX;value.setPointerCapture(event.pointerId);
     const move=x=>Math.round(Math.min(40,Math.max(-40,shift+x-start)));
     value.onpointermove=e=>{value.style.left=move(e.clientX)+'px';};
     value.onpointercancel=()=>{value.style.left=shift+'px';value.onpointermove=null;value.onpointerup=null;};
     value.onpointerup=e=>{
      value.onpointermove=null;value.onpointerup=null;const next=move(e.clientX);if(next===shift)return;
      spec.format??={};spec.format.fields??={};spec.format.fields[key]={...styles[i],shift:next};save();showResult(type,spec);
     };
    };
   }
   if(reportPointSizes.includes(styles[i].size))td.style.fontSize=styles[i].size+'pt';if(styles[i].bold)td.style.fontWeight='bold';if(['left','right','center'].includes(styles[i].align))td.style.textAlign=styles[i].align;if(spec.layout==='outline')td.style.paddingInlineStart='1.4rem';}
 }
 host.append(table);
 if(type==='reports'){
  const layout=document.createElement('button');layout.textContent='تنسيق تخطيط التقرير';layout.onclick=()=>formatReport(spec);host.insertBefore(layout,table);
  const print=document.createElement('button');print.textContent='طباعة التقرير';print.onclick=()=>window.print();host.insertBefore(print,table);
 }
 msg('عدد السجلات: '+rows.length);
}
