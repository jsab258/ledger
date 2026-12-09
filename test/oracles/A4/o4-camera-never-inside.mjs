// A4-O4 The camera never enters a wall, body or car over the walk to Mickey's door.
// Source: STAGE-1-PROMPT heading 5 A4 Finish "the camera never enters a wall, body or car"; A4 Builds 1.1.2 ("It never
// ends inside a wall, body, car, lamp post, shelter or van"; Standard ER-CAM-01, ER-CAM-02; Test "B soak with clip
// detector"); S01 Must happen ("the camera ... never shows the inside of a wall").
// Expected, each seed, stepped clock, the same walk as A4-O2 (the builder's driver, keys alone, the route if named),
// sampled every 10 steps: the game's camera (harness reads camera(), map frame) read at every sample; at none is it
// inside a solid mesh's box by more than 0.05 m on every side (harness reads boxes(): shown, unskinned meshes; boxes
// wider than 60 m are ground, water and sky and are skipped, and a box under 0.2 m thick is a surface, not a solid);
// at none is it within 0.35 m across, and below 1.9 m up, of Frank or any person the monitor channel reads (bodies are
// skinned, so they are read where the simulation puts them); at least 50 samples; the walk itself returned.
import { distOf, guarded, report } from '../A1/lib.mjs';
import { SEEDS, open, walk } from './a4lib.mjs';
const SOURCE = 'A4 Finish "the camera never enters a wall, body or car"; 1.1.2 (ER-CAM-01, ER-CAM-02); S01 Must happen (camera)';
const EVERY = 10, MARGIN = 0.05, GROUND_SPAN = 60, SURFACE = 0.2, BODY_R = 0.35, BODY_TOP = 1.9, MIN_SAMPLES = 50;
await guarded('A4-O4 camera never inside', SOURCE, async () => {
  const dist = distOf(process.argv);
  const per = [];
  for (const seed of SEEDS) {
    const g = await open(dist, seed, 'o4');
    try {
      if (!g.launched || g.launched.ok !== true) throw new Error('launch failed');
      // at each sample, in the page: the game's camera and the first solid box it is inside, read live (cars move)
      const extra = (gg) => gg.page.evaluate(([M, GS, SF]) => {
        const R = window.__ledgerReads, c = R.camera();
        if (!c || !c.ok) return { camera: c || null };
        const bx = R.boxes();
        const solids = (bx && bx.ok ? bx.boxes : []).filter((b) => b.span <= GS && b.top - b.z0 >= SF);
        const hit = solids.find((b) => c.x > b.x0 + M && c.x < b.x1 - M && c.y > b.y0 + M && c.y < b.y1 - M && c.z > b.z0 + M && c.z < b.top - M) || null;
        return { camera: { ok: true, x: c.x, y: c.y, z: c.z }, solids: solids.length, hit };
      }, [MARGIN, GROUND_SPAN, SURFACE]);
      const w = await walk(g, seed, { every: EVERY, extra });
      if (!w.driver) { per.push({ seed, pass: false, why: w.why }); continue; }
      let unread = 0, minSolids = Infinity;
      const inWall = [], inBody = [];
      for (const s of w.samples) {
        const c = s.extra && s.extra.camera;
        if (!c || !c.ok) { unread++; continue; }
        minSolids = Math.min(minSolids, s.extra.solids);
        if (s.extra.hit) inWall.push({ t: s.t, cam: c, box: s.extra.hit });
        for (const p of [s.frank, ...s.people]) {
          if (Math.hypot(c.x - p.x, c.y - p.y) < BODY_R && c.z < BODY_TOP) { inBody.push({ t: s.t, cam: c, at: { x: p.x, y: p.y } }); break; }
        }
      }
      const solids = { length: minSolids === Infinity ? 0 : minSolids };
      const r = { seed, route: w.route, returned: w.returned, error: w.error, samples: w.samples.length, unread, solids: solids.length, inWall: inWall.slice(0, 3), inWallCount: inWall.length, inBody: inBody.slice(0, 3), inBodyCount: inBody.length, pageErrors: g.errors.length };
      r.pass = !w.error && w.samples.length >= MIN_SAMPLES && unread === 0 && solids.length > 0 && !inWall.length && !inBody.length && g.errors.length === 0;
      per.push(r);
    } finally { await g.close(); }
  }
  report('A4-O4 camera never inside', SOURCE, per.every((r) => r.pass), per);
});
