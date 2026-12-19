export function localPath(path){
 return typeof path==='string'&&path.length<=140&&path.split('/').length<=5&&path.split('/').every(part=>part&&part!=='.'&&part!=='..'&&!['constructor','prototype','__proto__'].includes(part)&&!/[\\:<>"?*#%\x00-\x1f]/.test(part));
}
export function resolveFile(page,ref){
 if(typeof ref!=='string'||!ref||ref.startsWith('/')||ref.includes(':'))return '';
 const parts=page.split('/').slice(0,-1);
 for(const bit of ref.split('/')){if(bit==='.')continue;if(bit==='..'){if(!parts.length)return '';parts.pop();}else parts.push(bit);}
 const path=parts.join('/');return localPath(path)?path:'';
}
