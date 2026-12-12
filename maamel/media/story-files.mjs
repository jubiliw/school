import {archive} from '../studio/workbook-write.mjs'
import {unpack,wav} from '../av/model.mjs'
export function sourceLink(value){
 try{const u=new URL(value);return ['http:','https:'].includes(u.protocol)&&!u.username&&!u.password}catch{return false}
}
const safeName=value=>String(value||'').replace(/[^\p{L}\p{N} _-]/gu,'').trim().slice(0,70)
export function resourceFolder(story){
 const folder=story.folder==='G5.S2.2.2_Forest_Files'?story.folder:safeName(story.folder)||'Forest Files',entries=[],sources=[]
 for(const [i,s] of story.scenes.entries()){
  const title=safeName(s.subject||s.name)||'صورة'
  const raw=s.src.match(/^data:image\/jpeg;base64,([A-Za-z0-9+/]+=*)$/)
  if(!raw)throw Error('تعذرت قراءة إحدى الصور.')
  entries.push([folder+'/'+(i+1)+'-'+title+'.jpg',Uint8Array.from(atob(raw[1]),c=>c.charCodeAt(0))])
  sources.push([title,s.description,s.sourceUrl,s.license,s.videoUrl,s.minutes&&s.minutes+' دقيقة'].filter(Boolean).join('\n'))
 }
 const pcm=unpack(story.audio?.pcm)
 if(pcm?.length)entries.push([folder+'/الغابة.wav',wav(pcm)])
 entries.push([folder+'/روابط ومصادر.txt',sources.join('\n\n')])
 return archive(entries,'application/zip')
}
