// C6 builder's probe (not an oracle): C6-O4's own reading, on the true floor. O4 lays its inside and control points
// on one level plane at the box's lowest height; the bus shelter of Quay Street stands on a pavement that falls about
// 0.08 a metre, so a ray to a point on that plane lands on the real ground up to metres from it (decision line B-136).
// This probe is O4's code with three changes: each point's height is the first solid thing a ray straight down from
// under the roof meets in LEDGER.scene, the shelter's own pieces left out (the pavement, not the perch: a camera level
// with the perch's top reads past it); an outside camera stands 1.0 m over the ground
// under its own eye; and a camera whose eye is inside a building's plot is not used (the map's plots with a building),
// as one over water is not. Thresholds as O4's. It also counts the wet readings by camera; with a third argument
// 'level' it reads O4's own level floor and cameras instead, so the oracle's readings can be counted by camera too.
//   node test/builder/c6_o4_true_floor.mjs DIST [seed] [level]
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { distOf, SEEDS, guarded, report, REPO, openInPlay, wetRead, wetSet, OWED, view, projectMap, grab, pick, luma, fresh, SHELTER_SHARE, SHELTER_EDGE_M } from '../oracles/C6/c6lib.mjs';
const NAME = 'C6 builder probe: O4 on the true floor';
const SOURCE = 'STAGE-1-PROMPT 5 C6 Finish; 5.12.1 Dry under awnings and S line (100 frames); 5.12.4 (drops removed under cover; S line); data/map.json shelters';
const MAP = JSON.parse(readFileSync(join(REPO, 'data', 'map.json'), 'utf8'));
const ROOFED = MAP.shelters.filter((s) => ['shelter', 'bus_shelter'].includes(s.kind));
const EDGE_CAM = 0.2, SETTLE = 270, FRAMES = 100, TOL = 0.03, STREAK = 0.06, STREAK_SHARE = 0.002;
const inPoly = (pt, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < ((xj - xi) * (pt[1] - yi)) / (yj - yi) + xi) c = !c; } return c; };
const overWater = (pt) => (MAP.water || []).some((w) => Array.isArray(w.poly) && inPoly(pt, w.poly));
const inBuilding = (pt) => (MAP.plots || []).some((p) => p.building && p.use !== 'shelter' && Array.isArray(p.outline) && inPoly(pt, p.outline));
await guarded(NAME, SOURCE, async () => {
  const dist = distOf(process.argv);
  const only = Number(process.argv[3]) || null, LEVEL = process.argv[4] === 'level'; // level: O4's own level floor and cameras, for its count by camera
  const floorOf = (page, pts, top, skip = null) => page.evaluate(([pts, top, skip]) => { const L = window.LEDGER, T = L.THREE, rc = new T.Raycaster(); L.scene.updateMatrixWorld(true); const down = new T.Vector3(0, -1, 0);
    const solid = []; L.scene.traverseVisible((o) => { if (o.isMesh && !o.isSprite && o.material && !Array.isArray(o.material) && !o.material.transparent && o.material.isMeshBasicMaterial !== true && o.material.isShaderMaterial !== true && !(skip && o.parent && o.parent.name === skip)) solid.push(o); });
    return pts.map(([x, y]) => { rc.set(new T.Vector3(x, top, -y), down); rc.far = 12; const h = rc.intersectObjects(solid, false)[0]; return h ? h.point.y : null; }); }, [pts, top, skip]);
  const misses = [], measured = {};
  for (const seed of SEEDS.filter((s) => !only || s === only)) {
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
        if (!LEVEL) (await floorOf(g.page, inside, b.max[2] - 0.05, b.id)).forEach((h, k) => { if (h != null) inside[k][2] = h + 0.02; });
        const zc = LEVEL ? z0 : (await floorOf(g.page, [[cx, cy]], b.max[2] - 0.05, b.id))[0] ?? z0;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const eye = [cx + dx * (hx + 4), cy + dy * (hy + 4), eyeZ];
          if (overWater(eye)) { skippedWater.push(`${b.id} camera at ${eye[0].toFixed(1)}, ${eye[1].toFixed(1)}`); continue; }
          if (!LEVEL && inBuilding(eye)) { skippedWater.push(`${b.id} camera at ${eye[0].toFixed(1)}, ${eye[1].toFixed(1)} (inside a building)`); continue; }
          if (!LEVEL) eye[2] = ((await floorOf(g.page, [[eye[0], eye[1]]], b.max[2] + 3))[0] ?? z0) + 1.0;
          const ctl = [];
          for (let out = 1.0; out <= 3.0 + 1e-6; out += 0.25) for (let across = -1; across <= 1 + 1e-6; across += 0.125) {
            const p = dx ? [cx + dx * (hx + out), cy + across * hy, z0 + 0.02] : [cx + across * hx, cy + dy * (hy + out), z0 + 0.02];
            if (!overWater(p) && (LEVEL || !inBuilding(p))) ctl.push(p);
          }
          if (!LEVEL) (await floorOf(g.page, ctl, b.max[2] + 3)).forEach((h, k) => { if (h != null) ctl[k][2] = h + 0.02; });
          cams.push({ box: b.id, v: { eye, look: [cx, cy, zc], fovDeg: 50 }, inside, control: ctl, under: false });
        }
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const eye = [cx + dx * (hx + EDGE_CAM), cy + dy * (hy + EDGE_CAM), eyeZ];
          if (overWater(eye) || (!LEVEL && inBuilding(eye))) continue;
          if (!LEVEL) eye[2] = zc + Math.min(1.0, Math.max(0.3, b.max[2] - zc - 0.3));
          cams.push({ box: b.id, v: { eye, look: [cx - dx * hx * 0.5, cy - dy * hy * 0.5, zc], fovDeg: 70 }, inside, control: [], under: true });
        }
      }
      const per = Math.ceil(FRAMES / cams.length);
      const byCam = {}, streakByCam = {};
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
          wi.forEach((v, k) => { if (v > SHELTER_SHARE * w.wetness + TOL) { wetOver.push(`${c.box} frame ${frames} point ${k}: ${v.toFixed(3)}`); const key = `${c.box} from ${c.v.eye.map((e) => e.toFixed(1)).join(', ')}${c.under ? ' (0.2 m off)' : ''}`; byCam[key] = (byCam[key] || 0) + 1; } });
          ctlWet.push(...wc);
          await wetSet(g.page, { view: null }); await fresh(g, 1);
          await grab(g.page);
          (await pick(g.page, iv)).forEach((p, k) => seriesI[k].push(luma(p)));
          (await pick(g.page, cv)).forEach((p, k) => seriesC[k].push(luma(p)));
          frames++;
        }
        if (c.under) for (const s of seriesI) { const lo = Math.min(...s); for (const v of s) { inN++; if (v - lo > STREAK) inLift++; } }
        { let n = 0, lift = 0; for (const s of seriesC) { const lo = Math.min(...s); for (const v of s) { ctlN++; n++; if (v - lo > STREAK) { ctlLift++; lift++; } } }
          if (n) streakByCam[`${c.box} from ${c.v.eye.map((e) => e.toFixed(1)).join(', ')}`] = `${lift} of ${n}`; }
      }
      await g.page.evaluate(() => window.__ledgerReads.view(null));
      const ctlMean = ctlWet.length ? ctlWet.reduce((a, b) => a + b, 0) / ctlWet.length : null;
      if (frames < FRAMES) misses.push(`${seed}: ${frames} frames under cover, under ${FRAMES} (${unseen} cameras saw no inside point)`);
      if (wetOver.length) misses.push(`${seed}: ${wetOver.length} wet readings more than ${SHELTER_EDGE_M} m inside a sheltered box (over ${SHELTER_SHARE} x ${w.wetness} + ${TOL}): ${wetOver.slice(0, 4).join('; ')}`);
      if (ctlMean === null || ctlMean < 0.8 * w.wetness) misses.push(`${seed}: the wetness view reads ${ctlMean === null ? 'nothing' : ctlMean.toFixed(3)} on the open street outside the boxes, under 0.8 of wetness ${w.wetness}`);
      if (!inN) misses.push(`${seed}: no inside point seen from under the cover, so the streak half could not be read`);
      if (inN && inLift / inN > STREAK_SHARE) misses.push(`${seed}: streaks inside the mask in ${inLift} of ${inN} readings (${((100 * inLift) / inN).toFixed(2)}%)`);
      if (!(ctlN && ctlLift / ctlN > STREAK_SHARE)) misses.push(`${seed}: no streak seen on the open street (${ctlLift} of ${ctlN}), so the rain is not drawn or cannot be seen here`);
      measured[seed] = { boxes: boxes.length, used: use.map((b) => b.id), cameras: cams.length, underCameras: cams.filter((c) => c.under).length, skippedOverWater: skippedWater, frames, controlPoints: ctlWet.length, wetOver: wetOver.length, wetOverByCamera: byCam, controlStreakByCamera: streakByCam, controlWetness: ctlMean && +ctlMean.toFixed(3), insideStreak: inN ? +(inLift / inN).toFixed(4) : null, controlStreak: ctlN ? +(ctlLift / ctlN).toFixed(4) : null };
    } finally { await g.close(); }
  }
  report(NAME, SOURCE, misses.length === 0, { misses: misses.slice(0, 40), measured });
});
