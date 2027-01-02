const blank=()=>({strokes:[],x:0,y:0});
export function drawingLayers(project){
 return project.layers||[{name:'الرسم',primary:true,visible:true}];
}
export function framesOf(project,layer){
 return layer.primary?project.frames:layer.frames;
}
export function addLayer(project){
 const layers=project.layers??=drawingLayers(project);
 if(layers.length>=8)return false;
 layers.push({name:'طبقة '+(layers.length+1),visible:true,frames:project.frames.map(blank)});
 return true;
}
export function insertFrame(project,index,copy){
 const layers=drawingLayers(project);
 if(project.frames.length>=60)return false;
 const next=layers.map(l=>copy?structuredClone(framesOf(project,l)[index]):blank());
 if(JSON.stringify(project).length+JSON.stringify(next).length>390000)return false;
 layers.forEach((l,i)=>framesOf(project,l).splice(index+1,0,next[i]));
 return true;
}
