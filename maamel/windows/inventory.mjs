import {fileBytes} from './archive.mjs'
const kinds={text:'مستند نصي',image:'صورة'}
const fields={
 original:[['name','اسم الملف'],['kind','النوع'],['raw','الحجم بالبايت'],['created','تاريخ الإنشاء'],['modified','تاريخ التعديل']],
 archive:[['name','اسم الملف'],['kind','النوع'],['raw','الحجم بالبايت'],['packed','الحجم المضغوط بالبايت']]
}
const projectIds=['plan','species','trees','park']
export function inventoryRows(state,location){
 const container=state.nodes.find(n=>n.id===location)
 if(!container)return []
 const archive=container.kind==='archive'
 if(!archive&&container.kind!=='folder')return []
 const items=archive?container.entries:state.nodes.filter(n=>n.parent===location)
 return items.filter(n=>kinds[n.kind]).map(n=>({
  id:n.id,section:archive?'archive':'original',name:n.name,kind:kinds[n.kind],raw:String(archive?n.raw:fileBytes(n)),
  ...(archive?{packed:String(n.packed)}:{created:day(n.createdAt),modified:day(n.modifiedAt)})
 }))
}
function day(time){return Number.isFinite(time)?new Date(time).toISOString().slice(0,10):'غير مسجل'}
export function recordRow(state,op){
 const row=inventoryRows(state,op.location).find(r=>r.id===op.entryId)
 if(!row||!projectIds.includes(row.id))throw Error('اختر ملفًا من ملفات المشروع.')
 const values={},reference={}
 for(const [key] of fields[row.section]){
  values[key]=String(op.values?.[key]??'').trim().slice(0,100)
  reference[key]=row[key]
 }
 const section=state.inventory?.[row.section]||{}
 state.inventory={...state.inventory,[row.section]:{...section,[row.id]:{values,reference}}}
}
export function tableComplete(state,section){
 return projectIds.every(id=>{
  const saved=state.inventory?.[section]?.[id]
  return saved&&fields[section].every(([key])=>typeof saved.reference?.[key]==='string'&&saved.values?.[key]===saved.reference[key])
 })
}
export function inventoryForm(form,state,location,commit){
 const node=(tag,text)=>{const el=document.createElement(tag);if(text)el.textContent=text;return el}
 const rows=inventoryRows(state,location).filter(r=>projectIds.includes(r.id))
 for(const section of Object.keys(fields)){
  const group=node('fieldset');group.append(node('legend',section==='original'?'جدول ملفات المجلد':'جدول ملفات الأرشيف'))
  for(const id of projectIds){
   const row=rows.find(r=>r.id===id&&r.section===section),saved=state.inventory?.[section]?.[id]
   if(!row&&!saved)continue
   const box=node('fieldset');box.append(node('legend',row?.name||saved.reference.name))
   if(row)box.append(node('p',fields[section].map(([k,title])=>title+' '+row[k]).join(' · ')))
   const inputs={}
   for(const [key,title] of fields[section]){
    const label=node('label',title+' '),input=node('input');input.value=saved?.values?.[key]||'';input.maxLength=100;input.disabled=!row
    label.append(input);box.append(label);inputs[key]=input
   }
   if(row){const save=node('button','حفظ الصف'),result=node('output');save.type='button';save.onclick=()=>{
    const values=Object.fromEntries(Object.entries(inputs).map(([k,v])=>[k,v.value]))
    if(commit({type:'inventory',location,entryId:id,values}))result.textContent='حُفظ الصف'
   };box.append(save,result)}
   group.append(box)
  }
  if(group.children.length>1)form.append(group)
 }
 if(!rows.length&&!state.inventory)form.append(node('p','افتح مجلد المشروع أو أرشيفه لبدء تدوين الخصائص.'))
}
