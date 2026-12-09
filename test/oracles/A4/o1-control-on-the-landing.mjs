// A4-O1 Control within 1.5 real minutes of New game, Frank standing on the ferry landing.
// Source: STAGE-1-PROMPT heading 5 A4 Finish "control within 1.5 real minutes of New game"; S01 Must happen (ONE-SHOT-
// PROMPT S01: "The ferry shot ... ends by itself ... Tom is under control within 20 real seconds of New game (never later
// than 1.5 minutes)"; Does 2 "walks down the gangway and up the quay"); SPINE-CARDS S01 (the ferry landing); A4 Proves
// "S01's walk". Expected, each seed, stepped clock: launch; New game by Enter alone, no other key (the shot must end by
// itself); ticks only until control() says movesFrank, at most 5,400 (90 s at 60 steps a second); Frank, by the monitor
// channel, then inside the ferry landing (map.json x 4 to 26, y -28 to -7.625, grown 2 m); no page error. The 20 s of
// S01's own line is recorded, not judged here (the step's Finish line sets 1.5 minutes).
import { distOf, guarded, report } from '../A1/lib.mjs';
import { SEEDS, open, frankOf, CONTROL_MAX_STEPS, LANDING, STEPS_PER_SECOND } from './a4lib.mjs';
const SOURCE = 'A4 Finish "control within 1.5 real minutes of New game"; S01 Must happen (control, ends by itself); SPINE-CARDS S01 the ferry landing';
await guarded('A4-O1 control on the landing', SOURCE, async () => {
  const dist = distOf(process.argv);
  const per = [];
  for (const seed of SEEDS) {
    const g = await open(dist, seed, 'o1');
    try {
      if (!g.launched || g.launched.ok !== true) throw new Error('launch failed');
      await g.door.press({ device: 'keyboard', control: 'Enter', action: 'tap' });
      let n = 0, c = await g.door.control();
      while (!(c && c.movesFrank) && n < CONTROL_MAX_STEPS) { await g.door.tick({ steps: 1 }); n++; c = await g.door.control(); }
      const f = await frankOf(g);
      const onLanding = f.x >= LANDING.x0 && f.x <= LANDING.x1 && f.y >= LANDING.y0 && f.y <= LANDING.y1;
      const r = { seed, controlSteps: n, controlSeconds: +(n / STEPS_PER_SECOND).toFixed(2), control: !!(c && c.movesFrank), frank: { x: +f.x.toFixed(2), y: +f.y.toFixed(2), space: f.space }, onLanding, within20s: n <= 20 * STEPS_PER_SECOND, pageErrors: g.errors.length };
      r.pass = r.control && onLanding && g.errors.length === 0;
      per.push(r);
    } finally { await g.close(); }
  }
  report('A4-O1 control on the landing', SOURCE, per.every((r) => r.pass), per);
});
