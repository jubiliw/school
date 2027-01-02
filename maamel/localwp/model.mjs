export const tasks=[
 ['store-analytics','قياس مشاهدات صفحات متجر تجريبي',164,'سمّ متجرك واضبط مجاله المحلي. أضف صفحة ثانية ثم افتح تحليلات الزيارات وفعّل القياس التدريبي. زر الصفحتين في واجهة المتجر وارجع إلى التقرير لمعرفة عدد مشاهدات كل صفحة.'],
 ['category-tree','تنظيم تصنيفات الهدايا',262,'أنشئ تصنيف هدايا ثم أضف حقائب كتصنيف فرعي تحته. اجعل الاسم اللطيف للتصنيف الفرعي bags.'],
 ['discount-product','تسعير منتج بعرض خاص',266,'أنشئ منتجًا مصنّفًا له اسم ووصف وسعر عادي وسعر تخفيض، ثم اطلبه من واجهة المتجر وتحقق من سعره في الإيصال.'],
 ['bag-category','إضافة الكيس القماشي',274,'أنشئ تصنيف حقائب وأضف إليه كيسًا قماشيًا مع وصفه وسعره وصورته، وتحقق من عرضه في المتجر.'],
 ['rename-site','تعديل اسم المتجر ومجاله',241,'غيّر مجال الموقع التجريبي إلى gifts.local، واجعل اسم المتجر هدايا المدينة ثم احفظ الإعدادات.'],
 ['organize-pages','تنظيم صفحات المتجر',246,'انقل صفحة حسابي إلى سلة المهملات ثم أعد تسمية صفحة النموذج إلى حول. تحقّق من قائمة الصفحات في زيارة المتجر.'],
 ['home-cover','تنسيق واجهة المتجر',248,'ارفع صورة للصفحة الرئيسة واجعل عرضها واسعًا. اكتب ترحيبًا بالزوار واجعل الفقرة عريضة ثم حدّث الصفحة وعاينها.'],
 ['plan','تخطيط متجر الكتب المستعملة',245,'حدد اسم المتجر ومجاله المحلي وهدفه، وصمم نموذجًا أوليًا لصفحته الرئيسة.'],
 ['gift','واجهة متجر الهدايا',260,'غيّر الصورة الرئيسة لمتجر My Giftshop وأضف فقرة توضح هدفه ثم حدّث الصفحة.'],
 ['pages','صفحات متجر الكتب',260,'سمّ متجر الكتب وصمّم الصفحة الرئيسة وصفحة إضافية مثل «اتصل بنا». حدّث الصفحات وعاينها.'],
 ['books','تصنيف الكتب المعروضة',275,'أضف تصنيفات للكتب ثم أضف كتبًا بصورها وأسعارها إلى التصنيفات المناسبة.'],
 ['store-project','مشروع متجر إلكتروني',276,'أنشئ متجرًا وأضف صفحات وصورًا وتصنيفات ومنتجات. اختبر الطلب داخل المعمل وصدّر نسخة من مشروعك.']
].map(([id,title,page,instructions])=>({id,title,page,instructions}));
export function initial(task){
 const template=['rename-site','organize-pages','home-cover'].includes(task);
 const pages=(template?['الرئيسة','حسابي','صفحة النموذج']:['الرئيسة']).map(title=>({title,body:'',image:''}));
 return {measurement:false,name:task==='gift'||template?'My Giftshop':'',domain:template?'giftshop.local':'',goal:'',pages,trash:[],categoryDetails:[],categories:[],products:[],cart:[],orders:[]};
}
export const sellingPrice=p=>p.salePrice>0&&p.salePrice<p.price?p.salePrice:p.price;
export function placeOrder(store){
 const lines=store.products.flatMap(p=>{
  const quantity=store.cart.filter(id=>id===p.id).length;
  return quantity?[{name:p.name,price:sellingPrice(p),quantity}]:[];
 });
 if(!lines.length)return false;
 store.orders.push({lines,total:Math.round(lines.reduce((n,p)=>n+p.price*p.quantity,0)*100)/100});
 store.cart=[];return true;
}
const image=v=>typeof v==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(v);
export function grade(s,id){
 const home=s?.pages?.[0],named=!!s?.name?.trim(),domain=/^[a-z0-9]+(?:-[a-z0-9]+)*\.local$/i.test(s?.domain||'');
 const pages=!!home?.body?.trim()&&s.pages.slice(1).some(p=>p.title?.trim()&&p.body?.trim());
 const goods=s?.products||[],cats=s?.categories||[];
 const listed=goods.length>=2&&goods.every(p=>p.name?.trim()&&p.price>0&&cats.includes(p.category)&&image(p.image));
 const discounted=goods.filter(p=>p.salePrice>0&&p.salePrice<p.price&&cats.includes(p.category)&&p.description?.trim());
 const checks={'store-analytics':[named&&domain,s?.measurement===true,s?.pages?.filter(p=>p.views>0).length>=2,s?.measurement===true&&s?.pages?.filter(p=>p.views>0).length>=2&&s.pages.every(p=>(p.lastViewedCount??0)===(p.views??0))],'category-tree':[cats.includes('هدايا')&&cats.includes('حقائب'),s?.categoryDetails?.some(d=>d.name==='حقائب'&&d.parent==='هدايا'&&d.slug==='bags')],'discount-product':[discounted.length>0,discounted.some(p=>s.orders?.some(o=>o.lines?.some(l=>l.name===p.name&&l.price===p.salePrice)))],'bag-category':[cats.includes('حقائب'),goods.some(p=>p.category==='حقائب'&&p.description?.trim()&&p.price>0&&image(p.image))],'rename-site':[s?.name==='هدايا المدينة',s?.domain==='gifts.local'],'organize-pages':[s?.trash?.some(p=>p.title==='حسابي')&&!s.pages.some(p=>p.title==='حسابي'),s?.pages?.some(p=>p.title==='حول')&&!s.pages.some(p=>p.title==='صفحة النموذج')],'home-cover':[image(home?.image)&&home.wide===true,!!home?.body?.trim()&&home.bold===true],plan:[named,domain,!!s?.goal?.trim(),!!home?.body?.trim()],gift:[image(home?.image),!!home?.body?.trim()],pages:[named,!!home?.body?.trim(),pages],books:[cats.length>=2,goods.length>=2,listed],'store-project':[named&&domain,pages,image(home?.image),listed,goods.length>0&&goods.every(p=>p.description?.trim()),!!s?.orders?.some(o=>o.lines?.length&&o.total>0)]}[id]||[false];
 return {score:Math.round(100*checks.filter(Boolean).length/checks.length),feedback:'تُراجع صفحات المتجر وبيانات المنتجات والطلبات المحفوظة. يراجع المعلم محتوى الصور وملف التصدير.'};
}
export function readProject(text){
 if(typeof text!=='string'||text.length>400000)throw Error('حجم الملف غير مدعوم.');
 const s=JSON.parse(text);
 const str=(v,max)=>typeof v==='string'&&v.length<=max;
 const list=(v,max,check)=>Array.isArray(v)&&v.length<=max&&v.every(check);
 const photo=v=>v===''||(str(v,100000)&&image(v));
 const validPage=p=>p&&str(p.title,100)&&str(p.body,2400)&&photo(p.image)&&[p.views,p.lastViewedCount].every(n=>n===undefined||Number.isSafeInteger(n)&&n>=0)&&[p.bold,p.wide].every(flag=>flag===undefined||typeof flag==='boolean');
 if(!s||(s.measurement!==undefined&&typeof s.measurement!=='boolean')||!str(s.name,100)||!str(s.domain,100)||!str(s.goal,2400)||
  !list(s.pages,12,validPage)||!list(s.trash??[],12,validPage)||!s.pages.length||
  !list(s.categories,32,c=>str(c,100))||
  !list(s.categoryDetails??[],32,d=>d&&s.categories.includes(d.name)&&(!d.parent||s.categories.indexOf(d.parent)>=0&&s.categories.indexOf(d.parent)<s.categories.indexOf(d.name))&&str(d.slug,100))||
  !list(s.products,12,p=>p&&str(p.id,100)&&str(p.name,100)&&str(p.description,2400)&&Number.isFinite(p.price)&&p.price>0&&(p.salePrice==null||Number.isFinite(p.salePrice)&&p.salePrice>0&&p.salePrice<p.price)&&s.categories.includes(p.category)&&photo(p.image))||
  new Set(s.products.map(p=>p.id)).size!==s.products.length||
  !list(s.cart,99,id=>s.products.some(p=>p.id===id))||
  !list(s.orders,100,o=>o&&Number.isFinite(o.total)&&list(o.lines,99,l=>l&&str(l.name,100)&&Number.isFinite(l.price)&&Number.isInteger(l.quantity)&&l.quantity>0)))throw Error('ملف مشروع المتجر غير صالح.');
 s.measurement??=false;s.trash??=[];s.categoryDetails??=[];return Object.fromEntries(Object.keys(initial()).map(key=>[key,s[key]]));
}
