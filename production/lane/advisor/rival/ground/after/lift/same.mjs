// The evening as it was must stay as it was, word for word. Plays every kind of player on 25 seeds and each opening, and
// the 20 whole evenings of cases/, and prints one line for each: a hash of everything the rules said and of the last state.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { HOME, loadData } from '../../check/load.mjs';
import { evening, KIND_NAMES } from '../../check/players.mjs';
import { begin, step } from '../../rules/evening.js';
const D = loadData(), h = (o) => createHash('sha1').update(JSON.stringify(o)).digest('hex').slice(0, 12);
// what is new in the state and says nothing of the evening itself
const bare = (S) => { const c = JSON.parse(JSON.stringify(S)); delete c.sites; delete c.open; delete c.unsaid; for (const e of c.events) delete e.site; return c; };
for (const k of KIND_NAMES) for (let s = 1; s <= 25; s++) { const e = evening(k, 5000 + s, D, { opening: s % 3 }); console.log(k, s, h(e.log.map((l) => l.out)), h(bare(e.S))); }
for (const e of JSON.parse(readFileSync(HOME + '/cases/evenings.json', 'utf8')).evenings) { let r = begin(D, e.seed); const out = [r.out]; for (const i of e.inputs) { r = step(r.state, i, D); out.push(r.out); } console.log(e.name, h(out), h(bare(r.state))); }
