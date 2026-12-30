import { pathToFileURL } from 'node:url';
const T='/home/claude/dl/town/production/lane/advisor/rival/town/';
const { loadTown } = await import(T+'load.mjs'); const { live } = await import(T+'run.mjs'); const P = await import(T+'rules/people.js');
const D=loadTown(); 
for (const day of [3,10,24]) { const tot={}; let any=0,n=0,none=[]; 
 for (const seed of [1,2,3,4,5]) { const W=live(D,seed,'ordinary',{until:(day-1)*1440+18*60}); if(seed===1&&day===10){console.log('threads',JSON.stringify(W.threads).slice(0,700));console.log('matter sample',JSON.stringify(Object.values(W.matters)[0]).slice(0,400));}
  for(const p of D.ids){ if(p===D.roles.me) continue; n++; const s=[]; const purse=(W.money['p:'+p]??0), saved=(W.money['s:'+p]??0);
   if((W.debts||[]).some(d=>d.open&&d.who===p)) s.push('owes'); if((W.debts||[]).some(d=>d.open&&d.to===p)) s.push('is owed');
   if(purse<500) s.push('under 5 pounds on him'); if(purse+saved<2000) s.push('under 20 pounds in all');
   const M=Object.values(W.matters||{}).filter(m=>m&&!m.done&&!m.closed&&!m.healed&&(m.who===p||m.p===p||m.on===p||m.of===p)); if(M.length) s.push('a matter open');
   const er=[W.errands[p]].flat().filter(Boolean); if(seed===1&&day===10&&er.length&&!globalThis.q){globalThis.q=1;console.log('errand sample',JSON.stringify(er).slice(0,400));} if(er.some(e=>(e.to??e.until??e.b??0)>W.now)) s.push('on an errand now'); if((W.kept[p]||[]).some(k=>k.from<=W.now&&k.to>W.now)) s.push('kept away');
   if((W.fear[p]??0)>0.2) s.push('afraid of Frank'); if(W.shut[p]&&W.shut[p].until>W.now) s.push('door shut to him'); if((W.holds?.[p]||[]).length) s.push('knows of a deed');
   for(const x of s) tot[x]=(tot[x]||0)+1; if(s.some(x=>!['knows of a deed','on an errand now'].includes(x))) any++; } }
 console.log('day',day,'people-lives',n,'with something of their own',(100*any/n).toFixed(0)+'%',Object.fromEntries(Object.entries(tot).map(([k,v])=>[k,(100*v/n).toFixed(1)+'%']))); }
