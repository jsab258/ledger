// Run G: Save and quit, then Continue, twice running; and the office door entered and left quickly.
import { open, shot } from './lib.mjs';
import { writeFileSync } from 'node:fs';
const out=[]; const note=(id,what,result)=>{const o={id,what,result};out.push(o);console.log(id,'|',what,'|',JSON.stringify(result));};
const safe=(x)=>{try{return JSON.parse(JSON.stringify(x));}catch{return String(x);}};
const g=await open(process.argv[2]||'dist',{seed:1990,label:'runG'});
const ctl=async()=>safe(await g.door.control());
const key=(k,a='tap',dev='keyboard')=>g.door.press({device:dev,control:k,action:a});
const frank=async()=>safe((await g.page.evaluate(()=>window.__mon.snapshot())).frank);
const faults=async()=>safe(await g.page.evaluate(()=>window.LEDGER.game.faults));
async function toControl(){
  await key('Enter'); await g.door.tick({steps:1});
  if((await ctl()).cutScene) await key('Escape');
  let n=0; while(n<400){const c=await ctl(); if(c.movesFrank) return n; await g.door.tick({steps:5});n+=5;}
  return n;
}
// G1: to control, then pause -> Save and quit (Down x8, Enter)
await toControl();
await key('Escape'); await g.door.tick({steps:2});
for(let i=0;i<8;i++) await key('ArrowDown');
await key('Enter'); await g.door.tick({steps:30});
const atTitle=await ctl();
await shot(g.page,'g-title-after-quit');
// G2: Continue by Enter: is the game paused?
await key('Enter'); await g.door.tick({steps:10});
const afterCont=await ctl();
const f=await frank();
await shot(g.page,'g-after-continue');
note('G1', 'Save and quit, then Continue', { atTitle, afterCont, frank:f, faults:await faults() });
// G3: Escape if paused to actually play, then Save and quit again and Continue again.
if(afterCont.paused){await key('Escape');await g.door.tick({steps:10});}
const playing=await ctl();
await key('Escape'); await g.door.tick({steps:2});
for(let i=0;i<8;i++) await key('ArrowDown');
await key('Enter'); await g.door.tick({steps:30});
await key('Enter'); await g.door.tick({steps:10});
note('G2', 'the same again', { playingBefore:playing, afterContinue:await ctl(), frank:await frank(), faults:await faults() });

// G4: reach Mickey's door by the frozen walk, stop there, then enter and leave by E six times.
const drv=await import(new URL('../../test/drivers/S01/walk.mjs',import.meta.url).href);
// walk expects the title; we are in a game already, so skip: use its steering here is not possible; just report
note('G3','walk driver not run (the game was already under way)',{control:await ctl()});
writeFileSync('lane/notes-runG.json',JSON.stringify(out,null,1));
await g.close();
