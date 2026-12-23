// One whole evening of one kind of player, printed: node check/one.mjs kind seed
import { loadData } from './load.mjs';
import { evening } from './players.mjs';
const D = loadData(), e = evening(process.argv[2], Number(process.argv[3]), D);
const pad = (n) => String(n).padStart(2, '0');
for (const l of e.log) {
  console.log('> ' + JSON.stringify(l.action) + (l.min ? ' @' + l.min.toFixed(0) : ''));
  for (const o of l.out) if (o.do === 'say') console.log(`    ${o.who}: ${o.text}`);
  else if (o.do === 'person') console.log(`    (${o.who} ${o.what}${o.to ? ' ' + o.to : ''})`);
  else if (o.do === 'thing') console.log(`    [${o.thing}: ${o.is}]`);
  else if (o.do === 'skip' || o.do === 'sound') console.log('    ~ ' + JSON.stringify(o));
}
console.log('STUCK', e.stuck, 'faults', e.S.faults, 'ending', e.S.did.rentpaid ? 'paid' : 'short');
for (const l of e.S.ledger) console.log((l.struck ? '~~' : '  ') + (l.ink ? 'ink ' : 'pen ') + D.words.ledger.lines[l.line].replace(/\{(\w+)\}/g, (_, k) => (D.people[l.fill[k]] || { name: l.fill[k] }).name));
