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
// B2f (O11, B-224): the walls a man cannot walk through, handed over by buildMapTown as it draws them (the back
// yards' brick walls, render/maptown.js yard()): each a line from (ax, ay) to (bx, by) of the map's frame and half its
// drawn thickness, [ax, ay, bx, by, half]. Kept by the same cells as the ground, each wall in every cell within one
// cell of it, so a body near a cell's edge still meets it.
let WALLS = null;
export function setDrawnWalls(walls) {
  WALLS = new Map();
  for (const w of walls) {
    const x0 = Math.floor(Math.min(w[0], w[2]) / CELL) - 1, x1 = Math.floor(Math.max(w[0], w[2]) / CELL) + 1;
    const y0 = Math.floor(Math.min(w[1], w[3]) / CELL) - 1, y1 = Math.floor(Math.max(w[1], w[3]) / CELL) + 1;
    for (let a = x0; a <= x1; a++)
      for (let b = y0; b <= y1; b++) {
        const k = a * KEY + b;
        if (!WALLS.has(k)) WALLS.set(k, []);
        WALLS.get(k).push(w);
      }
  }
  return walls.length;
}
// how far a body of radius rad standing at (x, y) of the map reaches into the drawn walls: 0 when clear of them all
export function drawnWallDepth(x, y, rad) {
  const l = WALLS && WALLS.get(Math.floor(x / CELL) * KEY + Math.floor(y / CELL));
  if (!l) return 0;
  let deep = 0;
  for (const w of l) {
    const dx = w[2] - w[0], dy = w[3] - w[1], l2 = dx * dx + dy * dy || 1;
    const f = Math.max(0, Math.min(1, ((x - w[0]) * dx + (y - w[1]) * dy) / l2));
    deep = Math.max(deep, rad + w[4] - Math.hypot(x - w[0] - dx * f, y - w[1] - dy * f));
  }
  return deep;
}
// B4f (Finish 3): the squares of ground, THING_M a side, on which something is drawn standing (render/standing.js reads
// them off the town's own meshes when it is built): crates, bins, boards, parked cars, a wall's end. Kept in tiles.
export const THING_M = 0.1;
const TILE = 64;
let THINGS = new Map(); // tile key -> TILE by TILE squares, 1 where something stands
export function clearDrawnThings() {
  THINGS = new Map();
}
export function markDrawnThing(x, y) {
  const i = Math.floor(x / THING_M), j = Math.floor(y / THING_M), a = Math.floor(i / TILE), b = Math.floor(j / TILE), k = a * KEY + b;
  let t = THINGS.get(k);
  if (!t) THINGS.set(k, (t = new Uint8Array(TILE * TILE)));
  const at = (j - b * TILE) * TILE + (i - a * TILE);
  if (t[at]) return false;
  t[at] = 1;
  return true;
}
export function isDrawnThing(x, y) {
  const i = Math.floor(x / THING_M), j = Math.floor(y / THING_M), a = Math.floor(i / TILE), b = Math.floor(j / TILE), t = THINGS.get(a * KEY + b);
  return !!t && t[(j - b * TILE) * TILE + (i - a * TILE)] === 1;
}
// how far a body of radius rad standing at (x, y) of the map reaches into what is drawn standing there: 0 when clear
export function drawnThingDepth(x, y, rad) {
  const i0 = Math.floor((x - rad) / THING_M), i1 = Math.floor((x + rad) / THING_M), j0 = Math.floor((y - rad) / THING_M), j1 = Math.floor((y + rad) / THING_M);
  let best = rad * rad;
  for (let b = Math.floor(j0 / TILE); b <= Math.floor(j1 / TILE); b++)
    for (let a = Math.floor(i0 / TILE); a <= Math.floor(i1 / TILE); a++) {
      const t = THINGS.get(a * KEY + b);
      if (!t) continue;
      for (let j = Math.max(j0, b * TILE); j <= Math.min(j1, b * TILE + TILE - 1); j++) {
        const dy = Math.max(j * THING_M - y, 0, y - (j + 1) * THING_M);
        for (let i = Math.max(i0, a * TILE); i <= Math.min(i1, a * TILE + TILE - 1); i++) {
          if (!t[(j - b * TILE) * TILE + (i - a * TILE)]) continue;
          const dx = Math.max(i * THING_M - x, 0, x - (i + 1) * THING_M), d2 = dx * dx + dy * dy;
          if (d2 < best) best = d2;
        }
      }
    }
  return rad - Math.sqrt(best);
}
// is nothing drawn to stand on here (the town's drawing is up, and no ground of it lies under this place)?
export const noGroundAt = (x, y) => !!CELLS && drawnGroundAt(x, y, Infinity) === null;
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
// height or above, it pushes the wheel back, not up). The car's box is walked round just outside its edge; each
// point where the drawn ground stands over a tyre's radius above the plane of its four feet is a touch of a ledge,
// its face turned the way the ground falls away round that point (the ledge's own face, not the box's side, so a
// car meeting a ledge on the slant is stopped by it, not slid along into it). Writes up to hits.length touches
// ({ nx, nz } from the car into the ledge, the point px pz, a depth) and returns how many. Only where the ground is
// drawn (the yard); elsewhere none. The steps below are the walk's spacing, not a tuning: the box's edge every half
// metre or less, the ring round a touch a third of a metre out in eight directions.
const RING = Array.from({ length: 8 }, (_, i) => [Math.cos((i * Math.PI) / 4), Math.sin((i * Math.PI) / 4)]);
export function ledgeHits(v, box, hits) {
  if (!inYard() || !feetPlane(v, FEET)) return 0;
  const climb = v.p.tyreRadius;
  const high = (x, z) => {
    const g = drawnGroundAt(x, z, Infinity);
    return g !== null && g - feetPlaneAt(FEET, x, z) > climb;
  };
  let n = 0;
  for (const [ax, az, h, ox, oz, ho] of [
    [box.ux, box.uz, box.hu, box.vx, box.vz, box.hv],
    [-box.ux, -box.uz, box.hu, box.vx, box.vz, box.hv],
    [box.vx, box.vz, box.hv, box.ux, box.uz, box.hu],
    [-box.vx, -box.vz, box.hv, box.ux, box.uz, box.hu],
  ]) {
    const nAlong = Math.max(2, Math.ceil((2 * ho) / 0.5));
    for (let j = 0; j <= nAlong && n < hits.length; j++) {
      const t = -ho + (2 * ho * j) / nAlong;
      const qx = box.x + ax * (h + 0.02) + ox * t, qz = box.z + az * (h + 0.02) + oz * t;
      if (!high(qx, qz)) continue;
      // the ledge's face: the way the ground falls away round the touch (toward the low ring points)
      let mx = 0, mz = 0;
      for (const [cx, cz] of RING) if (!high(qx + cx * 0.33, qz + cz * 0.33)) { mx += cx; mz += cz; }
      let l = Math.hypot(mx, mz);
      if (l < 1e-6) { mx = box.x - qx; mz = box.z - qz; l = Math.hypot(mx, mz) || 1; }
      mx /= l; mz /= l;
      // only a face the car is against (the box on its low side); a touch whose face looks away is the box's own
      // overhang past a ledge already behind it
      if (mx * (box.x - qx) + mz * (box.z - qz) <= 0) continue;
      const H = hits[n++];
      H.nx = -mx; H.nz = -mz; H.px = qx; H.pz = qz; H.depth = 0.03;
    }
  }
  return n;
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
