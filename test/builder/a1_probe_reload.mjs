// A1 builder's probe (L5, O7's shape with the whole state compared). Not a driver and not an oracle: it reads
// the page's own records to name the first difference. Needs a built page and a browser.
//   node test/builder/a1_probe_reload.mjs DIST LOGFILE [seed] [steps before the save] [steps after]
// Probe: O7's shape on one seed, with the whole state compared at the save and straight after the restore,
// and the first differing paths named.
import { readFileSync } from 'node:fs';
import { openGame, tickAndWatch, worldRecord, HARNESS } from '../oracles/A1/lib.mjs';
const [dist, log, seedArg, beforeArg, afterArg] = process.argv.slice(2);
const seed = Number(seedArg || 1990), before = Number(beforeArg || 14400), after = Number(afterArg || 7200);
const paths = JSON.parse(readFileSync(HARNESS + '/monitor-paths.json', 'utf8'));
const g = await openGame(dist, { seed, log });
const dump = () => g.page.evaluate(() => {
  const G = window.LEDGER.G, out = { people: {}, g: {} };
  const SKIP = new Set(['anim', 'keeper', 'win']);
  for (const P of [...G.named, ...G.crowd]) {
    const r = {};
    for (const k of Object.keys(P)) if (!SKIP.has(k)) r[k] = k === 'mind' ? Object.assign({}, P.mind, { by: Object.keys(P.mind.by || {}).length }) : P[k];
    out.people[P.id] = r;
  }
  for (const k of ['t', 'weather', 'tom', 'car', 'events', 'sightIdx', 'transfers', 'nextE', 'ledger', 'log', 'money', 'debts', 'story', 'stats', 'x', 'paused', 'fast']) out.g[k] = G[k];
  const c = window.__ledgerClock; out.clock = { tick: c.clock.tick, seed: c.seed };
  try { const sv = JSON.parse(window.LEDGER.saveText()); delete sv.at; out.save = { clock: sv.clock, traffic: sv.traffic, minds: sv.minds }; } catch (e) { out.save = 'saveText failed: ' + e; }
  return JSON.stringify(out, (k, v) => (typeof v === 'number' && !Number.isFinite(v) ? 'NONFINITE:' + v : v));
});
function diff(a, b, where, out) {
  if (out.length > 25) return;
  if (a === b) return;
  if (a && b && typeof a === 'object' && typeof b === 'object') {
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    for (const k of keys) diff(a[k], b[k], where + '.' + k, out);
  } else out.push(where + ': ' + JSON.stringify(a)?.slice(0, 80) + ' | ' + JSON.stringify(b)?.slice(0, 80));
}
try {
  const fresh = () => g.page.evaluate((p) => { window.__mon = window.__ledgerMonitor.create(p); }, paths);
  let t0 = Date.now();
  await g.door.tick({ steps: before });
  const saved = await g.door.save({ name: 'a1-mid' });
  const A0 = await dump();
  console.log('saved', JSON.stringify(saved), 'ms', Date.now() - t0, 'nonfinite', (A0.match(/NONFINITE[^"]*/g) || []).slice(0, 5));
  const rec = async () => { await fresh(); const out = []; await tickAndWatch(g.page, g.door, after, 600, (s) => out.push(worldRecord(s))); return out; };
  const a = await rec();
  const A1 = await dump();
  const r = await g.door.restore({ name: 'a1-mid' });
  const B0 = await dump();
  const d0 = []; diff(JSON.parse(A0), JSON.parse(B0), '', d0);
  console.log('restore', JSON.stringify(r), 'state differences straight after the restore:', d0.length); for (const l of d0) console.log('  ', l);
  const b = await rec();
  const B1 = await dump();
  const d1 = []; diff(a, b, 'record', d1);
  console.log('record differences:', d1.length, 'readings', a.length); for (const l of d1.slice(0, 12)) console.log('  ', l);
  const d2 = []; diff(JSON.parse(A1), JSON.parse(B1), '', d2);
  console.log('state differences at the end:', d2.length); for (const l of d2.slice(0, 14)) console.log('  ', l);
  console.log('errors', JSON.stringify(g.errors).slice(0, 300), 'total ms', Date.now() - t0);
} finally { await g.close(); }
