// Run O: push Frank into the walls around Mickey's door from four standing places in eight directions each, and
// test his place against every building plot in data/map.json. Read only; no game code touched.
import { open, shot } from './lib.mjs';
import { writeFileSync, readFileSync } from 'node:fs';
const map=JSON.parse(readFileSync('data/map.json','utf8'));
const plots=(map.plots||[]).filter(p=>p.building&&Array.isArray(p.outline)&&p.outline.length>=3);
function inPoly(x,y,poly){let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [xi,yi]=poly[i],[xj,yj]=poly[j];if((yi>y)!==(yj>y)&&x<((xj-xi)*(y-yi))/(yj-yi)+xi)c=!c;}return c;}
function insideBy(x,y,poly,inset){return [[0,0],[inset,0],[-inset,0],[0,inset],[0,-inset]].every(([dx,dy])=>inPoly(x+dx,y+dy,poly));}
const g=await open(process.argv[2]||'dist',{seed:1990,label:'runO'});
const out=[]; const note=(id,what,res)=>{out.push({id,what,result:res});console.log(id,'|',what,'|',JSON.stringify(res));};
const key=(k,a='tap')=>g.door.press({device:'keyboard',control:k,action:a});
const snap=async()=>await g.page.evaluate(()=>window.__mon.snapshot());
const frank=async()=>(await snap()).frank;
const walk=await import(new URL('../../test/drivers/S01/walk.mjs',import.meta.url).href);
await walk.default(g.door,{seed:1990});
const dirs=[['KeyW'],['KeyS'],['KeyA'],['KeyD'],['KeyW','KeyA'],['KeyW','KeyD'],['KeyS','KeyA'],['KeyS','KeyD']];
const name=(combo)=>combo.map(k=>k.replace('Key','')).join('+');
const breach=(f)=>{if(!f)return null;const hit=plots.find(p=>insideBy(f.x,f.y,p.outline,0.2));return hit?{plot:hit.id,name:hit.name}:null;};
const rows=[];
const places=[];
for(let p=0;p<4;p++){
  // reposition between sweeps: back off along a different way each time
  if(p===1){await key('KeyS','down');await g.door.tick({steps:250});await key('KeyS','up');}
  if(p===2){await key('KeyA','down');await g.door.tick({steps:250});await key('KeyA','up');}
  if(p===3){await key('KeyD','down');await g.door.tick({steps:350});await key('KeyD','up');}
  const start=await frank(); places.push({p,start});
  for(const combo of dirs){
    for(const k of combo) await key(k,'down');
    await g.door.tick({steps:250});
    for(const k of combo) await key(k,'up');
    const f=await frank();
    rows.push({p,dir:name(combo),x:+f.x.toFixed(2),y:+f.y.toFixed(2),space:f.space,inside:breach(f)});
  }
}
note('O1','four standing places, eight pushes each',{places,rows,breaches:rows.filter(r=>r.inside)});
await shot(g.page,'o-wall-sweep');
writeFileSync('lane/notes-runO.json',JSON.stringify(out,null,1));
await g.close();
