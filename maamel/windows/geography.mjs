import {geographyArchives} from './geography-archives.mjs';
export const continents=['آسيا','أفريقيا','أوروبا','أمريكا الشمالية','أمريكا الجنوبية','أستراليا','القطب الجنوبي'];
export const countries=['المملكة العربية السعودية','الإمارات العربية المتحدة','أوزبكستان','نيبال'];
export function geographyNodes(){
 const folder=(id,parent,name)=>({kind:'folder',id,parent,name});
 return [folder('continent-source','docs','G7.S1.1.2_Continents'),folder('continents','docs','قارات العالم'),
  ...continents.map((name,i)=>folder('continent-'+i,'continents',name)),...countries.map((name,i)=>folder('country-'+i,'continent-0',name)),
  ...geographyArchives.map((entries,i)=>({id:'geo-archive-'+i,kind:'archive',name:entries[0].name+'.zip',parent:'continent-source',entries:structuredClone(entries)}))];
}
export function pngDimensions(asset){
 if(typeof asset!=='string'||!asset.startsWith('data:image/png;base64,iVBORw0KGgo')||asset.length<54)return null;
 try{const bytes=Uint8Array.from(atob(asset.slice(22,54)),c=>c.charCodeAt(0));const header=new DataView(bytes.buffer);return [header.getUint32(16),header.getUint32(20)];}catch{return null;}
}
export function geographyChecks(s,add){
 const files=s.nodes,collection=files.find(n=>n.parent==='continent-0'&&n.kind==='folder'&&n.name==='أربع دول آسيوية');
 add('اختصار مجلد التدريب على سطح المكتب',files.some(n=>n.parent==='desktop'&&n.kind==='shortcut'&&n.target==='continent-source'));
 continents.forEach((name,i)=>add('خريطة '+name,files.some(n=>n.parent==='continent-'+i&&n.extractedFrom==='map-'+i&&n.name!=='Map_'+(i+1)+'.png'&&n.name.toLowerCase().endsWith('.png'))));
 add('إزالة مجلد الخرائط بعد التنظيم',files.some(n=>n.extractedFrom==='maps-root'&&n.parent==='bin'&&!files.some(child=>child.parent===n.id))||(!files.some(n=>n.extractedFrom==='maps-root')&&continents.every((_,i)=>files.some(n=>n.extractedFrom==='map-'+i))));
 add('استخراج الأعلام إلى مجموعة داخل آسيا',collection&&countries.every((_,i)=>files.some(n=>n.parent===collection.id&&n.extractedFrom==='flag-'+i)));
 add('عرض أبعاد الصور',collection&&s.columnsFolder===collection.id&&['width','height'].every(k=>s.columns?.includes(k)));
 countries.forEach((name,i)=>{
  const id='flag-'+i,file=collection&&files.find(n=>n.parent===collection.id&&n.extractedFrom===id),dims=pngDimensions(file?.asset);
  add('قياسات علم '+name,dims&&dims.every((v,j)=>Number(s.flagSizes?.[id]?.[j])===v));
 });
 countries.forEach((name,i)=>add('نسخة علم '+name,files.some(n=>n.parent==='country-'+i&&n.extractedFrom==='flag-'+i)));
}
