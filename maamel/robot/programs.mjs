export function projectOnly(state){
 const {programs,lastOpened,...project}=state;
 return structuredClone(project);
}
export function saveProgram(state){
 const title=state.title.trim();
 if(!title)throw Error('اكتب اسمًا للبرنامج.');
 const copy={...projectOnly(state),title};
 const programs=[...(state.programs||[])];
 const index=programs.findIndex(p=>p.title===title);
 if(index<0)programs.push(copy);else programs[index]=copy;
 if(programs.length>12||new Blob([JSON.stringify({...state,programs})]).size>380000)throw Error('تجاوزت مساحة البرامج المتاحة. احفظ نسخة إلى الجهاز.');
 return programs;
}
export function openProgram(state,title){
 const saved=state.programs?.find(p=>p.title===title);
 if(!saved)return null;
 return {...projectOnly(saved),programs:state.programs,lastOpened:title};
}
