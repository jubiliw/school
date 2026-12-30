// Android APK Signature Scheme v2. WebCrypto performs all key generation and signing.
const utf8=new TextEncoder();
const octets=(...n)=>Uint8Array.of(...n);
function join(...parts){
 const out=new Uint8Array(parts.reduce((n,p)=>n+p.length,0));
 let at=0;
 for(const p of parts){out.set(p,at);at+=p.length;}
 return out;
}
function u32(n){
 const out=new Uint8Array(4);new DataView(out.buffer).setUint32(0,n,true);return out;
}
const u64=n=>join(u32(n),u32(0));
const field=bytes=>join(u32(bytes.length),bytes);
function der(tag,...parts){
 const bytes=join(...parts),length=[];
 for(let n=bytes.length;n;n=Math.floor(n/256))length.unshift(n%256);
 const size=bytes.length<128?[bytes.length]:[128+length.length,...length];
 return join(octets(tag,...size),bytes);
}
const sequence=(...parts)=>der(0x30,...parts);
const hash=async bytes=>new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
const sign=async(key,bytes)=>new Uint8Array(await crypto.subtle.sign('RSASSA-PKCS1-v1_5',key,bytes));

export async function newIdentity(){
 const keys=await crypto.subtle.generateKey({name:'RSASSA-PKCS1-v1_5',hash:'SHA-256',modulusLength:2048,publicExponent:octets(1,0,1)},false,['sign','verify']);
 const spki=new Uint8Array(await crypto.subtle.exportKey('spki',keys.publicKey));
 const algorithm=sequence(der(6,octets(42,134,72,134,247,13,1,1,11)),der(5));
 const issuer=sequence(der(0x31,sequence(der(6,octets(85,4,3)),der(12,utf8.encode('Maamel student app')))));
 const validity=sequence(der(23,utf8.encode('200101000000Z')),der(24,utf8.encode('20991231235959Z')));
 const serial=crypto.getRandomValues(new Uint8Array(16));serial[0]=(serial[0]&127)||1;
 const tbs=sequence(der(2,serial),algorithm,issuer,validity,issuer,spki);
 const certificate=sequence(tbs,algorithm,der(3,octets(0),await sign(keys.privateKey,tbs)));
 return {key:keys.privateKey,spki,certificate};
}
export async function deviceIdentity(){
 const db=await new Promise((resolve,reject)=>{
  const req=indexedDB.open('maamel-android-signing',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('keys');
  req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
 });
 try{
  const read=()=>new Promise((resolve,reject)=>{
   const get=db.transaction('keys').objectStore('keys').get('local');
   get.onsuccess=()=>resolve(get.result);get.onerror=()=>reject(get.error);
  });
  const existing=await read();if(existing)return existing;
  const identity=await newIdentity();
  await new Promise((resolve,reject)=>{
   const tx=db.transaction('keys','readwrite');const add=tx.objectStore('keys').add(identity,'local');
   add.onerror=e=>{if(add.error.name==='ConstraintError')e.preventDefault();};
   tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error);
  });
  return await read();
 }finally{db.close();}
}
export async function signArchive(unsigned,identity){
 const zip=new Uint8Array(await unsigned.arrayBuffer());
 // The shared ZIP writer emits a single disk archive without a ZIP comment.
 const eocd=zip.slice(-22),view=new DataView(eocd.buffer),centralAt=view.getUint32(16,true);
 if(view.getUint32(0,true)!==0x06054b50||centralAt>zip.length-22)throw Error('تعذر قراءة بنية الحزمة');
 const local=zip.subarray(0,centralAt),central=zip.subarray(centralAt,-22),chunks=[];
 for(const part of [local,central,eocd]){
  for(let offset=0;offset<part.length;offset+=1048576){
   const chunk=part.subarray(offset,offset+1048576);
   chunks.push(await hash(join(octets(0xa5),u32(chunk.length),chunk)));
  }
 }
 const digest=await hash(join(octets(0x5a),u32(chunks.length),...chunks));
 const alg=u32(0x0103),signed=join(field(field(join(alg,field(digest)))),field(field(identity.certificate)),u32(0));
 const signature=await sign(identity.key,signed);
 const signer=join(field(signed),field(field(join(alg,field(signature)))),field(identity.spki));
 const pair=join(u32(0x7109871a),field(field(signer)));
 const size=u64(8+pair.length+24);
 const block=join(size,u64(pair.length),pair,size,utf8.encode('APK Sig Block 42'));
 view.setUint32(16,centralAt+block.length,true);
 return new Blob([local,block,central,eocd],{type:'application/vnd.android.package-archive'});
}
