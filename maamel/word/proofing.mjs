// Teacher-authored practice vocabulary. The full system dictionary depends on the browser.
export const corrections=[
 ['الحاسوبب','الحاسوب'],['المرورر','المرور'],['البيانت','البيانات'],['المسجدد','المسجد'],['الشاطىء','الشاطئ'],['المصلون يزور','المصلون يزورون'],['المستخدمون يحمي','المستخدمون يحمون']
]
export function spellingIssues(paragraphs){
 return corrections.filter(([error])=>paragraphs.some(text=>new RegExp('(?<![\\p{L}])'+error+'(?![\\p{L}])','u').test(text)))
}

export const vocabulary={
 'مسجد':['جامع','مصلّى'],'ساحل':['شاطئ','ضفة'],'ممر':['معبر','مجاز'],'يرتفع':['يعلو','يصعد']
}
export function synonyms(term){
 const word=String(term||'').trim().replace(/[\u064b-\u065f\u0670]/g,'');
 return Object.entries(vocabulary).find(([key,values])=>key===word||values.some(v=>v.replace(/[\u064b-\u065f\u0670]/g,'')===word))
}
