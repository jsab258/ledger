// Run J: a small window: the title, the pause menu and the save screen at 640x360; a mouse-only New game.
import { open, shot } from './lib.mjs';
import { writeFileSync } from 'node:fs';
const g=await open(process.argv[2]||'dist',{seed:1990,label:'runJ',width:640,height:360});
const out=[]; const note=(id,what,res)=>{out.push({id,what,result:res});console.log(id,'|',what,'|',JSON.stringify(res));};
const key=(k,a='tap')=>g.door.press({device:'keyboard',control:k,action:a});
const ctl=async()=>JSON.parse(JSON.stringify(await g.door.control()));
const layout=async()=>g.page.evaluate(()=>{const els=[...document.querySelectorAll('button,[role=button],.btn')];const vis=els.map(e=>{const r=e.getBoundingClientRect();return {t:(e.innerText||'').replace(/\s+/g,' ').slice(0,24),top:Math.round(r.top),bottom:Math.round(r.bottom),left:Math.round(r.left),right:Math.round(r.right),shown:r.top<innerHeight&&r.bottom>0};});const sc=[...document.querySelectorAll('*')].filter(d=>{const s=getComputedStyle(d);return (s.overflowY==='auto'||s.overflowY==='scroll')&&d.scrollHeight>d.clientHeight+4;}).map(d=>({cls:d.className,sh:d.scrollHeight,ch:d.clientHeight,st:d.scrollTop}));return {win:[innerWidth,innerHeight],els:vis,scrolls:sc};});
note('J1','title at 640x360',await layout());
await shot(g.page,'j-title-640');
// mouse click the New Game button (its box from the title's layout)
const box=await g.page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(e=>/new game/i.test(e.innerText||''));if(!b)return null;const r=b.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};});
if(box) await g.page.mouse.click(box.x,box.y);
await g.door.tick({steps:30});
note('J2','mouse click New Game at 640x360',{box,control:await ctl()});
// pause at small size
if(!(await ctl()).cutScene){await key('Escape');await g.door.tick({steps:2});}
else {await key('Escape');await g.door.tick({steps:2});}
await g.page.waitForTimeout(200);
note('J3','pause menu at 640x360',await layout());
await shot(g.page,'j-pause-640');
// walk the pause menu by Down, check the last item is visible when focused
const focus=[];
for(let i=0;i<9;i++){await key('ArrowDown');await g.door.tick({steps:1});focus.push(await g.page.evaluate(()=>{const a=document.activeElement;const r=a&&a.getBoundingClientRect();return {t:(a&&(a.innerText||'').replace(/\s+/g,' ').slice(0,26))||'',top:r?Math.round(r.top):null,bottom:r?Math.round(r.bottom):null,win:innerHeight};}));}
note('J4','nine Down on the pause menu at 640x360',focus);
// open Save game (third item from Resume) and look at the slots
await key('Enter'); await g.door.tick({steps:2});
const saveText=await g.page.evaluate(()=>document.body.innerText.replace(/\n+/g,' | ').slice(0,600));
const lay=await layout();
await shot(g.page,'j-save-640');
note('J5','Save game at 640x360',{saveText,layout:lay});
writeFileSync('lane/notes-runJ.json',JSON.stringify(out,null,1));
await g.close();
