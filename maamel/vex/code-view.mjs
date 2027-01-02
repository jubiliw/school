export function codeView(blocks){
 const lines=[],scopes=[];
 for(const {op,value,name} of blocks){
  const v=String(value??'').replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-1632)).replace(/٫/g,'.');
  if(op==='otherwise'){lines.push('    '.repeat(Math.max(0,scopes.length-1))+'else:');continue;}
  if(['end','endif','finish'].includes(op)){
   if(op==='end')lines.push('    '.repeat(scopes.length)+'wait(5, MSEC)');
   scopes.pop();continue;
  }
  const condition=v.replace(/\bdownBlue\b/g,'down_eye.detect(BLUE)').replace(/\bwallNear\b/g,'(front_distance.get_distance(MM) < 150)').replace(/\bpositionX\b/g,'location.position(X, MM)').replace(/\bpositionY\b/g,'location.position(Y, MM)').replace(/(?<![<>=!])=(?!=)/g,'==');
  const statements={
   drive:'drivetrain.drive_for(FORWARD, '+v+', MM)',back:'drivetrain.drive_for(REVERSE, '+v+', MM)',
   left:'drivetrain.turn_for(LEFT, '+v+', DEGREES)',right:'drivetrain.turn_for(RIGHT, '+v+', DEGREES)',
   speed:'drivetrain.set_drive_velocity('+v+', PERCENT)',turnSpeed:'drivetrain.set_turn_velocity('+v+', PERCENT)',
   distance:name+' = front_distance.get_distance(MM)',distanceInches:name+' = front_distance.get_distance(INCHES)',
   wait:'wait('+v+', SECONDS)',set:name+' = '+v,change:name+' += '+v,printValue:'brain.print('+v+')',
   print:'brain.print('+JSON.stringify(String(value))+')',repeat:'for repeat_count in range('+v+'):',
   whileCompare:'while '+condition+':',untilCompare:'while not ('+condition+'):',ifCompare:'if '+condition+':',
   ifOdd:'if ('+v+') % 2 != 0:',ifEven:'if ('+v+') % 2 == 0:',comment:'# '+String(value).replace(/[\r\n]/g,' ')
  };
  if(!Object.hasOwn(statements,op))return 'يتضمن البرنامج لبنة لا يدعم عارض بايثون عرضها بعد.';
  lines.push('    '.repeat(scopes.length)+statements[op]);
  if(['repeat','whileCompare','untilCompare','ifCompare','ifOdd','ifEven'].includes(op))scopes.push(op);
 }
 return lines.join('\n');
}
