import {button,el,field} from '../office-common/ui.mjs';

export const videoURL='https://فيديو.test/';
const catalog=[
 {id:'water',title:'جدة · رحلة قارب على البحر',keywords:'ميناء بحر قوارب'},
 {id:'palm',title:'جدة · النخيل على الساحل',keywords:'نخلة أشجار حديقة'}
];
export function findVideos(query){
 const words=query.trim().split(/\s+/);
 return catalog.filter(item=>words.every(word=>(item.title+' '+item.keywords).includes(word)));
}
export function playedResult(receipt){
 return Boolean(receipt?.query?.trim()&&findVideos(receipt.query).some(item=>item.id===receipt.id));
}
export function videoSearch(host,state,save){
 let query=state.query||'';
 const form=el('form'),input=el('input'),submit=el('button','بحث'),list=el('div'),preview=el('section');
 input.maxLength=100;input.value=query;form.append(field('كلمات بحث الفيديو',input),submit);
 host.append(el('h3','مقاطع تعليمية مرسومة'),form,list,preview);
 function render(){
  list.replaceChildren();preview.replaceChildren();
  const hits=findVideos(query);list.append(el('p',hits.length+' نتائج'));
  for(const item of hits)list.append(button(item.title,async()=>{
   preview.replaceChildren();const player=el('video');player.controls=true;player.playsInline=true;player.style.maxWidth='100%';player.setAttribute('aria-label',item.title);
   preview.append(el('h4',item.title),player);
   try{const {clips}=await import('./training-clips.mjs');if(!player.isConnected)return;
    player.addEventListener('playing',()=>{state={...state,played:{id:item.id,query}};save(state);},{once:true});
    player.src='data:video/mp4;base64,'+clips[item.id];
   }catch{if(player.isConnected)preview.append(el('p','تعذّر تحميل المقطع. افتحه مجددًا.'));}
  }));
 }
 form.onsubmit=e=>{e.preventDefault();query=input.value.trim();state={...state,query};save(state);render();};render();
}
