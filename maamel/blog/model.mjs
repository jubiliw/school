export const tasks=[
 {id:'city-history',title:'تدوينة مصوّرة عن تاريخ مدينتي',page:346,instructions:'اختر اسمًا للمدونة يتعلق بمدينتك. ابحث عن تاريخها واكتب تدوينة بعنوان وصفي. أدرج صورتين مختلفتين للمدينة من الفترة المختارة، واذكر المصدر وأضف رابط فيديو يوتيوب مناسبًا. عاين المشاركة ثم انشرها داخل المعمل وأضف تعليقًا تدريبيًا وردًا عليه.'},
 {id:'blog-video',title:'إدراج فيديو في التدوينة',page:338,instructions:'أضف إلى المشاركة مقطع فيديو من الجهاز أو رابط مقطع من يوتيوب. عاين النتيجة ثم انشرها داخل المعمل.'},
 {id:'profile-visibility',title:'خصوصية اسم العرض',page:333,instructions:'أنشئ المدونة باسم مستعار ثم افتح الملف الشخصي وأخفِ اسم العرض عن القرّاء واحفظ التغيير.'},
 {id:'blog-format',title:'تنسيق نص المشاركة',page:335,instructions:'اكتب عنوانًا ونصًا ثم حدد عبارة واجعلها غامقة. عاين المشاركة وانشرها.'},
 {id:'museum-blog',title:'مدونة حول المتاحف',page:352,instructions:'ابحث عن متاحف في المملكة وأنشئ تدوينة تتضمن معلومات وصورة مضبوطة الحجم، وأضف مصدر المادة. انشر التدوينة داخل المعمل.'},
 {id:'blog-replies',title:'تعليقات المدونة والردود',page:343,instructions:'انشر تدوينة قصيرة، ثم انتقل إلى عرض المدونة وأضف تعليقًا تجريبيًا وردًا عليه.'},
 {id:'create-blog',title:'إنشاء المدوّنة',page:330,instructions:'اختر عنوانًا للمدونة وعنوانًا لاتينيًا واسمًا مستعارًا للعرض. تُحفظ المدونة داخل معامل.'},
 {id:'publish-post',title:'معاينة تدوينة ونشرها',page:341,instructions:'أنشئ تدوينة عن الغذاء الصحي بعنوان ونص من فقرتين. أدرج صورة، عاين التدوينة ثم انشرها داخل معملك.'}
];
export function youtubeLink(value){
 try{
  const url=new URL(value);
  if(url.protocol!=='https:'||url.username||url.password||url.port)return '';
  const host=url.hostname;
  const id=host==='youtu.be'?url.pathname.slice(1):['www.youtube.com','youtube.com','m.youtube.com'].includes(host)&&url.pathname==='/watch'?url.searchParams.get('v'):'';
  return /^[a-zA-Z0-9_-]{11}$/.test(id||'')?'https://www.youtube.com/watch?v='+id:'';
 }catch{return '';}
}
export function localVideo(value){
 if(typeof value!=='string'||value.length>175000)return false;
 const match=/^data:video\/(mp4|webm);base64,([A-Za-z0-9+/]+={0,2})$/.exec(value);
 if(!match||match[2].length<16||match[2].length%4)return false;
 const header=atob(match[2].slice(0,16));
 return match[1]==='mp4'?header.slice(4,8)==='ftyp':header.startsWith('\x1a\x45\xdf\xa3');
}
export function initial(){return {title:'',slug:'',author:'',posts:[],selected:null};}
export function grade(s,task){
 const setup=[s?.title?.trim(),/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s?.slug||''),s?.author?.trim()];
 if(task==='city-history'){
  const scores=(s?.posts||[]).filter(post=>post.published).map(post=>{
   const p=post.published,roots=new Set((post.comments||[]).filter(c=>!c.parent&&c.body?.trim()).map(c=>c.id));
   const pictures=[p.image,p.secondImage].filter(v=>/^data:image\/(png|jpeg|webp);base64,/.test(v||''));
   return [setup.every(Boolean)&&p.title?.trim()&&p.body?.trim(),pictures.length>0,new Set(pictures).size===2,p.source?.trim(),youtubeLink(p.video),roots.size>0,(post.comments||[]).some(c=>roots.has(c.parent)&&c.body?.trim())].filter(Boolean).length;
  });
  return {score:Math.round(100*Math.max(0,...scores)/7),feedback:'تُفحص المشاركة المنشورة وصورتاها ومصدرها والفيديو والتعليقات. يراجع المعلم الفترة التاريخية ومناسبة الأدلة.'};
 }
 if(task==='blog-video'){
  const published=(s?.posts||[]).map(p=>p.published).filter(Boolean);
  return {score:Math.max(0,...published.map(p=>50*Number(!!p.title?.trim()&&!!p.body?.trim())+50*Number(localVideo(p.clip)||!!youtubeLink(p.video)))),feedback:'تُفحص المشاركة المنشورة ومصدر الفيديو المدرج.'};
 }
 if(task==='profile-visibility')return {score:50*Number(!!s?.author?.trim())+50*Number(s?.showAuthor===false),feedback:'يُفحص اسم العرض المحفوظ وخيار إخفائه عن القرّاء.'};
 if(task==='blog-format'){
  const score=(s?.posts||[]).map(({published:p})=>p?50*Number(Boolean(p.title?.trim()&&p.body?.trim()))+50*Number((p.marks||[]).some((v,i)=>(v&1)&&p.body?.[i]?.trim())):0);
  return {score:Math.max(0,...score),feedback:'يُفحص العنوان والنص والتنسيق الغامق في النسخة المنشورة.'};
 }
 if(task==='create-blog')return {score:Math.round(100*setup.filter(Boolean).length/3),feedback:'يُفحص عنوان المدونة وعنوانها اللاتيني واسم العرض.'};
 if(task==='blog-replies'){
  const scores=(s?.posts||[]).filter(p=>p.published).map(p=>{const cs=p.comments||[];const roots=cs.filter(c=>!c.parent&&c.body?.trim());return 25+25*Number(roots.length>0)+50*Number(cs.some(c=>c.body?.trim()&&roots.some(r=>r.id===c.parent)));});return {score:Math.max(0,...scores),feedback:'المعيار: مشاركة منشورة وتعليق ورد مرتبط به.'};
 }
 if(task==='museum-blog'){
  const scores=(s?.posts||[]).map(p=>p.published).filter(Boolean).map(p=>[p.title?.trim(),p.body?.trim(),p.image,p.source?.trim()].filter(Boolean).length);
  return {score:25*Math.max(0,...scores),feedback:'تُفحص عناصر التدوينة المنشورة، ويراجع المعلم موضوعها وسلامة المصادر ووضوح الصور.'};
 }
 const scores=(Array.isArray(s?.posts)?s.posts:[]).map(p=>[p?.published?.title?.trim(),p?.published?.body?.trim().split(/\n+/).filter(x=>x.trim()).length>=2,/^data:image\/(png|jpeg|webp);base64,/.test(p?.published?.image||''),!!p?.published].filter(Boolean).length);
 return {score:25*Math.max(0,...scores),feedback:'يُقيّم عنوان النسخة المنشورة وفقرتاها وصورتها وحالة النشر. يراجع المعلم المحتوى.'};
}
