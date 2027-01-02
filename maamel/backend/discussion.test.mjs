import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import api from './index.mjs';
import {localDatabase} from './local-db.mjs';

test('approved classmates share only explicit discussion messages within the assignment window',async()=>{
 const DB=localDatabase();
 try{
  DB.exec(await readFile(new URL('./schema.sql',import.meta.url),'utf8'));
  async function call(path,method='GET',body,cookie=''){
   const response=await api.fetch(new Request('https://example.test/api/'+path,{method,headers:{cookie,'Content-Type':'application/json'},body:JSON.stringify(body)}),{DB});
   return {status:response.status,data:await response.json(),cookie:response.headers.get('set-cookie')?.split(';')[0]};
  }
  const teacher=await call('register','POST',{name:'معلم تجريبي',role:'teacher',username:'room_teacher',password:'synthetic-long-password'});
  DB.sq.prepare("UPDATE subscriptions SET status='active' WHERE ownerId=?").run(teacher.data.user.id);
  const c=await call('classes','POST',{name:'فصل تجريبي'},teacher.cookie);
  const students=[];
  for(let i=0;i<3;i++){
   const s=await call('enter-class','POST',{code:c.data.code});
   await call('device-name','POST',{name:'طالب تجريبي '+i},s.cookie);
   students.push(s);
  }
  await call('classes/'+c.data.id+'/approve','POST',{students:students.slice(0,2).map(s=>s.data.user.id)},teacher.cookie);
  const a=await call('assignments','POST',{title:'نقاش',classId:c.data.id,lab:'teams',task:'national-day-meeting',grade:10,term:1},teacher.cookie);
  const room='assignments/'+a.data.id+'/discussion',draft={messageId:crypto.randomUUID(),body:'نختار عرض المجموعة الثانية'};
  assert.equal((await call(room,'POST',draft,students[0].cookie)).status,200);
  assert.equal((await call(room,'POST',draft,students[0].cookie)).status,200);
  const peer=await call(room,'GET',undefined,students[1].cookie);
  assert.equal(peer.data.messages.length,1);assert.equal(peer.data.messages[0].body,draft.body);assert.equal(peer.data.messages[0].mine,0);
  assert.equal((await call(room,'GET',undefined,students[2].cookie)).status,404);
  assert.equal((await call(room,'POST',{...draft,body:'مختلف'},students[0].cookie)).status,409);
  const b=await call('assignments','POST',{title:'دفتر المدن',classId:c.data.id,lab:'notebook',task:'holiday-book',grade:10,term:1},teacher.cookie);
  const pages='assignments/'+b.data.id+'/pages';
  const page={pageId:crypto.randomUUID(),version:0,title:'المتاحف',section:'الرياض',body:'متحف'};
  assert.equal((await call(pages,'PUT',page,students[0].cookie)).data.version,1);
  assert.equal((await call(pages,'GET',undefined,students[1].cookie)).data.pages[0].body,page.body);
  assert.equal((await call(pages,'PUT',{...page,version:1,body:'متحفان'},students[1].cookie)).data.version,2);
  assert.equal((await call(pages,'PUT',{...page,version:1},students[0].cookie)).status,409);
  assert.equal((await call(pages,'GET',undefined,students[2].cookie)).status,404);
  assert.equal((await call('assignments/'+a.data.id+'/pages','GET',undefined,students[0].cookie)).status,404);
  const broadcast=await call('assignments','POST',{title:'بث',classId:c.data.id,lab:'teams',task:'class-broadcast',grade:10,term:1},teacher.cookie);
  const stream='assignments/'+broadcast.data.id+'/broadcast',slide={title:'الطاقة',body:'طاقة الرياح',version:0};
  assert.equal((await call(stream,'PUT',slide,students[0].cookie)).data.version,1);
  const audience=await call(stream,'GET',undefined,students[1].cookie);
  assert.deepEqual(audience.data.streams,[{title:slide.title,body:slide.body,version:1,mine:0}]);
  assert.equal((await call(stream,'PUT',{...slide,version:1,title:'الطاقة الشمسية'},students[0].cookie)).data.version,2);
  assert.equal((await call(stream,'PUT',slide,students[0].cookie)).status,409);
  assert.equal((await call(stream,'GET',undefined,students[2].cookie)).status,404);
  assert.equal((await call('assignments/'+b.data.id+'/broadcast','GET',undefined,students[0].cookie)).status,404);
  DB.sq.prepare("UPDATE assignments SET dueAt='2020-01-01T00:00:00.000Z' WHERE id=?").run(a.data.id);
  assert.equal((await call(room,'POST',{...draft,messageId:crypto.randomUUID()},students[1].cookie)).status,403);
 }finally{DB.close();}
});
