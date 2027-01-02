import {workshopGrade} from './password-workshop.mjs';
import {lessonExercises} from './lesson-exercises.mjs';
import {dataProjects} from './data-projects.mjs';
import {ninth} from './ninth.mjs';
import {eighthData} from './eighth-data.mjs';
import {sixthOrder} from './sixth-order.mjs';
import {fifthFirstReview} from './fifth-first-review.mjs';
import {fifthDevices} from './fifth-devices.mjs';
import {fifthHardware} from './fifth-hardware.mjs';
import {sixthTerm1} from './sixth-term1.mjs';
import {fifthFinal} from './fifth-final.mjs';
import {fifthProgramming} from './fifth-programming.mjs';
import {term1} from './term1.mjs';
import {term2} from './term2.mjs';
import {seventhTools} from "./seventh-tools.mjs";
import {eighthFilm} from "./eighth-film.mjs";
export const reviews=[...lessonExercises,...dataProjects,...ninth,...eighthData,...eighthFilm,...seventhTools,sixthOrder,...fifthFirstReview,...fifthDevices,...fifthHardware,...term1,...term2,...fifthProgramming,...fifthFinal,...sixthTerm1];
export const tasks=reviews.map(({id,title,page})=>({id,title,page,instructions:'اختر إجابة لكل سؤال. تُحسَب الدرجة من عدد الإجابات الصحيحة، ويمكنك مراجعة اختياراتك قبل التسليم.'}));
tasks.push({id:'phrase-workshop',page:280,title:'تركيب عبارات تدريبية وفحص الأمثلة',instructions:'ركّب خمس عبارات مختلفة من المفردات التدريبية فقط. اختر أربع كلمات مختلفة لكل عبارة، ثم حدّد نقطة ضعف كل مثال مطبوع. العبارات للتمرين وليست لحساب حقيقي.'});
export function initial(){return {answers:{}}}
export function grade(state,task){
 if(task==='phrase-workshop')return workshopGrade(state);
 const review=reviews.find(item=>item.id===task);
 if(!review)throw Error('التقويم غير موجود');
 const answers=state?.answers??{},missing=[],incorrect=[];
 for(const [index,q] of review.questions.entries()){
  if(!Number.isInteger(answers[index]))missing.push(index+1);
  else if(answers[index]!==q.correct)incorrect.push(index+1);
 }
 const count=review.questions.length;
 const score=Math.round(100*(count-missing.length-incorrect.length)/count);
 const notes=incorrect.map(number=>{
  const q=review.questions[number-1];
  return 'السؤال '+number+' · '+(q.explanation||('الإجابة الصحيحة «'+q.options[q.correct]+'»'));
 });
 if(missing.length)notes.unshift('أسئلة بلا إجابة: '+missing.join('، '));
 const feedback=notes.join('\n');
 return {score,feedback:feedback||'جميع الإجابات صحيحة.'};
}
