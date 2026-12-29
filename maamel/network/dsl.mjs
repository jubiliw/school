export const equipment={switch:'مبدّل',cableModem:'مودم الكابل',router:'موجّه لاسلكي',modem:'مودم DSL',cloud:'سحابة الإنترنت',server:'خادم الويب'};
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

export function routerPool(router){
 if(!router.localDhcp)return null;
 const octets=String(router.localIp||'').split('.');
 if(octets.length!==4||octets.some(s=>!/^\d{1,3}$/.test(s)||Number(s)>255))return null;
 const prefix=octets.slice(0,3).map(Number).join('.')+'.';
 const host=Number(octets[3]),first=Number(router.poolStart),count=Number(router.poolSize),last=first+count-1;
 if(!Number.isInteger(first)||!Number.isInteger(count)||first<1||count<1||last>254||host<1||host>254||(host>=first&&host<=last))return null;
 return {first:prefix+first,last:prefix+last};
}

export function cableTopology(s){
 const devices=s.devices||[];
 const checks=devices.filter(d=>d.type==='router').map(router=>{
  const linked=(a,type,cable,out,input)=>devices.filter(b=>b.type===type&&isLinked(s,a,b,[a.type,type,cable,out,input]));
  const local=(type,port,cable)=>linked(router,type,cable,port,'Ethernet').some(h=>devices.some(d=>d.type==='pc'&&d.hub===h.id));
  const modems=linked(router,'cableModem','copper','Internet','Ethernet');
  const clouds=modems.flatMap(m=>linked(m,'cloud','coax','Coaxial','Coaxial')).filter(d=>d.provider==='Cable');
  return [local('hub','LAN1','cross'),local('switch','LAN2','copper'),modems.length>0,clouds.length>0,clouds.some(c=>linked(c,'server','copper','Ethernet6','FastEthernet0').length>0)];
 });
 return {score:Math.max(0,...checks.map(c=>20*c.filter(Boolean).length)),feedback:'يفحص المعمل فرعي الشبكة المحلية واتصال الموجّه بمودم الكابل والسحابة والخادم.'};
}
