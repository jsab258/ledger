// A2 builder's probe (TP-02.4; the A2 Finish "a reader counting only if it changes simulation state"): which acts
// and which town hours come in O2's window, so the builder can see why a listener fired there and changed nothing.
// Not a driver and not an oracle; it judges nothing. It plays O2's start (New game by Enter, one tick, Escape, ticks
// until control() says movesFrank), then the same window (KeyW held for its first 600 ticks), and lists the events
// made in the window (G.ev, by kind), what each town hour carried (G.x.town after each stretch) and how many tellings
// the real town passed into the people (G.x.town.chains) as the window went; the rivals' sightings and their eyes'
// memories at the end.
//   node test/builder/a2_probe_acts.mjs DIST [--seed N]
import { openGame, SEEDS } from '../oracles/A1/lib.mjs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const args = process.argv.slice(2);
const dist = args[0];
const seed = args.includes('--seed') ? Number(args[args.indexOf('--seed') + 1]) : SEEDS[0];
const g = await openGame(dist, { seed, log: join(tmpdir(), `a2-probe-acts-${seed}.jsonl`) });
try {
  const key = (control, action) => g.door.press({ device: 'keyboard', control, action });
  await key('Enter', 'tap');
  await g.door.tick({ steps: 1 });
  await key('Escape', 'tap');
  let n = 0, c = await g.door.control();
  while (!(c && c.movesFrank) && n < 2400) { await g.door.tick({ steps: 1 }); n++; c = await g.door.control(); }
  const t0 = await g.page.evaluate(() => window.LEDGER.G.t);
  const windowTicks = Math.round((Math.floor(t0 / 60) * 60 + 60 - t0) * 120) + 2 * 7200 + 1200;
  const before = await g.page.evaluate(() => Object.keys(window.LEDGER.G.ev || {}));
  const chains0 = await g.page.evaluate(() => window.LEDGER.G.x.town.chains.length);
  await key('KeyW', 'down');
  await g.door.tick({ steps: 600 });
  await key('KeyW', 'up');
  let left = windowTicks - 600;
  const hours = [];
  while (left > 0) {
    const s = Math.min(600, left);
    await g.door.tick({ steps: s });
    left -= s;
    hours.push(await g.page.evaluate(() => { const x = window.LEDGER.G.x.town; return { t: Math.round(window.LEDGER.G.t), last: x.last, ellis: !!x.ellis, taken: !!x.taken, went: x.went.length, chains: x.chains.length }; }));
  }
  const evs = await g.page.evaluate((b) => Object.entries(window.LEDGER.G.ev || {}).filter(([id]) => !b.includes(id)).map(([id, e]) => ({ id, kind: e.kind, t: Math.round(e.t || 0), wit: (e.wit || []).length, party: (e.party || []).length, target: e.target || null })), before);
  const rivals = await g.page.evaluate(() => Object.fromEntries(Object.entries(window.LEDGER.G.x.rivals.r).map(([id, r]) => [id, r.sightings])));
  const minds = await g.page.evaluate(() => Object.fromEntries(['lee', 'kevin', 'susan', 'rita'].map((id) => [id, window.LEDGER.G.people[id] ? Object.entries(window.LEDGER.G.people[id].mind.by).map(([e, m]) => [e, m.src]) : null])));
  console.log(JSON.stringify({ seed, t0, chains0, rivals, minds, chainsByStretch: hours.map((h) => h.chains), windowTicks, ticksToControl: n, events: evs, lastHour: hours[hours.length - 1], errors: g.errors.length }, null, 1));
} finally {
  await g.close();
}
