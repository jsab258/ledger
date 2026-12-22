// His playtest of the Driving yard, 21 Dec 2026: ten faults in five minutes, none of them found by this tester. Each
// is a check here, played the way he plays: full stick at town speeds, the gas let go, the box picked up, sprint
// pressed and let go, and every thing standing in the yard walked into. The bounds are his "no" made into numbers:
// a car as bad as the one he turned down (build d3e10c0d4e6c) fails. They stand until the driving study's own
// targets (measured from GTA VI, set for LEDGER) replace them in checks/his-play.json.
//   drive-his-play: the ten of 21 Dec. The looks (the car, the animations) go to the judge as fixed views.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
export const BOUNDS = JSON.parse(readFileSync(join(here, '..', 'checks', 'his-play.json'), 'utf8'));
const DT = 1 / 60, MPH = 2.23694, PI = Math.PI;
const wrap = (a) => ((((a + PI) % (2 * PI)) + 2 * PI) % (2 * PI)) - PI;
const hyp = Math.hypot;

// ---------- the pure measures (tested by lib/hisplay.test.mjs) ----------
// the hardest a car turned over any half second: degrees a second, from its heading step to step
export function peakTurn(headings, dt = DT, windowS = 0.5) {
  const n = Math.max(1, Math.round(windowS / dt)); let best = 0;
  for (let i = n; i < headings.length; i++) {
    let sum = 0; for (let k = i - n + 1; k <= i; k++) sum += wrap(headings[k] - headings[k - 1]);
    best = Math.max(best, Math.abs(sum) / (n * dt));
  }
  return (best * 180) / PI;
}
// from the moment the gas is let go: seconds and metres until the car goes slower than `below` (null: it never did)
export function coast(xs, zs, below = 0.5, dt = DT) {
  let d = 0;
  for (let i = 1; i < xs.length; i++) { const s = hyp(xs[i] - xs[i - 1], zs[i] - zs[i - 1]); d += s; if (s / dt < below) return { s: i * dt, m: d, stopped: true }; }
  return { s: (xs.length - 1) * dt, m: d, stopped: false };
}
// running samples after the button is let go: seconds he went on running
export const ranOn = (runs, dt = DT) => { let n = 0; for (const r of runs) { if (!r) break; n++; } return n * dt; };

export function hisPlayScripts({ LABS, enterYard, getOut, walkTo, walkDir, resetFn, fail }) {
  const yard = LABS.drive_yard;
  const run = async (s) => {
    const B = BOUNDS, over = (v, b) => v != null && Number.isFinite(v) && v > b;
    const note = (id, value, unit, bound, what) => { (s.hisplay = s.hisplay || []).push({ id, value: value == null ? null : +value.toFixed(2), unit, bound, what }); };
    const rec = { on: () => s.page.evaluate(() => window.__pt.feelStart()), off: () => s.page.evaluate(() => window.__pt.feelStop()) };
    const reset = async () => { await s.releaseAll(); await resetFn(s, 'pad', 'drive'); await s.ticks(20); };
    const upTo = async (mps) => { await s.padDown('PadRT'); for (let t = 0; t < 90; t++) { await s.ticks(6); const st = await s.state(); if (Math.abs(st.car.v) >= mps || st.car.y > yard.yard.y1 - 12) break; } await s.padUp('PadRT'); };
    await enterYard(s, 'pad');

    // 2. it whips left and right, even slowly: the stick full over at 10, 15 and 20 mph
    for (const mph of [10, 15, 20]) {
      s.label = `his 2: full stick at ${mph} mph`;
      await reset(); await upTo(mph / MPH);
      await rec.on(); await s.stick('L', 1, 0); await s.ticks(60); await s.stick('L', 0, 0); const fr = await rec.off();
      const t = peakTurn(fr.map((f) => f.cang)), b = B.turn_dps[String(mph)];
      note(`turn at ${mph} mph`, t, 'degrees a second', b, 'full stick for a second');
      if (over(t, b)) await fail(s, 'car-whips', `full stick at ${mph} mph turns the car ${t.toFixed(0)} degrees a second (at most ${b})`, { words: `${mph} mph` });
    }
    // 3. off the gas it cruises for ages; 6. it is far too fast
    s.label = 'his 3: off the gas'; await reset(); await upTo(B.coast.from_mph / MPH);
    await rec.on(); await s.seconds(B.coast.most_s + 2); const co = await rec.off();
    const c = coast(co.map((f) => f.cx), co.map((f) => f.cz));
    note(`rolls on from ${B.coast.from_mph} mph`, c.s, 'seconds', B.coast.most_s, c.stopped ? `stopped after ${c.m.toFixed(0)} m` : `still rolling after ${c.m.toFixed(0)} m`);
    if (!c.stopped || over(c.s, B.coast.most_s)) await fail(s, 'car-rolls-on', `off the gas at ${B.coast.from_mph} mph the car ${c.stopped ? `takes ${c.s.toFixed(1)} s and ${c.m.toFixed(0)} m to stop` : `is still rolling after ${c.s.toFixed(0)} s and ${c.m.toFixed(0)} m`} (at most ${B.coast.most_s} s)`);
    s.label = 'his 6: how fast it goes'; await reset();
    await rec.on(); await s.padDown('PadRT'); await s.seconds(B.pull.after_s); await s.padUp('PadRT'); const pu = await rec.off();
    const v = pu.length > 7 ? (hyp(pu[pu.length - 1].cx - pu[pu.length - 7].cx, pu[pu.length - 1].cz - pu[pu.length - 7].cz) / (6 * DT)) * MPH : null;
    note(`speed after ${B.pull.after_s} s`, v, 'mph', B.pull.most_mph, 'R2 full from standing');
    if (over(v, B.pull.most_mph)) await fail(s, 'car-too-fast', `${v.toFixed(0)} mph ${B.pull.after_s} s after pulling away (at most ${B.pull.most_mph})`);

    // 1 and 5. his hands on the steering wheel, and the wheels that turn and steer: read from the parts as drawn
    s.label = 'his 1 and 5: hands and wheels'; await reset(); await upTo(5);
    const p0 = await s.page.evaluate(() => window.__pt.carParts()); await s.ticks(4);
    const p1 = await s.page.evaluate(() => window.__pt.carParts());
    await s.stick('L', 1, 0); await s.ticks(30); await s.drawNow();
    const p2 = await s.page.evaluate(() => window.__pt.carParts()); await s.keyframe('hands and wheels, full right', { force: true }); await s.stick('L', 0, 0);
    const moved = (a, b) => a.wheels.some((w, i) => b.wheels[i] && w.q.some((x, k) => Math.abs(x - b.wheels[i].q[k]) > 1e-3));
    if (p0.wheels.length < 4) await fail(s, 'wheels-dont-turn', `the car has ${p0.wheels.length} wheels of its own that could turn (four wanted): they are drawn as one piece with the body`);
    else { if (!moved(p0, p1)) await fail(s, 'wheels-dont-turn', 'the wheels stand still while the car rolls'); if (!p2.wheels.some((w) => w.steer > 0.05)) await fail(s, 'wheels-dont-steer', 'the front wheels do not turn with the stick'); }
    if (!p2.steering) await fail(s, 'hands-off-wheel', 'the car has no steering wheel of its own that turns, so his hands cannot hold one');
    else { const far = Math.max(...p2.hands.map((h) => h.gap)); note('hands from the wheel rim', far * 100, 'cm', B.hands.most_m * 100, 'the farther hand'); if (!p2.hands.length || far > B.hands.most_m) await fail(s, 'hands-off-wheel', p2.hands.length ? `his hand is ${(far * 100).toFixed(0)} cm from the steering wheel` : 'no hands were found on the driver'); }
    await s.ticks(30);

    // on foot from here
    await reset(); const out = await getOut(s, 'pad'); if (!out.out) { s.notes.push('his play: Frank could not get out of the cab; the on-foot checks were not played'); return; }
    await s.ticks(60);
    // 7. L3: sprinting only while it is held
    s.label = 'his 7: L3 held, then let go';
    await walkDir(s, 0, 1); await s.ticks(30); await s.padDown('PadLS'); await s.ticks(40);
    const heldRun = await s.page.evaluate(() => !!window.LEDGER.G.tom.run);
    await rec.on(); await s.padUp('PadLS'); await s.ticks(90); const after = await rec.off(); await s.stick('L', 0, 0);
    const on = ranOn(after.map((f) => f.run)); note('runs on after L3 is let go', on, 'seconds', B.sprint.most_after_s, heldRun ? 'ran while held' : 'did not run while held');
    if (!heldRun) await fail(s, 'sprint-not-held', 'L3 held with the stick forward does not make him sprint');
    if (over(on, B.sprint.most_after_s)) await fail(s, 'sprint-not-held', `he sprints on for ${on >= 1.45 ? 'good' : on.toFixed(1) + ' s'} after L3 is let go`);
    await s.page.evaluate(() => 0); await s.ticks(20);
    if (await s.page.evaluate(() => !!window.LEDGER.G.tom.run)) { await s.padTap('PadLS'); await s.ticks(10); }

    // 10 (before the box is lifted, so it is tried too). walking through things: everything drawn in the yard that the game lets him stand inside, then walked into
    s.label = 'his 10: walking through things';
    const Y = yard.yard, holes = await s.page.evaluate(([a, b, c, d]) => window.__pt.walkThrough(a, b, c, d), [Y.x0 - 6, Y.y0 - 6, Y.x1 + 6, Y.y1 + 6]);
    note('things he can stand inside', holes.length, 'things', 0, holes.slice(0, 6).map((q) => `${q.name || 'unnamed'} (${q.w.toFixed(1)} by ${q.d.toFixed(1)} m)`).join(', '));
    for (const q of holes.slice(0, 8)) {
      const st = await s.state(), dx = q.x - st.tom.x, dy = q.y - st.tom.y, L = Math.hypot(dx, dy) || 1;
      await walkTo(s, { x: q.x - (dx / L) * 2.5, y: q.y - (dy / L) * 2.5 }, { maxS: 25, within: 0.8 });
      let near = Infinity; const t0 = s.step;
      while (s.step - t0 < 300) { const n = await s.state(); near = Math.min(near, Math.hypot(q.x - n.tom.x, q.y - n.tom.y)); if (near < 0.25) break; await walkDir(s, Math.atan2(q.x - n.tom.x, q.y - n.tom.y)); await s.ticks(6); }
      await s.stick('L', 0, 0);
      if (near < Math.max(0.25, Math.min(q.w, q.d) / 2 - 0.05)) await fail(s, 'walks-through', `he walks into ${q.name || 'a thing'} standing at x ${q.x.toFixed(0)}, y ${q.y.toFixed(0)}, ${q.h.toFixed(1)} m tall, as if it were not there`, { words: `${q.name || 'thing'} ${q.x.toFixed(0)},${q.y.toFixed(0)}` });
    }
    // 9. the box: in his hands once picked up
    const box = yard.boot && yard.boot.box;
    if (box) {
      s.label = 'his 9: the box'; await walkTo(s, { x: box.x, y: box.y }, { maxS: 20, within: 1.1 }); await s.ticks(20);
      await s.padTap('PadA'); await s.ticks(40); await s.drawNow();
      const h = await s.page.evaluate(() => window.__pt.inHands());
      if (!h.carry) s.notes.push('his 9: Frank did not pick the box up (the prompt: ' + JSON.stringify((await s.readout()).prompts || []) + ')');
      else if (!h.seen) await fail(s, 'carried-not-seen', `he is carrying "${h.carry}" and nothing is drawn in his hands`);
      await s.keyframe('the box picked up', { force: true });
    }
  };
  return [{ name: 'drive-his-play', device: 'pad', run }];
}

// the numbers he would feel, for the report
export function hisPlayLines(rows) {
  if (!rows || !rows.length) return [];
  const L = ['## His playtest of 21 Dec, played again', '', '| What | Now | At most | |', '|---|---|---|---|'];
  for (const r of rows) L.push(`| ${r.id} | ${r.value == null ? 'not measured' : `${r.value} ${r.unit}`} | ${r.bound} ${r.unit} | ${r.what || ''} |`);
  return [...L, ''];
}
