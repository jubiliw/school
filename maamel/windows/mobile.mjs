const platforms = {ios:'آي أو إس',android:'أندرويد'};
const icons = ['الصور','الكاميرا','الملاحظات'];
const themes = {بحر:'#c5eef8',رمل:'#f5deb3',حديقة:'#c7edd4'};

export function mobilePanel(body, saved, save, h, btn, preferred){
  let platform = preferred || 'ios';
  let pane = 'الرئيسية';
  function render(){
    const screens = saved || {};
    const device = {home:platform==='ios'?[...icons]:[],folder:[],volume:50,brightness:75,theme:'بحر',date:'',...screens[platform]};
    function edit(values){
      saved = {...screens,[platform]:{...device,...values}};
      save(saved);
      render();
    }
    body.replaceChildren();
    for(const [key,label] of Object.entries(platforms)){
      const switcher=btn(label,()=>{platform=key;pane='الرئيسية';render();});
      switcher.setAttribute('aria-pressed',String(platform===key));body.append(switcher);
    }
    const display=h('section');
    display.style.cssText='max-width:25rem;min-height:14rem;padding:1rem;border-radius:1rem;color:#142d37';
    display.style.background=themes[device.theme];
    display.style.filter='brightness('+(0.65+0.0035*device.brightness)+')';
    display.append(h('h3',platforms[platform]+' · '+pane));body.append(display);
    function go(next){pane=next;render();}
    if(pane==='الرئيسية'){
      display.append(btn('الإعدادات',()=>go('الإعدادات')),btn('مجلد الدراسة',()=>go('مجلد الدراسة')));
      if(platform==='android')display.append(btn('قائمة التطبيقات',()=>go('قائمة التطبيقات')));
      for(const icon of device.home){
        const row=h('div');row.append(h('strong',icon),btn('نقل '+icon+' إلى مجلد الدراسة',()=>edit({home:device.home.filter(x=>x!==icon),folder:[...device.folder,icon]})));
        const index=device.home.indexOf(icon);
        if(index>0)row.append(btn('تقديم '+icon,()=>{const home=[...device.home];[home[index-1],home[index]]=[home[index],home[index-1]];edit({home});}));
        display.append(row);
      }
    }else if(pane==='قائمة التطبيقات'){
      for(const icon of icons){
        const add=btn('إضافة اختصار '+icon,()=>edit({home:[...device.home,icon]}));
        add.disabled=device.home.includes(icon)||device.folder.includes(icon);display.append(add);
      }
    }else if(pane==='مجلد الدراسة'){
      for(const icon of device.folder)display.append(btn('إرجاع '+icon+' إلى الشاشة الرئيسية',()=>edit({folder:device.folder.filter(x=>x!==icon),home:[...device.home,icon]})));
    }else{
      for(const [key,label] of [['volume','الصوت'],['brightness','السطوع'],['date','التاريخ والوقت'],['theme','الخلفية']]){
        const control=h(key==='theme'?'select':'input');
        if(key==='theme'){for(const name of Object.keys(themes))control.add(new Option(name,name));}
        else control.type=key==='date'?'datetime-local':'range';
        control.value=device[key];control.onchange=()=>edit({[key]:control.type==='range'?Number(control.value):control.value});
        const group=h('label',label+' ');group.style.display='block';group.append(control);display.append(group);
      }
    }
    if(pane!=='الرئيسية')display.append(btn('الشاشة الرئيسية',()=>go('الرئيسية')));
  }
  render();
}
