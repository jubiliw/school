// Keep rotation history per object so two images on a slide can be edited independently.
export function rotationHistory(){
 const histories=new WeakMap();
 function record(image,before){
  if(image.kind!=='image'||before===image.angle)return;
  const values=histories.get(image)||[];
  values.push(before);
  if(values.length>32)values.shift();
  histories.set(image,values);
 }
 function undo(image){
  const values=histories.get(image);
  if(!values?.length)return false;
  image.restoredRotation={from:image.angle,to:values.pop()};
  image.angle=image.restoredRotation.to;
  return true;
 }
 return {record,undo,available:image=>Boolean(histories.get(image)?.length)};
}
