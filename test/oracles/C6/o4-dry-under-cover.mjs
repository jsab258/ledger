// C6-O4 Nothing wet over 0.3 m under an awning, and no rain falls there.
// Source: STAGE-1-PROMPT 5 C6 Finish "nothing wet over 0.3 m under an awning"; 5.12.1 Dry under awnings ("Every awning,
// shop blind, canopy, porch, bay roof, deep doorway recess and car underside carries a sheltered box in the kit or map
// data"; "Inside the box, the patch's wetness is multiplied by 0.12"; "a soft edge of 0.3 m") and its S line ("100
// frames under an awning in full rain show no wet pixel more than 0.3 m inside the mask's edge"); 5.12.4 ("Drops are
// removed in the vertex shader under cover (5.12.1's dry mask)"; S line "100 frames under an awning in full rain show no
// streak inside the mask"); data/map.json shelters (the roofed ones: shelter_landing, shelter_bus_qs).
// Expected, each seed, in play by day, full rain (wet({weather: 'rain', wetness: 1, puddles: 1})): wet().sheltered lists
// boxes in map frame ({id, kind, min: [x, y, z], max: [x, y, z]}); a box's footprint holds each roofed map shelter's
// point. For those boxes, a fixed camera 1.0 m above the box's floor (lower than its roof), 4 m out from each of its four
// sides, looks at the floor's centre; 100 frames a seed shared among them, one logic step apart. Ground points on the
// floor 0.3 m or more inside the box's edge (a 0.25 m grid) and control points 1.5 m outside each side are projected
// through the fixed camera. In each frame wet({view: 'wetness'}) draws each pixel's applied wetness as grey (README):
// every inside point reads at most 0.12 of the street's wetness plus 0.03; the control points read at least 0.8 of it
// on the mean (the view draws the street's wetness). In the picture itself (view off) a streak is a point's display
// luminance more than 0.06 over its lowest over the frames from that camera: inside points so lit in at most 0.2% of
// readings, control points in more (the rain is drawn and seen).
// Amended 10 Dec 2026 (hb-20261210-1700-verify, the builder's flag B-135 of C6 slice 1): the sources ask for no wet
// pixel more than 0.3 m inside the mask's edge and no streak inside the mask; the opening's views assumed an open
// awning on flat ground seen from four sides, which the landing shelter (panels on three sides, at the quay's edge) is
// not. So: a camera whose eye stands over map.json's water is not used (it reads the quay's wall in front of the floor);
// each outside camera reads only control points on its own side (a strip of ground 1 to 3 m out across the box's
// width, between it and the box, never behind the box's panels), and none over water; the streak half inside is read from cameras 0.2 m outside each side (none over water), at the
// same height, looking at the floor: 5.12.4's drops fade in from 0.7 to 2.6 m, so the 0.2 m of open air in front of such
// a camera draws no drop and every drop seen on an inside point is inside the mask, while drops falling in the open in
// front of a shelter (which 5.12.4 draws) no longer count (a camera under the roof itself sees too little: inside 0.7 m); control streaks are read from the outside cameras as before; each camera waits 270 steps after it is placed
// (C5-O3's settle), since an unsettled eye stepped six inside points down after ten frames and read as streaks. Thresholds unchanged.
// Amended 10 Dec 2026 again (hb-20261210-1951-verify, the builder's flag B-139 of C6 slice 2): the sources ask for no
// wet pixel on the floor under the roof; the bus shelter of Quay Street stands on a pavement that rises about 0.28 m under
// its roof, so points on one level plane at the box's lowest height lay under the real ground and their rays met open
// pavement uphill. So: each inside point stands on the first solid surface a ray straight down from just under the roof
// meets in LEDGER.scene (the box's own pieces left out), each control point on the first
// such surface under 3 m over the roof, and each camera 1.0 m over the ground under its eye (the 0.2 m cameras over the
// box's centre floor); a camera whose eye stands inside a built plot of data/map.json (not the shelter's own) is not used,
// as one over water is not, and no control point inside one is read. A floor point no ray finds keeps the level plane and
// is counted (measured.floorMissed); over a quarter of them missed is a miss. Thresholds unchanged, the control streak's
// "more than 0.2%" included.
// Planted faults (calibration): the mask's share 1 (no shelter); a box 1 m short of its roof; streaks kept under cover (not
// caught at the 10 Dec amendment: the streak half inside is a guard only; README "O4 amended").
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { distOf, SEEDS, guarded, report, REPO, openInPlay, wetRead, wetSet, OWED, view, projectMap, grab, pick, luma, fresh, SHELTER_SHARE, SHELTER_EDGE_M } from './c6lib.mjs';
const NAME = 'C6-O4 nothing wet over 0.3 m under an awning, no rain there';
const SOURCE = 'STAGE-1-PROMPT 5 C6 Finish; 5.12.1 Dry under awnings and S line (100 frames); 5.12.4 (drops removed under cover; S line); data/map.json shelters';
const MAP = JSON.parse(readFileSync(join(REPO, 'data', 'map.json'), 'utf8'));
const ROOFED = MAP.shelters.filter((s) => ['shelter', 'bus_shelter'].includes(s.kind));
const EDGE_CAM = 0.2, SETTLE = 270, FRAMES = 100, TOL = 0.03, STREAK = 0.06, STREAK_SHARE = 0.002;
const inPoly = (pt, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < ((xj - xi) * (pt[1] - yi)) / (yj - yi) + xi) c = !c; } return c; };
const inBuilding = (pt) => (MAP.plots || []).some((p) => p.building && p.use !== 'shelter' && Array.isArray(p.outline) && inPoly(pt, p.outline));
// the first solid surface straight down from height top (map frame, z up) at each [x, y]; null where none within 12 m
const floorOf = (page, pts, top, skip = null) => page.evaluate(([pts, top, skip]) => {
  const L = window.LEDGER, T = L.THREE, rc = new T.Raycaster(); L.scene.updateMatrixWorld(true);
  const down = new T.Vector3(0, -1, 0); // the map town is drawn at world (x, z, -y): the scene's own shift is undone by the town's (the frame view() and projectMap() use)
  const solid = []; L.scene.traverseVisible((o) => { if (o.isMesh && !o.isSprite && o.material && !Array.isArray(o.material) && !o.material.transparent && o.material.isMeshBasicMaterial !== true && o.material.isShaderMaterial !== true && !(skip && o.parent && o.parent.name === skip)) solid.push(o); });
  return pts.map(([x, y]) => { rc.set(new T.Vector3(x, top, -y), down); rc.far = 12; const h = rc.intersectObjects(solid, false)[0]; return h ? h.point.y : null; });
}, [pts, top, skip]);
const overWater = (pt) => (MAP.water || []).some((w) => Array.isArray(w.poly) && inPoly(pt, w.poly));
await guarded(NAME, SOURCE, async () => {
  const dist = distOf(process.argv);
  const misses = [], measured = {};
  for (const seed of SEEDS) {
    const g = await openInPlay(dist, seed, 'o4');
    try {
      if ((await wetRead(g.page)) === null) { misses.push(`${seed}: ${OWED}`); continue; }
      await wetSet(g.page, { weather: 'rain', wetness: 1, puddles: 1, view: null });
      await g.door.tick({ steps: 30 });
      const w = await wetRead(g.page);
      const boxes = (w.sheltered || []).filter((b) => Array.isArray(b.min) && Array.isArray(b.max));
      const use = [];
      for (const s of ROOFED) {
        const b = boxes.find((b) => s.x >= b.min[0] && s.x <= b.max[0] && s.y >= b.min[1] && s.y <= b.max[1]);
        if (!b) misses.push(`${seed}: no sheltered box holds ${s.id} (${s.x}, ${s.y})`); else if (!use.includes(b)) use.push(b);
      }
      if (!use.length) { measured[seed] = { boxes: boxes.length }; continue; }
      const cams = [], skippedWater = [];
      let floorN = 0, floorMissed = 0;
      for (const b of use) {
        const cx = (b.min[0] + b.max[0]) / 2, cy = (b.min[1] + b.max[1]) / 2, z0 = b.min[2], hx = (b.max[0] - b.min[0]) / 2, hy = (b.max[1] - b.min[1]) / 2;
        const eyeZ = z0 + Math.min(1.0, Math.max(0.3, b.max[2] - z0 - 0.3));
        const inside = [], control = [];
        for (let x = b.min[0] + SHELTER_EDGE_M; x <= b.max[0] - SHELTER_EDGE_M + 1e-6; x += 0.25) for (let y = b.min[1] + SHELTER_EDGE_M; y <= b.max[1] - SHELTER_EDGE_M + 1e-6; y += 0.25) inside.push([x, y, z0 + 0.02]);
        (await floorOf(g.page, inside, b.max[2] - 0.05, b.id)).forEach((h, k) => { floorN++; if (h == null) floorMissed++; else inside[k][2] = h + 0.02; });
        const zc = (await floorOf(g.page, [[cx, cy]], b.max[2] - 0.05, b.id))[0] ?? z0;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const eye = [cx + dx * (hx + 4), cy + dy * (hy + 4), eyeZ];
          if (overWater(eye)) { skippedWater.push(`${b.id} camera at ${eye[0].toFixed(1)}, ${eye[1].toFixed(1)}`); continue; }
          if (inBuilding(eye)) { skippedWater.push(`${b.id} camera at ${eye[0].toFixed(1)}, ${eye[1].toFixed(1)} (inside a built plot)`); continue; }
          eye[2] = ((await floorOf(g.page, [[eye[0], eye[1]]], b.max[2] + 3))[0] ?? z0) + 1.0;
          const ctl = [];
          for (let out = 1.0; out <= 3.0 + 1e-6; out += 0.25) for (let across = -1; across <= 1 + 1e-6; across += 0.125) {
            const p = dx ? [cx + dx * (hx + out), cy + across * hy, z0 + 0.02] : [cx + across * hx, cy + dy * (hy + out), z0 + 0.02];
            if (!overWater(p) && !inBuilding(p)) ctl.push(p);
          }
          (await floorOf(g.page, ctl, b.max[2] + 3)).forEach((h, k) => { if (h != null) ctl[k][2] = h + 0.02; });
          cams.push({ box: b.id, v: { eye, look: [cx, cy, zc], fovDeg: 50 }, inside, control: ctl, under: false });
        }
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const eye = [cx + dx * (hx + EDGE_CAM), cy + dy * (hy + EDGE_CAM), eyeZ];
          if (overWater(eye) || inBuilding(eye)) continue;
          eye[2] = zc + Math.min(1.0, Math.max(0.3, b.max[2] - zc - 0.3));
          cams.push({ box: b.id, v: { eye, look: [cx - dx * hx * 0.5, cy - dy * hy * 0.5, zc], fovDeg: 70 }, inside, control: [], under: true });
        }
      }
      const per = Math.ceil(FRAMES / cams.length);
      let frames = 0, wetOver = [], ctlWet = [], inLift = 0, inN = 0, ctlLift = 0, ctlN = 0, unseen = 0;
      for (const c of cams) {
        await view(g, c.v); await g.door.tick({ steps: SETTLE }); // the eye's adaptation settles after each camera move (C5-O3's 270 steps)
        const ip = c.inside.map((p) => projectMap(c.v, p)), cp = c.control.map((p) => projectMap(c.v, p));
        const iv = ip.filter(Boolean), cv = cp.filter(Boolean);
        if (!iv.length) { unseen++; continue; }
        const seriesI = iv.map(() => []), seriesC = cv.map(() => []);
        for (let f = 0; f < per; f++) {
          await wetSet(g.page, { view: 'wetness' }); await fresh(g, 1);
          await grab(g.page, { flatOk: true });
          const wi = (await pick(g.page, iv)).map((p) => p[0] / 255), wc = (await pick(g.page, cv)).map((p) => p[0] / 255);
          wi.forEach((v, k) => { if (v > SHELTER_SHARE * w.wetness + TOL) wetOver.push(`${c.box} frame ${frames} point ${k}: ${v.toFixed(3)}`); });
          ctlWet.push(...wc);
          await wetSet(g.page, { view: null }); await fresh(g, 1);
          await grab(g.page);
          (await pick(g.page, iv)).forEach((p, k) => seriesI[k].push(luma(p)));
          (await pick(g.page, cv)).forEach((p, k) => seriesC[k].push(luma(p)));
          frames++;
        }
        if (c.under) for (const s of seriesI) { const lo = Math.min(...s); for (const v of s) { inN++; if (v - lo > STREAK) inLift++; } }
        for (const s of seriesC) { const lo = Math.min(...s); for (const v of s) { ctlN++; if (v - lo > STREAK) ctlLift++; } }
      }
      await g.page.evaluate(() => window.__ledgerReads.view(null));
      const ctlMean = ctlWet.length ? ctlWet.reduce((a, b) => a + b, 0) / ctlWet.length : null;
      if (floorN && floorMissed / floorN > 0.25) misses.push(`${seed}: no floor found under ${floorMissed} of ${floorN} inside points`);
      if (frames < FRAMES) misses.push(`${seed}: ${frames} frames under cover, under ${FRAMES} (${unseen} cameras saw no inside point)`);
      if (wetOver.length) misses.push(`${seed}: ${wetOver.length} wet readings more than ${SHELTER_EDGE_M} m inside a sheltered box (over ${SHELTER_SHARE} x ${w.wetness} + ${TOL}): ${wetOver.slice(0, 4).join('; ')}`);
      if (ctlMean === null || ctlMean < 0.8 * w.wetness) misses.push(`${seed}: the wetness view reads ${ctlMean === null ? 'nothing' : ctlMean.toFixed(3)} on the open street outside the boxes, under 0.8 of wetness ${w.wetness}`);
      if (!inN) misses.push(`${seed}: no inside point seen from under the cover, so the streak half could not be read`);
      if (inN && inLift / inN > STREAK_SHARE) misses.push(`${seed}: streaks inside the mask in ${inLift} of ${inN} readings (${((100 * inLift) / inN).toFixed(2)}%)`);
      if (!(ctlN && ctlLift / ctlN > STREAK_SHARE)) misses.push(`${seed}: no streak seen on the open street (${ctlLift} of ${ctlN}), so the rain is not drawn or cannot be seen here`);
      measured[seed] = { boxes: boxes.length, used: use.map((b) => b.id), cameras: cams.length, underCameras: cams.filter((c) => c.under).length, skippedOverWater: skippedWater, floorPoints: floorN, floorMissed, frames, controlPoints: ctlWet.length, wetOver: wetOver.length, controlWetness: ctlMean && +ctlMean.toFixed(3), insideStreak: inN ? +(inLift / inN).toFixed(4) : null, controlStreak: ctlN ? +(ctlLift / ctlN).toFixed(4) : null };
    } finally { await g.close(); }
  }
  report(NAME, SOURCE, misses.length === 0, { misses: misses.slice(0, 40), measured });
});
