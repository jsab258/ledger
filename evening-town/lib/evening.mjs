// Where the evening is: a folder given in EVENING_DIR, else evening/ beside this one, else the pinned commit of
// branch evening-1 unpacked into a scratch folder. It is only ever read.
import { existsSync, mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
export const PINNED = 'dc27d9347145a07f49f7dbf07f95e9f9704bafc7'; // evening-1, 23 December 2026, 20:04
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.join(HERE, '..', '..');
export function eveningDir() {
  if (process.env.EVENING_DIR) return process.env.EVENING_DIR;
  if (existsSync(path.join(ROOT, 'evening', 'rules', 'evening.js'))) return path.join(ROOT, 'evening');
  const at = path.join(os.tmpdir(), 'ledger-evening-' + PINNED.slice(0, 9)), dir = path.join(at, 'evening');
  if (existsSync(path.join(dir, 'rules', 'evening.js'))) return dir;
  mkdirSync(at, { recursive: true });
  for (const cwd of [ROOT, '/home/claude/evening-work/ledger']) {
    try {
      const has = () => execFileSync('git', ['cat-file', '-t', PINNED], { cwd, stdio: ['ignore', 'pipe', 'ignore'] });
      try { has(); } catch { execFileSync('git', ['fetch', '-q', '--depth', '1', '--filter=blob:none', 'origin', PINNED], { cwd, stdio: 'ignore' }); }
      const tar = execFileSync('git', ['archive', PINNED, 'evening'], { cwd, maxBuffer: 1 << 28 });
      execFileSync('tar', ['-x', '-C', at], { input: tar });
      if (existsSync(path.join(dir, 'rules', 'evening.js'))) return dir;
    } catch { /* the next place */ }
  }
  throw new Error('NOTHING MEASURED: the evening is not here (EVENING_DIR, or the commit ' + PINNED + ' of evening-1)');
}
export const EVENING = eveningDir();
export const json = (p) => JSON.parse(readFileSync(path.join(EVENING, p), 'utf8'));
export const ruleUrl = (name) => pathToFileURL(path.join(EVENING, 'rules', name + '.js')).href;
export const loadData = async () => (await import(pathToFileURL(path.join(EVENING, 'check', 'load.mjs')).href)).loadData();
// Every case of the evening, with its kind: the small rules, the typed sentences, the whole evenings.
export function cases() {
  const out = [];
  for (const f of readdirSync(path.join(EVENING, 'cases')).filter((x) => x.endsWith('.json')).sort()) {
    const file = json('cases/' + f);
    if (file.fns) for (const g of file.fns) for (const c of g.cases) out.push({ kind: file.rule + '.' + g.fn, rule: file.rule, fn: g.fn, give: g.give, name: c.name, in: c.in, out: c.out });
  }
  for (const c of json('cases/typed.json').cases) out.push({ kind: 'typed', name: `to ${c.with} (${c.mode}): "${c.text}"`, typed: c });
  for (const e of json('cases/evenings.json').evenings) out.push({ kind: 'evening', name: e.name, evening: e });
  return out;
}
// Only the parts a case names are looked at, as evening/check/cases.mjs does.
export const same = (want, got) => {
  if (want === null || typeof want !== 'object') return typeof want === 'number' && typeof got === 'number' ? Math.abs(want - got) < 1e-9 : want === got;
  if (Array.isArray(want)) return Array.isArray(got) && want.length === got.length && want.every((w, i) => same(w, got[i]));
  return got !== null && typeof got === 'object' && Object.keys(want).every((k) => same(want[k], got[k]));
};
export const print = (S) => ({ min: Math.round(S.min), pence: S.frank.pence, watch: S.things.watch, window: S.things.window, paid: !!S.did.rentpaid, owed: S.owed.map((o) => o.what), moments: S.moments, ledger: S.ledger.map((l) => l.line + (l.struck ? ' (struck)' : '') + (l.ink ? '' : ' (pencil)')), told: S.told.map((t) => t.a + '>' + t.b + ':' + t.kind) });
