import test from 'node:test';
import assert from 'node:assert/strict';
import {initial,evaluate,grade} from '../sheets/model.mjs';
import {findIcons} from '../sheets/cell-icons.mjs';

test('weekly timetable opens blank, persists icon choices and counts formatted dates',()=>{
 const state=initial('weekly-study');
 assert.equal(grade(state,'weekly-study').score,0);
 state.body.cells={A1:{raw:'الأحد',bold:true},B1:{raw:'علوم'},A2:{raw:'الاثنين'},B2:{raw:'واجب',icon:{id:'tasks'}},C1:{raw:'12/18/2026',numberStyle:'date',icon:{id:'calendar'}}};
 for(const cell of Object.values(state.body.cells))cell.align='center';
 state.name='جدول الدراسة الأسبوعي';state.files=[{name:state.name,body:structuredClone(state.body)}];
 assert.equal(grade(JSON.parse(JSON.stringify(state)),'weekly-study').score,100);
 assert.equal(evaluate(state.body.cells,'C1'),Date.UTC(2026,11,18)/86400000+25569);
 state.body.cells.C1.raw='2/30/2026';assert.equal(evaluate(state.body.cells,'C1'),'2/30/2026');
 assert.ok(findIcons('تاريخ').some(([id])=>id==='calendar'));
});
test('three synonym groups grade references and reject hardcoded totals',()=>{
 const s=initial('language-synonyms'),c=s.body.cells;
 for(const [row,n] of [[4,3],[7,4],[11,2]]){
  const refs=Array.from({length:n},(_,i)=>'D'+(row+i));
  c['E'+row]={raw:'=CONCAT('+refs.join(',"، ",')+')'};c['F'+row]={raw:'=LEN(E'+row+')'};
 }
 c.C13={raw:'=COUNT(C4:C12)'};assert.equal(grade(s,'language-synonyms').score,100);
 c.C13.raw='=COUNT(1,2,3,4,5,6,7,8,9)';assert.ok(grade(s,'language-synonyms').score<100);
});
test('page 242 gradebook updates when an individual score or boundary changes',()=>{
 const s=initial('class-grades-if'),c=s.body.cells;
 for(let r=2;r<=7;r++)for(const [col,fn] of [['H','MIN'],['I','MAX']])c[col+r]={raw:'='+fn+'(B'+r+':G'+r+')'};
 for(const col of 'BCDEFG'){
  for(const [r,fn] of [[8,'AVERAGE'],[9,'MIN'],[10,'MAX']])c[col+r]={raw:'='+fn+'('+col+'2:'+col+'7)'};
  c[col+'11']={raw:'=IF('+col+'8>=90,"أ","ب")'};
 }
 assert.equal(grade(s,'class-grades-if').score,100);
 c.B11.raw='=IF(B8>90,"أ","ب")';assert.ok(grade(s,'class-grades-if').score<100);
});
test('the two exam charts use the assigned ranges and preserve their options',()=>{
 for(const [task,kind,source] of [['exam-line','line','A1:C5'],['exam-pie','pie','A6:B7']]){
  const s=initial(task);s.body.charts=[{title:'الدرجات',kind,source,labels:true}];
  assert.equal(grade(JSON.parse(JSON.stringify(s)),task).score,100);
  s.body.charts[0].source='A1:A2';assert.equal(grade(s,task).score,0);
 }
});
test('city research table requires five distinct listed cities with numeric populations',()=>{
 const s=initial('city-population-plan'),c=s.body.cells;
 ['جدة','مكة','الرياض','المدينة المنورة','أبها'].forEach((name,i)=>{
  c['A'+(i+2)]={raw:name};c['B'+(i+2)]={raw:String(10000+i)};
 });
 assert.equal(grade(s,'city-population-plan').score,100);
 c.A6.raw='مكة';assert.equal(grade(s,'city-population-plan').score,80);
});
