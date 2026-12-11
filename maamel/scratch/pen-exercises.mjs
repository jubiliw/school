import {assess, near, polygon} from './runtime.mjs';

export const penExercises = [
 ['dashed-line','الخط المتقطع',149,'ارسم عشر شرطات أفقية. أنزل القلم وتحرك ٢٠ خطوة، ثم ارفعه وتحرك ٢٠ خطوة في كل دورة.'],
 ['color-line','تغيير لون القلم',150,'ابدأ باللون صفر. ارسم عشر قطع متصلة طول كل منها ٢٠ خطوة، وزد اللون ١٠ بعد كل قطعة.'],
 ['width-line','تغيير حجم القلم',151,'ابدأ بسُمك ١ وارسم خمس قطع متصلة طول كل منها ٨٠ خطوة. زد حجم القلم ١٠ في كل دورة.'],
 ['stamp-row','طبعات متتابعة',154,'امسح المنصة ثم كرر عشرين مرة حركة مقدارها ١٠ خطوات تليها طباعة الكائن.'],
 ['stamp-triangle','طباعة رؤوس المثلث',154,'أنزل القلم. كرر ثلاث مرات طباعة الكائن والتحرك ٢٠٠ خطوة والاستدارة ١٢٠ درجة.'],
 ['blue-dots','صف نقاط زرقاء',155,'استخدم التكرار والقلم لرسم نقاط زرقاء متباعدة بانتظام على خط أفقي.'],
 ['red-markers','خط أحمر بعلامات',155,'ارسم خطًا أحمر تتخلله نقاط حمراء أسمك منه ومتباعدة بانتظام.'],
 ['corner-prints','مربع بأربع طبعات',155,'ارسم مربعًا أزرق واطبع القطة عند رؤوسه الأربعة باستخدام التكرار.'],
 ['rainbow-ring','دائرة متعددة الألوان',155,'ارسم دائرة مغلقة وغيّر لون القلم أثناء التكرار.'],
 ['purple-curve','منحنى بنفسجي متدرج السمك',155,'استخدم التكرار لتكوين منحنى دائري بنفسجي يبدأ رفيعًا ثم يزداد سمكه.'],
 ['pen-stairs','مسار القلم بالتكرار',156,'ضع القطة أعلى يسار المنصة. استخدم اللون ٥٠ وكرّر خمس مرات حركة ٤٠ خطوة واستدارة يمينًا ٩٠ درجة ثم حركة ٤٠ خطوة واستدارة يسارًا ٩٠ درجة.']
];

export function gradePenExercise(id, result){
 if(!result.valid) return assess([['تشغيل المقطع بالعلم',false]]);
 const {segments, stamps, origin, trace}=result;
 const loop=n=>trace.some(event=>event.op==='repeat'&&event.n===n);
 const at=(point,x,y)=>near(point.x,x)&&near(point.y,y);
 const steps=(n,width,gap)=>segments.length===n&&segments.every(({from,to},i)=>
  at(from,origin.x+i*(width+gap),origin.y)&&at(to,from.x+width,from.y));
 const repeated=trace.some(e=>e.op==='repeat'&&e.n>1);
 function equallySpaced(points){
  if(points.length<3)return false;
  const gap=points[1].x-points[0].x;
  return Math.abs(gap)>=6&&points.every((p,i)=>at(p,points[0].x+i*gap,points[0].y));
 }
 switch(id){
 case 'blue-dots':{
  const dots=result.dots.filter(p=>p.color>=54&&p.color<=70);
  return assess([['استخدام التكرار',repeated],['نقاط زرقاء منفصلة',dots.length>=4&&dots.length===result.dots.length&&!segments.length],['تباعد منتظم',equallySpaced(dots)]]);
 }
 case 'red-markers':{
  const red=p=>p.color<=3||p.color>=97;
  const width=segments[0]?.width??0;
  const dots=result.dots.filter(p=>red(p)&&p.width>width);
  const baseline=segments.length&&segments.every(({from,to},i)=>near(from.y,segments[0].from.y)&&near(from.y,to.y)&&to.x>from.x&&(!i||at(from,segments[i-1].to.x,segments[i-1].to.y)));
  return assess([['خط أحمر أفقي متصل',baseline&&segments.every(red)],['علامات حمراء على الخط',baseline&&dots.length>=3&&dots.every(p=>near(p.y,segments[0].from.y)&&p.x>=segments[0].from.x&&p.x<=segments.at(-1).to.x)],['تكرار وتباعد منتظم',repeated&&equallySpaced(dots)]]);
 }
 case 'corner-prints':
  return assess([['مربع أزرق',polygon(segments,4)&&segments.every(p=>p.color>=54&&p.color<=70)],['طبعة في كل رأس',segments.length===4&&stamps.length===4&&segments.every(l=>stamps.some(p=>at(p,l.from.x,l.from.y)))],['استخدام التكرار',repeated]]);
 case 'rainbow-ring':
  return assess([['مسار دائري مغلق',segments.length>=12&&polygon(segments,segments.length)],['تغيير اللون أثناء الرسم',new Set(segments.map(p=>p.color)).size>=4],['استخدام التكرار',repeated]]);
 case 'purple-curve':{
  const widths=segments.map(p=>p.width);
  return assess([['منحنى دائري',segments.length>=12&&polygon(segments,segments.length)],['قلم بنفسجي',segments.length>0&&segments.every(l=>l.color>=70&&l.color<=85)],['زيادة تدريجية في السمك',new Set(widths).size>=5&&widths.every((w,i)=>!i||w>=widths[i-1])],['استخدام التكرار',repeated]]);
 }
 case 'dashed-line':
  return assess([['عشر دورات',loop(10)],['عشر شرطات طولها ٢٠ وبينها ٢٠',steps(10,20,20)],['موضع النهاية بعد رفع القلم',near(result.x,origin.x+400)]]);
 case 'color-line':
  return assess([['تكرار عشر مرات',loop(10)],['عشر قطع متصلة',steps(10,20,0)],['تدرج الألوان من صفر بخطوة ١٠',segments.length===10&&segments.every((line,i)=>line.color===i*10)]]);
 case 'width-line':
  return assess([['تكرار خمس مرات',loop(5)],['خمس قطع متصلة',steps(5,80,0)],['زيادة سُمك الخط من ١ بمقدار ١٠',segments.length===5&&segments.every((line,i)=>line.width===1+10*i)]]);
 case 'stamp-row':
  return assess([['المسح قبل أول طبعة',stamps.length>0&&trace.some(e=>e.op==='erase'&&e.start<stamps[0].time)],['تكرار عشرين مرة',loop(20)],['عشرون طبعة متباعدة',stamps.length===20&&stamps.every((p,i)=>at(p,origin.x+10*(i+1),origin.y))]]);
 case 'stamp-triangle':
  return assess([['تكرار ثلاث مرات',loop(3)],['مثلث طول ضلعه ٢٠٠',polygon(segments,3)&&segments.every(({from,to})=>near(Math.hypot(to.x-from.x,to.y-from.y),200))],['طبعة في كل رأس',stamps.length===3&&segments.length===3&&stamps.every((p,i)=>at(p,segments[i].from.x,segments[i].from.y))]]);
 case 'pen-stairs':
  return assess([['البدء أعلى اليسار',origin.x<0&&origin.y<0],['تكرار خمس مرات',loop(5)],['لون القلم ٥٠',segments.length>0&&segments.every(line=>line.color===50)],['خمس درجات متصلة طول كل حركة ٤٠',segments.length===10&&segments.every(({from,to},i)=>{
   const x=origin.x+Math.ceil(i/2)*40,y=origin.y+Math.floor(i/2)*40;
   return at(from,x,y)&&at(to,x+(i%2?0:40),y+(i%2?40:0));
  })]]);
 }
}
