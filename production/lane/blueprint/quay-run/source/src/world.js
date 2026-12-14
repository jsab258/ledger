// The town as data: streets, blocks, ground height, surfaces, puddles, colliders and street furniture.
// Pure logic so the physics tests can run it in Node. x = east, z = south, y = up. Harbour to the south.
import { clamp, clamp01, smoothstep, fbm, rng } from './util.js';

export const RW = 3.3;            // road half width, kerb to kerb 6.6 m
export const PW = 2.3;            // pavement width
export const KERB = 0.125;        // kerb height
export const LANE = 1.65;         // lane centre offset from the centre line
export const SX = [-66, 0, 66];   // centre lines of the north-south streets
export const SZ = { quay: 60, fore: 0, back: -60, top: -180 };
export const QUAY_Z0 = SZ.quay + RW, QUAY_EDGE = 75.0;
export const HILL_Z0 = -70, HILL_LEN = 100, HILL_H = 14;
export const BOUNDS = { x0: -84, x1: 84, z0: -204, z1: 96 };

export function hillY(z) { const t = clamp01((HILL_Z0 - z) / HILL_LEN); return HILL_H * t * t * (3 - 2 * t); }
export function hillSlope(z) { const t = (HILL_Z0 - z) / HILL_LEN; return t <= 0 || t >= 1 ? 0 : -HILL_H * 6 * t * (1 - t) / HILL_LEN; }

// Pavement and building blocks. Everything that is not a block is carriageway or quay.
export const blocks = [
  { id: 'SW', x0: -62.7, x1: -3.3, z0: 3.3, z1: 56.7, r: 4.5, inner: true },
  { id: 'SE', x0: 3.3, x1: 62.7, z0: 3.3, z1: 56.7, r: 4.5, inner: true },
  { id: 'NW', x0: -62.7, x1: -3.3, z0: -56.7, z1: -3.3, r: 4.5, inner: true },
  { id: 'NE', x0: 3.3, x1: 62.7, z0: -56.7, z1: -3.3, r: 4.5, inner: true },
  { id: 'HILL', x0: 3.3, x1: 62.7, z0: -176.7, z1: -63.3, r: 4.5, inner: true },
  { id: 'WEST', x0: -150, x1: -69.3, z0: -260, z1: 120, r: 0 },
  { id: 'NWEST', x0: -150, x1: -3.3, z0: -260, z1: -63.3, r: 4.5 },
  { id: 'EAST', x0: 69.3, x1: 150, z0: -260, z1: 120, r: 0 },
  { id: 'NORTH', x0: -150, x1: 150, z0: -260, z1: -183.3, r: 0 },
];
for (const b of blocks) { b.cx = (b.x0 + b.x1) / 2; b.cz = (b.z0 + b.z1) / 2; b.hx = (b.x1 - b.x0) / 2; b.hz = (b.z1 - b.z0) / 2; }

// Signed distance to the nearest block edge: negative on pavement, positive on the road.
export function sdBlocks(x, z) {
  let best = 1e9;
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const ax = Math.abs(x - b.cx) - b.hx, az = Math.abs(z - b.cz) - b.hz;
    if (ax > best || az > best) continue;
    const qx = ax + b.r, qz = az + b.r;
    const d = Math.hypot(qx > 0 ? qx : 0, qz > 0 ? qz : 0) + Math.min(qx > qz ? qx : qz, 0) - b.r;
    if (d < best) best = d;
  }
  return best;
}

// Sharp local features: sunk trench reinstatements, a pothole or two and the mini-roundabout dome.
export const trenches = [
  { x: -1.65, z: 31, hx: 1.6, hz: 0.45, d: 0.014 }, { x: 34, z: 1.65, hx: 0.5, hz: 1.6, d: 0.012 },
  { x: -66, z: -22, hx: 3.2, hz: 0.4, d: 0.016 }, { x: 0, z: -98, hx: 3.2, hz: 0.5, d: 0.014 },
  { x: 66, z: 24, hx: 3.2, hz: 0.4, d: 0.012 }, { x: -41, z: -60, hx: 0.45, hz: 3.2, d: 0.015 },
  { x: 22, z: 60, hx: 0.45, hz: 3.2, d: 0.013 }, { x: 66, z: -131, hx: 3.2, hz: 0.5, d: 0.015 },
  { x: 38, z: -180, hx: 0.5, hz: 3.2, d: 0.012 }, { x: -20, z: 61.4, hx: 2.0, hz: 0.6, d: 0.012 },
];
export const potholes = [{ x: -64.4, z: 37, r: 0.42, d: 0.035 }, { x: 47, z: -58.4, r: 0.38, d: 0.03 }, { x: 1.7, z: -150, r: 0.4, d: 0.03 }, { x: 27, z: 68.5, r: 0.5, d: 0.03 }];
export const ROUNDABOUT = { x: 0, z: 0, r: 1.55, h: 0.065 };
export const ZEBRA = { x: -33, z: SZ.fore, w: 2.8 };

function undulation(x, z) {
  return 0.012 * Math.sin(0.19 * x + 1.1) * Math.sin(0.23 * z + 0.5) + 0.007 * Math.sin(0.47 * x - 0.31 * z + 2.0) + 0.004 * Math.sin(0.9 * x + 0.2) * Math.sin(1.1 * z + 1.7);
}
function features(x, z) {
  let y = 0;
  for (let i = 0; i < trenches.length; i++) {
    const t = trenches[i], dx = Math.abs(x - t.x) - t.hx, dz = Math.abs(z - t.z) - t.hz;
    if (dx < 0 && dz < 0) { const e = Math.min(-dx, -dz); y -= t.d * (e > 0.03 ? 1 : e / 0.03); }
  }
  for (let i = 0; i < potholes.length; i++) {
    const p = potholes[i], dx = x - p.x, dz = z - p.z, d2 = dx * dx + dz * dz;
    if (d2 < p.r * p.r) { const u = 1 - Math.sqrt(d2) / p.r; y -= p.d * (u > 0.3 ? 1 : u / 0.3); }
  }
  const rx = x - ROUNDABOUT.x, rz = z - ROUNDABOUT.z, rd2 = rx * rx + rz * rz;
  if (rd2 < ROUNDABOUT.r * ROUNDABOUT.r) { const c = Math.cos(0.5 * Math.PI * Math.sqrt(rd2) / ROUNDABOUT.r); y += ROUNDABOUT.h * c * c; }
  return y;
}
const TWO_PI = Math.PI * 2;
function cobble(x, z) {
  // Granite setts laid in rows: about 5 mm of relief at a 14 x 20 cm pitch.
  const row = Math.floor(z / 0.2), ox = (row & 1) * 0.07;
  return 0.0045 * (Math.cos(TWO_PI * (x + ox) / 0.14) * 0.6 + 0.4) * (0.5 + 0.5 * Math.cos(TWO_PI * z / 0.2)) - 0.002;
}

// Height of the drivable surface, including kerbs, cobbles and small road defects.
export function groundY(x, z) {
  let y = hillY(z) + undulation(x, z);
  const sd = sdBlocks(x, z);
  if (sd < 0) return y + KERB * (sd < -0.05 ? 1 : -sd / 0.05);
  if (z > QUAY_Z0 && z < QUAY_EDGE + 0.6) return y + cobble(x, z) + features(x, z);
  return y + features(x, z);
}
// Smooth version without kerbs or defects (used for chassis contact and placing props).
export function baseY(x, z) { return hillY(z) + undulation(x, z); }

export const SURF = { TARMAC: 0, PAVEMENT: 1, COBBLE: 2 };
export function surfaceType(x, z) {
  if (sdBlocks(x, z) < 0) return SURF.PAVEMENT;
  if (z > QUAY_Z0) return SURF.COBBLE;
  return SURF.TARMAC;
}

// ---- Puddles: one low-resolution map shared by the physics and the road shader.
export const PUD = { res: 0.5, x0: BOUNDS.x0, z0: BOUNDS.z0, w: 336, h: 600, data: null };
export function buildPuddles() {
  const { w, h, res, x0, z0 } = PUD, data = new Float32Array(w * h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const x = x0 + (i + 0.5) * res, z = z0 + (j + 0.5) * res;
    const sd = sdBlocks(x, z);
    let v = 0;
    if (sd > 0) {
      v = fbm(x * 0.085 + 31.7, z * 0.085 + 7.3, 4);
      v += 0.2 * (1 - smoothstep(0.15, 1.5, sd));            // water sits in the gutters
      v -= undulation(x, z) * 5;                              // and in the dips
      v -= Math.abs(hillSlope(z)) * 2.2;                      // and runs off the hill
      for (const p of potholes) if (Math.hypot(x - p.x, z - p.z) < p.r + 0.3) v += 0.4;
      if (z > QUAY_Z0) v += 0.03;
      if (z > QUAY_EDGE - 0.6) v = 0;
    }
    data[j * w + i] = clamp01(v);
  }
  PUD.data = data;
  return PUD;
}
export function puddleRaw(x, z) {
  const d = PUD.data; if (!d) return 0;
  const fx = (x - PUD.x0) / PUD.res - 0.5, fz = (z - PUD.z0) / PUD.res - 0.5;
  const ix = Math.floor(fx), iz = Math.floor(fz);
  if (ix < 0 || iz < 0 || ix >= PUD.w - 1 || iz >= PUD.h - 1) return 0;
  const tx = fx - ix, tz = fz - iz, o = iz * PUD.w + ix;
  return (d[o] * (1 - tx) + d[o + 1] * tx) * (1 - tz) + (d[o + PUD.w] * (1 - tx) + d[o + PUD.w + 1] * tx) * tz;
}
// Weather: 0 dry, 1 wet (light rain), 2 heavy rain. The threshold decides how much standing water there is.
export const env = { wet: 1, tod: 1 };
export const PUD_TH = [9, 0.62, 0.54];
export function puddleAt(x, z) {
  const th = PUD_TH[env.wet]; if (th > 1) return 0;
  const v = puddleRaw(x, z); return v <= th ? 0 : v >= th + 0.07 ? 1 : (v - th) / 0.07;
}

// ---- Static colliders (2D footprints with a height) and a grid to find them quickly.
export const colliders = [];
const addBox = (x0, x1, z0, z1, h, kind) => { const c = { t: 0, x0, x1, z0, z1, h, kind, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, hx: (x1 - x0) / 2, hz: (z1 - z0) / 2 }; colliders.push(c); return c; };
const addCircle = (x, z, r, h, kind) => { const c = { t: 1, x, z, r, h, kind, x0: x - r, x1: x + r, z0: z - r, z1: z + r }; colliders.push(c); return c; };

// Building masses: each block inset by the pavement.
for (const b of blocks) addBox(b.x0 + PW, b.x1 - PW, b.z0 + PW, b.z1 - PW, 9, 'wall');
// Quay edge: a low stone coping with chain between the bollards.
addBox(-69.3, 69.3, QUAY_EDGE - 0.28, QUAY_EDGE + 0.4, 0.6, 'chain');
export const bollards = [];
for (let i = 0; i <= 18; i++) { const x = -67.5 + i * 7.5; bollards.push({ x, z: QUAY_EDGE - 0.55 }); addCircle(x, QUAY_EDGE - 0.55, 0.21, 0.8, 'bollard'); }
// A few cast-iron bollards guarding pavement corners at the roundabout and by the shops.
export const cornerBollards = [];
for (const [x, z] of [[-5.15, -5.15], [5.15, -5.15], [-5.15, 5.15], [5.15, 5.15]]) { cornerBollards.push({ x, z }); addCircle(x, z, 0.11, 0.95, 'bollard'); }

// Street lamps: kerb side of the pavement, arm reaching over the road.
export const lamps = [];
function lamp(x, z, ax, az) { const y = baseY(x, z) + KERB; lamps.push({ x, z, y, ax, az, hx: x + ax * 1.35, hz: z + az * 1.35, hy: y + 7.1 }); addCircle(x, z, 0.09, 7, 'lamp'); }
{
  const ns = (cx, zs, start) => zs.forEach((z, i) => { const s = (i + start) % 2 ? 1 : -1; lamp(cx + s * (RW + 0.45), z, -s, 0); });
  ns(SX[0], [-45, -15, 15, 45], 0); ns(SX[1], [-45, -15, 15, 45], 1); ns(SX[2], [-45, -15, 15, 45], 0);
  ns(SX[1], [-78, -106, -134, -162], 0); ns(SX[2], [-78, -106, -134, -162], 1);
  const ew = (cz, xs, start, oneSide) => xs.forEach((x, i) => { const s = oneSide || ((i + start) % 2 ? 1 : -1); lamp(x, cz + s * (RW + 0.45), 0, -s); });
  ew(SZ.fore, [-51, -19, 19, 51], 0); ew(SZ.back, [-51, -21, 21, 51], 1); ew(SZ.top, [20, 46], 0);
  ew(SZ.quay, [-50, -17, 17, 50], 0, -1);
  for (const x of [-56, -18.5, 18.5, 56]) { const z = QUAY_EDGE - 1.5; const y = baseY(x, z); lamps.push({ x, z, y, ax: 0, az: -1, hx: x, hz: z - 1.2, hy: y + 6.4, quay: true }); addCircle(x, z, 0.1, 6, 'lamp'); }
}

// Belisha beacons at the zebra crossing.
export const beacons = [];
for (const s of [-1, 1]) { const x = ZEBRA.x + s * 2.0, z = ZEBRA.z + s * (RW + 0.4); beacons.push({ x, z, y: baseY(x, z) + KERB }); addCircle(x, z, 0.06, 2.4, 'post'); }

// Traffic lights at the crossroads of Back Street and Hill Road (round three). One pole per approach, on the
// near-side pavement beside the stop line; each pole carries two heads back to back, so the pole across the junction
// serves as the far-side light. from: the arm the approach comes from (E, J, G or I); dx, dz: its direction of travel.
export const signals = [];
{
  const hx = SX[1], hz = SZ.back, stop = RW + 0.55;
  for (const [from, dx, dz] of [['E', 0, -1], ['J', 0, 1], ['G', 1, 0], ['I', -1, 0]]) {
    // The stop line is `stop` short of the centre. The pole stands a little before it, level with the building line:
    // any nearer the junction it would be round the corner of the building from the drivers it is for.
    const back = RW + PW - 0.35, lx = dz, lz = -dx, sx = hx - dx * back, sz = hz - dz * back;
    let off = RW; while (off < RW + 8 && sdBlocks(sx + lx * off, sz + lz * off) > -0.5) off += 0.05;   // out past the kerb, half a metre onto the pavement
    const x = sx + lx * off, z = sz + lz * off;
    signals.push({ from, x, z, y: baseY(x, z) + KERB, dx, dz, stopX: hx - dx * stop, stopZ: hz - dz * stop }); addCircle(x, z, 0.07, 3.4, 'post');
  }
}

// Things on the quay to drive around or into: stacked fish crates and a pair of bins.
export const crates = [];
{
  const r = rng(7);
  for (const [x, z, n] of [[-44, 71.2, 3], [-8, 72.0, 2], [31, 71.5, 3], [61, 70.4, 2]]) for (let i = 0; i < n; i++) {
    const cx = x + i * 1.35 + (r() - 0.5) * 0.15, cz = z + (r() - 0.5) * 0.3, s = 0.55, h = 0.45 + Math.floor(r() * 3) * 0.32;
    crates.push({ x: cx, z: cz, s, h, rot: (r() - 0.5) * 0.2 });
  }
}

const CELL = 12, GX0 = -96, GZ0 = -216, GW = 16, GH = 27;
const grid = new Array(GW * GH); for (let i = 0; i < grid.length; i++) grid[i] = [];
colliders.forEach((c, id) => {
  c.id = id;
  const i0 = clamp(Math.floor((c.x0 - GX0) / CELL), 0, GW - 1), i1 = clamp(Math.floor((c.x1 - GX0) / CELL), 0, GW - 1);
  const j0 = clamp(Math.floor((c.z0 - GZ0) / CELL), 0, GH - 1), j1 = clamp(Math.floor((c.z1 - GZ0) / CELL), 0, GH - 1);
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) grid[j * GW + i].push(c);
});
let stamp = 0; const seen = new Int32Array(colliders.length);
// Calls fn(collider) once for every collider near the box x0..x1, z0..z1.
export function queryColliders(x0, x1, z0, z1, fn) {
  stamp++;
  const i0 = clamp(Math.floor((x0 - GX0) / CELL), 0, GW - 1), i1 = clamp(Math.floor((x1 - GX0) / CELL), 0, GW - 1);
  const j0 = clamp(Math.floor((z0 - GZ0) / CELL), 0, GH - 1), j1 = clamp(Math.floor((z1 - GZ0) / CELL), 0, GH - 1);
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const cell = grid[j * GW + i];
    for (let k = 0; k < cell.length; k++) { const c = cell[k]; if (seen[c.id] === stamp) continue; seen[c.id] = stamp; if (c.x1 < x0 || c.x0 > x1 || c.z1 < z0 || c.z0 > z1) continue; fn(c); }
  }
}
// Segment against the tall colliders: true if a wall is in the way (camera and reflections use this).
export function blockedLine(ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az;
  for (let i = 0; i < blocks.length; i++) {
    const c = colliders[i];
    let t0 = 0, t1 = 1;
    if (Math.abs(dx) < 1e-9) { if (ax < c.x0 || ax > c.x1) continue; } else { let a = (c.x0 - ax) / dx, b = (c.x1 - ax) / dx; if (a > b) { const t = a; a = b; b = t; } if (a > t0) t0 = a; if (b < t1) t1 = b; if (t0 > t1) continue; }
    if (Math.abs(dz) < 1e-9) { if (az < c.z0 || az > c.z1) continue; } else { let a = (c.z0 - az) / dz, b = (c.z1 - az) / dz; if (a > b) { const t = a; a = b; b = t; } if (a > t0) t0 = a; if (b < t1) t1 = b; if (t0 > t1) continue; }
    return t0;
  }
  return -1;
}

// Surface grip relative to dry tarmac, by weather. Index: [weather][surface].
export const START = { x: -LANE, z: 38, heading: Math.PI }; // on Market Street heading north toward the roundabout
