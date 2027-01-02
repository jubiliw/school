import {rangeStyles,rangeStatistics,rangePaint} from './range-styles.mjs';
import {displayValue} from './display-value.mjs';
import {countryRecord,linkCountries,extractField} from './geography.mjs';
import {iconElement,chooseIcon} from './cell-icons.mjs';
import {expandTable,completedLookup} from './table.mjs';
import {worksheets,activate,nextName} from './workbook.mjs';
import {listOptions,accepts,keepRule} from './validation.mjs';
import {pictureFromFile} from '../word/picture.mjs';
import {diagramEditor,drawDiagrams} from './diagram.mjs';
import {sparkColumns,sparkValues,matchesRule,drawSpark} from './cell-charts.mjs';
import {bounds,rowVisible,sortRecords,visibleTableValues} from './table.mjs';
import {measurementBoard} from './ruler.mjs';
import {defaults,paperSizes,preview} from './printing.mjs';
import {shiftSheet,mergedRow,fillDown,fillAcross,copyFormula} from './structure.mjs';
import {readCSV,writeCSV} from './csv.mjs';
import {chartData,drawChart} from './charts.mjs';
import {el,button,command,field,group,select,shell} from '../office-common/ui.mjs';
import {initial,evaluate} from './model.mjs';
export function mount(host,input,onChange,task){
 let state=structuredClone(input||initial(task)),active='A1',anchor='A1',edit=false,ui,grid,bar,pos;
 const cols=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
 let markedRows=[],rowAnchor=null,addRowsByTouch=false;
 let rows=50,firstRow=1,extendByTouch=false;
 function reveal(row){
  rows=Math.max(rows,Math.ceil(row/50)*50);
  if(row<firstRow||row>=firstRow+50)firstRow=Math.floor((row-1)/50)*50+1;
 }
 function cell(){return state.body.cells[active]||={raw:''};}
 function blocked(){if(!state.body.protected)return false;ui.notify('ألغ حماية الورقة لتغيير بنيتها.');return true;}
 function valid(a,v){if(accepts(state.body,a,v))return true;ui.notify(state.body.protected&&state.body.cells[a]?.locked?'الخلية محمية.':state.body.cells[a]?.validation?.message||'القيمة لا تطابق قاعدة التحقق لهذه الخلية.');return false;}
 function write(text){if(!valid(active,text)){drawGrid();return;}cell().raw=text.slice(0,350);expandTable(state.body,active,text);ui.touch();drawGrid();}
 function range(){if(markedRows.length)return markedRows.flatMap(row=>cols.map(col=>col+row));const a=cols.indexOf(active[0]),b=cols.indexOf(anchor[0]),r=Number(active.slice(1)),s=Number(anchor.slice(1)),ids=[];for(let row=Math.min(r,s);row<=Math.max(r,s);row++)for(let c=Math.min(a,b);c<=Math.max(a,b);c++)ids.push(cols[c]+row);return ids;}
 function clearContents(){
  const cells=state.body.cells,addresses=range().filter(a=>cells[a]);
  if(addresses.some(a=>!valid(a,'')))return;
  for(const a of addresses)cells[a].raw='';
  ui.touch();drawGrid();grid.querySelector('[data-address="'+active+'"]')?.focus();
 }
 function format(prop,value){for(const a of range()){state.body.cells[a]||={raw:''};state.body.cells[a][prop]=value;}ui.touch();drawGrid();}
 function choose(a,extend=false){markedRows=[];rowAnchor=null;const merge=(state.body.merges||[]).find(r=>{const [l,h]=r.split(':');return l.slice(1)===a.slice(1)&&a[0]>=l[0]&&a[0]<=h[0];});if(merge&&!extend)a=merge.split(':')[0];if(!extend)anchor=a;active=a;reveal(Number(a.slice(1)));edit=false;drawGrid();grid.querySelector('[data-address="'+active+'"]')?.focus();}
 function editCell(a,seed){markedRows=[];rowAnchor=null;if(state.body.protected&&state.body.cells[a]?.locked){ui.notify('هذه الخلية محمية.');return;}anchor=active=a;edit=true;drawGrid();const i=grid.querySelector('input');i.focus();if(seed!==undefined){i.value=seed;}else i.select();}
 function move(dx,dy,extend=false){const span=(state.body.merges||[]).find(r=>r.startsWith(active+':'));const base=span&&dx>0&&!extend?span.split(':')[1]:active;const c=Math.max(0,Math.min(cols.length-1,cols.indexOf(base[0])+dx)),row=Math.max(1,Math.min(10000,Number(active.slice(1))+dy));choose(cols[c]+row,extend);}
 let inputHint;
 function drawGrid(){
  inputHint.textContent=state.body.cells[active]?.inputHint||'';inputHint.hidden=!inputHint.textContent;
  paintCharts();
  pos.value=active;bar.value=state.body.cells[active]?.raw||'';grid.replaceChildren();grid.dir=state.body.dir;
  const selected=new Set(range()),header=el('tr');header.append(el('th',''));const dir=state.body.dir==='rtl'?-1:1;
  function grip(th,horizontal,key){const handle=el('span',null,horizontal?'col-grip':'row-grip');handle.setAttribute('aria-hidden','true');th.append(handle);handle.onclick=e=>e.stopPropagation();
    if(horizontal)handle.ondblclick=e=>{e.stopPropagation();autoFitColumns([key]);};
    handle.onpointerdown=e=>{
    e.preventDefault();e.stopPropagation();const start=horizontal?e.clientX:e.clientY,target=horizontal?state.body.widths:state.body.heights,base=target[key]||(horizontal?85:30);handle.setPointerCapture(e.pointerId);
    handle.onpointermove=ev=>{const delta=horizontal?(ev.clientX-start)*dir:ev.clientY-start,v=Math.round(Math.min(horizontal?340:140,Math.max(horizontal?45:22,base+delta)));target[key]=v;if(horizontal)th.style.minWidth=v+'px';else th.parentElement.style.height=v+'px';};
    handle.onpointerup=()=>{handle.onpointermove=null;if(target[key]!==undefined&&target[key]!==base){ui.touch();drawGrid();}};
   };}
  function headerMenu(th,axis,address){
   th.tabIndex=0;
   const open=e=>{
    e.preventDefault();
    if(axis!=='row'||!markedRows.includes(Number(address.slice(1)))){markedRows=[];rowAnchor=null;}
    active=anchor=address;
    drawGrid();
    ui.dialog(axis==='row'?'أوامر الصف':'أوامر العمود',[],[['إدراج',()=>structure(axis,true)],['حذف',()=>structure(axis,false)]]);
   };
   th.oncontextmenu=open;
   th.onkeydown=e=>{if(e.key==='ContextMenu'||(e.shiftKey&&e.key==='F10'))open(e);};
  }
  for(const c of cols){const th=el('th',c);th.scope='col';th.style.minWidth=(state.body.widths[c]||85)+'px';if(active[0]===c)th.className='head-active';th.onclick=()=>{let last=rows;for(const address of Object.keys(state.body.cells)){if(address[0]===c)last=Math.max(last,Number(address.slice(1))||0);}anchor=c+last;choose(c+'1',true);};headerMenu(th,'column',c+'1');grip(th,true,c);header.append(th);}grid.append(header);
  const background=state.body.background;
  grid.style.backgroundImage=typeof background==='string'&&/^data:image\/jpeg;base64,[a-z0-9+/=]+$/i.test(background)?'url('+background+')':'none';
  const cache=new Map(),tableBounds=bounds(state.body.table?.source);
  const statistics=rangeStatistics(state.body.cells,address=>evaluate(state.body.cells,address,new Set(),cache));
  const frozen=Math.min(12,state.body.frozenRows||0),visibleRows=new Set();
  for(let n=1;n<=frozen;n++)visibleRows.add(n);
  for(let n=firstRow;n<firstRow+50;n++)visibleRows.add(n);
  let frozenTop=0;
  for(const row of visibleRows){if(!rowVisible(state.body,row))continue;const tr=el('tr'),rh=el('th',String(row));rh.scope='row';if(markedRows.includes(row)||+active.slice(1)===row)rh.className='head-active';
   rh.onclick=e=>{
    if(e.shiftKey&&rowAnchor!==null){const start=Math.min(row,rowAnchor);markedRows=Array.from({length:Math.abs(row-rowAnchor)+1},(_,i)=>start+i);}
    else if(e.ctrlKey||e.metaKey||addRowsByTouch){markedRows=markedRows.includes(row)?markedRows.filter(n=>n!==row):[...markedRows,row].sort((a,b)=>a-b);rowAnchor=row;}
    else{markedRows=[row];rowAnchor=row;}
    active='A'+row;anchor=active;drawGrid();grid.querySelector('[data-address="'+active+'"]')?.focus();
   };headerMenu(rh,'row','A'+row);grip(rh,false,row);tr.append(rh);tr.style.height=(state.body.heights[row]||30)+'px';
   for(const c of cols){const a=c+row;const merged=(state.body.merges||[]).find(r=>{const [lo,hi]=r.split(':');return lo.slice(1)===String(row)&&lo[0]<=c&&hi[0]>=c;});if(merged&&!merged.startsWith(a+':'))continue;const td=el('td'),record=state.body.cells[a]||{};if(merged)td.colSpan=merged.split(':')[1].charCodeAt(0)-c.charCodeAt(0)+1;td.tabIndex=a===active?0:-1;td.dataset.address=a;td.setAttribute('aria-label',a);td.style.cssText='cursor:cell;border:1px solid #d1dadd;padding:2px 6px;white-space:nowrap;max-width:270px;overflow:hidden;text-overflow:ellipsis;color:#1c313a';
    td.style.verticalAlign=record.vertical||'middle';td.style.textAlign=record.align||(typeof evaluate(state.body.cells,a,new Set(),cache)==='number'?'left':'right');td.style.backgroundColor=record.fill||(grid.style.backgroundImage!=='none'?'rgba(255,255,255,.7)':'white');td.style.color=record.color||'';td.style.fontWeight=record.bold?'700':'400';td.style.fontFamily=record.font||'inherit';td.style.fontStyle=record.italic?'italic':'normal';td.style.textDecoration=record.underline?'underline':'';if(selected.has(a)&&a!==active)td.style.boxShadow='inset 0 0 0 100px #46916d26';td.style.fontSize=(record.size||14)+'px';
    if(record.wrap){td.style.whiteSpace='normal';td.style.overflowWrap='anywhere';td.style.width=(state.body.widths[c]||85)+'px';td.style.maxWidth=td.style.width;}
    if(a===active){td.style.outline='2px solid #148266';td.style.outlineOffset='-2px';}
    if(a===active&&edit){
     const inp=el('input');inp.maxLength=350;inp.value=record.raw||'';inp.style.width='100%';inp.setAttribute('aria-label','تحرير '+a);let ended=false;
     function commit(){if(ended)return;ended=true;edit=false;if(valid(a,inp.value)){(state.body.cells[a]||={}).raw=inp.value;expandTable(state.body,a,inp.value);ui.touch();}}
     inp.onblur=()=>{commit();queueMicrotask(()=>{if(!edit&&grid.contains(inp))drawGrid();});};
     inp.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'||e.key==='Tab'){e.preventDefault();commit();if(e.key==='Enter'&&(e.ctrlKey||e.metaKey))choose(a);else move(e.key==='Tab'?1:0,e.key==='Enter'?1:0);}else if(e.key==='Escape'){e.preventDefault();ended=true;choose(a);}};td.append(inp);
    }else {
     const value=evaluate(state.body.cells,a,new Set(),cache);
     td.textContent=displayValue(value,record);if(record.angle){const label=el('span',td.textContent);label.style.display='inline-block';label.style.transform='rotate('+Number(record.angle)+'deg)';td.replaceChildren(label);}
     if(record.icon){const icon=iconElement(record.icon);if(icon)td.append(icon);}
     if(tableBounds&&row>=tableBounds.top&&row<=tableBounds.bottom&&c>=tableBounds.left&&c<=tableBounds.right){
      if(row===tableBounds.top){
       td.style.backgroundColor='#286650';td.style.color='white';
       const pick=button('▾',()=>tableMenu(c));pick.setAttribute('aria-label','فرز وتصفية '+(record.raw||c));pick.onclick=e=>{e.stopPropagation();tableMenu(c);};td.append(pick);
      }else if(!record.fill&&row%2===0)td.style.backgroundColor='#e4f2e9';
     }
     if(matchesRule(record.between,value))td.style.backgroundColor=record.between.color;
     if(record.rangeStyle && String(record.raw??'').trim()){
      const paint=rangePaint(record.rangeStyle.mode,value,statistics.get(record.rangeStyle.group));
      if(paint.highlight)td.style.backgroundColor='#b9ead5';
      if(paint.percent!==undefined)td.style.backgroundImage='linear-gradient(to '+(value<0?'left':'right')+', #99cde9 '+paint.percent+'%, transparent '+paint.percent+'%)';
     }
     if(record.spark)drawSpark(td,sparkValues(state.body.cells,row,record.spark.columns,(cells,key)=>evaluate(cells,key,new Set(),cache)),record.spark.markers,record.spark.lineColor,record.spark.markerColor);
     if(a===active&&record.choices?.length){const picker=select('اختيار قيمة '+a,[['','اختر'],...record.choices.map(v=>[v,v])],v=>write(v));picker.value=record.raw||'';picker.disabled=!!(state.body.protected&&record.locked);picker.onclick=e=>e.stopPropagation();td.append(picker);}
     td.onclick=e=>{if(extendByTouch){extendByTouch=false;rangeButton.setAttribute('aria-pressed','false');choose(a,true);}else if(e.shiftKey||active!==a)choose(a,e.shiftKey);else editCell(a);};td.ondblclick=()=>editCell(a);
     td.onkeydown=e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const dir=state.body.dir==='rtl'?-1:1;
      const moves={ArrowLeft:[-dir,0],ArrowRight:[dir,0],ArrowUp:[0,-1],ArrowDown:[0,1],Tab:[e.shiftKey?-1:1,0]};
      if(moves[e.key]){e.preventDefault();move(...moves[e.key],e.shiftKey&&e.key!=='Tab');}
      else if(['Delete','Backspace'].includes(e.key)){e.preventDefault();clearContents();}
      else if(e.key==='Enter'||e.key==='F2'){e.preventDefault();editCell(a);}
      else if(e.key.length===1){e.preventDefault();editCell(a,e.key);}
     };
    }
    if(a===active&&!edit&&!state.body.protected){
     const handle=el('span');handle.title='اسحب أفقيًا أو لأسفل للتعبئة';handle.style.cssText='position:absolute;bottom:0;inset-inline-end:0;width:9px;height:9px;background:#167953;cursor:crosshair;touch-action:none';td.style.position='relative';td.append(handle);
     handle.onclick=e=>e.stopPropagation();
     handle.onpointerdown=e=>{e.preventDefault();e.stopPropagation();handle.setPointerCapture(e.pointerId);};
     handle.onpointerup=e=>{const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('td[data-address]');if(!grid.contains(target)||!target)return;
      const end=target.dataset.address;const across=end.slice(1)===a.slice(1)&&end[0]>a[0];if(!across&&(end[0]!==a[0]||+end.slice(1)<=row))return;const filled=(across?fillAcross:fillDown)(state.body.cells,a,end);const targets=Object.keys(filled).filter(k=>filled[k]?.raw!==state.body.cells[k]?.raw);if(targets.some(k=>!valid(k,filled[k].raw)))return;for(const k of targets)keepRule(state.body.cells[k],filled[k]);state.body.cells=filled;anchor=a;active=end;ui.touch();drawGrid();};
    }
    tr.append(td);
   }if(row<=frozen){for(const cell of tr.children){cell.style.position='sticky';cell.style.top=frozenTop+'px';cell.style.zIndex='2';cell.style.backgroundColor=cell.style.backgroundColor||'white';}frozenTop+=state.body.heights[row]||30;}grid.append(tr);
  }
 }
 function shades(prop,txt,def){const n=el('input');n.type='color';n.value=def;n.oninput=()=>format(prop,n.value);return field(txt,n);}
 let clipboard=null;
 function copy(){const positions=new Map(markedRows.map((r,i)=>[r,i]));clipboard=range().map(a=>({a,offset:positions.get(Number(a.slice(1))),c:structuredClone(state.body.cells[a]||{raw:''})}));ui.notify('نُسخت الخلايا المحددة.');}
 function paste(){if(!clipboard?.length){ui.notify('انسخ خلية أو نطاقًا أولًا.');return;}const origin=clipboard[0].a;
  const updates={};for(const {a,c,offset} of clipboard){const col=cols.indexOf(active[0])+cols.indexOf(a[0])-cols.indexOf(origin[0]),row=+active.slice(1)+(offset??(Number(a.slice(1))-Number(origin.slice(1))));if(row>=1&&row<=10000&&col>=0&&col<cols.length){const fresh=structuredClone(c);if(fresh.raw.startsWith('='))fresh.raw=copyFormula(fresh.raw,col-cols.indexOf(a[0]),row-Number(a.slice(1)));const target=cols[col]+row;if(!valid(target,fresh.raw))return;keepRule(state.body.cells[target],fresh);updates[target]=fresh;}}
  Object.assign(state.body.cells,updates);ui.touch();drawGrid();}
 function mergeSelection(){if(blocked())return;
  const previous=(state.body.merges||[]).find(r=>r.startsWith(active+':'));
  if(previous){state.body.merges=state.body.merges.filter(r=>r!==previous);}
  else{try{state.body=mergedRow(state.body,anchor,active);active=anchor=[anchor,active].sort()[0];}catch(err){ui.notify(err.message);return;}}
  ui.touch();drawGrid();
 }
 function structure(axis,insert){if(blocked())return;
  const at=axis==='row'?Number(active.slice(1)):active.charCodeAt(0)-64;
  try{let next=state.body;const indices=axis==='row'&&markedRows.length?[...markedRows].reverse():[at];
   for(const index of indices)next=shiftSheet(next,axis,index,insert);
   state.body=next;markedRows=[];rowAnchor=null;anchor=active;ui.touch();drawGrid();}catch(err){ui.notify(err.message);}
 }
 function formatTable(){if(blocked())return;
  const source=el('input'),notice=el('output');source.value=anchor+':'+active;source.dir='ltr';
  ui.dialog('تنسيق كجدول',[field('نطاق الجدول مع العناوين',source),notice],[['موافق',()=>{
   const text=source.value.trim().toUpperCase(),b=bounds(text);
   if(!b){notice.textContent='حدّد صف العناوين وصف بيانات واحدًا على الأقل.';return false;}
   if(state.body.table&&state.body.table.source!==text){notice.textContent='أزل تنسيق الجدول الحالي قبل إنشاء جدول بديل.';return false;}
   state.body.table={source:text,filters:{}};ui.touch();drawGrid();
  }]]);
 }
 function tableMenu(col){
  const t=state.body.table,b=bounds(t.source);if(!b)return;
  const values=[...new Set(Array.from({length:b.bottom-b.top},(_,i)=>String(evaluate(state.body.cells,col+(i+1+b.top)))))];
  const choice=select('القيم المعروضة',[['all','تحديد الكل'],...values.map((v,i)=>[String(i),v||'(فارغ)'])],()=>{});
  const prior=t.filters?.[col],allowed=Array.isArray(prior)?prior:[prior];
  choice.multiple=true;choice.size=Math.min(8,values.length+1);
  for(const opt of choice.options)opt.selected=opt.value==='all'?prior==null:allowed.includes(values[Number(opt.value)]);
  const comparisons=[['contains','يحتوي على'],['atLeast','أكبر من أو يساوي'],['greater','أكبر من'],['less','أصغر من']];
  function ruleEditor(rule){
   const value=el('input');
   const op=select('نوع المقارنة',comparisons,()=>update());
   op.value=rule?.operator||'contains';
   function update(){value.type=op.value==='contains'?'text':'number';value.step='any';}
   update();value.value=rule?.value??'';
   return {fields:[field('الشرط',op),field('قيمة المقارنة',value)],read(){
    if(value.validity.badInput)throw Error('أدخل قيمة عددية صالحة.');
    const raw=value.value.trim();
    return raw?{operator:op.value,value:op.value==='contains'?raw:Number(raw)}:null;
   }};
  }
  const first=ruleEditor(prior?.rules?.[0]??prior),next=ruleEditor(prior?.rules?.[1]);
  const join=select('العلاقة بين الشرطين',[['and','و'],['or','أو']],()=>{});join.value=prior?.join??'and';
  const custom=el('details');custom.open=!!(prior?.operator||prior?.rules);
  custom.append(el('summary','تصفية مخصصة'),...first.fields,field('العلاقة بين الشرطين',join),...next.fields);
  choice.onchange=()=>{custom.open=false};
  const error=el('output');
  const cols=Array.from({length:b.right.charCodeAt(0)-b.left.charCodeAt(0)+1},(_,i)=>String.fromCharCode(b.left.charCodeAt(0)+i)).filter(c=>c!==col);
  const second=select('ثم حسب',[['','بدون مستوى ثانٍ'],...cols.map(c=>[c,String(evaluate(state.body.cells,c+b.top)||c)])],()=>{});
  const direction=select('ترتيب المستوى الثاني',[['asc','تصاعدي'],['desc','تنازلي']],()=>{});
  function sort(desc){if(blocked())return;sortRecords(state.body,col,desc,second.value?{col:second.value,descending:direction.value==='desc'}:null);ui.touch();drawGrid();}
  ui.dialog('فرز وتصفية',[choice,custom,error,field('ثم حسب',second),field('ترتيب المستوى الثاني',direction)],[['فرز تصاعدي',()=>sort(false)],['فرز تنازلي',()=>sort(true)],['تطبيق التصفية',()=>{
   t.filters||={};const picks=[...choice.selectedOptions].map(o=>o.value);
   let rules=[];
   if(custom.open){try{rules=[first.read(),next.read()].filter(Boolean)}catch(e){error.textContent=e.message;return false;}}
   if(rules.length)t.filters[col]=rules.length===1?rules[0]:{join:join.value,rules};
   else if(!picks.length||picks.includes('all')){
    if(col==='A'&&['animal-habitats','produce-types'].includes(task?.id||task))completedLookup(state.body);
    delete t.filters[col];
   }
   else {const chosen=picks.map(i=>values[Number(i)]);t.filters[col]=chosen.length===1?chosen[0]:chosen;}ui.touch();drawGrid();
  }]]);
 }
 function home(){const rb=ui.ribbon;rb.append(group('أنماط',button('تنسيق كجدول',formatTable),button('إزالة تنسيق الجدول',()=>{delete state.body.table;ui.touch();drawGrid();})),group('الحافظة',command('لصق','▤',paste),command('نسخ','▥',copy,true)),
  group('تحليل سريع',button('مخططات',()=>chartDialog()),button('تنسيق',betweenDialog),button('مخططات مصغّرة',sparkDialog)),group('تعبئة ورقم',button('تنسيق شرطي',betweenDialog),rangeStylePicker(),button('تعبئة أفقية',()=>{if(active[0]===anchor[0]){ui.notify('حدد خلية المصدر والأعمدة التالية.');return;}state.body.cells=fillAcross(state.body.cells,anchor,active);ui.touch();drawGrid();}),button('تعبئة لأسفل',()=>{if(active.slice(1)===anchor.slice(1)){ui.notify('حدد الخلية المصدر والخلايا التي أسفلها.');return;}state.body.cells=fillDown(state.body.cells,anchor,active);ui.touch();drawGrid();}),field('تنسيق الرقم',select('تنسيق الرقم',[['auto','تلقائي'],['percent','نسبة مئوية'],['date','تاريخ ميلادي'],['hijri','تاريخ هجري'],['hijri-datetime','تاريخ هجري ووقت'],['datetime','تاريخ ووقت'],['sar','عملة · ريال سعودي']],v=>format('numberStyle',v))),field('المنازل العشرية',select('عدد المنازل العشرية',[['','اختر'],...[0,1,2,3,4].map(n=>[n,n])],v=>{if(v!=='')format('decimals',Number(v));}))),group('خط',select('نوع الخط',['Arial','Tahoma','Georgia','monospace'].map(v=>[v,v]),v=>format('font',v)),select('حجم الخط',[12,14,16,18,22,26].map(n=>[n,n]),v=>format('size',Number(v))),command('غامق','B',()=>format('bold',!cell().bold),true),command('مائل','𝑰',()=>format('italic',!cell().italic),true),command('تسطير','U̲',()=>format('underline',!cell().underline),true),shades('color','لون الخط','#143329'),shades('fill','تعبئة','#e1f7de')),
  group('محاذاة',field('المحاذاة الرأسية',select('المحاذاة الرأسية',[['top','أعلى'],['middle','وسط'],['bottom','أسفل']],v=>format('vertical',v))),button('دمج وتوسيط / إلغاء الدمج',mergeSelection),button('التفاف النص',()=>format('wrap',!cell().wrap)),field('اتجاه النص',select('زاوية النص',[0,45,-45,90,-90].map(n=>[n,n+'°']),v=>format('angle',Number(v)))),...['right','center','left'].map((v,i)=>command(['يمين','وسط','يسار'][i],['⇥','≡','⇤'][i],()=>format('align',v),true))),
  group('خلايا',button('مسح محتويات التحديد',clearContents),button('إدراج صف',()=>structure('row',true)),button('إدراج عمود',()=>structure('column',true)),button('حذف صف',()=>structure('row',false)),button('حذف عمود',()=>structure('column',false)),sizeField(true),sizeField(false),button('احتواء تلقائي لعرض العمود',autoFitColumns)));}
 function autoFitColumns(columns){
  const measure=document.createElement('canvas').getContext('2d'), selected=Array.isArray(columns)?columns:cols.slice(Math.min(cols.indexOf(active[0]),cols.indexOf(anchor[0])),Math.max(cols.indexOf(active[0]),cols.indexOf(anchor[0]))+1);
  const cache=new Map();
  for(const col of selected){
   let width=45;
   for(const [address,record] of Object.entries(state.body.cells)){
    if(address[0]!==col||!record.raw)continue;
    measure.font=(record.italic?'italic ':'')+(record.bold?'bold ':'')+(record.size||14)+'px '+(record.font||getComputedStyle(grid).fontFamily);
    width=Math.max(width,Math.ceil(measure.measureText(String(evaluate(state.body.cells,address,new Set(),cache))).width)+16);
   }
   state.body.widths[col]=Math.min(340,width);
  }
  ui.touch();drawGrid();
 }
 function sizeField(horizontal){const title=horizontal?'عرض العمود':'ارتفاع الصف',options=horizontal?[85,110,145,185,230]:[30,40,55,70];return field(title,select(title,options.map(n=>[n,n]),v=>{for(const address of range()){if(horizontal)state.body.widths[address[0]]=+v;else state.body.heights[address.slice(1)]=+v;}ui.touch();drawGrid();}));}
 function pageSetup(){
  const settings={...defaults,...state.body.print};
  const orientation=select('اتجاه الصفحة',[['portrait','عمودي'],['landscape','أفقي']],()=>{});orientation.value=settings.orientation;
  const paper=select('حجم الورق',Object.keys(paperSizes).map(name=>[name,name]),()=>{});
  paper.value=Object.hasOwn(paperSizes,settings.paper)?settings.paper:'A4';
  const fields=[field('الاتجاه',orientation),field('حجم الورق',paper)],margins={};
  for(const [k,label] of Object.entries({top:'أعلى',right:'يمين',bottom:'أسفل',left:'يسار'})){
   const i=el('input');i.type='number';i.min=0;i.max=5;i.step=.1;i.value=settings[k];margins[k]=i;fields.push(field('هامش '+label+' (سم)',i));
  }
  const x=el('input'),y=el('input');x.type=y.type='checkbox';x.checked=settings.centerX;y.checked=settings.centerY;fields.push(field('توسيط أفقي',x),field('توسيط عمودي',y));
  ui.dialog('إعداد الصفحة',fields,[['موافق',()=>{
   for(const [k,i] of Object.entries(margins)){if(!i.value||!i.reportValidity())return false;settings[k]=Number(i.value);}
   state.body.print={...settings,paper:paper.value,orientation:orientation.value,centerX:x.checked,centerY:y.checked};ui.touch();
  }]]);
 }
 function printLabels(){
  const header=el('input'),footer=el('input');header.maxLength=footer.maxLength=160;
  header.value=state.body.headerText||'';footer.value=state.body.footerText||'';
  const position=select('موضع ترقيم الصفحة',[['','بدون ترقيم'],['left','يسار التذييل'],['center','وسط التذييل'],['right','يمين التذييل']],()=>{});
  position.value=state.body.pageNumberPosition||'';
  ui.dialog('رأس وتذييل الطباعة',[field('الرأس',header),field('التذييل',footer),field('رقم الصفحة من إجمالي الصفحات',position)],[['تطبيق',()=>{
   state.body.headerText=header.value.trim();state.body.footerText=footer.value.trim();state.body.pageNumberPosition=position.value;ui.touch();
  }]]);
 }
 function setPrintArea(){
  const selection=range();if(markedRows.length)return ui.notify('حدّد مستطيلًا من الخلايا.');
  state.body.printArea=[selection[0],selection.at(-1)];ui.touch();ui.notify('منطقة الطباعة: '+state.body.printArea.join(':'));
 }
 function printDialog(){
  const pages=worksheets(state.body),list=el('fieldset'),notice=el('output');
  const choice=select('نطاق الطباعة',[['sheet','ورقة العمل'],['selection','الخلايا المحددة'],['sheets','أوراق عمل محددة']],()=>{list.hidden=choice.value!=='sheets';});
  list.hidden=true;list.append(el('legend','اختر الأوراق'));
  const checks=pages.map((page,i)=>{const check=el('input');check.type='checkbox';check.checked=i===(state.body.sheetIndex||0);list.append(field(page.sheetName,check));return check;});
  ui.dialog('طباعة',[choice,list,notice],[['معاينة الطباعة',()=>{
   try{
    const chosen=choice.value==='sheets'?pages.filter((_,i)=>checks[i].checked):[state.body];
    if(!chosen.length)throw Error('اختر ورقة واحدة على الأقل.');
    const selection=choice.value==='selection'?range():null;
    state.lastPrintSheets=preview(state.body,selection,chosen);
    if(chosen.includes(state.body))state.body.lastPreviewPaper=state.body.print?.paper||'A4';
    state.body.lastPrintSelection=selection?{first:selection[0],last:selection.at(-1),orientation:state.body.print?.orientation||'portrait'}:null;
    ui.touch();
   }catch(err){notice.textContent=err.message;return false;}
  }]]);
 }
 function layout(){ui.ribbon.append(group('خلفية ورقة العمل',button('خلفية',sheetBackground)),group('رأس الصفحة',button('تحرير الرأس والتذييل',printLabels),button('تبديل التاريخ والوقت',()=>{state.body.headerDateTime=!state.body.headerDateTime;ui.notify(state.body.headerDateTime?'أضيف التاريخ والوقت إلى رأس الطباعة.':'أزيل التاريخ والوقت.');ui.touch();})));ui.ribbon.append(group('إعداد الصفحة',button('تعيين منطقة الطباعة',setPrintArea),button('مسح منطقة الطباعة',()=>{delete state.body.printArea;ui.touch();ui.notify('مُسحت منطقة الطباعة.');}),button('الاتجاه والهوامش',pageSetup)));ui.ribbon.append(group('خيارات الورقة',button('تبديل اتجاه الورقة',()=>{state.body.dir=state.body.dir==='rtl'?'ltr':'rtl';ui.touch();drawGrid();})),group('حجم الخلايا',sizeField(true),sizeField(false)));}
 function insertFunction(name){
  if(name==='IF'){
   const test=el('input'),yes=el('input'),no=el('input');test.dir='ltr';test.placeholder='D4>5';yes.placeholder='"مكلفة"';no.placeholder='"رخيصة"';
   ui.dialog('وسيطات IF',[field('الاختبار المنطقي',test),field('عند تحقق الشرط',yes),field('عند عدم تحققه',no)],[['إدراج',()=>{if(![test,yes,no].every(i=>i.value.trim()))return false;write('=IF('+[test,yes,no].map(i=>i.value.trim()).join(',')+')');}]]);return;
  }
  if(['TODAY','NOW'].includes(name)){write('='+name+'()');return;}
  const signatures={
   LEFT:[['النص','DAY(C2)'],['عدد الأحرف (اختياري)','2']],
   MID:[['النص','MONTH(C2)'],['موضع البدء','1'],['عدد الأحرف','2']],
   RIGHT:[['النص','YEAR(C2)'],['عدد الأحرف (اختياري)','4']],
   SUBSTITUTE:[['النص','A2'],['النص القديم','A2'],['النص الجديد','"أحمد وليد"'],['رقم التكرار (اختياري)','1']],
   POWER:[['الأساس','A2'],['الأس','B2']],DAY:[['التاريخ','C2']],MONTH:[['التاريخ','C2']],YEAR:[['التاريخ','C2']]
  };
  if(signatures[name]){
   const slots=signatures[name],inputs=slots.map(([,example])=>{const input=el('input');input.dir='auto';input.placeholder=example;return input;});
   const preview=el('output');
   const formula=()=>{
    const values=inputs.map(input=>input.value.trim());
    if(!values.at(-1)&&slots.at(-1)[0].includes('اختياري'))values.pop();
    if(values.some(value=>!value))return '';
    if(name==='SUBSTITUTE')for(let i=0;i<3;i++){
     const value=values[i];
     if(!value.startsWith('"')&&!/^\$?[A-Z]\$?\d+$|^[A-Z]+\(/i.test(value))values[i]='"'+value.replaceAll('"','""')+'"';
    }
    return '='+name+'('+values.join(';')+')';
   };
   for(const input of inputs)input.oninput=()=>{
    const raw=formula();
    preview.textContent=raw?'الناتج: '+evaluate({...state.body.cells,[active]:{raw}},active):'';
   };
   ui.dialog('وسيطات '+name,[...inputs.map((input,i)=>field(slots[i][0],input)),preview],[['إدراج',()=>{
    const raw=formula();if(!raw){preview.textContent='أكمل الوسيطات المطلوبة.';return false;}write(raw);
   }]]);return;
  }
  if(['CONCAT','LEN'].includes(name)){
   const args=el('input');args.dir='ltr';args.placeholder=({LEN:'D4',CONCAT:'B4," ",C4',LEFT:'A2,2',RIGHT:'A2,2',MID:'A2,4,2',SUBSTITUTE:'A2,"/","-"'}[name]);
   ui.dialog(name,[field('وسيطات الدالة',args)],[['إدراج',()=>{if(!args.value.trim())return false;write('='+name+'('+args.value+')');}]]);return;
  }
  const selection=range(),single=selection.length===1;
  const inp=el('input');inp.dir='ltr';inp.value=single?'':selection[0]+':'+selection.at(-1);inp.placeholder='A1:A5';
  ui.dialog(name,[field('النطاق',inp)],[['إدراج',()=>{
   const ref=inp.value.trim().toUpperCase();
   if(!/^[A-Z][1-9]\d{0,4}(?::[A-Z][1-9]\d{0,4})?$/.test(ref)||ref.split(':').some(a=>Number(a.slice(1))>10000)){ui.notify('أدخل نطاقًا صالحًا.');return false;}
   if(!single){const last=selection.at(-1),row=Number(last.slice(1))+1,dest=selection[0][0]+row;if(row>10000||state.body.cells[dest]?.raw){ui.notify('اختر خلية فارغة للنتيجة ثم أدخل النطاق.');return false;}active=anchor=dest;reveal(row);}
   write('='+name+'('+ref+')');
  }]]);
 }
 function functions(){ui.ribbon.append(group('مكتبة الدالات',...['SUM','AVERAGE','MIN','MAX','COUNT','TODAY','NOW','CONCAT','LEN','LEFT','RIGHT','MID','SUBSTITUTE','DAY','MONTH','YEAR','POWER','IF'].map(name=>button(name,()=>insertFunction(name)))));}
 function validation(){
  if(blocked())return;
  const box=el('textarea');box.maxLength=1000;box.value=(state.body.cells[active]?.choices||[]).join('، ');
  const rule=state.body.cells[active]?.validation,low=el('input'),high=el('input'),message=el('input');
  low.type=high.type='number';low.step=high.step='any';low.value=rule?.min??'';high.value=rule?.max??'';message.maxLength=180;message.value=rule?.message||'';
  const strictMin=el('input'),strictMax=el('input');strictMin.type=strictMax.type='checkbox';strictMin.checked=!!rule?.strictMin;strictMax.checked=!!rule?.strictMax;
  const excludeMin=field('استبعاد الحد الأدنى',strictMin),excludeMax=field('استبعاد الحد الأعلى',strictMax);
  const listField=field('مصدر القائمة (قيم مفصولة بفاصلة)',box),lo=field('الحد الأدنى',low),hi=field('الحد الأعلى',high),alert=field('رسالة الخطأ الاختيارية',message);
  const kind=select('السماح',[['list','قائمة'],['decimal','عدد عشري'],['integer','عدد صحيح'],['any','أي قيمة']],refresh);kind.value=rule?.kind||'list';
  function refresh(){listField.hidden=kind.value!=='list';excludeMin.hidden=excludeMax.hidden=lo.hidden=hi.hidden=alert.hidden=!['decimal','integer'].includes(kind.value);}
  const hint=el('input');hint.maxLength=180;hint.value=state.body.cells[active]?.inputHint||'';
  refresh();ui.dialog('التحقق من صحة البيانات',[field('السماح',kind),listField,lo,excludeMin,hi,excludeMax,alert,field('رسالة عند تحديد الخلية',hint)],[['تطبيق',()=>{
   const min=low.value===''?null:low.valueAsNumber,max=high.value===''?null:high.valueAsNumber;
   if(!lo.hidden&&(low.validity.badInput||high.validity.badInput||(min!=null&&max!=null&&(min>max||min===max&&(strictMin.checked||strictMax.checked))))){ui.notify('راجع حدود النطاق.');return false;}
   const choices=kind.value==='list'?listOptions(box.value):[];
   for(const a of range()){const c=state.body.cells[a]||={raw:''};c.choices=choices;
    if(kind.value!=='any'&&hint.value.trim())c.inputHint=hint.value.trim();else delete c.inputHint;
    if(['decimal','integer'].includes(kind.value))c.validation={kind:kind.value,min,max,strictMin:min!=null&&strictMin.checked,strictMax:max!=null&&strictMax.checked,message:message.value.trim()};else delete c.validation;}
   ui.touch();drawGrid();
  }]]);
 }
 function sheetReview(){ui.ribbon.append(group('حماية',button('تأمين الخلايا المحددة',()=>{if(!blocked())format('locked',true);}),button('إلغاء تأمين الخلايا المحددة',()=>{if(!blocked())format('locked',false);}),button(state.body.protected?'إلغاء حماية الورقة':'حماية الورقة',()=>{state.body.protected=!state.body.protected;ui.touch();render();})));}
 function sheetBackground(){
  const input=el('input');input.type='file';input.accept='image/png,image/webp,image/jpeg';
  const body=state.body;input.onchange=async()=>{try{if(!input.files.length)return;const pic=await pictureFromFile(input.files[0]);if(state.body!==body||!host.isConnected)return;body.background=pic.src;ui.touch();drawGrid();}catch(e){ui.notify(e.message);}};input.click();
 }
 function dataTab(){
  ui.ribbon.append(group('التنبؤ',button('ورقة التنبؤ',async()=>{const {forecastDialog}=await import('./forecast-ui.mjs');if(host.isConnected)forecastDialog(ui,state.body,async config=>{
   const {forecastSheet}=await import('./forecast.mjs'),pages=worksheets(state.body);
   const data=forecastSheet(state.body.cells,config);
   pages.push({...initial('free').body,...data,sheetName:'تنبؤ · '+nextName(pages)+' · '+(pages.length+1)});
   state.body=activate(pages,pages.length-1);active=anchor='A1';firstRow=1;ui.touch();render();
  });})));
  function geographyColumn(field){
   if(blocked())return;
   if(!extractField(state.body,bounds(state.body.table?.source),active[0],field))return ui.notify('حدّد عمود الدول المرتبطة داخل جدول واترك عمودًا فارغًا بجانبه.');
   ui.touch();drawGrid();
  }
  ui.ribbon.append(group('بيانات جغرافية من الكتاب',
   button('ربط الدول',()=>{
    if(blocked())return;
    const count=linkCountries(state.body.cells,range());if(count){ui.touch();drawGrid();}
    ui.notify(count?'رُبطت خلايا الدول: '+count:'حدّد أسماء دول من جدول ص338.');
   }),button('عرض البطاقة',()=>{
    const cell=state.body.cells[active],record=countryRecord(cell);
    if(!cell?.geography||!record)return ui.notify('اختر خلية دولة مرتبطة.');
    ui.dialog(record[0],[el('p','عدد السكان: '+record[1].toLocaleString('ar')),el('p','أكبر مدينة: '+record[2]),el('small','بيانات المثال في الكتاب ص338')],[]);
   }),button('إضافة عمود السكان',()=>geographyColumn('population')),button('إضافة عمود أكبر مدينة',()=>geographyColumn('city'))));
  ui.ribbon.append(group('أدوات البيانات',button('التحقق من صحة البيانات',validation)));
  const input=el('input');input.type='file';input.accept='.csv,text/csv';input.hidden=true;
  input.onchange=async()=>{
   const file=input.files[0];if(!file)return;
   try{
    if(file.size>650000)throw Error('تجاوز الملف حجم الاستيراد.');
    const cells=readCSV(await file.text());if(!host.isConnected)return;
    ui.dialog('استيراد CSV',[el('p','سيحل محتوى الملف محل خلايا الورقة الحالية. يمكنك إلغاء الاستيراد لحفظها أولًا.')],[['استيراد',()=>{
     state.body.cells=cells;delete state.body.table;state.body.merges=[];state.body.charts=[];active=anchor='A1';firstRow=1;ui.touch();render();
    }]]);
   }catch(err){ui.notify(err.message);}finally{input.value='';}
  };
  const excel=el('input');excel.type='file';excel.accept='.xlsx';excel.hidden=true;
  excel.onchange=async()=>{
   const f=excel.files[0];if(!f)return;
   try{const {readWorkbook}=await import('../studio/workbook-read.mjs');const sheets=await readWorkbook(f);if(!host.isConnected)return;
    const page=select('ورقة المصنف',sheets.map(([name],i)=>[String(i),name]),()=>{});
    ui.dialog('استيراد من Excel',[field('ورقة المصنف',page),el('p','سيحل محتوى الورقة المستوردة محل الورقة الحالية.')],[['استيراد',()=>{
     const [sheetName,source]=sheets[Number(page.value)];
     if(Object.keys(source).some(k=>!/^([A-Z])([1-9]\d{0,3}|10000)$/.test(k))){ui.notify('تتجاوز الورقة مساحة المعمل');return false}
     const pages=worksheets(state.body),index=state.body.sheetIndex||0;
     const imported={...initial('free').body,cells:Object.fromEntries(Object.entries(source).map(([k,v])=>[k,{raw:String(v)}])),sheetName};
     if(pages.some((p,i)=>i!==index&&p.sheetName===sheetName))imported.sheetName=nextName(pages);
     pages[index]=imported;state.body=pages.length===1?imported:activate(pages,index);
     active=anchor='A1';firstRow=1;ui.touch();render()
    }]]);
   }catch(err){ui.notify(err.message)}finally{excel.value=''}
  };
  ui.ribbon.append(group('مصنف Excel',button('استيراد XLSX',()=>{if(!blocked())excel.click()}),excel));
  const exportCSV=()=>{
   const blob=new Blob([writeCSV(state.body.cells)],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),link=el('a');link.href=url;link.download=(state.body.sheetName||'ورقة')+'.csv';ui.r.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
  };
  ui.ribbon.append(group('ملفات CSV',button('استيراد CSV',()=>{if(!blocked())input.click()}),button('تصدير CSV',exportCSV),input));
 }
 function rename(){const inp=el('input');inp.maxLength=40;inp.value=state.body.sheetName;ui.dialog('اسم ورقة العمل',[inp],[['تسمية',()=>{if(!inp.value.trim()||worksheets(state.body).some((p,i)=>i!==(state.body.sheetIndex||0)&&p.sheetName===inp.value.trim())){ui.notify('اختر اسمًا مميزًا لهذه الورقة.');return false;}state.body.sheetName=inp.value.trim();ui.touch();render();}]]);}
 let chartHost;
 function paintCharts(){
  if(!chartHost)return;chartHost.replaceChildren();drawDiagrams(chartHost,ui,state.body,paintCharts);
  for(const chart of state.body.charts||[]){
   const section=el('section'),plot=el('div',null,'sheet-chart');
   const heading=el('h3',chart.title);
   if(chart.titleEffect==='shadow'){heading.style.color='#205e80';heading.style.textShadow='1px 2px 2px #a0b9c9';}
   if(chart.style==='accent'){section.style.background='linear-gradient(#eff5f9,#fff)';section.style.border='1px solid #aac1d0';section.style.padding='10px';}
   section.append(heading,plot,button('تعديل المخطط',()=>chartDialog(chart)),button('حذف المخطط',()=>{state.body.charts.splice(state.body.charts.indexOf(chart),1);ui.touch();paintCharts()}));
   chartHost.append(section);try{drawChart(plot,chart,chartData(state.body.cells,chart.source,chart.byRows));const svg=plot.querySelector('svg');if(svg&&chart.width){svg.style.width=chart.width+'px';svg.style.maxWidth='100%';svg.style.height='auto';}}catch(err){plot.textContent='راجع نطاق بيانات المخطط.';}
  }
 }
 function rangeStylePicker(){
  const picker=select('قواعد تنسيق النطاق',[['','قواعد تنسيق النطاق'],...rangeStyles,['clear','إزالة تنسيق النطاق']],mode=>{
   if(mode)format('rangeStyle',mode==='clear'?null:{mode,group:crypto.randomUUID()});
   picker.value='';
  });
  return picker;
 }
 function betweenDialog(){
  const low=el('input'),high=el('input'),color=el('input'),msg=el('output');
  low.type=high.type='number';low.step=high.step='any';color.type='color';color.value='#ff0000';
  ui.dialog('تنسيق شرطي — بين',[field('من',low),field('إلى',high),field('لون التعبئة',color),msg],[['تطبيق',()=>{
   if(!Number.isFinite(low.valueAsNumber)||!Number.isFinite(high.valueAsNumber)||low.valueAsNumber>high.valueAsNumber){msg.textContent='أدخل حدين رقميين بالترتيب.';return false;}
   format('between',{min:low.valueAsNumber,max:high.valueAsNumber,color:color.value});
  }],['إزالة القاعدة',()=>format('between',null)]]);
 }
 function sparkDialog(){
  const source=el('input'),markers=el('input'),msg=el('output');source.dir='ltr';source.placeholder='B:C';markers.type='checkbox';
  const old=cell().spark||{},line=el('input'),dots=el('input');line.type=dots.type='color';
  line.value=old.lineColor||'#156481';dots.value=old.markerColor||'#912f46';
  source.value=old.columns||'';markers.checked=!!old.markers;
  ui.dialog('مخططات مصغرة للخلايا المحددة',[field('أعمدة البيانات في كل صف',source),field('لون الخط',line),field('تمييز نقاط البيانات',markers),field('لون العلامات',dots),msg],[['إدراج',()=>{
   const columns=sparkColumns(source.value);if(!columns.length||range().some(a=>columns.includes(a[0]))){msg.textContent='حدد عمود الإخراج خارج أعمدة البيانات وأدخل نطاقًا مثل B:C.';return false;}
   format('spark',{columns:columns[0]+':'+columns.at(-1),markers:markers.checked,lineColor:line.value,markerColor:dots.value});
  }],['إزالة المخطط',()=>format('spark',null)]]);
 }
 function chartDialog(existing){
  const source=el('input'),title=el('input'),msg=el('output');
  title.value=existing?.title||'مخطط البيانات';title.maxLength=80;source.dir='ltr';source.placeholder='A1:C9 أو B7:G7,B10:G10';source.value=existing?.source||anchor+':'+active;
  const type=select('نوع المخطط',[['column','أعمدة'],['column3d','أعمدة ثلاثية الأبعاد'],['line','خطي'],['pie','دائري'],['doughnut','دائري مجوف']],()=>{});type.value=existing?.kind||'column';
  const orientation=select('سلاسل البيانات',[['columns','من الأعمدة'],['rows','من الصفوف']],()=>{});orientation.value=existing?.byRows?'rows':'columns';
  const seriesIndex=el('input'),seriesColor=el('input');seriesIndex.type='number';seriesIndex.min=1;seriesIndex.max=101;seriesIndex.value=1;
  seriesColor.type='color';seriesColor.value=existing?.seriesColors?.[0]||'#246b94';let changedColor=false;
  seriesIndex.oninput=()=>{seriesColor.value=existing?.seriesColors?.[Number(seriesIndex.value)-1]||'#246b94';changedColor=false;};
  seriesColor.oninput=()=>{changedColor=true;};
  const width=el('input');width.type='number';width.min=240;width.max=1200;width.value=existing?.width||540;
  const labels=el('input');labels.type='checkbox';labels.checked=Boolean(existing?.labels);
  const style=select('نمط المخطط',[['plain','بسيط'],['accent','إطار وتدرج']],()=>{});style.value=existing?.style||'plain';
  const layout=select('التخطيط السريع',[['normal','عادي'],['values','قيم البيانات ومفتاح أسفل الرسم']],v=>{labels.checked=v==='values'});layout.value=existing?.layout||'normal';
  const titleEffect=select('نمط نص العنوان',[['plain','عادي'],['shadow','عنوان بارز بظل']],()=>{});titleEffect.value=existing?.titleEffect||'plain';
  const xTitle=el('input'),yTitle=el('input');
  xTitle.maxLength=yTitle.maxLength=80;xTitle.value=existing?.xTitle||'';yTitle.value=existing?.yTitle||'';
  ui.dialog(existing?'تعديل المخطط':'إدراج مخطط',[field('عنوان المخطط',title),field('نطاق البيانات',source),type,field('سلاسل البيانات',orientation),field('نمط المخطط',style),field('التخطيط السريع',layout),field('نمط نص العنوان',titleEffect),field('رقم سلسلة البيانات',seriesIndex),field('تعبئة السلسلة',seriesColor),field('عرض المخطط بالبكسل',width),field('تسميات البيانات (قيم أو نسب مئوية)',labels),field('عنوان المحور الأفقي',xTitle),field('عنوان المحور الرأسي',yTitle),msg],[['تطبيق',()=>{
   const chart={title:title.value.trim()||'مخطط البيانات',source:source.value.trim().toUpperCase(),kind:type.value,byRows:orientation.value==='rows',style:style.value,layout:layout.value,titleEffect:titleEffect.value,width:Math.min(1200,Math.max(240,width.valueAsNumber||540)),labels:labels.checked,xTitle:xTitle.value.trim(),yTitle:yTitle.value.trim()};
   try{const d=chartData(state.body.cells,chart.source,chart.byRows);if(!d.series.some(s=>s.points.some(Number.isFinite)))throw Error('اختر نطاقًا يحتوي على قيم رقمية.')}catch(err){msg.textContent=err.message;return false;}
   if(changedColor){
    const n=seriesIndex.valueAsNumber,count=chartData(state.body.cells,chart.source,chart.byRows).series.length;
    if(!Number.isInteger(n)||n<1||n>count){msg.textContent='اختر رقم سلسلة موجودة في النطاق.';return false;}
    chart.seriesColors={...existing?.seriesColors,[n-1]:seriesColor.value};
   }
   if(existing)Object.assign(existing,chart);else(state.body.charts||=[]).push(chart);
   ui.touch();paintCharts();
  }]]);
 }
 let rangeButton;
 function render(){markedRows=[];rowAnchor=null;addRowsByTouch=false;edit=false;extendByTouch=false;rows=Object.keys(state.body.cells).reduce((max,a)=>Math.max(max,Number(a.slice(1))||1),50);reveal(+active.slice(1));ui.work.replaceChildren();ui.tabset([['الصفحة الرئيسية',home],['تخطيط الصفحة',layout],['عرض',()=>ui.ribbon.append(group('تجميد الأجزاء',button('تجميد الصفوف أعلى الخلية',()=>{const n=Number(active.slice(1))-1;if(n>12)return ui.notify('اختر خلية ضمن أول ١٣ صفًا.');state.body.frozenRows=n;ui.touch();drawGrid();}),button('إلغاء التجميد',()=>{state.body.frozenRows=0;ui.touch();drawGrid();})))],['مراجعة',sheetReview],['صيغ',functions],['بيانات',dataTab],['إدراج',()=>ui.ribbon.append(group('رسومات توضيحية',button('أيقونات',()=>{
   if(blocked())return;
   chooseIcon(ui,cell().icon,icon=>{if(icon)cell().icon=icon;else delete cell().icon;ui.touch();drawGrid();});
  })),group('مخططات',button('إدراج مخطط',()=>chartDialog()),button('مخطط مصغّر',sparkDialog),button('SmartArt',()=>diagramEditor(ui,state.body,paintCharts)))) ]]);
  pos=el('input');pos.className='address';pos.setAttribute('aria-label','مربع الاسم');pos.dir='ltr';pos.onkeydown=e=>{if(e.key!=='Enter')return;const a=pos.value.trim().toUpperCase();if(/^[A-Z][1-9]\d{0,4}$/.test(a)&&Number(a.slice(1))<=10000)choose(a);else{pos.value=active;ui.notify('أدخل عنوانًا بين A1 وZ10000.');}};bar=el('input');bar.setAttribute('aria-label','شريط الصيغة');bar.maxLength=350;bar.dir='auto';bar.style.flex='1';bar.onchange=()=>write(bar.value);bar.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();write(bar.value);choose(active);}};
  const formula=el('div',null,'formula');formula.append(pos,el('span','ƒx','fx'),bar);grid=el('table');grid.style.cssText='border-collapse:collapse;background:white;min-width:100%;font-size:14px';const scroll=el('div',null,'gridbox');scroll.append(grid);
  const sheetTab=el('nav');sheetTab.setAttribute('aria-label','أوراق المصنف');
  const switchTo=(pages,index)=>{state.body=activate(pages,index);active=anchor='A1';firstRow=1;ui.touch();render();};
  worksheets(state.body).forEach((p,i)=>{const current=i===(state.body.sheetIndex||0),b=button(p.sheetName,()=>current?rename():switchTo(worksheets(state.body),i));b.className='sheet-tab';if(current){b.setAttribute('aria-current','page');b.title='إعادة تسمية ورقة العمل';}sheetTab.append(b);});
  if(state.body.table)sheetTab.append(button('نسخ الجدول الظاهر إلى ورقة جديدة',()=>{
   const pages=worksheets(state.body),rows=visibleTableValues(state.body),cells={};
   if(!rows.length)return;
   rows.forEach((row,i)=>row.forEach((raw,j)=>{if(raw!=='')cells[String.fromCharCode(65+j)+(i+1)]={raw};}));
   pages.push({...initial('free').body,sheetName:nextName(pages),cells});
   switchTo(pages,pages.length-1);
  }));
  sheetTab.append(button('إضافة ورقة',()=>{const pages=worksheets(state.body);pages.push({...initial('free').body,sheetName:nextName(pages)});switchTo(pages,pages.length-1);}));
  const removeSheet=button('حذف ورقة العمل',()=>{
   const pages=worksheets(state.body),index=state.body.sheetIndex||0;
   if(pages.length<2)return;
   function remove(){pages.splice(index,1);switchTo(pages,Math.min(index,pages.length-1));}
   if(Object.values(state.body.cells).some(c=>c.raw||c.icon)||state.body.charts?.length||state.body.diagrams?.length||state.body.background){
    ui.dialog('حذف ورقة عمل',[el('p','حذف «'+state.body.sheetName+'» ومحتوياتها من المصنف؟')],[['حذف',remove]]);
   }else remove();
  });
  removeSheet.disabled=worksheets(state.body).length<2;sheetTab.append(removeSheet);
  const controls=el('div',null,'sheet-navigation');
  rangeButton=button('تحديد نطاق باللمس',()=>{extendByTouch=!extendByTouch;rangeButton.setAttribute('aria-pressed',String(extendByTouch));if(extendByTouch){anchor=active;ui.notify('اضغط آخر خلية في النطاق.');}});
  const multi=button('تحديد عدة صفوف',()=>{addRowsByTouch=!addRowsByTouch;multi.setAttribute('aria-pressed',String(addRowsByTouch));});multi.setAttribute('aria-pressed','false');
  controls.append(multi,rangeButton,button('الصفوف السابقة',()=>choose(active[0]+Math.max(1,firstRow-50),extendByTouch)),button('الصفوف التالية',()=>choose(active[0]+Math.min(10000,firstRow+50),extendByTouch)));
  chartHost=el('div');if((task?.id||task)==='shape-areas')ui.work.append(measurementBoard());inputHint=el('p');inputHint.setAttribute('role','status');ui.work.append(formula,inputHint,controls,scroll,sheetTab,chartHost);drawGrid();
 }
 ui=shell(host,'الجداول الإلكترونية',state,onChange,()=>initial(task),render);ui.fileActions.push(['طباعة',printDialog]);host.addEventListener('keydown',printKey);render();
 function printKey(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='p'){e.preventDefault();printDialog();}}
 return ()=>host.removeEventListener('keydown',printKey);
}

export function mountReview(host,snapshot){
 const state=structuredClone(snapshot),pages=worksheets(state.body);
 const viewer=el('section'),surface=el('div'),details=el('details'),values=el('div');
 const picker=select('ورقة العمل المسلّمة',pages.map((page,i)=>[String(i),page.sheetName||'ورقة '+(i+1)]),v=>show(Number(v)));
 viewer.dir='rtl';surface.inert=true;values.style.overflowX='auto';
 details.append(el('summary','بيانات الخلايا والصيغ'),values);
 viewer.append(field('ورقة العمل المسلّمة',picker),details,surface);host.replaceChildren(viewer);
 let cleanup,index;
 function show(i){
  cleanup?.();index=i;picker.value=String(i);details.open=false;values.replaceChildren();
  cleanup=mount(surface,{...state,body:activate(pages,i)},()=>{});
 }
 details.ontoggle=()=>{
  if(!details.open||values.childElementCount)return;
  const cells=pages[index].cells,cache=new Map();
  const addresses=Object.keys(cells).filter(a=>/^[A-Z][1-9]\d*$/.test(a)&&cells[a]?.raw!=='');
  addresses.sort((a,b)=>Number(a.slice(1))-Number(b.slice(1))||a.charCodeAt(0)-b.charCodeAt(0));
  if(!addresses.length){values.append(el('p','لا توجد خلايا معبأة.'));return;}
  const table=el('table'),header=el('tr');
  for(const label of ['الخلية','القيمة المعروضة','الصيغة']){const th=el('th',label);th.scope='col';header.append(th);}
  table.append(header);
  for(const a of addresses){
   const cell=cells[a],raw=String(cell.raw??''),row=el('tr');
   row.append(el('td',a),el('td',displayValue(evaluate(cells,a,new Set(),cache),cell)),el('td',raw.trimStart().startsWith('=')?raw:''));
   table.append(row);
  }
  values.append(table);
 };
 show(state.body.sheetIndex||0);
 return ()=>cleanup?.();
}
