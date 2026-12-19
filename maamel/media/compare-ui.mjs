import {bitmap24} from './bitmap.mjs';
import {el,button,field} from '../office-common/ui.mjs';
export function comparisonPanel(parent,read,update){
 const box=el('details'),summary=el('summary','حفظ الصورة بصيغتي BMP وJPEG'),input=el('input'),status=el('output'),info=el('div');
 input.type='file';input.accept='image/png,image/jpeg,image/webp';box.append(summary,field('اختر صورة من جهازك',input),info,status);parent.append(box);
 let ticket=0;
 function show(){const q=read()||{};info.replaceChildren();if(!q.width)return;info.append(el('p',q.width+' × '+q.height+' بكسل · BMP '+q.bmp+' بايت · JPEG '+q.jpg+' بايت'));
 for(const [key,label] of [['megapixels','عدد الميغابكسل'],['percent','نسبة انخفاض الحجم %']]){const n=el('input');n.type='number';n.step='any';n.value=q[key]??'';n.oninput=()=>update({...read(),[key]:n.value});info.append(field(label,n));}}
 input.onchange=async()=>{const f=input.files[0],id=++ticket;if(!f)return;const url=URL.createObjectURL(f);
 try{if(f.size>20000000)throw Error('اختر صورة أصغر من ٢٠ ميغابايت.');const img=new Image();img.src=url;await img.decode();if(img.width*img.height>16000000)throw Error('اختر صورة لا تتجاوز ١٦ ميغابكسل.');
 const canvas=el('canvas');canvas.width=img.width;canvas.height=img.height;const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,img.width,img.height);ctx.drawImage(img,0,0);const jpg=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.85));if(!jpg)throw Error('تعذر ترميز JPEG.');
 const bmp=new Blob([bitmap24(img.width,img.height,ctx.getImageData(0,0,img.width,img.height).data)],{type:'image/bmp'});if(id!==ticket||!box.isConnected)return;
 update({width:img.width,height:img.height,bmp:bmp.size,jpg:jpg.size});show();status.replaceChildren();
 for(const [ext,blob] of [['bmp',bmp],['jpg',jpg]])info.append(button('تنزيل '+ext.toUpperCase(),()=>{const a=el('a');a.href=URL.createObjectURL(blob);a.download=f.name.replace(/\.[^.]+$/,'')+'.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}));
 }catch(e){if(id===ticket)status.textContent=e.message;}finally{URL.revokeObjectURL(url);}};show();
}
