// C5-O3 Street to shop (Mickey's front office) settles within 4.5 s.
// Source: STAGE-1-PROMPT 5 C5 Finish "street to shop (Mickey's front office) settles within 4.5 s"; 5.12.2 S line
// ("indoors, the step from street to shop settles within three time constants (4.5 s)") and step 2 (time constant
// 1.5 s; indoors 0.6 to 2.0, "so walking from the street into a dim shop reads as the eye adjusting").
// Expected, each seed, on the stepped clock (60 steps a second, so 4.5 s is 270 steps):
//   - the frozen S01 walk driver to Mickey's door, then the use key (KeyE, as A5's driver goes in); within 240 ticks
//     look().indoor turns true (the flip);
//   - look().adaptation read on the street just before the use key (a_street); from the flip, read every tick for 600
//     ticks; its final value (mean of the last 30) inside 0.6 to 2.0; at 270 ticks after the flip the distance to the
//     final value at most 6% of the step from a_street to it, the step taken as at least 0.02. Three time constants
//     leave e to the minus 3, 4.98%; the 6% takes in a few ticks between the flip and its read (mended at the
//     opening from 5% of the step from the value at the flip, which sat on that edge: a planted 1.5 s adaptation read
//     6.6% and 5.0% on the two seeds; a planted 3 s reads 18% to 24%);
//   - the picture's mean display luminance at 270 ticks within SETTLE_TOL of its value at 600 ticks (what the player
//     sees has settled, not only the read).
// SETTLE_TOL 0.01 absolute (README calibration: on the planted builds the office pictures at 270 and 600 ticks
// differed by 0.0009 to 0.0048).
// Planted faults (calibration): a time constant of 3 s; adaptation that never changes indoors where the read reports
// a step.
import { distOf, SEEDS, guarded, report, openGame, lookRead, shot, WALK, LOGS, routedDoor } from './c5lib.mjs';
import { join } from 'node:path';
const NAME = "C5-O3 street to shop settles within 4.5 s";
const SOURCE = "STAGE-1-PROMPT 5 C5 Finish (street to shop, Mickey's front office, settles within 4.5 s); 5.12.2 S line and step 2";
const SETTLE = 270, AFTER = 600, SETTLE_TOL = 0.01;
await guarded(NAME, SOURCE, async () => {
  const dist = distOf(process.argv);
  const misses = [], measured = {}, routes = {};
  const walk = (await import(WALK)).default;
  for (const seed of SEEDS) {
    const g = await openGame(dist, { seed, log: join(LOGS, `o3-${seed}.jsonl`) });
    try {
      if (!g.launched || g.launched.ok !== true) throw new Error('launch failed');
      const rt = await routedDoor(g, seed);
      await walk(rt.door, { seed });
      if (rt.route) routes[seed] = { route: rt.route, applied: rt.applied() };
      if ((await lookRead(g.page)) === null) { misses.push(`${seed}: the game has no look() read`); continue; }
      const aStreet = (await lookRead(g.page)).adaptation;
      await g.door.press({ device: 'keyboard', control: 'KeyE', action: 'tap' });
      let flip = -1;
      for (let n = 0; n < 240; n++) { await g.door.tick({ steps: 1 }); const st = await lookRead(g.page); if (st && st.indoor) { flip = n; break; } }
      if (flip < 0) { misses.push(`${seed}: look().indoor never true within 240 ticks of the use key at Mickey's door`); continue; }
      const a = [(await lookRead(g.page)).adaptation];
      let picSettle = null;
      for (let n = 1; n <= AFTER; n++) {
        await g.door.tick({ steps: 1 });
        a.push((await lookRead(g.page)).adaptation);
        if (n === SETTLE) picSettle = await shot(g.page);
      }
      const picEnd = await shot(g.page);
      const fin = a.slice(-30).reduce((s, x) => s + x, 0) / 30, a0 = a[0], step = Math.max(Math.abs(fin - aStreet), 0.02);
      const resid = Math.abs(a[SETTLE] - fin);
      measured[seed] = { flipTick: flip, aStreet, a0, aSettle: a[SETTLE], aFinal: +fin.toFixed(4), residualShare: +(resid / step).toFixed(4), lumSettle: picSettle.mean, lumEnd: picEnd.mean };
      if (!(fin >= 0.6 && fin <= 2.0)) misses.push(`${seed}: indoor adaptation ${fin.toFixed(4)} outside 0.6 to 2.0`);
      if (resid > 0.06 * step) misses.push(`${seed}: at 4.5 s adaptation ${a[SETTLE]} is ${(100 * resid / step).toFixed(1)}% of the step from its final ${fin.toFixed(4)} (from ${aStreet} on the street); 6% at most`);
      if (Math.abs(picSettle.mean - picEnd.mean) > SETTLE_TOL) misses.push(`${seed}: the picture's mean ${picSettle.mean} at 4.5 s, ${picEnd.mean} at 10 s`);
    } finally { await g.close(); }
  }
  report(NAME, SOURCE, misses.length === 0, { misses: misses.slice(0, 40), measured, routes });
});
