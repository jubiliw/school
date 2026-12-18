const turtleOptions=['لون السلحفاة','إخفاء السلحفاة','حجم السلحفاة','سُمك خط الرسم'];
const mailOptions=['مشاركة جهة اتصال','وضع علامة للمتابعة','فتح الأشخاص','تعديل جهة اتصال','فتح التقويم','حفظ الحدث وإغلاقه','حذف جهة اتصال'];
export const seventhTools=[
 {id:'turtle-tools',title:'وظائف أوامر السلحفاة',page:159,
  questions:[['pensize(4)',3],['color("green")',0],['shapesize(2)',2],['hideturtle()',1]].map(([call,correct])=>({prompt:'ما أثر الأمر ⁦miniTurtle.'+call+'⁩؟',options:turtleOptions,correct}))},
 {id:'mail-tools',title:'أدوات البريد والأشخاص والتقويم',page:216,
  questions:[['⚑','العلم',1],['✎','القلم',3],['💾','قرص الحفظ',5],['↗','سهم المشاركة',0],['🗑','السلة',6],['▦','صفحة التقويم',4],['👥','شخصان',2]].map(([icon,name,correct])=>({prompt:'ما وظيفة زر '+name+' '+icon+'؟',options:mailOptions,correct}))}
];
