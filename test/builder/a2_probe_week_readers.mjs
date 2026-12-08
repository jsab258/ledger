// A2 builder's probe (TP-02.4; the A2 Finish "a reader counting only if it changes simulation state"): the live
// readers test of A2-O2 over a longer stretch of unattended play, so that readers O2's two-hour window never reaches
// (the weekly accounts, the town's comings and goings) are judged where the game itself fires them.
// Not a driver and not an oracle; it judges nothing and changes nothing in the game. It reuses the tagged scratch
// build that A2-O2 makes (A2_LOG_DIR/readers-build: dist/ and a2-readers.js, every on('NAME', ...) in src/game/
// tagged by file and line, each switchable alone), plays O2's start (New game by Enter, one tick, Escape, ticks until
// control() says movesFrank), saves, and then for the base run and for each reader the base run fired: restore,
// switch that reader off, KeyW held for the first 600 ticks, HOURS game hours, the monitors' world record (A1 lib
// worldRecord) at each game hour and the whole save (its real-time "at" dropped) at the end. A reader whose run
// gives the base digest changed nothing in the stretch.
//   node test/builder/a2_probe_week_readers.mjs READERS_BUILD [--seed N] [--hours H]
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { HARNESS, openGame, tickAndWatch, worldRecord, SEEDS } from '../oracles/A1/lib.mjs';

const args = process.argv.slice(2);
const root = args[0];
const argOf = (n, d) => (args.includes(n) ? Number(args[args.indexOf(n) + 1]) : d);
const seed = argOf('--seed', SEEDS[0]);
const hours = argOf('--hours', 168);
const saveState = (text) => { try { const o = JSON.parse(text); if (o && typeof o === 'object' && !Array.isArray(o)) delete o.at; return JSON.stringify(o); } catch { return text; } };
const paths = JSON.parse(readFileSync(join(HARNESS, 'monitor-paths.json'), 'utf8'));
const g = await openGame(join(root, 'dist'), { seed, log: join(tmpdir(), `a2-probe-week-${seed}.jsonl`), extra: [join(root, 'a2-readers.js')] });
const started = Date.now();
try {
  const key = (control, action) => g.door.press({ device: 'keyboard', control, action });
  await key('Enter', 'tap');
  await g.door.tick({ steps: 1 });
  await key('Escape', 'tap');
  let n = 0, c = await g.door.control();
  while (!(c && c.movesFrank) && n < 2400) { await g.door.tick({ steps: 1 }); n++; c = await g.door.control(); }
  if (!(c && c.movesFrank)) throw new Error('control() never said movesFrank');
  const saved = await g.door.save({ name: 'a2-week-base' });
  if (!saved || saved.ok !== true) throw new Error('door.save failed');
  const run = async (off) => {
    await g.page.evaluate((o) => { window.__a2Readers.off = new Set(o); window.__a2Readers.fired = {}; }, off);
    const rs = await g.door.restore({ name: 'a2-week-base' });
    if (!rs || rs.ok !== true) throw new Error('door.restore failed');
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
    return { digest: createHash('sha256').update(JSON.stringify(rec)).digest('hex').slice(0, 16), fired: end.fired, t: end.t, faults };
  };
  const base = await run([]);
  const again = await run([]);
  const judged = {};
  for (const tag of Object.keys(base.fired).sort()) {
    if (tag.startsWith('__a2probe')) continue;
    const off = await run([tag]);
    judged[tag] = { fired: base.fired[tag], judged: off.digest === base.digest ? 'changed nothing' : 'live' };
  }
  console.log(JSON.stringify({ seed, hours, ticksToControl: n, base: base.digest, baseAgain: again.digest, endT: base.t, faultReadings: base.faults, judged, pageErrors: g.errors.length, realSeconds: Math.round((Date.now() - started) / 1000) }, null, 1));
} finally {
  await g.close();
}
