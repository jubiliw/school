export {mount} from '../studio/video.mjs';

import {downloadFilm,validFilm} from './film-parts.mjs';
import {reviewSource} from './export-copy.mjs';
import {el} from '../office-common/ui.mjs';
import {showBoard} from '../studio/storyboard.mjs';
export function mountReview(host,state,getPart){
 const root=el('section'),clips=state.clips||[];
 root.dir='rtl';root.append(el('h3',state.projectName||'مشروع الفيلم'));
 host.replaceChildren(root);
 const source=reviewSource(state.lastExport);
 if(source){
  const title=el('h4','آخر فيلم مصدّر · '+(state.lastExport.name||'فيلم الطالب'));
  const player=el('video');player.controls=true;player.playsInline=true;player.preload='metadata';player.style.maxWidth='100%';
  player.setAttribute('aria-label',title.textContent);player.src=source;root.append(title,player);
 }
 let url=null,closed=false;
 if(!source&&getPart&&validFilm(state.lastExport?.file)){
  const play=el('button','تحميل الفيلم المسلّم'),status=el('output');play.type='button';
  root.append(play,status);
  play.onclick=async()=>{
   play.disabled=true;status.textContent='جارٍ تحميل الفيلم…';
   try{
    const blob=await downloadFilm(state.lastExport.file,getPart,()=>!closed&&root.isConnected);
    if(!blob||closed||!root.isConnected)return;
    url=URL.createObjectURL(blob);const player=el('video');player.controls=true;player.playsInline=true;
    player.style.maxWidth='100%';player.src=url;player.setAttribute('aria-label',state.lastExport.name||'الفيلم المسلّم');
    play.replaceWith(player);status.textContent='';
   }catch(error){status.textContent=error.message;play.disabled=false;}
  };
 }
 if(clips.length){
  root.append(el('h4','ترتيب المقاطع'),el('p','تعرض هذه النسخة قرارات المونتاج المحفوظة. تبقى ملفات الوسائط الأصلية على جهاز الطالب.'));
  const list=el('ol');
  for(const clip of clips){
   const entry=el('li'),timing='من '+clip.start+' إلى '+clip.end+' ثانية';
   entry.append(el('strong',clip.name),el('p',timing));
   if(clip.caption)entry.append(el('p',clip.caption));
   list.append(entry);
  }
  root.append(list);
 }
 if(state.storyboard?.length){
  const board=el('div');root.append(el('h4','لوحة القصة'),board);showBoard(board,state.storyboard,null);
 }else if(!clips.length)root.append(el('p','لا توجد مقاطع أو لوحة قصة في هذه المحاولة.'));
 return ()=>{closed=true;if(url)URL.revokeObjectURL(url);};
}
