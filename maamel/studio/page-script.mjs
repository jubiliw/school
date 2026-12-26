import {parse} from './acorn.mjs';
// Interpret textbook statements against an adapter for the private preview.
export function pageScript(adapter){
 const vars=new Map(),functions=new Map();let budget;
 function value(n,depth){
  if(!n||--budget<0||depth>18)throw Error('بلغ المقطع حد التنفيذ');
  const next=x=>value(x,depth+1);
  if(n.type==='Literal'&&['string','number','boolean'].includes(typeof n.value))return n.value;
  if(n.type==='Identifier'&&vars.has(n.name))return vars.get(n.name);
  if(n.type==='LogicalExpression'){
   const left=next(n.left);
   if(n.operator==='&&')return left&&next(n.right);
   if(n.operator==='||')return left||next(n.right);
  }
  if(n.type==='BinaryExpression'){const a=next(n.left),b=next(n.right);switch(n.operator){case '+':return typeof a==='string'||typeof b==='string'?(String(a)+String(b)).slice(0,4000):Number(a)+Number(b);case '<':return a<b;case '>':return a>b;case '<=':return a<=b;case '>=':return a>=b;case '===':case '==':return a===b;case '!==':case '!=':return a!==b;}}
  if(n.type==='AssignmentExpression'){
   const v=next(n.right),left=n.left;if(!['=','+='].includes(n.operator))throw Error('معامل غير مدعوم');
   if(left.type==='Identifier'){vars.set(left.name,n.operator==='='?v:String(vars.get(left.name)??'')+v);return v;}
   if(left.type==='MemberExpression'&&!left.computed){const target=next(left.object),key=left.property.name;
    if(target?.node&&['textContent','innerHTML','className'].includes(key)){const prop=key==='innerHTML'?'textContent':key;target.node[prop]=(n.operator==='+='?String(target.node[prop]||''):'')+String(v);return v;}}
  }
  if(n.type==='MemberExpression'&&!n.computed){const o=next(n.object);if(o?.node&&['className','textContent','innerHTML'].includes(n.property.name))return o.node[n.property.name==='innerHTML'?'textContent':n.property.name];}
  if(n.type==='CallExpression'||n.type==='NewExpression'){
   const c=n.callee,args=n.arguments.map(next);if(c.type==='Identifier'){
    if(c.name==='Date'&&!args.length)return n.type==='NewExpression'?adapter.now():adapter.now().toString();
    if(c.name==='alert'){adapter.alert(String(args[0]??''));return;}
    if(functions.has(c.name)){statement(functions.get(c.name).body,depth+1);return;}
   }
   if(c.type==='MemberExpression'&&!c.computed){const fn=c.property.name;
    if(c.object.name==='document'){if(fn==='write'){adapter.write(String(args[0]??''));return;}if(fn==='getElementById')return {node:adapter.byId(String(args[0]))};}
    if(c.object.name==='window'&&fn==='alert'){adapter.alert(String(args[0]??''));return;}
    const obj=next(c.object);if(obj instanceof Date&&['toString','toLocaleString','toLocaleDateString','toLocaleTimeString','getHours','getMinutes'].includes(fn)&&!args.length)return obj[fn]();
   }
  }
  throw Error('تعليمة غير مدعومة في معاينة المعمل');
 }
 function statement(n,depth){if(--budget<0||depth>18)throw Error('تجاوز حد التنفيذ');
  switch(n.type){case 'BlockStatement':for(const a of n.body)statement(a,depth+1);break;
   case 'VariableDeclaration':for(const d of n.declarations){if(d.id.type!=='Identifier')throw Error('اسم غير صالح');vars.set(d.id.name,d.init?value(d.init,depth+1):undefined);}break;
   case 'IfStatement':if(value(n.test,depth+1))statement(n.consequent,depth+1);else if(n.alternate)statement(n.alternate,depth+1);break;
   case 'ExpressionStatement':value(n.expression,depth+1);break;
   case 'FunctionDeclaration':case 'EmptyStatement':break;default:throw Error('تعليمة غير مدعومة في معاينة المعمل');}
 }
 return code=>{if(typeof code!=='string'||code.length>50000)throw Error('حجم المقطع أكبر من الحد');budget=600;
  const ast=parse(code,{ecmaVersion:2020});for(const n of ast.body)if(n.type==='FunctionDeclaration'&&!n.params.length)functions.set(n.id.name,n);
  for(const n of ast.body)statement(n,0);
 };
}
