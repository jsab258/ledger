// Tests of harness/perturb.mjs, the perturbations for second routes (BUILD-METHOD 4.12: caught on one planted fault,
// passing a clean build, before first use). Written by the verifier hb-20261209-0744-verify.
//   node harness/tests/perturb_test.mjs                      the offline cases (a recording stand-in door)
//   node harness/tests/perturb_test.mjs --dist CLEAN [--fault-pad DIST] [--fault-restore DIST] [--fault-wait DIST] [--seeds 1990,20261207]
// The live cases open the real game through test/oracles/A1/lib.mjs (reads, collector and recorder installed) and
// read Frank only by the monitor channel. Planted faults are scratch builds outside the repository: --fault-pad a
// game whose door pad never reaches the input layer (route P must fail); --fault-restore a game whose load does not
// land where it was saved (routes R and S must fail). Exit 0 only when every case passes and every fault is caught.
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { pickRoute, pickMark, perturb, RouteError, KEY_TO_PAD, SLOW_TOUCH } from '../perturb.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
let fails = 0;
const check = (name, ok, detail = '') => { console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) fails++; };
const throws = async (f, re) => { try { await f(); return false; } catch (e) { return e instanceof RouteError && re.test(e.message); } };

// ---- offline: a stand-in door that records what reaches it ----
function standIn() {
  const got = [];
  const d = {};
  for (const c of ['launch', 'press', 'tick', 'save', 'restore', 'screen', 'mix', 'perf', 'places', 'road', 'control'])
    d[c] = async (a = {}) => { got.push([c, a]); return c === 'tick' ? { ok: true, steps: a.steps } : c === 'save' || c === 'restore' ? { ok: true, name: a.name, bytes: 1 } : { ok: true }; };
  return { d, got };
}
{
  check('pickRoute is fixed by seed', pickRoute(['P', 'R'], 1990) === pickRoute(['P', 'R'], 1990));
  const seen = new Set(); for (let s = 0; s < 200; s++) seen.add(pickRoute(['P', 'R'], s));
  check('pickRoute picks only from the list, and both over 200 seeds', [...seen].sort().join() === 'P,R', [...seen].join());
  check('pickRoute none gives null', pickRoute('none', 1) === null && pickRoute([], 1) === null);
  const all = new Set(); for (let s = 0; s < 300; s++) all.add(pickRoute('all', s));
  check('pickRoute all covers H N P S R', all.size === 5);
  check('pickRoute refuses an unknown route', await throws(() => pickRoute(['Q'], 1), /no such route/));
  let inside = true; for (let s = 0; s < 500; s++) { const m = pickMark(s, 300, 900); if (m < 300 || m > 900) inside = false; }
  check('pickMark never leaves its window', inside);
  check('pickMark refuses an empty window', await throws(() => pickMark(1, 50, 10), /no mark/));
  check('H and N without clock or window are refused, not skipped', await throws(() => perturb(standIn().d, { route: 'H' }), /needs clock/) && await throws(() => perturb(standIn().d, { route: 'N', clock: async () => 0, window: [0, 9] }), /needs night/) && await throws(() => perturb(standIn().d, { route: 'H', clock: async () => 0 }), /needs window/));
  // a stand-in clock: each tick moves the minute on by perStep while the wait key is down, by 1/120 otherwise
  const clocked = (perStep, start = 936) => {
    const { d, got } = standIn(); let t = start, down = false;
    const press0 = d.press, tick0 = d.tick;
    d.press = async (a) => { if (a.control === 'KeyZ') down = a.action === 'down'; return press0(a); };
    d.tick = async (a) => { t += a.steps * (down ? perStep : 1 / 120); return tick0(a); };
    return { d, got, clock: async () => t };
  };
  {
    const c = clocked(0.1); const { door, applied } = perturb(c.d, { route: 'H', clock: c.clock, window: [900, 1200] });
    await door.press({ device: 'keyboard', control: 'KeyW', action: 'down' });
    const a = applied(); const first = c.got.findIndex(([k, x]) => k === 'press' && x.control === 'KeyW');
    check('H waits an hour before the driver\'s first press, then hands over', a.complete && a.to - a.from >= 60 && first > 0 && c.got.slice(0, first).every(([k, x]) => k !== 'press' || x.control === 'KeyZ'), JSON.stringify({ from: a.from, to: a.to, steps: a.steps }));
    check('H lets the wait key go before the driver moves', c.got.slice(0, first).filter(([k, x]) => k === 'press').map(([, x]) => x.action).join() === 'down,up');
  }
  { const c = clocked(0.1); const { door } = perturb(c.d, { route: 'H', clock: c.clock, window: [900, 980] }); check('H refuses an hour that ends past the window', await throws(() => door.tick({ steps: 1 }), /past the window/)); }
  { const c = clocked(0); const { door } = perturb(c.d, { route: 'H', clock: c.clock, window: [900, 1400], maxWaitSteps: 3000 }); check('H: a wait key that does not bring the clock on is a RouteError, not a pass', await throws(() => door.tick({ steps: 1 }), /does not bring the clock on/)); }
  { const c = clocked(1 / 120); const { door } = perturb(c.d, { route: 'H', clock: c.clock, window: [900, 1400] }); check('H: an idle stand that reaches the hour at idle pace is a RouteError, not a wait', await throws(() => door.tick({ steps: 1 }), /does not bring the clock on/)); }
  {
    const c = clocked(0.1); let nightAt = 1100; const { door, applied } = perturb(c.d, { route: 'N', clock: c.clock, night: async () => (await c.clock()) >= nightAt, window: [900, 1400], maxWaitSteps: 4000 });
    await door.tick({ steps: 5 }); const a = applied();
    check('N waits until night() and hands over', a.complete && a.to >= 1100, JSON.stringify({ from: a.from, to: a.to }));
    const c2 = clocked(0.1); const { door: d2 } = perturb(c2.d, { route: 'N', clock: c2.clock, night: async () => false, window: [900, 1000], maxWaitSteps: 4000 });
    check('N refuses when the window ends before night', await throws(() => d2.tick({ steps: 1 }), /window ended/));
  }
  check('S without a mark is refused', await throws(() => perturb(standIn().d, { route: 'S' }), /needs a mark/));

  // P: keys become VERB-BOOK's pad presses
  const s1 = standIn(); const { door: p, applied: pa } = perturb(s1.d, { route: 'P' });
  check('the wrapped door has exactly the door calls', Object.keys(p).sort().join() === ['control', 'launch', 'mix', 'perf', 'places', 'press', 'restore', 'road', 'save', 'screen', 'tick'].join());
  await p.press({ device: 'keyboard', control: 'KeyW', action: 'down' });
  await p.press({ device: 'keyboard', control: 'KeyD', action: 'down' });
  await p.press({ device: 'keyboard', control: 'KeyW', action: 'up' });
  await p.press({ device: 'keyboard', control: 'KeyD', action: 'up' });
  const st = s1.got.map(([, a]) => a);
  check('W held is the left stick up', st[0].device === 'pad' && st[0].control === 'PadStickL' && st[0].stick.x === 0 && st[0].stick.y === 1);
  check('W and D held is the stick up and right, full deflection', Math.abs(Math.hypot(st[1].stick.x, st[1].stick.y) - 1) < 1e-3 && st[1].stick.x > 0.7);
  check('W let go with D held is the stick right', st[2].stick.x === 1 && st[2].stick.y === 0 && st[2].action === 'down');
  check('all let go is the stick at rest', st[3].action === 'up' && st[3].stick.x === 0 && st[3].stick.y === 0);
  s1.got.length = 0;
  await p.press({ device: 'keyboard', control: 'KeyZ', action: 'down' });
  await p.press({ device: 'keyboard', control: 'KeyW', action: 'down' });
  check('Z held makes the stick a light touch', Math.abs(s1.got[1][1].stick.y - SLOW_TOUCH) < 1e-6);
  s1.got.length = 0;
  for (const [k, pad] of [['Enter', 'PadA'], ['KeyE', 'PadA'], ['Escape', 'PadStart'], ['KeyC', 'PadB'], ['KeyF', 'PadY'], ['MouseLeft', 'PadX'], ['KeyL', 'PadUp'], ['Tab', 'PadLB']]) {
    await p.press({ device: k.startsWith('Mouse') ? 'mouse' : 'keyboard', control: k, action: 'tap' });
    const last = s1.got[s1.got.length - 1][1];
    check(`${k} goes as ${pad}`, last.device === 'pad' && last.control === pad && last.action === 'tap' && KEY_TO_PAD[k] === pad);
  }
  s1.got.length = 0;
  await p.press({ device: 'keyboard', control: 'ShiftLeft', action: 'down' });
  await p.press({ device: 'keyboard', control: 'ShiftLeft', action: 'up' });
  check('Shift held is the stick click held, down at its press and up at its release', s1.got.length === 2 && s1.got.every(([, a]) => a.control === 'PadLS') && s1.got[0][1].action === 'down' && s1.got[1][1].action === 'up');
  check('a number key stops the run as "P cannot carry"', await throws(() => p.press({ device: 'keyboard', control: 'Digit1', action: 'tap' }), /P cannot carry Digit1/));
  check('P records what it did', pa().complete && pa().events.length > 0);
  check('no route leaves the door as it is', perturb(s1.d, { route: null }).door === s1.d);

  // S and R: the ticks split at the mark
  const s2 = standIn(); const { door: sd, applied: sa } = perturb(s2.d, { route: 'S', mark: 150 });
  await sd.tick({ steps: 100 }); await sd.tick({ steps: 100 }); await sd.tick({ steps: 100 });
  const seq = s2.got.map(([c, a]) => c + (a.steps ? ':' + a.steps : a.name ? ':' + a.name : '')).join(' ');
  check('S saves and restores exactly at the mark and ticks every step', seq === 'tick:100 tick:50 save:perturb-S restore:perturb-S tick:50 tick:100', seq);
  check('S complete', sa().complete && sa().ticked === 300);
  const s3 = standIn(); const { door: rd, applied: ra } = perturb(s3.d, { route: 'R', mark: 120, replay: 60 });
  await rd.tick({ steps: 1000 });
  const seq3 = s3.got.map(([c, a]) => c + (a.steps ? ':' + a.steps : a.name ? ':' + a.name : '')).join(' ');
  check('R saves at the mark and restores after replay', seq3 === 'tick:120 save:perturb-R tick:60 restore:perturb-R tick:820', seq3);
  check('R complete', ra().complete);
  const s4 = standIn(); const { applied: na } = perturb(s4.d, { route: 'R', mark: 5000 });
  check('a mark never reached is not complete', na().complete === false);
}

// ---- live: the real game ----
const dist = argOf('--dist');
if (dist) {
  const { openGame } = await import(join(here, '..', '..', 'test', 'oracles', 'A1', 'lib.mjs'));
  const seeds = (argOf('--seeds') || '1990,20261207').split(',').map(Number);
  const logs = mkdtempSync(join(tmpdir(), 'perturb-'));
  const frankOf = (g) => async () => { const s = await g.page.evaluate(() => window.__mon.snapshot()); return { x: s.frank.x, y: s.frank.y }; };
  const toControl = async (door) => {
    await door.press({ device: 'keyboard', control: 'Enter', action: 'tap' });
    await door.tick({ steps: 1 });
    await door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
    for (let i = 0; i < 2400; i++) { const c = await door.control(); if (c && c.movesFrank) return true; await door.tick({ steps: 1 }); }
    return false;
  };
  // the same walk: in control, W held for 240 steps; returns where Frank started and ended
  const walk = async (g, door) => {
    const frank = frankOf(g);
    if (!(await toControl(door))) return { reached: false };
    const a = await frank();
    await door.press({ device: 'keyboard', control: 'KeyW', action: 'down' });
    await door.tick({ steps: 240 });
    await door.press({ device: 'keyboard', control: 'KeyW', action: 'up' });
    await door.tick({ steps: 1 });
    const b = await frank();
    return { reached: true, a, b, dist: Math.hypot(b.x - a.x, b.y - a.y) };
  };
  const run = async (d, seed, route, extra = {}) => {
    const g = await openGame(resolve(d), { seed, log: join(logs, `${route || 'plain'}-${seed}-${Date.now()}.jsonl`) });
    try {
      const marks = [];
      const frank = frankOf(g);
      // the mark counts from the first wrapped tick; the walk's own ticks before control vary, so the S and R
      // cases wrap only the walk (a fresh wrapper once in control)
      if (route === 'P') {
        const { door, applied } = perturb(g.door, { route });
        const w = await walk(g, door);
        return { ...w, applied: applied(), errors: g.errors.length };
      }
      if (!(await toControl(g.door))) return { reached: false };
      const { door, applied } = route ? perturb(g.door, { route, ...extra, onApplied: async (e) => { if (e.did) marks.push({ ...e, at_frank: await frank() }); } }) : { door: g.door, applied: () => null };
      const a = await frank();
      await door.press({ device: 'keyboard', control: 'KeyW', action: 'down' });
      const mid = [];
      for (let i = 0; i < 4; i++) { await door.tick({ steps: 60 }); mid.push(await frank()); }
      await door.press({ device: 'keyboard', control: 'KeyW', action: 'up' });
      await door.tick({ steps: 1 });
      const b = await frank();
      return { reached: true, a, b, mid, marks, applied: applied(), dist: Math.hypot(b.x - a.x, b.y - a.y), errors: g.errors.length };
    } finally { await g.close(); }
  };
  // H and N: in control, wrapped, the driver holds W for 240 steps; the harness's wait comes first. Frank must stand
  // through the wait (within 0.05 m) and then walk; the clock read only by the monitor channel (LEDGER.G.t), night as
  // the lamps fully lit (LEDGER.lampsOn() at 1, the value the picture uses)
  const hCase = async (d, seed, route) => {
    const g = await openGame(resolve(d), { seed, log: join(logs, `${route}-${seed}-${Date.now()}.jsonl`) });
    try {
      if (!(await toControl(g.door))) return { ok: false, r: { reached: false } };
      const frank = frankOf(g); const clock = async () => g.page.evaluate(() => window.LEDGER.G.t);
      const night = async () => g.page.evaluate(() => window.LEDGER.lampsOn() >= 1);
      let atHand = null;
      const t0 = await clock();
      const { door, applied } = perturb(g.door, { route, clock, night, window: [t0, t0 + 720], onApplied: async (e) => { if (e.did === 'handed over') atHand = await frank(); } });
      const a = await frank();
      try {
        await door.press({ device: 'keyboard', control: 'KeyW', action: 'down' });
        await door.tick({ steps: 240 });
        await door.press({ device: 'keyboard', control: 'KeyW', action: 'up' });
        await door.tick({ steps: 1 });
      } catch (e) { return { ok: false, r: { error: String(e.message || e), applied: applied() } }; }
      const b = await frank(); const ap = applied();
      const stood = atHand && Math.hypot(atHand.x - a.x, atHand.y - a.y) <= 0.05;
      const walked = Math.hypot(b.x - atHand.x, b.y - atHand.y) >= 1;
      const target = route === 'H' ? ap.to - ap.from >= 60 : await night();
      return { ok: ap.complete && stood && walked && target && g.errors.length === 0, r: { from: ap.from, to: ap.to, steps: ap.steps, stood, walked, errors: g.errors.length } };
    } finally { await g.close(); }
  };
  const near = (p, q, tol) => Math.hypot(p.x - q.x, p.y - q.y) <= tol;
  const pCase = async (d, seed) => { const r = await run(d, seed, 'P'); return { ok: r.reached && r.dist >= 1 && r.applied.complete && r.errors === 0, r }; };
  // S: the walk ends where the plain walk ends (save and continue changes nothing)
  const sCase = async (d, seed, plain) => { const r = await run(d, seed, 'S', { mark: 120 }); return { ok: r.reached && r.applied.complete && near(r.b, plain.b, 0.02) && r.errors === 0, r }; };
  // R: at the restore Frank stands where he stood at the mark; and the walk then goes on as it would (no reroll):
  // the mark at 120, restore at 180, so the run's end (240 ticked) is where the plain walk stood at 180
  const rCase = async (d, seed, plain) => {
    const r = await run(d, seed, 'R', { mark: 120, replay: 60 });
    const sv = r.marks && r.marks.find((m) => m.did === 'save'), rs = r.marks && r.marks.find((m) => m.did === 'restore');
    const ok = r.reached && r.applied.complete && sv && rs && near(rs.at_frank, sv.at_frank, 0.02) && !near(rs.at_frank, plain.mid[2], 0.2) && near(r.mid[3], plain.mid[2], 0.02) && r.errors === 0;
    return { ok, r: { ...r, save_at: sv && sv.at_frank, restore_at: rs && rs.at_frank, plain_180: plain.mid[2] } };
  };
  const fmt = (o) => JSON.stringify(o, (k, v) => (typeof v === 'number' ? +v.toFixed(3) : v)).slice(0, 600);
  for (const seed of seeds) {
    const plain = await run(dist, seed, null);
    check(`clean ${seed}: the plain walk moves Frank`, plain.reached && plain.dist >= 1, fmt({ dist: plain.dist }));
    const p = await pCase(dist, seed); check(`clean ${seed}: route P passes`, p.ok, fmt({ dist: p.r.dist, events: p.r.applied && p.r.applied.events.length }));
    const s = await sCase(dist, seed, plain); check(`clean ${seed}: route S passes`, s.ok, fmt({ end: s.r.b, plain: plain.b }));
    const r = await rCase(dist, seed, plain); check(`clean ${seed}: route R passes`, r.ok, fmt({ save: r.r.save_at, restore: r.r.restore_at, end: r.r.mid && r.r.mid[3], plain180: r.r.plain_180 }));
    const h = await hCase(dist, seed, 'H'); check(`clean ${seed}: route H passes (an hour by the wait key, Frank standing, then the walk)`, h.ok, fmt(h.r));
    const n = await hCase(dist, seed, 'N'); check(`clean ${seed}: route N passes (night by the wait key, then the walk)`, n.ok, fmt(n.r));
    const fw = argOf('--fault-wait');
    if (fw) { const x = await hCase(fw, seed, 'H'); check(`planted ${seed}: a wait key that does not run time fails route H`, !x.ok && /does not bring the clock on/.test(x.r.error || ''), fmt(x.r)); }
    const fp = argOf('--fault-pad');
    if (fp) { const x = await pCase(fp, seed); check(`planted ${seed}: a pad that reaches nothing fails route P`, !x.ok, fmt({ dist: x.r.dist })); }
    const fr = argOf('--fault-restore');
    if (fr) {
      const fplain = await run(fr, seed, null);
      const xs = await sCase(fr, seed, fplain); check(`planted ${seed}: a load that lands elsewhere fails route S`, !xs.ok, fmt({ end: xs.r.b, plain: fplain.b }));
      const xr = await rCase(fr, seed, fplain); check(`planted ${seed}: a load that lands elsewhere fails route R`, !xr.ok, fmt({ save: xr.r.save_at, restore: xr.r.restore_at }));
    }
  }
}
console.log(fails ? `${fails} FAILED` : 'ALL PASS');
process.exit(fails ? 1 : 0);
