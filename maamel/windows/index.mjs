import {mobilePanel} from './mobile.mjs'
import {countries,pngDimensions} from './geography.mjs'
import {protectionPanel} from './protection.mjs'
import {drawMemory} from './memory-map.mjs'
import {drawSchedule} from './io-schedule.mjs'
import {displayDrive} from './maintenance.mjs'
import {isScan,scanner} from './scanner.mjs'
import {inventoryForm} from './inventory.mjs'
import {packEntry,unpackEntry,fileBytes} from './archive.mjs'
import {detailColumns,pinTargets,raceRoutes,projectImages,resolutions,properties,accessRule} from './model.mjs'
import {exercises} from './exercises.mjs'
import {animals, apply, children, initial, pathOf, valid} from './model.mjs'

const cssUrl = new URL('./style.css',import.meta.url).href
const h=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e}
const btn=(label,fn,cls)=>{const e=h('button',label,cls);e.type='button';e.onclick=fn;return e}
const apps={mobile:'أجهزة الجوال',protection:'الحماية من الفيروسات',memory:'تعيين عناوين الذاكرة',cpu:"محاكاة المعالج",schedule:"جدولة القرص والطابعة",...pinTargets,drives:"هذا الكمبيوتر الشخصي",processes:"مدير المهام",scanner:'الفاكس والمسح الضوئي',explorer:'مستكشف الملفات',paint:'الرسام',settings:'الإعدادات',calc:'الحاسبة',help:'الحصول على التعليمات',alarm:'المنبه',practice:'نشاط التصنيف'}
const roots=['desktop','docs','bin']
const icons={folder:'📁',text:'📄',image:'🖼️',drawing:'🎨',shortcut:'↗️',archive:'🗜️'}
const theme={jade:'radial-gradient(ellipse at 29% 35%,#1590af,transparent 55%),linear-gradient(118deg,#073b68,#096a94 65%,#06486b)',blue:'linear-gradient(135deg,#bad8f5,#5281ac)',dune:'linear-gradient(135deg,#f0dcc1,#c69671)'}
function paintCanvas(canvas,strokes){
  const g=canvas.getContext('2d');g.clearRect(0,0,canvas.width,canvas.height)
  g.fillStyle='white';g.fillRect(0,0,canvas.width,canvas.height)
  for(const stroke of strokes){g.strokeStyle=g.fillStyle=stroke.color;g.lineWidth=4;g.lineJoin=g.lineCap='round';g.beginPath()
    stroke.points.forEach(([x,y],i)=>i?g.lineTo(x*canvas.width,y*canvas.height):g.moveTo(x*canvas.width,y*canvas.height))
    if(stroke.points.length===1){g.arc(stroke.points[0][0]*canvas.width,stroke.points[0][1]*canvas.height,2,0,Math.PI*2);g.fill()}else g.stroke()
  }
}
export function mount(host,previous,onChange=()=>{},taskId=previous?.task??'animals',drive){
  host.replaceChildren()
  const link=h('link');link.rel='stylesheet';link.href=cssUrl
  const desk=h('section',undefined,'wm');desk.dir='rtl';desk.tabIndex=0;desk.setAttribute('aria-label','سطح المكتب التدريبي')
  const status=h('div','','wm-status');status.setAttribute('role','status')
  const bench=h('div',undefined,'wm-bench'),bar=h('div',undefined,'wm-bar')
  desk.append(bench,bar,status);host.append(link,desk)
  let state=valid(previous)?structuredClone(previous):initial(taskId),app='explorer',dir='docs',fileQuery='',selected='',clip=null,start=false,menu=null,modal=null,minimized=false,maximized=false
  let drawing=[],drawId='',color='#197060',calcValue='0',operand=null,operator=null,fresh=true
  if(Object.hasOwn(exercises,taskId))app='practice'
  let programmer=['binary-sum','hex-place','ascii-so'].includes(taskId);if(programmer)app='calc';
  let parallelIO=taskId==='parallel-io';
  if(['ios-home','android-home'].includes(taskId))app='mobile';
  if(taskId==='memory-map')app='memory';
  if(taskId==='cpu-cycle')app='cpu';
  if(['serial-io','parallel-io'].includes(taskId))app='schedule';
  if(taskId==='alarm')app='alarm'
  if(['display','restore-display'].includes(taskId))app='settings'
  let questionSet=Object.hasOwn(exercises,taskId)?taskId:'hardware',timer=0,unmounted=false,audioContext=null,lastAlarm=''
  let securityStep=0,view=state.columns?'details':'icons',settingsPane='display',brush='pen',paintFile=false,backStack=[],forwardStack=[]
  const gridNumbers=new Intl.NumberFormat('ar-SA')
  const lookup=id=>state.nodes.find(n=>n.id===id)
  function visibleChildren(parent){return children(state,parent).filter(n=>!n.hidden||state.settings.showHidden)}
  function report(msg){status.textContent=msg}
  function commit(op){
    try{const next=apply(state,op);state=next;onChange(structuredClone(next));return true}catch(e){report(e.message);return false}
  }
  function closeMenu(){menu?.remove();menu=null}
  function closeModal(){modal?.close();modal?.remove();modal=null}
  function dialog(title,build){
    closeMenu();closeModal();modal=h('dialog',undefined,'wm-dialog');const form=h('form');form.method='dialog'
    const name=h('strong',title);form.append(name)
    const dismiss=btn('إلغاء',closeModal)
    build(form,dismiss);modal.append(form);desk.append(modal);modal.showModal()
    modal.addEventListener('close',()=>{if(modal&&!modal.open){modal.remove();modal=null}},{once:true})
    const first=form.querySelector('input, textarea, select');if(first){first.focus();if(first.tagName==='INPUT')first.select()}
  }
  function ask(title,value,callback){
    dialog(title,(form,dismiss)=>{const input=h('input');input.value=value;input.maxLength=96;input.required=true;input.setAttribute('aria-label',title)
      const error=h('span');error.setAttribute('role','alert')
      const ok=h('button','تأكيد');ok.type='submit'
      form.append(input,error,ok,dismiss);form.onsubmit=e=>{e.preventDefault();if(callback(input.value)){closeModal();render()}else error.textContent=status.textContent}
    })
  }
  function create(kind){ask(kind==='folder'?'إنشاء مجلد':'إنشاء ملف نصي',kind==='folder'?'مجلد جديد':'مستند.txt',name=>commit({type:'create',kind,name,parent:dir}))}
  function rename(){const n=lookup(selected);if(n)ask('إعادة تسمية',n.name,name=>commit({type:'rename',id:n.id,name}))}
  function paste(){if(!clip)return;const success=commit({type:clip.action,id:clip.id,parent:dir});if(success){if(clip.action==='move')clip=null;render();report('تم اللصق.')}}
  function clipboard(action){if(!selected)return;clip={id:selected,action};render();report(action==='move'?'تم القص. افتح المجلد المطلوب ثم الصق.':'تم النسخ. افتح المجلد المطلوب ثم الصق.')}
  function take(type){if(commit({type,id:selected})){selected='';render();report(type==='trash'?'نُقل العنصر إلى السلة.':'استُعيد العنصر.')}} 
  function openDir(id,history=true){fileQuery='';if(id!==dir&&history){backStack.push(dir);forwardStack=[]}dir=id;selected='';app='explorer';minimized=false;start=false;render()}
  function launch(id){
    if(['web','slides','word','sheets'].includes(id)){location.hash='lab/'+id;return}
    paintFile=false;app=id;minimized=start=false;render()}
  let raceStarted=null
  function openFile(id,via=id){
    const n=lookup(id);if(!n)return
    if(dir==='bin'){selected=id;take('restore');return}
    if(n.kind==='shortcut'){
      const target=lookup(n.target)
      if(!target||target.kind==='shortcut'||pathOf(state,target.id).split(' / ')[0]===lookup('bin').name)return report('تعذر فتح الاختصار لأن العنصر الأصلي غير متاح.')
      return openFile(target.id,id)
    }
    if(n.kind==='folder')return openDir(id)
    if(n.kind==='archive')return showArchive(n)
    if(n.extractedFrom==='flag-guide'){
      const flags=children(state,n.parent).filter(f=>/^flag-[0-3]$/.test(f.extractedFrom)).sort((a,b)=>a.extractedFrom.localeCompare(b.extractedFrom));
      return dialog('آسيا الحالية',(form,close)=>{
        if(!flags.length){form.append(h('p','استخرج الأعلام بجوار الدليل لعرضها.'),close);return;}
        let slide=0;const area=h('section');
        function drawSlide(){
          const f=flags[slide],country=countries[Number(f.extractedFrom.slice(-1))],img=h('img');img.src=f.asset;img.alt='علم '+country;
          const prev=btn('السابق',()=>{slide--;drawSlide()}),next=btn('التالي',()=>{slide++;drawSlide()});
          prev.disabled=slide===0;next.disabled=slide===flags.length-1;
          area.replaceChildren(h('h3',country),img,h('p','الشريحة '+(slide+1)+' من '+flags.length),prev,next);
        }
        form.append(area,close);drawSlide();
      })
    }
    if(taskId==='shortcut-race'&&id==='timing-file'&&raceStarted!==null){
      const elapsed=Math.max(1,Math.round(performance.now()-raceStarted))
      if(commit({type:'race-open',id:via,elapsed})){
        raceStarted=null;render();report('زمن الفتح: '+(elapsed/1000).toFixed(2)+' ثانية')
      }
    }
    if(drive?.documentOf(n)){location.hash='lab/word/'+encodeURIComponent(n.id);return}
    if(n.kind==='drawing'){drawId=id;drawing=structuredClone(n.strokes);return launch('paint')}
    if(n.id==='map-process-file'){
      if(commit({type:'launch-map-viewer',id:n.id})){app='mapViewer';minimized=false;render();}
      return;
    }
    if(n.kind==='image'){
      if(n.asset==='worldMap'){
        if(state.settings.pngViewer!=='photos'){report('افتح خصائص الصورة لتعيين تطبيق الصور لملفات PNG.');return;}
        if(!commit({type:'open-world-map',id:n.id}))return;
      }
      if(isScan(n.asset))return dialog(n.name,(f,close)=>{const img=h('img');img.src=n.asset;img.alt=n.name;img.style.maxWidth='100%';f.append(img,close)})
      const a=animals.find(v=>v.id===n.asset)??projectImages[n.asset]
      return dialog(n.name,(f,dismiss)=>{const pic=h('div',a.symbol,'wm-picture');pic.setAttribute('role','img');pic.setAttribute('aria-label',a.name);f.append(pic,h('p',a.name),dismiss);dismiss.textContent='إغلاق'})
    }
    dialog(n.name,(f,dismiss)=>{const area=h('textarea');area.maxLength=50000;area.value=n.content;area.setAttribute('aria-label','محتوى الملف');f.append(area,btn('حفظ',()=>{if(commit({type:'write',id,content:area.value})){closeModal();report('حُفظ الملف.')}}),dismiss)})
  }
  function buttons(items,container){
    for(const [label,fn,disabled] of items){const b=btn(label,fn);b.disabled=!!disabled;container.append(b)}
  }
  function shortcut(parent){
    if(commit({type:'shortcut',id:selected,parent})){render();report('تم إنشاء الاختصار.')}
  }
  async function compress(id){
    const root=lookup(id)
    if(!root)return
    const entries=[]
    async function visit(item,parent){
      if(item.kind==='archive')throw Error('لا يدعم المعمل ضغط أرشيف داخل آخر.')
      entries.push(await packEntry(item,parent))
      for(const child of children(snapshot,item.id))await visit(child,item.id)
    }
    const snapshot=state
    try{
      await visit(root,null)
      if(state!==snapshot)return report('تغيرت الملفات أثناء الضغط. أعد المحاولة.')
      if(commit({type:'compress',id,entries})){render();report('أُنشئ المجلد المضغوط.')}
    }catch(error){report(error.message)}
  }
  function showInventory(location){dialog('جدول خصائص المشروع',(form,close)=>{inventoryForm(form,state,location,commit);form.append(close)})}
  function showArchive(n){
    dialog(n.name,(form,dismiss)=>{
      const destination=h('select')
      destination.setAttribute('aria-label','مجلد الاستخراج')
      for(const folder of state.nodes.filter(v=>v.kind==='folder'&&v.id!=='bin'&&!pathOf(state,v.id).startsWith(lookup('bin').name+' / '))){
        const option=h('option',pathOf(state,folder.id));option.value=folder.id;destination.append(option)
      }
      if(taskId==='green-project'||n.entries.some(e=>e.id==='plan'))form.append(btn('جدول خصائص المشروع',()=>showInventory(n.id)))
      destination.value=n.parent
      form.append(h('label','استخراج إلى'),destination)
      async function extract(entries){
        try{
          const items=[]
          for(const entry of entries)items.push({id:entry.id,file:await unpackEntry(entry)})
          if(commit({type:'extract',id:n.id,parent:destination.value,items})){closeModal();render();report('اكتمل الاستخراج.')}
        }catch(error){report(error.message)}
      }
      for(const entry of n.entries){
        const row=h('p',entry.name+' · '+entry.raw+' بايت ← '+entry.packed+' بايت')
        if(entry.kind!=='folder')row.append(btn('استخراج هذا الملف',()=>extract([entry])))
        form.append(row)
        if(['text','drawing'].includes(entry.kind)){
          const box=h('fieldset'),fields={};box.append(h('legend','سجل مقارنة الحجم · '+entry.name));
          for(const [key,title] of [['raw','الحجم الأصلي بالبايت'],['packed','الحجم المضغوط بالبايت'],['saving','نسبة التوفير % (لأقرب عدد صحيح)']]){
            const label=h('label',title),input=h('input');input.type='number';input.step='1';
            input.value=state.measurements?.[n.id]?.[entry.id]?.[key]??'';label.append(input);box.append(label);fields[key]=input;
          }
          box.append(h('small','نسبة التوفير = (الحجم الأصلي − الحجم المضغوط) ÷ الحجم الأصلي × ١٠٠'));
          const note=h('output');
          box.append(btn('حفظ المقارنة',()=>{
            if(Object.values(fields).some(input=>input.value===''||!Number.isSafeInteger(input.valueAsNumber))){note.textContent='أكمل الحقول بأعداد صحيحة.';return;}
            const values=Object.fromEntries(Object.entries(fields).map(([key,input])=>[key,input.valueAsNumber]));
            if(commit({type:'measure',id:n.id,entryId:entry.id,values}))note.textContent='حُفظت المقارنة.';
          }),note);form.append(box);
        }
      }
      form.append(btn('استخراج الكل',()=>extract(n.entries)),dismiss)
    })
  }
  function showProperties(){
    const n=lookup(selected);if(!n)return
    const values=properties(state,n),labels={kind:'نوع الملف',location:'الموقع',size:'الحجم بالبايت',created:'تاريخ الإنشاء (UTC)',modified:'تاريخ التعديل (UTC)'}
    dialog('خصائص '+n.name,(form,close)=>{
      const inputs={},record=taskId==='jpeg-preview'&&n.kind==='image'
      for(const [key,label] of Object.entries(labels)){
        form.append(h('p',label+' · '+values[key]))
        if(record){const field=h('input');field.maxLength=200;field.ariaLabel='سجّل '+label;field.placeholder=field.ariaLabel;field.value=state.propertyRecord?.id===n.id?state.propertyRecord.values[key]:'';form.append(field);inputs[key]=field}
      }
      if(n.kind==='image'&&/\.png$/i.test(n.name)&&dir!=='bin'){
        const label=h('label','التطبيق الافتراضي لصور PNG '),viewer=h('select');
        viewer.add(new Option('اختيار التطبيق',''));viewer.add(new Option('الصور','photos'));
        viewer.value=state.settings.pngViewer||'';label.append(viewer);form.append(label,btn('حفظ تطبيق فتح الصور',()=>{if(commit({type:'settings',settings:{pngViewer:viewer.value}}))report('حُفظ التطبيق الافتراضي.');}));
      }
      if(dir!=='bin')form.append(btn('الأمان',()=>dialog('أذونات '+n.name,(panel,dismiss)=>{
        function choice(title,options){
          const label=h('label',title),select=h('select');
          for(const [key,name] of options)select.add(new Option(name,key));
          label.append(select);panel.append(label);return select;
        }
        const account=choice('حساب تدريبي',[['guest','الضيف'],['student','الطالب'],...(state.localAccounts||[]).map(a=>[a.id,a.name])]);
        const rule=choice('التحكم الكامل',[['inherit','توريث'],['allow','سماح'],['deny','رفض']]),output=h('output');
        function refresh(){rule.value=lookup(n.id)?.acl?.[account.value]||'inherit';output.textContent='';}
        account.onchange=refresh;refresh();
        panel.append(btn('تطبيق الإذن',()=>{if(commit({type:'access-rule',id:n.id,account:account.value,rule:rule.value}))output.textContent='حُفظ الإذن.';}),btn('فحص الوصول',()=>{
          if(!commit({type:'check-access',id:n.id,account:account.value}))return;
          const effective=accessRule(state,n.id,account.value);
          output.textContent=(effective.rule==='deny'?'الوصول مرفوض':'الوصول مسموح')+(effective.source&&effective.source!==n.id?' · موروث من '+lookup(effective.source).name:'');
        }),output,dismiss);
      })));
      if(n.kind!=='folder'&&dir!=='bin'){
        const fields={}
        for(const [key,text] of [['hidden','مخفي'],['readOnly','للقراءة فقط']]){
          const label=h('label',text),box=h('input');box.type='checkbox';box.checked=!!n[key];label.prepend(box);form.append(label);fields[key]=box
        }
        form.append(btn('تطبيق السمات',()=>{
          if(commit({type:'attributes',id:n.id,hidden:fields.hidden.checked,readOnly:fields.readOnly.checked})){selected='';closeModal();render()}
        }))
      }
      if(record)form.append(btn('حفظ جدول الخصائص',()=>{const answers=Object.fromEntries(Object.entries(inputs).map(([k,v])=>[k,v.value]));if(commit({type:'record-properties',id:n.id,values:answers}))closeModal()}))
      close.textContent='إغلاق';form.append(close)
    })
  }
  function cmds(){
    const gone=dir==='bin',none=!selected
    if(gone)return [['استعادة',()=>take('restore'),none],['حذف نهائي',()=>dialog('حذف العنصر نهائيًا من سلة المعمل؟',(form,cancel)=>form.append(btn('تأكيد الحذف',()=>{if(commit({type:'purge',id:selected})){selected='';closeModal();render()}}),cancel)),none]]
    return [['مجلد جديد',()=>create('folder')],['ملف نصي',()=>create('text')],['فتح',()=>openFile(selected),none],['خصائص',showProperties,none],['ضغط إلى مجلد مضغوط',()=>compress(selected),none||lookup(selected)?.kind==='archive'],['إعادة تسمية',rename,none],['قص',()=>clipboard('move'),none],['نسخ',()=>clipboard('copy'),none],['لصق',paste,!clip],['إنشاء اختصار',()=>shortcut(dir),none],['إرسال إلى سطح المكتب (إنشاء اختصار)',()=>shortcut('desktop'),none],['حذف',()=>take('trash'),none]]
  }
  function popup(e,items){
    e.preventDefault();closeMenu();const panel=h('div',undefined,'wm-context');menu=panel;panel.setAttribute('role','menu')
    buttons(items.map(([l,fn,d])=>[l,()=>{closeMenu();fn()},d]),panel);desk.append(panel)
    const bounds=desk.getBoundingClientRect();panel.style.left=Math.max(4,Math.min(e.clientX-bounds.left,bounds.width-panel.offsetWidth-4))+'px'
    panel.style.top=Math.max(4,Math.min(e.clientY-bounds.top,bounds.height-panel.offsetHeight-4))+'px';panel.querySelector('button:not(:disabled)')?.focus()
  }
  function creationMenu(e,parent=dir){
    return ['جديد  ‹',()=>popup(e,[['مجلد',()=>{openDir(parent);create('folder')}],['مستند نصي',()=>{openDir(parent);create('text')}]])]
  }
  function explorer(body){
    const top=h('div',undefined,'wm-path');const parent=lookup(dir)?.parent;const up=btn('↑',()=>openDir(parent));up.title='المجلد الأعلى';up.disabled=!parent
    function historyNav(from,to){
      while(from.length){const target=from.pop();if(lookup(target)&&!pathOf(state,target).startsWith('سلة المحذوفات /')){to.push(dir);openDir(target,false);return}}
      render()
    }
    const back=btn('→',()=>historyNav(backStack,forwardStack)),forward=btn('←',()=>historyNav(forwardStack,backStack))
    back.ariaLabel='السابق';forward.ariaLabel='التالي';back.disabled=!backStack.length;forward.disabled=!forwardStack.length
    const trail=h('div',undefined,'wm-trail');trail.append(h('span','▰'),h('span',pathOf(state,dir)))
    top.append(back,forward,up,trail,btn('هذا الكمبيوتر الشخصي',()=>launch('drives')))
    const search=h('input');search.type='search';search.maxLength=96;search.placeholder='بحث في هذا المجلد';search.ariaLabel=search.placeholder;search.value=fileQuery;
    search.oninput=()=>{fileQuery=search.value;selected='';render();const next=bench.querySelector('.wm-path input[type=search]');next?.focus();};
    top.append(search);
    const matches=[];
    if(fileQuery.trim()){
      const queue=[dir];for(let i=0;i<queue.length;i++)for(const item of visibleChildren(queue[i])){
        if(item.kind==='folder')queue.push(item.id);
        if(item.name.toLowerCase().includes(fileQuery.trim().toLowerCase()))matches.push(item);
      }
    }else matches.push(...visibleChildren(dir));
    const tabs=h('div',undefined,'wm-tabs')
    const home=btn('الشريط الرئيسي',()=>{ribbon.hidden=false;display.hidden=true;home.setAttribute('aria-pressed','true');layout.setAttribute('aria-pressed','false')})
    const layout=btn('عرض',()=>{ribbon.hidden=true;display.hidden=false;home.setAttribute('aria-pressed','false');layout.setAttribute('aria-pressed','true')})
    home.setAttribute('aria-pressed','true');layout.setAttribute('aria-pressed','false')
    tabs.append(home,layout);body.append(tabs)
    const ribbon=h('div',undefined,'wm-tools');buttons(cmds(),ribbon)
    if(taskId==='continent-archives'&&matches.some(n=>/^flag-[0-3]$/.test(n.extractedFrom))){
      top.append(btn('تسجيل أبعاد الأعلام',()=>dialog('أبعاد الأعلام بالبكسل',(form,close)=>{
        const inputs={};
        for(let i=0;i<4;i++){
          const id='flag-'+i,group=h('fieldset');group.append(h('legend','Flag_'+(i+1)+'.png'));inputs[id]=[];
          for(const [j,title] of ['العرض','الارتفاع'].entries()){
            const label=h('label',title),input=h('input');input.type='number';input.min='1';input.max='10000';input.value=state.flagSizes?.[id]?.[j]??'';
            label.append(input);group.append(label);inputs[id].push(input);
          }
          form.append(group);
        }
        form.append(btn('حفظ القياسات',()=>{state.flagSizes=Object.fromEntries(Object.entries(inputs).map(([key,pair])=>[key,pair.map(input=>input.value)]));onChange(structuredClone(state));closeModal();}),close);
      })));
    }
    if(taskId==='green-project')top.append(btn('جدول خصائص المشروع',()=>showInventory(dir)))
    const display=h('div',undefined,'wm-tools');display.hidden=true
    for(const [key,label] of [['icons','أيقونات'],['rows','قائمة'],['details','تفاصيل']])display.append(btn(label,()=>{view=key;render()}))
    display.append(btn('اختيار أعمدة التفاصيل',()=>dialog('أعمدة عرض الملفات',(form,dismiss)=>{
      const active=new Set(state.columns||['kind','size','created','modified']);
      const order=[...active,...Object.keys(detailColumns).filter(k=>!active.has(k))];
      const list=h('section');
      function drawColumns(){
        list.replaceChildren();
        order.forEach((key,i)=>{
          const row=h('div'),label=h('label'),check=h('input');check.type='checkbox';check.checked=active.has(key);
          check.onchange=()=>check.checked?active.add(key):active.delete(key);label.append(check,detailColumns[key]);row.append(label);
          for(const [delta,title] of [[-1,'أعلى'],[1,'أسفل']]){
            const j=i+delta,b=btn(title,()=>{[order[i],order[j]]=[order[j],order[i]];drawColumns();});
            b.disabled=j<0||j>=order.length;b.setAttribute('aria-label',detailColumns[key]+' '+title);row.append(b);
          }
          list.append(row);
        });
      }
      drawColumns();form.append(list,btn('موافق',()=>{if(commit({type:'detail-columns',columns:order.filter(k=>active.has(k)),folder:dir})){view='details';closeModal();render();}}),dismiss);
    })));
    const hidden=btn('العناصر المخفية',()=>{
      if(commit({type:'settings',settings:{showHidden:!state.settings.showHidden}})){selected='';render()}
    });hidden.setAttribute('aria-pressed',String(!!state.settings.showHidden));display.append(hidden)
    const preview=h('section');preview.setAttribute('aria-label','جزء المعاينة')
    function drawPreview(){
      preview.replaceChildren();preview.hidden=!state.settings.preview
      if(preview.hidden)return
      const n=matches.find(file=>file.id===selected)
      if(!n){preview.append(h('p','حدّد ملفًا لمعاينته'));return}
      preview.append(h('strong',n.name))
      if(fileQuery.trim()&&n.kind==='text')commit({type:'search-preview',id:n.id,folder:dir,query:fileQuery});
      if(n.kind==='image'&&isScan(n.asset)){
        const img=h('img');img.src=n.asset;img.alt=n.name;img.style.cssText='display:block;max-width:100%;max-height:170px';preview.append(img)
        if(state.previewed!==n.id)commit({type:'preview',id:n.id})
      }else if(n.kind==='drawing'){
        const canvas=h('canvas');canvas.width=300;canvas.height=160;paintCanvas(canvas,n.strokes);preview.append(canvas)
      }else if(n.kind==='text'){preview.append(h('pre',n.content.slice(0,2000)))}
      else if(n.kind==='image'){preview.append(h('p',(animals.find(a=>a.id===n.asset)??projectImages[n.asset])?.symbol))}
      else preview.append(h('p','لا تتوفر معاينة لهذا النوع.'))
    }
    const toggle=btn('جزء المعاينة',()=>{if(commit({type:'settings',settings:{preview:!state.settings.preview}})){toggle.setAttribute('aria-pressed',String(!!state.settings.preview));drawPreview()}})
    toggle.setAttribute('aria-pressed',String(!!state.settings.preview));display.append(toggle);drawPreview()
    body.append(ribbon,display,top)
    const split=h('div',undefined,'wm-split'),side=h('nav');side.setAttribute('aria-label','أماكن الملفات')
    for(const id of roots){const b=btn(lookup(id).name,()=>openDir(id));if(dir===id)b.className='current';side.append(b)}
    const grid=h('div',undefined,'wm-files'+(view!=='icons'?' wm-rows':''))
    grid.oncontextmenu=e=>{if(e.target===grid||e.target.classList.contains('wm-empty')){selected='';render();popup(e,dir==='bin'?cmds():[creationMenu(e),['لصق',paste,!clip]])}}
    grid.ondragover=e=>e.preventDefault();grid.ondrop=e=>{e.preventDefault();const id=e.dataTransfer.getData('application/x-maamel-node');if(id&&dir!=='bin'&&commit({type:'move',id,parent:dir}))render()}
    function dropInto(el,id){el.ondragover=e=>e.preventDefault();el.ondrop=e=>{e.stopPropagation();e.preventDefault();const item=e.dataTransfer.getData('application/x-maamel-node');if(item&&commit(id==='bin'?{type:'trash',id:item}:{type:'move',id:item,parent:id}))render()}}
    ;[...side.children].forEach((el,i)=>dropInto(el,roots[i]))
    for(const n of matches){
      const tile=btn('',()=>{selected=n.id;grid.querySelectorAll('[aria-pressed]').forEach(b=>b.setAttribute('aria-pressed','false'));tile.setAttribute('aria-pressed','true');ribbon.replaceChildren();buttons(cmds(),ribbon);drawPreview()},'wm-tile')
      tile.setAttribute('aria-pressed',String(n.id===selected));tile.append(h('span',icons[n.kind],'wm-ico'),h('span',n.name))
      if(view==='details'){
        const kinds={text:'مستند نصي',drawing:'رسم',image:'صورة',archive:'مجلد مضغوط',folder:'مجلد',shortcut:'اختصار'}
        const date=time=>Number.isFinite(time)?new Date(time).toLocaleString('ar-SA'):'غير مسجل'
        const size=fileBytes(n)
        const dims=pngDimensions(n.asset);
        const values={width:dims?'العرض '+dims[0]:'',height:dims?'الارتفاع '+dims[1]:'',kind:kinds[n.kind],size:size===null?'':size+' بايت',created:'الإنشاء '+date(n.createdAt),modified:'التعديل '+date(n.modifiedAt)};
        tile.append(h('small',(state.columns||['kind','size','created','modified']).map(k=>values[k]).filter(Boolean).join(' · ')))
      }
      tile.ondblclick=()=>openFile(n.id);tile.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();openFile(n.id)}}
      tile.oncontextmenu=e=>{selected=n.id;render();popup(e,cmds())};tile.draggable=dir!=='bin';tile.ondragstart=e=>e.dataTransfer.setData('application/x-maamel-node',n.id)
      if(n.kind==='folder'&&dir!=='bin')dropInto(tile,n.id);grid.append(tile)
    }
    if(!grid.children.length)grid.append(h('p','المجلد فارغ','wm-empty'))
    split.append(side,grid);body.append(split,preview,h('div',gridNumbers.format(matches.length)+' عناصر','wm-footer'))
  }
  function saveDrawing(){
    if(!drawing.length){report('ارسم في اللوحة أولًا.');return}
    if(drawId){if(commit({type:'draw',id:drawId,strokes:drawing}))report('حُفظ الرسم.');return}
    const folders=state.nodes.filter(n=>n.kind==='folder'&&n.id!=='bin'&&!pathOf(state,n.id).startsWith(lookup('bin').name))
    dialog('حفظ الرسم',(f,dismiss)=>{
      const inp=h('input');inp.value='أجزاء الحاسب.png';inp.setAttribute('aria-label','اسم ملف الرسم');const sel=h('select');sel.setAttribute('aria-label','حفظ في')
      for(const n of folders){const o=h('option',pathOf(state,n.id));o.value=n.id;sel.append(o)}sel.value=dir==='bin'?'desktop':dir
      const format=h('select');format.ariaLabel='صيغة الرسم';format.append(new Option('رسم قابل للتحرير','drawing'),new Option('صورة JPEG','jpeg'))
      format.onchange=()=>{inp.value=inp.value.replace(/[.](png|jpe?g)$/i,'')+(format.value==='jpeg'?'.jpg':'.png')}
      const error=h('span');f.append(inp,sel,format,error,btn('حفظ',()=>{
        let operation={type:'create',kind:'drawing',name:inp.value,parent:sel.value,strokes:drawing}
        if(format.value==='jpeg'){
          const canvas=h('canvas');canvas.width=480;canvas.height=260;paintCanvas(canvas,drawing)
          operation={type:'export-jpeg',name:inp.value,parent:sel.value,asset:canvas.toDataURL('image/jpeg',0.75)}
        }
        if(commit(operation)){if(format.value==='drawing')drawId=state.nodes.at(-1).id;closeModal();report('حُفظ الرسم.')}else error.textContent=status.textContent}),dismiss)
      f.onsubmit=e=>e.preventDefault()
    })
  }
  function paint(body){
    const tabs=h('div',undefined,'wm-tabs');const file=btn('ملف',()=>{paintFile=!paintFile;render()});file.setAttribute('aria-expanded',String(paintFile))
    tabs.append(file,btn('الشريط الرئيسي',()=>{paintFile=false;render()}));body.append(tabs)
    if(paintFile){const menu=h('div',undefined,'wm-paint-file');menu.append(btn('حفظ',()=>{paintFile=false;render();saveDrawing()}),btn('فتح رسم محفوظ',()=>{paintFile=false;openDir('docs')}));body.append(menu);return}
    const tools=h('div',undefined,'wm-tools'),ink=h('input');ink.type='color';ink.value=color;ink.setAttribute('aria-label','لون الفرشاة');ink.oninput=()=>color=ink.value
    const canvas=h('canvas',undefined,'wm-canvas');canvas.width=800;canvas.height=440
    const brushList=h('select');brushList.ariaLabel='أداة الرسم'
    for(const [key,text] of [['pen','الفرشاة'],['eraser','الممحاة']]){const option=h('option',text);option.value=key;brushList.append(option)}
    brushList.value=brush;brushList.onchange=()=>brush=brushList.value
    tools.append(brushList,ink,btn('تراجع',()=>{drawing.pop();paintCanvas(canvas,drawing)}),btn('حفظ',saveDrawing),btn('رسم جديد',()=>{if(drawing.length&&!drawId){report('احفظ الرسم الحالي أولًا.');return}drawId='';drawing=[];render()}))
    let active=false
    const point=e=>{const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height].map(x=>Math.max(0,Math.min(1,x)))}
    canvas.onpointerdown=e=>{if(drawing.length>=500||active)return;active=true;canvas.setPointerCapture(e.pointerId);drawing.push({color:brush==='eraser'?'#ffffff':color,points:[point(e)]});paintCanvas(canvas,drawing)}
    canvas.onpointermove=e=>{if(active&&drawing.at(-1).points.length<1000){drawing.at(-1).points.push(point(e));paintCanvas(canvas,drawing)}}
    canvas.onpointerup=canvas.onpointercancel=()=>active=false
    body.append(tools,canvas);paintCanvas(canvas,drawing)
  }
  function settings(body){
    const panel=h('div',undefined,'wm-settings-frame'),nav=h('nav'),form=h('div',undefined,'wm-settings')
    const sections={accounts:'الحسابات المحلية',firewall:'جدار الحماية',network:'الشبكة والإنترنت',security:'التحديث والأمان',mouse:'الفأرة',desktop:'سطح المكتب وشريط المهام',display:'جهاز العرض',background:'الخلفية',sound:'الصوت',time:'التاريخ والوقت'}
    nav.setAttribute('aria-label','أقسام الإعدادات')
    for(const [key,text] of Object.entries(sections)){const b=btn(text,()=>{securityStep=0;settingsPane=key;render()});if(key===settingsPane)b.setAttribute('aria-current','page');nav.append(b)}
    form.append(h('h3',sections[settingsPane]));panel.append(nav,form);body.append(panel)
    function choice(label,opts,current,change){const l=h('label',label),s=h('select');for(const [value,text] of opts){const o=h('option',text);o.value=value;s.append(o)}s.value=current;s.onchange=()=>change(s.value);l.append(s);form.append(l)}
    function set(settings){if(commit({type:'settings',settings})){render();report('حُفظ الإعداد.')}}
    if(settingsPane==='accounts'){
      const name=h('input');name.maxLength=48;name.ariaLabel='اسم حساب تدريبي';name.placeholder=name.ariaLabel;
      form.append(name,btn('إضافة حساب محلي',()=>{if(commit({type:'local-account',name:name.value}))render();}));
      for(const account of state.localAccounts||[])choice(account.name,[['standard','مستخدم قياسي'],['admin','مسؤول']],account.role,role=>{if(commit({type:'local-role',id:account.id,role}))render();});
    }
    if(settingsPane==='firewall'){
      const options=[];
      for(const [key,title] of [['privateFirewall','الشبكة الخاصة'],['publicFirewall','الشبكة العامة']]){
        const toggle=h('input');toggle.type='checkbox';toggle.checked=state.settings[key]===true;
        const label=h('label',title+' · '+(toggle.checked?'الحماية مفعّلة':'الحماية متوقفة'));label.prepend(toggle);form.append(label);options.push([key,toggle]);
      }
      form.append(btn('حفظ إعدادات الحماية',()=>set(Object.fromEntries(options.map(([key,node])=>[key,node.checked])))));
    }
    if(settingsPane==='network'){
      const path=['مركز الشبكة والمشاركة','تغيير إعدادات المحول','خصائص Ethernet','خصائص TCP/IPv4'];
      if(securityStep>0)form.append(btn('رجوع',()=>{securityStep--;render()}));
      if(securityStep<path.length)form.append(btn(path[securityStep],()=>{securityStep++;render()}));
      else{
        const options=[];
        for(const [key,name] of [['autoIP','عنوان IP'],['autoDNS','خادم DNS']]){
          const select=h('select');select.add(new Option('تعيين يدوي','manual'));select.add(new Option('الحصول عليه تلقائيًا','auto'));
          select.value=state.settings[key]?'auto':'manual';const label=h('label',name);label.append(select);form.append(label);options.push([key,select]);
        }
        form.append(btn('موافق',()=>set(Object.fromEntries(options.map(([key,node])=>[key,node.value==='auto'])))));
        if(state.settings.autoIP&&state.settings.autoDNS)form.append(h('output','متصل بالموجّه التدريبي · تم تعيين العنوان وخادم الأسماء تلقائيًا.'));
      }
    }
    if(settingsPane==='security'){
      const path=['أمن Windows','التحكم في التطبيقات والمستعرض','إعدادات الحماية حسب السمعة']
      if(securityStep>0)form.append(btn('رجوع',()=>{securityStep--;render()}),h('h4',path[securityStep-1]))
      if(securityStep<path.length)form.append(btn(path[securityStep],()=>{securityStep++;render()}))
      else{
        const label=h('label','SmartScreen لـ Microsoft Edge'),toggle=h('input');toggle.type='checkbox';toggle.checked=state.settings.edgeSmartScreen===true
        toggle.onchange=()=>set({edgeSmartScreen:toggle.checked});label.prepend(toggle);form.append(label)
        const test=h('output');form.append(btn('اختبار عنوان تدريبي منخفض السمعة',()=>{test.textContent=toggle.checked?'حُظر الانتقال إلى العنوان التدريبي.':'لم يظهر تحذير في المحاكاة.'}),test)
      }
    }
    if(settingsPane==='mouse'){
      const primary=state.settings.primaryButton??'left'
      choice('اختيار الزر الأساسي',[['left','الأيسر'],['right','الأيمن']],primary,v=>set({primaryButton:v}))
      const result=h('output','جرّب الزرين هنا.');result.setAttribute('aria-live','polite')
      function press(side){result.textContent=side===primary?'الزر الأساسي: تحديد العنصر':'الزر الثانوي: عرض خيارات العنصر'}
      const pad=h('div','مساحة تجربة الفأرة','wm-monitor')
      pad.onpointerdown=e=>{if(e.button===0||e.button===2)press(e.button===0?'left':'right')}
      pad.oncontextmenu=e=>e.preventDefault()
      form.append(pad,btn('تجربة الزر الأيسر',()=>press('left')),btn('تجربة الزر الأيمن',()=>press('right')),result)
      if(taskId==='mouse-buttons'){
        const label=h('label','خطوات الحل'),notes=h('textarea');notes.maxLength=1000;notes.value=state.mouseNotes??''
        notes.oninput=()=>commit({type:'mouse-notes',value:notes.value});label.append(notes);form.append(label)
      }
    }
    if(settingsPane==='desktop'){
      choice('مكان شريط المهام',[['top','أعلى'],['bottom','أسفل']],state.settings.barSide||'bottom',v=>set({barSide:v}))
      choice('أيقونات سطح المكتب',[['show','إظهار'],['hide','إخفاء']],state.settings.showIcons===false?'hide':'show',v=>set({showIcons:v==='show'}))
      choice('حجم الأيقونات',[['small','صغير'],['medium','متوسط'],['large','كبير']],state.settings.iconSize||'medium',v=>set({iconSize:v}))
      choice('ترتيب الأيقونات',[['manual','ترتيب يدوي'],['name','بالاسم']],state.settings.sortIcons?'name':'manual',v=>set({sortIcons:v==='name'}))
    }
    if(settingsPane==='display')choice('دقة الشاشة',resolutions.map(x=>[x,x]),state.settings.resolution,v=>{
      desk.dataset.res=v
      dialog('هل تريد الاحتفاظ بإعدادات العرض؟',(form,dismiss)=>{dismiss.textContent='إرجاع';form.append(btn('الاحتفاظ بالتغييرات',()=>{closeModal();set({resolution:v})}),dismiss)})
      modal.addEventListener('close',()=>{desk.dataset.res=state.settings.resolution;render()},{once:true})
    })
    const backgrounds=[['jade','أفق أخضر'],['blue','سماوي'],['dune','رمال'],...state.nodes.filter(n=>n.kind==='drawing'&&!pathOf(state,n.id).startsWith(lookup('bin').name)).map(n=>[n.id,pathOf(state,n.id)])]
    if(settingsPane==='background')choice('خلفية سطح المكتب',backgrounds,state.settings.background,v=>set({background:v}))
    const vol=h('input');vol.type='range';vol.min=0;vol.max=100;vol.value=state.settings.volume;vol.onchange=()=>set({volume:Number(vol.value)});const vl=h('label','مستوى الصوت');vl.append(vol)
    const date=h('input');date.type='datetime-local';const now=new Date(Date.now()+state.settings.clockOffset);date.value=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,16)
    const dl=h('label','التاريخ والوقت داخل المحاكي');dl.append(date)
    if(settingsPane==='sound')form.append(vl)
    if(settingsPane==='time'&&state.task==='synchronize-clock'){
      const reference=h('output');
      const refresh=()=>{reference.textContent='الوقت المرجعي المحلي: '+new Date().toLocaleString('ar-SA',{calendar:'gregory',dateStyle:'short',timeStyle:'short'});};
      refresh();form.append(reference,btn('تحديث الوقت المرجعي',refresh));
    }
    if(settingsPane==='time')form.append(dl,btn('ضبط الوقت',()=>{if(date.value)set({clockOffset:new Date(date.value).getTime()-Date.now()})}))
    if(settingsPane==='time'){
      const calendar=h('input');calendar.type='date';const label=h('label','استعرض يومًا في التقويم');label.append(calendar);
      const weekday=h('output');weekday.setAttribute('aria-live','polite');calendar.onchange=()=>{
        const day=new Date(calendar.value+'T12:00:00');if(!Number.isFinite(day.getTime()))return;
        weekday.textContent=new Intl.DateTimeFormat('ar-SA',{weekday:'long',calendar:'gregory'}).format(day);
        if(taskId==='restore-display')commit({type:'calendar-select',year:day.getFullYear()});
      };form.append(label,weekday);
    }
    if(settingsPane==='display')form.append(h('div',state.settings.resolution,'wm-monitor'))
    if(settingsPane==='background'){
      const samples=h('div',undefined,'wm-backgrounds')
      for(const [id,label] of backgrounds.filter(([id])=>theme[id])){const button=btn(label,()=>set({background:id}));button.style.backgroundImage=theme[id];button.setAttribute('aria-pressed',String(id===state.settings.background));samples.append(button)}form.append(samples)
    }
  }
  function playTone(tone){
    const Audio=window.AudioContext||window.webkitAudioContext
    if(!Audio){report('الصوت غير متاح في هذا المتصفح.');return}
    audioContext??=new Audio();audioContext.resume().catch(()=>{})
    const g=audioContext.createGain(),osc=audioContext.createOscillator(),t=audioContext.currentTime
    const tones={bell:880,bird:1250,wave:420}
    osc.frequency.setValueAtTime(tones[tone]??880,t);osc.frequency.exponentialRampToValueAtTime((tones[tone]??880)*.65,t+.42)
    g.gain.setValueAtTime(.0001+state.settings.volume*.0015,t);g.gain.exponentialRampToValueAtTime(.0001,t+.55)
    osc.connect(g);g.connect(audioContext.destination);osc.start(t);osc.stop(t+.56)
  }
  function alarm(body){
    const wrap=h('div',undefined,'wm-settings'),input=h('input');input.type='time';input.value=state.settings.alarm?.time??'07:00'
    const label=h('label','وقت المنبه');label.append(input);const choice=h('label','صوت المنبه'),sel=h('select')
    for(const [value,text] of [['bell','جرس'],['bird','تغريد'],['wave','نغمة هادئة']]){const o=h('option',text);o.value=value;sel.append(o)}
    sel.value=state.settings.alarm?.tone??'bell';choice.append(sel);wrap.append(label,choice,btn('معاينة الصوت',()=>playTone(sel.value)),btn('ضبط المنبه',()=>{
      if(!input.value)return;playTone(sel.value);if(commit({type:'settings',settings:{alarm:{time:input.value,tone:sel.value,enabled:true}}})){render();report('تم ضبط المنبه.')}
    }))
    if(state.settings.alarm?.enabled)wrap.append(h('p','المنبه مضبوط عند '+state.settings.alarm.time),btn('إلغاء المنبه',()=>{commit({type:'settings',settings:{alarm:{...state.settings.alarm,enabled:false}}});render()}));body.append(wrap)
  }
  function practice(body){
    const qs=h('div',undefined,'wm-settings');const group=h('select');group.setAttribute('aria-label','موضوع التصنيف')
    for(const [id,name] of [['folder-steps','ترتيب إنشاء المجلد'],['atm-protection','حماية الصراف الآلي'],['media-terms','مصطلحات الوسائط'],['media-formats','الضغط والترميز'],['von-neumann','معمارية فون نيومان'],['hardware','مكونات الحاسب واستخداماتها'],['filetypes','أنواع العناصر والأسماء'],['uninstall','إزالة برنامج'],['eject','الإخراج الآمن']]){const o=h('option',name);o.value=id;group.append(o)}group.value=questionSet;group.onchange=()=>{questionSet=group.value;render()}
    body.append(group,qs)
    for(const q of exercises[questionSet]){
      const l=h('label',q.label),select=h('select');select.append(h('option','اختر إجابة'));select.firstChild.value=''
      for(const v of q.options){const o=h('option',v);o.value=v;select.append(o)}
      select.value=state.answers?.[q.id]??'';select.onchange=()=>{if(select.value&&commit({type:'answer',question:q.id,value:select.value}))report('حُفظ اختيارك.')};l.append(select);qs.append(l)
    }
    if(questionSet==='atm-protection'){
      const label=h('label','شرح تطبيق المبادئ الثلاثة'),input=h('textarea');input.maxLength=1200;input.value=state.atmExplanation||'';
      input.oninput=()=>commit({type:'atm-explanation',value:input.value});label.append(input);qs.append(label);
    }
  }
  function calculator(body){
    body.append(btn(programmer?'الحاسبة القياسية':'وضع المبرمج',()=>{programmer=!programmer;render()}))
    if(programmer){
      const panel=h('div',undefined,'wm-settings');
      const bases=(label,start)=>{const picker=h('select');for(const [n,title] of [[2,'ثنائي'],[10,'عشري'],[16,'ستة عشري']]){const opt=h('option',title);opt.value=n;picker.append(opt)}picker.value=start;picker.setAttribute('aria-label',label);return picker};
      const from=bases('من النظام',2),to=bases('إلى النظام',10),value=h('input'),answer=h('input'),output=h('output');
      function labeled(title,control){const label=h('label',title+' ');label.append(control);return label}
      for(const input of [value,answer]){input.dir='ltr';input.maxLength=32}
      panel.append(labeled('من',from),labeled('العدد',value),labeled('إلى',to),labeled('توقعك',answer),btn('تحقّق',()=>{
        if(!commit({type:'convert-number',from:Number(from.value),to:Number(to.value),value:value.value,answer:answer.value})){output.textContent='';return}
        const r=state.conversions.at(-1);output.textContent=(r.correct?'صحيح. ':'راجع توقعك. ')+r.number.toString(r.to).toUpperCase();report('');
      }),output);
      for(const control of [from,to,value,answer])control.oninput=()=>{output.textContent=''};
      body.append(panel);return;
    }
    const wrap=h('div',undefined,'wm-calculator');wrap.dir='ltr';const val=h('output',calcValue);const pad=h('div')
    const math={'÷':(a,b)=>b===0?NaN:a/b,'×':(a,b)=>a*b,'−':(a,b)=>a-b,'+':(a,b)=>a+b}
    function input(k){
      if(k==='C'){calcValue='0';operand=operator=null;fresh=true}
      else if(k==='⌫'){calcValue=calcValue.slice(0,-1)||'0'}
      else if(k==='±'){calcValue=String(-Number(calcValue))}
      else if(k==='='||math[k]){
        if(operator&&(!fresh||k==='=')){const right=Number(calcValue),v=math[operator](operand,right);if(k==='='&&Number.isFinite(v))commit({type:'calculation',operator,left:operand,right});calcValue=Number.isFinite(v)?String(Number(v.toPrecision(12))):'خطأ'}
        operand=Number(calcValue);operator=k==='='?null:k;fresh=true
      }else if(fresh||calcValue==='خطأ'){calcValue=k==='.'?'0.':k;fresh=false}
      else if(calcValue.length<15&&!(k==='.'&&calcValue.includes('.')))calcValue=calcValue==='0'&&k!=='.'?k:calcValue+k
      val.textContent=calcValue
    }
    for(const k of ['C','±','⌫','÷','7','8','9','×','4','5','6','−','1','2','3','+','0','.','='])pad.append(btn(k,()=>input(k)))
    wrap.tabIndex=0;wrap.setAttribute('aria-label','الحاسبة القياسية');wrap.onkeydown=e=>{
      const key=({'Enter':'=','*':'×','/':'÷','-':'−','Backspace':'⌫','Escape':'C'})[e.key]||e.key;
      if(e.key==='Enter'&&e.target.tagName==='BUTTON')return;
      if(/^[0-9.+×÷−=⌫C]$/.test(key)){e.preventDefault();input(key);}
    };wrap.append(val,pad);body.append(wrap)
  }
  function render(){
    if(unmounted)return;closeMenu();bench.replaceChildren();bar.replaceChildren();const bg=state.settings.background
    desk.style.backgroundImage=theme[bg]||theme.jade;desk.style.backgroundSize='cover';desk.dataset.res=state.settings.resolution
    if(!theme[bg]){const pic=lookup(bg);if(pic?.kind==='drawing'){const c=h('canvas');c.width=800;c.height=440;paintCanvas(c,pic.strokes);desk.style.backgroundImage='url('+c.toDataURL()+')'}}
    const shortcuts=h('div',undefined,'wm-shortcuts')
    for(const [title,action] of [['🗂 مستكشف الملفات',()=>openDir('docs')],['🗑 سلة المحذوفات',()=>openDir('bin')]])shortcuts.append(btn(title,action))
    for(const n of visibleChildren('desktop'))shortcuts.append(btn(icons[n.kind]+' '+n.name,()=>{dir='desktop';openFile(n.id)}))
    if(taskId==='shortcut-race'){
      shortcuts.append(btn(raceStarted===null?'ابدأ التوقيت':'أعد بدء التوقيت',()=>{
        raceStarted=performance.now();app='';dir='desktop';selected='';backStack=[];forwardStack=[];render();report('افتح ملف الوقت بالطريقة المطلوبة.')
      }))
      for(const [route,label] of Object.entries(raceRoutes)){
        if(state.timings?.[route])shortcuts.append(h('span',label+' · '+(state.timings[route]/1000).toFixed(2)+' ث'))
      }
    }
    if(state.settings.sortIcons){const sorted=[...shortcuts.children].sort((a,b)=>a.textContent.localeCompare(b.textContent,'ar',{ignorePunctuation:true}));shortcuts.replaceChildren(...sorted)}
    if(state.settings.showIcons!==false)bench.append(shortcuts)
    shortcuts.dataset.size=state.settings.iconSize||'medium'
    if(state.settings.barSide==='top')desk.insertBefore(bar,bench);else desk.insertBefore(bench,bar)
    if(app&&!minimized){
      const win=h('section',undefined,'wm-window'+(maximized?' wm-max':'')),title=h('div',undefined,'wm-title');title.append(h('strong',(app==='mapViewer'?'عارض الصور · خريطة العالم':apps[app])))
      for(const [txt,hint,fn] of [['−','تصغير',()=>{minimized=true;render()}],['□','تكبير أو استعادة',()=>{maximized=!maximized;render()}],['×','إغلاق',()=>{app='';render()}]]){
        const b=btn(txt,fn);b.setAttribute('aria-label',hint);title.append(b)
      }
      const body=h('div',undefined,'wm-body');win.append(title,body);bench.append(win)
      if(app==='explorer')explorer(body)
      if(app==='drives')displayDrive(body,state,h,btn,commit,render)
      if(app==='mapViewer')body.append(h('p','خريطة العالم.png'),h('div','🗺️','wm-picture'));
      if(app==='processes'){
        const processes=[['editor','محرر النصوص'],['viewer','عارض الصور'],['browser','المتصفح']];
        const remaining=processes.filter(([id])=>!state.endedProcesses?.includes(id)&&(taskId!=='end-map-viewer'||id!=='viewer'||state.mapViewer==='running'));
        body.append(h('h3','العمليات'));
        if(remaining.length){
          const select=h('select');select.setAttribute('aria-label','البرنامج والحالة');
          for(const [id,name] of remaining)select.add(new Option(name+' · '+(id==='viewer'?(taskId==='end-map-viewer'?'خريطة العالم.png':'لا يستجيب'):'قيد التشغيل'),id));
          body.append(select,btn('إنهاء المهمة',()=>{if(commit({type:'end-process',process:select.value}))render();}));
        }else body.append(h('p','انتهت جميع البرامج التدريبية.'));
        if(state.endedProcesses?.length)body.append(btn('بدء المحاكاة مجددًا',()=>{const next=structuredClone(state);delete next.endedProcesses;state=next;onChange(structuredClone(next));render();}));
      }
      if(app==='mobile')mobilePanel(body,state.mobile,next=>{state.mobile=next;onChange(structuredClone(state));},h,btn,taskId==='android-home'?'android':'ios');
      if(app==='scanner')scanner(body,commit)
      if(app==='paint')paint(body)
      if(app==='settings')settings(body)
      if(app==='calc')calculator(body)
      if(app==='alarm')alarm(body)
      if(app==='cpu'){
        const cpu=state.cpu||{step:0,memory:[]};
        body.append(h('p','برنامج الذاكرة: ADD 5 ثم SUB 3. قيمة البدء: 7.'),
          h('p','سجل التعليمة: '+(cpu.instruction||'—')+' | وحدة التحكم: '+(cpu.decoded||'—')+' | ناتج وحدة الحساب: '+(cpu.result??'—')),
          h('p','النتائج المحفوظة في الذاكرة: '+(cpu.memory.join('، ')||'—')));
        for(const [stage,label] of [['decode','فك ترميز التعليمة'],['store','حفظ الناتج'],['fetch','جلب التعليمة'],['execute','تنفيذ العملية']]){
          const b=btn(label,()=>{if(commit({type:'cpu-step',stage})){report('');render();}});b.disabled=cpu.step>=8;body.append(b);
        }
        body.append(btn('إعادة التجربة',()=>{delete state.cpu;onChange(structuredClone(state));render();}));
      }
      if(app==='protection')protectionPanel(body,state.protection,next=>{state.protection=next;onChange(structuredClone(state));render();},h,btn);
      if(app==='memory')drawMemory(body,state.memoryMap,rows=>{state.memoryMap=rows;onChange(structuredClone(state));},h);
      if(app==='schedule'){
        body.append(h('h3',parallelIO?'التنفيذ المتداخل':'التنفيذ المتتابع'),btn(parallelIO?'انتقل إلى المتتابع':'انتقل إلى المتداخل',()=>{parallelIO=!parallelIO;render();}));
        drawSchedule(body,state,parallelIO,(mode,times)=>{state.ioTimes={...state.ioTimes,[mode]:times};onChange(structuredClone(state));},h);
      }
      if(app==='practice')practice(body)
      if(app==='help'){
        const support=h('section'),p=state.printerHelp||{},stage=p.stage;
        function update(event){if(commit({type:'printer-help',event}))render()}
        support.append(h('h3','مساعد الطابعة التدريبي'));
        if(!stage||stage==='clarify'){
          if(stage==='clarify')support.append(h('p','صِف ما يحدث عند محاولة طباعة مستند.'));
          const description=h('input');description.setAttribute('aria-label','صف المشكلة');description.maxLength=160;description.value=p.query||'';
          const send=()=>{if(description.value.trim())update({kind:'describe',query:description.value})};
          description.onkeydown=e=>{if(e.key==='Enter')send()};support.append(description,btn('إرسال الرسالة',send));
        }else{
          support.append(h('p',p.query));
          if(stage==='confirm')support.append(h('p','هل تحتاج إلى مساعدة لأن الطابعة لا تطبع؟'),btn('نعم',()=>update({kind:'confirm'})),btn('لا',()=>update({kind:'reset'})));
          if(stage==='topics')support.append(h('p','اختر المشكلة التي تواجهها.'),btn('الطابعة لا تطبع',()=>update({kind:'guide'})));
          if(stage==='guide'){
            support.append(h('p','تحقق من اتصال الطابعة التدريبية ثم اطبع صفحة اختبار.'),h('p',p.online?'الطابعة متصلة':'الطابعة غير متصلة'));
            if(!p.online)support.append(btn('توصيل الطابعة التدريبية',()=>update({kind:'online'})));
            support.append(btn('طباعة صفحة اختبار',()=>update({kind:'print'})));
            if(p.testPage)support.append(h('output',p.testPage==='printed'?'طُبعت صفحة الاختبار في المعمل.':'صفحة الاختبار بانتظار اتصال الطابعة.'));
          }
          support.append(btn('مشكلة جديدة',()=>update({kind:'reset'})));
        }
        body.append(support);
        const tips=[['إظهار الملفات المخفية','افتح مجلد الملفات، ثم عرض ← العناصر المخفية. حدد الملف وافتح خصائصه لمعرفة النوع أو تغيير تطبيق الفتح.'],['إنشاء مجلد','افتح مكان الحفظ. اضغط مجلد جديد، ثم اكتب الاسم وأكده.'],['نقل ملف','حدد الملف، ثم قص. افتح وجهته واضغط لصق.'],['نسخ مجلد','حدد المجلد ثم انسخه والصقه في الوجهة.'],['استعادة ملف','افتح سلة المحذوفات، حدد الملف واضغط استعادة.'],['التخصيص','افتح الإعدادات واختر دقة الشاشة والخلفية.']]
        const query=h('input');query.placeholder='ابحث عن تعليمات';query.setAttribute('aria-label',query.placeholder);const results=h('div')
        function find(){results.replaceChildren();for(const [t,msg] of tips.filter(row=>query.value.trim().split(/\s+/).every(word=>row.join(' ').includes(word.replace(/^ال/,''))))){results.append(h('strong',t),h('p',msg))}if(!results.childElementCount)results.append(h('p','لا توجد تعليمات مطابقة.'))}
        query.value=state.helpQuery||'';
        query.oninput=()=>{state.helpQuery=query.value.slice(0,160);onChange(structuredClone(state));find()};body.append(query,results);find()
      }
    }
    const first=btn('⊞  بدء',()=>{start=!start;render()});first.setAttribute('aria-expanded',String(start));bar.append(first,btn('الملفات',()=>openDir('docs')))
    function pinOptions(e,id){
      popup(e,[['startPins','قائمة بدء'],['barPins','شريط المهام']].map(([place,label])=>{
        const pinned=state.settings[place]?.includes(id)??false
        return [(pinned?'إلغاء التثبيت من ':'تثبيت في ')+label,()=>{if(commit({type:'pin-app',app:id,place,pinned:!pinned}))render()}]
      }))
    }
    function shortcutButton(id){
      const button=btn(apps[id],()=>launch(id))
      if(Object.hasOwn(pinTargets,id))button.oncontextmenu=e=>pinOptions(e,id)
      return button
    }
    for(const id of state.settings.barPins??[])bar.append(shortcutButton(id))
    if(app)bar.append(btn((app==='mapViewer'?'عارض الصور · خريطة العالم':apps[app]),()=>{minimized=!minimized;render()}))
    function settingsAt(key){settingsPane=key;launch('settings')}
    const clock=btn('',()=>settingsAt('time'),'wm-clock')
    function tick(){const now=new Date(Date.now()+state.settings.clockOffset),hhmm=[now.getHours(),now.getMinutes()].map(v=>String(v).padStart(2,'0')).join(':'),key=now.toDateString()+hhmm
      if(state.settings.alarm?.enabled&&state.settings.alarm.time===hhmm&&key!==lastAlarm){lastAlarm=key;playTone(state.settings.alarm.tone);report('حان موعد المنبه.')}
      clock.textContent=now.toLocaleTimeString('ar-SA',{hour:'2-digit',minute:'2-digit'})}
    tick();clearInterval(timer);timer=setInterval(()=>{if(!desk.isConnected){clearInterval(timer);return}tick()},30000)
    clock.oncontextmenu=e=>popup(e,[['ضبط التاريخ والوقت',()=>settingsAt('time')]]);const speaker=btn('الصوت',()=>settingsAt('sound'));speaker.oncontextmenu=e=>popup(e,[['فتح خالط مستوى الصوت',()=>settingsAt('sound')]]);bar.append(speaker,clock)
    if(start){
      const list=h('nav',undefined,'wm-start');list.setAttribute('aria-label','قائمة بدء')
      const search=h('input');search.type='search';search.placeholder='البحث في التطبيقات';search.ariaLabel=search.placeholder
      const entries=h('div',undefined,'wm-app-list')
      const shortcuts=h('div',undefined,'wm-start-rail')
      shortcuts.append(btn('المستندات',()=>openDir('docs')),btn('إعدادات النظام',()=>settingsAt('display')))
      if(state.settings.startPins?.length){
        shortcuts.append(h('strong','التطبيقات المثبتة'))
        for(const id of state.settings.startPins)shortcuts.append(shortcutButton(id))
      }
      const accessories=h('details');accessories.className='wm-accessories';accessories.append(h('summary','البرامج الملحقة'),btn('فتح الرسام',()=>launch('paint')),btn('الفاكس والمسح الضوئي',()=>launch('scanner')))
      function listApps(){
        entries.replaceChildren();const query=search.value.trim()
        for(const [id,t] of Object.entries(apps))if(t.toLowerCase().includes(query.toLowerCase())){
          const row=h('div',undefined,'wm-app-row');row.append(shortcutButton(id))
          if(Object.hasOwn(pinTargets,id)){
            const options=btn('⋯',e=>pinOptions(e,id));options.setAttribute('aria-label','خيارات '+t);options.setAttribute('aria-haspopup','menu');row.append(options)
          }
          entries.append(row)
        }
        if(!query)entries.append(accessories);if(!entries.childElementCount)entries.append(h('p','لا توجد تطبيقات مطابقة.'))
      }
      search.oninput=listApps;search.onkeydown=e=>{if(e.key==='Enter')entries.querySelector('button')?.click()}
      listApps();list.append(search,shortcuts,entries);bench.append(list);search.focus()
    }
  }
  desk.addEventListener('pointerdown',e=>{if(menu&&!menu.contains(e.target))closeMenu()})
  desk.addEventListener('keydown',e=>{
    if(!modal&&e.ctrlKey&&e.shiftKey&&e.key==='Escape'){e.preventDefault();launch('processes');return;}
    if(e.key==='Escape'){closeMenu();if(start){start=false;render()}return}
    if(modal||app!=='explorer'||minimized||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return
    let fn;const ctrl=e.ctrlKey||e.metaKey
    if(dir!=='bin'){
      if(ctrl&&e.shiftKey&&e.code==='KeyN')fn=()=>create('folder')
      else if(ctrl&&e.code==='KeyC'&&selected)fn=()=>clipboard('copy')
      else if(ctrl&&e.code==='KeyX'&&selected)fn=()=>clipboard('move')
      else if(ctrl&&e.code==='KeyV'&&clip)fn=paste
      else if(e.key==='F2'&&selected)fn=rename
      else if(e.key==='Delete'&&selected)fn=()=>take('trash')
    }
    if(fn){e.preventDefault();fn()}
  })
  bar.addEventListener('contextmenu',e=>{if(e.target===bar)popup(e,[['مدير المهام',()=>launch('processes')]]);});
  bench.addEventListener('contextmenu',e=>{if(e.target===bench||e.target.className==='wm-shortcuts'){e.preventDefault();popup(e,[['عرض وترتيب الأيقونات',()=>{settingsPane='desktop';launch('settings')}],creationMenu(e,'desktop'),['مجلد جديد',()=>{openDir('desktop');create('folder')}],['إعدادات العرض',()=>{settingsPane='display';launch('settings')}],['تخصيص',()=>{settingsPane='background';launch('settings')}]])}})
  render()
  return ()=>{unmounted=true;clearInterval(timer);audioContext?.close().catch(()=>{});closeModal();host.replaceChildren()}
}

// Keep the saved desktop visible and allow inspection of files independently of editing.
export function mountReview(host,state){
 if(!valid(state)){host.replaceChildren(h('p','تعذّر عرض سطح المكتب المحفوظ.'));return;}
 const editor=h('div'),files=h('section'),heading=h('h3','ملفات المحاولة المحفوظة');
 files.dir='rtl';files.append(heading);host.replaceChildren(editor,files);
 const cleanup=mount(editor,state,()=>{},state.task);
 editor.inert=true;
 const byId=new Map(state.nodes.map(node=>[node.id,node]));
 function inspect(node){
  const details=h('details'),summary=h('summary',(icons[node.kind]||'')+' '+node.name);
  details.append(summary);
  details.ontoggle=()=>{
   if(!details.open||details.childElementCount>1)return;
   const panel=h('div');panel.style.paddingInlineStart='1rem';details.append(panel);
   if(node.kind==='folder'){
    const items=children(state,node.id);
    if(!items.length)panel.append(h('p','مجلد فارغ'));
    for(const item of items)panel.append(inspect(item));
   }else if(node.kind==='text'){
    const content=h('p',node.content);content.style.whiteSpace='pre-wrap';panel.append(content);
   }else if(node.kind==='drawing'){
    const canvas=h('canvas');canvas.width=600;canvas.height=320;canvas.style.maxWidth='100%';canvas.setAttribute('aria-label',node.name);
    paintCanvas(canvas,node.strokes);panel.append(canvas);
   }else if(node.kind==='image'&&isScan(node.asset)){
    const image=h('img');image.src=node.asset;image.alt=node.name;image.style.maxWidth='100%';panel.append(image);
   }else if(node.kind==='archive'){
    const list=h('ul');for(const entry of node.entries)list.append(h('li',entry.name));panel.append(list);
   }else if(node.kind==='shortcut'){
    const target=byId.get(node.target);panel.append(h('p',target?pathOf(state,target.id):'الملف الهدف غير موجود'));
   }else if(node.kind==='image'){
    const asset=animals.find(item=>item.id===node.asset)||projectImages[node.asset];
    panel.append(h('p',asset?asset.symbol+' '+asset.name:node.name));
   }
  };
  return details;
 }
 for(const id of roots)files.append(inspect(byId.get(id)));
 return cleanup;
}
