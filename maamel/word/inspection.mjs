import {sportsArt} from './sports-art.mjs'
const frames=['بسيط','إطار رفيع','إطار عريض']
const tones=['طبيعي','رمادي','بني']
export function inspectionDocument(){
 const paragraphs=[]
 for(let i=0;i<3;i++){
  paragraphs.push({type:'rectangle',color:['#84c7a3','#8673a1','#eab987'][i],title:['الرياضات','الدول','المنافسات'][i]})
  paragraphs.push({runs:[{kind:'picture',src:sportsArt[i],alt:['ملعب','جبال','لعبة الكرة'][i],width:[140,180,120][i],wrap:['none','left','right'][i],frame:i,tone:i}]})
 }
 return {version:1,name:'',files:[],body:{paragraphs}}
}
export function pictureEffects(img,frame,tone){
 img.dataset.frame=String([0,1,2].includes(frame)?frame:0)
 img.dataset.tone=String([0,1,2].includes(tone)?tone:0)
 img.style.outline=['none','1px solid #345','4px solid #345'][img.dataset.frame]
 img.style.filter=['none','grayscale(1)','sepia(1)'][img.dataset.tone]
}
export function examine(target,ui,record,answer){
 const shape=target.hasAttribute('data-rectangle')
 const key=shape?target.textContent:target.alt
 const facts={height:(target.getBoundingClientRect().height*2.54/96).toFixed(2),style:shape?'مستطيل':frames[Number(target.dataset.frame)||0],
  wrap:({left:'يسار',right:'يمين'})[target.style.float]||'ضمن السطر',color:shape?target.dataset.rectangle:tones[Number(target.dataset.tone)||0]}
 const labels={height:'الارتفاع الظاهر بالسم',style:'النمط',wrap:'التفاف النص',color:'اللون'}
 const fields={},nodes=[]
 for(const [k,title] of Object.entries(labels)){
  const label=document.createElement('label'),input=document.createElement('input')
  label.textContent=title+' · '+facts[k]+' ';input.setAttribute('aria-label',title);input.value=answer?.values?.[k]||'';input.maxLength=60;label.append(input);fields[k]=input;nodes.push(label)
 }
 ui.dialog('خصائص '+key,nodes,[['حفظ صف الجدول',()=>record(key,{facts,values:Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,v.value.trim()]))})]])
}
export const inspectionKeys=['الرياضات','ملعب','الدول','جبال','المنافسات','لعبة الكرة']
