export function assistantEvent(rule,input){
 if(rule?.action==='greet')return {name:String(input).trim(),message:(rule.greeting||'').replaceAll('{name}',()=>String(input).trim())};
 if(rule?.action!=='listen')return {};
 const normalize=t=>String(t||'').trim().toLowerCase().replace(/[?؟.!]+$/,'').trim();
 if(!normalize(input))return {};
 if(normalize(input)===normalize(rule.question))return {message:rule.answer||''};
 return rule.search?{query:String(input).trim()}:{};
}
export function speakLocal(message){
 const api=globalThis.speechSynthesis;if(!api||!message)return;
 const lang=/[\u0600-\u06ff]/.test(message)?'ar':'en',v=api.getVoices().find(v=>v.localService&&v.lang.startsWith(lang));
 if(v){const u=new SpeechSynthesisUtterance(message);u.voice=v;u.lang=v.lang;api.cancel();api.speak(u);}
}
