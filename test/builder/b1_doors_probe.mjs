// Builder probe for B1-O6: logs source start/stop/ended and in-page mix() samples while Doors plays on one seed.
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { openGame } from '../oracles/A1/lib.mjs';
import * as doors from '../drivers/lab-walking/doors.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const dist = process.argv[2] || 'dist';
const seed = Number(process.argv[3] || 1990);
const g = await openGame(dist, { seed, extra: [join(here, 'b1_audio_probe_init.js')], log: `/tmp/b1-doors-probe-${seed}.jsonl` });
await g.page.evaluate(() => {
  window.__probe = [];
  setInterval(() => {
    const m = window.__ledgerReads.mix();
    const rows = (m.sounds || []).filter((s) => /^door|^stair/.test(s.name)).map((s) => [s.name, s.levelDb, s.heardMs]);
    const key = JSON.stringify(rows);
    const last = window.__probe[window.__probe.length - 1];
    if (!last || last.key !== key) window.__probe.push({ t: Math.round(performance.now()), key });
  }, 15);
});
const t0 = Math.round(await g.page.evaluate(() => { window.__wrapDoor(); return performance.now(); }));
if (process.argv[4] === 'norender') await g.page.evaluate(() => { window.LEDGER_NORENDER = true; });
await doors.start(g.door, { seed });
const t1 = Math.round(await g.page.evaluate(() => performance.now()));
await doors.default(g.door, { seed });
const t2 = Math.round(await g.page.evaluate(() => performance.now()));
const out = await g.page.evaluate(() => ({ aud: window.__aud, probe: window.__probe, marks: window.__marks, long: window.__long }));
console.log('start at', t1, 'play done at', t2, 'interval set at', t0);
console.log('aud events with a ledger:');
const led = new Set(out.aud.filter((e) => e.ledger).map((e) => e.wall + ':' + (e.ctxT || '')));
for (const e of out.aud) if (e.ledger) console.log(' ', JSON.stringify(e));
console.log('probe events (change points):');
for (const e of out.probe) if (e.t >= t1) console.log(' ', e.t, e.key);
const ints = await g.page.evaluate(() => window.__int);
const ends = out.aud.filter((e) => e.kind === 'ended' && e.ledger).map((e) => e.wall);
if (ends.length) {
  const s = out.aud.find((e) => e.kind === 'start' && e.ledger), eW = ends[0];
  const within = ints.filter((x) => x >= s.wall - 100 && x <= eW + 100);
  console.log('timer firings around sound', s.wall, '..', eW, ':', JSON.stringify(within));
  console.log('gaps > 60ms:', within.slice(1).map((x, i) => x - within[i]).filter((d) => d > 60));
  const longs = await g.page.evaluate(([a, b]) => window.__long.filter((x) => x.s + x.d >= a && x.s <= b + 300), [s.wall, eW]);
  console.log('long tasks around sound:', JSON.stringify(longs));
  const marks = await g.page.evaluate(([a, b]) => window.__marks.filter((x) => x.s + x.d >= a && x.s <= b + 300), [s.wall, eW]);
  console.log('door ticks/presses around sound:', JSON.stringify(marks));
}
console.log('all door tick/press marks:', JSON.stringify(out.marks));
// idle windows during the play: timer firings close together
const playInts = ints.filter((x) => x >= t1 && x <= t2);
const runs = [];
let cur = [playInts[0]];
for (let i = 1; i < playInts.length; i++) {
  if (playInts[i] - playInts[i - 1] <= 45) cur.push(playInts[i]);
  else { if (cur.length >= 3) runs.push([cur[0], cur[cur.length - 1], cur.length]); cur = [playInts[i]]; }
}
if (cur.length >= 3) runs.push([cur[0], cur[cur.length - 1], cur.length]);
console.log('idle runs (>=3 firings within 45ms):', JSON.stringify(runs), 'play', t1, t2);
console.log('page errors', g.errors);
await g.close();
process.exit(0);
