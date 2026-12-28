import {forecast} from './forecast.mjs';
import {el,field,select} from '../office-common/ui.mjs';
import {drawChart} from './charts.mjs';
export function forecastDialog(ui,body,createSheet){
 const old=body.forecast||{},time=el('input'),values=el('input'),end=el('input'),status=el('output'),view=el('div');
 time.value=old.timeline||'A2:A13';values.value=old.values||'C2:C13';end.type='number';end.value=old.end||24;
 const chart=select('نوع المخطط',[['line','خطي'],['column','عمودي']],()=>{}),confidence=select('مستوى الثقة',[75,90,95,99].map(v=>[String(v),v+'%']),()=>{});chart.value=old.chart||'line';confidence.value=String(old.confidence||95);
 function preview(){
  const config={timeline:time.value.trim().toUpperCase(),values:values.value.trim().toUpperCase(),end:end.valueAsNumber,confidence:Number(confidence.value),chart:chart.value};
  view.replaceChildren();const rows=forecast(body.cells,config),table=el('table'),tr=table.insertRow();
  for(const h of ['الفترة','التوقع','الحد الأدنى','الحد الأعلى'])tr.append(el('th',h));
  for(const row of rows){const r=table.insertRow();for(const v of row)r.insertCell().textContent=String(Number(v.toFixed(2)));}
  const plot=el('div');drawChart(plot,{kind:config.chart,title:'القيم المتوقعة'},{labels:rows.map(r=>String(r[0])),series:[{name:'التوقع',points:rows.map(r=>r[1])}]});view.append(plot,table);status.textContent='';return config;
 }
 function check(){try{preview();return true;}catch(e){status.textContent=e.message;return false;}}
 for(const n of [time,values,end,chart,confidence])n.addEventListener('change',check);
 ui.dialog('التنبؤ بالاتجاه الخطي',[el('p','تقدير خطي مع نطاق تنبؤ تقريبي.'),field('نطاق الفترات',time),field('نطاق القيم',values),field('نهاية التنبؤ',end),confidence,chart,status,view],[['حفظ التنبؤ',()=>{if(!check())return false;body.forecast=preview();ui.touch();}],['إنشاء ورقة التنبؤ',()=>{if(!check())return false;const config=preview();body.forecast=config;createSheet(config); }]]);check();
}
