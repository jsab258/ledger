// B4 builder's probe: the ladder driver's climb under route R, as O5 plays it (the same mark, 120 steps replayed), and
// then what the fight's own record says after the reload: his blows, Frank's, and what became of them.
//   node test/builder/b4_route_r_ladder.mjs DIST SEED
import { openGame } from '../oracles/A1/lib.mjs';
import { perturb, pickMark } from '../../harness/perturb.mjs';
import * as ladder from '../drivers/lab-fight/ladder.mjs';
const [dist, seedS] = process.argv.slice(2), seed = Number(seedS), mark = pickMark(seed, 60, 600);
const g = await openGame(dist, { seed, log: `/tmp/b4_route_r_ladder-${seed}.jsonl` });
try {
  const w = perturb(g.door, { route: 'R', mark, replay: 120 });
  await ladder.start(w.door, { seed });
  await ladder.default(w.door, { seed });
  await g.door.tick({ steps: 30 });
  console.log(JSON.stringify({ seed, mark, applied: w.applied() }));
  console.log(JSON.stringify(await g.page.evaluate(() => {
    const L = window.LEDGER, F = L.F;
    return { on: F.on, rung: F.rung, st: F.st, stam: F.stam, struck: F.struck, deeds: Object.values(L.G.ev).map((e) => e.kind).slice(-8), tele: (F.tele || []).filter((e) => /input|hit_start|hit_contact|miss|block|dodge|knock|ko|stagger/.test(e.ev)).slice(-24).map((e) => [Math.round(e.t * 1000) / 1000, e.ev, e.actor, e.action || null, e.target || null].filter((x) => x !== null).join(' ')) };
  }), null, 1));
} finally { await g.close(); }
