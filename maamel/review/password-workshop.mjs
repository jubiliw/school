const words=['مركب','مجرة','زمرد','ليمون','سنجاب','مصباح','صخرة','سحابة','دفتر','مرجان','جدول','نخلة','فنجان','قطار','ياقوت','شعاع'];
const examples=['Alex','P@ppi','London','%Cl@ss3s','D!g1t@lk1ds','Monday'];
const reasons=['اسم شخص أو مكان أو يوم متداول','مثال قصير جدًا','كلمة متوقعة استُبدلت بعض حروفها برموز'];
const answers=[0,1,0,2,2,0];
export function workshop(host,previous,onChange){
 const state=structuredClone(previous||{});state.phrases||={};state.reasons||={};host.replaceChildren();
 function group(title){const group=document.createElement('fieldset'),legend=document.createElement('legend');legend.textContent=title;group.append(legend);host.append(group);return group;}
 function choose(parent,label,values,current,set){
  const field=document.createElement('label'),menu=document.createElement('select');field.append(label+' ',menu);
  menu.add(new Option('اختر',''));values.forEach((v,i)=>menu.add(new Option(v,String(i))));menu.value=current??'';
  menu.onchange=()=>{set(menu.value===''?null:Number(menu.value));onChange(structuredClone(state));};parent.append(field);
 }
 for(let i=0;i<5;i++){
  const row=group('عبارة تدريبية '+(i+1)),preview=document.createElement('output');
  function paint(){preview.textContent=(state.phrases[i]||[]).map(k=>words[k]||'…').join(' · ');}
  for(let j=0;j<4;j++)choose(row,'الكلمة '+(j+1),words,state.phrases[i]?.[j],v=>{(state.phrases[i]||=[])[j]=v;paint();});
  row.append(preview);paint();
 }
 examples.forEach((v,i)=>choose(group(v),'ما موضع الضعف في المثال؟',reasons,state.reasons[i],value=>{state.reasons[i]=value;}));
}
export function workshopGrade(state){
 const unique=new Set();
 for(const row of Object.values(state?.phrases||{})){
  if(Array.isArray(row)&&row.length===4&&Array.from(row).every(i=>Number.isInteger(i)&&words[i])&&new Set(row).size===4)unique.add(row.join(','));
 }
 const correct=answers.filter((a,i)=>state?.reasons?.[i]===a).length;
 return {score:Math.round(100*(Math.min(5,unique.size)+correct)/11),feedback:'عبارات تدريبية مكتملة ومختلفة: '+Math.min(5,unique.size)+' من 5. أمثلة حُلّلت بصورة صحيحة: '+correct+' من 6.'};
}
