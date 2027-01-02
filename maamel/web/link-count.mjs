export const linkPage='https://معرفة.test/روابط-الصف';
const targets=[['معلومات الروبوت','https://موسوعة.test/الروبوتات'],['قواعد الخصوصية','https://معرفة.test/الخصوصية'],['السلامة في المختبر','https://معرفة.test/السلامة']];
export function gradeLinks(state){
 const checks=[state?.browserChoice==='المتصفح',Number(String(state?.linkCount??'').replace(/[٠-٩]/g,c=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(c))))===targets.length,targets.some(([,url])=>state?.followedLink===url)];
 return {score:Math.round(100*checks.filter(Boolean).length/3),feedback:'اختر التطبيق الذي يفتح صفحات الويب، وعدّ روابط مقالة الصف ثم جرّب فتح أحدها.'};
}
export function linkExercise(parent,state,update,follow){
 const section=document.createElement('section'),heading=document.createElement('h3');heading.textContent='مجلّة الصف الرقمية';section.append(heading);
 const app=document.createElement('select');app.setAttribute('aria-label','التطبيق المناسب لفتح الموقع');
 for(const [v,label] of [['','اختر التطبيق'],['الآلة الحاسبة','▦ الآلة الحاسبة'],['المتصفح','🌐 المتصفح'],['محرر الصور','🎨 محرر الصور']])app.add(new Option(label,v));
 app.value=state.browserChoice||'';app.onchange=()=>update({browserChoice:app.value});section.append(app);
 const article=document.createElement('p');article.append('في عدد اليوم، ندعوك إلى قراءة ');
 targets.forEach(([label,url],i)=>{const link=document.createElement('a');link.href=url;link.textContent=label;link.onclick=e=>{e.preventDefault();follow(url);};article.append(link,i===targets.length-1?'، ثم ناقش أحد الموضوعات مع زملائك.':'، ');});
 section.append(article);const label=document.createElement('label');label.textContent='كم ارتباطًا تشعبيًا في نص المجلة؟ ';
 const count=document.createElement('input');count.inputMode='numeric';count.maxLength=2;count.size=3;count.value=state.linkCount||'';count.oninput=()=>update({linkCount:count.value});label.append(count);section.append(label);parent.append(section);
}
