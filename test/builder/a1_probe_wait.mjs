// A1 builder's probe (8.11.2, L5): the same stretch of the week with and without the wait key's speed-up.
// Two launches of one seed, a new game started by keys through the door in each. The first lets the stretch
// run at walking pace; the second holds the wait key, then tops up to the same tick. The whole state is
// compared and the logic step's cost while waiting is read from perf(). Not a driver and not an oracle.
//   node test/builder/a1_probe_wait.mjs DIST LOGDIR [seed] [world steps]
import { openGame } from '../oracles/A1/lib.mjs';
const [dist, logDir, seedArg, stepsArg] = process.argv.slice(2);
const seed = Number(seedArg || 1990), WORLD = Number(stepsArg || 14400);
const dumpOf = (g) => g.page.evaluate(() => {
  const G = window.LEDGER.G, out = { people: {}, g: {} };
  const SKIP = new Set(['anim', 'keeper', 'win']);
  for (const P of [...G.named, ...G.crowd]) {
    const r = {};
    for (const k of Object.keys(P)) if (!SKIP.has(k)) r[k] = k === 'mind' ? Object.assign({}, P.mind, { by: Object.keys(P.mind.by || {}).length }) : P[k];
    out.people[P.id] = r;
  }
  for (const k of ['t', 'weather', 'tom', 'car', 'events', 'sightIdx', 'transfers', 'nextE', 'ledger', 'log', 'money', 'debts', 'story', 'x', 'paused']) out.g[k] = G[k];
  out.clock = { tick: window.__ledgerClock.clock.tick };
  try { const sv = JSON.parse(window.LEDGER.saveText()); out.save = { clock: sv.clock, traffic: sv.traffic }; } catch (e) { out.save = 'saveText failed: ' + e; }
  return JSON.stringify(out, (k, v) => (typeof v === 'number' && !Number.isFinite(v) ? 'NONFINITE:' + v : v));
});
const tickOf = (g) => g.page.evaluate(() => window.__ledgerClock.clock.tick);
async function run(wait) {
  const g = await openGame(dist, { seed, log: `${logDir}/wait-${wait ? 'held' : 'plain'}.jsonl` });
  try {
    const where = () => g.page.evaluate(() => ({ phase: window.LEDGER.G.story.phase, control: window.LEDGER.door.control() }));
    let w = await where();
    for (let i = 0; i < 40 && !(w.phase === 'play' && w.control.movesFrank); i++) {
      await g.door.press({ device: 'keyboard', control: i % 5 === 4 ? 'Space' : 'Enter', action: 'tap' });
      await g.door.tick({ steps: 240 });
      w = await where();
    }
    const t0 = await tickOf(g), target = t0 + WORLD;
    let logicSteps = 0, perf = null;
    if (wait) {
      await g.door.press({ device: 'keyboard', control: 'KeyZ', action: 'down' });
      // the wait key is held for whole logic steps while a full speed-up step still fits before the target
      for (let guard = 0; guard < 100000; guard++) {
        const left = target - (await tickOf(g));
        if (left < 12 * 50) break;
        await g.door.tick({ steps: 50 }); logicSteps += 50;
        if ((await tickOf(g)) - (target - left) < 50 * 2) break; // the wait was broken: time is back at walking pace
      }
      perf = await g.page.evaluate(() => window.LEDGER.door.perf());
      await g.door.press({ device: 'keyboard', control: 'KeyZ', action: 'up' });
    }
    const left = target - (await tickOf(g));
    if (left > 0) { await g.door.tick({ steps: left }); logicSteps += left; }
    if (!wait) perf = await g.page.evaluate(() => window.LEDGER.door.perf());
    return { dump: JSON.parse(await dumpOf(g)), t0, end: await tickOf(g), logicSteps, perf, errors: [...new Set(g.errors)] };
  } finally { await g.close(); }
}
function diff(a, b, at, out) { if (out.length > 60 || a === b) return; if (a && b && typeof a === 'object' && typeof b === 'object') { for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) diff(a[k], b[k], at + '.' + k, out); } else out.push(at + ': ' + String(JSON.stringify(a)).slice(0, 60) + ' | ' + String(JSON.stringify(b)).slice(0, 60)); }
const plain = await run(false);
const held = await run(true);
console.log(`plain: ticks ${plain.t0} to ${plain.end} in ${plain.logicSteps} logic steps; held: ticks ${held.t0} to ${held.end} in ${held.logicSteps} logic steps`);
console.log('logic step at walking pace (perf):', JSON.stringify(plain.perf && plain.perf.logic), 'ticks', plain.perf && plain.perf.ticks);
console.log('logic step while waiting (perf):', JSON.stringify(held.perf && held.perf.logic), 'ticks', held.perf && held.perf.ticks);
const d = []; diff(plain.dump, held.dump, '', d);
console.log('differences between the stretch at walking pace and waited through:', d.length); for (const l of d.slice(0, 30)) console.log('   ', l);
console.log('page errors', JSON.stringify(held.errors).slice(0, 300));
