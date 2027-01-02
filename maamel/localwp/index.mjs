import {el,button,field,select} from '../office-common/ui.mjs';
import {initial,placeOrder,readProject,sellingPrice} from './model.mjs';
export function mount(host,input,onChange){
 const store=structuredClone(input||initial());
 store.trash??=[];store.categoryDetails??=[];
 let tab='Local',page=0,productId=null,message='';
 const panels=['Local','الصفحات','التصنيفات','المنتجات','الطلبات','تحليلات الزيارات','زيارة المتجر'];
 const save=()=>onChange(structuredClone(store));
 function visit(index){page=index;if(store.measurement){const p=store.pages[index];p.views=(p.views||0)+1;save();}}
 function open(name){
  tab=name;message='';
  if(tab==='زيارة المتجر')visit(page);
  if(tab==='تحليلات الزيارات'&&store.measurement){for(const p of store.pages)p.lastViewedCount=p.views||0;save();}
  draw();
 }
 function inputField(label,value,area=false){
  const node=el(area?'textarea':'input');node.value=value||'';node.maxLength=area?2400:100;
  main.append(field(label,node));return node;
 }
 let main;
 function imageField(current){
  let value=current||'';const preview=el('img');preview.alt='معاينة الصورة';preview.hidden=!value;if(value)preview.src=value;
  const picker=el('input');picker.type='file';picker.accept='image/jpeg,image/webp,image/png';
  let pending=false;
  picker.onchange=async()=>{
   const f=picker.files?.[0];if(!f)return;
   if(f.size>8000000||!picker.accept.split(',').includes(f.type)){status('اختر صورة بحجم أقل من ٨ ميغابايت.');return;}
   const url=URL.createObjectURL(f);pending=true;
   try{const img=new Image();img.src=url;await img.decode();const scale=Math.min(1,300/Math.max(img.width,img.height)),c=el('canvas');c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));c.getContext('2d').drawImage(img,0,0,c.width,c.height);value=c.toDataURL('image/jpeg',.58);preview.src=value;preview.hidden=false;}
   catch{status('تعذرت قراءة الصورة.');}finally{URL.revokeObjectURL(url);pending=false;}
  };main.append(field('صورة من الجهاز',picker),preview);return ()=>pending?null:value;
 }
 function status(text){host.querySelector('output').textContent=text;}
 function update(fn){fn();save();draw();}
 function renderPage(p){main.append(el('h2',p.title));if(p.image){const img=el('img');img.src=p.image;img.alt=p.title;if(p.wide){img.style.width='100%';img.style.maxWidth='100%';img.style.height='auto';}main.append(img);}const paragraph=el('p',p.body);if(p.bold)paragraph.style.fontWeight='bold';main.append(paragraph);}
 function draw(){
  const root=el('section',null,'localwp'),top=el('header'),nav=el('nav'),body=el('div');
  main=el('main');root.dir='rtl';host.replaceChildren(root);
  const css=el('link');css.rel='stylesheet';css.href='/localwp/editor.css';root.append(css,top,body,el('output',message));body.append(nav,main);
  top.append(el('strong',tab==='Local'?'Local · المواقع المحلية':'لوحة تحكم المتجر'),el('span',store.name||'متجر جديد'));
  for(const title of panels)nav.append(button(title,()=>{page=0;open(title);}));
  main.append(el('h2',tab));
  if(tab==='Local'){
   const picker=el('input');picker.type='file';picker.accept='.json';
   picker.onchange=async()=>{
    try{const file=picker.files[0];if(!file)return;if(file.size>600000)throw Error('الملف كبير.');
     const project=readProject(await file.text());
     if(!window.confirm('استبدال المتجر المفتوح بنسخة المشروع المستوردة؟'))return;
     update(()=>{Object.assign(store,project);page=0;productId=null;});
    }catch{status('اختر نسخة JSON سبق تصديرها من معمل المتجر.');}finally{picker.value='';}
   };main.append(field('استيراد نسخة معامل',picker));
   const name=inputField('اسم المتجر',store.name),domain=inputField('اسم المجال المحلي',store.domain),goal=inputField('هدف المتجر',store.goal,true);
   main.append(button('حفظ إعدادات الموقع',()=>{if(!name.value.trim()||!/^[a-z0-9]+(?:-[a-z0-9]+)*\.local$/i.test(domain.value.trim())){status('أدخل اسمًا ومجالًا محليًا مثل books.local');return;}update(()=>Object.assign(store,{name:name.value.trim(),domain:domain.value.trim(),goal:goal.value}));}),button('WP Admin',()=>open('الصفحات')),button('تصدير نسخة معامل',()=>{
    const link=el('a');link.href=URL.createObjectURL(new Blob([JSON.stringify(store)],{type:'application/json'}));link.download='store.maamel.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000);
   }));
  }else if(tab==='الصفحات'){
   store.pages.forEach((p,i)=>main.append(button(p.title,()=>{page=i;draw();})));
   main.append(button('أضف صفحة',()=>{if(store.pages.length>=12)return status('بلغت حد الصفحات.');update(()=>{page=store.pages.push({title:'صفحة جديدة',body:'',image:''})-1;});}));
   const p=store.pages[page],title=inputField('العنوان',p.title),body=inputField('محتوى الصفحة',p.body,true),image=imageField(p.image);
   const wide=el('input'),bold=el('input');wide.type=bold.type='checkbox';wide.checked=Boolean(p.wide);bold.checked=Boolean(p.bold);
   main.append(field('عرض واسع للصورة',wide),field('فقرة عريضة',bold));
   if(page>0)main.append(button('نقل الصفحة إلى سلة المهملات',()=>{
    if(store.trash.length>=12)return status('سلة المهملات ممتلئة. استعد صفحة أولًا.');
    update(()=>{store.trash.push(...store.pages.splice(page,1));page=0;});
   }));
   if(store.trash.length){
    const bin=el('details');bin.append(el('summary','سلة المهملات'));
    store.trash.forEach((removed,i)=>bin.append(button('استعادة '+removed.title,()=>{
     if(store.pages.length>=12)return status('بلغت حد الصفحات.');
     update(()=>{store.pages.push(...store.trash.splice(i,1));page=store.pages.length-1;});
    })));main.append(bin);
   }
   main.append(button('تحديث',()=>{if(!title.value.trim()||image()===null)return;update(()=>Object.assign(p,{title:title.value.trim(),body:body.value,image:image(),bold:bold.checked,wide:wide.checked}));}));
  }else if(tab==='التصنيفات'){
   const category=inputField('اسم التصنيف',''),slug=inputField('الاسم اللطيف للرابط','');
   const parent=select('التصنيف الأب',[['','بدون أب'],...store.categories.map(c=>[c,c])],()=>{});
   main.append(field('التصنيف الأب',parent),button('إضافة تصنيف',()=>{
    const name=category.value.trim(),path=slug.value.trim();
    if(!name||store.categories.includes(name)||store.categories.length>=32)return status('تحقق من الاسم وعدد التصنيفات.');
    if(path&&(!/^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*$/u.test(path)||store.categoryDetails.some(c=>c.slug===path)))return status('استخدم اسم رابط فريدًا يتكون من كلمات تفصل بينها شرطة.');
    update(()=>{store.categories.push(name);store.categoryDetails.push({name,slug:path,parent:parent.value});});
   }));
   for(const name of store.categories){const info=store.categoryDetails.find(c=>c.name===name);main.append(el('p',[info?.parent,name].filter(Boolean).join(' ← ')+(info?.slug?' · '+info.slug:'')));}
  }else if(tab==='المنتجات'){
   for(const p of store.products)main.append(button(p.name,()=>{productId=p.id;draw();}));
   main.append(button('منتج جديد',()=>{productId=null;draw();}));const current=store.products.find(p=>p.id===productId)||{};
   const name=inputField('اسم المنتج',current.name),description=inputField('وصف المنتج',current.description,true),price=inputField('السعر',current.price);
   const sale=inputField('سعر التخفيض (اختياري)',current.salePrice);sale.type='number';sale.min='0.01';sale.step='0.01';
   price.type='number';price.min='0.01';price.step='0.01';
   const category=select('التصنيف',store.categories.map(c=>[c,c]),()=>{});if(current.category)category.value=current.category;main.append(field('التصنيف',category));
   const image=imageField(current.image);main.append(button('حفظ المنتج',()=>{if(!name.value.trim()||!price.validity.valid||!(price.valueAsNumber>0)||!category.value||image()===null)return status('أدخل اسمًا وسعرًا واختر تصنيفًا.');if(sale.value&&(!sale.validity.valid||sale.valueAsNumber>=price.valueAsNumber))return status('يجب أن يكون سعر العرض موجبًا وأقل من السعر العادي.');if(!current.id&&store.products.length>=12)return status('بلغت حد المنتجات.');
    update(()=>{Object.assign(current,{name:name.value.trim(),description:description.value,price:price.valueAsNumber,salePrice:sale.value?sale.valueAsNumber:null,category:category.value,image:image()});if(!current.id){current.id=crypto.randomUUID();store.products.push(current);}productId=current.id;});
   }));
  }else if(tab==='تحليلات الزيارات'){
   main.append(el('p','يحسب هذا التقرير فتح صفحات واجهة المتجر داخل المشروع التدريبي.'));
   main.append(button(store.measurement?'إيقاف القياس':'تفعيل القياس التدريبي',()=>{
    if(!store.measurement&&(!store.name||!store.domain)){status('احفظ اسم الموقع ومجاله في Local أولًا.');return;}
    update(()=>{store.measurement=!store.measurement;});
   }));
   const report=el('table'),row=report.insertRow();
   for(const label of ['الصفحة','المشاهدات'])row.append(el('th',label));
   for(const p of store.pages){const row=report.insertRow();row.insertCell().textContent=p.title;row.insertCell().textContent=p.views||0;}
   main.append(report);
  }else if(tab==='زيارة المتجر'){
   store.pages.forEach((p,i)=>main.append(button(p.title,()=>{visit(i);draw();})));renderPage(store.pages[page]);
   for(const p of store.products){const card=el('article');if(p.image){const img=el('img');img.src=p.image;img.alt=p.name;card.append(img);}card.append(el('h3',p.name),el('p',p.description),...(sellingPrice(p)!==p.price?[el('del',p.price+' ر.س')]:[]),el('span',p.category+' · '+sellingPrice(p)+' ر.س'),button('أضف إلى السلة',()=>{if(store.cart.length<99)update(()=>store.cart.push(p.id));}));main.append(card);}
   main.append(el('h3','السلة'));store.cart.forEach((id,i)=>{const p=store.products.find(p=>p.id===id);if(p)main.append(button('إزالة '+p.name,()=>update(()=>store.cart.splice(i,1))));});
   main.append(button('إتمام الطلب التجريبي',()=>{if(store.orders.length>=100)return status('بلغت حد الطلبات التدريبية.');if(placeOrder(store)){message='تم تسجيل الطلب التدريبي.';save();draw();}}));
  }else{if(!store.orders.length)main.append(el('p','لا توجد طلبات بعد.'));store.orders.forEach((o,i)=>{
   const detail=el('details');detail.append(el('summary','طلب '+(i+1)+' · '+o.total+' ر.س'));
   for(const l of o.lines)detail.append(el('p',l.name+' · '+l.quantity+' × '+l.price+' ر.س'));
   detail.append(el('p','الإجمالي '+o.total+' ر.س'));main.append(detail);
  });}
 }
 draw();
}
