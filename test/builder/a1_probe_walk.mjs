// A1 builder's probe (L5, 8.11.2): the reload and the same-seed readings in play with Frank moving. A new game
// is started by keys through the door; Frank walks to his car by keys, a save is taken on the way, he gets in,
// drives, gets out, speaks to the nearest person and waits; the save is restored and the same keys are pressed
// again; the whole state is compared. The end's digest is printed, so two runs of one seed can be compared.
// Not a driver and not an oracle: it reads the page's own records to steer and to name a first difference.
//   node test/builder/a1_probe_walk.mjs DIST LOGFILE [seed] [inside]
// With "inside" the first pass stops as soon as the use key has opened something (a written scene, a talk)
// and the restore is made there, with the box still up; the page is read (no box, no scene, control back)
// and the second pass plays on to the end. Its end digest should be the one a run without "inside" prints.
import { createHash } from 'node:crypto';
import { openGame } from '../oracles/A1/lib.mjs';
const [dist, log, seedArg, insideArg] = process.argv.slice(2);
const INSIDE = insideArg === 'inside';
let stoppedInside = null;
const boxes = () => g.page.evaluate(() => { const up = (id) => { const e = document.getElementById(id); return !!e && !e.classList.contains('hidden'); }; return { dialog: up('dialog'), talk: up('talk'), panel: up('panel'), lines: document.querySelectorAll('#dopts .opt').length, paused: !!window.LEDGER.G.paused, control: window.LEDGER.door.control() }; });
const g = await openGame(dist, { seed: Number(seedArg || 1990), log });
const dump = () => g.page.evaluate(() => {
  const G = window.LEDGER.G, out = { people: {}, g: {} };
  const SKIP = new Set(['anim', 'keeper', 'win']);
  for (const P of [...G.named, ...G.crowd]) {
    const r = {};
    for (const k of Object.keys(P)) if (!SKIP.has(k)) r[k] = k === 'mind' ? Object.assign({}, P.mind, { by: Object.keys(P.mind.by || {}).length }) : P[k];
    out.people[P.id] = r;
  }
  for (const k of ['t', 'weather', 'tom', 'car', 'events', 'sightIdx', 'transfers', 'nextE', 'ledger', 'log', 'money', 'debts', 'story', 'stats', 'x', 'paused', 'fast']) out.g[k] = G[k];
  const c = window.__ledgerClock, cam = window.LEDGER.cam; out.clock = { tick: c.clock.tick };
  out.cam = { yaw: cam.yaw, pitch: cam.pitch };
  try { const sv = JSON.parse(window.LEDGER.saveText()); out.save = { clock: sv.clock, traffic: sv.traffic }; } catch (e) { out.save = 'saveText failed: ' + e; }
  return JSON.stringify(out, (k, v) => (typeof v === 'number' && !Number.isFinite(v) ? 'NONFINITE:' + v : v));
});
const where = () => g.page.evaluate(() => {
  const G = window.LEDGER.G, t = G.tom, c = G.car, cam = window.LEDGER.cam;
  const all = [];
  for (const P of G.named) if (P.space === 'street' && P.x != null && !P.gone) all.push({ id: P.id, x: P.x, z: P.z, d: Math.hypot(P.x - t.x, P.z - t.z) });
  all.sort((a, b) => a.d - b.d || (a.id < b.id ? -1 : 1));
  const near = all[0] || null, nearest = all.slice(0, 5);
  return { nearest, phase: G.story.phase, paused: G.paused, t: G.t, x: t.x, z: t.z, space: t.space, inCar: !!t.inCar, yaw: cam.yaw, car: { x: c.x, z: c.z, v: c.v }, near, control: window.LEDGER.door.control(), faults: window.LEDGER.game.faults.length };
});
const key = (control, action) => g.door.press({ device: 'keyboard', control, action });
const COMBOS = [[['KeyW'], 0], [['KeyW', 'KeyD'], -Math.PI / 4], [['KeyD'], -Math.PI / 2], [['KeyS', 'KeyD'], -3 * Math.PI / 4], [['KeyS'], Math.PI], [['KeyS', 'KeyA'], 3 * Math.PI / 4], [['KeyA'], Math.PI / 2], [['KeyW', 'KeyA'], Math.PI / 4]];
const ang = (a) => Math.atan2(Math.sin(a), Math.cos(a));
// Walks toward a point by the eight key directions, each read against where the camera looks. Says how near it got.
async function walkTo(tx, tz, within, maxSteps) {
  let used = 0, w = await where();
  while (used < maxSteps && Math.hypot(tx - w.x, tz - w.z) > within) {
    const want = Math.atan2(tx - w.x, tz - w.z);
    let best = COMBOS[0], err = 9;
    for (const c of COMBOS) { const e = Math.abs(ang(want - (w.yaw + c[1]))); if (e < err) { err = e; best = c; } }
    for (const k of best[0]) await key(k, 'down');
    await g.door.tick({ steps: 30 });
    for (const k of best[0]) await key(k, 'up');
    used += 30;
    w = await where();
  }
  return { left: Math.hypot(tx - w.x, tz - w.z), used };
}
const hold = async (keys, steps) => { for (const k of keys) await key(k, 'down'); await g.door.tick({ steps }); for (const k of keys) await key(k, 'up'); };
const tap = async (k, steps = 60) => { await key(k, 'tap'); await g.door.tick({ steps }); };
const notes = [];
// The second part: the rest of the walk, the car, a person, a wait. Run once after the save and once after the restore.
async function part(tag, stopInside = false) {
  let w = await where();
  const walk = await walkTo(w.car.x, w.car.z, 2.6, 4200);
  await tap('KeyF', 120);
  w = await where();
  const atWheel = w.inCar;
  await hold(['KeyW'], 420);
  await hold(['KeyW', 'KeyA'], 180);
  await hold(['KeyW', 'KeyD'], 180);
  await hold(['KeyS'], 360);
  await g.door.tick({ steps: 240 });
  const drove = await where();
  await tap('KeyF', 120);
  w = await where();
  const out = !w.inCar;
  // a word with someone: the nearest people on the street are tried in turn until the use key opens a talk
  let talk = 'nobody on the street';
  const tried = [];
  for (let n = 0; n < 3; n++) {
    w = await where();
    const who = w.nearest.find((q) => !tried.includes(q.id));
    if (!who) break;
    tried.push(who.id);
    let to = await walkTo(who.x, who.z, 1.5, 1200);
    for (let i = 0; i < 4 && to.left > 1.5; i++) { // he walks too: aim again at where he is now
      const now = (await where()).nearest.find((q) => q.id === who.id);
      if (!now) break;
      to = await walkTo(now.x, now.z, 1.5, 300);
    }
    await tap('KeyE', 90);
    const c1 = (await where()).control;
    talk = `${tried.join(', then ')}: ${to.left.toFixed(1)} m off; after the use key movesFrank ${c1.movesFrank} picksLine ${c1.picksLine} cutScene ${c1.cutScene}`;
    if (c1.movesFrank) continue; // nothing opened: the next nearest
    if (stopInside) { stoppedInside = await boxes(); notes.push(`${tag}: stopped inside what the use key opened; talk: ${talk}`); return true; }
    // what opened is answered by keys until control is back: the first choice takes its first line (the 1
    // key) and every later one its last (the way out is last in the start's boxes), a written line is read
    // on (Enter), a talk box is left (Escape)
    let pressed = '', choices = 0;
    for (let i = 0; i < 24; i++) {
      const c = (await where()).control;
      if (c.movesFrank) break;
      const open = await g.page.evaluate(() => { const e = document.getElementById('dialog'), up = !!e && !e.classList.contains('hidden'); return { dialog: up, lines: up ? document.querySelectorAll('#dopts .opt').length : 0 }; });
      const k = open.dialog ? (open.lines ? (choices++ ? 'Digit' + Math.min(9, open.lines) : 'Digit1') : 'Enter') : 'Escape';
      pressed += (pressed ? ' ' : '') + k.replace('Digit', '');
      await tap(k, 180);
    }
    const c3 = (await where()).control;
    talk += `; keys pressed: ${pressed || 'none'}; control back ${c3.movesFrank}`;
    break;
  }
  await hold(['KeyZ'], 600); // the wait key: time runs on
  await g.door.tick({ steps: 600 });
  w = await where();
  notes.push(`${tag}: walk to the car left ${walk.left.toFixed(1)} m in ${walk.used} steps; at the wheel ${atWheel}; drove to ${drove.car.x.toFixed(1)},${drove.car.z.toFixed(1)}; out ${out}; talk: ${talk}; ends at game minute ${w.t.toFixed(2)}, control ${JSON.stringify(w.control)}, faults ${w.faults}`);
}
function diff(a, b, at, out) { if (out.length > 40 || a === b) return; if (a && b && typeof a === 'object' && typeof b === 'object') { for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) diff(a[k], b[k], at + '.' + k, out); } else out.push(at + ': ' + String(JSON.stringify(a)).slice(0, 60) + ' | ' + String(JSON.stringify(b)).slice(0, 60)); }
try {
  let w = await where();
  for (let i = 0; i < 40 && !(w.phase === 'play' && w.control.movesFrank); i++) {
    await key(i % 5 === 4 ? 'Space' : 'Enter', 'tap');
    await g.door.tick({ steps: 240 });
    w = await where();
  }
  console.log('after the keys:', JSON.stringify({ phase: w.phase, x: w.x, z: w.z, car: w.car, movesFrank: w.control.movesFrank }));
  const first = await walkTo(w.car.x, w.car.z, 12, 900); // part of the way before the save
  const saved = await g.door.save({ name: 'walk-mid' });
  const A0 = await dump();
  const inside = await part('A', INSIDE);
  const A1 = await dump();
  const r = await g.door.restore({ name: 'walk-mid' });
  if (INSIDE) console.log('restore made inside a box:', inside === true, '| before the load', JSON.stringify(stoppedInside), '| after the load', JSON.stringify(await boxes()));
  const B0 = await dump();
  await part('B');
  const B1 = await dump();
  const d0 = [], d1 = []; diff(JSON.parse(A0), JSON.parse(B0), '', d0); diff(JSON.parse(A1), JSON.parse(B1), '', d1);
  console.log('first walk', JSON.stringify(first), 'saved', JSON.stringify(saved), 'restored', JSON.stringify(r));
  for (const n of notes) console.log(n);
  console.log('differences straight after the restore:', d0.length); for (const l of d0.slice(0, 14)) console.log('   ', l);
  console.log('differences at the end:', d1.length); for (const l of d1.slice(0, 20)) console.log('   ', l);
  // the digests are taken with every record's keys in order: a person made by a load holds the same fields as
  // one made by a new game, written in another order, and that is not a difference
  const sorted = (v) => (Array.isArray(v) ? v.map(sorted) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sorted(v[k])])) : v);
  const dig = (text) => createHash('sha256').update(JSON.stringify(sorted(JSON.parse(text)))).digest('hex').slice(0, 12);
  console.log('digest at the save', dig(A0), 'digest at the end', dig(INSIDE ? B1 : A1), INSIDE ? '(the second pass, after a load made inside a box)' : '');
  if (process.env.A1_DUMP) (await import('node:fs')).writeFileSync(process.env.A1_DUMP, INSIDE ? B1 : A1); // the end state, for a diff between two runs
  console.log('page errors', JSON.stringify([...new Set(g.errors)]).slice(0, 400));
} finally { await g.close(); }
