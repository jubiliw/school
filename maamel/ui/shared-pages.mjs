import {el,button,field} from '../office-common/ui.mjs';
export function mountSharedPages(container,request,isDocument){
 const pane=el('details'),list=el('div'),section=el('input'),title=el('input'),body=el('textarea'),status=el('output');
 let key,version,dirty=false,locked=false,dead=false,seq=0;
 section.maxLength=title.maxLength=100;body.maxLength=6000;
 function choose(p){
  if(dirty&&!confirm('استبدال مسودتك بالصفحة المختارة؟'))return;
  key=p.pageId;version=p.version;section.value=p.section;title.value=p.title;body.value=p.body;dirty=false;status.textContent='';
 }
 function blank(){return {pageId:isDocument?'national-day':crypto.randomUUID(),version:0,section:isDocument?'اليوم الوطني':'',title:isDocument?'G10.S1.2.1_Saudi_Unification_day':'',body:''};}
 async function refresh(){
  const latest=++seq;
  try{const result=await request();if(dead||latest!==seq)return;list.replaceChildren();
   for(const p of result.pages)list.append(button(p.section+' · '+p.title,()=>{if(!locked)choose(p);}));
   if(isDocument&&result.pages[0]&&!dirty&&!locked)choose(result.pages[0]);
  }catch(e){if(!dead)status.textContent=e.message;}
 }
 const save=button('حفظ للفصل',async()=>{
  if(locked)return;locked=true;save.disabled=true;section.readOnly=title.readOnly=body.readOnly=true;
  try{const result=await request('PUT',{pageId:key,version,section:section.value,title:title.value,body:body.value});if(dead)return;version=result.version;dirty=false;status.textContent='حُفظت الصفحة لزملاء الواجب.';await refresh();}
  catch(e){if(!dead)status.textContent=e.message+' مسودتك ما زالت في المحرر.';}
  finally{locked=false;save.disabled=false;section.readOnly=title.readOnly=isDocument;body.readOnly=false;}
 });
 for(const n of [section,title,body])n.oninput=()=>{dirty=true;};
 pane.append(el('summary',isDocument?'تحرير مستند اليوم الوطني مع الفصل':'دفتر الفصل المشترك'),list,button('تحديث الصفحات',refresh));
 if(!isDocument)pane.append(button('صفحة جديدة',()=>{if(!locked)choose(blank());}));
 pane.append(field('القسم',section),field('عنوان الصفحة',title),field('محتوى يراه زملاء الواجب',body),save,status);
 choose(blank());section.readOnly=title.readOnly=isDocument;pane.ontoggle=()=>{if(pane.open)refresh();};container.append(pane);
 return ()=>{dead=true;pane.remove();};
}
