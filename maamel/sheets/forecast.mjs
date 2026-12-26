// Least-squares trend with a normal-approximation prediction interval.
export function forecast(cells,config){
 const {timeline,values,end,confidence}=config,range=/^([A-Z])([1-9]\d{0,3}):([A-Z])([1-9]\d{0,3})$/;
 function numbers(ref){const m=range.exec(ref);if(!m||m[1]!==m[3]||+m[4]-m[2]>500)throw Error('أدخل نطاق عمود واحد يتضمن القيم فقط');
  const data=[];for(let r=+m[2];r<=+m[4];r++){const raw=cells[m[1]+r]?.raw;if(raw==null||String(raw).trim()===''||!Number.isFinite(Number(raw)))throw Error('يتطلب التنبؤ سلسلة رقمية متصلة');data.push(Number(raw));}return data;
 }
 const x=numbers(timeline),y=numbers(values),n=x.length;
 if(n<3||n!==y.length)throw Error('حدد سلسلتين متساويتين من ثلاث نقاط على الأقل');
 const step=x[1]-x[0];if(step<=0||x.some((v,i)=>Math.abs(v-x[0]-i*step)>1e-7))throw Error('يلزم جدول زمني متزايد بفاصل ثابت');
 const count=Math.round((end-x.at(-1))/step);
 if(!Number.isFinite(end)||count<1||count>120||Math.abs(x.at(-1)+count*step-end)>1e-7)throw Error('اختر نهاية على الجدول الزمني ضمن 120 فترة مقبلة');
 const z={75:1.150349,90:1.644854,95:1.959964,99:2.575829}[confidence];if(!z)throw Error('اختر مستوى الثقة');
 const mean=x.reduce((a,b)=>a+b)/n,avg=y.reduce((a,b)=>a+b)/n,xx=x.reduce((a,v)=>a+(v-mean)**2,0),slope=x.reduce((a,v,i)=>a+(v-mean)*(y[i]-avg),0)/xx;
 const predict=t=>avg+slope*(t-mean),sigma=Math.sqrt(y.reduce((a,v,i)=>a+(v-predict(x[i]))**2,0)/(n-2));
 return Array.from({length:count},(_,i)=>{const t=x.at(-1)+(i+1)*step,value=predict(t),delta=z*sigma*Math.sqrt(1+1/n+(t-mean)**2/xx);return [t,value,value-delta,value+delta];});
}
