export const tasks=[
 {id:'short-story',page:270,title:'قصة متحركة قصيرة',instructions:'ارسم لقطات قصتك على إطارات متعاقبة، ثم اضبط سرعتها وشغّلها.'},
 {id:'forest-walk',page:270,title:'دورة المشي في الغابة',instructions:'اضبط الكاميرا على ٨٦٠ × ٣٨٠، واستورد خلفية الغابة. ارسم أطوار المشي الأربعة ثم انسخ الإطارات وحرك الشخصية إلى ثمانية مواضع. جرّب سرعتين في الثانية وصدّر الحركة.'}
];
export const frame=()=>({strokes:[],x:0,y:0});
export const initial=()=>({width:640,height:360,background:'',frames:[frame()],fps:8});
export function grade(s,id){
 const frames=Array.isArray(s?.frames)?s.frames:[],drawn=frames.filter(f=>f?.strokes?.some(line=>line.points?.length>1));
 const poses=new Set(drawn.map(f=>JSON.stringify(f.strokes))).size,positions=new Set(drawn.map(f=>[f.x,f.y].join(','))).size;
 const checks=id==='forest-walk'?[s.width===860&&s.height===380,/^data:image\//.test(s.background),drawn.length===8&&s.fps===2,poses>=4,positions===8]:[drawn.length>=2,poses>=2||positions>=2,s.fps>0&&s.fps<=30];
 return {score:drawn.length?Math.round(100*checks.filter(Boolean).length/checks.length):0,feedback:'تُفحص الرسوم والمواضع والإطارات وتوقيت التشغيل. يراجع المعلم القصة وحركة الشخصية.'};
}
