import { open } from './lib.mjs';
const g = await open('dist',{seed:1990,label:'probe2'});
console.log(JSON.stringify(await g.page.evaluate(()=>{
  const L=window.LEDGER; const o={};
  const desc=(v,d=0)=>{ if(v===null||v===undefined) return String(v); const t=typeof v; if(t==='number'||t==='string'||t==='boolean') return v; if(t==='function') return 'fn'; if(d>2) return Array.isArray(v)?'arr'+v.length:Object.keys(v).slice(0,15); if(Array.isArray(v)) return v.slice(0,3).map(x=>desc(x,d+1)); const r={}; for(const k of Object.keys(v).slice(0,25)) r[k]=desc(v[k],d+1); return r; };
  o.clocks=desc(L.clocks); o.tick=desc(L.tick); o.passTime=desc(L.passTime); o.saveText=desc(L.saveText);
  return o;
}),null,1).slice(0,3000));
await g.close();
