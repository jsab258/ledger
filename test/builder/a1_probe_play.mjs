// A1 builder's probe (L5): the reload check in play. Starts a new game by keys through the door, then reads
// the page's own records. Not a driver and not an oracle.
//   node test/builder/a1_probe_play.mjs DIST LOGFILE [seed]
// Probe: the reload check in play, not at the title. A new game is started by keys through the door, the
// week is run on, saved, run on (A), restored and run on again (B); the whole state is compared.
import { openGame } from '../oracles/A1/lib.mjs';
const [dist, log, seedArg] = process.argv.slice(2);
const g = await openGame(dist, { seed: Number(seedArg || 1990), log });
const dump = () => g.page.evaluate(() => {
  const G = window.LEDGER.G, out = { people: {}, g: {} };
  const SKIP = new Set(['anim', 'keeper', 'win']);
  for (const P of [...G.named, ...G.crowd]) {
    const r = {};
    for (const k of Object.keys(P)) if (!SKIP.has(k)) r[k] = k === 'mind' ? Object.assign({}, P.mind, { by: Object.keys(P.mind.by || {}).length }) : P[k];
    out.people[P.id] = r;
  }
  for (const k of ['t', 'weather', 'tom', 'car', 'events', 'sightIdx', 'transfers', 'nextE', 'ledger', 'log', 'money', 'debts', 'story', 'stats', 'x', 'paused', 'fast', 'played']) out.g[k] = G[k];
  const c = window.__ledgerClock; out.clock = { tick: c.clock.tick };
  try { const sv = JSON.parse(window.LEDGER.saveText()); out.save = { clock: sv.clock, traffic: sv.traffic }; } catch (e) { out.save = 'saveText failed: ' + e; }
  return JSON.stringify(out);
});
const where = () => g.page.evaluate(() => { const G = window.LEDGER.G; return { phase: G.story.phase, paused: G.paused, why: G.pauseWhy, t: Math.round(G.t * 10) / 10, tom: [G.tom.space, Math.round(G.tom.x), Math.round(G.tom.z)], control: window.LEDGER.door.control(), faults: window.LEDGER.game.faults.length }; });
function diff(a, b, at, out) { if (out.length > 40 || a === b) return; if (a && b && typeof a === 'object' && typeof b === 'object') { for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) diff(a[k], b[k], at + '.' + k, out); } else out.push(at + ': ' + String(JSON.stringify(a)).slice(0, 60) + ' | ' + String(JSON.stringify(b)).slice(0, 60)); }
try {
  let w = await where();
  for (let i = 0; i < 40 && !(w.phase === 'play' && w.control.movesFrank); i++) {
    await g.door.press({ device: 'keyboard', control: i % 5 === 4 ? 'Space' : 'Enter', action: 'tap' });
    await g.door.tick({ steps: 240 });
    w = await where();
  }
  console.log('after the keys:', JSON.stringify(w));
  await g.door.tick({ steps: 3000 });
  const saved = await g.door.save({ name: 'play-mid' });
  const A0 = JSON.parse(await dump());
  await g.door.tick({ steps: 7200 });
  const A1 = JSON.parse(await dump());
  const r = await g.door.restore({ name: 'play-mid' });
  const B0 = JSON.parse(await dump());
  await g.door.tick({ steps: 7200 });
  const B1 = JSON.parse(await dump());
  const d0 = [], d1 = []; diff(A0, B0, '', d0); diff(A1, B1, '', d1);
  console.log('saved', JSON.stringify(saved), 'restored', JSON.stringify(r), 'now', JSON.stringify(await where()));
  console.log('differences straight after the restore:', d0.length); for (const l of d0.slice(0, 14)) console.log('   ', l);
  console.log('differences one game hour later:', d1.length); for (const l of d1.slice(0, 14)) console.log('   ', l);
  console.log('page errors', JSON.stringify(g.errors).slice(0, 500));
} finally { await g.close(); }
