import twelfth from './grade-12.json' with {type:'json'};
import eleventh from './grade-11.json' with {type:'json'};
import tenth from './grade-10.json' with {type:'json'};
import ninth from './grade-09.json' with {type:'json'};
import eighth from './grade-08.json' with {type:'json'};
import seventh from './grade-07.json' with {type:'json'};
import fourth from './grade-04.json' with {type:'json'};
import fifth from './grade-05.json' with {type:'json'};
import sixth from './grade-06.json' with {type:'json'};
export const books=[fourth,fifth,sixth,seventh,eighth,ninth,tenth,eleventh,twelfth];
export function isAssigned(program,task,grade,term,page){
 return books.some(book=>book.grade===grade&&book.activities.some(a=>a.program===program&&a.task===task&&(page===undefined||a.page===page)&&book.lessons.some(l=>l.term===term&&a.page>=l.start&&a.page<=l.end)));
}
