// The seeded clock and random source, the determinism lint and the numbers lint, clean and with one planted
// fault at a time (BUILD-METHOD 4.12). Run: LEDGER_NODE_MODULES=DIR node harness/tests/determinism_test.mjs
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRandom, createClock, sameRecord, install } from '../clock.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const LINT = join(here, '..', 'determinism_lint.mjs');
const NUMS = join(here, '..', 'numbers.mjs');
const results = [];
const ok = (name, cond, got) => results.push({ name, ok: !!cond, got });

// ---- the determinism lint ----
const CLEAN_SIM = `// a simulation system that keeps the rules
import { X } from './core.js';
const R = globalThis.__ledgerClock.random.fork('crowd');
export const timer = { setTimeout: 3 };           // a property called setTimeout is no timer
export function step(dt, clock) {
  const when = new Date(Date.UTC(1990, 9, 15));    // a Date with an argument is a fixed date
  const fixed = new Date(0);
  if (R.chance(0.3)) X('crowd').n += 1;
  return clock.tick + timer.setTimeout + when.getTime() + fixed.getTime();
}
`;
const PLANTS = [
  ['Math.random', 'const r = Math.random();'],
  ['Date.now', 'const t = Date.now();'],
  ['performance.now', 'const t = performance.now();'],
  ['setTimeout', 'setTimeout(() => {}, 0);'],
  ['setInterval', 'setInterval(() => {}, 10);'],
  ['requestAnimationFrame', 'requestAnimationFrame(() => {});'],
  ['crypto.getRandomValues', 'crypto.getRandomValues(new Uint8Array(4));'],
  ['crypto.randomUUID', 'const id = crypto.randomUUID();'],
  ['new Date()', 'const d = new Date();'],
  ['Date()', 'const s = Date();'],
  ['window.setTimeout', 'window.setTimeout(() => {});'],
  ['performance.now', 'const t = globalThis.performance.now();'],
  ['Math.random', "const r = Math['random']();"],
  ['{ random } = Math', 'const { random } = Math;'],
  ['{ now } = Date', 'const { now } = Date;'],
];
function gameRoot(extra = {}) {
  const root = mkdtempSync(join(tmpdir(), 'det-lint-'));
  mkdirSync(join(root, 'src', 'game'), { recursive: true });
  mkdirSync(join(root, 'src', 'render'), { recursive: true });
  writeFileSync(join(root, 'src', 'game', 'crowd.js'), CLEAN_SIM);
  writeFileSync(join(root, 'src', 'render', 'draw.js'), 'export const frame = () => performance.now() + Math.random();\n'); // presentation may
  writeFileSync(join(root, 'src', 'ui.js'), 'requestAnimationFrame(() => {});\n');
  for (const [f, text] of Object.entries(extra)) { mkdirSync(dirname(join(root, f)), { recursive: true }); writeFileSync(join(root, f), text); }
  return root;
}
const lint = (root) => {
  const r = spawnSync('node', [LINT, '--root', root, '--json'], { encoding: 'utf8' });
  const body = r.stdout.split('\nDETERMINISM')[0];
  return { code: r.status, found: body.trim().startsWith('{') ? JSON.parse(body).found : [] };
};
const roots = [];
{
  const root = gameRoot(); roots.push(root);
  const r = lint(root);
  ok('lint: clean simulation passes (presentation not read)', r.code === 0 && r.found.length === 0, JSON.stringify(r));
}
for (const [what, line] of PLANTS) {
  const root = gameRoot({ 'src/game/crowd.js': CLEAN_SIM + line + '\n' }); roots.push(root);
  const r = lint(root);
  ok(`lint: planted ${line}`, r.code === 1 && r.found.length === 1 && r.found[0].what === what, JSON.stringify(r.found));
}
{
  const root = gameRoot({ 'src/town/one-sim-bridge.mjs': 'export const roll = () => Math.random();\n' }); roots.push(root);
  const r = lint(root);
  ok('lint: the town bridge outside src/game is read', r.code === 1 && r.found.some((f) => /one-sim-bridge/.test(f.file)), JSON.stringify(r.found));
}
{
  const root = mkdtempSync(join(tmpdir(), 'det-empty-')); roots.push(root);
  ok('lint: no simulation files reads as nothing read (exit 3), never clean', lint(root).code === 3, '');
}

// ---- the seeded source and the stepped clock ----
const draws = (src, n) => Array.from({ length: n }, () => src.next());
ok('source: one seed gives the same 1,000 draws', JSON.stringify(draws(createRandom(1990), 1000)) === JSON.stringify(draws(createRandom(1990), 1000)), '');
ok('source: two seeds differ', draws(createRandom(1), 5).join() !== draws(createRandom(2), 5).join(), '');
{
  const a = createRandom(7), b = createRandom(7);
  const townA = a.fork('town'), crowdA = a.fork('crowd');
  const townB = b.fork('town'), crowdB = b.fork('crowd');
  draws(crowdB, 50); // extra draws in another stream
  ok('source: draws in one stream never shift another', draws(townA, 20).join() === draws(townB, 20).join() && crowdA.draws === 0, '');
}
{
  const c = createClock({ stepSeconds: 1 / 60, secondsPerGameHour: 120 });
  for (let i = 0; i < 7200; i++) c.step();
  ok('clock: 7,200 steps of 1/60 s are 120 real seconds and one game hour', Math.abs(c.realSeconds - 120) < 1e-9 && Math.abs(c.gameMinutes - 60) < 1e-9, `${c.realSeconds} s, ${c.gameMinutes} game minutes`);
}
// a small week of the town: who is out, what they pay, by the seeded source; and the same with banned reads
function week(seed, cheat) {
  const g = {};
  const lc = install(g, seed);
  const rnd = cheat === 'random' ? Math.random : () => lc.random.next();
  const rec = { cash: 0, seen: [] };
  for (let t = 0; t < 7 * 24 * 60; t += 10) {
    lc.clock.step();
    const now = cheat === 'date' ? Date.now() % 7 : 0;
    if (rnd() < 0.05) rec.cash += 350 + now;
    if (rnd() < 0.01) rec.seen.push(t);
  }
  return rec;
}
ok('same record: a week twice from one seed', sameRecord(week, 42).same, '');
{
  const r = sameRecord((s) => week(s, 'random'), 42);
  ok('same record: a week that draws from Math.random is caught', !r.same, r.same ? 'same' : `differs at ${r.at}`);
}
{
  const r = sameRecord((s) => { const w = week(s, 'date'); const until = Date.now() + 3; while (Date.now() < until); return w; }, 42);
  ok('same record: a week that reads Date.now is caught', !r.same, r.same ? 'same' : `differs at ${r.at}`);
}

// ---- the numbers lint ----
const nums = (root) => {
  const r = spawnSync('node', [NUMS, '--root', root, '--json'], { encoding: 'utf8' });
  const body = r.stdout.split('\nNUMBERS')[0];
  return { code: r.status, total: body.trim().startsWith('{') ? JSON.parse(body).total : null };
};
{
  const root = gameRoot({ 'src/game/crowd.js': 'export const step = (x, T) => x * T.crowd.share + 1;\n', 'src/game/tune/rent.js': 'export const RENT = { weekPence: 4500 };\n', 'src/render/sky.js': 'export const SUN = 0.73;\n' }); roots.push(root);
  const r = nums(root);
  ok('numbers: clean (numbers only in the tune table and presentation)', r.code === 0 && r.total === 0, JSON.stringify(r));
  writeFileSync(join(root, 'src', 'game', 'rent.js'), 'export const due = (weeks) => weeks * 4500; // a price written in code\n');
  const p = nums(root);
  ok('numbers: a price written in simulation code is caught', p.code === 1 && p.total === 1, JSON.stringify(p));
}

for (const r of roots) rmSync(r, { recursive: true, force: true });
let bad = 0;
for (const r of results) { if (!r.ok) bad++; console.log((r.ok ? 'ok   ' : 'FAIL ') + r.name + (r.ok ? '' : '\n       ' + r.got)); }
console.log(`${results.length - bad} of ${results.length} hold`);
process.exit(bad ? 1 : 0);
