import test from 'node:test';import assert from 'node:assert/strict';
import {draft,initial,accounts,deliver} from './model.mjs';
test('delivery preserves blind-copy privacy across all simulated mailboxes',()=>{
 const s=initial(),d={...draft(),subject:'مشروع',to:accounts[1],cc:accounts[2],bcc:accounts[5]};
 deliver(s,d,'one');assert.equal(s.mail.length,4);assert.deepEqual(s.mail[0].bcc,[accounts[5]]);for(const m of s.mail.slice(1))assert.equal(m.bcc,undefined);
 s.account=accounts[1];deliver(s,{...draft(),parent:'one',to:accounts[0],subject:'رد'},'two');assert.ok(s.mail.some(m=>m.owner===accounts[0]&&m.folder==='الوارد'&&m.parent==='one'));
});
test('invalid or external addresses never enter the local mailbox',()=>{const s=initial();assert.throws(()=>deliver(s,{...draft(),to:'external@example.org',subject:'رسالة'},'one'));assert.equal(s.mail.length,0);});
test('local contact lists deliver a blind-only announcement without exposing recipients',async()=>{
 const {includeList,grade}=await import('./model.mjs'),s=initial(),who=s.account;
 const contacts=s.contacts[who]=[{address:accounts[1],list:'العائلة'},{address:accounts[2],list:'الأصدقاء'}];
 const d={...draft(),subject:'مواعيد المشروع',body:'ندعوكم لعرض الروبوت'};
 for(const list of ['العائلة','العائلة','الأصدقاء'])includeList(d,contacts,list);
 deliver(s,d,'announcement');
 assert.equal(s.mail.length,3);
 assert.deepEqual(s.mail[0].bcc,[accounts[1],accounts[2]]);
 for(const m of s.mail.slice(1)){assert.deepEqual(m.to,[]);assert.deepEqual(m.cc,[]);assert.equal(m.bcc,undefined);}
 assert.equal(grade(s,'robot-dates').score,40);
});
