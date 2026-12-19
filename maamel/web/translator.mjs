import {translate} from './search-tools.mjs';

export const translatorURL='https://www.bing.com/translator';
export function translatorResult(draft={}){
 const text=String(draft.text??'').trim();
 const detected=/[\u0600-\u06ff]/.test(text)?'ar':'en';
 const source=draft.source==='auto'||!draft.source?detected:draft.source;
 if(source===(draft.target??'en'))return text;
 if(source!==detected)return null;
 return translate(text);
}

export function drawTranslator(host,draft,change){
 const heading=document.createElement('h3');heading.textContent='المترجم التدريبي';
 const langs={auto:'كشف تلقائي',ar:'العربية',en:'الإنجليزية'};
 const selector=(title,keys,value,update)=>{
  const label=document.createElement('label'),select=document.createElement('select');label.append(title,select);
  for(const key of keys)select.add(new Option(langs[key],key));
  select.value=value;select.onchange=()=>update(select.value);
  return label;
 };
 const text=document.createElement('textarea'),output=document.createElement('output');
 text.dir='auto';text.maxLength=400;text.rows=3;text.value=draft.text??'';text.setAttribute('aria-label','النص المراد ترجمته');
 output.dir='auto';output.setAttribute('aria-live','polite');
 function update(values){
  Object.assign(draft,values);change({...draft});show();
 }
 function show(){
  output.textContent=draft.text?.trim()?translatorResult(draft)??'لم تُدرج هذه العبارة في قاموس المعمل.':'';
 }
 const source=selector('من ',['auto','ar','en'],draft.source??'auto',source=>update({source}));
 const target=selector('إلى ',['ar','en'],draft.target??'en',target=>update({target}));
 text.oninput=()=>update({text:text.value});
 host.append(heading,source,target,text,output);show();
}
