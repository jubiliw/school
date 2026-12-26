import {el,button,field,select} from '../office-common/ui.mjs';
import {initial,snapshot,schedule,nextYear,priorities} from './model.mjs';
import {encode,decode} from './file.mjs';
export function mount(host,input,change){
 const s={...initial(),...structuredClone(input||{})},root=el('section'),msg=el('output');
 root.dir='rtl';msg.setAttribute('role','status');host.replaceChildren(root);
 function save(){change(structuredClone(s));}
 function control(type,value,fn){const n=el('input');n.type=type;if(type==='text')n.maxLength=500;n.value=value;n.onchange=()=>fn(n.value);return n;}
 function draw(){
  root.replaceChildren(el('h2','مخطط المشروع'),msg);
  const upload=el('input');upload.type='file';upload.accept='.json';upload.onchange=async()=>{
   const f=upload.files[0];if(!f)return;
   if(s.rows.length&&!s.closed&&JSON.stringify(s.file)!==JSON.stringify(snapshot(s))){msg.textContent='احفظ المشروع المفتوح قبل فتح ملف آخر';upload.value='';return;}
   try{if(f.size>500000)throw Error();const project=decode(await f.text());Object.assign(s,initial(),project,{file:structuredClone(project)});save();msg.textContent='فُتح ملف المشروع';draw();}
   catch{msg.textContent='تعذّر فتح ملف مخطط معامل';upload.value='';}
  };root.append(field('فتح مخطط من الجهاز',upload));
  if(s.file)root.append(button('تنزيل الملف المحفوظ',()=>{const blob=new Blob([encode(s.file)],{type:'application/json'}),a=el('a');a.href=URL.createObjectURL(blob);a.download=s.file.name+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}));
  if(s.closed){root.append(button('فتح '+s.file.name,()=>{Object.assign(s,structuredClone(s.file),{closed:false});save();draw();}));return;}
  root.append(field('اسم المشروع',control('text',s.name,v=>{s.name=v;save();})),field('المتطلبات',control('text',s.requirements,v=>{s.requirements=v;save();})));
  root.append(button('حفظ المشروع',()=>{if(!s.name.trim()){msg.textContent='أدخل اسم المشروع';return;}s.file=snapshot(s);save();msg.textContent='تم الحفظ';}),button('إغلاق الملف',()=>{if(JSON.stringify(s.file)!==JSON.stringify(snapshot(s))){msg.textContent='احفظ التغييرات أولًا';return;}s.closed=true;msg.textContent='';save();draw();}));
  const member=el('input'),role=el('input');member.maxLength=role.maxLength=500;
  root.append(field('عضو الفريق',member),field('دوره',role),button('إضافة عضو',()=>{
   const name=member.value.trim();if(s.members.length>=250||!name||!role.value.trim()||s.members.some(m=>m.name===name)){msg.textContent='أدخل اسمًا مميزًا ودورًا';return;}
   s.members.push({name,role:role.value.trim()});save();draw();
  }));
  for(const m of s.members)root.append(el('p',m.name+' · '+m.role));
  root.append(button('تأجيل المشروع عامًا',()=>{
   s.shift=Object.fromEntries(s.rows.map(r=>[r.id,r.start]));
   for(const r of s.rows){r.start=nextYear(r.start);if(r.deadline)r.deadline=nextYear(r.deadline);}save();draw();
  }));
  root.append(button('إضافة مهمة',()=>{if(s.rows.length>=250){msg.textContent='الحد 250 مهمة';return;}s.rows.push({id:crypto.randomUUID(),name:'مهمة جديدة',start:new Date().toISOString().slice(0,10),days:1,parent:'',after:'',owner:'',progress:0,milestone:false});save();draw();}));
  const times=schedule(s.rows);
  for(const r of s.rows){
   const box=el('fieldset');box.append(el('legend',(r.parent?'↳ ':'')+r.name));
   function set(k,v){const old=r[k];r[k]=v;try{schedule(s.rows);msg.textContent='';save();}catch(e){r[k]=old;msg.textContent=e.message;}draw();}
   for(const [k,label,type] of [['name','المهمة','text'],['start','أقرب بداية','date'],['deadline','الموعد النهائي','date'],['days','المدة بالأيام','number'],['owner','المسؤول','text'],['progress','الإنجاز ٪','number']])box.append(field(label,control(type,r[k]??'',v=>set(k,k==='days'?Number(v):k==='progress'?Math.min(100,Math.max(0,Number(v))):v))));
   const priority=select('الأولوية',priorities,v=>set('priority',v));priority.value=r.priority||'normal';box.append(field('أولوية المهمة',priority));
   if(s.members.length){const n=select('تعيين عضو',[['','اختر عضوًا'],...s.members.map(m=>[m.name,m.name+' · '+m.role])],v=>set('owner',v));n.value=r.owner;box.append(field('عضو الفريق',n));}
   for(const [k,label] of [['parent','المهمة الرئيسة'],['after','تبدأ بعد']]){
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
   const mark=el('input');mark.type='checkbox';mark.checked=r.milestone;mark.onchange=()=>set('milestone',mark.checked);box.append(field('معلم رئيس',mark),button('حذف المهمة',()=>{s.rows=s.rows.filter(q=>q!==r);for(const q of s.rows){if(q.parent===r.id)q.parent='';if(q.after===r.id)q.after='';if(q.alsoAfter)q.alsoAfter=q.alsoAfter.filter(key=>key!==r.id);}save();draw();}));
   root.append(box);
  }
  if(!times.size)return;
  const min=Math.min(...Array.from(times.values(),v=>v.start)),max=Math.max(min+1,...Array.from(times.values(),v=>v.end));
  const chart=el('section');chart.append(el('h3','المخطط الزمني'));
  for(const r of s.rows){const {start,end}=times.get(r.id),bar=el('div');bar.style.cssText='background:#147970;min-width:4px;height:12px';bar.style.marginInlineStart=(100*(start-min)/(max-min))+'%';bar.style.width=(100*(end-start)/(max-min))+'%';const date=d=>new Date(d*86400000).toISOString().slice(0,10);chart.append(el('p',r.name+' · '+date(start)+' — '+date(Math.max(start,end-1))),bar);}
  root.append(chart,button('تصدير المخطط كصورة',()=>{
   const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=80+s.rows.length*48;
   const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.font='18px sans-serif';ctx.direction='rtl';ctx.textAlign='right';ctx.fillStyle='#183536';ctx.fillText(s.name,1180,32);
   s.rows.forEach((r,i)=>{const t=times.get(r.id),y=70+i*48;ctx.fillStyle='#203436';ctx.fillText(r.name,1180,y,350);ctx.fillStyle='#17786f';ctx.fillRect(810-780*(t.end-min)/(max-min),y-12,Math.max(4,780*(t.end-t.start)/(max-min)),14);});
   const exported=JSON.stringify(snapshot(s));canvas.toBlob(blob=>{if(!blob)return;const a=el('a');a.href=URL.createObjectURL(blob);a.download=(s.name||'مخطط')+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);s.image=exported;save();},'image/png');
  }));
 }draw();
}
