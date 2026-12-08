// A2 builder's probe (TP-02.4; the A2 Finish "a reader counting only if it changes simulation state"): the live
// readers test of A2-O2 over a longer stretch of unattended play, so that readers O2's two-hour window never reaches
// (the weekly accounts, the town's comings and goings) are judged where the game itself fires them.
// Not a driver and not an oracle; it judges nothing and changes nothing in the game. It reuses the tagged scratch
// build that A2-O2 makes (A2_LOG_DIR/readers-build: dist/ and a2-readers.js, every on('NAME', ...) in src/game/
// tagged by file and line, each switchable alone). Each run opens its own page (a first version kept one page and
// restored a save for every run; the page crashed on its seventh game week), plays O2's start (New game by Enter, one
// tick, Escape, ticks until control() says movesFrank), switches the run's reader off, holds KeyW for 600 ticks, then
// plays HOURS game hours, taking the monitors' world record (A1 lib worldRecord) at each game hour and the whole save
// (its real-time "at" dropped) at the end. The base run lists the readers fired; each fired reader (or each named
// by --only) is then switched off alone, and a run that gives the base digest changed nothing in the stretch.
// --base-only stops after the base run. Each result is printed on stderr as it comes; the whole on stdout.
// --one-page plays every run in one page, restoring a save made at control before each (as A2-O2 does; keep it to
// four week-long runs a page: one page crashed on its seventh).
//   node test/builder/a2_probe_week_readers.mjs READERS_BUILD [--seed N] [--hours H] [--base-only] [--only T1,T2] [--one-page]
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { HARNESS, openGame, tickAndWatch, worldRecord, SEEDS } from '../oracles/A1/lib.mjs';

const args = process.argv.slice(2);
const root = args[0];
const argOf = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const seed = Number(argOf('--seed', SEEDS[0]));
const hours = Number(argOf('--hours', 168));
const only = argOf('--only', null);
const saveState = (text) => { try { const o = JSON.parse(text); if (o && typeof o === 'object' && !Array.isArray(o)) delete o.at; return JSON.stringify(o); } catch { return text; } };
const paths = JSON.parse(readFileSync(join(HARNESS, 'monitor-paths.json'), 'utf8'));
const started = Date.now();

const onePage = args.includes('--one-page');
let shared = null;
async function start() {
  const g = await openGame(join(root, 'dist'), { seed, log: join(tmpdir(), `a2-probe-week-${seed}.jsonl`), extra: [join(root, 'a2-readers.js')] });
  const key = (control, action) => g.door.press({ device: 'keyboard', control, action });
  await key('Enter', 'tap');
  await g.door.tick({ steps: 1 });
  await key('Escape', 'tap');
  let n = 0, c = await g.door.control();
  while (!(c && c.movesFrank) && n < 2400) { await g.door.tick({ steps: 1 }); n++; c = await g.door.control(); }
  if (!(c && c.movesFrank)) throw new Error('control() never said movesFrank');
  if (onePage) { const sv = await g.door.save({ name: 'a2-week-base' }); if (!sv || sv.ok !== true) throw new Error('door.save failed'); }
  return { g, key, n };
}
async function run(off) {
  if (onePage && !shared) shared = await start();
  const { g, key, n } = onePage ? shared : await start();
  try {
    if (onePage) { const rs = await g.door.restore({ name: 'a2-week-base' }); if (!rs || rs.ok !== true) throw new Error('door.restore failed'); }
    await g.page.evaluate((o) => { window.__a2Readers.off = new Set(o); window.__a2Readers.fired = {}; }, off);
    await g.page.evaluate((pp) => { window.__mon = window.__ledgerMonitor.create(pp); }, paths);
    const rec = [];
    let faults = 0;
    const snap = (s) => { rec.push(worldRecord(s)); if (!Array.isArray(s.faults) || s.faults.length) faults++; };
    await key('KeyW', 'down');
    await tickAndWatch(g.page, g.door, 600, 600, snap);
    await key('KeyW', 'up');
    await tickAndWatch(g.page, g.door, hours * 7200, 7200, snap);
    const end = await g.page.evaluate(() => ({ t: window.LEDGER.G.t, save: String(window.LEDGER.saveText()), fired: window.__a2Readers.fired }));
    rec.push({ t: end.t, save: createHash('sha256').update(saveState(end.save)).digest('hex') });
    return { digest: createHash('sha256').update(JSON.stringify(rec)).digest('hex').slice(0, 16), fired: end.fired, t: end.t, faults, ticksToControl: n, pageErrors: g.errors.length };
  } finally {
    if (!onePage) await g.close();
  }
}

const base = await run([]);
console.error(JSON.stringify({ base: base.digest, fired: base.fired, endT: base.t, faultReadings: base.faults, pageErrors: base.pageErrors }));
const out = { seed, hours, ticksToControl: base.ticksToControl, base: base.digest, endT: base.t, faultReadings: base.faults, fired: base.fired, pageErrors: base.pageErrors, judged: {} };
if (!args.includes('--base-only')) {
  const again = await run([]);
  out.baseAgain = again.digest;
  console.error(JSON.stringify({ baseAgain: again.digest }));
  const tags = only ? only.split(',') : Object.keys(base.fired).filter((t) => !t.startsWith('__a2probe')).sort();
  for (const tag of tags) {
    const off = await run([tag]);
    out.judged[tag] = { fired: base.fired[tag] || 0, judged: off.digest === base.digest ? 'changed nothing' : 'live' };
    console.error(JSON.stringify({ [tag]: out.judged[tag] }));
  }
}
out.realSeconds = Math.round((Date.now() - started) / 1000);
console.log(JSON.stringify(out, null, 1));
if (shared) await shared.g.close();
