// Leave room for subsequent edits and the assignment request envelope.
const workBudget=560*1024;

export async function attachExport(state,blob){
 const mime=blob.type.split(';')[0].toLowerCase();
 if(!['video/mp4','video/webm'].includes(mime)||!blob.size)return false;
 const bytes=new TextEncoder().encode(JSON.stringify(state)).length;
 if(bytes+4*Math.ceil(blob.size/3)+64>workBudget)return false;
 const data=await new Promise((resolve,reject)=>{
  const reader=new FileReader();
  reader.onload=()=>resolve(reader.result);
  reader.onerror=()=>reject(reader.error);
  reader.readAsDataURL(blob.slice(0,blob.size,mime));
 });
 state.lastExport.media=data;
 return true;
}

export function reviewSource(exported){
 const data=exported?.media;
 return typeof data==='string'&&data.length<=workBudget&&/^data:video\/(?:webm|mp4);base64,[A-Za-z0-9+/]+={0,2}$/.test(data)?data:null;
}
