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
