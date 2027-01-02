import {el,button} from '../office-common/ui.mjs';
import {deviceIdentity} from './android-sign.mjs';
import {buildApk,projectDigest} from './android-export.mjs';

export function mountExport(host,project,save){
 const status=el('output'),download=el('a','تنزيل ملف APK');
 let active=true,url='';
 const prepare=button('تجهيز ملف APK',async()=>{
  prepare.disabled=true;
  status.textContent='جارٍ بناء التطبيق وتوقيعه على جهازك…';
  try{
   if(!project.name.trim()||!project.screens[0].components.length)throw Error('أدخل اسم المشروع وأضف مكونًا للشاشة الأولى في المصمم.');
   if(!project.androidId){project.androidId=crypto.randomUUID().replaceAll('-','');save();}
   const response=await fetch('/inventor/android-player.js');
   if(!response.ok)throw Error('تعذّر تحميل مشغّل التطبيق.');
   const player=await response.text();
   if(!player.trim()||player.trimStart().startsWith('<'))throw Error('تعذّر تحميل مشغّل التطبيق.');
   const file=await buildApk(project,await deviceIdentity(),player),digest=await projectDigest(project);
   if(!active)return;
   url=URL.createObjectURL(file);download.href=url;download.download=project.name.replace(/[^\p{L}\p{N}._-]+/gu,'-').slice(0,80)+'.apk';
   download.onclick=()=>{project.androidExport={digest,bytes:file.size,fileName:download.download};save();};
   status.textContent='الحزمة جاهزة للتنزيل.';host.append(download);
  }catch(error){if(active){status.textContent=error.message;prepare.disabled=false;}}
 });
 host.append(el('h3',project.name||'تطبيق Android'),el('p','تتضمن الحزمة شاشات مشروعك وصوره ولبناته. يمكن فتح الملف على جهاز Android بعد تنزيله.'),prepare,status);
 return ()=>{active=false;if(url)URL.revokeObjectURL(url);};
}
