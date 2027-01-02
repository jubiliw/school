import {drawingLayers,framesOf} from './layers.mjs';
export const tasks=[
 {id:'drawing-layers',page:265,title:'فصل عناصر الحركة إلى طبقات',instructions:'ارسم خلفية على طبقة الرسم الأولى وسمّها خلفية. أضف طبقة باسم شخصية، وارسم عليها الشخصية في الإطار نفسه. جرّب إخفاء الشخصية وإظهارها، ثم ضع طبقتها أمام الخلفية.'},
 {id:'short-story',page:270,title:'قصة متحركة قصيرة',instructions:'ارسم لقطات قصتك على إطارات متعاقبة، ثم اضبط سرعتها وشغّلها.'},
 {id:'forest-walk',page:270,title:'دورة المشي في الغابة',instructions:'اضبط الكاميرا على ٨٦٠ × ٣٨٠، واستورد خلفية الغابة. ارسم أطوار المشي الأربعة ثم انسخ الإطارات وحرك الشخصية إلى ثمانية مواضع. جرّب سرعتين في الثانية وصدّر الحركة.'}
];
export const frame=()=>({strokes:[],x:0,y:0});
export const initial=()=>({width:640,height:360,background:'',frames:[frame()],fps:8});
export function grade(s,id){
 if(id==='drawing-layers'){
  const layers=drawingLayers(s||{}),back=layers.findIndex(l=>l.name.includes('خلفية')),front=layers.findIndex(l=>l.name.includes('شخصية'));
  const painted=layer=>framesOf(s,layer)?.[0]?.strokes?.some(stroke=>stroke.points?.length>1);
  const separate=back>=0&&front>=0&&back!==front;
  const checks=[separate,separate&&painted(layers[back])&&painted(layers[front]),separate&&front>back&&[layers[back],layers[front]].every(l=>l.visible!==false)];
  return {score:Math.round(checks.filter(Boolean).length*100/3),feedback:'تُفحص الطبقتان ومحتواهما وترتيبهما في الإطار الأول.'};
 }
 const visible=drawingLayers(s||{}).filter(l=>l.visible!==false);
 const scores=visible.map(layer=>{
  const frames=framesOf(s||{},layer)||[];
  const drawn=frames.filter(f=>f?.strokes?.some(line=>line.points?.length>1));
  const poses=new Set(drawn.map(f=>JSON.stringify(f.strokes))).size,positions=new Set(drawn.map(f=>[f.x,f.y].join(','))).size;
  const checks=id==='forest-walk'?[s.width===860&&s.height===380,/^data:image\//.test(s.background),drawn.length===8&&s.fps===2,poses>=4,positions===8]:[drawn.length>=2,poses>=2||positions>=2,s.fps>0&&s.fps<=30];
  return drawn.length?Math.round(100*checks.filter(Boolean).length/checks.length):0;
 });
 return {score:Math.max(0,...scores),feedback:'تُفحص الرسوم والمواضع والإطارات وتوقيت التشغيل. يراجع المعلم القصة وحركة الشخصية.'};
}
