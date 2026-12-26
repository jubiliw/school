// The design stores the symbol identifier. Editor and PDF use the same paths.
export const peripherals=[
 ['keyboard','لوحة المفاتيح','M2 7h28v13H2z M5 11h2m2 0h2m2 0h2m2 0h2m2 0h2m2 0h2 M5 14h2m2 0h2m2 0h2m2 0h2m2 0h2m2 0h2 M10 17h12'],
 ['mouse','فأرة','M16 2c-5 0-8 4-8 9v4c0 5 3 9 8 9s8-4 8-9v-4c0-5-3-9-8-9z M16 2v8 M8 11h16'],
 ['display','شاشة','M2 3h28v16H2z M16 19v4 M10 24h12'],
 ['printer','طابعة','M7 9V2h18v7 M7 18H3V9h26v9h-4 M7 15h18v9H7z M10 19h12'],
 ['mic','ميكروفون','M12 6a4 4 0 0 1 8 0v7a4 4 0 0 1-8 0z M8 12v2a8 8 0 0 0 16 0v-2 M16 22v3 M11 25h10'],
 ['speaker','مكبر صوت','M7 2h18v22H7z M18 7a2 2 0 1 1-4 0a2 2 0 1 1 4 0 M21 16a5 5 0 1 1-10 0a5 5 0 1 1 10 0']
];
export function drawPeripheral(ctx,item){
 const symbol=peripherals.find(([id])=>id===item.symbol);
 if(!symbol)return;
 ctx.save();ctx.translate(item.x,item.y);ctx.scale(item.w/32,item.h/26);
 ctx.strokeStyle=item.color;ctx.lineWidth=1.3;ctx.lineJoin='round';ctx.stroke(new Path2D(symbol[2]));ctx.restore();
}
