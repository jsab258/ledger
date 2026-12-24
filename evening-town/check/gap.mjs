// The gap: the evening's cases put to our town, kind by kind.
//   node evening-town/check/gap.mjs            the town as it stands here (adapter.mjs)
//   node evening-town/check/gap.mjs --before   the town as it stood before this work (adapter-before.mjs, against a copy of that commit)
//   --show KIND  prints every failing case of a kind;  --json FILE  writes the table
import { writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
const args = process.argv.slice(2), argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null), before = args.includes('--before');
export const BASE = 'a83022f7a';
if (before && !process.env.TOWN_REPO) {
  const root = path.resolve(import.meta.dirname, '..', '..'), at = path.join(os.tmpdir(), 'ledger-town-' + BASE);
  if (!existsSync(path.join(at, 'src', 'state.js'))) {
    mkdirSync(at, { recursive: true });
    execFileSync('tar', ['-x', '-C', at], { input: execFileSync('git', ['archive', BASE, 'src', 'data', 'harness'], { cwd: root, maxBuffer: 1 << 29 }) });
  }
  process.env.TOWN_REPO = at;
}
const { cases, same, loadData, print, EVENING } = await import('../lib/evening.mjs');
const A = await import(before ? '../adapter-before.mjs' : '../adapter.mjs');
await A.open();
const D = await loadData(), T = {}, show = argOf('--show');
const row = (k) => (T[k] ??= { kind: k, cases: 0, pass: 0, lacks: {}, wrong: [] });
for (const c of cases()) {
  if (args.includes('--no-evenings') && c.kind === 'evening') continue;
  const r = row(c.kind === 'typed' ? 'typed.' + c.typed.act : c.kind);
  r.cases += 1;
  let got, ok = false;
  try {
    if (c.kind === 'typed') {
      got = await A.typed(c.typed, D);
      ok = got.act === c.typed.act && (!c.typed.about || got.about === c.typed.about) && (!c.typed.pence || got.pence === c.typed.pence);
    } else if (c.kind === 'evening') {
      let S = (await A.begin(D, c.evening.seed)).state;
      for (const i of c.evening.inputs) S = (await A.step(S, i, D)).state;
      got = A.end ? A.end(S) : print(S);
      ok = same(c.evening.end, got);
      for (const k of Object.keys(c.evening.end)) { const f = row('evening, field ' + k); f.field = true; f.cases += 1; if (same(c.evening.end[k], got[k])) f.pass += 1; }
    } else {
      const extra = c.give.filter((x) => ['N', 'D', 'STREET'].includes(x)).map((x) => ({ N: D.numbers, D, STREET: D.street })[x]);
      got = A.RULES[c.kind](...c.in, ...extra);
      ok = same(c.out, got);
    }
  } catch (e) {
    if (!e.lacks) { r.wrong.push(c.name + ': ' + (e.stack || e).toString().split('\n').slice(0, 2).join(' ')); got = 'FAULT'; if (show && c.kind.startsWith(show)) console.log('FAULT', c.name, e.stack); continue; }
    r.lacks[e.message] = (r.lacks[e.message] || 0) + 1;
    got = 'lacks: ' + e.message;
  }
  if (ok) r.pass += 1;
  else if (!String(got).startsWith('lacks')) r.wrong.push(c.name);
  if (!ok && show && c.kind.startsWith(show)) console.log(`  ${c.kind}: ${c.name}\n     wanted ${JSON.stringify(c.out ?? c.typed ?? c.evening?.end).slice(0, 300)}\n     got    ${JSON.stringify(got).slice(0, 300)}`);
}
const rows = Object.values(T), sum = (f) => rows.filter(f).reduce((a, r) => [a[0] + r.pass, a[1] + r.cases], [0, 0]);
for (const r of rows.filter((x) => !x.kind.startsWith('typed.'))) console.log(`${r.kind.padEnd(26)} ${String(r.pass).padStart(4)} of ${String(r.cases).padEnd(5)} ${r.wrong.length ? r.wrong.length + ' otherwise ' : ''}${Object.entries(r.lacks).map(([k, n]) => `[${n} ${k}]`).join(' ')}`);
const s = sum((r) => !r.kind.startsWith('typed.') && !r.kind.startsWith('evening')), t = sum((r) => r.kind.startsWith('typed.')), v = sum((r) => r.kind === 'evening');
console.log(`small rules ${s[0]} of ${s[1]}; typed sentences ${t[0]} of ${t[1]}; whole evenings ${v[0]} of ${v[1]}; together ${s[0] + t[0] + v[0]} of ${s[1] + t[1] + v[1]}`);
if (argOf('--json')) writeFileSync(argOf('--json'), JSON.stringify({ evening: EVENING, rows }, null, 1));
if (!before && s[0] + t[0] + v[0] < s[1] + t[1] + v[1]) process.exitCode = 1;
