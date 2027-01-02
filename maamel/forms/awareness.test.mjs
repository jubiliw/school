import assert from 'node:assert/strict';
import test from 'node:test';
import {grade} from './model.mjs';

test('تطابق أسئلة حملة التوعية ومحتوى الخيارات مع ص217',()=>{
 const questions=[
  {kind:'text',title:'الاسم',subtitle:'اكتب اسمًا تدريبيًا'},
  {kind:'number',title:'العمر'},
  {kind:'choice',title:'كم ساعة؟',options:['أقل من ساعتين','٢–٤ ساعات','٥ ساعات أو أكثر']},
  {kind:'choice',title:'فترات الاستراحة',options:['كل نصف ساعة','كل ساعة','أكثر من ساعة']},
  {kind:'likert',title:'الأعراض',rows:['صداع','إحمرار العيون','رؤية مشوشة','ألم في العنق والأكتاف'],options:['توجد أعراض','أعراض متوسطة','أعراض شديدة']}
 ].map((q,i)=>({...q,id:'q'+i}));
 const form={title:'حملة التوعية المدرسية',questions,revision:3,exportRevision:3,
  responses:[{q0:'تدريب',q1:14,q2:'٢–٤ ساعات',q3:'كل ساعة',q4:Array(4).fill('توجد أعراض')}]};
 const score=()=>grade(form,'awareness').score;
 assert.equal(score(),100);
 questions[4].rows.fill('عرض');
 assert.ok(score()<100);
});
