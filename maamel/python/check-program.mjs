// Replay the input, arithmetic, assignment and output statements taught in these activities.
const fail=()=>{throw Error('unsupported');};
export function replay(source,inputs){
 if(typeof source!=='string'||source.length>12000)fail();
 const vars=new Map(),lines=[],values=[...inputs];let operations=0;
 const token=/\s+|#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\d+(?:\.\d*)?|\*\*|\/\/|[A-Za-z_]\w*|[=()+\-*/%,]/gy;
 for(const line of source.replace(/\r/g,'').split('\n')){
  const tokens=[];token.lastIndex=0;
  while(token.lastIndex<line.length){const m=token.exec(line);if(!m)fail();if(!/^\s|^#/.test(m[0]))tokens.push(m[0]);if(++operations>5000)fail();}
  if(!tokens.length)continue;
  let i=0;
  function eat(t){if(tokens[i++]!==t)fail();}
  function argumentsList(){
   const args=[];eat('(');while(tokens[i]!==')'){args.push(expr());if(tokens[i]!==',')break;i++;}eat(')');return args;
  }
  function atom(){
   const t=tokens[i++];if(!t)fail();
   if(t==='('){const value=expr();eat(')');return value;}
   if(/^["']/.test(t))return t.slice(1,-1).replace(/\\([ntr\\"'])/g,(_,ch)=>({n:'\n',t:'\t',r:'\r'}[ch]??ch));
   if(/^\d/.test(t))return Number(t);
   if(tokens[i]==='('){
    const args=argumentsList();
    if(t==='input'&&args.length<=1&&values.length)return String(values.shift());
    const v=args[0];if(t==='str'&&args.length===1)return String(v);
    if(t==='round'&&[1,2].includes(args.length)&&typeof v==='number'&&Math.abs(args[1]||0)<=12)return Number(v.toFixed(Math.max(0,args[1]||0)));
    if(['float','int'].includes(t)&&args.length===1&&String(v).trim()!==''&&Number.isFinite(Number(v))){
     if(t==='int'&&typeof v==='string'&&!/^[+-]?\d+$/.test(v.trim()))fail();
     return t==='int'?Math.trunc(Number(v)):Number(v);
    }
    fail();
   }
   if(!vars.has(t))fail();return vars.get(t);
  }
  function unary(){if(tokens[i]==='+'||tokens[i]==='-'){const sign=tokens[i++],v=unary();if(typeof v!=='number')fail();return sign==='-'?-v:v;}const v=atom();if(tokens[i]==='**'){i++;return v**unary();}return v;}
  function product(){let v=unary();while(['*','/','//','%'].includes(tokens[i])){const op=tokens[i++],r=unary();if(typeof r!=='number'||typeof v!=='number')fail();v=op==='*'?v*r:op==='/'?v/r:op==='//'?Math.floor(v/r):v-r*Math.floor(v/r);if(!Number.isFinite(v))fail();}return v;}
  function expr(){let v=product();while(['+','-'].includes(tokens[i])){const op=tokens[i++],r=product();if(typeof v!==typeof r||(op==='-'&&typeof v!=='number'))fail();v=op==='+'?v+r:v-r;if(typeof v==='string'&&v.length>4000)fail();}return v;}
  if(tokens[0]==='print'){i++;lines.push(argumentsList());}
  else{const key=tokens[i++];if(!/^[A-Za-z_]\w*$/.test(key))fail();eat('=');vars.set(key,expr());}
  if(i!==tokens.length)fail();
 }
 return {vars,lines,consumed:inputs.length-values.length};
}
