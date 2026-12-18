import test from 'node:test';
import assert from 'node:assert/strict';
import {initial,grade,evaluate} from './model.mjs';
test('Excel precedence supports percentages, powers and chained exponents',()=>{
 for(const [raw,n] of [['=2^3^2',64],['=-2^2',4],['=2^-2',.25],['=10*25%',2.5],['=(4+3)^2*6/(5-2)-8',90]])assert.equal(evaluate({A1:{raw}},'A1'),n);
});
test('preorder grading requires totals that recalculate for each product',()=>{
 const id='preorder-tax',s=initial(id),c=s.body.cells;
 for(let r=4;r<=9;r++)c['E'+r]={raw:'=B'+r+'*(C'+r+'-D'+r+')*(1+15%)'};
 c.E10={raw:'=SUM(E4:E9)'};assert.equal(grade(s,id).score,100);
 c.E4={raw:String(evaluate(c,'E4'))};assert(grade(s,id).score<100);
});
test('source chart includes seven products below its heading',async()=>{
 const {chartData}=await import('./charts.mjs');
 const s=initial('shopping-doughnut'),data=chartData(s.body.cells,'A1:B9');
 assert.equal(data.labels.length,7);assert.deepEqual(data.series[0].points,[.01,.05,.11,.10,.21,.44,.08]);
 s.body.charts=[{kind:'doughnut',source:'A1:B9',labels:true}];assert.equal(grade(s,'shopping-doughnut').score,100);
});
test('selection print excludes cells outside range and evaluates formulas',async()=>{
 const {printRange}=await import('./printing.mjs');
 const c={A1:{raw:'خارج التحديد'},B2:{raw:'12'},C2:{raw:'=B2*2'}};
 assert.deepEqual(printRange(c,['B2','C2'])[0].map(i=>i.value),[12,24]);
});
test('ruler measurements and area formulas are graded independently',()=>{
 const s=initial('shape-areas'),c=s.body.cells;
 [[4,3],[4.8,2.8],[4.5,2.4]].forEach(([w,h],i)=>{const r=i+2;c['B'+r]={raw:String(w)};c['C'+r]={raw:String(h)};c['D'+r]={raw:'=B'+r+'*C'+r+(i===0?'/2':'')};});
 assert.equal(grade(s,'shape-areas').score,100);
 c.D2={raw:'6'};assert.equal(grade(s,'shape-areas').score,83);
});
test('record sort preserves fields; clearing a section filter restores rows',async()=>{
 const {sortRecords,rowVisible}=await import('./table.mjs'),s=initial('sort-roster');
 sortRecords(s.body,'A',true);assert.equal(grade(s,'sort-roster').score,100);
 s.body.table.filters.D='2';assert.equal(grade(s,'filter-section').score,100);
 delete s.body.table.filters.D;assert([2,3,4,5,6,7].every(r=>rowVisible(s.body,r)));
});
test('grade-seven text functions preserve case and count spaces',()=>{
 const s=initial('name-length'),c=s.body.cells;
 Object.assign(c,{B4:{raw:'Ali'},C4:{raw:'عامر'},D4:{raw:'=CONCAT(B4," ",C4)'},E4:{raw:'=LEN(D4)'}});
 assert.equal(evaluate(c,'D4'),'Ali عامر');assert.equal(evaluate(c,'E4'),8);assert.equal(grade(s,'name-length').score,100);
 c.D4.raw='Ali عامر';assert.ok(grade(s,'name-length').score<100);
});
test('dates are numeric and argument-free',()=>{
 const s=initial('clock-cells'),c=s.body.cells;Object.assign(c,{A1:{raw:'=TODAY()'},A2:{raw:'=NOW()'}});
 const date=evaluate(c,'A1'),now=evaluate(c,'A2');assert.ok(Number.isInteger(date)&&now>=date&&now<date+1);assert.equal(grade(s,'clock-cells').score,100);c.A2.raw='=NOW(2)';assert.equal(evaluate(c,'A2'),'#VALUE!');
});
test('career project checks payroll data, numeric summaries and formats',()=>{
 const s=initial('career-research'),c=s.body.cells;
 assert.equal(grade(s,'career-research').score,0);
 c.A1={raw:'=NOW()',numberStyle:'datetime'};
 for(const r of [4,5]){
  for(const k of ['A','B','C','D','E'])c[k+r]={raw:k+r};
  c['F'+r]={raw:String(r*1000),numberStyle:'sar'};c['G'+r]={raw:'=CONCAT(D'+r+',", ",E'+r+')'};
 }
 c.F6={raw:'=AVERAGE(F4:F5)'};c.F7={raw:'=COUNT(F5)'};
 assert.equal(grade(s,'career-research').score,100);delete c.F6;assert.ok(grade(s,'career-research').score<100);
});
test('IF selects only its matching branch, including at the threshold',()=>{
 const s=initial('grocery-if'),c=s.body.cells;
 for(let i=4;i<=9;i++)c['E'+i]={raw:'=IF(D'+i+'>5;"مكلفة";"رخيصة")'};
 assert.equal(grade(s,'grocery-if').score,100);
 c.H3={raw:'=IF(4<=5,IF(1<>2,4,8),1/0)'};assert.equal(evaluate(c,'H3'),4);
});
test('source worksheets recalculate survey shares and preserve leading zeroes in dates',async()=>{
 const {copyFormula,fillDown,shiftSheet}=await import('./structure.mjs');
 const votes=initial('subject-votes'),v=votes.body.cells;
 v.H3={raw:'=SUM(B3:F3)'};
 [192,100,52,178,100].forEach((n,i)=>{
  const col='BCDEF'[i];v[col+'3']={raw:String(n)};
  v[col+'4']={raw:copyFormula('=B3/$H$3',i,0),numberStyle:'percent'};
 });
 assert.equal(grade(votes,'subject-votes').score,100);
 assert.equal(copyFormula('=CONCAT("B2",B$2,$C4,$D$6)',1,3),'=CONCAT("B2",C$2,$C7,$D$6)');
 assert.equal(shiftSheet(votes.body,'row',2,true).cells.B5.raw,'=B4/$H$4');
 const dates=initial('date-parts'),d=dates.body.cells;
 d.B2={raw:'=LEFT(A2,2)'};d.C2={raw:'=MID(A2,4,2)'};d.D2={raw:'=RIGHT(A2,2)'};
 dates.body.cells=fillDown(d,'B2','D10');assert.equal(grade(dates,'date-parts').score,100);
 dates.body.cells.B2={raw:'13'};assert(grade(dates,'date-parts').score<100);
 assert.equal(evaluate({A1:{raw:'=SUBSTITUTE("a-a-a","a","b",2)'}},'A1'),'a-b-a');
});
test('pie labels and totals may come from nonadjacent rows and respond to edits',async()=>{
 const {chartData}=await import('./charts.mjs'),c={B7:{raw:'الأول'},C7:{raw:'الثاني'},B10:{raw:'2'},C10:{raw:'=B10+4'}};
 const first=chartData(c,'B7:C7,B10:C10');assert.deepEqual(first.labels,['الأول','الثاني']);assert.deepEqual(first.series[0].points,[2,6]);
 c.B10.raw='6';assert.deepEqual(chartData(c,'B7:C7;B10:C10').series[0].points,[6,10]);
 assert.throws(()=>chartData(c,'B7:C7,B10:D10'));
});
test('annual and three-month climate comparisons track different ranges',()=>{
 const s=initial('climate-if'),cells=s.body.cells;
 cells.B8={raw:'=IF(O5>O6,B5,B6)'};
 cells.B9={raw:'=IF(AVERAGE(H5:J5)>AVERAGE(H6:J6),B5,B6)'};
 assert.equal(grade(s,'climate-if').score,100);
 cells.B9={...cells.B8};assert.equal(grade(s,'climate-if').score,50);
});
