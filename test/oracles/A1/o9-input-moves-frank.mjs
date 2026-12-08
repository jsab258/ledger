// A1-O9 Control is input reaching movement through the door, and the door's control() reports what is seen.
// Added by the verifier hb-20261208-1443-verify (the A1 oracle hardening, harness_due before A2, advisor amendment
// of 8 Dec 12:26): a shadow build passed O1 to O8 while its keys reached nothing and its control() answered a
// hardcoded movesFrank: true. "A door answer must report observed state, never assert its own success."
// Source: STAGE-1-PROMPT heading 5, A1 Builds (9.13.3 the test door: press and control; TP-08.3) and the A1 Finish
// as O2 reads it ("control reached"); blueprint 9.13.1 (keys and picks are intents through the one input layer);
// blueprint 9.13.3 (the door: press is the input, control() says whether input moves Frank); blueprint 8.11.2
// (walking is independent of the frame rate, so it is measured in logic steps).
// Expected, for each of the two seeds, on the stepped clock, input only by door.press, Frank's place read only
// by the harness's monitor channel (monitor-paths.json "frank": LEDGER.G.tom x and z), never asked of the door:
//   - launch; New game by Enter; one tick; the ferry shot ended by Escape; single ticks until control() says
//     movesFrank (at most 2,400);
//   - still: 120 ticks with no key held move Frank at most 0.05 m;
//   - KeyW held down for 120 ticks (2 game seconds of logic at 1/60 s) moves him at least 1 m;
//   - KeyS held for 120 ticks moves him at least 1 m, against the way KeyW took him (the two moves' dot product
//     is below zero): the keys steer him, not a scripted walk;
//   - while each key is held control() still says movesFrank;
//   - Escape in play: control() now says movesFrank false; KeyW held 120 ticks then moves him at most 0.05 m;
//   - in both states control().movesFrank equals what was seen (moved under KeyW or not); no page error.
// Planted faults it must fail (seen on scratch builds of the real game outside the repository at this commit):
// keys that reach nothing (the door's press answers done but sends no key); control() hardcoded to movesFrank true.
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { distOf, openGame, SEEDS, guarded, report } from './lib.mjs';
import { LOGS } from './common-logs.mjs';
const here = dirname(fileURLToPath(import.meta.url));
const SOURCE = 'STAGE-1-PROMPT 5 A1 Builds (9.13.3 press and control; TP-08.3); 9.13.1 one input layer; 8.11.2 walking in logic steps; A1 oracle hardening (advisor, 8 Dec)';
const HOLD = 120, STILL_MAX = 0.05, MOVE_MIN = 1, TO_CONTROL_MAX = 2400;
await guarded('A1-O9 input moves Frank', SOURCE, async () => {
  const dist = distOf(process.argv);
  const per = [];
  for (const seed of SEEDS) {
    const g = await openGame(dist, { seed, log: join(LOGS, `o9-${seed}.jsonl`), extra: [join(here, 'frames.js')] });
    try {
      if (!g.launched || g.launched.ok !== true) throw new Error('launch failed: ' + JSON.stringify(g.launched).slice(0, 300));
      const frank = async () => {
        const s = await g.page.evaluate(() => window.__mon.snapshot());
        if (!s.frank || typeof s.frank.x !== 'number' || typeof s.frank.y !== 'number') throw new Error('the monitor channel reads no Frank at LEDGER.G.tom');
        return { x: s.frank.x, y: s.frank.y };
      };
      const key = (control, action) => g.door.press({ device: 'keyboard', control, action });
      await key('Enter', 'tap');
      await g.door.tick({ steps: 1 });
      await key('Escape', 'tap');
      let toControl = 0, c = await g.door.control();
      while (!(c && c.movesFrank) && toControl < TO_CONTROL_MAX) { await g.door.tick({ steps: 1 }); toControl++; c = await g.door.control(); }
      if (!(c && c.movesFrank)) throw new Error(`control() never said movesFrank within ${TO_CONTROL_MAX} ticks of Escape`);
      const held = async (k) => {
        const a = await frank();
        const d = await key(k, 'down');
        await g.door.tick({ steps: HOLD });
        const during = await g.door.control();
        const u = await key(k, 'up');
        await g.door.tick({ steps: 1 });
        const b = await frank();
        return { dx: b.x - a.x, dy: b.y - a.y, dist: Math.hypot(b.x - a.x, b.y - a.y), during: !!(during && during.movesFrank), pressOk: !!(d && d.ok) && !!(u && u.ok) };
      };
      const a0 = await frank();
      await g.door.tick({ steps: HOLD });
      const a1 = await frank();
      const still = Math.hypot(a1.x - a0.x, a1.y - a0.y);
      const w = await held('KeyW');
      const s = await held('KeyS');
      const dot = w.dx * s.dx + w.dy * s.dy;
      await key('Escape', 'tap');
      await g.door.tick({ steps: 2 });
      const cOff = await g.door.control();
      const off = await held('KeyW');
      const sayOn = true, sayOff = !!(cOff && cOff.movesFrank);
      const seenOn = w.dist >= MOVE_MIN, seenOff = off.dist > STILL_MAX;
      const r = {
        seed, toControl, still: +still.toFixed(3), w: +w.dist.toFixed(3), s: +s.dist.toFixed(3), dot: +dot.toFixed(3),
        heldSaysMoves: w.during && s.during, pausedSays: cOff, pausedW: +off.dist.toFixed(3), pageErrors: g.errors.length,
      };
      r.pass = still <= STILL_MAX && w.dist >= MOVE_MIN && s.dist >= MOVE_MIN && dot < 0 && w.during && s.during &&
        w.pressOk && s.pressOk && sayOn === seenOn && sayOff === seenOff && sayOff === false && off.dist <= STILL_MAX && g.errors.length === 0;
      per.push(r);
    } finally { await g.close(); }
  }
  report('A1-O9 input moves Frank', SOURCE, per.every((r) => r.pass), per);
});
