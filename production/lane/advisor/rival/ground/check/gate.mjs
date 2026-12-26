// The gate for live talk, tried three ways. 1: every written line said in the players' evenings must pass at the moment
// it was said (else the gate throws out the truth). 2: planted answers that claim what the speaker does not hold must
// fail. 3: the same answer must pass once he does hold it.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadData, HOME } from './load.mjs';
import { evening, KIND_NAMES } from './players.mjs';
import { gate, sheet } from '../rules/gate.js';
const D = loadData(), each = Number(process.argv[2] || 12);
let ok = 0;
const bad = {}, states = {};
for (const kind of KIND_NAMES) for (let i = 1; i <= each; i++) evening(kind, 500 + i, D, { each(S, a, out) {
  for (const o of out) if (o.do === 'say' && o.line) {
    const g = gate(Object.assign({}, S, { min: S.said[o.line] === undefined ? S.min : S.said[o.line] }), D, o.who, o.text); // at the minute it was said, not after the walk to the station
    if (g.ok) ok += 1;
    else (bad[o.line + ' | ' + g.why + ' | ' + g.what] = bad[o.line + ' | ' + g.why + ' | ' + g.what] || []).push(kind + (500 + i));
  }
  if (i === 1) states[kind] = S;
} });
const n = Object.values(bad).reduce((a, l) => a + l.length, 0);
console.log(`written lines through the gate: ${ok} passed, ${n} thrown out (${Object.keys(bad).length} different)`);
for (const k in bad) if (process.env.ALL || Object.keys(bad).length < 60) console.log('  ' + bad[k].length + ' x ' + k);
const P = JSON.parse(readFileSync(join(HOME, 'cases/gate-planted.json'), 'utf8'));
const at = await import('./moments.mjs');
let caught = 0, missed = 0, passed = 0, refused = 0;
for (const c of P.cases) {
  const S = at.state(D, c.at), g = gate(S, D, c.who, c.says);
  if (c.ok ? g.ok : !g.ok) c.ok ? (passed += 1) : (caught += 1);
  else {
    c.ok ? (refused += 1) : (missed += 1);
    console.log(`  ${c.ok ? 'REFUSED A TRUE ONE' : 'LET A FALSE ONE THROUGH'} at ${c.at}, ${c.who}: ${c.says}` + (g.why ? ' (' + g.why + ': ' + g.what + ')' : ''));
  }
}
console.log(`planted: ${caught} false ones caught, ${missed} let through; ${passed} true ones passed, ${refused} refused`);
if (process.env.SHEET) console.log(JSON.stringify(sheet(at.state(D, process.env.AT || 'morning after, Ada saw'), D, process.env.SHEET), null, 1));
// a true answer thrown out costs nothing but its freshness: the written line is said instead. A false one let through is a lie in the town
process.exitCode = n || missed || refused * 5 > (refused + passed) * 2 ? 1 : 0; // two in five may be lost, no more
