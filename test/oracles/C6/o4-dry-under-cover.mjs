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
      for (const b of use) {
        const cx = (b.min[0] + b.max[0]) / 2, cy = (b.min[1] + b.max[1]) / 2, z0 = b.min[2], hx = (b.max[0] - b.min[0]) / 2, hy = (b.max[1] - b.min[1]) / 2;
        const eyeZ = z0 + Math.min(1.0, Math.max(0.3, b.max[2] - z0 - 0.3));
        const inside = [], control = [];
        for (let x = b.min[0] + SHELTER_EDGE_M; x <= b.max[0] - SHELTER_EDGE_M + 1e-6; x += 0.25) for (let y = b.min[1] + SHELTER_EDGE_M; y <= b.max[1] - SHELTER_EDGE_M + 1e-6; y += 0.25) inside.push([x, y, z0 + 0.02]);
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const eye = [cx + dx * (hx + 4), cy + dy * (hy + 4), eyeZ];
          if (overWater(eye)) { skippedWater.push(`${b.id} camera at ${eye[0].toFixed(1)}, ${eye[1].toFixed(1)}`); continue; }
          const ctl = [];
          for (let out = 1.0; out <= 3.0 + 1e-6; out += 0.25) for (let across = -1; across <= 1 + 1e-6; across += 0.125) {
            const p = dx ? [cx + dx * (hx + out), cy + across * hy, z0 + 0.02] : [cx + across * hx, cy + dy * (hy + out), z0 + 0.02];
            if (!overWater(p)) ctl.push(p);
          }
          cams.push({ box: b.id, v: { eye, look: [cx, cy, z0], fovDeg: 50 }, inside, control: ctl, under: false });
        }
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const eye = [cx + dx * (hx + EDGE_CAM), cy + dy * (hy + EDGE_CAM), eyeZ];
          if (overWater(eye)) continue;
          cams.push({ box: b.id, v: { eye, look: [cx - dx * hx * 0.5, cy - dy * hy * 0.5, z0], fovDeg: 70 }, inside, control: [], under: true });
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
      if (frames < FRAMES) misses.push(`${seed}: ${frames} frames under cover, under ${FRAMES} (${unseen} cameras saw no inside point)`);
      if (wetOver.length) misses.push(`${seed}: ${wetOver.length} wet readings more than ${SHELTER_EDGE_M} m inside a sheltered box (over ${SHELTER_SHARE} x ${w.wetness} + ${TOL}): ${wetOver.slice(0, 4).join('; ')}`);
      if (ctlMean === null || ctlMean < 0.8 * w.wetness) misses.push(`${seed}: the wetness view reads ${ctlMean === null ? 'nothing' : ctlMean.toFixed(3)} on the open street outside the boxes, under 0.8 of wetness ${w.wetness}`);
      if (!inN) misses.push(`${seed}: no inside point seen from under the cover, so the streak half could not be read`);
      if (inN && inLift / inN > STREAK_SHARE) misses.push(`${seed}: streaks inside the mask in ${inLift} of ${inN} readings (${((100 * inLift) / inN).toFixed(2)}%)`);
      if (!(ctlN && ctlLift / ctlN > STREAK_SHARE)) misses.push(`${seed}: no streak seen on the open street (${ctlLift} of ${ctlN}), so the rain is not drawn or cannot be seen here`);
      measured[seed] = { boxes: boxes.length, used: use.map((b) => b.id), cameras: cams.length, underCameras: cams.filter((c) => c.under).length, skippedOverWater: skippedWater, frames, controlPoints: ctlWet.length, wetOver: wetOver.length, controlWetness: ctlMean && +ctlMean.toFixed(3), insideStreak: inN ? +(inLift / inN).toFixed(4) : null, controlStreak: ctlN ? +(ctlLift / ctlN).toFixed(4) : null };
    } finally { await g.close(); }
  }
  report(NAME, SOURCE, misses.length === 0, { misses: misses.slice(0, 40), measured });
});
