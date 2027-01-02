import {topologyType} from './topology.mjs';
import {routeGrade} from './packet-routes.mjs';
import {gradePackets} from './packets.mjs';
import {gradeSpeeds} from './speeds.mjs';
import {gradeDsl,routerPool,cableTopology} from './dsl.mjs';
export const tasks=[
 {id:'router-dhcp-range',page:393,title:'ضبط نطاق DHCP للموجّه',instructions:'أضف موجّهًا واضبط عنوانه المحلي على 192.168.0.1 في شبكة /24. فعّل DHCP، واجعل أول مضيف 100 والعدد 50. اقرأ آخر عنوان متاح وحدد هل يشمل النطاق المضيف 150.'},
 {id:'cable-two-lans',page:394,title:'اتصال شبكتين محليتين بإنترنت الكابل',instructions:'أضف حاسبًا لكل من موزع ومبدّل. صل الموزع بمنفذ LAN1 بكابل متقاطع والمبدّل بمنفذ LAN2 بكابل مباشر، مستخدمًا منفذ Ethernet في كليهما. صل Internet بالمودم عبر Ethernet، ثم المنفذين Coaxial في المودم والسحابة بكابل محوري. اختر Cable، وصل Ethernet6 بالخادم على FastEthernet0 بكابل مباشر.'},
 {id:'address-bits',page:363,title:'تمثيل العنوان بأربعة مقاطع',instructions:'كوّن العنوان 192.168.132.30 في لوحة IPv4 باستخدام مفاتيح البتات. قارن وزن كل بت بالقيمة العشرية للمقطع.'},
 {id:'read-octets',page:379,title:'قراءة عنوان ثنائي',instructions:'اضبط مقاطع العنوان على 11100010 10101100 00110100 10001010 من اليسار إلى اليمين واقرأ عنوانه العشري.'},
 {id:'wire-ring',page:344,title:'بناء مخطط حلقي',instructions:'صِل الأجهزة الخمسة في حلقة واحدة بحيث يتصل كل جهاز بجارين. تحقق من الشكل في الرسم.'},
 {id:'wire-star',page:345,title:'بناء مخطط نجمي',instructions:'اختر جهازًا مركزيًا وصله بكل جهاز آخر. تحقق من أن كل طرف متصل بالمركز وحده.'},
 {id:'wire-mesh',page:345,title:'بناء شبكة كاملة',instructions:'ارسم وصلة مستقلة بين كل زوج من الأجهزة الخمسة. احسب عدد الوصلات وتحقق من اكتمال الشبكة.'},

 {id:'configure-printer',page:374,title:'إعداد عنوان الطابعة الثابت',instructions:'أضف موزعًا وحاسبًا وطابعة. صِل الجهازين بالموزع واضبط عنوان الحاسب 192.168.0.1 والطابعة 192.168.0.3 بالقناع 255.255.255.0.'},
 {id:'inspect-host',page:375,title:'التحقق من إعداد بطاقة الشبكة',instructions:'في المعمل عيّن للحاسب 192.168.0.1 والقناع 255.255.255.0. اعرض تكوين الجهاز واقرأ عنوان البطاقة وقناعها.'},
 {id:'printer-reply',page:376,title:'التحقق من وصول الحاسب إلى الطابعة',instructions:'أنشئ شبكة الموزع مع الحاسب 192.168.0.1 والطابعة 192.168.0.3. تحقّق من وصول الرد من الطابعة عبر اختبار الاتصال داخل النموذج.'},
{id:'packet-routes',page:58,title:'زمن انتقال ثلاث حزم',instructions:'استخدم وصلات شبكة ص58. تبدأ الحزم من X في الوقت نفسه عبر A وB وC على الترتيب. اختر أقصر مسار متاح لكل حزمة إلى Y، ثم قارن زمن آخر حزمة بوقت وصول الأخريين.'},{id:"packet-mail",page:276,title:"كيف تصل الرسالة في حزم؟",instructions:"اكتب رسالة بريد تدريبية، واختر بروتوكول البريد. أرسلها في أكثر من حزمة، ثم رتّب الحزم بحسب أرقامها وأعد تجميع الرسالة."},{id:'compare-speeds',page:283,title:'مقارنة سرعتي اتصال',instructions:'قس سرعة التنزيل والرفع واكتب النتيجتين. أدخل قراءتي زميلك وقارن الاتجاهين، ثم فسّر الفرق المحتمل.'},{id:'dsl-lan',page:395,title:'إنشاء اتصال إنترنت DSL',instructions:'اربط الموزع بالموجّه، ثم بالمودم والسحابة والخادم. اضبط مزوّد DSL، ومنافذ Modem4 وEthernet6، وخدمتي DHCP وDNS، وفعّل العنونة التلقائية للحواسيب والطابعة. اختبر زيارة cisco.com من حاسب الشبكة.'},{id:'wired-lan',page:380,title:'بناء شبكة محلية',instructions:'اربط ثلاثة حواسيب وطابعة بموزع، وسمّ الأجهزة. اضبط عناوين الحواسيب 169.254.151.22 و169.254.72.209 و169.254.231.56 والطابعة 169.254.3.59 بقناع 255.255.0.0. اختبر الاتصال من الحاسب الأول إلى الطابعة.'}];
export const initial=task=>({devices:[],probe:null,...((task?.id||task)==='packet-routes'?{routeTask:true}:{}),...((task?.id||task)==='packet-mail'?{packetTask:true}:{}),...((task?.id||task)==='compare-speeds'?{speedTask:true}:{})});
const addresses=['169.254.151.22','169.254.72.209','169.254.231.56','169.254.3.59'];
function ipv4(value){
 if(typeof value!=='string'||!/^\d{1,3}(\.\d{1,3}){3}$/.test(value))return null;
 const parts=value.split('.').map(Number);
 return parts.some(p=>p>255)?null:parts.reduce((n,p)=>n*256+p,0);
}
export function reachable(devices,a,b){
 const x=devices.find(d=>d.id===a),y=devices.find(d=>d.id===b);
 if(!x||!y||x===y||!x.hub||x.hub!==y.hub||!devices.some(d=>d.id===x.hub&&['hub','switch'].includes(d.type)))return false;
 const ip=ipv4(x.ip),peer=ipv4(y.ip),mask=ipv4(x.mask),other=ipv4(y.mask);
 if([ip,peer,mask,other].includes(null)||!mask||!other)return false;
 for(const m of [mask,other]){const inv=~m>>>0;if((inv&(inv+1))!==0||(ip&m)!==(peer&m))return false;}
 return [ip,peer].every(address=>devices.filter(d=>d.hub===x.hub&&ipv4(d.ip)===address).length===1);
}
export function grade(s,id){
 const task=id?.id||id;
 if(['address-bits','read-octets'].includes(task)){
  const expected=task==='address-bits'?[192,168,132,30]:[226,172,52,138];
  const correct=expected.filter((n,i)=>s?.octets?.[i]===n).length;
  return {score:25*correct,feedback:'المقاطع المطابقة من أربعة: '+correct};
 }
 if(['wire-ring','wire-star','wire-mesh'].includes(task))return {score:topologyType(s?.topologyLinks)===task.slice(5)?100:0,feedback:'افحص عدد جيران كل جهاز في الرسم.'};
 if((id?.id||id)==='packet-routes')return routeGrade(s?.packetRoutes);
 if((id?.id||id)==='packet-mail')return gradePackets(s?.packet);
 if((id?.id||id)==='compare-speeds')return gradeSpeeds(s?.speeds);
 if(task==='cable-two-lans')return cableTopology(s||initial());
 if(task==='router-dhcp-range'){
  const ready=s?.devices?.some(d=>d.type==='router'&&d.localIp==='192.168.0.1'&&routerPool(d)?.first==='192.168.0.100'&&routerPool(d)?.last==='192.168.0.149'&&d.poolAnswer==='outside');
  return {score:ready?100:0,feedback:'تحقق من إعدادات النطاق، ثم حدّد موضع المضيف 150 بالنسبة إليه.'};
 }
 if((id?.id||id)==='dsl-lan')return gradeDsl(s||initial());
 const ds=Array.isArray(s?.devices)?s.devices.filter(d=>d&&typeof d.id==='string'):[],hosts=ds.filter(d=>['pc','printer'].includes(d.type));
 if(['configure-printer','inspect-host','printer-reply'].includes(id?.id||id)){
  const pc=hosts.find(d=>d.type==='pc'&&d.ip==='192.168.0.1'&&d.mask==='255.255.255.0');
  const printer=hosts.find(d=>d.type==='printer'&&d.ip==='192.168.0.3'&&d.mask==='255.255.255.0');
  const ok=pc&&printer&&reachable(ds,pc.id,printer.id);
  const checks=(id?.id||id)==='inspect-host'?[pc,pc&&s.inspected?.id===pc.id&&s.inspected.ip===pc.ip&&s.inspected.mask===pc.mask]:[pc,printer,ok];
  if((id?.id||id)==='printer-reply')checks.push(ok&&s.probe?.from===pc.id&&s.probe.to===printer.id);
  return {score:Math.round(100*checks.filter(Boolean).length/checks.length),feedback:'يُراجع عنوان الجهاز والقناع والتوصيل ونتيجة النشاط.'};
 }
 const match=addresses.map((ip,i)=>hosts.find(d=>d.ip===ip&&d.type===(i===3?'printer':'pc')&&d.mask==='255.255.0.0'));
 const structure=hosts.filter(d=>d.type==='pc').length===3&&hosts.filter(d=>d.type==='printer').length===1;
 const connected=structure&&ds.some(h=>h.type==='hub'&&hosts.every(d=>d.hub===h.id));
 const tested=match[0]&&match[3]&&s.probe?.from===match[0].id&&s.probe?.to===match[3].id&&reachable(ds,s.probe.from,s.probe.to);
 const checks=[structure,connected,structure&&hosts.every(d=>d.name?.trim()),...match,tested];
 return {score:Math.round(100*checks.filter(Boolean).length/checks.length),feedback:'تُفحص أنواع الأجهزة وتوصيلاتها وأسماؤها والعناوين والأقنعة ونتيجة اختبار الاتصال.'};
}
