import {manifest,dex} from './android-template.mjs';
import {archive} from '../studio/workbook-write.mjs';
import {signArchive} from './android-sign.mjs';
const bytes=base64=>Uint8Array.from(atob(base64),c=>c.charCodeAt(0));
import {projectData} from './project-data.mjs';
export async function projectDigest(p){
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(projectData(p))));
 return Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('');
}
function manifestFor(id){
 if(!/^[a-f0-9]{32}$/.test(id))throw Error('معرف تطبيق غير صالح');
 const xml=bytes(manifest),prefix='school.maamel.p',placeholder=prefix+'0'.repeat(32);
 for(const width of [1,2]){
  const name=Array.from(placeholder,c=>width===1?[c.charCodeAt(0)]:[c.charCodeAt(0),0]).flat();
  const pos=xml.findIndex((v,i)=>v===name[0]&&name.every((b,j)=>xml[i+j]===b));
  if(pos<0)continue;
  for(let i=0;i<id.length;i++)xml[pos+(prefix.length+i)*width]=id.charCodeAt(i);
  return xml;
 }
 throw Error('تعذر إعداد اسم حزمة التطبيق');
}
export async function buildApk(project,identity,player){
 const data=JSON.stringify(projectData(project)).replace(/</g,'\\u003c');
 const html='<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src &#39;none&#39;; script-src &#39;self&#39; file:; img-src data:; style-src &#39;unsafe-inline&#39;"><style>body{font:18px system-ui;margin:0}button,input,select{font:inherit;padding:.45em}.phone{min-height:90vh;display:flex;flex-direction:column;gap:.6em;padding:1em;background:#f7faf9 center/cover}.phone label{display:grid;gap:.4em}</style><main id="app"></main><script type="application/json" id="project">'+data+'</script><script src="player.js"></script></html>';
 const unsigned=archive([['AndroidManifest.xml',manifestFor(project.androidId)],['classes.dex',bytes(dex)],['assets/app.html',html],['assets/player.js',player]],'application/vnd.android.package-archive',true);
 return signArchive(unsigned,identity);
}
