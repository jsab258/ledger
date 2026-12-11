// Run N: does the black first screen lift on its own after the 6 s notice, with no key pressed?
import { open, shot } from './lib.mjs';
import { writeFileSync } from 'node:fs';
const g=await open(process.argv[2]||'dist',{seed:1990,label:'runN'});
const out=[]; const note=(id,what,res)=>{out.push({id,what,result:res});console.log(id,'|',what,'|',JSON.stringify(res));};
const key=(k,a='tap')=>g.door.press({device:'keyboard',control:k,action:a});
const ctl=async()=>JSON.parse(JSON.stringify(await g.door.control()));
await key('Enter'); await g.door.tick({steps:1}); if((await ctl()).cutScene) await key('Escape');
let n=0; while(n<400){if((await ctl()).movesFrank)break; await g.door.tick({steps:5});n+=5;}
await g.door.tick({steps:60});
const marks=[4,6,8,10,14];
const res=[];
for(const s of marks){ await g.page.waitForTimeout((s-(res.length?marks[res.length-1]:0))*1000); await shot(g.page,'n-no-input-'+s+'s'); res.push({s,control:await ctl()}); }
note('N1','waited with no input to 14 s',res);
await key('KeyW'); await g.door.tick({steps:1}); await g.page.waitForTimeout(300);
await shot(g.page,'n-after-w');
writeFileSync('lane/notes-runN.json',JSON.stringify(out,null,1));
await g.close();
