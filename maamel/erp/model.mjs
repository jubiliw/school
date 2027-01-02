import {result} from '../office-common/model.mjs';

export const tasks=[{id:'receive-order',title:'من أمر الشراء إلى رصيد المستودع',page:62,instructions:'في إدارة المشتريات أنشئ أمرًا لشراء ١٠ لوحات مفاتيح بسعر ٤٠ ريالًا للوحدة من مورد تختاره. استلم ٦ وحدات ثم استلم الباقي وراجع رصيد الصنف وقيمته.'}];
export const initial=()=>({orders:[]});
export function received(order){
 return order.receipts.reduce((sum,quantity)=>sum+quantity,0);
}
export function createOrder(draft){
 const supplier=String(draft.supplier??'').trim(),item=String(draft.item??'').trim();
 const quantity=Number(draft.quantity),price=Number(draft.price);
 if(!supplier||!item||!Number.isInteger(quantity)||quantity<1||quantity>10000||!Number.isFinite(price)||price<=0||price>100000)throw Error('تحقق من المورد والصنف والكمية وسعر الوحدة.');
 return {supplier:supplier.slice(0,80),item:item.slice(0,80),quantity,cents:Math.round(price*100),receipts:[]};
}
export function receive(order,quantity){
 if(!Number.isInteger(quantity)||quantity<=0||quantity>order.quantity-received(order))throw Error('اختر كمية صحيحة ضمن المتبقي في الأمر.');
 return {...order,receipts:[...order.receipts,quantity]};
}
export function grade(state){
 const orders=Array.isArray(state?.orders)?state.orders:[];
 const relevant=orders.filter(o=>o?.supplier?.trim?.()&&['لوحة مفاتيح','لوحات مفاتيح'].includes(o.item)&&o.quantity===10&&o.cents===4000&&Array.isArray(o.receipts));
 const partial=relevant.some(o=>o.receipts[0]===6);
 return result([[relevant.length>0,'أمر شراء بالقيم المطلوبة'],[partial,'استلام جزئي لست وحدات'],[relevant.some(o=>o.receipts.length===2&&o.receipts[0]===6&&o.receipts[1]===4),'ترحيل الباقي إلى المستودع']]);
}
