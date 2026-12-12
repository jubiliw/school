import {evaluate} from '../sheets/model.mjs';

export const vocabulary = [
 ['طعام','food'], ['رقم','number'], ['نص','text'], ['صورة','image'], ['إنترنت','internet']
];
export const exercises = ['7*3-5*2','12/20+8*2','(15*5)+(2/10)','(5*2+6)*2/1'];

export function calculate(query) {
 const expression = query.trim().replaceAll('×','*').replaceAll('÷','/');
 if (!expression || expression.length > 180 || !/^[\d٠-٩٫.()*/+\s-]+$/.test(expression)) return null;
 const result = evaluate({A1:{raw:'='+expression}},'A1');
 return Number.isFinite(result) ? result : null;
}

export function translate(query) {
 const normalize = value => value.trim().toLowerCase().replace(/[أإآ]/g,'ا');
 for (const [arabic,english] of [...vocabulary,['المخدرات طريق إلى الموت','Drugs are the way to death.']]) {
  if (normalize(query) === normalize(arabic)) return english;
  if (normalize(query) === english) return arabic;
 }
 return null;
}
