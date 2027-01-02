import {el,button,field} from '../office-common/ui.mjs';
import {initial,createOrder,receive,received} from './model.mjs';
export function mount(host,input,change){
 const state=structuredClone(input??initial()),root=el('section'),form=el('form'),orders=el('section'),stock=el('section'),status=el('output');
 host.replaceChildren(root);root.dir='rtl';root.append(el('h2','المشتريات والمستودع'),form,status,orders,stock);
 const inputs={};
 for(const [key,label,type] of [['supplier','المورد','text'],['item','الصنف','text'],['quantity','الكمية المطلوبة','number'],['price','سعر الوحدة بالريال','number']]){
  const node=el('input');node.type=type;node.required=true;
  if(type==='text')node.maxLength=80;else{node.min=key==='price'?'.01':'1';node.step=key==='price'?'.01':'1';}
  form.append(field(label,node));inputs[key]=node;
 }
 const submit=el('button','إنشاء أمر شراء');submit.type='submit';form.append(submit);status.setAttribute('role','status');
 form.onsubmit=e=>{e.preventDefault();try{
  if(state.orders.length>=100)throw Error('اكتمل سجل أوامر هذه المساحة.');
  const draft=Object.fromEntries(Object.entries(inputs).map(([key,v])=>[key,v.value]));
  state.orders.push(createOrder(draft));form.reset();save('حُفظ أمر الشراء.');
 }catch(err){status.textContent=err.message;}};
 const money=n=>new Intl.NumberFormat('ar-SA',{style:'currency',currency:'SAR'}).format(n/100);
 function save(message){change(structuredClone(state));render();status.textContent=message;}
 function render(){
  orders.replaceChildren(el('h3','أوامر الشراء'));stock.replaceChildren(el('h3','رصيد المستودع'));
  const ledger=new Map();
  for(const [index,order] of state.orders.entries()){
   const total=received(order),remaining=order.quantity-total,row=el('fieldset');
   row.append(el('legend','أمر '+(index+1)+' · '+order.supplier),el('p',order.item+' · المطلوب '+order.quantity+' · إجمالي الأمر '+money(order.quantity*order.cents)),el('p','المستلم '+total+' · المتبقي '+remaining));
   if(order.receipts.length)row.append(el('p','دفعات الاستلام: '+order.receipts.join('، ')));
   if(remaining){
    const quantity=el('input');quantity.type='number';quantity.min=1;quantity.max=remaining;quantity.value=remaining;
    row.append(field('كمية الاستلام',quantity),button('ترحيل الاستلام',()=>{
     try{state.orders[index]=receive(order,quantity.valueAsNumber);save('حُدّث رصيد المستودع.');}catch(err){status.textContent=err.message;}
    }));
   }
   orders.append(row);
   if(total){const balance=ledger.get(order.item)??{count:0,value:0};balance.count+=total;balance.value+=total*order.cents;ledger.set(order.item,balance);}
  }
  for(const [name,balance] of ledger)stock.append(el('p',name+' · '+balance.count+' وحدة · '+money(balance.value)));
  if(!ledger.size)stock.append(el('p','لا توجد كميات مستلمة.'));
 }
 render();
}
