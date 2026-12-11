// Run K: Continue five times from the title, watching the first second each time (F4's watch note).
import { open, shot } from './lib.mjs';
import { writeFileSync } from 'node:fs';
const g=await open(process.argv[2]||'dist',{seed:1990,label:'runK'});
const out=[]; const note=(id,what,res)=>{out.push({id,what,result:res});console.log(id,'|',what,'|',JSON.stringify(res));};
const key=(k,a='tap')=>g.door.press({device:'keyboard',control:k,action:a});
const ctl=async()=>JSON.parse(JSON.stringify(await g.door.control()));
const key3=['ArrowDown','ArrowDown','ArrowDown','ArrowDown','ArrowDown','ArrowDown','ArrowDown','ArrowDown'];
// start a game once
await key('Enter'); await g.door.tick({steps:1}); if((await ctl()).cutScene) await key('Escape');
let n=0; while(n<400){if((await ctl()).movesFrank)break; await g.door.tick({steps:5});n+=5;}
const cycles=[];
for(let c=0;c<5;c++){
  await key('Escape'); await g.door.tick({steps:2});
  for(const k of key3) await key(k);
  await key('Enter'); await g.door.tick({steps:30}); // save and quit to the title
  await key('Enter'); // Continue
  const samples=[];
  let step=0;
  for(const s of [1,4,10,30,120]){ await g.door.tick({steps:s-step}); step=s; samples.push({at:s,control:await ctl()}); }
  // a second look after 2 real seconds with no input
  await g.page.waitForTimeout(2000);
  const c2=await ctl();
  await shot(g.page,'k-continue-'+c);
  // is the canvas black right now? sample the centre
  const px=await g.page.evaluate(()=>{const c=document.querySelector('canvas'); if(!c) return null; try{const d=c.getContext('webgl2')||c.getContext('webgl'); const a=new Uint8Array(4); d.readPixels(Math.floor(c.width/2),Math.floor(c.height/2),1,1,d.RGBA,d.UNSIGNED_BYTE,a); return [...a];}catch(e){return String(e);}});
  cycles.push({c,samples,after2s:c2,centrePixel:px});
  // if paused, resume for the next cycle
  if(c2.paused){await key('Escape');await g.door.tick({steps:10});}
}
note('K1','five Continue cycles',cycles);
writeFileSync('lane/notes-runK.json',JSON.stringify(out,null,1));
await g.close();
