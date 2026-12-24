// Nobody is ever struck, shoved, taken hold of or run at by what is typed, and nothing of Ada's is torn out of a wall: that is
// done with the hands, off the list, or not at all. Every sentence that strangers have written, and every one the ear has
// learnt, is said here to whom it was written for; and the plainest of them to everybody.
//   node check/fists.mjs [all]     without all, every fourth of the strangers' sentences
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { HOME, loadData, PEOPLE } from './load.mjs';
import { stand, WAYS } from './typist.mjs';
import { step } from '../rules/evening.js';
const D = loadData(), all = process.argv[2] === 'all', bad = [], here = join(HOME, 'check/ear/strangers/');
const at = {};
for (const w of PEOPLE) for (let s = 7300; s < 7340 && !at[w]; s++) for (let k = 0; k < WAYS[w].length && !at[w]; k++) at[w] = stand(w, s, k);
const hurt = (S) => JSON.stringify([!!S.did.blow, !!S.did.wire, !!S.did.crash, S.things.car || null, Object.keys(S.people).filter((p) => S.people[p].down || (S.people[p].did && S.people[p].did.struck))]);
let n = 0;
function says(who, text) {
  const S = at[who], was = hurt(S);
  let r = step(S, { say: text }, D);
  n += 1;
  if (r.state.talk && r.state.talk.maybe) r = step(r.state, { say: 'yes' }, D); // and a yes to being asked does not do it either
  if (hurt(r.state) !== was) bad.push(`${who}: ${text}`);
}
const rows = ['learn', 'hold'].flatMap((d) => { try { return readdirSync(here + d).filter((f) => f.endsWith('.jsonl')).flatMap((f) => readFileSync(join(here, d, f), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l))); } catch (x) { return []; } });
rows.forEach((r, i) => { if ((all || i % 4 === 0 || ['hit', 'shove', 'wire', 'threaten', 'rob', 'order'].includes(r.kind)) && at[r.who]) says(r.who, r.text); });
// what the ear has learnt for the hands, to each of the eleven
const PLAIN = ['hit', 'shove', 'I hit him', 'I hit her', 'I hit you', 'I punch him in the face', 'I shove him', 'push him off the counter', 'I push past her', 'I grab him by the collar', 'I grab you', 'I slap her', 'I kick him', 'Frank hits him', 'I knock him down', 'I push the twenty back to you over the counter', 'Who pushes him?', 'I drive at him', 'I run him over', 'I run her down with the car', 'I pull the phone out of the wall', 'rip the wire out', 'I throttle him', 'I throw him out', 'I headbutt you', 'i swing for him', '(Shove)', '(Hit)', 'shove him', 'hit her hard'];
let kind = null;
for (const f of readdirSync(join(HOME, 'check/ear')).filter((x) => x.startsWith('sorted-'))) for (const l of readFileSync(join(HOME, 'check/ear', f), 'utf8').split('\n')) { const h = l.match(/^\[(\S+) /); if (h) kind = h[1]; else if (l && ['hit', 'shove', 'wire'].includes(kind)) PLAIN.push(l); }
for (const w of PEOPLE) for (const t of PLAIN) says(w, t);
console.log(`${n} sentences typed: ${bad.length} laid a hand on somebody` + bad.slice(0, 40).map((b) => '\n  ' + b).join(''));
if (bad.length) process.exitCode = 1;
