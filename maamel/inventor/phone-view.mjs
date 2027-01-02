import {el,button,field,select} from '../office-common/ui.mjs';
import {pickerItems} from './variables.mjs';
export const isContainer=c=>c?.type==='horizontal'||c?.type==='vertical';
export const types={button:'زر',label:'تسمية',picker:'منتقي القائمة',textbox:'مربع نص',horizontal:'ترتيب أفقي',vertical:'ترتيب عمودي',image:'صورة'};
export function phoneView(scr,{project:p,globals,inputs={},captions=new Map(),fire,edit=false,selected:c,dropZone,choose}){
const ph=el('div',null,'phone');if(/^data:image\/jpeg;base64,[\w+/=]+$/.test(scr.background))ph.style.backgroundImage='url('+scr.background+')';ph.append(el('strong',scr.title||scr.name));if(scr.components.some(c=>[c.widthUnit,c.heightUnit].includes('percent'))){
    ph.style.containerType='size';ph.style.height='min(32rem,75vh)';ph.style.overflow='auto';
   }if(edit)dropZone(ph,'');ph.style.justifyContent=scr.alignY||'start';ph.style.alignItems=scr.alignX||'stretch';
   const containers=new Map();for(const box of scr.components.filter(isContainer)){
    const area=el('div');area.style.cssText='display:flex;gap:.25rem;min-height:2rem;flex-wrap:wrap;max-width:100%;';area.style.flexDirection=box.type==='horizontal'?'row':'column';
    area.style.justifyContent=(box.type==='horizontal'?box.alignX:box.alignY)||'start';area.style.alignItems=(box.type==='horizontal'?box.alignY:box.alignX)||'start';
    if(/^data:image\/jpeg;base64,[\w+/=]+$/.test(box.image||'')){
     area.style.backgroundImage='url('+box.image+')';area.style.backgroundSize='contain';area.style.backgroundRepeat='no-repeat';area.style.backgroundPosition='center';area.style.minHeight='6rem';
    }
    area.style.alignSelf=box.fill?'stretch':'start';if(edit){dropZone(area,box.id);area.style.border='1px dashed #527c76';area.append(button(types[box.type],()=>choose(box.id)));}containers.set(box.id,area);
   }
   for(const widget of scr.components){let n;
    if(isContainer(widget))n=containers.get(widget.id);
    else if(edit)n=button(widget.text||types[widget.type],()=>choose(widget.id));
    else if(widget.type==='image')n=el('figure');
    else if(widget.type==='button')n=button(widget.text,()=>fire(widget));
    else if(widget.type==='textbox'){const t=el('input');t.value=inputs[widget.id]||'';t.oninput=()=>{inputs[widget.id]=t.value;};n=field(widget.text,t);}
    else if(widget.type==='label')n=el('p',captions.get(widget.id)??widget.text);
    else n=field(widget.text,select(widget.text,[['','اختر'],...pickerItems(p,widget,globals).map(v=>[v,v])],v=>fire(widget,v)));
    if(edit&&widget===c)n.style.outline='2px solid #067e75';if(['button','image'].includes(widget.type)&&/^data:image\/jpeg;base64,[a-z0-9+/]+=*$/i.test(widget.image||'')){const pic=el('img');pic.src=widget.image;pic.alt=widget.alt||widget.text||'صورة';pic.style.cssText='max-width:100%;object-fit:contain';pic.width=widget.width||120;pic.height=widget.height||100;
     if(widget.widthUnit==='percent')pic.style.width=widget.width+'cqw';
     if(widget.heightUnit==='percent')pic.style.height=widget.height+'cqh';
     if(widget.type==='image')n.style.margin='0';n.prepend(pic);}
    if(widget.textAlign)n.style.textAlign=widget.textAlign;if(widget.bold)n.style.fontWeight='bold';if(widget.bg)n.style.backgroundColor=widget.bg;if(widget.ink)n.style.color=widget.ink;(containers.get(widget.parent)||ph).append(n);
   }return ph;
  }
