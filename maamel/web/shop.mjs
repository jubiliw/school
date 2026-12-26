import {el,field,select,button} from '../office-common/ui.mjs';
export const shopURL='https://shop.test/';
const products=[['pin','دبوس',5],['cap','قبعة',45],['cup','كوب',25]];
export function totals(cart){
 const lines=products.flatMap(([id,name,price])=>{
  const qty=cart?.[id];return Number.isInteger(qty)&&qty>0&&qty<=99?[{id,name,price,qty}]:[];
 });
 return {lines,total:lines.reduce((sum,line)=>sum+line.price*line.qty,0)};
}
export function makeOrder(shop){
 const {lines,total}=totals(shop.cart);
 if(!lines.length||!shop.address||!shop.customer||shop.payment!=='cash')throw Error('أكمل السلة وبيانات الشحن واختر الدفع عند الاستلام.');
 return {...shop,cart:{},receipt:{lines,total,address:shop.address,customer:shop.customer,payment:shop.payment}};
}
export function drawShop(host,url,shop,change,go){
 const page=url.slice(shopURL.length),nav=el('nav');
 const link=(title,path)=>button(title,()=>go(shopURL+path));
 if(shop.signedOut){
  host.append(el('h3','انتهت جلسة المتجر التدريبي'),button('بدء جلسة جديدة',()=>{change({});go(shopURL);}));
  return;
 }
 nav.append(link('المتجر','products'),link('سلة المشتريات','cart'));host.append(el('h3','المتجر التدريبي'),nav);
 const set=(key,value)=>change({...shop,[key]:value});
 const {lines,total}=totals(shop.cart);
 if(page===''){host.append(link('الذهاب للتسوّق','products'));return;}
 if(page==='products'){
  const sort=select('ترتيب المنتجات',[['default','ترتيب المتجر'],['low','السعر من الأقل'],['high','السعر من الأعلى']],value=>set('sort',value));
  sort.value=shop.sort||'default';host.append(field('ترتيب المنتجات',sort));
  const catalog=[...products];
  if(shop.sort==='low'||shop.sort==='high')catalog.sort((a,b)=>shop.sort==='low'?a[2]-b[2]:b[2]-a[2]);
  for(const [id,name,price] of catalog){
   const card=el('section');card.append(el('strong',name),...(id==='cup'?[el('del','٣٠ ريالًا قبل الخصم')]:[]),el('span',' · '+price+' ريالًا تدريبيًا '),button('إضافة إلى السلة',()=>set('cart',{...shop.cart,[id]:Math.min(99,(shop.cart?.[id]||0)+1)})));host.append(card);
  }
  host.append(link('عرض السلة ('+lines.reduce((s,l)=>s+l.qty,0)+')','cart'));return;
 }
 if(page==='cart'){
  for(const line of lines){const qty=el('input');qty.type='number';qty.min=1;qty.max=99;qty.value=line.qty;
   qty.onchange=()=>{if(Number.isInteger(qty.valueAsNumber)&&qty.valueAsNumber>=1&&qty.valueAsNumber<=99)set('cart',{...shop.cart,[line.id]:qty.valueAsNumber});else qty.value=line.qty;};
   host.append(field(line.name+' · الكمية',qty),button('إزالة '+line.name,()=>{const cart={...shop.cart};delete cart[line.id];set('cart',cart);}));
  }
  host.append(el('p','الإجمالي '+total+' ريالًا تدريبيًا'));
  if(!lines.length){host.append(el('p','السلة فارغة'));return;}
  const address=select('عنوان تدريبي',[['','اختر عنوان الشحن'],['training-1','الرياض · شارع التدريب ١'],['training-2','جازان · شارع التدريب ٢']],()=>{});address.value=shop.address||'';
  if(shop.address){const saved=[...address.options].find(o=>o.value===shop.address);if(saved)host.append(el('p','عنوان الشحن المحفوظ: '+saved.textContent));}
  host.append(address,button('تحديث العنوان',()=>set('address',address.value)),link('التقدم لإتمام الطلب','checkout'));return;
 }
 if(page==='checkout'){
  const name=select('اسم تدريبي',[['','اختر اسمًا افتراضيًا'],['customer-1','نور المتعلم'],['customer-2','سعد المتعلم']],()=>{});name.value=shop.customer||'';
  const cash=el('input');cash.type='radio';cash.checked=shop.payment==='cash';
  const message=el('output');host.append(el('p','طلب محاكاة · لا تُجمع بيانات شخصية أو مالية.'),name,field('الدفع نقدًا عند الاستلام',cash),button('تأكيد الطلب التدريبي',()=>{
   try{change(makeOrder({...shop,customer:name.value,payment:cash.checked?'cash':''}));go(shopURL+'receipt');}catch(e){message.textContent=e.message;}
  }),message);return;
 }
 if(page==='receipt'&&shop.receipt){host.append(el('h4','تم تسجيل الطلب التدريبي'),el('p','الإجمالي '+shop.receipt.total+' ريالًا · الدفع عند الاستلام'));for(const l of shop.receipt.lines)host.append(el('p',l.name+' × '+l.qty));
  host.append(button('تسجيل الخروج',()=>change({signedOut:true,completedTotal:shop.receipt.total})));}
}
