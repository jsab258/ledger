// A4a builder's screen (BUILD-METHOD 4.5 point 5; the verifier's failure note of 9 Dec 2026: "Not finished here: the
// monitors over 6,000 ticks of New game (check 5's position guard and scans)"). Every runtime monitor of
// harness/monitors/monitors.mjs over single ticks of New game on the stepped clock, read through the monitor channel
// as A1's oracles read it (test/oracles/A1/lib.mjs), against the map's whitelist (harness/whitelist.json:
// base-list.json says "from A4a the map whitelist applies") and harness/scans.json. Breaches are counted by kind as
// harness/monitors/run_base.mjs counts them and set against harness/base-list.json (a kind listed there is logged
// until its step; any other kind is new).
//   node test/builder/a4a_monitors.mjs DIST OUT.json [--ticks 6000] [--seeds 1990,20261207] [--whitelist FILE] [--walk]
// --walk holds KeyW for the second half of the window (Frank walks; without it he stands where the game puts him).
// Not a driver, not an oracle and not a deciding run: it judges nothing for the verifier and holds no line of its own
// (the monitors' own defaults are the lines). The words scanned are the page's visible text, as run_base.mjs takes them.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { openGame, HARNESS, SEEDS } from '../oracles/A1/lib.mjs';
import { createMonitors } from '../../harness/monitors/monitors.mjs';

const args = process.argv.slice(2);
const argOf = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const [dist, outPath] = args;
if (!dist || !outPath) {
  console.log('usage: node test/builder/a4a_monitors.mjs DIST OUT.json [--ticks 6000] [--seeds 1990,20261207] [--whitelist FILE] [--walk]');
  process.exit(3);
}
const TICKS = Number(argOf('--ticks', 6000));
const seeds = argOf('--seeds') ? argOf('--seeds').split(',').map(Number) : SEEDS;
const walk = args.includes('--walk');
const WL = JSON.parse(readFileSync(resolve(argOf('--whitelist', join(HARNESS, 'whitelist.json'))), 'utf8'));
const SC = JSON.parse(readFileSync(join(HARNESS, 'scans.json'), 'utf8'));
const BASE = JSON.parse(readFileSync(join(HARNESS, 'base-list.json'), 'utf8'));
const LOGS = process.env.A4A_SCREEN_LOG_DIR || join(tmpdir(), 'ledger-builder-A4a');
const TO_CONTROL_MAX = 2400; // as A1-O2 waits for control
const STEP = 1 / 60; // the fixed logic step (8.11.2), the stepped clock's

// a breach's kind, as run_base.mjs writes it: the monitor and its words with the numbers and ids taken out
const kind = (b) => b.monitor + ': ' + b.what.replace(/-?\d+(\.\d+)?/g, '#').replace(/\b[a-z]+(_[a-z0-9]+)+\b/g, '<id>').slice(0, 140);
const listed = new Map(BASE.runtime.map((r) => [r.kind, r.until]));

async function oneRun(seed) {
  const g = await openGame(resolve(dist), { seed, log: join(LOGS, `monitors-${seed}.jsonl`) });
  try {
    if (!g.launched || g.launched.ok !== true) throw new Error('launch failed: ' + JSON.stringify(g.launched).slice(0, 300));
    await g.door.press({ device: 'keyboard', control: 'Enter', action: 'tap' });
    await g.door.tick({ steps: 1 });
    await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
    let toControl = 0;
    let c = await g.door.control();
    while (!(c && c.movesFrank) && toControl < TO_CONTROL_MAX) {
      await g.door.tick({ steps: 1 });
      toControl++;
      c = await g.door.control();
    }
    if (!(c && c.movesFrank)) throw new Error(`input never moved Frank within ${TO_CONTROL_MAX} ticks of Escape`);
    const m = createMonitors(WL, SC, {});
    const t0 = Date.now();
    let held = false;
    for (let i = 0; i < TICKS; i++) {
      if (walk && !held && i >= TICKS / 2) {
        await g.door.press({ device: 'keyboard', control: 'KeyW', action: 'down' });
        held = true;
      }
      const t = await g.door.tick({ steps: 1 });
      if (!t || t.ok !== true) throw new Error('door.tick failed: ' + JSON.stringify(t).slice(0, 300));
      const s = await g.page.evaluate(() => {
        const s = window.__mon.snapshot();
        const seen = new Set();
        s.words = (document.body.innerText || '').split('\n').map((x) => x.trim()).filter((x) => x && !seen.has(x) && seen.add(x)).slice(0, 40);
        return s;
      });
      m.observe({ ...s, dt: STEP });
    }
    if (held) await g.door.press({ device: 'keyboard', control: 'KeyW', action: 'up' });
    const rep = m.report();
    const timing = await g.page.evaluate(() => window.__mon.timing());
    return { seed, toControl, seconds: Math.round((Date.now() - t0) / 1000), report: rep, pageErrors: g.errors.slice(0, 20), timing };
  } finally {
    await g.close();
  }
}

const runs = [];
for (const seed of seeds) runs.push(await oneRun(seed));
const kinds = {};
for (const r of runs) for (const b of r.report.breaches) {
  const k = kind(b);
  kinds[k] = kinds[k] || { kind: k, count: {}, until: listed.get(k) || null, example: b };
  kinds[k].count[r.seed] = (kinds[k].count[r.seed] || 0) + 1;
}
const all = Object.values(kinds).sort((a, b) => a.kind.localeCompare(b.kind));
const out = {
  what: "The builder's screen of every runtime monitor over New game, the map's whitelist; not a deciding run.",
  dist: resolve(dist), ticks: TICKS, seeds, walk, whitelist: argOf('--whitelist', 'harness/whitelist.json'),
  kinds: all,
  new_kinds: all.filter((k) => !k.until).map((k) => k.kind),
  not_measured: [...new Set(runs.flatMap((r) => r.report.notMeasured))],
  tick_p999_ms: runs.map((r) => r.report.tickP999 ?? null),
  timing: runs.map((r) => r.timing),
  page_errors: [...new Set(runs.flatMap((r) => r.pageErrors))],
  seconds: runs.map((r) => r.seconds),
  breaches: runs.map((r) => ({ seed: r.seed, count: r.report.breaches.length, first: r.report.breaches.slice(0, 60) })),
};
writeFileSync(outPath, JSON.stringify(out, null, 1) + '\n');
console.log(`monitors over ${TICKS} ticks of New game, seeds ${seeds.join(' and ')}: ${all.length} kinds of breach (${out.new_kinds.length} not on the base list); breaches ${runs.map((r) => r.report.breaches.length).join(' and ')}; not measured: ${out.not_measured.join('; ') || 'nothing'}; page errors ${out.page_errors.length}`);
for (const k of all) console.log(`  ${k.until ? 'listed until ' + k.until.split(' ')[0] : 'NEW'} | ${Object.entries(k.count).map(([s, n]) => s + ': ' + n).join(', ')} | ${k.kind}`);
