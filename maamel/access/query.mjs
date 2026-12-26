export function queryRows(db,spec){
 const refs=[...spec.fields,spec.filter,spec.group,spec.subgroup,...(spec.sort||[])].filter(Boolean);
 if(!spec.fields.length)throw Error('اختر حقلاً واحدًا على الأقل');
 const tables=new Map(db.tables.map(t=>[t.name,t]));
 for(const [name,field] of refs)if(!tables.get(name)?.fields.some(f=>f.name===field))throw Error('تغير تصميم أحد الحقول');
 const base=refs[0][0], joined=new Set([base]);
 let rows=tables.get(base).records.map(r=>new Map([[base,r]]));
 for(const [target] of refs){
  if(joined.has(target))continue;
  const queue=[...joined],visited=new Set(queue),previous=new Map();
  for(let i=0;i<queue.length&&!visited.has(target);i++)for(const link of db.relationships){
   const here=queue[i],next=link.parent===here?link.child:link.child===here?link.parent:null;
   if(!next||visited.has(next)||!tables.has(next))continue;
   visited.add(next);queue.push(next);previous.set(next,{here,next,link});
  }
  if(!visited.has(target))throw Error('أنشئ علاقة بين الجداول المختارة');
  const path=[];for(let n=target;!joined.has(n);){const step=previous.get(n);path.unshift(step);n=step.here;}
  for(const {here,next,link} of path){
   const forward=link.parent===here,left=forward?link.parentField:link.childField,right=forward?link.childField:link.parentField;
   const index=new Map();for(const record of tables.get(next).records){const v=record[right];if(v==null||v==='')continue;const k=String(v);if(!index.has(k))index.set(k,[]);index.get(k).push(record);}
   const matches=[];for(const row of rows){
    const key=row.get(here)[left];if(key==null||key==='')continue;
    for(const record of index.get(String(key))||[]){if(matches.length>=5000)throw Error('ضيّق الجداول إلى أقل من ٥٠٠٠ نتيجة');matches.push(new Map([...row,[next,record]]));}
   }
   rows=matches;joined.add(next);
  }
 }
 const val=(r,[t,f])=>String(r.get(t)?.[f]??'');
 if(spec.filter){
  const value=String(spec.value).trim(),op=spec.operator||'eq';
  if(op!=='eq'&&(!['lt','gt'].includes(op)||!value||!Number.isFinite(Number(value))))throw Error('أدخل عددًا صالحًا للمقارنة');
  rows=rows.filter(r=>{const actual=val(r,spec.filter).trim();if(op==='eq')return actual===value;
   return actual!==''&&Number.isFinite(Number(actual))&&(op==='lt'?Number(actual)<Number(value):Number(actual)>Number(value));});
 }
 if(spec.subgroup&&(!spec.group||JSON.stringify(spec.group)===JSON.stringify(spec.subgroup)))throw Error("اختر حقلين مختلفين لمستويي التجميع");
 const order=[spec.group,spec.subgroup,...(spec.sort||[])].filter(Boolean);
 rows.sort((a,b)=>{for(const key of order){const x=val(a,key),y=val(b,key);const numeric=x.trim()&&y.trim()&&Number.isFinite(+x)&&Number.isFinite(+y);const diff=numeric?+x-+y:x.localeCompare(y,'ar',{numeric:true});if(diff)return key!==spec.group&&key!==spec.subgroup&&spec.descending?.includes(JSON.stringify(key))?-diff:diff;}return 0;});
 return rows.map(row=>({group:spec.group?val(row,spec.group):'',...(spec.subgroup?{subgroup:val(row,spec.subgroup)}:{}),values:spec.fields.map(f=>val(row,f))}));
}
