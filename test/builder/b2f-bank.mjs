// B2f builder's probe (not an oracle): the cab driven onto the yard's east bank and held there on its handbrake,
// with the frozen playtester's own probe.js in the page; its trips at the logic step and at the drawn frame are
// read, with the drawn wheels against the drawn ground. Shows what O1's two readings say of a cab at rest on a slope.
//   node test/builder/b2f-bank.mjs DIST [targetX targetY] [renderEvery]
import { join } from 'node:path';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { openGame, REPO } from '../oracles/A1/lib.mjs';
const dist = process.argv[2], TX = Number(process.argv[3] || 86), TY = Number(process.argv[4] || 66), EVERY = Number(process.argv[5] || 60), SPEED = Number(process.argv[6] || 5);
const g = await openGame(dist, { seed: 1990, log: '/dev/null' });
const key = (control, action) => g.door.press({ device: 'keyboard', control, action });
let step = 0, nextDraw = 0;
const tick = async (n) => { // the playtester's cadence: the picture drawn once every EVERY steps
  for (let left = n; left > 0;) { const k = Math.min(15, left); const due = step + k >= nextDraw; await g.page.evaluate((d) => { window.LEDGER_NORENDER = !d; }, due); await g.door.tick({ steps: k }); step += k; left -= k; if (step >= nextDraw) nextDraw = step + EVERY; await g.page.evaluate(() => { const x = window.__pt && window.__pt.afterTick ? window.__pt.afterTick() : []; (window.__mine = window.__mine || []).push(...x); }); }
};
const car = () => g.page.evaluate(() => { const c = window.LEDGER.G.car; return { x: c.x, y: c.z, ang: c.ang, v: c.v }; });
try {
  const mod = await import(pathToFileURL(join(REPO, 'test', 'drivers', 'lab-driving', 'cab.mjs')).href);
  const watched = {}; for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') watched[c] = (a) => g.door[c](a);
  await mod.start(Object.freeze(watched), { seed: 1990 });
  await g.page.evaluate(readFileSync(join(REPO, 'test', 'oracles', 'B2f', 'pt', 'lib', 'probe.js'), 'utf8'));
  await tick(2); await g.page.evaluate(() => window.__pt.install());
  let held = new Set();
  const hold = async (k, on) => { if (on && !held.has(k)) { held.add(k); await key(k, 'down'); } if (!on && held.has(k)) { held.delete(k); await key(k, 'up'); } };
  const summary = () => g.page.evaluate(() => { const kinds = {}; for (const t of window.__mine || []) { const k = t.kind + (t.drawn ? ' (drawn)' : ''); kinds[k] = kinds[k] || { n: 0, worst: 0, first: t.detail }; kinds[k].n++; kinds[k].worst = Math.max(kinds[k].worst, t.value || 0); } return kinds; });
  const targets = [[TX, TY]]; if (process.argv[7]) targets.push([Number(process.argv[7]), Number(process.argv[8])]);
  for (const [X, Y] of targets) {
    await g.page.evaluate(() => { window.__mine = []; });
    for (let i = 0; i < 120; i++) {
      const c = await car();
      if (Math.hypot(X - c.x, Y - c.y) < 2.5) break;
      const b = Math.atan2(X - c.x, Y - c.y); let e = b - c.ang; e = Math.atan2(Math.sin(e), Math.cos(e));
      await hold('KeyD', e > 0.08); await hold('KeyA', e < -0.08); await hold('KeyW', Math.abs(c.v) < SPEED);
      await tick(15);
    }
    console.log('while driving to', X, Y, JSON.stringify(await summary()));
  }
  for (const k of [...held]) await hold(k, false);
  if (process.env.B2F_ROLL_OUT) {
    // left to roll back down the bank with no pedal, then the get-out pressed while it rolls (pad Triangle)
    await tick(30);
    const a = await car(); const pressAt = step;
    await g.door.press({ device: 'pad', control: 'PadY', action: 'down' }); await tick(4); await g.door.press({ device: 'pad', control: 'PadY', action: 'up' });
    let outAt = null; for (let n = 0; n < 300 && outAt === null; n += 10) { await tick(10); if (!(await g.page.evaluate(() => window.LEDGER.G.tom.inCar))) outAt = step - pressAt; }
    console.log('rolling get-out: speed at the press', a.v.toFixed(2), 'm/s; out after', outAt, 'steps; cab now', JSON.stringify(await car()), 'page errors', g.errors.length);
  }
  await hold('KeyS', true); await tick(45); await hold('KeyS', false); await hold('Space', true);
  await g.page.evaluate(() => { window.__mine = []; });
  await tick(180);
  const r = await g.page.evaluate(() => {
    const PT = window.__pt, kinds = {};
    for (const t of window.__mine) { const k = t.kind + (t.drawn ? ' (drawn)' : ''); kinds[k] = kinds[k] || { n: 0, worst: 0, first: t.detail }; kinds[k].n++; kinds[k].worst = Math.max(kinds[k].worst, t.value || 0); }
    const ws = PT.cabWheelsLogic();
    const logic = ws && ws.map((w) => { const q = PT.groundAtMap(w.x, w.y, w.up + 2.5); return { x: +w.x.toFixed(2), y: +w.y.toFixed(2), meanDrawnUp: +w.up.toFixed(3), ground: q && +q.z.toFixed(3) }; });
    return { kinds, logic, lastDrawCabY: PT.lastDraw && PT.lastDraw.cabY, draws: PT.draws, steps: PT.steps, wrapped: !!window.LEDGER.__ptWrapped, lab: window.LEDGER.G.lab, ntrips: window.__mine.length };
  });
  console.log('cab', JSON.stringify(await car()));
  console.log(JSON.stringify(r, null, 1));
} finally { await g.close(); }
