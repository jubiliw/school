// Multiples of three keep all nonfinal base64 segments unpadded.
export const partBytes=192*1024;
export const maxFilmBytes=12*1024*1024;
export function validFilm(file){
 return file&&typeof file.id==='string'&&/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(file.id)&&
  ['video/mp4','video/webm'].includes(file.mime)&&Number.isSafeInteger(file.size)&&file.size>0&&file.size<=maxFilmBytes;
}
export const partCount=file=>Math.ceil(file.size/partBytes);

export async function uploadFilm(blob,put,active){
 const file={id:crypto.randomUUID(),size:blob.size,mime:blob.type.split(';')[0]};
 if(!validFilm(file))return null;
 for(let part=0;part<partCount(file);part++){
  if(!active())return null;
  const slice=blob.slice(part*partBytes,(part+1)*partBytes);
  const data=await new Promise((resolve,reject)=>{
   const reader=new FileReader();reader.onload=()=>resolve(reader.result.split(',')[1]);reader.onerror=()=>reject(reader.error);reader.readAsDataURL(slice);
  });
  await put({file,part,data});
 }
 return file;
}

export async function downloadFilm(file,get,active){
 if(!validFilm(file))throw Error('مرجع الفيلم غير صالح.');
 const chunks=[];
 for(let part=0;part<partCount(file);part++){
  if(!active())return null;
  const {data}=await get(part);
  const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0));
  if(bytes.length!==Math.min(partBytes,file.size-part*partBytes))throw Error('تعذّر تحميل الفيلم كاملًا.');
  chunks.push(bytes);
 }
 return new Blob(chunks,{type:file.mime});
}
