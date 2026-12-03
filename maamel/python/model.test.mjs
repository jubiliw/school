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
