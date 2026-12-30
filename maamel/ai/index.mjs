import {snipWindow,selectionOverlay} from './window.mjs';
import {mount as mountWord} from '../word/index.mjs';
import {initial as initialWord,plain} from '../word/model.mjs';
import {lines,initial} from './model.mjs';
import {lineBitmap,signature} from './recognition.mjs';
export function mount(host,state,onChange){let s={...initial(),...state},active=false,start=null;const clipboard={text:''};const root=document.createElement('section');host.replaceChildren(root);root.dir='rtl';root.className='mx-snip';
 root.innerHTML=snipWindow;
 const $=q=>root.querySelector(q),c=$('canvas'),g=c.getContext('2d'),src=document.createElement('canvas');src.width=c.width;src.height=c.height;const k=src.getContext('2d'),stamps=lines.map(lineBitmap),bases=[44,98,152],sigs=stamps.map(signature);
 k.fillStyle='white';k.fillRect(0,0,620,220);stamps.forEach((b,i)=>k.drawImage(b,0,bases[i]));const status=m=>$('[role=status]').textContent=m;
 function ch(v){s=v;onChange(s);}function draw(r=s.rect){
  g.drawImage(src,0,0);if(r)selectionOverlay(g,r,620,220);
  $('.capture').classList.toggle('capturing',active);$('[data-new]').setAttribute('aria-pressed',String(active));
  $('[data-ocr]').disabled=!s.rect;$('[data-copy]').disabled=!s.recognized;
 }
 function pick(r){ch({...s,rect:r,recognized:''});active=false;start=null;$('output').textContent='';draw();status('القصاصة جاهزة لإجراءات النص.');}
 $('[data-new]').onclick=()=>{active=true;start=null;ch({...s,rect:null,recognized:''});draw();$('output').textContent='';status('اسحب لتحديد النص، أو اختر سطرًا من القائمة.');};$('select').onchange=e=>{if(e.target.value==='')return;const n=Number(e.target.value);pick([0,bases[n]/220,1,45/220]);e.target.value='';};
 const pos=e=>{const r=c.getBoundingClientRect();return [Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),Math.min(1,Math.max(0,(e.clientY-r.top)/r.height))];},rect=p=>[Math.min(start[0],p[0]),Math.min(start[1],p[1]),Math.abs(p[0]-start[0]),Math.abs(p[1]-start[1])];
 c.onpointerdown=e=>{if(active){start=pos(e);c.setPointerCapture(e.pointerId);}};c.onpointermove=e=>{if(start)draw(rect(pos(e)));};c.onpointerup=e=>{if(start)pick(rect(pos(e)));};
 $('[data-ocr]').onclick=()=>{if(!s.rect)return status('حدد منطقة في الصورة أولًا.');const [x,y,w,h]=s.rect.map((n,i)=>Math.round(n*(i%2?220:620)));let result=[];
 for(const top of bases){const a=Math.max(top,y),b=Math.min(top+45,y+h);if(b<=a||w<1)continue;const cut=document.createElement('canvas');cut.width=w;cut.height=b-a;cut.getContext('2d').drawImage(src,x,a,w,b-a,0,0,w,b-a);const sig=signature(cut),match=sigs.indexOf(sig);if(sig&&match>=0)result.push(lines[match]);}ch({...s,recognized:result.join('\n')});draw();$('output').textContent=s.recognized;status(result.length?'راجع النص المستخرج.':'لم يتم التعرف على سطر كامل. وسّع حدود القصاصة.');};
 $('[data-copy]').onclick=()=>{clipboard.text=s.recognized;status('نُسخ النص. افتح معالجة النصوص واختر لصق من الشريط الرئيسي.');};
 const open=document.createElement('button'),editor=document.createElement('section');
 open.textContent='فتح معالجة النصوص';root.append(open);host.append(editor);
 let cleanup=null;
 open.onclick=()=>{
  if(!cleanup){
   const word=s.word||initialWord();
   if(!s.word){
    const body=text=>({paragraphs:text.split('\n').map(line=>({runs:[{text:line}]}))});
    word.body=body(s.doc||'');
    if(s.saved){word.name='مستند المراجعة';word.files=[{name:word.name,folder:'docs',body:body(s.saved)}];}
   }
   cleanup=mountWord(editor,word,next=>{
    const file=next.files.find(f=>f.name===next.name&&(f.folder||'docs')===(next.folder||'docs'));
    const text=body=>body.paragraphs.map(plain).join('\n');
    ch({...s,word:next,doc:text(next.body),saved:file?text(file.body):''});
   },undefined,undefined,clipboard);
  }
  editor.scrollIntoView({block:'start'});editor.querySelector('[contenteditable=true]')?.focus();
 };
 $('output').textContent=s.recognized;draw();
 return ()=>cleanup?.();
}
