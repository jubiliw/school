import {projectCopy} from './pdf.mjs';

export function diagramXML(state){
 const project=projectCopy(state);
 const doc=document.implementation.createDocument(null,'maamel-diagram');
 const root=doc.documentElement;root.setAttribute('version','1');root.setAttribute('name',project.name);
 function append(tag,items){
  for(const item of items){
   const node=doc.createElement(tag);
   for(const [name,value] of Object.entries(item))node.setAttribute(name,String(value));
   root.appendChild(node);
  }
 }
 append('shape',project.nodes);append('connector',project.edges);
 return new XMLSerializer().serializeToString(doc);
}
export function parseDiagramXML(source){
 const doc=new DOMParser().parseFromString(source,'application/xml'),root=doc.documentElement;
 if(doc.doctype||root.tagName!=='maamel-diagram'||root.getAttribute('version')!=='1')throw Error('اختر ملف مخطط XML صادرًا من معامل.');
 const nodes=[],edges=[];
 for(const item of root.children){
  const values=Object.fromEntries(Array.from(item.attributes,a=>[a.name,a.value]));
  if(item.tagName==='shape')nodes.push({...values,x:Number(values.x),y:Number(values.y),size:Number(values.size),bold:values.bold==='true'});
  else if(item.tagName==='connector')edges.push(values);
  else throw Error('عنصر مخطط غير معروف.');
 }
 return projectCopy({name:root.getAttribute('name'),nodes,edges});
}
