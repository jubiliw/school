const sample='Digital Skills\nLearning Python\nText files';
const cities='Riyadh\nJeddah\nAbha\nDammam\n';
const grades='85\n90\n93\n87\n98';
const definitions=[
 ['read-lines','قراءة سطرين من الملف',204,'افتح file.txt المرفق للقراءة. استخدم readline مرتين واطبع السطرين الأولين ثم أغلق الملف.','file.txt',sample],
 ['append-line','إلحاق نص بملف موجود',205,'أضف سطر This is the new text. إلى نهاية file.txt مستخدمًا وضع الإلحاق. أعد فتح الملف واطبع محتواه كاملًا.','file.txt',sample],
 ['overwrite-text','استبدال محتوى الملف',206,'افتح file.txt بوضع الكتابة واستبدل محتواه بالجملة The previous text has been deleted... ثم اقرأ الملف واطبعه.','file.txt',sample],
 ['write-cities','إنشاء ملف المدن',206,'أنشئ cities.txt واكتب Riyadh وJeddah وAbha وDammam بهذا الترتيب، كل مدينة في سطر. أعد فتح الملف واطبع محتواه.','cities.txt',null],
 ['cities-readlines','تحويل أسطر المدن إلى قائمة',208,'اقرأ cities.txt باستخدام readlines واطبع القائمة الناتجة بما فيها فواصل الأسطر.','cities.txt',cities],
 ['grades-summary-file','حفظ مجموع الدرجات ومتوسطها',210,'اقرأ الدرجات الخمس من grades.txt، واحسب مجموعها ومتوسطها. ألحق بالملف سطرًا للمجموع وآخر للمتوسط ثم اطبع محتواه كما في ص211.','grades.txt',grades]
];
export const fileTasks=definitions.map(row=>row.slice(0,4));
export function seedText(task){
 const def=definitions.find(([id])=>id===task);
 return def&&def[5]!==null?{textFiles:{[def[4]]:def[5]}}:{};
}
export function gradeTextTask(state,id){
 const def=definitions.find(row=>row[0]===id);if(!def)return;
 const name=def[4],run=state?.fileRun;
 if(!run||run.source!==state.source||!run.read?.includes(name))return {score:0,feedback:'شغّل البرنامج بعد قراءة ملف النشاط.'};
 const content=state.textFiles?.[name],output=String(run.output).trim(),modes=(run.opened||[]).filter(pair=>pair[0]===name).map(pair=>pair[1]);
 const normalized=output.split(/\s+/).join(' ');let checks;
 if(id==='read-lines')checks=[normalized==='Digital Skills Learning Python',/\.readline\s*\(/.test(state.source)&&content===sample];
 if(id==='append-line'||id==='overwrite-text'){
  const append=id==='append-line',wanted=append?sample+'\nThis is the new text.':'The previous text has been deleted...';
  checks=[modes.includes(append?'a':'w'),content?.trimEnd()===wanted,output===wanted];
 }
 if(id==='write-cities')checks=[modes.includes('w'),content?.trimEnd()===cities.trimEnd(),output===cities.trimEnd()];
 if(id==='cities-readlines')checks=[/\.readlines\s*\(/.test(state.source),/^\[['"]Riyadh\\n['"], ['"]Jeddah\\n['"], ['"]Abha\\n['"], ['"]Dammam\\n['"]\]$/.test(output)];
 if(id==='grades-summary-file'){
  const lines=String(content||'').trimEnd().split('\n');
  checks=[modes.includes('a'),lines.slice(0,5).join('\n')===grades,lines.length===7&&/\b453(?:\.0+)?\s*$/.test(lines[5])&&/\b90\.60*\s*$/.test(lines[6]),Boolean(content)&&output.endsWith(content.trimEnd())];
 }
 return {score:Math.round(100*checks.filter(Boolean).length/checks.length),feedback:'تُفحص قراءة الملف ومحتواه ونتيجة التشغيل.'};
}
