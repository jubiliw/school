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

test('footer layout is published while teacher notes stay out of the site',()=>{
 const s=initial();s.name='مشروعي';s.footer='https://example.org';
 s.footerIcon={label:'منصة تعليمية',position:'center',size:40};s.footerReason='اخترتها لمشاركة أعمال المجموعة';
 publish(s);s.footerIcon.size=52;
 assert.equal(s.published.footerIcon.size,40);assert.equal(s.published.footerReason,undefined);
 assert.equal(grade(s,'social-footer').score,100);
 s.footer='';publish(s);assert.ok(grade(s,'social-footer').score<100);
});
