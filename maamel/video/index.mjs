export {mount} from '../studio/video.mjs';

import {el} from '../office-common/ui.mjs';
import {showBoard} from '../studio/storyboard.mjs';
export function mountReview(host,state){
 const root=el('section'),clips=state.clips||[];
 root.dir='rtl';root.append(el('h3',state.projectName||'مشروع الفيلم'));
 host.replaceChildren(root);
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
}
