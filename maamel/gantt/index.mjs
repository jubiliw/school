import {el,button,field,select} from '../office-common/ui.mjs';
import {initial,snapshot,schedule} from './model.mjs';
export function mount(host,input,change){
 const s=structuredClone(input||initial()),root=el('section'),msg=el('output');
 root.dir='rtl';msg.setAttribute('role','status');host.replaceChildren(root);
 function save(){change(structuredClone(s));}
 function control(type,value,fn){const n=el('input');n.type=type;n.value=value;n.onchange=()=>fn(n.value);return n;}
 function draw(){
  root.replaceChildren(el('h2','مخطط المشروع'),msg);
  if(s.closed){root.append(button('فتح '+s.file.name,()=>{Object.assign(s,structuredClone(s.file),{closed:false});save();draw();}));return;}
  root.append(field('اسم المشروع',control('text',s.name,v=>{s.name=v;save();})),field('المتطلبات',control('text',s.requirements,v=>{s.requirements=v;save();})));
  root.append(button('حفظ المشروع',()=>{if(!s.name.trim()){msg.textContent='أدخل اسم المشروع';return;}s.file=snapshot(s);save();msg.textContent='تم الحفظ';}),button('إغلاق الملف',()=>{if(JSON.stringify(s.file)!==JSON.stringify(snapshot(s))){msg.textContent='احفظ التغييرات أولًا';return;}s.closed=true;msg.textContent='';save();draw();}));
  root.append(button('إضافة مهمة',()=>{s.rows.push({id:crypto.randomUUID(),name:'مهمة جديدة',start:new Date().toISOString().slice(0,10),days:1,parent:'',after:'',owner:'',progress:0,milestone:false});save();draw();}));
  const times=schedule(s.rows);
  for(const r of s.rows){
   const box=el('fieldset');box.append(el('legend',(r.parent?'↳ ':'')+r.name));
   function set(k,v){const old=r[k];r[k]=v;try{schedule(s.rows);msg.textContent='';save();}catch(e){r[k]=old;msg.textContent=e.message;}draw();}
   for(const [k,label,type] of [['name','المهمة','text'],['start','أقرب بداية','date'],['days','المدة بالأيام','number'],['owner','المسؤول','text'],['progress','الإنجاز ٪','number']])box.append(field(label,control(type,r[k],v=>set(k,k==='days'?Number(v):k==='progress'?Math.min(100,Math.max(0,Number(v))):v))));
   for(const [k,label] of [['parent','المهمة الرئيسة'],['after','تبدأ بعد']]){
    const choices=s.rows.filter(q=>q!==r&&(k!=='parent'||(!q.parent&&!s.rows.some(c=>c.parent===r.id))));
    const n=select(label,[['','بدون'],...choices.map(q=>[q.id,q.name])],v=>set(k,v));n.value=r[k];box.append(field(label,n));
   }
   const mark=el('input');mark.type='checkbox';mark.checked=r.milestone;mark.onchange=()=>set('milestone',mark.checked);box.append(field('معلم رئيس',mark),button('حذف المهمة',()=>{s.rows=s.rows.filter(q=>q!==r);for(const q of s.rows){if(q.parent===r.id)q.parent='';if(q.after===r.id)q.after='';}save();draw();}));
   root.append(box);
  }
  if(!times.size)return;
  const min=Math.min(...Array.from(times.values(),v=>v.start)),max=Math.max(min+1,...Array.from(times.values(),v=>v.end));
  const chart=el('section');chart.append(el('h3','المخطط الزمني'));
  for(const r of s.rows){const {start,end}=times.get(r.id),bar=el('div');bar.style.cssText='background:#147970;min-width:4px;height:12px';bar.style.marginInlineStart=(100*(start-min)/(max-min))+'%';bar.style.width=(100*(end-start)/(max-min))+'%';const date=d=>new Date(d*86400000).toISOString().slice(0,10);chart.append(el('p',r.name+' · '+date(start)+' — '+date(Math.max(start,end-1))),bar);}
  root.append(chart);
 }draw();
}
