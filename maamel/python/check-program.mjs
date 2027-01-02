// Replay the input, arithmetic, assignment and output statements taught in these activities.
const fail=()=>{throw Error('unsupported');};
const scalar=value=>['string','number','boolean'].includes(typeof value);
const dictValue=v=>scalar(v)||(Array.isArray(v)&&v.length<=200&&v.every(scalar));
export function replay(source,inputs){
 if(typeof source!=='string'||source.length>12000)fail();
 const globals=new Map(),mathModule=Symbol('math');
 let vars=globals,frame=null,operations=0,calls=0;
 function scope(name){
  return frame&&frame.locals.has(name)&&!frame.globals.has(name)?vars:globals;
 }
 function read(name){const ns=scope(name);if(!ns.has(name))fail();return ns.get(name);}
 function write(name,value){scope(name).set(name,value);}
 const functions=new Map(),lines=[],trace=new Set(),values=[...inputs],returned=Symbol();
 let output='';
 const token=/\s+|#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\d+(?:\.\d*)?|\*\*|\/\/|[A-Za-z_]\w*|==|!=|<=|>=|[{}:;<>=()\[\]+\-*/%,.]/gy;
 function statement(line,mode='statement'){
  if(++operations>30000)fail();
  const tokens=[];token.lastIndex=0;
  while(token.lastIndex<line.length){const m=token.exec(line);if(!m)fail();if(!/^\s|^#/.test(m[0]))tokens.push(m[0]);if(++operations>5000)fail();}
  if(tokens.at(-1)===';')tokens.pop();
  if(!tokens.length)return;
  let i=0;
  function eat(t){if(tokens[i++]!==t)fail();}
  function argumentsList(){
   const args=[];eat('(');while(tokens[i]!==')'){args.push(expr());if(tokens[i]!==',')break;i++;}eat(')');return args;
  }
  function atom(){
   const t=tokens[i++];if(!t)fail();
   if(t==='{'){
    const dictionary=new Map();
    while(tokens[i]!=='}'){
     const key=expr();eat(':');const value=expr();
     if(!scalar(key)||!dictValue(value)||dictionary.size>=200)fail();
     dictionary.set(key,value);
     if(tokens[i]!==',')break;i++;
    }
    eat('}');return dictionary;
   }
   if(t==='('||t==='['){
    const close=t==='('?')':']',items=[];let comma=false;
    while(tokens[i]!==close){const item=expr();if((!scalar(item)&&!(Array.isArray(item)&&item.length<=12&&item.every(scalar)))||items.length>=200)fail();items.push(item);if(tokens[i]!==',')break;comma=true;i++;}
    eat(close);if(t==='('&&items.length===1&&!comma)return items[0];
    return t==='('?Object.freeze(items):items;
   }
   if(/^["']/.test(t))return t.slice(1,-1).replace(/\\([ntr\\"'])/g,(_,ch)=>({n:'\n',t:'\t',r:'\r'}[ch]??ch));
   if(t==='True'||t==='False')return t==='True';
   if(/^\d/.test(t))return Number(t);
   if(tokens[i]==='.'&&scope(t).get(t)===mathModule){
    i++;const member=tokens[i++];trace.add('math.'+member);
    if(member==='pi')return Math.PI;
    if(member==='e')return Math.E;
    const args=argumentsList();
    if(args.some(v=>typeof v!=='number')||args.length!==(member==='pow'?2:1))fail();
    if(member==='degrees')return args[0]*180/Math.PI;
    if(member==='radians')return args[0]*Math.PI/180;
    if(!['sin','cos','tan','log','log10','pow','sqrt','floor','ceil'].includes(member))fail();
    const result=Math[member](...args);if(!Number.isFinite(result))fail();return result;
   }
   if(tokens[i]==='('){
    if(functions.has(t)){
     const fn=functions.get(t),bound=new Map(),prior=frame,previous=vars;
     if(calls>=12)fail();
     eat('(');let positional=0,named=false;
     while(tokens[i]!==')'){
      let key;
      if(tokens[i+1]==='='){key=tokens[i++];i++;named=true;}
      else{if(named)fail();key=fn.names[positional++];}
      if(!fn.names.includes(key)||bound.has(key))fail();
      bound.set(key,expr());if(tokens[i]!==',')break;i++;
     }
     eat(')');
     for(const key of fn.names)if(!bound.has(key)){
      if(!fn.defaults.has(key))fail();bound.set(key,fn.defaults.get(key));
     }
     trace.add('call:'+t);frame=fn;vars=bound;calls++;
     try{block(fn.start,fn.end,fn.indent,0)}catch(e){if(e?.tag===returned)return e.value;throw e}
     finally{vars=previous;frame=prior;calls--}
     return null;
    }
    const args=argumentsList();
    if(t==='input'&&args.length<=1&&values.length)return String(values.shift());
    const v=args[0];
    if(args.length===1&&Array.isArray(v)){
     if(['len','sum','min','max'].includes(t))trace.add(t);
     if(t==='len')return v.length;
     if(v.length&&v.every(n=>typeof n==='number')){
      if(t==='min'||t==='max')return Math[t](...v);
      if(t==='sum')return v.reduce((a,b)=>a+b,0);
     }
    }
    if(t==='dict'&&!args.length)return new Map();
    if(t==='list'&&args.length===1&&Array.isArray(v))return [...v];
    if(t==='str'&&args.length===1)return String(v);
    if(t==='round'&&[1,2].includes(args.length)&&typeof v==='number'&&Math.abs(args[1]||0)<=12)return Number(v.toFixed(Math.max(0,args[1]||0)));
    if(['float','int'].includes(t)&&args.length===1&&String(v).trim()!==''&&Number.isFinite(Number(v))){
     if(t==='int'&&typeof v==='string'&&!/^[+-]?\d+$/.test(v.trim()))fail();
     return t==='int'?Math.trunc(Number(v)):Number(v);
    }
    if((t==='max'||t==='min')&&args.length&&args.every(n=>typeof n==='number'))return Math[t](...args);
    fail();
   }
   let value=read(t);
   while(tokens[i]==='['){if(value instanceof Map){eat('[');const key=expr();eat(']');if(!value.has(key))fail();trace.add('dict-index');value=value.get(key);}else value=value[subscript(value)];}
   if(Array.isArray(value)&&tokens[i]==='.'){
    eat('.');eat('count');const args=argumentsList();if(args.length!==1)fail();
    trace.add('list.count');return value.filter(item=>item===args[0]).length;
   }
   if(value instanceof Map&&tokens[i]==='.'){
    eat('.');const method=tokens[i++],args=argumentsList();
    if(method==='get'&&args.length>=1&&args.length<=2){trace.add('dict.get');return value.has(args[0])?value.get(args[0]):args[1]??null;}
    if(args.length||!['keys','values'].includes(method))fail();
    trace.add('dict.'+method);
    return [...value[method]()];
   }
   return value;
  }
  function subscript(seq){
   if(!Array.isArray(seq))fail();eat('[');let n=expr();eat(']');trace.add(Object.isFrozen(seq)?'tuple-index':'index');if(n<0){trace.add('index-negative');n+=seq.length;}
   if(!Number.isInteger(n)||n<0||n>=seq.length)fail();return n;
  }
  function unary(){if(tokens[i]==='+'||tokens[i]==='-'){const sign=tokens[i++],v=unary();if(typeof v!=='number')fail();return sign==='-'?-v:v;}const v=atom();if(tokens[i]==='**'){i++;return v**unary();}return v;}
  function product(){let v=unary();while(['*','/','//','%'].includes(tokens[i])){const op=tokens[i++],r=unary();if(op==='*'&&(typeof v==='string'||typeof r==='string')){
    const str=typeof v==='string'?v:r,count=typeof v==='string'?r:v;
    if(!Number.isSafeInteger(count)||count>4000||str.length*Math.max(0,count)>4000)fail();
    v=str.repeat(Math.max(0,count));continue;
   }if(typeof r!=='number'||typeof v!=='number')fail();v=op==='*'?v*r:op==='/'?v/r:op==='//'?Math.floor(v/r):v-r*Math.floor(v/r);if(!Number.isFinite(v))fail();}return v;}
  function sum(){let v=product();while(['+','-'].includes(tokens[i])){const op=tokens[i++],r=product();if(typeof v!==typeof r||(op==='-'&&typeof v!=='number'))fail();v=op==='+'?v+r:v-r;if(typeof v==='string'&&v.length>4000)fail();}return v;}
  function compare(){
   let left=sum(),ok=true,found=false;
   while(['<','>','<=','>=','==','!='].includes(tokens[i])){
    const op=tokens[i++],right=sum();found=true;
    ok=ok&&(op==='<'?left<right:op==='>'?left>right:op==='<='?left<=right:op==='>='?left>=right:op==='=='?left===right:left!==right);left=right;
   }return found?ok:left;
  }
  function negation(){
   if(tokens[i]!=='not')return compare();
   i++;const value=negation();
   if(Array.isArray(value)||typeof value==='string')return value.length===0;
   if(value instanceof Map)return value.size===0;
   return !value;
  }
  function conjunction(){let v=negation();while(tokens[i]==='and'){i++;const r=negation();v=v&&r}return v}
  function expr(){let v=conjunction();while(tokens[i]==='or'){i++;const r=conjunction();v=v||r}return v}

  if(mode==='parameters'){
   eat('(');const names=[],defaults=new Map();
   while(tokens[i]!==')'){
    const name=tokens[i++];if(!/^[A-Za-z_]\w*$/.test(name)||names.includes(name))fail();
    names.push(name);
    if(tokens[i]==='='){i++;defaults.set(name,expr());}else if(defaults.size)fail();
    if(tokens[i]!==',')break;i++;
   }
   eat(')');if(i!==tokens.length)fail();return {names,defaults};
  }
  if(mode==='expr'){const value=expr();if(i!==tokens.length)fail();return value}
  if(mode==='range'){const args=argumentsList();if(i!==tokens.length||args.length<1||args.length>3||args.some(n=>!Number.isSafeInteger(n)))fail();return args}
  if(tokens[0]==='import'&&tokens[1]==='math'){
   i=2;let name='math';if(tokens[i]==='as'){i++;name=tokens[i++];if(!/^[A-Za-z_]\w*$/.test(name))fail();}
   write(name,mathModule);
  }
  else if(tokens[0]==='print'){
   i++;eat('(');const args=[];let end='\n',sep=' ';
   while(tokens[i]!==')'){
    if(['end','sep'].includes(tokens[i])&&tokens[i+1]==='='){const key=tokens[i];i+=2;const value=expr();if(typeof value!=='string')fail();if(key==='end')end=value;else sep=value}
    else args.push(expr());
    if(tokens[i]!==',')break;i++;
   }eat(')');lines.push(structuredClone(args));output+=args.join(sep)+end;if(output.length>30000)fail();
  }
  else if(tokens[0]==='del'){
   i++;const name=tokens[i++],seq=read(name);
   if(tokens[i]==='['&&seq instanceof Map){eat('[');const key=expr();eat(']');if(!seq.delete(key))fail();trace.add('dict.delete');}
   else scope(name).delete(name);
  }
  else if(tokens[0]==='return'){if(!calls)fail();i++;const value=expr();if(i!==tokens.length)fail();throw {tag:returned,value}}
  else if(tokens[1]==='('){expr();}
  else if(tokens[1]==='['||tokens[1]==='.'){
   const seq=read(tokens[i++]);if(seq instanceof Map){
    if(tokens[i]==='['){eat('[');const key=expr();eat(']');eat('=');const value=expr();if(!scalar(key)||!dictValue(value)||(!seq.has(key)&&seq.size>=200))fail();seq.set(key,value);trace.add('dict.set');}
    else{
     eat('.');const method=tokens[i++],args=argumentsList();
     if(method==='clear'&&!args.length)seq.clear();
     else if(method==='update'&&args.length===1&&args[0] instanceof Map){
      for(const [key,value] of args[0]){if(!seq.has(key)&&seq.size>=200)fail();seq.set(key,value);}
     }else fail();
     trace.add('dict.'+method);
    }
   }
   else if(!Array.isArray(seq)||Object.isFrozen(seq))fail();
   else if(tokens[i]==='['){const n=subscript(seq);eat('=');const v=expr();if(Array.isArray(v))fail();seq[n]=v;trace.add('set-index');}
   else {
    eat('.');const method=tokens[i++],args=argumentsList();
    if(method==='append'&&args.length===1&&scalar(args[0])&&seq.length<200)seq.push(args[0]);
    else if(method==='remove'&&args.length===1&&seq.includes(args[0]))seq.splice(seq.indexOf(args[0]),1);
    else if(method==='clear'&&!args.length)seq.length=0;
    else if(method==='reverse'&&!args.length)seq.reverse();
    else if(method==='sort'&&!args.length&&seq.every(v=>typeof v===typeof seq[0]&&scalar(v)))seq.sort((a,b)=>a<b?-1:a>b?1:0);
    else fail();
    trace.add('list.'+method);
   }
  }

  else{const key=tokens[i++];if(!/^[A-Za-z_]\w*$/.test(key))fail();eat('=');write(key,expr());}
  if(i!==tokens.length)fail();
 }
 const stopLoop=Symbol('break');
 const program=[];let balance=0;
 for(const raw of source.replace(/\r/g,'').split('\n')){
  const line=raw.trim();if(!line||line.startsWith('#'))continue;
  const lexemes=line.match(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#.*|[^"'#]+/g)||[];
  const code=lexemes.filter(t=>!t.startsWith('#')).join('').trim();
  if(balance)program.at(-1).line+=' '+code;
  else program.push({line:code,indent:raw.match(/^\s*/)[0].replace(/\t/g,'        ').length});
  for(const t of lexemes)if(!/^["'#]/.test(t))for(const ch of t){
   if('([{'.includes(ch))balance++;else if(')]}'.includes(ch))balance--;
   if(balance<0||balance>64)fail();
  }
 }
 if(balance)fail();
 function block(start,end,indent,depth,inLoop=false,inCondition=false){
  if(depth>12)fail();
  for(let k=start;k<end;){
   const row=program[k];if(row.indent!==indent)fail();
   const def=/^def\s+([A-Za-z_]\w*)\s*\(([^()]*)\)\s*:\s*(?:#.*)?$/.exec(row.line);
   if(def){
    if(depth||calls)fail();
    const signature=statement('('+def[2]+')','parameters');
    const locals=new Set(signature.names),globalNames=new Set();
    let next=k+1;
    for(;next<end&&program[next].indent>indent;next++){
     const line=program[next].line;
     const declaration=/^global\s+([A-Za-z_]\w*)\s*(?:#.*)?$/.exec(line);
     if(declaration){
      if(signature.names.includes(declaration[1]))fail();
      globalNames.add(declaration[1]);continue;
     }
     const binding=/^(?:for\s+([A-Za-z_]\w*)\s+in\b|([A-Za-z_]\w*)\s*[+*\-]?=(?!=))/.exec(line);
     if(binding)locals.add(binding[1]||binding[2]);
    }
    if(next===k+1)fail();
    functions.set(def[1],{...signature,locals,globals:globalNames,start:k+1,end:next,indent:program[k+1].indent});k=next;continue;
   }
   if(frame&&/^global\s+[A-Za-z_]\w*\s*(?:#.*)?$/.test(row.line)){k++;continue;}
   const header=/^(for|while|if)\s+(.+?):\s*(?:#.*)?$/.exec(row.line);
   if(!header){
    if(/^break\s*(?:#.*)?$/.test(row.line)){if(!inLoop)fail();trace.add('break');throw stopLoop;}
    const aug=/^([A-Za-z_]\w*)\s*([+*-])=\s*(.+)$/.exec(row.line);
    statement(aug?aug[1]+'='+aug[1]+aug[2]+'('+aug[3]+')':row.line);k++;continue;
   }
   const [,type,test]=header;trace.add(type);
   if(inCondition&&type==='if')trace.add('nested-if');
   if(inLoop&&type==='for')trace.add('nested-for');
   let next=k+1;while(next<end&&program[next].indent>indent)next++;
   if(next===k+1)fail();
   function body(){if(++operations>30000)fail();block(k+1,next,program[k+1].indent,depth+1,inLoop||type!=='if',inCondition||type==='if')}
   function iterate(){try{body();return true}catch(error){if(error===stopLoop)return false;throw error}}
   if(type==='for'){
    const iterable=/^([A-Za-z_]\w*)\s+in\s+([A-Za-z_]\w*)$/.exec(test);
    if(iterable){const seq=read(iterable[2]);if(!Array.isArray(seq))fail();for(const value of seq){write(iterable[1],value);if(!iterate())break;}k=next;continue;}
    const range=/^([A-Za-z_]\w*)\s+in\s+range\s*(\(.*\))$/.exec(test);if(!range)fail();
    const args=statement(range[2],'range'),from=args.length===1?0:args[0],to=args.length===1?args[0]:args[1],step=args[2]??1;if(!step)fail();
    for(let n=from;step>0?n<to:n>to;n+=step){write(range[1],n);if(!iterate())break;}
   }else if(type==='while'){while(statement(test,'expr')){if(!iterate())break}}
   else{
    let matched=Boolean(statement(test,'expr'));if(matched)body();
    while(next<end&&program[next].indent===indent){
     const alternative=/^(?:elif\s+(.+?)|else)\s*:\s*(?:#.*)?$/.exec(program[next].line);if(!alternative)break;
     const first=next+1;next=first;while(next<end&&program[next].indent>indent)next++;
     if(first===next)fail();if(!matched&&(!alternative[1]||statement(alternative[1],'expr'))){block(first,next,program[first].indent,depth+1,inLoop,true);matched=true}
     if(!alternative[1])break;
    }
   }
   k=next;
  }
 }
 block(0,program.length,0,0);
 return {vars,lines,trace,output,consumed:inputs.length-values.length};
}
