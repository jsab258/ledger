// Run H: Escape at the title; the walk to Mickey's; in and out of the door quickly six times; then a long idle.
import { open, shot } from './lib.mjs';
import { writeFileSync } from 'node:fs';
const out=[]; const note=(id,what,result)=>{const o={id,what,result};out.push(o);console.log(id,'|',what,'|',JSON.stringify(result));};
const safe=(x)=>{try{return JSON.parse(JSON.stringify(x));}catch{return String(x);}};
const g=await open(process.argv[2]||'dist',{seed:1990,label:'runH'});
const ctl=async()=>safe(await g.door.control());
const key=(k,a='tap')=>g.door.press({device:'keyboard',control:k,action:a});
const snap=async()=>safe(await g.page.evaluate(()=>window.__mon.snapshot()));
const scr=async()=>{const s=await g.door.screen();return safe({prompts:(s.prompts||[]).map(p=>p.text||p),panels:(s.panels||[]).map(p=>p.title||''),subtitles:(s.subtitles||[]).slice(0,3)});};
// H1: Escape at the title twice.
await key('Escape'); await g.door.tick({steps:2});
const e1=await ctl(); const s1=await scr();
await key('Escape'); await g.door.tick({steps:2});
note('H1','Escape twice at the title',{after1:e1,screen:s1,after2:await ctl(),errors:g.errors.filter(x=>!/GL Driver/.test(x)).slice(-3)});
// H2: walk to Mickey's door with the frozen driver.
const drv=await import(new URL('../../test/drivers/S01/walk.mjs',import.meta.url).href);
let derr=null; try{await drv.default(g.door,{seed:1990});}catch(e){derr=String(e&&e.message||e).slice(0,300);}
note('H2','walk to Mickey\'s door',{derr,control:await ctl(),screen:await scr(),faults:(await snap()).faults});
await shot(g.page,'h-at-door');
// H3: in and out six times by E, 30 steps apart; the space each time.
const seq=[];
for(let i=0;i<6;i++){
  await key('KeyE'); await g.door.tick({steps:30});
  seq.push({i,space:(await snap()).frank.space,control:await ctl(),screen:await scr()});
}
note('H3','six quick E at Mickey\'s door',seq);
await shot(g.page,'h-after-door-spam');
// H4: long idle 20,000 steps where he stands.
const f0=(await snap()).frank;
await g.door.tick({steps:20000});
const f1=(await snap()).frank;
const perf=safe(await g.door.perf());
note('H4','idle 20,000 steps',{from:f0,to:f1,perf,faults:(await snap()).faults,control:await ctl()});
await shot(g.page,'h-after-idle');
writeFileSync('lane/notes-runH.json',JSON.stringify(out,null,1));
await g.close();
