// Run B: the first minutes on foot, played off-script: the ferry shot alone, sea and walls, two keys at once,
// idling, a pause left standing, resize, and a pretended tab hide.
import { open, shot, state } from './lib.mjs';
import { writeFileSync } from 'node:fs';
const out = [];
const note = (id, what, result) => { const o = { id, what, result }; out.push(o); console.log(id, '|', what, '|', JSON.stringify(result)); };
const safe = (x) => { try { return JSON.parse(JSON.stringify(x)); } catch { return String(x); } };
const g = await open(process.argv[2] || 'dist', { seed: 1990, label: 'runB' });
const ctl = async () => safe(await g.door.control());
const snap = async () => safe(await g.page.evaluate(() => window.__mon.snapshot()));
const frank = async () => { const s = await snap(); return s.frank; };
const faults = async () => { const s = await snap(); return { faults: s.faults, tick: s.tick, clock: s.clock }; };
const keys = async (k, a = 'tap') => g.door.press({ device: 'keyboard', control: k, action: a });

// B0: the clean ferry shot: New game and nothing else. Sample every 60 steps.
await keys('Enter');
const samples = [];
let controlAt = null;
for (let n = 1; n <= 14; n++) {
  await g.door.tick({ steps: 60 });
  const c = await ctl();
  samples.push({ step: n * 60, moves: c.movesFrank, cut: c.cutScene, paused: c.paused });
  if (c.movesFrank && controlAt === null) controlAt = n * 60;
}
note('B0', 'clean New game: ferry shot alone, control at', { controlAt, samples, faults: await faults() });
await shot(g.page, 'b-street-at-control');

// B1: what the landing's edge does: walk backwards (S) into the sea / off the landing for 600 steps.
let f0 = await frank();
for (let n = 0; n < 12; n++) await g.door.tick({ steps: 50 });
// hold S the whole way
await keys('KeyS', 'down');
for (let n = 0; n < 12; n++) await g.door.tick({ steps: 50 });
await keys('KeyS', 'up');
let f1 = await frank();
note('B1', 'hold S 600 steps from the landing: moved, final', { from: f0, to: f1, d: f0 && f1 ? Math.hypot(f1.x - f0.x, f1.y - f0.y) : null, faults: await faults() });
await shot(g.page, 'b-backwards-edge');

// B2: turn to face the sea (hold D 300 steps to turn), then walk W into whatever is there for 900 steps.
await keys('KeyD', 'down'); await g.door.tick({ steps: 300 }); await keys('KeyD', 'up');
f0 = await frank();
await keys('KeyW', 'down'); await g.door.tick({ steps: 900 }); await keys('KeyW', 'up');
f1 = await frank();
note('B2', 'turn right 300 steps then W 900: walked into/along', { from: f0, to: f1, d: f0 && f1 ? Math.hypot(f1.x - f0.x, f1.y - f0.y) : null, faults: await faults() });
await shot(g.page, 'b-into-seaside');

// B3: two keys at once, forward+right, 120 steps, against forward alone 120 steps from the same place.
f0 = await frank();
await keys('KeyW', 'down'); await keys('KeyD', 'down'); await g.door.tick({ steps: 120 });
await keys('KeyD', 'up'); await keys('KeyW', 'up');
f1 = await frank();
const diag = Math.hypot(f1.x - f0.x, f1.y - f0.y);
await keys('KeyW', 'down'); await g.door.tick({ steps: 120 }); await keys('KeyW', 'up');
const f2 = await frank();
const straight = Math.hypot(f2.x - f1.x, f2.y - f1.y);
note('B3', 'W+D together 120 steps vs W alone 120 steps: distances (m)', { diag: +diag.toFixed(3), straight: +straight.toFixed(3) });

// B4: idle 1,800 steps (30 game seconds): the clock, frame time, faults.
const before = await faults();
await g.door.tick({ steps: 1800 });
const after = await faults();
const perf = safe(await g.door.perf());
note('B4', 'idle 1,800 steps', { before, after, perf, moved: await frank() });
await shot(g.page, 'b-idle');

// B5: pause left standing 5 real seconds (300 steps), then Resume by Escape.
await keys('Escape'); await g.door.tick({ steps: 2 });
const pausedAt = await ctl();
const t0 = await faults();
await g.door.tick({ steps: 300 });
const t1 = await faults();
await shot(g.page, 'b-paused');
await keys('Escape'); await g.door.tick({ steps: 10 });
note('B5', 'pause 300 steps then resume', { pausedAt, clockBefore: t0 && t0.tick, clockAfter: t1 && t1.tick, afterResume: await ctl() });

// B6: resize to 640x360, 20 steps, screenshot, back to 1280x720.
await g.page.setViewportSize({ width: 640, height: 360 });
await g.door.tick({ steps: 20 });
const small = await g.page.evaluate(() => ({ w: innerWidth, h: innerHeight, canvas: [...document.querySelectorAll('canvas')].map(c => [c.width, c.height]) }));
await shot(g.page, 'b-resized-small');
await g.page.setViewportSize({ width: 1280, height: 720 });
await g.door.tick({ steps: 20 });
note('B6', 'resize to 640x360 and back', { small, errors: g.errors.slice(-6) });

// B7: pretend the tab is hidden for 600 steps, then shown.
await g.page.evaluate(() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
const h0 = await faults();
await g.door.tick({ steps: 600 });
const h1 = await faults();
await g.page.evaluate(() => { Object.defineProperty(document, 'hidden', { value: false, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
await g.door.tick({ steps: 60 });
note('B7', 'tab hidden 600 steps then shown', { hiddenBefore: h0 && h0.tick, hiddenAfter: h1 && h1.tick, shown: await faults(), control: await ctl(), errors: g.errors.slice(-6) });

writeFileSync('lane/notes-runB.json', JSON.stringify(out, null, 1));
await g.close();
