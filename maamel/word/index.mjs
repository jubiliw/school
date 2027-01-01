import {surveyPanel} from './format-survey.mjs';
import {practicePanel} from './practice-panel.mjs';
import {taskId} from '../office-common/model.mjs';
import {envelopeSize} from './mail-merge.mjs';
import {documentText} from './text-export.mjs';
import {paintPageBorder,pageBorderDialog} from './page-border.mjs';
import {applyEdges,readEdges,editBorders} from './paragraph-borders.mjs';
import {displayLayout,readLayout,editLayout} from './paragraph-layout.mjs';
import {sheetGroups,pageNumbers} from './print-pages.mjs';
import {pictureEffects,examine} from './inspection.mjs';
import {spaceSelection,formatSelection,visionSpacing} from './advanced-text.mjs';
import {editBackground} from './background.mjs';
import {mailings} from './mailings.mjs';
import {spellingIssues,synonyms,vocabulary} from './proofing.mjs';
import {layouts,diagramElement,readDiagram} from './diagram.mjs';
import {pictureElement,readPicture,pictureFromFile,safeSource} from './picture.mjs';
import {newTable,changeTable} from './table.mjs';
import {el,button,command,field,group,select,shell} from '../office-common/ui.mjs';
import {initial,plain} from './model.mjs';
const fontPx=[0,10,13,16,18,24,32,48];
const safeColor=v=>/^(#[a-f0-9]{3,8}|rgb\([\d., %]+\)|yellow)$/i.test(v||'')?v:'';
function paraStyle(n,p){if(p.heading){n.dataset.heading=p.heading;n.style.fontSize=p.heading===1?'22pt':'18pt';n.style.fontWeight='600';}if(p.imported)n.dataset.imported=p.imported;if(p.indent)n.style.textIndent='1.25cm';if(p.hanging){n.style.textIndent='-1.25cm';n.style.paddingInlineStart='1.25cm';}if(p.layout)displayLayout(n,p.layout);if(p.newPage){n.style.breakBefore='page';n.dataset.pageBreak='true';}n.style.textAlign=['left','right','center','justify'].includes(p.align)?p.align:'';n.style.backgroundColor=safeColor(p.fill);if(p.border){const edges=Array.isArray(p.edges)?p.edges:p.edge?[p.edge]:['Top','Bottom','Left','Right'];for(const edge of edges)if(['Top','Bottom','Left','Right'].includes(edge))n.style['border'+edge]='1px solid #47616a';}if(p.borderStyles)applyEdges(n,p.borderStyles);if(p.dir==='ltr'||p.dir==='rtl')n.dir=p.dir;}
function rectangle(color,title){
 const shape=el('figure');shape.dataset.rectangle=/^#[a-f0-9]{6}$/i.test(color)?color:'#4472c4';shape.contentEditable='false';shape.setAttribute('aria-label','مستطيل '+shape.dataset.rectangle);shape.style.cssText='width:9rem;height:5rem;border:1px solid #526276;background:'+shape.dataset.rectangle;shape.textContent=title||'';return shape;
}
function writeDoc(doc,ps){
 doc.replaceChildren();let list=null,sublist=null;
 for(const p of ps){
  if(p.type==='rectangle'){list=null;sublist=null;doc.append(rectangle(p.color,p.title));continue;}
  if(p.type==='toc'){
   list=null;sublist=null;const toc=el('section');toc.dataset.toc='true';toc.contentEditable='false';toc.append(el('strong','جدول المحتويات'));
   for(const entry of p.entries||[])toc.append(el('p',entry));doc.append(toc);continue;
  }
  if(p.type==='diagram'){list=null;doc.append(diagramElement(p));continue;}
  if(p.type==='table'){list=null;doc.append(renderTable(p));continue;}
  const numbered=['ol','ul'].includes(p.list);if(!numbered||list?.tagName.toLowerCase()!==p.list)list=null;
  if(numbered&&!list){list=el(p.list);sublist=null;doc.append(list);}
  if(!numbered||p.level!==2)sublist=null;
  if(numbered&&p.level===2&&!sublist&&list.lastElementChild){sublist=el(p.list);list.lastElementChild.append(sublist);}
  const n=el(numbered?'li':'p');paraStyle(n,p);if(p.list==='ol'&&Number.isInteger(p.numberValue))n.value=p.numberValue;if(p.list==='ul'&&['disc','circle','square'].includes(p.marker))n.style.listStyleType=p.marker;
  for(const run of p.runs||[]){
   if(run.kind==='break'){n.append(el('br'));continue;}
   if(run.kind==='picture'){const image=pictureElement(run);if(image)n.append(image);continue;}
   const s=el('span',run.text);s.style.fontWeight=run.bold?'bold':'';s.style.fontStyle=run.italic?'italic':'';s.style.textDecoration=run.underline?'underline':'';
   if(run.underline&&run.underlineStyle==='double')s.style.textDecorationStyle='double';if(run.underline&&run.underlineColor)s.style.textDecorationColor=safeColor(run.underlineColor);
   if(run.scale>=50&&run.scale<=200){s.dataset.fontScale=String(run.scale);s.style.display='inline-block';s.style.transform='scaleX('+run.scale/100+')';}
   if(Number.isFinite(run.spacing))s.style.letterSpacing=run.spacing+'pt';s.style.color=safeColor(run.color);s.style.backgroundColor=safeColor(run.highlight);if(run.font)s.style.fontFamily=String(run.font).slice(0,64);if(run.size)s.style.fontSize=Math.min(80,Math.max(4,Number(run.size)))+'pt';n.append(s);}
  if(!n.childNodes.length)n.append(el('br'));(sublist||list||doc).append(n);
 }
}
function renderTable(model){
 const table=el('table',null,'word-table');table.dataset.border=model.border||'solid';table.dataset.theme=model.theme||'';
 if(model.fit==='window'){table.dataset.fit='window';table.style.tableLayout='fixed';table.style.width='100%';}
 if(model.fit==='contents'){table.dataset.fit='contents';table.style.tableLayout='auto';table.style.width='auto';table.style.maxWidth='100%';}
 for(const row of model.rows){const tr=table.insertRow();for(const cell of row){const td=tr.insertCell();td.colSpan=cell.span||1;if(['top','middle','bottom'].includes(cell.vertical))td.style.verticalAlign=cell.vertical;if(cell.rotate)td.style.writingMode='vertical-rl';td.style.backgroundColor=safeColor(cell.fill);writeDoc(td,cell.blocks);}}
 return table;
}
function readTable(table){
 return {type:'table',...(['window','contents'].includes(table.dataset.fit)?{fit:table.dataset.fit}:{}),border:table.dataset.border||'solid',theme:table.dataset.theme||'',rows:Array.from(table.rows,row=>Array.from(row.cells,td=>({span:td.colSpan,...(td.style.verticalAlign?{vertical:td.style.verticalAlign}:{}),...(td.style.writingMode==='vertical-rl'?{rotate:true}:{}),fill:safeColor(td.style.backgroundColor),blocks:readDoc(td)})))};
}
function readDoc(doc){
 const ps=[];let p;
 function begin(n,list){p={runs:[]};const layout=n&&readLayout(n);if(layout)p.layout=layout;if(n?.dataset.heading)p.heading=Number(n.dataset.heading);if(n?.dataset.imported)p.imported=n.dataset.imported;if(list&&n?.parentElement?.closest('li'))p.level=2;if(n?.style.textIndent?.startsWith('-'))p.hanging=true;else if(n?.style.textIndent)p.indent=true;if(n?.dataset.pageBreak==='true')p.newPage=true;if(list)p.list=list;if(list==='ol'&&n?.matches('li[value]'))p.numberValue=n.value;if(list==='ul'&&['disc','circle','square'].includes(n?.style.listStyleType))p.marker=n.style.listStyleType;if(n?.style.textAlign)p.align=n.style.textAlign;if(n){const borderStyles=readEdges(n),edges=Object.keys(borderStyles);if(edges.length)p.borderStyles=borderStyles;if(edges.length){p.border=true;if(edges.length===1)p.edge=edges[0];else if(edges.length!==4)p.edges=edges;}}if(n?.dir)p.dir=n.dir;if(n?.style.backgroundColor)p.fill=n.style.backgroundColor;ps.push(p);}
 function walk(n,style={},list=null){
  if(n.nodeType===3){if(!p)begin(null,list);if(n.nodeValue)p.runs.push({text:n.nodeValue,...style});return;}
  if(n.nodeType!==1)return;const tag=n.tagName.toLowerCase(),css=n.style;
  if(n.dataset.rectangle){ps.push({type:'rectangle',color:n.dataset.rectangle,title:n.textContent});p=null;return;}
  if(n.dataset.toc==='true'){ps.push({type:'toc',entries:[...n.querySelectorAll('p')].map(row=>row.textContent)});p=null;return;}
  if(tag==='figure'&&n.dataset.diagram){ps.push(readDiagram(n));p=null;return;}
  if(tag==='img'){const run=readPicture(n);if(run){if(!p)begin(null,list);p.runs.push(run);}return;}
  if(tag==='table'){ps.push(readTable(n));p=null;return;}
  if(tag==='br'){if(n.nextSibling||n.previousSibling?.nodeName==='BR'){if(!p)begin(null,list);p.runs.push({kind:'break'})}return;}
  if(['ol','ul'].includes(tag)){p=null;for(const child of n.childNodes)walk(child,style,tag);p=null;return;}
  const block=['p','div','li'].includes(tag);if(block)begin(n,list);
  const next={...style};if(['b','strong'].includes(tag)||css.fontWeight==='bold'||Number(css.fontWeight)>=600)next.bold=true;
  if(['i','em'].includes(tag)||css.fontStyle==='italic')next.italic=true;if(tag==='u'||(css.textDecoration+' '+css.textDecorationLine).includes('underline'))next.underline=true;
  if(next.underline&&css.textDecorationStyle)next.underlineStyle=css.textDecorationStyle;
  if(next.underline&&safeColor(css.textDecorationColor))next.underlineColor=css.textDecorationColor;
  if(css.color||tag==='font'&&n.color)next.color=css.color||n.color;
  if(!block&&css.backgroundColor)next.highlight=css.backgroundColor;
  if(css.fontFamily||tag==='font'&&n.face)next.font=css.fontFamily||n.face;
  if(n.dataset?.fontScale&&Number(n.dataset.fontScale)>=50&&Number(n.dataset.fontScale)<=200)next.scale=Number(n.dataset.fontScale);
  if(css.letterSpacing&&Number.isFinite(parseFloat(css.letterSpacing)))next.spacing=parseFloat(css.letterSpacing)*(css.letterSpacing.endsWith('px')?.75:1);
  if(css.fontSize){const z=parseFloat(css.fontSize);if(Number.isFinite(z))next.size=Math.round(css.fontSize.endsWith('px')?z*.75:z);}else if(tag==='font'&&n.size)next.size=Math.round((fontPx[+n.size]||16)*.75);
  for(const c of n.childNodes)walk(c,next,list);if(block)p=null;
 }
 for(const n of doc.childNodes)walk(n);if(!ps.length)begin(null);return ps;
}
export function mount(host,input,onChange,task,drive,clipboard={text:''}){
 const state=structuredClone(input||initial(task));let ui,doc,savedRange,zoom=100,words,cover,topText,bottomText;
 function capture(){const sel=window.getSelection();if(sel.rangeCount&&doc.contains(sel.anchorNode)&&doc.contains(sel.focusNode))savedRange=sel.getRangeAt(0).cloneRange();}
 function restore(){doc.focus();if(savedRange&&doc.contains(savedRange.commonAncestorContainer)){const sel=window.getSelection();sel.removeAllRanges();sel.addRange(savedRange);}}
 function sync(){state.body.paragraphs=readDoc(doc);ui.touch();words.textContent=state.body.paragraphs.map(plain).join(' ').trim().split(/\s+/).filter(Boolean).length+' كلمة';capture();}
 function exec(cmd,value){restore();document.execCommand(cmd,false,value);sync();}
 function formatSize(v){restore();document.execCommand('styleWithCSS',false,false);document.execCommand('fontSize',false,'7');for(const n of doc.querySelectorAll('font[size="7"]')){n.removeAttribute('size');n.style.fontSize=v+'pt';}sync();}
 function blockStyle(key,value){restore();const sel=window.getSelection();if(!sel.rangeCount)return;const range=sel.getRangeAt(0);const nodes=[...doc.querySelectorAll('p,li,div')].filter(p=>range.intersectsNode(p));for(const n of nodes)n.style[key]=value;sync();}
 function color(label,fn,def){const c=el('input');c.type='color';c.value=def;c.onchange=()=>fn(c.value);return field(label,c);}
 function copy(cut=false){restore();const selection=window.getSelection();if(!selection?.toString())return ui.notify('حدّد نصًا أولًا.');clipboard.text=selection.toString();if(cut)exec('delete');ui.notify(cut?'قُص النص المحدد':'نُسخ النص المحدد');}
 function selectedParas(){restore();const sel=window.getSelection();if(!sel.rangeCount)return [];const rg=sel.getRangeAt(0);return [...doc.querySelectorAll('p,li,div')].filter(n=>rg.intersectsNode(n));}
 function inspectFormat(){
  restore();const sel=window.getSelection(),node=sel?.anchorNode,element=node?.nodeType===3?node.parentElement:node;
  const p=element?.closest('p,li');if(!p||!doc.contains(p))return ui.notify('ضع المؤشر في الكلمة التي تريد فحصها.');
  const layout=readLayout(p),css=getComputedStyle(element);
  const edges=Object.keys(readEdges(p)).map(k=>({Top:'علوي',Bottom:'سفلي',Left:'أيسر',Right:'أيمن'}[k]));
  const details=['الخط: '+css.fontFamily,'تباعد الأحرف: '+(Math.round((parseFloat(css.letterSpacing)||0)*75)/100)+' نقطة','مقياس عرض الحرف: '+(element.closest('[data-font-scale]')?.dataset.fontScale||100)+'٪','حدود الفقرة: '+(edges.join('، ')||'بلا حدود')];
  if(layout)details.push('تباعد الأسطر: '+layout.lines,'قبل النص: '+layout.start+' سم، بعد النص: '+layout.end+' سم','المسافة الخاصة: '+({first:'السطر الأول',none:'بلا',hanging:'معلقة'}[layout.special]),'قبل الفقرة: '+layout.before+' نقطة، بعد الفقرة: '+layout.after+' نقطة');
  ui.dialog('فحص التنسيق',details.map(line=>el('p',line)),[]);
 }
 function border(which){for(const p of selectedParas()){if(which==='none'){p.style.border='';for(const k of ['Top','Bottom','Left','Right'])p.style['border'+k]='';}else p.style['border'+(which==='all'?'':which)]='1px solid #425563';}sync();}
 function direction(dir){for(const p of selectedParas())p.dir=dir;sync();}
 function numberingValue(){
  const item=selectedParas().filter(n=>n.matches('ol > li')).at(-1);
  if(!item)return ui.notify('حدّد عنصرًا من قائمة رقمية.');
  const value=el('input');value.type='number';value.min='1';value.max='9999';value.required=true;value.value=String(item.hasAttribute('value')?item.value:1);
  ui.dialog('تعيين قيمة الترقيم',[field('رقم العنصر',value)],[['تطبيق',()=>{
   if(!value.reportValidity())return false;
   item.value=value.valueAsNumber;sync();
  }]]);
 }
 function styleHeading(level){
  for(const p of selectedParas().filter(p=>!p.closest('[data-toc]'))){p.dataset.heading=level||'';p.style.fontSize=level===1?'22pt':level===2?'18pt':'';p.style.fontWeight=level?'600':'';}sync();
 }
 function updateContents(){
  const paragraphs=readDoc(doc).filter(p=>p.type!=='toc'),entries=paragraphs.filter(p=>p.heading&&plain(p).trim()).map(plain);
  if(!entries.length)return ui.notify('طبّق نمط عنوان على فقرة أولًا.');
  writeDoc(doc,[{type:'toc',entries},...paragraphs]);savedRange=null;sync();
 }
 function importText(){
  const picker=el('input');picker.type='file';picker.accept='.txt';const target=doc;
  picker.onchange=async()=>{const file=picker.files[0];if(!file)return;if(file.size>36000)return ui.notify('اختر ملفًا نصيًا صغيرًا.');
   try{const content=await file.text();if(target!==doc||!doc.isConnected)return;
    const container=el('div');for(const line of content.split(/\r?\n/)){const p=el('p',line);p.dataset.imported=file.name;container.append(p);}exec('insertHTML',container.innerHTML);
   }catch{ui.notify('تعذرت قراءة الملف النصي.');}
  };picker.click();
 }
 function translateTerm(){
  restore();const term=window.getSelection().toString().trim();
  if(term!=='الطاقة المتجددة')return ui.notify('حدد مصطلح الطاقة المتجددة من تدريب الترجمة.');
  ui.dialog('ترجمة المصطلح',[el('p',term+' — Renewable energy')],[['إدراج الترجمة',()=>exec('insertText','Renewable energy')]]);
 }
 function activeCell(){
  const node=savedRange?.startContainer,cell=(node?.nodeType===1?node:node?.parentElement)?.closest('td');
  return cell&&doc.contains(cell)?cell:null;
 }
 let selectedImage=null;
 function shapeColor(){
  const selected=doc.querySelector('[data-rectangle][aria-selected="true"]'),hex=selected?.dataset.rectangle||'#4472c4';
  const channels=['أحمر','أخضر','أزرق'].map((name,i)=>{const n=el('input');n.type='number';n.min=0;n.max=255;n.required=true;n.value=parseInt(hex.slice(i*2+1,i*2+3),16);return {n,name};});
  const title=el('input');title.maxLength=120;title.value=selected?.textContent||'';
  ui.dialog('تنسيق الشكل',[field('النص داخل الشكل',title),...channels.map(({name,n})=>field(name,n))],[['موافق',()=>{if(channels.some(({n})=>!n.reportValidity()))return false;
   const value='#'+channels.map(({n})=>Number(n.value).toString(16).padStart(2,'0')).join('');if(selected){selected.replaceWith(rectangle(value,title.value));sync();}
   else setTimeout(()=>exec('insertHTML',rectangle(value,title.value).outerHTML+'<p><br></p>'),0);
  }]]);
 }
 function choosePicture(){
  const input=el('input');input.type='file';input.accept='image/png,image/jpeg,image/webp,image/gif';
  const target=doc;
  input.onchange=async()=>{
   if(!input.files.length)return;
   try{
    const run=await pictureFromFile(input.files[0]);
    if(doc!==target||!doc.isConnected)return;
    if(new Blob([JSON.stringify(state)]).size+2*run.src.length>500000)throw Error('لا توجد مساحة كافية في المستند لهذه الصورة.');
    exec('insertHTML',pictureElement(run).outerHTML);
   }catch(error){ui.notify(error.message);}
  };input.click();
 }
 function pictureStyle(property,value){
  if(!selectedImage||!doc.contains(selectedImage))return ui.notify('اضغط على الصورة في المستند أولًا.');
  if(property==='width')selectedImage.width=Number(value);
  else if(property==='wrap')selectedImage.style.float=value;
  else pictureEffects(selectedImage,property==='frame'?Number(value):Number(selectedImage.dataset.frame),property==='tone'?Number(value):Number(selectedImage.dataset.tone));
  sync();
 }
 function inspectSelection(){
  const selected=doc.querySelector('[data-rectangle][aria-selected="true"]')||selectedImage;
  if(!selected||!doc.contains(selected))return ui.notify('حدد شكلًا أو صورة في المستند.');
  const key=selected.hasAttribute('data-rectangle')?selected.textContent:selected.alt;
  examine(selected,ui,(key,row)=>{if(!key||['__proto__','constructor','prototype'].includes(key))return;state.body.inspections={...state.body.inspections,[key]:row};ui.touch()},state.body.inspections?.[key])
 }
 function setHeight(){
  if(!selectedImage||!doc.contains(selectedImage)||!selectedImage.naturalHeight)return ui.notify('حدد صورة في المستند.')
  const size=el('input');size.type='number';size.min='0.1';size.max='30';size.step='0.01';size.required=true;
  size.value=(selectedImage.width*selectedImage.naturalHeight/selectedImage.naturalWidth*2.54/96).toFixed(2);
  ui.dialog('حجم الصورة',[field('الارتفاع بالسنتيمتر',size)],[['تطبيق',()=>{
   if(!size.reportValidity())return false;
   const width=Math.round(size.valueAsNumber*96/2.54*selectedImage.naturalWidth/selectedImage.naturalHeight);
   if(width<32||width>650){ui.notify('اختر ارتفاعًا يعطي عرضًا بين ٣٢ و٦٥٠ بكسل.');return false}
   pictureStyle('width',width)
  }]])
 }
 function background(){
  const image=selectedImage;
  if(!image||!doc.contains(image))return ui.notify('حدد صورة في المستند.');
  editBackground(image,ui,src=>{
   if(!safeSource(src)||new Blob([JSON.stringify(state)]).size+2*Math.max(0,src.length-image.src.length)>500000){ui.notify('الصورة المعدلة أكبر من مساحة المستند.');return false}
   image.src=src;sync()
  })
 }
 function diagramEditor(){
  const node=savedRange?.startContainer;
  const existing=(node?.nodeType===1?node:node?.parentElement)?.closest('figure[data-diagram]');
  const model=existing&&doc.contains(existing)?readDiagram(existing):{layout:'list',color:'#bee6db',items:[]};
  const layout=select('نوع الرسم',Object.entries(layouts),()=>{}),labels=el('textarea'),shade=el('input');
  layout.value=model.layout;labels.value=model.items.join('\n');labels.rows=5;shade.type='color';shade.value=model.color;
  ui.dialog('رسم توضيحي',[field('التخطيط',layout),field('النص، عنصر في كل سطر',labels),field('لون الرسم',shade)],[['موافق',()=>{
    const items=labels.value.split('\n').map(t=>t.trim().slice(0,500)).filter(Boolean);
    if(!items.length||items.length>24){ui.notify('أدخل بين عنصر واحد و٢٤ عنصرًا.');return false;}
    const figure=diagramElement({layout:layout.value,color:shade.value,items});
    if(existing&&doc.contains(existing)){existing.replaceWith(figure);sync();}
    else setTimeout(()=>exec('insertHTML',figure.outerHTML+'<p><br></p>'),0);
  }]]);
 }
 function insertTable(){
  const rows=el('input'),cols=el('input');
  for(const [field,max,value] of [[rows,200,3],[cols,30,3]]){field.type='number';field.min='1';field.max=String(max);field.value=String(value);}
  ui.dialog('إدراج جدول',[field('عدد الأعمدة',cols),field('عدد الصفوف',rows)],[['إدراج',()=>{
   try{
    const table=renderTable(newTable(rows.valueAsNumber,cols.valueAsNumber));
    setTimeout(()=>{restore();exec('insertHTML',table.outerHTML+'<p><br></p>');},0);
   }catch(error){ui.notify(error.message);return false;}
  }]]);
 }
 function editTable(op,value){
  const td=activeCell();if(!td){ui.notify('ضع المؤشر داخل خلية من الجدول.');return;}
  const table=td.closest('table'),model=readTable(table),row=td.parentElement.rowIndex,col=td.cellIndex;
  try{if(op==='fit')model.fit=value;
   else if(op==='alignRow'){for(const cell of model.rows[row]){cell.vertical=value;for(const p of cell.blocks)p.align='center';}}
   else if(op==='rotate')model.rows[row][col].rotate=!model.rows[row][col].rotate;
   else if(op==='border')model.border=value;else if(op==='theme')model.theme=value;else if(op==='shadeRow')model.rows[row].forEach(cell=>{cell.fill=value;});else if(op==='fill')model.rows[row][col].fill=value;else changeTable(model,row,col,op);}
  catch(error){ui.notify(error.message);return;}
  const next=renderTable(model);table.replaceWith(next);
  const range=document.createRange();const tr=next.rows[Math.min(row,next.rows.length-1)];range.selectNodeContents(tr.cells[Math.min(col,tr.cells.length-1)]);range.collapse(true);savedRange=range;restore();sync();
 }
 function tableTools(){ui.ribbon.append(group('جدول',button('إدراج جدول',insertTable),button('صف أعلى',()=>editTable('rowBefore')),button('حذف صف',()=>editTable('deleteRow')),button('حذف عمود',()=>editTable('deleteColumn')),button('صف أسفل',()=>editTable('row')),button('عمود قبل الخلية',()=>editTable('columnBefore')),button('عمود بعد الخلية',()=>editTable('column'))),
  group('خلايا',button('دمج مع الخلية التالية',()=>editTable('merge')),button('تقسيم الخلية المدمجة',()=>editTable('split'))),
  group('تخطيط الجدول',button('احتواء تلقائي للمحتويات',()=>editTable('fit','contents')),button('احتواء تلقائي للنافذة',()=>editTable('fit','window')),select('توسيط نص الصف', [['','اختر المحاذاة'],['top','أعلى الوسط'],['middle','وسط'],['bottom','أسفل الوسط']],v=>editTable('alignRow',v)),button('تغيير اتجاه نص الخلية',()=>editTable('rotate'))),
  group('تنسيق الجدول',select('نمط الجدول',[['','بسيط'],['green','صفوف خضراء'],['blue','صفوف زرقاء']],v=>editTable('theme',v)),color('تظليل الصف',v=>editTable('shadeRow',v),'#d6eabf'),select('حدود الجدول',[['solid','حدود متصلة'],['dashed','حدود متقطعة'],['none','بلا حدود'],['outside','حدود خارجية']],v=>editTable('border',v)),color('تظليل الخلية',v=>editTable('fill',v),'#fff1ac')));}
 function underlineOptions(){
  restore();const range=savedRange?.cloneRange();
  if(!range||range.collapsed)return ui.notify('حدّد كلمة أو عبارة.');
  const kind=select('نمط التسطير',[['solid','مفرد'],['double','مزدوج']],()=>{});
  const tone=el('input');tone.type='color';tone.value='#800000';
  ui.dialog('تنسيق التسطير',[field('النمط',kind),field('لون التسطير',tone)],[['موافق',()=>{
   if(formatSelection(doc,range,span=>{span.style.textDecorationLine='underline';span.style.textDecorationStyle=kind.value;span.style.textDecorationColor=tone.value;})){savedRange=range;sync();}
  }]]);
 }
 function energyDraft(){
  const prompt=el('textarea'),draft=el('textarea'),note=el('output');
  prompt.maxLength=300;draft.maxLength=2000;draft.disabled=true;
  const make=button('إنشاء المسودة',()=>{
   if(!/طاق/.test(prompt.value)||!/متجدد|شمس|رياح/.test(prompt.value)){draft.disabled=true;draft.value='';note.textContent='اكتب توجيهًا عن مصادر الطاقة المتجددة لهذا التدريب.';return;}
   draft.value=/رياح/.test(prompt.value)?'تدفع الرياح شفرات التوربين لتوليد الكهرباء. تختلف كمية الإنتاج بحسب سرعة الرياح.':'تستمد الطاقة المتجددة من مصادر تتجدد طبيعيًا. تحول الألواح الشمسية ضوء الشمس إلى كهرباء، وتستفيد التوربينات من حركة الرياح.';
   draft.disabled=false;note.textContent='راجع المسودة وعدّلها قبل إضافتها إلى المستند.';
  });
  prompt.oninput=()=>{draft.value='';draft.disabled=true;};
  ui.dialog('مساعد المسودة التدريبي',[el('p','تدريب محلي على مراجعة مسودة عن الطاقة المتجددة.'),field('التوجيه',prompt),make,field('المسودة',draft),note],[['الاحتفاظ بالنص',()=>{
   if(draft.disabled||!draft.value.trim()){note.textContent='أنشئ المسودة أولًا.';return false;}
   const p=el('p',draft.value.trim());p.dataset.imported='energy-draft';doc.append(p);state.body.energyPrompt=prompt.value.trim();sync();
  }]]);
 }
 function home(){
  const cmd=(label,glyph,action)=>command(label,glyph,action,true);
  const fonts=select('نوع الخط',['Times New Roman','Simplified Arabic','Calibri','Arial','Tahoma','Georgia','serif','monospace'].map(s=>[s,s]),v=>exec('fontName',v));
  const sizes=select('حجم الخط',[4,6,8,10,11,12,13,14,16,18,20,24,32,36,48,72].map(v=>[v,v]),formatSize);sizes.value='14';
  ui.ribbon.append(
   group('المسودة',button('مساعد المسودة التدريبي',energyDraft)),
   group('الحافظة',command('لصق','▤',()=>{if(clipboard.text)exec('insertText',clipboard.text);else ui.notify('انسخ نصًا أولًا.');}),cmd('قص','✂',()=>copy(true)),cmd('نسخ','▥',()=>copy())),
   group('خط',fonts,sizes,select('تباعد الأحرف بالنقاط',[['','تباعد الأحرف'],...[0,0.5,1.5,...visionSpacing.slice().reverse()].map(n=>[String(n),String(n)+' نقطة'])],v=>{if(!v)return;restore();if(spaceSelection(doc,savedRange,Number(v)))sync();else ui.notify('حدد النص لتغيير تباعد أحرفه.')}),select('مقياس عرض الحرف',[['','عرض الحرف'],...([75,80,100,120,150].map(n=>[String(n),n+'٪']))],v=>{
    if(!v)return;restore();if(formatSelection(doc,savedRange,span=>{span.dataset.fontScale=v;span.style.display='inline-block';span.style.transform='scaleX('+Number(v)/100+')';}))sync();else ui.notify('حدّد الكلمة لتغيير عرضها.');
   }),button('فحص التنسيق',inspectFormat),cmd('غامق','B',()=>exec('bold')),cmd('مائل','𝑰',()=>exec('italic')),cmd('تسطير','U̲',()=>exec('underline')),button('تنسيق التسطير',underlineOptions),color('لون الخط',v=>exec('foreColor',v),'#10365e'),command('تمييز أصفر','▰',()=>exec('hiliteColor','#ffff00'))),
   group('فقرة',button('إعدادات الفقرة',()=>editLayout(selectedParas(),ui,sync)),cmd('يمين','⇥',()=>exec('justifyRight')),cmd('توسيط','≡',()=>exec('justifyCenter')),cmd('يسار','⇤',()=>exec('justifyLeft')),cmd('ضبط','☰',()=>exec('justifyFull')),cmd('تعداد نقطي','•☰',()=>exec('insertUnorderedList')),cmd('تعداد رقمي','¹☰',()=>exec('insertOrderedList')),
    button('تعيين قيمة الترقيم',numberingValue),select('رمز التعداد النقطي',[['','رمز التعداد'],['disc','●'],['circle','○'],['square','■']],v=>{for(const li of selectedParas().filter(n=>n.matches('ul > li')))li.style.listStyleType=v;sync();}),
    select('الحدود',[['','الحدود ▾'],['Top','حد علوي'],['Bottom','حد سفلي'],['Right','حد أيمن'],['Left','حد أيسر'],['all','حدود خارجية'],['none','بلا حدود']],border),button('حدود مخصصة',()=>editBorders(selectedParas(),ui,sync)),color('تظليل الفقرة',v=>blockStyle('backgroundColor',v),'#d7eee1'),select('اتجاه النص',[['rtl','من اليمين إلى اليسار'],['ltr','من اليسار إلى اليمين']],direction)),
   group('أنماط',button('عنوان ١',()=>styleHeading(1)),button('عنوان ٢',()=>styleHeading(2)),button('عادي',()=>styleHeading(0))),
   group('قائمة متعددة المستويات',button('زيادة مستوى القائمة',()=>exec('indent')),button('إنقاص مستوى القائمة',()=>exec('outdent'))),
   group('تحرير',command('بحث','⌕',find),cmd('تراجع','↶',()=>exec('undo')),cmd('إعادة','↷',()=>exec('redo'))));
 }
 let searchPanel,clearMarks=()=>{};
 function find(){
  if(searchPanel?.isConnected){searchPanel.querySelector('input').focus();return;}
  const panel=searchPanel=el('aside',null,'word-search'),input=el('input'),replacement=el('input'),results=el('div'),count=el('output');
  let matches=[],replacing=false;replacement.setAttribute('aria-label','استبدال بـ');replacement.placeholder='استبدال بـ';
  input.type='search';input.setAttribute('aria-label','بحث في المستند');count.setAttribute('aria-live','polite');
  function close(){clearMarks();doc.removeEventListener('input',update);panel.remove();searchPanel=null;}
  function update(){
   if(replacing)return;
   clearMarks();results.replaceChildren();const ranges=matches=[],q=input.value.trim();
   function record(selected){
    if(taskId(task)==='museum-find'&&q==='متحف'&&ranges.length>=2){
     state.body.museumFind={count:ranges.length,selected};ui.touch();
    }
   }
   if(q)for(const p of doc.querySelectorAll('p,li,div')){
    if(p.querySelector('p,li,div'))continue;
    const walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),parts=[];let n,full='';
    while(n=walker.nextNode()){parts.push({n,start:full.length});full+=n.data;}
    let from=0,index;
    while((index=full.toLocaleLowerCase().indexOf(q.toLocaleLowerCase(),from))!==-1){
     const end=index+q.length,lo=parts.find(x=>x.start+x.n.length>index),hi=parts.find(x=>x.start+x.n.length>=end);
     if(!lo||!hi)break;
     const range=document.createRange();range.setStart(lo.n,index-lo.start);range.setEnd(hi.n,end-hi.start);ranges.push(range);
     const ordinal=ranges.length;results.append(button(full.slice(Math.max(0,index-18),end+18),()=>{savedRange=range.cloneRange();restore();p.scrollIntoView({block:'nearest'});record(ordinal);}));
     from=end;
    }
   }
   if(globalThis.CSS?.highlights&&globalThis.Highlight){CSS.highlights.set('maamel-matches',new Highlight(...ranges));clearMarks=()=>CSS.highlights.delete('maamel-matches');}
   record(0);count.textContent=q?'عدد النتائج: '+ranges.length:'';
  }
  function replace(all){
   if(!matches.length)return;
   const current=matches.find(r=>savedRange&&r.startContainer===savedRange.startContainer&&r.startOffset===savedRange.startOffset);
   const targets=all?[...matches].reverse():[current||matches[0]];
   replacing=true;
   try{for(const range of targets){
    if(!doc.contains(range.startContainer))continue;savedRange=range.cloneRange();restore();
    if(replacement.value)document.execCommand('insertText',false,replacement.value);else document.execCommand('delete',false,null);
   }}finally{replacing=false;sync();update();}
  }
  panel.append(el('strong','البحث والاستبدال'),input,replacement,count,button('استبدال',()=>replace(false)),button('استبدال الكل',()=>replace(true)),button('إغلاق البحث',close),results);ui.work.prepend(panel);input.oninput=update;doc.addEventListener('input',update);input.focus();
 }
 function applyPage(){
  const {orientation='portrait',margin='normal'}=state.body.page||{};
  const p=state.body.page||{};paintPageBorder(doc,p.border);doc.style.columnCount=p.columns==='2'?'2':'1';doc.style.columnGap='2em';
  if(cover){cover.textContent=p.cover||'';cover.hidden=!p.cover;topText.textContent=p.header||'';topText.hidden=!p.header;bottomText.textContent=[p.footer,p.numbered?'١':''].filter(Boolean).join(' · ');bottomText.hidden=!bottomText.textContent;}
  const wide=orientation==='landscape';doc.style.maxWidth=wide?'990px':'760px';doc.style.aspectRatio=wide?'297 / 210':'210 / 297';
  const envelope=envelopeSize(p);doc.style.minHeight=envelope?'0':'410px';
  if(envelope){doc.style.maxWidth=envelope[0]+'mm';doc.style.aspectRatio=envelope.join(' / ');}
  doc.style.padding=({narrow:'clamp(10px,2.2vw,26px)',normal:'clamp(18px,5vw,64px)',wide:'clamp(24px,8vw,94px)'})[margin]||'5%';
 }
 function pageText(key,title){
  const p=state.body.page||={},input=el('input');input.maxLength=160;input.value=p[key]||'';
  ui.dialog(title,[field(title,input)],[['موافق',()=>{p[key]=input.value.trim();applyPage();ui.touch();}]]);
 }
 function breakBefore(){const first=selectedParas()[0];if(!first)return;first.dataset.pageBreak='true';first.style.breakBefore='page';sync();}
 function indent(hanging){
  for(const p of selectedParas()){const layout=readLayout(p);if(layout){displayLayout(p,{...layout,special:hanging?'hanging':'first',amount:1.25});continue;}p.style.textIndent=hanging?'-1.25cm':'1.25cm';p.style.paddingInlineStart=hanging?'1.25cm':'';}sync();
 }
 function documentView(mode){
  const preview=el('article');preview.dir='auto';preview.style.cssText='background:white;padding:1em;overflow:auto;max-height:65vh';
  if(mode==='مخطط تفصيلي'){
   const headings=state.body.paragraphs.filter(p=>p.heading);
   for(const p of headings){const title=el('p',plain(p));title.style.paddingInlineStart=p.heading===2?'2em':'0';preview.append(title);}
   if(!headings.length)preview.append(el('p','طبّق نمط عنوان على فقرة لإظهارها هنا.'));
  }else if(mode==='مسودة'){
   for(const p of state.body.paragraphs)preview.append(el('p',plain(p)));
  }else{
   writeDoc(preview,state.body.paragraphs);
   if(mode==='وضع القراءة'){preview.style.maxWidth='65ch';preview.style.lineHeight='1.9';preview.style.fontSize='1.12rem';}
  }
  ui.dialog(mode,[preview],[['العودة إلى التحرير',()=>{}]]);
 }
 function pageLayout(){
  function setting(title,key,options,initial){
   const control=select(title,options,v=>{(state.body.page||={})[key]=v;applyPage();ui.touch()});
   control.value=state.body.page?.[key]||initial;return field(title,control);
  }
  ui.ribbon.append(group('النص',setting('الأعمدة','columns',[['1','عمود واحد'],['2','عمودان']],'1'),button('مسافة بادئة للسطر الأول',()=>indent(false)),button('مسافة بادئة معلّقة',()=>indent(true)),button('فاصل صفحة قبل الفقرة',breakBefore)));
  ui.ribbon.append(group('إعداد الصفحة',button('حدود الصفحة',()=>pageBorderDialog(ui,state.body.page?.border,border=>{(state.body.page||={}).border=border;applyPage();ui.touch();})),setting('اتجاه الصفحة','orientation',[['portrait','عمودي'],['landscape','أفقي']],'portrait'),setting('الهوامش','margin',[['narrow','ضيقة'],['normal','عادية'],['wide','واسعة']],'normal')));
 }
 function thesaurus(){
  const input=el('input'),results=el('div');input.value=savedRange?.toString().trim()||'';
  const notes=state.body.vocabulary||{};
  function lookup(){
   results.replaceChildren();const match=synonyms(input.value);
   if(!match){results.textContent='لا توجد نتيجة في مفردات التدريب.';return}
   const [key,values]=match;
   results.append(el('p',key+' · '+(key==='يرتفع'?'فعل':'اسم')));
   for(const value of [key,...values].filter(v=>v!==input.value.trim())){
    results.append(button(value,()=>{(state.body.vocabulary||={})[key]=value;ui.touch();lookup()}));
   }
   if(state.body.vocabulary?.[key])results.append(el('p','المرادف المسجّل: '+state.body.vocabulary[key]));
  }
  input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();lookup()}};
  if(input.value)lookup();
  ui.dialog('قاموس المرادفات',[field('الكلمة',input),button('بحث',lookup),results,el('small',Object.keys(notes).filter(k=>Object.hasOwn(vocabulary,k)).map(k=>k+' — '+notes[k]).join('، '))],[]);input.focus()
 }
 function proof(){
  const panel=el('div');
  function list(){
   panel.replaceChildren();
   for(const [error,replacement] of spellingIssues(state.body.paragraphs.map(plain))){
    panel.append(button(error+' ← '+replacement,()=>{
     const walker=document.createTreeWalker(doc,NodeFilter.SHOW_TEXT);let node;
     while(node=walker.nextNode()){
      const pos=node.data.search(new RegExp('(?<![\\p{L}])'+error+'(?![\\p{L}])','u'));if(pos<0)continue;
      const range=document.createRange();range.setStart(node,pos);range.setEnd(node,pos+error.length);
      range.deleteContents();range.insertNode(document.createTextNode(replacement));sync();break;
     }
     list();
    }));
   }
   if(!panel.children.length)panel.append(el('p','اكتملت مراجعة مفردات التدريب.'));
  }
  list();ui.dialog('تدقيق المستند',[panel],[]);
 }
 function exportDocument(){
  const name=el('input');name.value=state.name||'مستند';name.maxLength=80;
  const format=select('نوع الملف',[['html','صفحة ويب (.html)'],['txt','نص عادي (.txt)'],['pdf','PDF عبر نافذة الطباعة']],()=>{});
  ui.dialog('تصدير نسخة',[field('اسم الملف',name),field('نوع الملف',format)],[['تصدير',()=>{
   if(format.value==='pdf'){printPreview();return;}
   const title=name.value.trim()||'مستند',ps=state.body.paragraphs;
   let content=documentText(state.body);
   if(format.value==='html'){
    const out=document.implementation.createHTMLDocument(title);
    out.documentElement.lang='ar';out.documentElement.dir='rtl';
    const meta=out.createElement('meta');meta.charset='utf-8';out.head.prepend(meta);
    const article=out.createElement('article');writeDoc(article,ps);paintPageBorder(article,state.body.page?.border);
    for(const key of ['cover','header'])if(state.body.page?.[key])out.body.append(el(key==='cover'?'h1':'header',state.body.page[key]));
    out.body.append(article);if(state.body.page?.footer)out.body.append(el('footer',state.body.page.footer));
    content='<!doctype html>\n'+out.documentElement.outerHTML;
   }
   const blob=new Blob([content],{type:(format.value==='html'?'text/html':'text/plain')+';charset=utf-8'});
   const url=URL.createObjectURL(blob),link=el('a');link.href=url;link.download=title+'.'+format.value;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
   if(taskId(task)==='document-format-copies'){
    (state.body.formatCopies??={})[format.value]=documentText(state.body);ui.touch();
   }
  }]]);
 }
 function printPreview(){
  const preview=el('article'),pages=sheetGroups(doc,state.body.page?.cover);preview.dir='rtl';
  preview.style.cssText='background:white;color:#172332;padding:1rem;max-height:45vh;overflow:auto';
  const options=[['all','كل الصفحات'],['current','الصفحة الحالية'],['range','صفحات محددة']];
  const mode=select('نطاق الطباعة',options,()=>update()),range=el('input'),current=el('select'),zoom=el('input');
  const previous=state.body.print||{};mode.value=options.some(([v])=>v===previous.mode)?previous.mode:'all';
  pages.forEach((_,i)=>current.add(new Option(String(i+1),String(i+1))));current.value=String(Math.min(pages.length,previous.current||1));
  range.value=previous.range||'';range.placeholder='1-3,5';range.dir='ltr';zoom.type='range';zoom.min=50;zoom.max=150;zoom.value=100;
  current.onchange=zoom.oninput=()=>update();range.oninput=()=>range.setCustomValidity('');
  const orientation=select('اتجاه الصفحة',[['portrait','عمودي'],['landscape','أفقي']],()=>update());
  const envelope=envelopeSize(state.body.page);orientation.value=envelope?'landscape':state.body.page?.orientation||'portrait';orientation.disabled=!!envelope;
  const copies=el('input');copies.type='number';copies.min=1;copies.max=99;copies.value=state.body.print?.copies||1;
  function update(){paintPageBorder(preview,state.body.page?.border);range.disabled=mode.value!=='range';preview.replaceChildren(...pages[Number(current.value)-1].map(n=>n.cloneNode(true)));preview.style.zoom=Number(zoom.value)/100;preview.style.columnCount=state.body.page?.columns==='2'?'2':'1';preview.style.aspectRatio=envelope?envelope.join(' / '):orientation.value==='portrait'?'210 / 297':'297 / 210';}
  function settings(){
   if(!copies.reportValidity()||!Number.isInteger(copies.valueAsNumber))return false;
   const selected=pageNumbers(mode.value,range.value,Number(current.value),pages.length);
   if(!selected.length){range.setCustomValidity('اختر صفحات موجودة في المستند.');range.reportValidity();return false}
   (state.body.page||={}).orientation=orientation.value;state.body.print={copies:copies.valueAsNumber,mode:mode.value,current:Number(current.value),range:range.value,selected};applyPage();ui.touch();return true;
  }
  update();
  ui.dialog('معاينة الطباعة',[field('الاتجاه',orientation),field('عدد النسخ',copies),field('طباعة',mode),field('أرقام الصفحات',range),field('صفحة المعاينة',current),field('تكبير المعاينة',zoom),preview],[['حفظ إعدادات الطباعة',settings],['طباعة على الجهاز',()=>{
   if(!settings())return false;
   const page=window.open('','_blank');if(!page){ui.notify('اسمح بفتح نافذة الطباعة.');return false;}
   page.opener=null;page.document.title=state.name||'مستند معامل';page.document.documentElement.dir='rtl';
   const style=page.document.createElement('style');style.textContent='@page{size:'+(envelope?envelope.map(n=>n+'mm').join(' '):'A4 '+orientation.value)+'}body{font:14pt/1.65 Arial}table{border-collapse:collapse}td{border:1px solid;padding:.3rem}img{max-width:100%}';
   page.document.head.append(style);const p=state.body.page||{},copy=page.document.createElement('main');
   for(let set=0;set<copies.valueAsNumber;set++)for(const number of state.body.print.selected){
    const sheet=page.document.createElement('section');paintPageBorder(sheet,p.border);sheet.style.breakBefore=copy.childElementCount?'page':'auto';
    const body=page.document.createElement('article');body.style.columnCount=p.columns==='2'?'2':'1';
    body.append(...pages[number-1].map(n=>n.cloneNode(true)));
    const head=page.document.createElement('header'),foot=page.document.createElement('footer');head.textContent=p.header||'';foot.textContent=p.footer||'';
    sheet.append(head,body,foot);copy.append(sheet)
   }
   page.document.body.append(copy);
   if(p.numbered)style.textContent+='@page{@bottom-center{content:counter(page)}}';
   style.textContent+='table[data-border=outside]{border:2px solid}table[data-border=outside] td,table[data-border=none] td{border:none}table[data-theme=green] tr:nth-child(even){background:#e1efda}table[data-theme=blue] tr:nth-child(even){background:#deedf6}';
   Promise.allSettled([...copy.querySelectorAll('img')].map(image=>image.decode())).then(()=>page.print());
  }]]);
 }
 function render(){ui.fileActions=[['تصدير نسخة',exportDocument],['طباعة',printPreview]];clearMarks();savedRange=null;ui.work.replaceChildren();ui.tabset([['الصفحة الرئيسية',home],['إدراج',()=>ui.ribbon.append(group('صفحات',button('صفحة غلاف',()=>pageText('cover','عنوان صفحة الغلاف')),button('رأس الصفحة',()=>pageText('header','رأس الصفحة')),button('تذييل الصفحة',()=>pageText('footer','تذييل الصفحة')),button('ترقيم الصفحات',()=>{const p=state.body.page||={};p.numbered=!p.numbered;applyPage();ui.touch();})),group('رسومات توضيحية',button('SmartArt',diagramEditor)),group('صور',button('صورة من هذا الجهاز',choosePicture)),group('أشكال',button('مستطيل · تعبئة الشكل',shapeColor)),group('نص',button('نص من ملف',importText)),group('جداول',button('جدول',insertTable)),group('الرموز',...['★','✓','©','♥','←','•'].map(s=>button(s,()=>exec('insertText',s)))))],['تنسيق الصورة',()=>ui.ribbon.append(group('ضبط',button('خصائص العنصر المحدد',inspectSelection),button('إزالة الخلفية',background),select('ضبط اللون',[['0','طبيعي'],['1','رمادي'],['2','بني']],v=>pictureStyle('tone',v)),select('نمط الصورة',[['0','بسيط'],['1','إطار رفيع'],['2','إطار عريض']],v=>pictureStyle('frame',v))),group('حجم الصورة',button('الارتفاع بالسنتيمتر',setHeight),select('العرض',[['80','صغير'],['180','متوسط'],['320','كبير']],v=>pictureStyle('width',v))),group('التفاف النص',select('موضع الصورة',[['none','ضمن السطر'],['right','إلى اليمين'],['left','إلى اليسار']],v=>pictureStyle('wrap',v))))],['أدوات الجدول',tableTools],['تخطيط',pageLayout],['عرض',()=>ui.ribbon.append(group('طرق عرض المستند',...['وضع القراءة','مخطط تفصيلي','مسودة','تخطيط ويب'].map(v=>button(v,()=>documentView(v))),button('تخطيط الطباعة',printPreview)))],['مراجع',()=>ui.ribbon.append(group('جدول المحتويات',button('إدراج أو تحديث جدول المحتويات',updateContents)))],['مراسلات',()=>mailings(ui,state,v=>exec('insertText',v),writeDoc,applyPage)],['مراجعة',()=>ui.ribbon.append(group('تدقيق',button('تدقيق المستند',proof),button('قاموس المرادفات',thesaurus)),group('لغة',button('ترجمة التحديد',translateTerm)))]]);
  cover=el('h1',null,'word-cover');topText=el('header',null,'word-running');bottomText=el('footer',null,'word-running');doc=el('article',null,'paper');doc.contentEditable='true';doc.setAttribute('role','textbox');doc.setAttribute('aria-label','صفحة المستند');doc.setAttribute('aria-multiline','true');doc.dir='auto';doc.style.cssText='min-height:410px;max-width:780px;outline-color:#258576;white-space:pre-wrap;overflow-wrap:anywhere;font:14pt/1.65 Arial,sans-serif';applyPage();writeDoc(doc,state.body.paragraphs);doc.oninput=sync;
  doc.addEventListener('keydown',e=>{if(e.shiftKey&&e.key==='F7'){e.preventDefault();capture();thesaurus();return}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='p'){e.preventDefault();printPreview();return}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='f'){e.preventDefault();capture();find();}});
  doc.onpaste=e=>{e.preventDefault();exec('insertText',(e.clipboardData?.getData('text/plain')||'').slice(0,50000));};doc.ondrop=e=>e.preventDefault();
  doc.onkeyup=capture;doc.onpointerup=e=>{for(const f of doc.querySelectorAll('[data-rectangle]')){const chosen=f===e.target;f.setAttribute('aria-selected',String(chosen));f.style.outline=chosen?'2px solid #248270':'';}if(e.target.tagName==='IMG')selectedImage=e.target;capture();};doc.onfocusout=capture;ui.ribbon.onpointerdown=e=>{capture();if(e.target.tagName==='BUTTON')e.preventDefault();};
  words=el('span',state.body.paragraphs.map(plain).join(' ').trim().split(/\s+/).filter(Boolean).length+' كلمة');const zoomer=el('input');zoomer.type='range';zoomer.min=75;zoomer.max=150;zoomer.step=5;zoomer.value=zoom;zoomer.oninput=()=>{zoom=+zoomer.value;doc.style.zoom=zoom+'%';};const ruler=el('div',null,'ruler');ruler.setAttribute('aria-hidden','true');for(let n=0;n<16;n++)ruler.append(el('span',String(n)));
  const foot=el('div',null,'ostatus wordfoot');foot.append(el('span','الصفحة ١'),words,field('تكبير العرض',zoomer));const quick=el('div',null,'word-touchbar');
  const toggle=button('أدوات إضافية',()=>{const open=ui.r.classList.toggle('expanded-tools');toggle.setAttribute('aria-expanded',String(open));});
  quick.append(command('غامق','B',()=>exec('bold'),true),command('مائل','𝑰',()=>exec('italic'),true),command('تسطير','U̲',()=>exec('underline'),true),color('لون',v=>exec('foreColor',v),'#16375b'),button('بحث',find),toggle);
  quick.onpointerdown=e=>{capture();if(e.target.closest('button'))e.preventDefault()};
  if(taskId(task)==='ai-paragraph-survey')ui.work.append(surveyPanel(state.body,()=>ui.touch()));
  const exercise=practicePanel(taskId(task),state.body,()=>ui.touch());if(exercise)ui.work.append(exercise);
  ui.work.append(quick,ruler,cover,topText,doc,bottomText,foot);
 }
 ui=shell(host,'معالجة النصوص',state,onChange,()=>initial(task),render,drive);render();return ()=>clearMarks();
}
