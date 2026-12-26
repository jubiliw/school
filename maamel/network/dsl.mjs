export const equipment={router:'موجّه لاسلكي',modem:'مودم DSL',cloud:'سحابة الإنترنت',server:'خادم الويب'};
export const spans=[
 ['hub','router','coax','Coaxial','LAN'],
 ['router','modem','copper','Internet','Ethernet'],
 ['modem','cloud','phone','Port0','Modem4'],
 ['cloud','server','copper','Ethernet6','FastEthernet0']
];
function isLinked(s,left,right,spec){
 return (s.links||[]).some(l=>l.cable===spec[2]&&(
  (l.from===left.id&&l.to===right.id&&l.output===spec[3]&&l.input===spec[4])||
  (l.to===left.id&&l.from===right.id&&l.input===spec[3]&&l.output===spec[4])
 ));
}
export function routes(s){
 let paths=(s.devices||[]).filter(d=>d.type==='hub').map(d=>[d]);
 for(const spec of spans){
  paths=paths.flatMap(path=>s.devices.filter(d=>d.type===spec[1]&&isLinked(s,path.at(-1),d,spec)).map(d=>[...path,d]));
 }
 return paths.filter(path=>path[3].provider==='DSL');
}
export function leases(s,path){
 if(!path?.[4].dhcp)return [];
 return s.devices.filter(d=>['pc','printer'].includes(d.type)&&d.hub===path[0].id&&d.auto)
 .map((d,i)=>({id:d.id,ip:'192.168.0.'+(100+i)}));
}
export function browse(s,from,url){
 return /^(https?:\/\/)?cisco\.com\/?$/i.test(String(url).trim())&&routes(s).some(p=>p[4].dns&&p[4].record?.trim().toLowerCase()==='cisco.com'&&leases(s,p).some(l=>l.id===from));
}
export function gradeDsl(s){
 const devices=s.devices||[],paths=routes(s),hosts=devices.filter(d=>['pc','printer'].includes(d.type));
 const checks=spans.map(spec=>devices.some(a=>a.type===spec[0]&&devices.some(b=>b.type===spec[1]&&isLinked(s,a,b,spec))));
 checks.push(paths.length>0,paths.some(p=>p[4].dhcp&&p[4].dns&&p[4].record?.toLowerCase()==='cisco.com'),paths.some(p=>hosts.filter(d=>d.type==='pc').length>=3&&hosts.some(d=>d.type==='printer')&&leases(s,p).length===hosts.length),!!s.visit&&devices.find(d=>d.id===s.visit.from)?.type==='pc'&&browse(s,s.visit.from,s.visit.url));
 return {score:Math.round(100*checks.filter(Boolean).length/checks.length),feedback:'يفحص المعمل توافق المنافذ والكابلات ومسار DSL وخدمات الخادم وعناوين الأجهزة والوصول إلى الموقع داخل المحاكاة.'};
}
