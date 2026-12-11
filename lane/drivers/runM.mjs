// Run M: a save made outside Mickey's restored from inside, and the talk panel at a smaller window.
import { open, shot } from './lib.mjs';
import { writeFileSync } from 'node:fs';
const g=await open(process.argv[2]||'dist',{seed:1990,label:'runM'});
const out=[]; const note=(id,what,res)=>{out.push({id,what,result:res});console.log(id,'|',what,'|',JSON.stringify(res));};
const key=(k,a='tap')=>g.door.press({device:'keyboard',control:k,action:a});
const ctl=async()=>JSON.parse(JSON.stringify(await g.door.control()));
const snap=async()=>await g.page.evaluate(()=>window.__mon.snapshot());
const walk=await import(new URL('../../test/drivers/S01/walk.mjs',import.meta.url).href);
await walk.default(g.door,{seed:1990});
const sv=await g.door.save({name:'outside'});
note('M1','save at the door before entering',{sv,at:(await snap()).frank,control:await ctl()});
await key('KeyE'); await g.door.tick({steps:2});
await key('KeyA','down');
let found=false; for(let i=0;i<240;i++){await g.door.tick({steps:2}); const s=await g.door.screen(); if((s.prompts||[]).some(p=>/sheila/i.test(p.text||''))){found=true;break;}}
await key('KeyA','up'); await g.door.tick({steps:2});
await key('KeyE'); await g.door.tick({steps:6});
const inTalk=await ctl();
await shot(g.page,'m-talk-1280');
await g.page.setViewportSize({width:640,height:360}); await g.door.tick({steps:4}); await g.page.waitForTimeout(300);
const box=await g.page.evaluate(()=>{const els=[...document.querySelectorAll('[data-door], .panel, .talk, div')].filter(e=>/SHEILA DUNN/.test(e.innerText||'')); const e=els.sort((a,b)=>a.getBoundingClientRect().width-b.getBoundingClientRect().width)[0]; if(!e)return null; const r=e.getBoundingClientRect(); return {tag:e.tagName,cls:e.className,left:Math.round(r.left),top:Math.round(r.top),right:Math.round(r.right),bottom:Math.round(r.bottom),win:[innerWidth,innerHeight]};});
await shot(g.page,'m-talk-640');
const clip=await g.page.evaluate(()=>{const all=[...document.querySelectorAll('button,[role=button]')].filter(e=>e.offsetParent); return all.map(e=>({t:(e.innerText||'').replace(/\s+/g,' ').slice(0,40),sw:e.scrollWidth,cw:e.clientWidth})).filter(x=>x.sw>x.cw+1);});
note('M2','talk at 640 by 360',{inTalk,box,clippedButtons:clip});
await g.page.setViewportSize({width:1280,height:720}); await g.door.tick({steps:4});
await key('Escape'); await g.door.tick({steps:2});
const rs=await g.door.restore({name:'outside'}); await g.door.tick({steps:60}); await g.page.waitForTimeout(3000);
const f=(await snap()).frank;
await shot(g.page,'m-restored-outside');
note('M3','restore the outside save from inside',{rs,frank:f,space:f&&f.space,control:await ctl()});
// one tap of W to see if the picture comes
await key('KeyW'); await g.door.tick({steps:1}); await g.page.waitForTimeout(300);
await shot(g.page,'m-restored-after-w');
note('M4','one tap of W after the restore',{frank:(await snap()).frank,control:await ctl()});
writeFileSync('lane/notes-runM.json',JSON.stringify(out,null,1));
await g.close();
