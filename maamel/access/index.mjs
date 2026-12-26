import {initial} from './model.mjs';
export function mount(host,input,change){
 const frame=document.createElement('iframe');
 frame.title='معمل قواعد البيانات';frame.setAttribute('sandbox','allow-scripts allow-downloads allow-modals');
 frame.style.cssText='width:100%;height:82vh;min-height:480px;border:0';
 const channel=new MessageChannel();
 const state=structuredClone(input||initial());
 channel.port1.onmessage=({data})=>{
  if(data&&typeof data.name==='string'&&Array.isArray(data.tables)&&Array.isArray(data.forms)&&Array.isArray(data.relationships))change(data);
 };
 frame.onload=()=>frame.contentWindow.postMessage({type:'maamel-access-init',state},'*',[channel.port2]);
 frame.src='/access/frame.html';host.replaceChildren(frame);
 return ()=>{frame.onload=null;channel.port1.close();frame.remove();};
}
