// A1-O10 Real frames step the game within the per-frame cap, and the door's tick steps what it says.
// Added by the verifier hb-20261208-1443-verify (the A1 oracle hardening, harness_due before A2, advisor amendment
// of 8 Dec 12:26): a shadow build passed O1 to O8 while its frame loop never stepped the game (every oracle ran on
// the stepped clock, by the door's tick alone).
// Source: blueprint 8.11.2 "logic runs at a fixed 1/60 s step with an accumulator, at most 5 steps a frame ...
// Walking and every timing are independent of the frame rate"; STAGE-1-PROMPT heading 5, A1 Builds and Finish
// ("a game hour takes 120 real seconds": 120 logic steps a game minute); his ruling of 24 Nov; blueprint 9.13.3
// (the door's tick answers the steps it ran).
// The steps are counted where they happen: frames.js wraps the step function at monitor-paths.json "step" and
// notes the count at every frame, before the game's loop runs in it. The game clock is LEDGER.G.t (game minutes),
// as O2 reads it. Frank's place by the monitor channel, as O9.
// Expected, for each of the two seeds:
//   Part 1, the door's tick on the stepped clock: launch stepped; door.tick({steps: 50}) answers ok with steps 50,
//     the counter rose by exactly 50 and the game clock by 50/120 of a minute (within 0.01).
//   Part 2, real frames: launch real; New game by Enter; the ferry shot ended by Escape; wait in real time (no
//     door tick at any point) until control() says movesFrank (at most 120 real seconds); then over a window of
//     at least 6 real seconds and at least 4 frames:
//     - the frames ran steps with no door tick: at least 4 steps in all;
//     - no frame ran more than 5 steps;
//     - the steps follow real time: over the window, the steps run lie between 0.85 times and 1.15 times (plus 6)
//       the sum over frames of min(5, 60 x the frame's real seconds);
//     - the game clock advanced by the steps run / 120 game minutes (within 0.05 minutes and 2 %);
//     - KeyW held down for the window moves Frank at least 0.01 m a step run while it was held and at least 0.1 m;
//   Part 3, a stalled frame: the page's thread is held busy 400 ms (24 steps owed); of the three frames after it
//     none runs more than 5 steps and one runs exactly 5 (the accumulator spends up to its cap, and the stall is
//     not banked whole); no page error.
// Planted faults it must fail (seen on scratch builds of the real game outside the repository at this commit):
// a frame loop that never steps; the cap removed (a stalled frame runs every step it owes).
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { distOf, openGame, SEEDS, guarded, report } from './lib.mjs';
import { LOGS } from './common-logs.mjs';
const here = dirname(fileURLToPath(import.meta.url));
const SOURCE = 'blueprint 8.11.2 (fixed 1/60 s step, accumulator, at most 5 steps a frame; walking independent of the frame rate); STAGE-1-PROMPT 5 A1 Builds and Finish (120 real seconds a game hour); 9.13.3 the door tick; A1 oracle hardening (advisor, 8 Dec)';
const CAP = 5, STEP_S = 1 / 60, STEPS_PER_MINUTE = 120, WINDOW_MS = 6000, MIN_FRAMES = 4, TO_CONTROL_MS = 120000;
await guarded('A1-O10 real frames step the game', SOURCE, async () => {
  const dist = distOf(process.argv);
  const per = [];
  for (const seed of SEEDS) {
    const r = { seed };
    // Part 1: the door's tick, stepped
    {
      const g = await openGame(dist, { seed, log: join(LOGS, `o10-${seed}-stepped.jsonl`), extra: [join(here, 'frames.js')] });
      try {
        if (!g.launched || g.launched.ok !== true) throw new Error('launch failed: ' + JSON.stringify(g.launched).slice(0, 300));
        const read = () => g.page.evaluate(() => ({ n: window.__a1Frames.steps, t: window.LEDGER.G.t, wrapped: window.__a1Frames.wrapped }));
        await g.page.waitForFunction('window.__a1Frames && window.__a1Frames.wrapped', null, { timeout: 60000 });
        const a = await read();
        const t = await g.door.tick({ steps: 50 });
        const b = await read();
        r.tick = { answer: t, counted: b.n - a.n, minutes: +(b.t - a.t).toFixed(4) };
        r.tickPass = !!(t && t.ok === true && t.steps === 50) && b.n - a.n === 50 && Math.abs((b.t - a.t) - 50 / STEPS_PER_MINUTE) <= 0.01;
      } finally { await g.close(); }
    }
    // Parts 2 and 3: real frames
    {
      const g = await openGame(dist, { seed, clock: 'real', log: join(LOGS, `o10-${seed}-real.jsonl`), extra: [join(here, 'frames.js')] });
      try {
        if (!g.launched || g.launched.ok !== true) throw new Error('launch failed: ' + JSON.stringify(g.launched).slice(0, 300));
        const key = (control, action) => g.door.press({ device: 'keyboard', control, action });
        await key('Enter', 'tap');
        await g.page.waitForTimeout(300);
        await key('Escape', 'tap');
        const t0 = Date.now();
        let c = await g.door.control();
        while (!(c && c.movesFrank) && Date.now() - t0 < TO_CONTROL_MS) { await g.page.waitForTimeout(200); c = await g.door.control(); }
        r.control = !!(c && c.movesFrank);
        r.toControlMs = Date.now() - t0;
        if (!r.control) throw new Error(`on the real clock control() never said movesFrank within ${TO_CONTROL_MS} ms of Escape`);
        const mark = () => g.page.evaluate(() => {
          const F = window.__a1Frames, s = window.__mon.snapshot();
          return { i: F.counts.length, n: F.steps, t: window.LEDGER.G.t, x: s.frank ? s.frank.x : null, y: s.frank ? s.frank.y : null };
        });
        await g.page.waitForTimeout(500); // let a frame pass so the window starts on a whole frame
        const a = await mark();
        await key('KeyW', 'down');
        const s0 = Date.now();
        let frames = 0;
        while (Date.now() - s0 < WINDOW_MS || frames < MIN_FRAMES) {
          await g.page.waitForTimeout(250);
          frames = (await g.page.evaluate(() => window.__a1Frames.counts.length)) - a.i;
          if (Date.now() - s0 > 6 * WINDOW_MS) break;
        }
        await key('KeyW', 'up');
        const b = await mark();
        const fr = await g.page.evaluate(([i0, i1]) => ({ counts: window.__a1Frames.counts.slice(i0 - 1, i1), times: window.__a1Frames.times.slice(i0 - 1, i1) }), [a.i, b.i]);
        // per frame: the steps between two frame marks were run by the game's loop in the frame between them
        const steps = [], owed = [];
        for (let k = 1; k < fr.counts.length; k++) {
          steps.push(fr.counts[k] - fr.counts[k - 1]);
          const dt = k >= 2 ? (fr.times[k - 1] - fr.times[k - 2]) / 1000 : STEP_S;
          owed.push(Math.min(CAP, dt / STEP_S));
        }
        const ran = steps.reduce((x, y) => x + y, 0), expect = owed.reduce((x, y) => x + y, 0);
        const minutes = b.t - a.t, moved = b.x === null || a.x === null ? null : Math.hypot(b.x - a.x, b.y - a.y);
        r.window = { frames: steps.length, stepsCounted: b.n - a.n, stepsInFrames: ran, owed: +expect.toFixed(1), worstFrame: steps.length ? Math.max(...steps) : null, minutes: +minutes.toFixed(4), moved: moved === null ? null : +moved.toFixed(3) };
        r.realPass = steps.length >= MIN_FRAMES && b.n - a.n >= 4 && Math.max(...steps) <= CAP &&
          ran >= 0.85 * expect && ran <= 1.15 * expect + 6 &&
          Math.abs(minutes - (b.n - a.n) / STEPS_PER_MINUTE) <= 0.05 + 0.02 * ((b.n - a.n) / STEPS_PER_MINUTE) &&
          moved !== null && moved >= 0.1 && moved >= 0.01 * (b.n - a.n);
        // Part 3: a stalled frame
        const i0 = await g.page.evaluate(() => window.__a1Frames.counts.length);
        await g.page.evaluate(() => { const e = performance.now() + 400; while (performance.now() < e); });
        let after = [];
        const s1 = Date.now();
        while (after.length < 3 && Date.now() - s1 < 60000) {
          await g.page.waitForTimeout(250);
          after = await g.page.evaluate((i) => { const c = window.__a1Frames.counts, d = []; for (let k = i; k < c.length; k++) d.push(c[k] - c[k - 1]); return d; }, i0 + 1);
        }
        r.afterStall = after.slice(0, 6);
        r.stallPass = after.length >= 1 && after.slice(0, 3).every((x) => x <= CAP) && Math.max(...after.slice(0, 3)) === CAP;
        r.pageErrors = g.errors.length;
      } finally { await g.close(); }
    }
    r.pass = !!(r.tickPass && r.realPass && r.stallPass && r.pageErrors === 0);
    per.push(r);
  }
  report('A1-O10 real frames step the game', SOURCE, per.every((r) => r.pass), per);
});
