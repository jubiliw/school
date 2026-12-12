import test from 'node:test';
import assert from 'node:assert/strict';
import {initial,screen,grade} from '../inventor/model.mjs';
test('quiz grading follows the student routes and requires exactly one correct answer per question',()=>{
 const p=initial(),home=p.screens[0],right=screen('Correct Answer'),retry=screen('Try again');
 const questions=['الشاشات','المكونات','القوائم'].map(name=>screen(name));p.screens.push(...questions,right,retry);
 function link(q,text,to){const id=crypto.randomUUID();q.components.push({id,text,type:'button'});p.rules.push({source:id,choice:'',target:to.id});}
 link(home,'Start the Quiz',questions[0]);link(retry,'إعادة',home);
 for(const q of questions){q.components.push({type:'label',text:q.name});link(q,'أ',right);link(q,'ب',retry);link(q,'ج',retry);link(right,q.name,q);}
 assert.equal(grade(p,'quiz').score,100);
 p.rules.pop();assert.ok(grade(p,'quiz').score<100);
});
