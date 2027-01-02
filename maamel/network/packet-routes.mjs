import {button,el} from '../office-common/ui.mjs';
import {result} from '../office-common/model.mjs';

const links=[['X','A',1],['X','B',2],['X','C',3],['A','B',4],['B','C',1],['A','D',2],['B','D',3],['C','F',4],['D','E',4],['E','F',4],['F','Y',2]];
const starts=['A','B','C'];
function neighbors(node){
 return links.flatMap(([a,b,delay])=>a===node?[[b,delay]]:b===node?[[a,delay]]:[]);
}
export function duration(path){
 if(!Array.isArray(path)||path.length>8||new Set(path).size!==path.length)return Infinity;
 let time=0;
 for(let i=1;i<path.length;i++){
  const link=neighbors(path[i-1]).find(([node])=>node===path[i]);
  if(!link)return Infinity;
  time+=link[1];
 }
 return time;
}
function fastest(path){
 if(path.at(-1)==='Y')return duration(path);
 return Math.min(...neighbors(path.at(-1)).filter(([node])=>!path.includes(node)).map(([node])=>fastest([...path,node])));
}
export function routeGrade(paths){
 return result(starts.map((start,index)=>{
  const path=paths?.[index];
  const ok=Array.isArray(path)&&path[0]==='X'&&path[1]===start&&path.at(-1)==='Y'&&duration(path)===fastest(['X',start]);
  return [ok,'أقصر زمن للحزمة '+(index+1)];
 }));
}
export function routePanel(state,change){
 const box=el('details'),body=el('div');box.open=!!state.routeTask;
 box.append(el('summary','مسارات الحزم وزمن الوصول'),el('p','اختر الوصلة التالية لكل حزمة. الوصلات المشغولة في شبكة الكتاب هي B–E وC–E وD–Y.'),body);
 const paths=state.packetRoutes??=starts.map(start=>['X',start]);
 function save(){change(structuredClone(state));draw();}
 function draw(){
  body.replaceChildren();
  for(const [index,path] of paths.entries()){
   const row=el('fieldset'),last=path.at(-1);
   row.append(el('legend','الحزمة '+(index+1)),el('p',path.join(' → ')+' · '+duration(path)+' مللي ثانية'));
   if(last!=='Y')for(const [node,cost] of neighbors(last)){
    if(!path.includes(node))row.append(button(node+' (+'+cost+')',()=>{path.push(node);save();}));
   }
   if(path.length>2)row.append(button('تراجع خطوة',()=>{path.pop();save();}));
   body.append(row);
  }
  if(paths.every(path=>path.at(-1)==='Y')){
   const times=paths.map(duration);
   for(const time of [...new Set(times)].sort((a,b)=>a-b)){
    const ids=times.flatMap((v,i)=>v===time?[i+1]:[]);
    body.append(el('p','الوصول عند '+time+' مللي ثانية · الحزم '+ids.join('، ')));
   }
  }
 }
 draw();return box;
}
