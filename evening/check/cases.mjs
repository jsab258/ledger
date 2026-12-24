// Runs every case in cases/ against its rule. A case is plain data: the arguments, and what must come back (only the
// parts named). Another language runs the same files. The whole evenings in cases/evenings.json are run too.
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { HOME, loadData } from './load.mjs';
import { read } from '../rules/hear.js';
import { begin, step } from '../rules/evening.js';
import { play } from '../play/standin.js';
const D = loadData(), N = D.numbers;
let ran = 0;
const bad = [];
const same = (want, got) => {
  if (want === null || typeof want !== 'object') return typeof want === 'number' && typeof got === 'number' ? Math.abs(want - got) < 1e-9 : want === got;
  if (Array.isArray(want)) return Array.isArray(got) && want.length === got.length && want.every((w, i) => same(w, got[i]));
  return got !== null && typeof got === 'object' && Object.keys(want).every((k) => same(want[k], got[k]));
};
for (const f of readdirSync(join(HOME, 'cases')).filter((x) => x.endsWith('.json')).sort()) {
  const file = JSON.parse(readFileSync(join(HOME, 'cases', f), 'utf8'));
  if (!file.fns) continue;
  const rule = await import('../rules/' + file.rule + '.js');
  for (const g of file.fns) for (const c of g.cases) {
    const extra = g.give.filter((x) => ['N', 'D', 'STREET'].includes(x)).map((x) => ({ N, D, STREET: D.street })[x]);
    const got = rule[g.fn](...c.in, ...extra);
    ran += 1;
    if (!same(c.out, got)) bad.push(`${f} ${g.fn}: ${c.name}: wanted ${JSON.stringify(c.out)}, got ${JSON.stringify(got)}`);
  }
}
const typed = JSON.parse(readFileSync(join(HOME, 'cases/typed.json'), 'utf8'));
const base = begin(D, 1).state, QUIET = ['idle', 'tea', 'evening', 'debt', 'want'];
for (const c of typed.cases) {
  const S = JSON.parse(JSON.stringify(base));
  S.talk = { who: c.with, mode: c.mode, used: {}, n: 0, idle: 0 };
  S.min = c.min || 1240;
  for (const k of c.did || []) S.did[k] = true; // what must have happened for it to be meant so
  if (!QUIET.includes(c.mode)) S.did.broke = true; // in the other talks somebody has a window against him
  const got = read(c.text, S, D);
  ran += 1;
  if (got.act !== c.act || (c.about && got.about !== c.about) || (c.pence && got.pence !== c.pence)) bad.push(`typed to ${c.with} (${c.mode}): "${c.text}": wanted ${c.act} ${c.about || ''} ${c.pence || ''}, got ${got.act} ${got.about} ${got.pence}`);
}
// whole evenings: every input, and what must be so at the end. Made with --make, then read and kept.
const E = join(HOME, 'cases/evenings.json');
const print = (S) => ({ min: Math.round(S.min), pence: S.frank.pence, watch: S.things.watch, window: S.things.window, paid: !!S.did.rentpaid, owed: S.owed.map((o) => o.what), moments: S.moments, ledger: S.ledger.map((l) => l.line + (l.struck ? ' (struck)' : '') + (l.ink ? '' : ' (pencil)')), told: S.told.map((t) => t.a + '>' + t.b + ':' + t.kind) });
if (process.argv.includes('--make')) {
  const { evening, KIND_NAMES } = await import('./players.mjs');
  const evenings = [];
  for (const kind of KIND_NAMES) for (const seed of [11, 12]) {
    const e = evening(kind, seed, D), inputs = [];
    // the plain inputs, as a picture would send them
    let S = begin(D, seed).state;
    for (const l of e.log.slice(1)) S = play((s, i, d) => { inputs.push(i); return step(s, i, d); }, S, l.action, D).state;
    evenings.push({ name: kind + ' ' + seed, seed, inputs: inputs.map((i) => { const c = Object.assign({}, i); delete c.ifFree; return c; }), end: print(S) });
  }
  writeFileSync(E, '{\n "note": "Whole evenings: every input in order, and how each one ends. Another language must come out the same. Made by check/cases.mjs --make; made again on purpose when a rule or a number changes.",\n "evenings": [\n' + evenings.map((e) => '  ' + JSON.stringify(e)).join(',\n') + '\n ]\n}\n');
  console.log('made ' + evenings.length + ' whole evenings');
}
if (existsSync(E)) for (const e of JSON.parse(readFileSync(E, 'utf8')).evenings) {
  let S = begin(D, e.seed).state;
  for (const i of e.inputs) S = step(S, i, D).state;
  ran += 1;
  if (!same(e.end, print(S))) {
    const got = print(S), k = Object.keys(e.end).find((x) => !same(e.end[x], got[x]));
    bad.push(`evening ${e.name}: ${k} differs: ${JSON.stringify(e.end[k]).slice(0, 160)} / ${JSON.stringify(got[k]).slice(0, 160)}`);
  }
}
for (const b of bad) console.log('  ' + b);
console.log(`${ran} cases, ${bad.length} wrong`);
process.exitCode = bad.length ? 1 : 0;
