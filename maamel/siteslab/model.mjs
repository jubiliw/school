export const tasks=[
 {"id": "page-layouts", "page": 281, "title": "تنظيم المحتوى في صفحتين", "instructions": "أنشئ صفحة فرعية وسمّها بحسب موضوعها. اكتب تعريفًا بالموضوع في الرئيسة، ثم وزّع محتوى الصفحة الجديدة على عمودين. اشرح في نصها كيف يساعد التخطيط القارئ على الوصول للمعلومة."},
 {id:'city-event',title:'مهرجان في مدينتي',page:271,instructions:'صمّم صفحة لحدث محلي. أضف خلفية مصوّرة، واكتب وصفًا منسقًا وأدرج صورة وغيّر حجمها.'},
 {id:'line-project',title:'صفحة مشروع ذا لاين',page:282,instructions:'أضف صفحة جديدة فيها مقدمة عن ذا لاين، ومعلومات عن المرافق والنقل والبنية التحتية، مستخدمًا الصور وتخطيطات مختلفة.'},
 {id:'social-footer',title:'تخصيص رابط التواصل في التذييل',page:291,instructions:'اختر منصة اجتماعية، وأضف رابطها وأيقونتها في التذييل. اضبط الموضع والحجم واكتب سبب اختيار المنصة في ملاحظات النشاط. عاين النتيجة ثم انشر داخل المعمل.'},
 {id:'explore-trojena',title:'استكشف تروجينا',page:291,instructions:'أضف إلى الرئيسية عنوان «استكشف تروجينا» وفقرة وصورة للجبل، ثم انشر نسخة داخل المعمل.'},
 {id:'personal-site',title:'مشروع موقعي',page:292,instructions:'اختر موضوعك وأنشئ صفحاته، وأضف المحتوى والصور. اختبر التنقل في المعاينة ثم انشر داخل المعمل.'}
];
export function page(id,title){return {id,title,background:'',columns:1,blocks:[]};}
export function initial(){return {name:'',theme:'أزرق',pages:[page('home','الرئيسة')],footer:'',published:null};}
export function safeLink(value){try{const url=new URL(value);return url.protocol==='https:'?url.href:'';}catch{return '';}}
export function publish(s){s.published=structuredClone({name:s.name,theme:s.theme,pages:s.pages,footer:s.footer,footerIcon:s.footerIcon});}
export function grade(s,task){
 const doc=['personal-site','explore-trojena','social-footer'].includes(task)?s?.published:s;
 const pages=Array.isArray(doc?.pages)?doc.pages:[],validText=v=>typeof v==='string'&&v.trim().length>0;
 const hasImage=v=>typeof v==='string'&&/^data:image\/(jpeg|png|webp);base64,[\w+/=]+$/.test(v);
 function marks(p){const blocks=Array.isArray(p?.blocks)?p.blocks:[];return {texts:blocks.filter(b=>b.kind==='text'&&validText(b.value)),images:blocks.filter(b=>b.kind==='image'&&hasImage(b.value))};}
 const home=pages[0],{texts,images}=marks(home);
 let checks;
 if(task==='city-event')checks=[validText(doc?.name),hasImage(home?.background),texts.some(b=>b.style&&b.style!=='فقرة'),texts.length>0,images.some(b=>Number(b.width)>0&&b.width!==100)];
 if(task==='page-layouts'){
  checks=[marks(home).texts.length>0,pages.slice(1).some(p=>validText(p.title)&&p.title!==home?.title),pages.slice(1).some(p=>p.columns===2&&marks(p).texts.length>=1)];
 }
 if(task==='line-project'){
  const candidates=pages.slice(1).map(p=>{const {texts,images}=marks(p);return [validText(p.title),texts.length>=4,images.length>0,p.columns>1];});
  checks=candidates.sort((a,b)=>b.filter(Boolean).length-a.filter(Boolean).length)[0]||[false,false,false,false];
 }
 if(task==='explore-trojena')checks=[texts.some(b=>b.value.includes('استكشف تروجينا')),texts.length>=2,images.length>0];
 if(task==='social-footer'){
  const icon=doc?.footerIcon,link=safeLink(doc?.footer);
  checks=[Boolean(link),validText(icon?.label),['start','center','end'].includes(icon?.position),[28,40,52].includes(icon?.size),validText(s?.footerReason)];
 }
 if(task==='personal-site')checks=[validText(doc?.name),pages.length>=2,pages.length>0&&pages.every(p=>validText(p.title)&&marks(p).texts.length),pages.some(p=>marks(p).images.length)];
 return {score:checks?Math.round(100*checks.filter(Boolean).length/checks.length):0,feedback:'تُفحص عناصر الصفحة وتنسيقها حسب المهمة. يراجع المعلم دقة الموضوع والصور.'};
}
