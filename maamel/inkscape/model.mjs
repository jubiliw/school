import {result,taskId} from '../office-common/model.mjs';
export const tasks=[
 ['raster-vector-edges',116,'فحص حواف رسمين عند التكبير','أضف الزوج التدريبي البديل أو استورد صورة وأضف شكلًا متجهيًا. حدد كل عنصر وافحص حافته عند تكبير 4× أو 8×. اكتب وصفًا لما تغير عند التكبير. يراجع المعلم تفسيرك.'],
 ['logo',116,'تصميم شعار المدرسة','صمّم شعارًا باستخدام أشكال أو مسارات ونص، ثم صدّره بخلفية شفافة لاستخدامه في الملصق.'],
 ['rectangle-to-semicircle',132,'تشكيل نصف دائرة بالعقد','ارسم مستطيلًا ثم حوّله إلى مسار. احتفظ بأحد أضلاعه قطرًا مستقيمًا، وأضف عقدًا وحرّكها لتقريب القوس المقابل من نصف دائرة.'],
 ['school-name',132,'تنسيق اسم المدرسة','اكتب اسم المدرسة، وحدّد نوع الخط وحجمه ولونه ثم أضف ظلًا للحروف.'],
 ['letter',133,'خطاب إلى ولي الأمر','حدّد أبعاد الخطاب، واستورد شعارك ثم ضع اسم المدرسة أسفله واكتب الخطاب الموجه إلى ولي الأمر.'],
 ['poster',133,'ملصق السلامة المرورية','أنشئ ملصقًا مدرسيًا عن السلامة المرورية، واجمع رسالتك البصرية والنصية في صفحة واحدة.'],
 ['conference',147,'ملصق مؤتمر السلامة المرورية','أنشئ ملصق المؤتمر بعنوان وصورة مناسبة وتفاصيل المؤتمر، وأدرج شعارك.']
].map(([id,page,title,instructions])=>({id,page,title,instructions}));
function semicircle(object){
 const nodes=object.points;
 if(!Array.isArray(nodes)||nodes.length<5||nodes.length>64||!nodes.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)))return false;
 const pts=nodes.map(([x,y])=>[x*object.w,y*object.h]);
 const lengths=pts.map(([x,y],i)=>Math.hypot(x-pts[(i+1)%pts.length][0],y-pts[(i+1)%pts.length][1]));
 const i=lengths.indexOf(Math.max(...lengths)),diameter=lengths[i];
 if(diameter<1)return false;
 const [ax,ay]=pts[i],[bx,by]=pts[(i+1)%pts.length],dx=(ax-bx)/diameter,dy=(ay-by)/diameter;
 let previous=0,side=0,peak=0;
 for(let j=2;j<pts.length;j++){
  const [x,y]=pts[(i+j)%pts.length],along=((x-bx)*dx+(y-by)*dy)/diameter,height=((y-by)*dx-(x-bx)*dy)/diameter;
  const radius=Math.hypot(along-0.5,height);
  if(along<=previous||along>=1||Math.abs(height)<0.03||(side&&side!==Math.sign(height))||Math.abs(radius-0.5)>0.09)return false;
  previous=along;side=Math.sign(height);peak=Math.max(peak,Math.abs(height));
 }
 return peak>=0.42&&lengths.every((length,index)=>index===i||length<diameter*0.56);
}
export const initial=()=>({width:640,height:480,objects:[],revision:0,exported:null});
export function grade(s,task){
 const shapes=(s?.objects||[]).filter(o=>o&&o.w>0&&o.h>0&&o.x<s.width&&o.y<s.height&&o.x+o.w>0&&o.y+o.h>0);
 const texts=shapes.filter(o=>o.kind==='text'&&o.text?.trim()),graphic=shapes.filter(o=>['rect','ellipse','path'].includes(o.kind)),pics=shapes.filter(o=>o.kind==='image'&&/^data:image\/png;base64,/.test(o.src));
 const words=texts.map(t=>t.text).join(' '),subject=/مرور|طريق|طرق|قيادة|حزام/.test(words);
 switch(taskId(task)){
 case 'raster-vector-edges':return result([[pics.length>0&&s.edgeViews?.raster,'فحص حافة الصورة النقطية'],[graphic.length>0&&s.edgeViews?.vector,'فحص حافة الرسم المتجهي'],[Boolean(s.edgeNote?.trim()),'تسجيل الملاحظة للمراجعة']]);
 case 'logo':return result([[graphic.length>0,'رسم متجهي'],[graphic.length>1||texts.length>0,'تكوين الشعار'],[shapes.length>0&&s.exported===s.revision,'تصدير النسخة الحالية بخلفية شفافة']]);
 case 'rectangle-to-semicircle':{
  const paths=graphic.filter(o=>o.kind==='path'&&Array.isArray(o.points));
  return result([[paths.length>0,'تحويل الشكل إلى مسار'],[paths.some(o=>o.points.length>4),'إضافة عقدة'],[paths.some(semicircle),'قطر وقوس نصف دائري']]);
 }
 case 'school-name':return result([[texts.length>0,'اسم المدرسة'],[texts.some(t=>t.font&&t.size>0&&/^#[0-9a-f]{6}$/i.test(t.fill)),'خصائص الخط'],[texts.some(t=>t.shadow),'ظل النص']]);
 case 'letter':return result([[s.width>0&&s.height>s.width,'صفحة خطاب عمودية'],[pics.length>0,'إدراج الشعار'],[pics.some(p=>texts.some(t=>t.y>=p.y+p.h)),'النص أسفل الشعار'],[/ولي|الأمر|الأسرة/.test(words),'نص موجّه لولي الأمر']]);
 default:return result([[subject,'موضوع السلامة المرورية'],[texts.length>=2,'العنوان والتفاصيل'],[pics.length>0||graphic.length>0,'رسم أو صورة مناسبة'],...(taskId(task)==='conference'?[[/مؤتمر/.test(words)&&pics.length>0,'صورة وعنوان المؤتمر']]:[])]);
 }
}
