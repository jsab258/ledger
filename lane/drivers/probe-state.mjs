import { open } from './lib.mjs';
const g = await open('dist',{seed:1990,label:'probe'});
console.log(await g.page.evaluate(()=>{
  const G=window.LEDGER.G; const out={};
  for(const k of ['clock','time','tick','perfLog','day','hour','min','week','save','saves','slot','slots','mode','phase','paused','scene','ui']) { try{ const v=G[k]; if(v===undefined) continue; out[k]= typeof v==='function'? 'fn': (typeof v==='number'||typeof v==='string'||typeof v==='boolean')? v : Object.keys(v).slice(0,20);}catch(e){} }
  let extra={}; try{ extra.Lkeys=Object.keys(window.LEDGER).filter(k=>/save|clock|time|tick/i.test(k)); }catch(e){}
  let game={}; try{ game=Object.keys(window.LEDGER.game||{});}catch(e){}
  return {out,extra,game, faults: window.LEDGER.game && window.LEDGER.game.faults};
}));
await g.close();
