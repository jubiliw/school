import test from 'node:test';import assert from 'node:assert/strict';import {grade} from './model.mjs';
test('two separate input sets are replayed for each numeric activity',()=>{
 for(const [id,n] of [['sum-inputs',2],['sales-average',4],['marks-average',3]]){
  const names='abcd'.slice(0,n).split(''),source=names.map(v=>v+'=int(input())').join('\n')+'\nprint(('+names.join('+')+')/'+(id==='sum-inputs'?1:n)+')';
  assert.equal(grade({source},id).score,100);assert.equal(grade({source:'print(13)'},id).score,0);
 }
});
test('repayments include deposit and six instalments in order',()=>{
 const source='price=float(input())+float(input())\ndeposit=price*.3\nprint(price,deposit,(price-deposit)/6)'.replace('*.3','*0.3');assert.equal(grade({source},'device-payments').score,100);
});
test('rectangle grading follows turns and loop iterations',()=>{
 const source='from turtle import *\nt=Turtle()\nfor i in range(2):\n    t.forward(70)\n    t.left(90)\n    t.forward(35)\n    t.left(90)';
 assert.equal(grade({source},'turtle-rectangle').score,100);assert.ok(grade({source:source.replace('35','70')},'turtle-rectangle').score<100);
});
test('grade-nine sequence tasks use mutated data, negative indexes and immutable tuples',()=>{
 const source='Subject=["Arabic","Math","Social","Biology"]\nprint(Subject[2])\nSubject[-2]="English"\nSubject[3]=input()\nprint(Subject)';
 assert.equal(grade({source},'subject-list').score,100);
 const tuple='Info=("اسم تدريبي",9,14,95)\nprint(Info)\nfor item in Info:\n    print(item)';
 assert.equal(grade({source:tuple},'student-tuple').score,100);
 assert.equal(grade({source:tuple+'\nInfo[0]="تعديل"'},'student-tuple').score,0);
});
test('triathlon uses three decimal scores and the athlete name',()=>{
 const source='name=input()\nnumber=int(input())\na=float(input())\nb=float(input())\nc=float(input())\nprint((a+b+c)/3,name)';
 assert.equal(grade({source},'triathlon-average').score,100);
 assert.equal(grade({source:source.replace('(a+b+c)/3','(number+b+c)/3')},'triathlon-average').score,0);
 assert.equal(grade({source:source.replace('/3,name','/3')},'triathlon-average').score,0);
});
test('page 156 figures are graded by geometry',()=>{
 const start='from turtle import *\nt=Turtle()\n';
 const triangle=start+'for i in range(3):\n    t.forward(100)\n    t.left(120)';
 assert.equal(grade({source:triangle},'triangle-100').score,100);
 assert.ok(grade({source:triangle.replace('120','90')},'triangle-100').score<100);
 assert.equal(grade({source:start+'t.circle(50)'},'circle-50').score,100);
 assert.equal(grade({source:start+'t.circle(25)'},'circle-50').score,50);
});
test('page 157 label is anchored in the actual square',()=>{
 const square='from turtle import *\nt=Turtle()\nfor i in range(4):\n    t.forward(80)\n    t.left(90)\nt.penup()\nt.goto(25,25)\nt.write("هذا مربع",align="center",font=(12,"calibri"))';
 assert.equal(grade({source:square},'labelled-square').score,100);
 assert.ok(grade({source:square.replace('25,25','100,100')},'labelled-square').score<100);
});
test('page 158 arc updates position and heading for subsequent limbs',()=>{
 const commands=['circle(70)','up()','goto(-30,80)','pendown()','circle(10)','up()','goto(30,80)','pendown()','circle(10)','up()','goto(-30,60)','pendown()','right(90)','circle(30,180)','up()','goto(0,0)','pendown()','right(180)','forward(250)','up()','goto(0,0)','pendown()','right(45)','forward(100)','up()','goto(0,0)','pendown()','right(270)','forward(100)','up()','goto(0,0)','pendown()','right(45)','forward(250)','right(45)','forward(100)','up()','backward(100)','pendown()','right(270)','forward(100)'];
 const source='from turtle import *\nt=Turtle()\n'+commands.map(c=>'t.'+c).join('\n');
 assert.equal(grade({source},'figure-turtle').score,100);
 assert.ok(grade({source:source.replace('circle(30,180)','circle(30)')},'figure-turtle').score<100);
});
test('grade-eight comparisons use Python not precedence',()=>{
 const source='a=int(input())\nb=int(input())\nc=int(input())\nx=a>b and b>c\ny=(a+b)<c or (b+c)<a\nz=not(a>0 or b<0)\nprint(x,y,z)';
 assert.equal(grade({source},'logic-results').score,100);
 assert.equal(grade({source:source.replace('not(a>0 or b<0)','a>0 or b<0')},'logic-results').score,67);
});
test('stop word ends the loop immediately and preserves significant spaces',()=>{
 const source='while True:\n    word=input()\n    if word=="إيقاف":\n        print("لقد استخدمت عبارة الإيقاف.")\n        break\n    print("اكتب كلمة مختلفة")';
 assert.equal(grade({source},'stop-word').score,100);
 assert.equal(grade({source:source.replace('        break','        word=input()')},'stop-word').score,0);
 const nested=source.replace('    word=input()', '    for i in range(2):\n        break\n    word=input()');
 assert.equal(grade({source:nested},'stop-word').score,100);
});
test('grade boundaries and sentinel loops follow textbook examples',()=>{
 const band='g=int(input())\nif g<0 or g>10:\n print("درجة غير صالحة")\nelif g>=8:\n print("ممتاز")\nelif g>=5:\n print("جيد جدًا")\nelse:\n print("اجتهد أكثر")';
 const zero='x=int(input())\nwhile x!=0:\n print(x)\n x=int(input())\nprint("نهاية الحلقة.")';
 const mark='g=int(input())\nwhile g<0 or g>20:\n print("درجة غير صالحة، أدخل درجة من 0-20.")\n g=int(input())\nprint("درجتك هي:",g)';
 for(const [id,source,wrong] of [['grade-band',band,band.replace('>=8','>8')],['zero-loop',zero,zero.replace('!=0','>0')],['validate-mark',mark,mark.replace('>20','>=20')]]){
  assert.equal(grade({source},id).score,100);assert.ok(grade({source:wrong},id).score<100);
 }
});
test('nested loop examples grade computed rows and preserved indentation',()=>{
 const outer='a=4\nwhile a<=12:\n for i in range(3):\n  print("a= ",a,"i= ",i)\n a+=3';
 const pair='for i in range(3):\n for j in range(3):\n  if j==i:\n   break\n  print(i,j)';
 const trace='x=2\nc=5\nwhile c>0:\n for i in range(7,12,2):\n  x+=3\n  print(i,x)\n c-=3\n print(x,c)';
 const triangle='for i in range(1,6):\n for j in range(1,i+1):\n  print(i,end=" ")\n print()';
 for(const [id,source] of [['outer-increment',outer],['inner-increment',outer.replace(' a+=3','  a+=3')],['trace-counters',trace],['break-pairs',pair],['repeat-row',triangle],['ascending-row',triangle.replace('print(i,','print(j,')],['star-rows',triangle.replace('print(i,','print("*",')],['count-pairs','for i in range(4):\n for j in range(8):\n  print(i,j)']]){
  assert.equal(grade({source},id).score,100,id);
  assert.ok(grade({source:source+'\nprint(99)'},id).score<100,id);
 }
 assert.ok(grade({source:outer},'inner-increment').score<100);
 assert.ok(grade({source:'print(1,0)\nprint(2,0)\nprint(2,1)'},'break-pairs').score<100);
});
test('function examples re-run with unseen arguments and preserve the global total',()=>{
 const programs={
  'profile-parameters':'def profileMessage(age,name):\n print("اسمي",name,"عمري",age)\nprofileMessage(15,"ريم")',
  'maximum-return':'def maximum(x,y):\n if x==y:\n  return "الأرقام متساوية."\n return max(x,y)\nprint(maximum(2,3))',
  'square-return':'def squareRoot(a):\n return a*a\nprint(squareRoot(5))',
  'local-total':'total=0;\ndef sum(arg1,arg2):\n total=arg1+arg2;\n print("المجموع داخل الدالة:",total)\n return total;\nsum(10,20);\nprint("المجموع خارج الدالة:",total)'
 };
 for(const [id,source] of Object.entries(programs))assert.equal(grade({source},id).score,100,id);
 assert.ok(grade({source:programs['square-return'].replace('a*a','25')},'square-return').score<100);
});
test('grade eight functions distinguish default, keyword, local and global values',()=>{
 const programs={
  'default-message':'def helloFunction(message="مرحبًا"):\n print(message)\nhelloFunction()\nhelloFunction(message="مرحبًا من بايثون!")',
  'five-times':'def f(x):\n return 5*x\nprint(f(2))\nprint(f(5))\nprint(f(6))',
  'local-parameter':'x=50\ndef func(x):\n print(x)\n x=2\n print(x)\nfunc(x)\nprint(x)',
  'global-variable':'x=50\ndef func():\n global x\n print(x)\n x=2\n print(x)\nfunc()\nprint(x)'
 };
 for(const [id,source] of Object.entries(programs))assert.equal(grade({source},id).score,100,id);
 assert.equal(grade({source:programs['global-variable'].replace(' global x\n','')},'global-variable').score,0);
 assert.ok(grade({source:programs['default-message'].replace('print(message)','print("مرحبا")')},'default-message').score<100);
});
test('workbook reading is graded against imported cells, row order and latest source',()=>{
 const cells={},cols=[...'ABCDEFGHIJK'];
 for(let row=2;row<=12;row++)cols.forEach((col,i)=>{cells[col+row]=row===2?'عنوان '+col:col==='A'?'غذاء '+row:row*10+i;});
 const source='import openpyxl',books={'nutrition.xlsx':[['arabic',cells]]};
 const outputs={'milk-energy':'32','milk-row':'حقائق الحليب: '+cols.slice(2).map(col=>cells[col+3]).join(' '),
  'energy-column':Array.from({length:10},(_,i)=>cells['C'+(i+3)]).join('\n'),
  'three-food-rows':[3,4,5].map(n=>cols.map(col=>cells[col+n]).join(' ')).join('\n'),
  'nutrition-headings':cols.map(col=>cells[col+2]).join('\n')};
 for(const [id,output] of Object.entries(outputs)){
  const state={books,source,bookRun:{source,output}};
  assert.equal(grade(state,id).score,100,id);
  assert.equal(grade({...state,source:source+'\nprint(1)'},id).score,0,id);
  assert.ok(grade({...state,bookRun:{source,output:'0'}},id).score<100,id);
 }
});
test('serving conversion requires an observed save and checks all hundred cells',()=>{
 const nutritionOriginal={},cells={};
 for(let r=3;r<=12;r++)for(const col of 'BCDEFGHIJK'){nutritionOriginal[col+r]=r;cells[col+r]=0.3*r;}
 const source='import openpyxl',state={source,nutritionOriginal,books:{'nutrition.xlsx':[['arabic',cells]]},bookRun:{source,savedBooks:['nutrition.xlsx']}};
 assert.equal(grade(state,'nutrition-scale').score,100);
 cells.C7=7;assert.equal(grade(state,'nutrition-scale').score,99);
 state.bookRun.savedBooks=[];assert.equal(grade(state,'nutrition-scale').score,0);
});
test('grade-eight assessment follows the arrows, branch boundaries and output rows',()=>{
 const branch='x=int(input())\ny=int(input())\nif x>y:\n if x-y>5:\n  x=x+y\n else:\n  y=y+x\nelse:\n if y-x>5:\n  y=y+x\n else:\n  x=x+y\nprint(x,y)';
 const seq='n=int(input())\nif n>2:\n a=0\n b=1\n for i in range(2,n):\n  t=a+b\n  a=b\n  b=t\n print(t)\nelif n==1:\n print(0)\nelse:\n print(1)';
 const five='a=0\nfor i in range(1,6):\n x=int(input())\n a+=x\n if i%5==0:\n  print(a,x,a/5)';
 const trace='x=int(input())\ny=int(input())\nz=0\nif x>y:\n z=x+y\n print(z,y,x)\nif x!=0 and y!=0:\n x=x-y\ny=x-y\nz=x+y\nprint(x,y,z)';
 for(const [id,source] of [['trace-six-three',trace],['branch-diagram',branch],['five-trace',five],['sequence-diagram',seq]])assert.equal(grade({source},id).score,100,id);
 assert.ok(grade({source:branch.replace('x-y>5','x-y>=5')},'branch-diagram').score<100);
 assert.ok(grade({source:seq.replace('range(2,n)','range(1,n)')},'sequence-diagram').score<100);
});
