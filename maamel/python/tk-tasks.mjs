const tasks=[
 ['canvas-oval',179,'رسم دائرة من زاويتي إطارها','ارسم دائرة بين (50،50) و(300،300) على لوحة بلون teal. استخدم إطارًا أسود عرضه 3 واترك الداخل بلا تعبئة.','oval',[50,50,300,300],'','black',3],
 ['canvas-explain-rectangle',181,'تنفيذ مواصفات الشكل','ارسم المستطيل الموضح في ص181 بين (70،60) و(100،150)، بتعبئة خضراء وإطار أحمر عرضه 10.','rectangle',[70,60,100,150],'green','red',10],
 ['canvas-triangle',177,'مثلث بخط متصل','ارسم مثلثًا بخط متصل يمر بالنقاط (240،20) و(160،100) و(320،100) ثم يعود إلى نقطة البداية.','line',[240,20,160,100,320,100,240,20],'black'],
 ['canvas-rectangle',178,'مستطيل له إطار','ارسم مستطيلًا أبيض بين (100،150) و(400،250) بإطار coral وعرض 3.','rectangle',[100,150,400,250],'white','coral',3],
 ['canvas-hexagon',180,'مضلع من قائمة إحداثيات','ارسم مضلعًا أخضر بإحداثيات قائمة الرؤوس في ص180.','polygon',[100,80,180,80,220,150,180,220,100,220,60,150],'green']
];
const sceneTasks=[
 ['canvas-start','إعداد لوحة الرسم',171,'أنشئ نافذة Tk ولوحة Canvas عرضها وارتفاعها 400 وخلفيتها teal. أظهرها باستخدام pack وشغّل البرنامج.'],
 ['canvas-cross','رسم خطين متقاطعين',174,'في لوحة teal عرضها 600 وارتفاعها 200 ارسم خطًا أحمر من (10،10) إلى (100،100) بعرض 5 وآخر ذهبيًا من (10،100) إلى (100،10) بعرض 3.'],
 ['canvas-dashes','تغيير نمط الخط',175,'ارسم خطين أفقيين أبيضين من x=0 إلى x=400 عند y=100 وy=200 في لوحة teal بحجم 600×600. استخدم dash=100 للأول وdash=1 للثاني.']
];
export const tkTasks=tasks.map(([id,page,title,description])=>[id,title,page,'استخدم Canvas من tkinter وأظهر اللوحة باستخدام pack. '+description+' ثم شغّل البرنامج.']).concat(sceneTasks);
export function gradeTk(state,id){
 const task=tasks.find(t=>t[0]===id);
 const scene=sceneTasks.find(t=>t[0]===id);if(!task&&!scene)return;
 const run=state?.tkRun;
 if(!state?.source||run?.source!==state.source||!Array.isArray(run.events))return {score:0,feedback:'شغّل النسخة الحالية لعرض الرسم.'};
 const start=run.events.findLastIndex(e=>e?.[0]==='canvas');
 if(scene){
  const canvas=run.events[start],lines=run.events.slice(start+1).filter(e=>e?.[0]==='line');
  const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const checks=[same(canvas,['canvas',id==='canvas-start'?400:600,id==='canvas-start'?400:id==='canvas-cross'?200:600,'teal'])];
  if(id==='canvas-cross')for(const [coords,color,width] of [[[10,10,100,100],'red',5],[[10,100,100,10],'gold',3]])checks.push(lines.some(e=>same(e[1],coords)&&e[2]===color&&e[4]===width));
  if(id==='canvas-dashes')for(const [y,dash] of [[100,100],[200,1]])checks.push(lines.some(e=>same(e[1],[0,y,400,y])&&e[2]==='white'&&(e[5]===dash||same(e[5],[dash,dash]))));
  return {score:Math.round(100*checks.filter(Boolean).length/checks.length),feedback:'تُفحص خصائص اللوحة والخطوط بعد التشغيل.'};
 }
 const shapes=run.events.slice(start+1).filter(e=>e?.[0]===task[4]);
 const scores=shapes.map(e=>[JSON.stringify(e[1])===JSON.stringify(task[5]),e[2]===task[6]&&(task[7]===undefined||e[3]===task[7])&&(task[8]===undefined||e[4]===task[8])].filter(Boolean).length);
 return {score:start>=0&&scores.length?50*Math.max(...scores):0,feedback:'تُراجع إحداثيات الشكل ولونه وإطاره من الرسم المنفّذ.'};
}
