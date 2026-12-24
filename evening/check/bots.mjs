// BREAK IT: ten kinds of player, many evenings each. node check/bots.mjs [evenings each] [kind]
// Fails on a dead end, a line said by somebody who does not hold it, a thing known without a chain, or a silence where
// EVENING-1 promises an answer. Says what is never said and how alike two evenings are.
import { loadData, PEOPLE } from './load.mjs';
import { evening, KIND_NAMES } from './players.mjs';
import { chain } from '../rules/minds.js';
import { writeFileSync } from 'node:fs';
const D = loadData(), each = Number(process.argv[2] || 200), only = process.argv[3], from = Number(process.env.FROM || 1);
const kinds = only ? only.split(',') : KIND_NAMES.concat('prober');
const bad = [], said = {}, chosen = {}, all = [];
let evenings = 0, lines = 0;
for (const kind of kinds) for (let i = from; i < from + each; i++) {
  const e = evening(kind, i, D, { opening: i });
  evenings += 1;
  if (e.stuck) bad.push(`${kind} ${i}: dead end, ${e.stuck}`);
  for (const f of e.S.faults) bad.push(`${kind} ${i}: says what he does not hold: ${f.line} (${f.claims})`);
  for (const who in e.S.holds) for (const h of e.S.holds[who]) {
    const c = chain(e.S, who, h.id);
    if (!c.ok) bad.push(`${kind} ${i}: ${who} knows ${h.kind} (${h.how}) without a chain`);
  }
  for (const id in e.S.said) said[id] = (said[id] || 0) + 1;
  let talking = null;
  for (const l of e.log) {
    // he spoke to somebody: something must come back, in words or in what is done
    const mine = l.out.findIndex((o) => o.do === 'say' && o.who === 'frank' && o.to);
    if (mine >= 0 && !l.out.slice(mine + 1).some((o) => o.do === 'say')) bad.push(`${kind} ${i}: no answer to ${l.action.choose || JSON.stringify(l.action.say)} from ${l.out[mine].to} in ${talking}`);
    for (const o of l.out) if (o.do === 'talk' && o.open) talking = o.who + ' ' + o.mode;
    l.out.forEach((o, n) => { if (o.do === 'talk' && o.open && !l.out.slice(n).some((x) => x.do === 'say' && x.who === o.who)) bad.push(`${kind} ${i}: ${o.who} opens and says nothing (${o.mode})`); });
    if (l.action && l.action.choose) chosen[l.action.choose] = (chosen[l.action.choose] || 0) + 1;
    for (const o of l.out) if (o.do === 'say') lines += /\{[a-z]+\}|undefined/.test(o.text) ? (bad.push(`${kind} ${i}: a hole in a line: ${o.line} ${o.text}`), 1) : 1;
  }
  all.push({ kind, seed: i, moments: e.S.moments, S: e.S, steps: e.steps });
}
// how alike two evenings are: moments both had, over the average number in the two
const share = (a, b) => (2 * a.filter((m) => b.includes(m)).length) / (a.length + b.length);
const mid = (l) => l.slice().sort((x, y) => x - y)[Math.floor(l.length / 2)];
const across = [], within = {};
for (let i = 0; i < 6000; i++) {
  const a = all[(i * 7919) % all.length], b = all[(i * 104729 + 17) % all.length];
  if (a !== b && a.kind !== b.kind && a.kind !== 'prober' && b.kind !== 'prober') across.push(share(a.moments, b.moments));
}
for (const k of kinds) {
  const l = all.filter((a) => a.kind === k), s = [];
  for (let i = 0; i < l.length - 1; i++) s.push(share(l[i].moments, l[(i * 31 + 7) % l.length === i ? i + 1 : (i * 31 + 7) % l.length].moments));
  within[k] = s;
}
const count = {};
for (const b of bad) {
  const k = b.replace(/^\S+ \d+: /, '').replace(/at [\d.]+ /, '');
  (count[k] = count[k] || []).push(b.split(':')[0]);
}
if (process.env.SAID) writeFileSync(process.env.SAID, JSON.stringify({ said, chosen }));
console.log(`${evenings} evenings, ${lines} lines said`);
console.log('FAULTS ' + bad.length);
for (const [k, l] of Object.entries(count).sort((a, b) => b[1].length - a[1].length).slice(0, 40)) console.log(`  ${l.length} x ${k}   e.g. ${l[0]}`);
const every = PEOPLE.flatMap((w) => D.words.lines[w].map((l) => l.id)), never = every.filter((id) => !said[id]);
console.log(`lines never said: ${never.length} of ${every.length}`);
if (process.env.NEVER) console.log(never.join('\n'));
const nf = D.words.frank.filter((f) => !chosen[f.id]);
console.log(`Frank's choices never taken: ${nf.length} of ${D.words.frank.length}` + (process.env.NEVER ? '\n' + nf.map((f) => f.id).join('\n') : ''));
if (across.length) console.log(`moments shared, different kinds: middle ${mid(across).toFixed(2)}, over half in ${(100 * across.filter((x) => x > 0.5).length / across.length).toFixed(1)} of 100 pairs`);
for (const k of kinds) console.log(`  ${k}: with its own kind ${mid(within[k]).toFixed(2)}; moments an evening ${mid(all.filter((a) => a.kind === k).map((a) => a.moments.length))}; steps ${mid(all.filter((a) => a.kind === k).map((a) => a.steps))}`);
process.exitCode = bad.length ? 1 : 0;
