// A4-O2 Frank walks from the ferry to Mickey's door by keys alone, along the street, and the door takes him in.
// Source: STAGE-1-PROMPT heading 5 A4 Finish "Frank walks from the ferry to Mickey's door by keys alone"; A4 Builds
// 1.1.1 (walk 1.6, run 5.5), FIT-G4 (Frank's run 5.5 m/s, holdall 5.3), 1.1.3 (Standard: "in or out of a door in under
// 2 s"; "Frank walks through without catching"), 1.6.8 (Standard: "A prompt names what is ahead and in view"), verb:use;
// S01 Must happen ("The prompt names the person or door ahead and in view"); BUILD-METHOD 4.5 point 5 (travel along the
// street, a door only to its own building); harness/whitelist.json d_qs_1 (Mickey's front door, x 125.125, y 9.15).
// Expected, each seed, stepped clock: the builder's driver test/drivers/S01/walk.mjs, from the title, through a door
// that passes keyboard presses only, returns without error and with no other device tried; over the walk (Frank read
// every 10 steps by the monitor channel) no 10-step move longer than 5.5 m/s x 1.1 allows (1.008 m), outside a harness
// restore; Frank never inside a building's outline (test/oracles/A4/buildings.json, from map.json) by more than 0.3 m
// while his space is not one of that building's rooms; at the end Frank within 2.5 m of d_qs_1 and a prompt on screen
// naming Mickey's; then E (tapped through the same door) puts him in one of Mickey's rooms within 120 steps (2 s);
// FAULTS empty and no page error throughout.
import { distOf, guarded, report } from '../A1/lib.mjs';
import { SEEDS, open, frankOf, walk, insideBy, BUILDINGS, MICKEYS_DOOR, MICKEYS_ROOMS, RUN_MPS, SPEED_SLACK, DOOR_MAX_STEPS, STEPS_PER_SECOND } from './a4lib.mjs';
const SOURCE = 'A4 Finish "Frank walks from the ferry to Mickey\'s door by keys alone"; 1.1.1; FIT-G4; 1.1.3 Standard; 1.6.8 Standard; S01 Must happen (prompts); 4.5 point 5; whitelist d_qs_1';
const EVERY = 10, INSET = 0.3;
await guarded('A4-O2 walk to Mickey\'s door', SOURCE, async () => {
  const dist = distOf(process.argv);
  const per = [];
  for (const seed of SEEDS) {
    const g = await open(dist, seed, 'o2');
    try {
      if (!g.launched || g.launched.ok !== true) throw new Error('launch failed');
      const w = await walk(g, seed, { every: EVERY });
      if (!w.driver) { per.push({ seed, pass: false, why: w.why }); continue; }
      const maxStep = RUN_MPS * SPEED_SLACK * EVERY / STEPS_PER_SECOND;
      let fastest = 0, fastAt = null, walls = [];
      for (let i = 1; i < w.samples.length; i++) {
        const a = w.samples[i - 1], b = w.samples[i];
        if (w.restoredAt.some((t) => t > a.t && t <= b.t)) continue;
        const d = Math.hypot(b.frank.x - a.frank.x, b.frank.y - a.frank.y);
        if (d > fastest) { fastest = d; fastAt = b.t; }
      }
      for (const s of w.samples) for (const bd of BUILDINGS) {
        if (bd.rooms.includes(s.frank.space)) continue;
        if (insideBy([s.frank.x, s.frank.y], bd.outline, INSET)) { walls.push({ t: s.t, building: bd.id, space: s.frank.space }); break; }
      }
      const f = await frankOf(g);
      const atDoor = Math.hypot(f.x - MICKEYS_DOOR.x, f.y - MICKEYS_DOOR.y);
      const sc = await g.door.screen();
      const prompts = (sc && sc.prompts) || [];
      const names = prompts.some((p) => /mickey/i.test(typeof p === 'string' ? p : JSON.stringify(p)));
      let inSteps = null;
      if (atDoor <= MICKEYS_DOOR.r) {
        await g.door.press({ device: 'keyboard', control: 'KeyE', action: 'tap' });
        for (let n = 1; n <= DOOR_MAX_STEPS; n++) { await g.door.tick({ steps: 1 }); const h = await frankOf(g); if (MICKEYS_ROOMS.includes(h.space)) { inSteps = n; break; } }
      }
      const faults = w.samples.reduce((m, s) => Math.max(m, s.faults), 0);
      const r = {
        seed, route: w.route, routeApplied: w.applied && w.applied.complete, returned: w.returned, error: w.error, refused: w.refused,
        steps: w.ticked, samples: w.samples.length, fastest10: +fastest.toFixed(3), maxStep10: +maxStep.toFixed(3), fastAt,
        walls: walls.slice(0, 5), wallCount: walls.length, end: { x: +f.x.toFixed(2), y: +f.y.toFixed(2), space: f.space }, atDoorM: +atDoor.toFixed(2),
        prompts: prompts.slice(0, 4), namesMickeys: names, inMickeysSteps: inSteps, faults, pageErrors: g.errors.length,
      };
      r.pass = !w.error && !w.refused.length && w.samples.length > 0 && fastest <= maxStep && !walls.length && atDoor <= MICKEYS_DOOR.r && names &&
        inSteps !== null && faults === 0 && g.errors.length === 0 && (!w.route || (w.applied && w.applied.complete));
      per.push(r);
    } finally { await g.close(); }
  }
  report('A4-O2 walk to Mickey\'s door', SOURCE, per.every((r) => r.pass), per);
});
