// C5-O4 No black frame in any S01 place, under the new look (regression guard at the opening; see README).
// Source: STAGE-1-PROMPT 5 C5 Finish "no black frame in any S01 place"; harness/keyframe-rubric.json (black_level 24,
// near_black_max 0.9; count.rule on the stepped clock); A4a's O4 measure (a4alib picture), reused.
// Expected, each seed, on the stepped clock:
//   - at every fixed stand of A4a's s01-places.json (the landing, Quay Street from the quay, Mickey's front and yard,
//     inside Mickey's office), in play: near-black share at or under near_black_max;
//   - over the frozen S01 walk driver from New game to Mickey's door (a picture every 60 steps at the game's own
//     camera, the ferry shot included) and the use key into the office with 300 ticks there (a picture every 30):
//     the same.
// Planted faults (calibration): the picture cleared to black; one stand inside a black box.
import { distOf, SEEDS, guarded, report, openInPlay, openGame, standAt, PLACES, RUBRIC, shot, watchedDoor, WALK, LOGS, routedDoor } from './c5lib.mjs';
import { join } from 'node:path';
const NAME = 'C5-O4 no black frame in any S01 place';
const SOURCE = 'STAGE-1-PROMPT 5 C5 Finish (no black frame in any S01 place); harness/keyframe-rubric.json; A4a-O4';
const MAX = RUBRIC.thresholds.near_black_max;
await guarded(NAME, SOURCE, async () => {
  const dist = distOf(process.argv);
  const misses = [], measured = {}, routes = {};
  const walk = (await import(WALK)).default;
  for (const seed of SEEDS) {
    const reads = [];
    const look = async (page, where) => {
      const p = await shot(page);
      reads.push({ where, nearBlack: p.nearBlack });
      if (p.nearBlack > MAX) misses.push(`${seed} ${where}: near black ${p.nearBlack}, over ${MAX}`);
    };
    let g = await openInPlay(dist, seed, 'o4s');
    try { for (const st of PLACES.stands) { await standAt(g, st); await look(g.page, `stand ${st.id}`); } } finally { await g.close(); }
    g = await openGame(dist, { seed, log: join(LOGS, `o4w-${seed}.jsonl`) });
    try {
      if (!g.launched || g.launched.ok !== true) throw new Error('launch failed');
      const rt = await routedDoor(g, seed);
      await walk(watchedDoor(rt.door, 60, (t) => look(g.page, `walk ${t}`)), { seed });
      if (rt.route) routes[seed] = { route: rt.route, applied: rt.applied() };
      await g.door.press({ device: 'keyboard', control: 'KeyE', action: 'tap' });
      for (let i = 0; i < 10; i++) { await g.door.tick({ steps: 30 }); await look(g.page, `office ${(i + 1) * 30}`); }
    } finally { await g.close(); }
    measured[seed] = { pictures: reads.length, worst: reads.length ? Math.max(...reads.map((r) => r.nearBlack)) : null, stands: reads.slice(0, PLACES.stands.length).map((r) => r.nearBlack) };
  }
  report(NAME, SOURCE, misses.length === 0, { misses: misses.slice(0, 40), measured, routes });
});
