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
