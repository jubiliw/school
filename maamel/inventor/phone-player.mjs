import {el,button,field} from '../office-common/ui.mjs';
import {startGlobals,pick} from './variables.mjs';
import {destination} from './model.mjs';
import {assistantEvent,speakLocal} from './assistant.mjs';
import {phoneView} from './phone-view.mjs';

export function playPhone(host,p,transition){
 const body=el('section'),msg=el('output'),history=[],inputs={},captions=new Map(),globals=startGlobals(p);
 let running=p.screens[0].id,recognition=null;
 host.replaceChildren(body,msg);
 function go(id){if(id!==running){history.push(running);running=id;draw();}}
 function stopListening(){if(recognition){recognition.onresult=null;recognition.onend=null;recognition.onerror=null;recognition.abort();recognition=null;}}
 function draw(){
  stopListening();body.replaceChildren();
  const scr=p.screens.find(q=>q.id===running);
  function fire(widget,choice=''){
   const target=destination(p,scr.id,widget.id,choice,globals);
   if(widget.type==='picker'&&!pick(p,widget,choice,globals))return;
   const rule=p.rules.find(r=>r.source===widget.id&&r.choice===choice);
   function respond(value){const out=assistantEvent(rule,value);
    if(typeof globals.get(rule.variable)==='string')globals.set(rule.variable,String(value).trim());
    if(rule.action==='greet'&&rule.caption)captions.set(rule.caption,rule.prompt||'');
    draw();msg.replaceChildren();if(out.message){msg.textContent=out.message;speakLocal(out.message);}else if(out.query){const a=el('a','بحث عن '+out.query);a.href='https://www.google.com/search?q='+encodeURIComponent(out.query);if(transition)a.target='_blank';a.rel='noreferrer noopener';msg.append(a);}}
   if(rule?.action==='greet'){respond(inputs[rule.input]||'');return;}
   if(rule?.action==='listen'){
    stopListening();msg.replaceChildren();const entry=el('input');msg.append(field('عبارة الاختبار',entry),button('اختبار العبارة',()=>{stopListening();respond(entry.value);}));
    const Engine=globalThis.SpeechRecognition||globalThis.webkitSpeechRecognition;
    if(Engine&&'processLocally' in Engine.prototype){
     const mic=button('استخدام ميكروفون الجهاز',()=>{stopListening();try{const rec=new Engine();recognition=rec;rec.processLocally=true;rec.lang=/[؀-ۿ]/.test(rule.question)?'ar-SA':'en-US';rec.onresult=e=>respond(e.results[0][0].transcript);rec.onerror=()=>{msg.append(el('p','تعذر التعرف المحلي. اكتب عبارة الاختبار.'));};rec.onend=()=>{recognition=null;};rec.start();}catch{msg.append(el('p','تعذر تشغيل الميكروفون المحلي'));}});msg.append(mic);
    }return;
   }
   if(!target&&widget.type==='picker'){draw();return;}
   if(target){
    transition?.({from:scr.id,source:widget.id,choice,to:target.id});go(target.id);
   }}
  body.append(phoneView(scr,{project:p,globals,inputs,captions,fire}));
   if(globals.size){
    const snapshot=el('details');snapshot.append(el('summary','قيم المتغيرات أثناء التشغيل'));
    for(const variable of p.variables||[]){
     const value=globals.get(variable.id);snapshot.append(el('p',variable.name+' = '+JSON.stringify(value)));
    }
    body.append(snapshot);
   }
   if(history.length)body.append(button('رجوع',()=>{running=history.pop();draw();}));}
 draw();
 return ()=>{stopListening();globalThis.speechSynthesis?.cancel();};
}
