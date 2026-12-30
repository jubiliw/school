import assert from 'node:assert/strict';
import test from 'node:test';
import {grade,initial,destination,screen} from '../inventor/model.mjs';
import {startGlobals,pickerItems,pick} from '../inventor/variables.mjs';
test('picker loads the project list and stores only valid choices in the current run',()=>{
 const p=initial(),home=p.screens[0],target=screen('حبوب');
 const c={id:'picker',type:'picker',text:'Foods',items:[],listVariable:'foods',selectionVariable:'selected'};
 home.components.push(c);p.screens.push(target);p.variables=[{id:'foods',name:'Foods',value:['فواكه','حبوب']},{id:'selected',name:'selection',value:''}];
 p.rules.push({source:c.id,choice:'حبوب',target:target.id});
 const vars=startGlobals(p);assert.deepEqual(pickerItems(p,c,vars),['فواكه','حبوب']);assert.equal(pick(p,c,'حبوب',vars),true);
 assert.equal(destination(p,home.id,c.id,'حبوب'),target);assert.equal(vars.get('selected'),'حبوب');
 assert.equal(pick(p,c,'غير موجود',vars),false);assert.equal(startGlobals(p).get('selected'),'');
 assert.equal(grade(p,'food-variable').score,100);delete c.selectionVariable;assert.equal(grade(p,'food-variable').score,75);
});
test('form grading checks the components inside the same aligned row',()=>{
 const p=initial(),home=p.screens[0];home.components=[{id:'row',type:'horizontal',fill:true,alignX:'center',alignY:'center'},{type:'textbox',parent:'row'},{type:'label',parent:'row',text:'Name:'},{type:'button',parent:'row',text:'Save',bold:true}];
 assert.equal(grade(p,'name-row').score,100);delete home.components[2].parent;assert.equal(grade(p,'name-row').score,80);
});
test('sublist replaces the running list and preserves initial choices for the next run',()=>{
 const p=initial(),home=p.screens[0],target=screen('تفاصيل');
 const c={id:'food',type:'picker',listVariable:'items',sublists:[{choice:'الحبوب',items:['الشوفان','الأرز','الخبز']}]};
 p.variables=[{id:'items',value:['الحبوب','الفواكه']}];home.components.push(c);p.screens.push(target);
 p.rules.push({source:c.id,choice:'الخبز',target:target.id});
 const globals=startGlobals(p);
 assert.equal(destination(p,home.id,c.id,'الخبز',globals),null);
 assert.ok(pick(p,c,'الحبوب',globals));
 assert.equal(destination(p,home.id,c.id,'الخبز',globals),target);
 assert.deepEqual(pickerItems(p,c),['الحبوب','الفواكه']);
 assert.equal(grade(p,'grain-sublist').score,100);
});
