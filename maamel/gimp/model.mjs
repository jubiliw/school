export function adjustPixels(data,settings){
 const {exposure=0,brightness=0,contrast=0,saturation=0,black=0}=settings;
 const gain=2**(exposure/10),slope=2**(contrast/50),chroma=1+saturation/100;
 const tones=Array.from({length:256},(_,v)=>{
  const x=Math.max(0,(v-black)/(255-black))*gain;
  const bright=x+(brightness/100)*2*x*(1-Math.min(x,1));
  const balanced=bright+(settings.lift||0)/100*bright*(1-bright)**3-(settings.recover||0)/100*(1-bright)*bright**3;
  const level=Math.min(255,Math.max(0,255*((balanced-.5)*slope+.5)));
  const anchors=[0,64,128,192,255],mapped=[0,64+(settings.shadows||0),128+(settings.midtones||0),192+(settings.highlights||0),255];
  const j=Math.min(3,Math.floor(level/64));
  return mapped[j]+(mapped[j+1]-mapped[j])*(level-anchors[j])/(anchors[j+1]-anchors[j]);
 });
 for(let i=0;i<data.length;i+=4){
  const r=tones[data[i]],g=tones[data[i+1]],b=tones[data[i+2]],gray=.2126*r+.7152*g+.0722*b;
  data[i]=gray+chroma*(r-gray);data[i+1]=gray+chroma*(g-gray);data[i+2]=gray+chroma*(b-gray);
 }
}
export const tasks=[
 {id:'review-layer-blend',page:460,title:'مزج طبقتين وحماية الطلاء',instructions:'افتح صورتين كطبقتين متداخلتين. اضبط مزج الصورة العليا على «ضرب»، ثم اقفل بكسلاتها وجرّب الفرشاة. صدّر النتيجة بصيغة PNG.'},
 {id:'review-print-size',page:459,title:'مقارنة كثافة الطباعة لنفس الصورة',instructions:'افتح صورة وصدّرها بصيغة TIFF عند 150 ثم 300 نقطة لكل بوصة مع ثبات أبعاد البكسلات. قارن عرض الطباعة المحسوب في سجل التصدير.'},
 {"id": "museum-perspective", "page": 252, "title": "تصحيح منظور صورة المتحف", "instructions": "افتح صورة المبنى. عدّل منظور الحافتين العلوية والسفلية حتى تتوازى الجوانب، ثم اقتص الحواف الزائدة وصدّر الصورة."},
 {"id": "screen-composite", "page": 244, "title": "تركيب منظر داخل شاشة حاسب", "instructions": "افتح صورة الحاسب ثم صورة منظر بحري. قصّ منطقة من المنظر وانسخها إلى طبقة مستقلة. اضبط عرض النسخة وموقعها لتغطي شاشة الحاسب وأخفِ طبقة المنظر الأصلية ثم صدّر PNG. يراجع المعلم محاذاة الصورة مع الشاشة."},
 {"id": "balloon-selections", "page": 233, "title": "نسخ البالونات في الصورة نفسها", "instructions": "افتح صورة بالونات. حدّد كلًا من ثلاثة بالونات بالتحديد الحر أو المستطيل. انسخ كل تحديد إلى طبقة مستقلة وحرّكه بحيث يظهر الأصل والنسخة. صدّر الصورة."},
 {"id": "falcon-copies", "page": 232, "title": "تكرار الصقر في السماء", "instructions": "افتح صورة السماء ثم صورة طائر كطبقة ثانية. ارسم تحديدًا حرًا حول الطائر وانسخه إلى طبقة جديدة. أخفِ طبقة المصدر بضبط عتامتها على صفر. كرّر الطبقة المقصوصة وحرّك النسخ إلى مواضع مختلفة، ثم صدّر PNG."},
 {"id": "print-resolution", "page": 232, "title": "تصدير صورة بدقة الطباعة المحددة", "instructions": "افتح صورة بالون أو صورة تدريبية من جهازك. اختر دقة 300 نقطة لكل بوصة وصدّر TIFF. كرر التدريب بصورة حصان بدقة 200 وصورة سيارة بدقة 110. يحتفظ المعمل بسجل آخر الصادرات لمراجعة الأبعاد والدقة."},
 {id:'reverse-gif-frames',page:146,title:'عكس تسلسل إطارات الحركة',instructions:'عاين حركة من أربع طبقات متميزة، ثم اعكس ترتيبها وعاين مجددًا. اكتب ما تغير في ترتيب ظهور الإطارات وصدّر النسخة المعكوسة بصيغة GIF.'},
 {id:'sign-color',page:252,title:'ضبط لون لافتة في صورة',instructions:'افتح عينة اللافتة التدريبية أو استورد صورة محلية. حدد منطقة اللون المتصل واستبدل لون اللافتة بالأحمر، ثم اضبط تشبع الطبقة وصدّر PNG. افحص أن الحروف بقيت واضحة.'},
 {id:'retouch-field',page:262,title:'تنقيح منظر الحقل',instructions:'افتح عينة الحقل البديلة أو صورة محلية. حدّد مصدرًا من الغطاء النباتي السليم ثم أزل البقعة بختم النسخ أو فرشاة المعالجة. صحّح إضاءة الصورة أو تشبعها، وصدّر النتيجة لمقارنتها بالأصل.'},
 {id:'paint-vegetation',page:233,title:'رسم نباتات في الصورة',instructions:'استورد صورة محلية لمشهد خارجي. استخدم فرشاة الرسم وأحجامًا مناسبة لرسم ساق وأوراق. يمكنك التقاط لون من المشهد. صدّر نسخة PNG ليراجع المعلم الرسم.'},
 {id:'remove-pole',page:234,title:'إزالة عنصر واستعادة لون الخلفية',instructions:'اختر صورة محلية فيها عمود أو عنصر رفيع. امسح العنصر، والتقط بالقطارة لونًا من جواره وادهن الفجوة. صدّر النسخة المنقحة ليراجع المعلم تجانس حدود المنطقة.'},
 {id:'level-horizon',page:254,title:'تسوية خط الأفق',instructions:'افتح صورة مائلة وحدّد موضع دليل الأفق. دوّر الطبقة حتى تستقيم الصورة بالنسبة للدليل ثم اقتص الحدود وصدّر النتيجة.'},
 {id:'balance-light',page:260,title:'موازنة الظلال والإضاءات',instructions:'افتح صورة ذات ظلال عميقة ومناطق ساطعة. افتح الظلال وخفّض الإضاءات ثم عدّل السطوع والتباين وصدّر الصورة.'},
 {id:'restore-scan',page:262,title:'ترميم صورة ممسوحة ضوئيًا',instructions:'افتح نسخة محلية من صورة قديمة. سوّها واقتص حوافها ووازن إضاءتها. استخدم ختم النسخ أو فرشاة المعالجة لإزالة آثار الغبار والخدوش وصدّر نسخة مرممة.'},
 {id:'correct-perspective',page:249,title:'تصحيح منظور المبنى واقتصاصه',instructions:'افتح صورة مبنى مائل، واضبط اتساع الحافة العليا أو السفلى حتى تستقيم جوانبه. حدّد مستطيلًا داخليًا واقتص الطبقة ثم صدّر النتيجة.'},
 {id:'warp-detail',page:259,title:'تشويه موضعي لتفصيل في الصورة',instructions:'حدّد نصف قطر الفرشاة. جرّب التكبير الموضعي على عنصر والتصغير على عنصر آخر ثم صدّر نسخة من الصورة.'},
 {id:'color-region',page:246,title:'تبديل لون منطقة متصلة',instructions:'افتح صورة واختر أداة تحديد لون متصل واستبداله. اضبط لون البديل والتسامح ثم انقر منطقة واحدة وصدّر النتيجة.'},
 {id:'cartoon-filter',page:251,title:'مرشح الرسم الكرتوني',instructions:'طبّق زيادة الوضوح على طبقة، عاينها، ثم اختر مرشح الرسم الكرتوني وصدّر الصورة بصيغة PNG.'},
 {id:'heal-spot',page:256,title:'معالجة بقعة',instructions:'اختر فرشاة المعالجة وحدد مصدرًا سليمًا، ثم اضغط فوق بقعة لإصلاحها. اضبط نصف القطر بحسب حجم البقعة ثم صدّر نسخة.'},
 {id:'clone-detail',page:257,title:'نسخ تفصيل بختم النسخ',instructions:'اختر ختم النسخ وحدد نقطة مصدر، ثم انقر موضعًا آخر لنسخ التفصيل إليه. صدّر النسخة.'},
 {id:'tone-curve',page:261,title:'منحنى درجات الإضاءة',instructions:'افتح صورة واضبط نقطتي الظلال والإضاءات في منحنى الدرجات. اخفض قيمة الظلال وارفع قيمة الإضاءات لتزيد الفصل بينهما. صدّر نسخة PNG.'},
 {id:'photo-exposure',page:245,title:'ضبط الإيضاح ومستوى الأسود',instructions:'افتح صورة من جهازك، واضبط الإيضاح ومستوى الأسود للطبقة. قارنها بالأصل ثم صدّر نسخة PNG.'},
 {id:'museum-tones',page:253,title:'تعديل إضاءة صورة المتحف وألوانها',instructions:'افتح صورة المتحف إن توفرت أو صورة مبنى من جهازك. اخفض الإيضاح قليلًا، وعدّل السطوع والتباين وارفع التشبع ثم صدّر النتيجة وسجّل ملاحظتك عن التغييرات.'},
 {id:'national-gif',page:146,title:'شعار متحرك لليوم الوطني',instructions:'صمّم شعارًا لليوم الوطني، ورتّب إطارات الحركة كطبقات ثم عاينها وصدّر الشعار بصيغة GIF.'},
 {id:'conference-gif',page:147,title:'تحريك شعار مؤتمر السلامة المرورية',instructions:'أدخل أربع نسخ مختلفة من الشعار في طبقات منفصلة. رتّبها حسب تسلسل الحركة واضبط زمن الإطار ثم صدّر GIF متحركًا.'},
 {id:'mail-print',page:234,title:'نسخة للبريد وأخرى للطباعة',instructions:'افتح صورة الجمل من جهازك. صدّر نسخة JPEG لا تتجاوز ١٥٠ كيلوبايت، ثم نسخة TIFF بأبعاد الصورة الأصلية للطباعة.'},
 {id:'desert-collage',page:243,title:'تركيب مشهد الصحراء',instructions:'افتح الصحراء كخلفية وأضف صور البالون والجمل والسيارة كطبقات. اعزل الأجزاء المطلوبة وحرّكها، ثم سمّ الطبقات وأضف عنوانًا.'},
 {id:'school-poster',page:272,title:'ملصق لحدث مدرسي',instructions:'صمّم ملصقًا بخلفية مصورة وصور مناسبة للحدث. نظّم العنوان والتفاصيل على طبقات ثم صدّر الملصق.'}
];
export function initial(task){
 const frames=task==='reverse-gif-frames'?['البداية','الخطوة الأولى','الخطوة الثانية','النهاية']:[];
 return {width:frames.length?320:800,height:frames.length?160:500,revision:0,exports:{},layers:frames.map((name,i)=>({id:'frame-'+i,kind:'text',name,x:30+i*32,y:50,w:120,h:32,opacity:1,color:'#167d78',size:22}))};
}
export function grade(s,id){
 const layers=Array.isArray(s?.layers)?s.layers:[],visible=layers.filter(l=>l?.opacity>0&&l.x<s.width&&l.y<s.height&&l.x+l.w>0&&l.y+l.h>0);
 const images=visible.filter(l=>l.kind==='image'&&/^data:image\/(png|jpeg|webp);base64,/.test(l.src)),texts=visible.filter(l=>l.kind==='text'&&l.name?.trim());
 const exported=fmt=>s?.exports?.[fmt]?.revision===s?.revision&&s.exports[fmt].bytes>0;
 let checks;
 if(id==='review-layer-blend'){
  const lower=images.at(-2),upper=images.at(-1);
  const overlap=lower&&upper&&Math.min(lower.x+lower.w,upper.x+upper.w)>Math.max(lower.x,upper.x)&&Math.min(lower.y+lower.h,upper.y+upper.h)>Math.max(lower.y,upper.y);
  checks=[overlap,overlap&&upper.blend==='multiply',overlap&&upper.lockPixels===true,overlap&&exported('png')];
 }else if(id==='review-print-size'){
  const history=s?.printHistory||[];
  const low=history.filter(row=>row.dpi===150&&row.width>0&&row.height>0&&row.bytes>0);
  checks=[low.length>0,low.some(first=>history.slice(history.indexOf(first)+1).some(next=>next.dpi===300&&next.width===first.width&&next.height===first.height&&next.imageRevision!=null&&next.imageRevision===first.imageRevision))];
 }else if(id==='print-resolution'){
  const history=Array.isArray(s?.printHistory)?s.printHistory:[];
  checks=[300,200,110].map(dpi=>history.some(r=>r.dpi===dpi&&r.width>0&&r.height>0&&r.bytes>0));
 }else if(id==='reverse-gif-frames'){
  const current=layers.map(l=>l.id),first=s.firstFrameOrder||[],last=s.previewFrameOrder||[];
  const reversed=current.length===4&&first.length===4&&new Set(first).size===4&&current.every((id,i)=>id===first[3-i]);
  const previewed=reversed&&current.every((id,i)=>last[i]===id);
  checks=[first.length===4,reversed,previewed&&Boolean(s.frameNote?.trim()),previewed&&exported('gif')&&s.exports.gif.frames===4];
 }else if(id==='sign-color'){
  checks=[images.some(l=>l.edits?.some(e=>e.type==='recolor'&&/^#[0-9a-f]{6}$/i.test(e.color)&&parseInt(e.color.slice(1,3),16)>Math.max(parseInt(e.color.slice(3,5),16),parseInt(e.color.slice(5),16))*1.4)),images.some(l=>l.tones?.saturation),exported('png')];
 }else if(id==='retouch-field'){
  checks=[images.some(l=>l.edits?.some(e=>['clone','heal'].includes(e.type)&&(e.sx!==e.x||e.sy!==e.y))),images.some(l=>l.tones?.saturation||l.tones?.exposure||l.tones?.brightness),exported('png')];
 }else if(id==='paint-vegetation'||id==='remove-pole'){
  const drawn=l=>l.edits?.filter(e=>e.type==='brush'&&e.points?.length)||[];
  if(id==='paint-vegetation')checks=[images.some(l=>drawn(l).length>=2&&drawn(l).some(e=>e.points.length>=2)),exported('png')];
  else checks=[images.some(l=>l.edits?.some(e=>e.type==='erase')),images.some(l=>drawn(l).some(e=>e.color===s.sampledColor)),exported('png')];
 }else if(id==='national-gif'||id==='conference-gif'){
  const count=id==='conference-gif'?4:2;
  const frames=new Set(visible.map(l=>JSON.stringify([l.kind,l.kind==='image'?l.src:l.name,l.crop,l.w,l.h,l.x,l.y,l.color,l.size,l.opacity])));
  checks=[visible.length>=count,frames.size>=count,visible.length>=count&&exported('gif')&&s.exports.gif.frames===layers.length&&s.exports.gif.delay===(s.delay||200)];
 }else if(['color-region','clone-detail','heal-spot','cartoon-filter'].includes(id)){
  const op={'color-region':'recolor','clone-detail':'clone','heal-spot':'heal'}[id];
  checks=[images.some(l=>op?l.edits?.some(e=>e.type===op&&(op==='recolor'||e.x!==e.sx||e.y!==e.sy)):l.filter==='cartoon'),id==='cartoon-filter'?exported('png'):exported('png')||exported('jpeg')||exported('tiff')];
 }else if(['falcon-copies','balloon-selections','screen-composite'].includes(id)){
  const copies=images.filter(l=>l.selectionSource&&layers.some(o=>o.id===l.selectionSource));
  if(id==='falcon-copies')checks=[images.some(l=>!l.selectionSource),copies.some(l=>l.selectionType==='free'),copies.some(a=>copies.some(b=>a.id!==b.id&&a.src===b.src&&(a.x!==b.x||a.y!==b.y))),exported('png')];
  if(id==='balloon-selections')checks=[images.some(l=>!l.selectionSource),new Set(copies.map(l=>l.selectionBounds)).size>=3,copies.filter(l=>l.x!==l.sourceX||l.y!==l.sourceY).length>=3,exported('png')];
  if(id==='screen-composite')checks=[images.some(l=>!l.selectionSource),copies.some(l=>l.w<s.width&&l.h<s.height&&(l.x!==l.sourceX||l.y!==l.sourceY)&&layers.some(o=>o.id===l.selectionSource&&o.opacity===0)),exported('png')];
 }else if(id==='correct-perspective'||id==='museum-perspective'){
  checks=[images.some(l=>(l.top||0)!==(l.bottom||0)&&l.crop),exported('png')||exported('jpeg')];
 }else if(id==='warp-detail'){
  checks=[images.some(l=>['grow','shrink'].every(type=>l.edits?.some(e=>e.type===type))),exported('png')||exported('jpeg')];
 }else if(['level-horizon','balance-light','restore-scan'].includes(id)){
  const aligned=l=>l.rotation&&l.crop,balanced=l=>l.tones?.lift>0&&l.tones.recover>0;
  const output=exported('png')||exported('jpeg')||exported('tiff');
  if(id==='level-horizon')checks=[images.some(aligned),output];
  if(id==='balance-light')checks=[images.some(l=>balanced(l)&&l.tones.brightness&&l.tones.contrast),output];
  if(id==='restore-scan')checks=[images.some(l=>aligned(l)&&balanced(l)&&l.edits?.some(e=>['clone','heal'].includes(e.type))),output];
 }else if(id==='tone-curve'){
  checks=[images.some(l=>l.tones?.shadows<0&&l.tones.highlights>0),exported('png')];
 }else if(id==='photo-exposure'){
  checks=[images.some(l=>l.tones?.exposure&&l.tones.black>0),exported('png')];
 }else if(id==='museum-tones'){
  checks=[images.some(l=>l.tones?.exposure<0&&l.tones.brightness&&l.tones.contrast&&l.tones.saturation>0),!!s.toneNote?.trim(),exported('png')||exported('jpeg')];
 }else if(id==='mail-print'){
  checks=[images.length>0,exported('jpeg')&&s.exports.jpeg.bytes<=150*1024,exported('tiff')&&images.some(l=>l.originalWidth===s.width&&l.originalHeight===s.height)];
 }else if(id==='desert-collage'){
  checks=[new Set(images.map(l=>l.src)).size>=4,images.filter(l=>l.crop).length>=3,new Set(images.map(l=>l.name)).size>=4,texts.length>0];
 }else checks=[images.length>0&&layers[0]?.kind==='image',new Set(images.map(l=>l.src)).size>=2,texts.length>=2,exported('jpeg')||exported('png')||exported('tiff')];
 return {score:Math.round(100*checks.filter(Boolean).length/checks.length),feedback:'تُفحص الطبقات المرئية وأبعاد التصدير وحجمه. يراجع المعلم جودة القص ومحتوى التصميم.'};
}
// Baseline uncompressed little-endian RGB TIFF with one strip and 300 dpi.
export function encodeTiff({width,height,data},dpi=300){
 if(!Number.isInteger(dpi)||dpi<1||dpi>2400)throw Error('دقة الطباعة خارج النطاق');
 if(!Number.isInteger(width)||!Number.isInteger(height)||width<1||height<1||data.length!==width*height*4)throw Error('أبعاد غير صالحة');
 const count=13,bits=8+2+12*count+4,res=bits+6,start=res+16,length=width*height*3;
 const bytes=new Uint8Array(start+length),v=new DataView(bytes.buffer),u16=(p,n)=>v.setUint16(p,n,true),u32=(p,n)=>v.setUint32(p,n,true);
 bytes.set([73,73,42,0]);u32(4,8);u16(8,count);
 const tags=[[256,4,1,width],[257,4,1,height],[258,3,3,bits],[259,3,1,1],[262,3,1,2],[273,4,1,start],[277,3,1,3],[278,4,1,height],[279,4,1,length],[282,5,1,res],[283,5,1,res+8],[284,3,1,1],[296,3,1,2]];
 tags.forEach(([tag,type,n,value],i)=>{const p=10+12*i;u16(p,tag);u16(p+2,type);u32(p+4,n);(type===3&&n===1?u16:u32)(p+8,value);});
 for(let i=0;i<3;i++)u16(bits+i*2,8);
 for(const p of [res,res+8]){u32(p,dpi);u32(p+4,1);}
 for(let p=0,q=start;p<data.length;p+=4){const alpha=data[p+3]/255;for(let c=0;c<3;c++)bytes[q++]=Math.round(255+(data[p+c]-255)*alpha);}
 return bytes;
}
