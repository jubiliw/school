import assert from 'node:assert/strict';
import test from 'node:test';
import {initial,grade} from '../word/model.mjs';
test('capitalization and paragraph direction belong to the edited text',()=>{
 const s=initial('english-capitals');s.body.paragraphs=['Hello Mom','Hello Dad'].map(text=>({runs:[{text}]}));assert.equal(grade(s,'english-capitals').score,100);
 s.body.paragraphs[1].runs[0].text='Hello dad';assert.equal(grade(s,'english-capitals').score,50);
 s.body.paragraphs=[{dir:'ltr',runs:[{text:'hello'}]}];assert.equal(grade(s,'english-direction').score,100);s.body.paragraphs[0].dir='rtl';assert.equal(grade(s,'english-direction').score,50);
});
test('climate formatting checks the requested ranges, latest saved body and unaffected text',()=>{
 const s=initial('climate-article');s.body=structuredClone(s.files[0].body);s.name=s.files[0].name;
 const [title,first,second,last]=s.body.paragraphs;
 Object.assign(title.runs[0],{bold:true,italic:true,underline:true,highlight:'#ffff00',size:16,font:'Arial'});
 first.runs=['يسهم ','الاحتباس الحراري',' في ارتفاع درجات الحرارة. ','نراقب أثر هذا التغير في مدينتنا.'].map((text,i)=>({text,bold:i===1,underline:i===3,color:'#0000ff',font:'Arial',size:14}));
 for(const p of [second,last])Object.assign(p.runs[0],{color:'#005533',font:'Arial',size:14,italic:p===last});
 s.files[0].body=structuredClone(s.body);assert.equal(grade(s,'climate-article').score,100);
 first.runs[1].bold=false;assert.ok(grade(s,'climate-article').score<100);assert.match(grade(s,'climate-article').feedback,/حفظ/);
});
