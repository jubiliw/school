import test from 'node:test';
import assert from 'node:assert/strict';
import {grade,initial,page,publish,safeLink,tasks} from './model.mjs';
test('empty site earns no points in every mapped activity',()=>{for(const t of tasks)assert.equal(grade(initial(),t.id).score,0);});
test('published student work retains its own pages until republished',()=>{
 const s=initial();s.name='اهتماماتي';s.pages.push(page('second','هوايتي'));
 for(const p of s.pages)p.blocks.push({kind:'text',value:'وصف النشاط'});
 s.pages[1].blocks.push({kind:'image',value:'data:image/jpeg;base64,YQ=='});
 assert.equal(grade(s,'personal-site').score,0);publish(s);
 s.pages.pop();assert.equal(grade(s,'personal-site').score,100);
 publish(s);assert.ok(grade(s,'personal-site').score<100);
});
test('footer supports HTTPS links',()=>{assert.equal(safeLink('javascript:void(0)'),'');assert.equal(safeLink('https://example.org'),'https://example.org/');});
