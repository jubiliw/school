import test from 'node:test';
import assert from 'node:assert/strict';
import {displayLayout,readLayout} from '../word/paragraph-layout.mjs';
import {grade as wordGrade} from '../word/model.mjs';
import {grade as slidesGrade} from '../slides/model.mjs';
import {initial,apply,grade} from '../windows/model.mjs';
import {exercises} from '../windows/exercises.mjs';

test('hanging distance, side indents and paragraph spacing survive serialization',()=>{
 const n={style:{},dataset:{}};
 displayLayout(n,{special:'hanging',amount:.75,start:2,end:1,before:4,after:8,lines:1.5});
 assert.equal(n.style.textIndent,'-0.75cm');
 assert.equal(n.style.marginInlineStart,'2cm');
 assert.equal(n.style.marginTop,'4pt');
 const p={runs:[{text:'فقرة تمتد على عدة أسطر.'}],layout:readLayout(n)};
 assert.equal(wordGrade({body:{paragraphs:[p]}},'hanging-paragraph').score,100);
 displayLayout(n,{...p.layout,special:'none'});
 assert.equal(n.style.paddingInlineStart,'');
 p.layout=readLayout(n);
 assert.equal(wordGrade({body:{paragraphs:[p]}},'hanging-paragraph').score,50);
});
test('paragraph edge grade distinguishes a box, a single rule, and two double rules',()=>{
 const p={runs:[{text:'فقرة'}]},state={body:{paragraphs:[p]}};
 const score=()=>wordGrade(state,'custom-paragraph-edges').score;
 p.borderStyles={Top:{style:'double'},Bottom:{style:'solid'}};
 assert.equal(score(),50);
 p.borderStyles.Bottom.style='double';assert.equal(score(),100);
 p.borderStyles.Left={style:'double'};assert.equal(score(),0);
});
test('comparison checks separate named slides with dates in either numeral system',()=>{
 const one={title:'لينكس',text:'بدأ عام ١٩٩١. مزايا وعيوب.'},two={title:'ويندوز',text:'عام 1985. مزايا وعيوب.'};
 const score=(slides)=>slidesGrade({body:{slides}},'compare-operating-systems').score;
 assert.equal(score([one,one]),0);assert.equal(score([one,two]),100);
 assert.equal(score([one,{...two,text:'مقارنة بلا تاريخ'}]),50);
});
test('choice activities grade the saved choice and allow correction',()=>{
 for(const id of ['uninstall','eject']){
  const [q]=exercises[id];
  let s=apply(initial(id),{type:'answer',question:q.id,value:q.options[0]});
  assert.equal(grade(s,id).score,0);
  s=apply(s,{type:'answer',question:q.id,value:q.answer});
  assert.equal(grade(JSON.parse(JSON.stringify(s)),id).score,100);
 }
});
test('double underline grades the decoration color independently of font color',()=>{
 const run={text:'تجربة',color:'#800000',underline:true,underlineStyle:'double'};
 const score=()=>wordGrade({body:{paragraphs:[{runs:[run]}]}},'colored-underline').score;
 assert.equal(score(),50);
 for(const color of ['rgb(128, 0, 0)','#990000']){run.underlineColor=color;assert.equal(score(),100);}
 run.underlineStyle='solid';assert.equal(score(),0);
});
import {documentText} from '../word/text-export.mjs';
import {validPageBorder,paintPageBorder} from '../word/page-border.mjs';
test('decorative border survives reload, can be removed, and rejects unknown patterns',()=>{
 const node={style:{}},border={color:'#407055',width:6,pattern:'diamonds'};
 assert.ok(validPageBorder(border));paintPageBorder(node,JSON.parse(JSON.stringify(border)));
 assert.match(node.style.borderImage,/round/);paintPageBorder(node,null);assert.equal(node.style.borderImage,'');
 assert.ok(!validPageBorder({...border,pattern:'unknown'}));
});
test('plain text export preserves Arabic, explicit breaks and tab-separated table cells',()=>{
 const p=text=>({runs:[{text}]});
 const body={page:{header:'تمرين'},paragraphs:[{runs:[{text:'أ'},{kind:'break'},{text:'ب'}]},{type:'table',rows:[[{blocks:[p('س')]},{blocks:[p('ص')]}]]}]};
 assert.equal(documentText(body),'تمرين\nأ\nب\nس\tص');
});
test('Green Riyadh grade inspects each body paragraph separately',()=>{
 const paragraph=()=>({runs:[{text:'نص الفقرة'}],fill:'#dbefcc',border:true});
 const paragraphs=[{runs:[{text:'مشروع الرياض الخضراء'}],align:'center',fill:'#ef8023'},paragraph(),paragraph(),paragraph()];
 const score=()=>wordGrade({body:{paragraphs}},'green-riyadh-format').score;
 assert.equal(score(),100);paragraphs[3].fill='#ffffff';assert.equal(score(),75);
});
test('merged envelopes need a matching saved size and one personalized page per recipient',()=>{
 const p=text=>({align:'center',runs:[{text}]});
 const state={body:{page:{envelope:'DL'},mailings:{fields:['الاسم الأول','اسم العائلة'],rows:[['س','أ'],['ص','ب']]},paragraphs:[p('«الاسم الأول» «اسم العائلة»')]},files:[]};
 const score=()=>wordGrade(state,'group-envelopes').score;
 assert.equal(score(),75);state.files.push({body:{page:{envelope:'DL'},paragraphs:[p('س أ'),{...p('ص ب'),newPage:true}]}});
 assert.equal(score(),100);state.files[0].body.page.envelope='C5';assert.equal(score(),75);
});
