import {el,field,select,button} from '../office-common/ui.mjs';
import {browse,leases,routes,routerPool} from './dsl.mjs';
const ports=['LAN1','LAN2','Coaxial','LAN','Internet','Ethernet','Port0','Modem4','Ethernet6','FastEthernet0'];
export function settings(box,d,save){
 function flag(key,title){const n=el('input');n.type='checkbox';n.checked=!!d[key];n.onchange=()=>{d[key]=n.checked;save();};box.append(field(title,n));}
 if(['pc','printer'].includes(d.type))flag('auto','الحصول على العنوان عبر DHCP');
 if(d.type==='router'){
  flag('localDhcp','توزيع عناوين DHCP محليًا');
  for(const [key,title] of [['localIp','عنوان الموجّه (/24)'],['poolStart','رقم أول مضيف'],['poolSize','عدد العناوين']]){
   const n=el('input');n.type=key==='localIp'?'text':'number';n.value=d[key]??'';n.dir='ltr';
   n.onchange=()=>{d[key]=n.value;save();};box.append(field(title,n));
  }
  const pool=routerPool(d);
  box.append(el('output',pool?pool.first+' — '+pool.last:(d.localDhcp?'تحقق من العنوان والنطاق':'التوزيع المحلي متوقف')));
  const answer=select('هل يشمل النطاق المضيف 150؟',[['','اختر'],['inside','داخل النطاق'],['outside','خارج النطاق']],v=>{d.poolAnswer=v;save();});
  answer.value=d.poolAnswer||'';box.append(field('المضيف 150',answer));
 }
 if(d.type==='cloud'){const n=select('المزوّد',[['','اختر'],['DSL','DSL'],['Cable','Cable']],v=>{d.provider=v;save();});n.value=d.provider||'';box.append(field('المزوّد',n));}
 if(d.type==='server'){
  flag('dhcp','خدمة DHCP');flag('dns','خدمة DNS');const n=el('input');n.value=d.record||'';n.dir='ltr';n.onchange=()=>{d.record=n.value.trim();save();};box.append(field('اسم الموقع المرتبط بالخادم',n));
 }
}
export function wiring(s,labels,save,change){
 const panel=el('fieldset');panel.append(el('legend','وصلات الشبكة الخارجية'));
 const devices=s.devices.filter(d=>!['pc','printer'].includes(d.type)),opts=devices.map(d=>[d.id,d.name||labels[d.type]]);
 const portOptions=ports.map(v=>[v,v]),a=select('من الجهاز',opts,()=>{}),b=select('إلى الجهاز',opts,()=>{}),p=select('من المنفذ',portOptions,()=>{}),q=select('إلى المنفذ',portOptions,()=>{}),c=select('الكابل',[['cross','نحاسي متقاطع'],['coax','محوري'],['copper','نحاسي مباشر'],['phone','هاتف']],()=>{});
 const msg=el('output');panel.append(field('من',a),p,field('إلى',b),q,c,button('توصيل',()=>{
  if(!a.value||!b.value||a.value===b.value){msg.textContent='اختر جهازين مختلفين';return;}
  const links=s.links||=[];const occupied=(id,port)=>links.some(l=>l.from===id&&l.output===port||l.to===id&&l.input===port);
  if(occupied(a.value,p.value)||occupied(b.value,q.value)){msg.textContent='المنفذ مستخدم';return;}
  links.push({from:a.value,to:b.value,output:p.value,input:q.value,cable:c.value});save();
 }),msg);
 const label=id=>opts.find(o=>o[0]===id)?.[1]||'';
 for(const l of s.links||[]){const row=el('p',label(l.from)+' ('+l.output+') ↔ '+label(l.to)+' ('+l.input+') ');row.append(button('فصل',()=>{s.links=s.links.filter(x=>x!==l);save();}));panel.append(row);}
 for(const path of routes(s))for(const lease of leases(s,path))panel.append(el('p',(s.devices.find(d=>d.id===lease.id)?.name||'جهاز')+' · '+lease.ip));
 const pcs=s.devices.filter(d=>d.type==='pc').map(d=>[d.id,d.name||'حاسب']);if(pcs.length){
  const source=select('حاسب التصفح',pcs,()=>{}),url=el('input'),answer=el('output');url.dir='ltr';url.placeholder='اسم الموقع';url.value=s.visit?.url||'';source.value=s.visit?.from||pcs[0][0];
  function show(){answer.textContent=s.visit?(browse(s,s.visit.from,s.visit.url)?'وصل الطلب إلى خادم الموقع داخل الشبكة':'تعذّر الوصول إلى الموقع'):'';}show();
  panel.append(field('حاسب التصفح',source),field('عنوان الموقع',url),button('زيارة',()=>{s.visit={from:source.value,url:url.value};change(structuredClone(s));show();}),answer);
 }
 return panel;
}
