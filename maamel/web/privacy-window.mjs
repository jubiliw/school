const day=86400000;
export function privacyRecords(now){
 return ['history','cookies'].flatMap(kind=>[2,36].map(hours=>({kind,site:hours===2?'مكتبة الصف':'بوابة التدريب',time:now-hours*3600000})));
}
export function clearWindow(privacy,kinds,period,now){
 const records=privacy.records??privacyRecords(now);
 const selected=[...kinds];
 const removed=records.filter(r=>selected.includes(r.kind)&&(period==='all'||(r.time<=now&&r.time>=now-day)));
 return {...privacy,records:records.filter(r=>!removed.includes(r)),lastClear:{selected,period,removed:removed.map(r=>r.kind)},evidence:null};
}
export function privacyEvidence(privacy){
 const clear=privacy.lastClear;
 return {blocked:privacy.blockPopups===true,period:clear?.period||'',categories:[...(clear?.selected||[])],removed:[...(clear?.removed||[])]};
}
export function evidenceCanvas(evidence){
 const canvas=document.createElement('canvas');canvas.width=760;canvas.height=245;
 const ctx=canvas.getContext('2d');ctx.fillStyle='#f3faf8';ctx.fillRect(0,0,760,245);
 ctx.fillStyle='#173e3a';ctx.direction='rtl';ctx.textAlign='right';ctx.font='22px sans-serif';
 const categories={history:'سجل التصفح',cookies:'ملفات الارتباط',passwords:'كلمات المرور'};
 const lines=['معامل · إعدادات خصوصية المتصفح التدريبي','النوافذ المنبثقة: '+(evidence.blocked?'محظورة':'مسموح بها'),'نطاق آخر مسح: '+({day:'آخر 24 ساعة',all:'كل الوقت'}[evidence.period]||'لم يُنفذ'),'الفئات: '+(evidence.categories.map(k=>categories[k]).join('، ')||'لا توجد')];
 lines.forEach((line,i)=>ctx.fillText(line,725,45+52*i,695));return canvas;
}
