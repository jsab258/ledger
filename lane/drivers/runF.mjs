// Run F: the title start watched frame by frame, the Settings page walked by Down and by wheel, and the Save
// game / Load game screens. Also Mickey's door entered and left quickly.
import { open, shot } from './lib.mjs';
import { writeFileSync } from 'node:fs';
const out=[]; const note=(id,what,result)=>{const o={id,what,result};out.push(o);console.log(id,'|',what,'|',JSON.stringify(result));};
const safe=(x)=>{try{return JSON.parse(JSON.stringify(x));}catch{return String(x);}};
const g=await open(process.argv[2]||'dist',{seed:1990,label:'runF'});
const ctl=async()=>safe(await g.door.control());
const key=(k,a='tap',dev='keyboard')=>g.door.press({device:dev,control:k,action:a});
const clock=async()=>safe(await g.page.evaluate(()=>({tick:window.__ledgerClock.clock.tick,gm:+window.__ledgerClock.clock.gameMinutes.toFixed(2)})));
const snap=async()=>safe(await g.page.evaluate(()=>window.__mon.snapshot()));

// F1: New game watched at 30, 120, 600, 1200 steps: control and a picture at each.
await key('Enter');
const seen=[];
for(const [i,n] of [[1,30],[2,90],[3,480],[4,600]]){ await g.door.tick({steps:n}); seen.push({at:seen.reduce((a,b)=>a+b.n,0)+n, control:await ctl(), clock:await clock()}); await shot(g.page,'f-ferry-'+i); }
note('F1','ferry shot watched to 1200 steps; paused flag and picture each',seen);

// F2: control now; Settings via pause menu (Down 4 from Resume, Enter).
let c=await ctl(); if(c.cutScene){await key('Escape');}
let guard=0; while(!(await ctl()).movesFrank && guard<200){await g.door.tick({steps:10});guard++;}
await key('Escape'); await g.door.tick({steps:2});
for(let i=0;i<4;i++) await key('ArrowDown');
await key('Enter'); await g.door.tick({steps:2});
const geom=await g.page.evaluate(()=>{const el=document.scrollingElement; const form=document.querySelector('form'); const box=[...document.querySelectorAll('div,main,section')].map(d=>({sh:d.scrollHeight,ch:d.clientHeight,st:d.scrollTop,ov:getComputedStyle(d).overflowY})).filter(x=>x.sh>x.ch+4); return {win:[innerWidth,innerHeight],doc:[el.scrollHeight,el.clientHeight],form:form&&[form.scrollHeight,form.clientHeight],boxes:box.slice(0,5)};});
// walk the settings with Down 40 times, reading the focus/scroll
const downs=[];
for(let i=0;i<40;i++){await key('ArrowDown');await g.door.tick({steps:1});downs.push(await g.page.evaluate(()=>{const a=document.activeElement; const el=document.scrollingElement; return {tag:a&&a.tagName, txt:(a&&(a.innerText||a.value)||'').slice(0,30), top:a?Math.round(a.getBoundingClientRect().top):null, st:el?Math.round(el.scrollTop):0};}));}
await shot(g.page,'f-settings-40-down');
note('F2','Settings geometry and 40 Down',{geom,first:downs.slice(0,6),last:downs.slice(-8)});
// wheel over the page
await g.page.mouse.move(640,400); await g.page.mouse.wheel(0,1200); await g.door.tick({steps:1});
const afterWheel=await g.page.evaluate(()=>({st:document.scrollingElement.scrollTop, active:document.activeElement&&document.activeElement.tagName}));
await shot(g.page,'f-settings-wheel');
note('F3','wheel down over Settings',afterWheel);
// Escape, open Save game (pause -> Down 2) and read the screen
await key('Escape'); await g.door.tick({steps:2});
for(let i=0;i<2;i++) await key('ArrowDown');
await key('Enter'); await g.door.tick({steps:2});
const saveScreen=await g.page.evaluate(()=>({html:document.body.innerText.slice(0,1200)}));
await shot(g.page,'f-save-screen');
note('F4','pause -> Save game screen',saveScreen);
await key('Escape'); await g.door.tick({steps:2});
// Load game screen
for(let i=0;i<2;i++) await key('ArrowDown');
await key('Enter'); await g.door.tick({steps:2});
const loadScreen=await g.page.evaluate(()=>({html:document.body.innerText.slice(0,1200)}));
await shot(g.page,'f-load-screen');
note('F5','pause -> Load game screen',loadScreen);
writeFileSync('lane/notes-runF.json',JSON.stringify(out,null,1));
await g.close();
