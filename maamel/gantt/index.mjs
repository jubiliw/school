import {chartImage} from './chart-image.mjs';
import {downloadWorkbook} from '../studio/workbook-write.mjs';
import {projectSheets,projectTables} from './spreadsheet.mjs';
import {el,button,field,select} from '../office-common/ui.mjs';
import {memberCosts,initial,snapshot,schedule,nextYear,priorities,linkTypes} from './model.mjs';
import {encode,decode} from './file.mjs';
export function mount(host,input,change){
 const s={...initial(),...structuredClone(input||{})},root=el('section'),msg=el('output');
 root.dir='rtl';msg.setAttribute('role','status');host.replaceChildren(root);
 const back=[],forward=[];
 const timeline=()=>JSON.stringify({rows:s.rows,shift:s.shift});
 let last=timeline();
 function resetHistory(){back.length=forward.length=0;last=timeline();delete s.restoredTasks;}
 function save(){
  const next=timeline();
  if(next!==last){back.push(last);if(back.length>30)back.shift();forward.length=0;last=next;}
  change(structuredClone(s));
 }
 function restore(from,to){
  if(!from.length)return;
  const prior=new Set(s.rows.map(row=>row.id));to.push(last);last=from.pop();
  Object.assign(s,JSON.parse(last));s.restoredTasks=s.rows.filter(row=>!prior.has(row.id)).map(row=>row.id);
  change(structuredClone(s));draw();
 }
 function control(type,value,fn){const n=el('input');n.type=type;if(type==='text')n.maxLength=500;n.value=value;n.onchange=()=>fn(n.value);return n;}
 function draw(){
  root.replaceChildren(el('h2','مخطط المشروع'),msg);
  const upload=el('input');upload.type='file';upload.accept='.json';upload.onchange=async()=>{
   const f=upload.files[0];if(!f)return;
   if(s.rows.length&&!s.closed&&JSON.stringify(s.file)!==JSON.stringify(snapshot(s))){msg.textContent='احفظ المشروع المفتوح قبل فتح ملف آخر';upload.value='';return;}
   try{if(f.size>500000)throw Error();const project=decode(await f.text());Object.assign(s,initial(),{roles:[]},project,{file:structuredClone(project)});resetHistory();save();msg.textContent='فُتح ملف المشروع';draw();}
   catch{msg.textContent='تعذّر فتح ملف مخطط معامل';upload.value='';}
  };root.append(field('فتح مخطط من الجهاز',upload));
  if(s.file)root.append(button('تنزيل الملف المحفوظ',()=>{const blob=new Blob([encode(s.file)],{type:'application/json'}),a=el('a');a.href=URL.createObjectURL(blob);a.download=s.file.name+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}));
  if(s.closed){root.append(button('فتح '+s.file.name,()=>{Object.assign(s,structuredClone(s.file),{closed:false});resetHistory();save();draw();}));return;}
  root.append(field('اسم المشروع',control('text',s.name,v=>{s.name=v;save();})),field('المتطلبات',control('text',s.requirements,v=>{s.requirements=v;save();})));
  const calendar=el('fieldset');calendar.append(el('legend','تقويم المشروع'),field('المؤسسة',control('text',s.organization,v=>{s.organization=v;save();})),field('تاريخ بدء المشروع',control('date',s.startDate,v=>{s.startDate=v;save();draw();})));
  ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'].forEach((label,index)=>{
   const box=el('input');box.type='checkbox';box.checked=s.weekend.includes(index);
   box.onchange=()=>{
    if(box.checked&&s.weekend.length===6){box.checked=false;msg.textContent='اترك يوم عمل واحدًا على الأقل';return;}
    s.weekend=box.checked?[...s.weekend,index].sort():s.weekend.filter(day=>day!==index);save();draw();
   };
   calendar.append(field('عطلة '+label,box));
  });root.append(calendar);
  root.append(button('حفظ المشروع',()=>{if(!s.name.trim()){msg.textContent='أدخل اسم المشروع';return;}s.file=snapshot(s);save();msg.textContent='تم الحفظ';}),button('إغلاق الملف',()=>{if(JSON.stringify(s.file)!==JSON.stringify(snapshot(s))){msg.textContent='احفظ التغييرات أولًا';return;}s.closed=true;msg.textContent='';save();draw();}));
  const roleName=el('input');roleName.maxLength=500;
  root.append(field('دور جديد للمشروع',roleName),button('حفظ الدور',()=>{
   const value=roleName.value.trim(),roles=s.roles||[];
   if(!value||roles.includes(value)||roles.length>=250){msg.textContent='أدخل اسم دور جديدًا';return;}
   s.roles=[...roles,value];save();draw();
  }),el('p',(s.roles||[]).join('، ')));
  const member=el('input'),role=el('input');member.maxLength=role.maxLength=500;
  root.append(field('عضو الفريق',member),field('دوره',role),button('إضافة عضو',()=>{
   const name=member.value.trim();if(s.members.length>=250||!name||!role.value.trim()||s.members.some(m=>m.name===name)){msg.textContent='أدخل اسمًا مميزًا ودورًا';return;}
   s.members.push({name,role:role.value.trim()});save();draw();
  }));
  if(s.members.length)root.append(el('h3','مخطط الموارد'));
  for(const m of s.members){
   const roles=[...new Set([m.role,...(s.roles||[])])];
   const picker=select('الدور',roles.map(v=>[v,v]),v=>{m.role=v;save();draw();});picker.value=m.role;
   const chart=el('details'),assigned=s.rows.filter(r=>r.owner===m.name||r.resources?.some(a=>a.name===m.name));
   chart.open=(s.openResources||[]).includes(m.name);
   chart.append(el('summary','المهام المسندة إلى '+m.name),el('p',assigned.map(r=>r.name+' ('+(r.resources?.find(a=>a.name===m.name)?.units||100)+'٪)').join('، ')||'بلا مهام مسندة'));
   const rate=el('input');rate.type='number';rate.min=0;rate.max=1000000;rate.step='0.01';rate.value=m.dailyRate??'';
   rate.onchange=()=>{
    if(!rate.validity.valid){rate.reportValidity();return;}
    if(rate.value==='')delete m.dailyRate;else m.dailyRate=rate.valueAsNumber;
    save();draw();
   };
   chart.append(field('التكلفة اليومية بالريال',rate));
   if(Number.isFinite(m.dailyRate)){
    const costs=memberCosts(s.rows,m),money=new Intl.NumberFormat('ar-SA',{style:'currency',currency:'SAR'});
    for(const {row,cost} of costs)chart.append(el('p',row.name+' · '+money.format(cost)));
    chart.append(el('strong','إجمالي تكلفة العضو '+money.format(costs.reduce((sum,entry)=>sum+entry.cost,0))));
   }
   chart.ontoggle=()=>{
    if(chart.open===(s.openResources||[]).includes(m.name))return;
    s.openResources=(s.openResources||[]).filter(name=>name!==m.name);
    if(chart.open)s.openResources.push(m.name);
    save();
   };
   root.append(field(m.name,picker),chart);
  }
  root.append(button('تأجيل المشروع عامًا',()=>{
   s.shift=Object.fromEntries(s.rows.map(r=>[r.id,r.start]));
   for(const r of s.rows){r.start=nextYear(r.start);if(r.deadline)r.deadline=nextYear(r.deadline);}save();draw();
  }));
  const undo=button('تراجع عن تعديل المهام',()=>restore(back,forward)),redo=button('إعادة تعديل المهام',()=>restore(forward,back));
  undo.disabled=!back.length;redo.disabled=!forward.length;root.append(undo,redo);
  root.append(button('إضافة مهمة',()=>{if(s.rows.length>=250){msg.textContent='الحد 250 مهمة';return;}s.rows.push({id:crypto.randomUUID(),name:'مهمة جديدة',start:s.startDate||new Date().toISOString().slice(0,10),days:1,parent:'',after:'',owner:'',progress:0,milestone:false});save();draw();}));
  const times=schedule(s.rows,s);
  for(const r of s.rows){
   const box=el('fieldset');box.append(el('legend',(r.parent?'↳ ':'')+r.name));
   function set(k,v){const old=r[k];r[k]=v;try{schedule(s.rows,s);msg.textContent='';save();}catch(e){r[k]=old;msg.textContent=e.message;}draw();}
   for(const [k,label,type] of [['name','المهمة','text'],['start','أقرب بداية','date'],['deadline','الموعد النهائي','date'],['days','المدة بالأيام','number'],['owner','المسؤول','text'],['progress','الإنجاز ٪','number']])box.append(field(label,control(type,r[k]??'',v=>set(k,k==='days'?Number(v):k==='progress'?Math.min(100,Math.max(0,Number(v))):v))));
   const priority=select('الأولوية',priorities,v=>set('priority',v));priority.value=r.priority||'normal';box.append(field('أولوية المهمة',priority));
   if(s.members.length){const n=select('تعيين عضو',[['','اختر عضوًا'],...s.members.map(m=>[m.name,m.name+' · '+m.role])],v=>set('owner',v));n.value=r.owner;box.append(field('عضو الفريق',n));}
   if(s.members.length){
    const team=el('details');team.append(el('summary','توزيع وقت الموارد'));
    for(const member of s.members){
     const value=r.resources?.find(a=>a.name===member.name)?.units||0;
     const units=control('number',value,input=>{
      const amount=Number(input);
      if(!Number.isInteger(amount)||amount<0||amount>100){msg.textContent='اختر نسبة بين صفر و100';draw();return;}
      const resources=(r.resources||[]).filter(a=>a.name!==member.name);
      if(amount)resources.push({name:member.name,units:amount});
      set('resources',resources);
     });units.min=0;units.max=100;team.append(field(member.name+' ٪',units));
    }
    box.append(team);
   }
   for(const [k,label] of [['parent','المهمة الرئيسة'],['after','المهمة السابقة']]){
    const choices=s.rows.filter(q=>q!==r&&(k!=='parent'||(!q.parent&&!s.rows.some(c=>c.parent===r.id))));
    const n=select(label,[['','بدون'],...choices.map(q=>[q.id,q.name])],v=>set(k,v));n.value=r[k];box.append(field(label,n));
   }
   const additional=el('details');additional.append(el('summary','مهام سابقة إضافية'));
   for(const previous of s.rows.filter(q=>q!==r&&q.id!==r.after)){
    const check=el('input');check.type='checkbox';check.checked=r.alsoAfter?.includes(previous.id)||false;
    check.onchange=()=>set('alsoAfter',check.checked?[...(r.alsoAfter||[]),previous.id]:(r.alsoAfter||[]).filter(key=>key!==previous.id));
    additional.append(field(previous.name,check));
   }
   box.append(additional);
   for(const id of new Set([r.after,...(r.alsoAfter||[])].filter(Boolean))){
    const picker=select('نوع العلاقة',linkTypes,v=>set('linkTypes',{...r.linkTypes,[id]:v}));picker.value=r.linkTypes?.[id]||'FS';
    box.append(field('العلاقة مع '+s.rows.find(row=>row.id===id).name,picker));
   }
   const position=s.rows.indexOf(r);
   for(const [offset,label] of [[-1,'نقل المهمة لأعلى'],[1,'نقل المهمة لأسفل']]){
    const target=position+offset,move=button(label,()=>{
     [s.rows[position],s.rows[target]]=[s.rows[target],s.rows[position]];
     save();draw();
    });
    move.disabled=target<0||target>=s.rows.length;box.append(move);
   }
   const mark=el('input');mark.type='checkbox';mark.checked=r.milestone;mark.onchange=()=>set('milestone',mark.checked);box.append(field('معلم رئيس',mark),button('حذف المهمة',()=>{s.rows=s.rows.filter(q=>q!==r);for(const q of s.rows){if(q.parent===r.id)q.parent='';if(q.after===r.id)q.after='';if(q.alsoAfter)q.alsoAfter=q.alsoAfter.filter(key=>key!==r.id);}save();draw();}));
   root.append(box);
  }
  if(!times.size)return;
  const min=Math.min(...Array.from(times.values(),v=>v.start)),max=Math.max(min+1,...Array.from(times.values(),v=>v.end));
  const chart=el('section');chart.append(el('h3','المخطط الزمني'));
  for(const r of s.rows){const {start,end}=times.get(r.id),bar=el('div');bar.style.cssText='background:#147970;min-width:4px;height:12px';bar.style.marginInlineStart=(100*(start-min)/(max-min))+'%';bar.style.width=(100*(end-start)/(max-min))+'%';const date=d=>new Date(d*86400000).toISOString().slice(0,10);const progress=el('div');progress.style.cssText='height:6px;background:#162d4a;width:'+Math.min(100,Math.max(0,r.progress||0))+'%';bar.append(progress);chart.append(el('p',r.name+' · '+(r.progress||0)+'%'+' · '+date(start)+' — '+date(Math.max(start,end-1))),bar);}
  root.append(button('تقرير الطباعة أو الحفظ بصيغة PDF',()=>{
   const tab=window.open('','_blank');if(!tab){msg.textContent='اسمح بفتح نافذة تقرير المشروع.';return;}
   tab.opener=null;const doc=tab.document;doc.documentElement.dir='rtl';doc.documentElement.lang='ar';doc.title=s.name||'تقرير المشروع';
   const style=el('style','body{font:16px system-ui;margin:2rem}section{break-inside:avoid} @media print{button{display:none}*{print-color-adjust:exact}}');
   doc.head.append(style);const copy=JSON.stringify(snapshot(s));
   const print=button('طباعة أو حفظ PDF',()=>{if(root.isConnected&&JSON.stringify(snapshot(s))===copy){s.printRequested=copy;save();}tab.print();});
   doc.body.append(el('h1',doc.title),el('p',s.requirements),chart.cloneNode(true),print);
  }));
  root.append(button('تصدير جدول المشروع XLSX',()=>{
   try{downloadWorkbook((s.name||'خطة المشروع')+'.xlsx',projectSheets(s,times));s.spreadsheet=JSON.stringify(snapshot(s));save();}
   catch(e){msg.textContent=e.message;}
  }));
  root.append(chart,button('تصدير المخطط كصورة',()=>{
   const canvas=chartImage(s,times);
   const exported=JSON.stringify(snapshot(s));canvas.toBlob(blob=>{if(!blob)return;const a=el('a');a.href=URL.createObjectURL(blob);a.download=(s.name||'مخطط')+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);s.image=exported;save();},'image/png');
  }));
 }draw();
}

export function mountReview(host,input){
 const project={...initial(),...input},root=el('section');
 root.dir='rtl';host.replaceChildren(root);
 root.append(el('h3',project.name||'خطة المشروع'));
 if(project.requirements)root.append(el('p',project.requirements));
 if(!project.rows.length){root.append(el('p','لا توجد مهام في الخطة.'));return;}
 try{
  const spans=schedule(project.rows,project);
  const preview=el('details');
  preview.append(el('summary','عرض مخطط المشروع'));
  preview.ontoggle=()=>{
   if(!preview.open||preview.querySelector('canvas'))return;
   const canvas=chartImage(project,spans);
   canvas.style.cssText='width:100%;height:auto';canvas.setAttribute('aria-label','المخطط الزمني للمهام والمواعيد النهائية');
   preview.append(canvas);
  };
  root.append(preview);
  for(const [name,rows] of projectTables(project,spans)){
   const wrap=el('div'),table=el('table');wrap.style.overflowX='auto';
   table.append(el('caption',name));
   rows.forEach((values,i)=>{
    const row=el('tr');
    for(const value of values){
     const cell=el(i?'td':'th',typeof value==='boolean'?(value?'نعم':'لا'):String(value??''));
     if(!i)cell.scope='col';
     row.append(cell);
    }
    table.append(row);
   });
   wrap.append(table);root.append(wrap);
  }
  const links=el('ul'),names=new Map(project.rows.map(row=>[row.id,row.name]));
  for(const row of project.rows){
   for(const id of new Set([row.after,...(row.alsoAfter||[])].filter(Boolean))){
    const relation=linkTypes.find(([key])=>key===(row.linkTypes?.[id]||'FS'))?.[1];
    links.append(el('li',[names.get(id),relation,row.name].join(' · ')));
   }
  }
  if(links.childElementCount)root.append(el('h4','العلاقات بين المهام'),links);
 }catch(error){root.append(el('p',error.message));}
}
