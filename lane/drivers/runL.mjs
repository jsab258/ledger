// Run L: after New game and control, is the world drawn before any input? Wait, then a tap of W.
import { open, shot } from './lib.mjs';
import { writeFileSync } from 'node:fs';
const g=await open(process.argv[2]||'dist',{seed:1990,label:'runL'});
const out=[]; const note=(id,what,res)=>{out.push({id,what,result:res});console.log(id,'|',what,'|',JSON.stringify(res));};
const key=(k,a='tap')=>g.door.press({device:'keyboard',control:k,action:a});
const ctl=async()=>JSON.parse(JSON.stringify(await g.door.control()));
await key('Enter'); await g.door.tick({steps:1}); if((await ctl()).cutScene) await key('Escape');
let n=0; while(n<400){if((await ctl()).movesFrank)break; await g.door.tick({steps:5});n+=5;}
note('L0','control at',{n,control:await ctl()});
await g.door.tick({steps:60});
await g.page.waitForTimeout(5000);
await shot(g.page,'l-control-no-input-5s');
note('L1','5 real seconds at control, no input',{control:await ctl()});
// tap W once and wait 0.3 s
await key('KeyW'); await g.door.tick({steps:1}); await g.page.waitForTimeout(300);
await shot(g.page,'l-after-one-w');
note('L2','one tap of W',{control:await ctl()});
// 600 idle steps, no keys
await g.door.tick({steps:600}); await g.page.waitForTimeout(300);
await shot(g.page,'l-after-600-idle');
note('L3','600 idle steps after the tap',{control:await ctl()});
// move the mouse over the canvas, no click
await g.page.mouse.move(640,400); await g.page.mouse.move(700,420); await g.page.waitForTimeout(500);
await shot(g.page,'l-after-mouse-move');
note('L4','mouse moved over the page',{control:await ctl()});
// click on the canvas
await g.page.mouse.click(640,400); await g.door.tick({steps:2}); await g.page.waitForTimeout(300);
await shot(g.page,'l-after-click');
note('L5','one click on the world',{control:await ctl()});
writeFileSync('lane/notes-runL.json',JSON.stringify(out,null,1));
await g.close();
