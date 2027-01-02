import {addressPanel} from './address-panel.mjs';
import {topologyPanel} from './topology.mjs';
import {routePanel} from './packet-routes.mjs';
import {packetPanel} from './packets.mjs';
import {speedPanel} from './speeds.mjs';
import {button,el,field,select} from '../office-common/ui.mjs';
import {initial,reachable} from './model.mjs';
import {equipment} from './dsl.mjs';
import {settings,wiring} from './dsl-ui.mjs';
const labels={...equipment,hub:'موزع',pc:'حاسب',printer:'طابعة'};
export function mount(host,input,change){
 const state=structuredClone(input||initial()),root=el('section'),bar=el('nav'),list=el('div'),test=el('fieldset');
 root.dir='rtl';root.append(el('h2','مساحة الشبكة المحلية'),bar,list,test);host.replaceChildren(root);
 const packets=packetPanel(state,change);if(state.packetTask)root.prepend(packets);else root.append(packets);
 const routes=routePanel(state,change);if(state.routeTask)root.prepend(routes);else root.append(routes);
 const speeds=speedPanel(state,change);if(state.speedTask)root.prepend(speeds);else root.append(speeds);
 root.append(addressPanel(state,change),topologyPanel(state,change));
 function save(){state.visit=null;state.probe=null;change(structuredClone(state));draw();}
 function options(ds){return ds.map(d=>[d.id,d.name||labels[d.type]]);}
 for(const type of Object.keys(labels))bar.append(button('إضافة '+labels[type],()=>{
  if(state.devices.length>=64)return;
  state.devices.push({id:crypto.randomUUID(),type,name:'',ip:'',mask:'',hub:''});save();
 }));
 function draw(){
  list.replaceChildren();const hubs=state.devices.filter(d=>['hub','switch'].includes(d.type));
  for(const d of state.devices){
   const box=el('fieldset');box.append(el('legend',labels[d.type]));
   for(const [key,title] of (!['pc','printer'].includes(d.type)?[['name','اسم العرض']]:[['name','اسم العرض'],['ip','عنوان IPv4'],['mask','قناع الشبكة']])){
    const n=el('input');n.value=d[key];n.dir=key==='name'?'auto':'ltr';n.maxLength=key==='name'?70:15;
    n.oninput=()=>{d[key]=n.value;state.visit=null;state.probe=null;change(structuredClone(state));drawTest();};n.onchange=()=>draw();box.append(field(title,n));
   }
   if(['pc','printer'].includes(d.type)){
    const report=el('pre');report.dir='ltr';
    box.append(button('عرض تكوين الجهاز · ipconfig',()=>{
     report.textContent=['FastEthernet0','IPv4: '+(d.ip||'—'),'Subnet mask: '+(d.mask||'—')].join('\n');
     state.inspected={id:d.id,ip:d.ip,mask:d.mask};change(structuredClone(state));
    }),report);
   }
   settings(box,d,save);
   if(['pc','printer'].includes(d.type)){const target=select('كابل مباشر',[['','غير متصل'],...options(hubs)],v=>{d.hub=v;save();});target.value=d.hub;box.append(field('كابل مباشر إلى',target));}
   box.append(button('حذف الجهاز',()=>{state.devices=state.devices.filter(n=>n!==d);state.links=(state.links||[]).filter(l=>l.from!==d.id&&l.to!==d.id);for(const n of state.devices)if(n.hub===d.id)n.hub='';save();}));list.append(box);
  }
  if(state.devices.some(d=>equipment[d.type]))list.append(wiring(state,labels,save,change));
  drawTest();
 }
 function drawTest(){
  test.replaceChildren(el('legend','اختبار الاتصال داخل النموذج'));const hosts=options(state.devices.filter(d=>['pc','printer'].includes(d.type)));if(hosts.length<2)return;
  const from=select('المصدر',hosts,()=>{}),to=select('الوجهة',hosts,()=>{});from.value=state.probe?.from||hosts[0][0];to.value=state.probe?.to||hosts.at(-1)[0];
  test.append(field('من',from),field('إلى',to),button('ping',()=>{state.probe={from:from.value,to:to.value};change(structuredClone(state));drawTest();}));
  if(state.probe)test.append(el('output',reachable(state.devices,state.probe.from,state.probe.to)?'وصل الرد':'تعذّر الاتصال'));
 }
 draw();
}
