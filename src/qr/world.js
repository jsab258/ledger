// The driving study's car (Quay Run, round 3) in LEDGER's town. The study's vehicle.js asks its world for the road
// under each tyre; this file answers for the Hook: level ground (the prototype's town is flat), tarmac in the streets
// and setts on the quay, and the weather's one wetness value (6.11.3: grip = 1 - 0.31 x wetness). The study's
// Vehicle reads env.wet as its wet-road shape switch (0 dry, 1 wet); env.wetness is the one wetness value itself,
// which cab.js's tyre-grip factor and the drive log read.
import { G } from '../state.js';

export const SURF = { TARMAC: 0, PAVEMENT: 1, COBBLE: 2 };
export const env = { wet: 0, wetness: 0, tod: 1 };
// PC2 fix 1 (17 Dec): in the Driving yard the cab rides on the ground the game draws. buildMapTown hands over every
// upward face of the meshes it marks as ground (setDrawnGround), in the map's frame (x east, y north, z up), once,
// when the town is built; each wheel then asks for the highest drawn face under it, so slopes, kerbs, the yard's
// blend into the land and the setts are felt as they are seen. Outside the yard (the story's own frame) the ground
// stays level, as before. The study's vehicle asks slopeZ(z) for the side slope just after asking y(x, z) under the
// same wheel, so slopeZ answers for the last x asked.
const CELL = 2,
  KEY = 100003;
let CELLS = null; // cell key -> Float64Array of faces, 9 numbers each (x, y, z three times; z up)
let lastX = 0,
  refY = Infinity; // the highest a face may stand and still count as under the car (the car's own height plus a reach)
export function setDrawnGround(faces) {
  const lists = new Map();
  for (const t of faces) {
    const x0 = Math.floor(Math.min(t[0], t[3], t[6]) / CELL), x1 = Math.floor(Math.max(t[0], t[3], t[6]) / CELL);
    const y0 = Math.floor(Math.min(t[1], t[4], t[7]) / CELL), y1 = Math.floor(Math.max(t[1], t[4], t[7]) / CELL);
    if ((x1 - x0 + 1) * (y1 - y0 + 1) > 4000) continue; // a face over a whole district: the far backdrop, never driven on
    for (let a = x0; a <= x1; a++)
      for (let b = y0; b <= y1; b++) {
        const k = a * KEY + b;
        let l = lists.get(k);
        if (!l) lists.set(k, (l = []));
        l.push(t);
      }
  }
  CELLS = new Map();
  for (const [k, l] of lists) {
    const f = new Float64Array(l.length * 9);
    l.forEach((t, i) => f.set(t.slice(0, 9), i * 9));
    CELLS.set(k, f);
  }
  return CELLS.size;
}
// the cab tells the ground how high it is before it steps, so a face over its roof is never taken for the road
export function setGroundReach(y) {
  refY = y;
}
// the drawn ground's height at (x, y) of the map: the highest face at or below refY, or null where nothing is drawn
export function drawnGroundAt(x, y, below = refY) {
  const f = CELLS && CELLS.get(Math.floor(x / CELL) * KEY + Math.floor(y / CELL));
  if (!f) return null;
  let best = null;
  for (let i = 0; i < f.length; i += 9) {
    const ax = f[i], ay = f[i + 1], bx = f[i + 3], by = f[i + 4], cx = f[i + 6], cy = f[i + 7];
    const d = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);
    if (Math.abs(d) < 1e-12) continue;
    const l1 = ((by - cy) * (x - cx) + (cx - bx) * (y - cy)) / d,
      l2 = ((cy - ay) * (x - cx) + (ax - cx) * (y - cy)) / d,
      l3 = 1 - l1 - l2;
    if (l1 < -1e-9 || l2 < -1e-9 || l3 < -1e-9) continue;
    const z = l1 * f[i + 2] + l2 * f[i + 5] + l3 * f[i + 8];
    if (z > below) continue;
    if (best === null || z > best) best = z;
  }
  return best;
}
// B2f (B-217): the plane through a car's four tyre feet (least squares; height y over x and z in the study's frame,
// the map's in the yard): y = my + a (x - mx) + b (z - mz). Each foot is the tyre's centre, suspension and all, less
// its radius, plus its squash. With `drawn`, a foot is also lifted onto the highest drawn face under the tyre's
// width (a tyre half on a kerb is on the kerb), within a tyre's radius of where it rides: the drawn wheels are as
// wide as the tyres, where the study's wheel reads one line down its middle. False when nothing is drawn there or
// the feet stand in a line.
export const FEET = { a: 0, b: 0, mx: 0, my: 0, mz: 0, n: 0 };
const _fy = [0, 0, 0, 0, 0, 0, 0, 0];
export function feetPlane(v, out = FEET, drawn = false) {
  const ws = v.wheels, k = ws.length, p = v.p, R = v.R;
  if (!k || k > _fy.length) return false;
  let mx = 0, my = 0, mz = 0;
  for (let i = 0; i < k; i++) {
    const W = ws[i];
    let y = W.cy - p.tyreRadius + W.defl;
    if (drawn && CELLS)
      for (const s of [-0.5, 0.5]) {
        const g = drawnGroundAt(W.cx + R[0] * s * p.tyreWidth, W.cz + R[2] * s * p.tyreWidth, y + p.tyreRadius);
        if (g !== null && g > y) y = g;
      }
    _fy[i] = y;
    mx += W.cx; my += y; mz += W.cz;
  }
  mx /= k; my /= k; mz /= k;
  let sxx = 0, sxz = 0, szz = 0, sxy = 0, szy = 0;
  for (let i = 0; i < k; i++) {
    const dx = ws[i].cx - mx, dz = ws[i].cz - mz, dy = _fy[i] - my;
    sxx += dx * dx; sxz += dx * dz; szz += dz * dz; sxy += dx * dy; szy += dz * dy;
  }
  const det = sxx * szz - sxz * sxz;
  if (!(Math.abs(det) > 1e-9)) return false;
  out.a = (sxy * szz - szy * sxz) / det;
  out.b = (szy * sxx - sxy * sxz) / det;
  out.mx = mx; out.my = my; out.mz = mz; out.n = k;
  return true;
}
export const feetPlaneAt = (P, x, z) => P.my + P.a * (x - P.mx) + P.b * (z - P.mz);
// B2f (B-218): a drawn step of the ground taller than a tyre's radius is a wall to a car, as a building's is: a tyre
// rolls up an edge lower than its own radius and never one higher (where the edge meets the tyre at its axle's
// height or above, it pushes the wheel back, not up). The car's box is walked round just outside its edge; where
// the drawn ground there stands over a tyre's radius above the plane of its four feet, that side has met a ledge.
// Writes the contact into hit (n 0 or 1, the outward normal nx nz, the point px pz and how far the ledge reaches in)
// for the deepest such side. Only where the ground is drawn (the yard); elsewhere nothing.
const LEDGE_IN = [0.04, 0.12, 0.25, 0.45];
export function ledgeHit(v, box, hit) {
  hit.n = 0;
  if (!inYard() || !feetPlane(v, FEET)) return 0;
  const climb = v.p.tyreRadius;
  const high = (x, z) => {
    const g = drawnGroundAt(x, z, Infinity);
    return g !== null && g - feetPlaneAt(FEET, x, z) > climb;
  };
  let best = 0;
  // each side: its outward axis (along u, the car's right, or v, its nose) and its half length along the other
  for (const [ax, az, h, ox, oz, ho] of [
    [box.ux, box.uz, box.hu, box.vx, box.vz, box.hv],
    [-box.ux, -box.uz, box.hu, box.vx, box.vz, box.hv],
    [box.vx, box.vz, box.hv, box.ux, box.uz, box.hu],
    [-box.vx, -box.vz, box.hv, box.ux, box.uz, box.hu],
  ]) {
    const nAlong = Math.max(2, Math.ceil((2 * ho) / 0.5));
    for (let j = 0; j <= nAlong; j++) {
      const t = -ho + (2 * ho * j) / nAlong;
      const ex = box.x + ax * h + ox * t, ez = box.z + az * h + oz * t;
      if (!high(ex + ax * 0.02, ez + az * 0.02)) continue;
      // how far in from the edge the ledge's top still stands over the climb
      let d = 0.02;
      for (const q of LEDGE_IN) if (high(ex - ax * q, ez - az * q)) d = q + 0.02;
      if (d > best) {
        best = d;
        hit.n = 1; hit.nx = ax; hit.nz = az; hit.px = ex; hit.pz = ez; hit.depth = d;
      }
    }
  }
  return hit.n;
}
const inYard = () => !!(G.lab && G.lab.drive && CELLS);
export const groundY = (x, z) => {
  lastX = x;
  if (!inYard()) return 0;
  const g = drawnGroundAt(x, z);
  return g === null ? 0 : g;
};
export const baseY = groundY;
// the slope along z (north) of the drawn ground under the wheel asked last: rise over run across 0.5 m
export const hillSlope = (z) => {
  if (!inYard()) return 0;
  const x = lastX,
    a = drawnGroundAt(x, z - 0.25),
    b = drawnGroundAt(x, z + 0.25);
  lastX = x;
  return a === null || b === null ? 0 : (b - a) / 0.5;
};
// The Driving yard is the open asphalt hardstanding (data/labs.json drive_yard.yard): tarmac under every tyre.
export const surfaceType = (x, z) => (G.lab && G.lab.drive ? SURF.TARMAC : z > 41.5 && z < 62 ? SURF.COBBLE : SURF.TARMAC);
export const puddleAt = () => 0;
// called once a step by the cab: the one wetness value (6.11.3, light-weather.json weather.wet_road) is the road's
// grip input; the study's wet-shape switch follows it (any wetness above zero uses the wet tyre shape)
export function weatherNow() {
  const w = G.weather && Number.isFinite(G.weather.wet) ? G.weather.wet : 0;
  env.wetness = w;
  env.wet = w > 0 ? 1 : 0;
}
