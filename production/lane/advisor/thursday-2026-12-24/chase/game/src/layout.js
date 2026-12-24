import { FLOOR_Y } from './evening/places.js';
// The town as numbers. No three.js here: physics, people, camera and tests all read this file.
// Metres, +X east, +Y up, +Z south. yaw turns about +Y, front = (sin yaw, 0, cos yaw).
// Streets: ALBION STREET z=-28 (y 2.4), QUAY STREET z=+28 (y 0), CHAPEL HILL x=-100, CUSTOM HOUSE HILL x=+100,
// BACK LANE z=0 (y about 1.35), Mickey's yard x -88..-50, z 35.5..70.

export const SURF = { ROAD: 0, PAVING: 1, SETTS: 2, CONCRETE: 3, GRAVEL: 4, GRASS: 5 };

// ---------------------------------------------------------------- measures
export const DIM = {
  X: 100, Z: 28, HALF: 4.5, KERB: 0.11, KERB_W: 0.05, CROWN: 0.06, PAVE: 2.2, PAVE_S: 3.0, FRONT: 6.7, RAD: 5.5,
  FALL: 0.02, LANE: 2.2, HI: 2.4, CHAMFER: 2.3, WATER: -2.3,
  gate: { x: -68, half: 4 }, yard: { x0: -88, x1: -50, z0: 35.5, z1: 70 }
};
const { X, Z, HALF, KERB, KERB_W, CROWN, PAVE, PAVE_S, RAD, LANE } = DIM;

// ---------------------------------------------------------------- ground
// Street level (gutter line): 0 for z >= 20, 2.4 for z <= -20, at most 7.5 % between, round crests 8 m long.
export function streetH(z) {
  const s = 20 - z;
  if (s <= 0) return 0;
  if (s >= 40) return 2.4;
  if (s < 8) return 0.075 * s * s / 16;
  if (s > 32) { const e = 40 - s; return 2.4 - 0.075 * e * e / 16; }
  return 0.075 * (s - 4);
}
const sm = (a, b, v) => { const t = (v - a) / (b - a); return t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t); };

// Signed distance to the nearest kerb line: below 0 on the carriageway, above 0 on the pavement and behind it.
export function kerbDist(x, z) {
  const ax = x < 0 ? -x : x, az = z < 0 ? -z : z;
  const far = az - (Z + HALF);
  const qz = az - (Z - HALF - RAD), rz = qz > 0 ? qz : 0;
  let qx = ax - (X - HALF - RAD), rx = qx > 0 ? qx : 0, m = qx > qz ? qx : qz;
  const block = RAD - (Math.sqrt(rx * rx + rz * rz) + (m < 0 ? m : 0));
  qx = (X + HALF + RAD) - ax; rx = qx > 0 ? qx : 0; m = qx > qz ? qx : qz;
  const flank = RAD - (Math.sqrt(rx * rx + rz * rz) + (m < 0 ? m : 0));
  return far > block ? (far > flank ? far : flank) : (block > flank ? block : flank);
}

// Hollows where the rain stands: x, z, half length in x, half length in z, depth. (world.js puts the puddles in the same hollows.)
export const DIPS = [
  // Albion Street
  [-71, -24.1, 4.4, 0.8, .024], [-46.5, -31.9, 5.2, 0.85, .027], [-30, -26.9, 3.4, 0.5, .014], [-9, -24.1, 5.6, 0.85, .028], [18, -31.9, 4.2, 0.8, .024],
  [37, -29.0, 3.1, 0.55, .014], [58, -31.9, 5.0, 0.85, .026], [83, -24.2, 3.8, 0.8, .024], [-97, -30.4, 2.9, 0.7, .018], [98, -27, 2.8, 0.7, .016], [-112, -31.8, 4.4, .85, .026], [107, -24.2, 3.4, .8, .022],
  // Quay Street
  [-84, 31.9, 5.4, 0.85, .029], [-68, 30.4, 3.6, 0.6, .016], [-52, 24.1, 4.6, 0.8, .025], [-33, 29.0, 3.8, 0.55, .015], [-14, 31.9, 6.0, 0.85, .030], [6, 24.1, 4.0, 0.8, .024],
  [24, 27.0, 3.0, 0.5, .013], [41, 31.9, 5.6, 0.9, .030], [63, 24.1, 4.8, 0.85, .026], [79, 30.4, 3.4, 0.6, .015], [96, 31.8, 4.4, 0.9, .027], [-101, 29.0, 3.4, 0.7, .017], [109, 27.0, 3.6, 0.7, .017], [-111, 25, 3.4, 0.8, .02],
  // foot of the hills
  [-103.7, 16.5, 0.8, 2.6, .020], [96.4, 17.2, 0.8, 2.4, .020],
  // back lane
  [-78, 0.1, 2.4, 0.9, .024], [-55, -0.3, 1.8, 1.0, .022], [-37, 0.2, 2.8, 0.8, .026], [-12, 0, 2.0, 1.0, .022], [15, 0.2, 2.9, 0.9, .026], [39, -0.2, 1.9, 0.9, .022], [66, 0.1, 2.6, 0.9, .026],
  // the yard
  [-75.5, 44.2, 2.7, 1.7, .042], [-66.8, 40.2, 1.9, 1.3, .034], [-64.8, 49.2, 1.5, 1.9, .036], [-79.6, 54.8, 2.1, 2.5, .040], [-73.6, 59.2, 1.6, 0.9, .026], [-82, 40.6, 2.4, 1.4, .036], [-62.9, 61.6, 1.4, 1.2, .030]
];
const CELL = 8, NX = 32, NZ = 24, OX = -128, OZ = -48; // bucket grid over the hollows
const buckets = Array.from({ length: NX * NZ }, () => []);
for (const d of DIPS) {
  const x0 = Math.floor((d[0] - d[2] - OX) / CELL), x1 = Math.floor((d[0] + d[2] - OX) / CELL), z0 = Math.floor((d[1] - d[3] - OZ) / CELL), z1 = Math.floor((d[1] + d[3] - OZ) / CELL);
  for (let i = x0; i <= x1; i++) for (let j = z0; j <= z1; j++) if (i >= 0 && j >= 0 && i < NX && j < NZ) buckets[j * NX + i].push(d);
}
export function dip(x, z) {
  const i = Math.floor((x - OX) / CELL), j = Math.floor((z - OZ) / CELL);
  if (i < 0 || j < 0 || i >= NX || j >= NZ) return 0;
  const b = buckets[j * NX + i]; let v = 0;
  for (let k = 0; k < b.length; k++) { const d = b[k], a = (x - d[0]) / d[2], c = (z - d[1]) / d[3], r = 1 - a * a - c * c; if (r > 0) v += d[4] * r * r; }
  return v;
}
// Gravel laid over the worst of the yard: x, z, half lengths.
export const GRAVEL = [[-82.5, 62.5, 5.4, 6.0], [-60.4, 65.6, 7.5, 4.4], [-84.4, 47, 3.4, 5.0]];
const inGravel = (x, z) => { for (let i = 0; i < GRAVEL.length; i++) { const g = GRAVEL[i], a = (x - g[0]) / g[2], b = (z - g[1]) / g[3]; if (a * a + b * b < 1) return true; } return false; };

/** Mickey's floor lies level, one step over the pavement; the ground under it stays what it was (bare) */
export function height(x, z) { if (z > 34.86 && z < 41.4 && x > -59.4 && x < -50) { if (z >= 35.08) return FLOOR_Y; if (x > -53.76 && x < -52.64) { const b = bare(x, z); return b + (FLOOR_Y - b) * sm(34.86, 34.95, z); } } return bare(x, z); }
export function bare(x, z) {
  const d = kerbDist(x, z), ax = x < 0 ? -x : x, az = z < 0 ? -z : z;
  let y = streetH(z) + 0.007 * Math.sin(0.62 * x + 1.1 * Math.sin(0.21 * z)) + 0.005 * Math.sin(0.93 * x - 0.41 * z + 2) + 0.004 * Math.sin(0.37 * z + 0.17 * x);
  if (d <= 0) { const u = d < -HALF ? 0 : (HALF + d) / HALF; return y + CROWN * (1 - u * u) - dip(x, z); }
  const south = z > 28, W = south ? PAVE_S : PAVE, top = KERB + DIM.FALL * W;
  const drop = south ? 1 - sm(DIM.gate.half, DIM.gate.half + 1, Math.abs(x - DIM.gate.x)) : (ax < X && az < 4) ? 1 - sm(LANE, LANE + 1.3, az) : 0;
  const k = KERB + (0.025 - KERB) * drop;
  if (d < KERB_W) return y + k * sm(0, KERB_W, d) - dip(x, z);
  const f = d < W ? (d - KERB_W) / (W - KERB_W) : 1;
  let v = k + (top - k) * f;
  if (ax < X && az < 4 && d > PAVE) { // back lane: level across, dished to a gutter in the middle
    const w = 1 - sm(86.5, 93.3, ax), l = 1 - sm(2.7, 4, az);
    y += (1.2 - streetH(z)) * w * l;
    if (az < LANE) { const e = az / LANE; v -= 0.05 * (1 - e * e) * w; }
  }
  return y + v - dip(x, z);
}
export function surface(x, z) {
  const d = kerbDist(x, z), ax = x < 0 ? -x : x, az = z < 0 ? -z : z;
  if (d < 0) return SURF.ROAD;
  if (ax < X && az < LANE + 0.02) return SURF.SETTS;
  if (z > 28) {
    if (d < PAVE_S) return Math.abs(x - DIM.gate.x) < DIM.gate.half ? SURF.CONCRETE : SURF.PAVING;
    if (x > DIM.yard.x0 && x < DIM.yard.x1 && z < DIM.yard.z1) return inGravel(x, z) ? SURF.GRAVEL : SURF.CONCRETE;
    return SURF.CONCRETE;
  }
  if (d <= PAVE + 1.4) return SURF.PAVING;
  return SURF.GRASS;
}
const E = 0.012;
export function ground(x, z, out) {
  const h = height(x, z);
  let nx = (height(x - E, z) - height(x + E, z)) / (2 * E), nz = (height(x, z - E) - height(x, z + E)) / (2 * E);
  const l = 1 / Math.sqrt(nx * nx + 1 + nz * nz);
  out.h = h; out.nx = nx * l; out.ny = l; out.nz = nz * l; out.s = surface(x, z);
  return out;
}

// ---------------------------------------------------------------- things that never move
export const STATICS = [];
let nid = 0;
const B = (name, x0, x1, z0, z1, y0, y1, mat) => { const o = { id: 's' + nid++, kind: 'box', x: (x0 + x1) / 2, z: (z0 + z1) / 2, hx: (x1 - x0) / 2, hz: (z1 - z0) / 2, yaw: 0, y0, h: y1 - y0, mat, name }; STATICS.push(o); return o; };
const R = (name, x, z, hx, hz, yaw, h, mat, lift = 0) => { const o = { id: 's' + nid++, kind: 'box', x, z, hx, hz, yaw, y0: height(x, z) + lift - (lift ? 0 : 0.05), h: h + (lift ? 0 : 0.05), mat, name }; STATICS.push(o); return o; };
const P = (name, x, z, r, h, mat) => { const o = { id: 's' + nid++, kind: 'post', x, z, r, y0: height(x, z), h, mat, name }; STATICS.push(o); return o; };
// The cut corner of a corner house: its outer face runs from (cx, cz + sz*c) to (cx + sx*c, cz), sx/sz point INTO the block.
const CH = DIM.CHAMFER;
const cutCorner = (name, cx, cz, sx, sz, y0, y1, mat) => {
  const mx = cx + sx * CH / 2, mz = cz + sz * CH / 2, r = Math.SQRT1_2, hz = 0.9;
  STATICS.push({ id: 's' + nid++, kind: 'box', x: mx + sx * hz * r, z: mz + sz * hz * r, hx: CH * r, hz, yaw: Math.atan2(-sx * r, -sz * r), y0, h: y1 - y0, mat, name });
};
// where the cut corners are, for doors: middle of the face and the way it looks
export const CORNERS = [];
const CUTS = [], corner = (name, cx, cz, sx, sz) => CUTS.push([cx, cz, sx, sz]) && CORNERS.push({ name, x: cx + sx * CH / 2, z: cz + sz * CH / 2, yaw: Math.atan2(-sx, -sz) });

const F = X - DIM.FRONT, G = Z - DIM.FRONT, BACK = 13; // 93.3, 21.3
// --- the block inside the ring
B('albion_south', -(F - CH), F - CH, -G, -BACK, 1.0, 10.6, 'brick');
B('albion_south_w', -F, -(F - CH), -(G - CH), -BACK, 1.0, 10.6, 'brick');
B('albion_south_e', F - CH, F, -(G - CH), -BACK, 1.0, 10.6, 'brick');
cutCorner('corner_shop', -F, -G, 1, 1, 1.0, 10.6, 'brick'); corner('shop', -F, -G, 1, 1);
cutCorner('corner_ironmonger', F, -G, -1, 1, 1.0, 10.6, 'brick'); corner('ironmonger', F, -G, -1, 1);
B('quay_north', -(F - CH), F - CH, BACK, G, -0.5, 8.2, 'brick');
B('quay_north_w', -F, -(F - CH), BACK, G - CH, -0.5, 8.2, 'brick');
B('quay_north_e', F - CH, F, BACK, G - CH, -0.5, 8.2, 'brick');
cutCorner('corner_books', -F, G, 1, -1, -0.5, 8.2, 'brick'); corner('books', -F, G, 1, -1);
cutCorner('corner_cafe', F, G, -1, -1, -0.5, 8.2, 'brick'); corner('cafe', F, G, -1, -1);
// back yard walls: along the lane, and stepping down both hills
export const WALL_T = 0.23;
B('lane_wall_n', -F, F, -LANE - WALL_T, -LANE, 0.9, 1.354 + 1.9, 'brick');
B('lane_wall_s', -F, F, LANE, LANE + WALL_T, 0.7, 1.354 + 1.9, 'brick');
export const HILLWALLS = [];
for (const s of [-1, 1]) for (const [a, b] of [[-13, -9.4], [-9.4, -5.8], [-5.8, -2.2], [2.2, 5.8], [5.8, 9.4], [9.4, 13]]) {
  const x0 = s < 0 ? -F : F - WALL_T, y1 = streetH(a) + 0.154 + 1.9;
  HILLWALLS.push(B('hill_wall', x0, x0 + WALL_T, a, b, streetH(b) - 0.3, y1, 'brick'));
}
for (const sx of [-1, 1]) for (const sz of [-1, 1]) P('guard_stone', sx * (F - 0.02), sz * (LANE + 0.02), 0.17, 0.55, 'stone');

// --- north side of Albion Street: small front gardens, a plain terrace on the pavement between
export const NORTH = { garden: [[-119, -60], [16.6, 119]], flat: [-57.4, 14], gaps: [[-60, -57.4], [14, 16.6]], wallZ: -(Z + DIM.FRONT), houseZ: -(Z + DIM.FRONT) - 1.8, depth: 8.3 };
for (const [a, b] of NORTH.garden) {
  B('garden_wall', a, b, NORTH.wallZ - WALL_T, NORTH.wallZ, 2.2, 2.4 + 0.154 + 0.78, 'brick');
  B('albion_north', a, b, NORTH.houseZ - NORTH.depth, NORTH.houseZ, 2.0, 10.8, 'brick');
}
B('albion_north_flat', NORTH.flat[0], NORTH.flat[1], NORTH.wallZ - NORTH.depth, NORTH.wallZ, 2.0, 10.6, 'brick');
for (const [a, b] of NORTH.gaps) B('passage_gate', a, b, NORTH.wallZ - 0.3, NORTH.wallZ - 0.1, 2.2, 4.75, 'wood');

// --- west side of Chapel Hill
const W0 = -(X + DIM.FRONT), WX = -119; // -106.7
export const WEST = { x: W0, houses: [[-19.5, -2], [11, 19.5]], chapel: [-2, 11], chapelX: -109.7 };
B('west_houses_n', WX, W0, -(G - CH), -2, -0.6, 11, 'brick');
B('west_flank_n', WX, W0 - CH, -G, -(G - CH), 1.0, 11, 'brick');
cutCorner('corner_mission', W0, -G, -1, 1, 1.0, 10.6, 'brick'); corner('mission', W0, -G, -1, 1);
B('chapel', WX, WEST.chapelX, -2, 11, 0, 12.5, 'stone');
B('chapel_railings', W0 - 0.3, W0, -2, 11, 0, streetH(-2) + 0.154 + 1.25, 'steel');
B('west_houses_s', WX, W0, 11, G - CH, -0.6, 8.6, 'brick');
B('west_flank_s', WX, W0 - CH, G - CH, G, -0.6, 8.6, 'brick');
cutCorner('corner_chandler', W0, G, -1, -1, -0.6, 8.6, 'brick'); corner('chandler', W0, G, -1, -1);
// --- east side of Custom House Hill
const E0 = X + DIM.FRONT, EX = 123;
export const EAST = { x: E0, houses: [[-19.5, -5]], custom: [-5, 13], customX: 108.6 };
B('east_houses', E0, EX, -(G - CH), -5, -0.6, 11, 'brick');
B('east_flank_n', E0 + CH, EX, -G, -(G - CH), 1.0, 11, 'brick');
cutCorner('corner_wool', E0, -G, 1, 1, 1.0, 10.6, 'brick'); corner('wool', E0, -G, 1, 1);
B('custom_house', EAST.customX, EX, -5, 13, -0.6, 12.5, 'stone');
B('custom_house_railings', E0, E0 + 0.3, -5, 13, 0, streetH(-5) + 0.154 + 1.2, 'steel');
B('east_harbour_office', E0, EX, 13, G - CH, -0.6, 8.6, 'brick');
B('east_flank_s', E0 + CH, EX, G - CH, G, -0.6, 8.6, 'brick');
cutCorner('corner_harbour', E0, G, 1, -1, -0.6, 8.6, 'brick'); corner('harbour', E0, G, 1, -1);

// --- the four closures
const N1 = NORTH.wallZ, S1 = Z + HALF + PAVE_S; // -34.7, 35.5
export const CLOSE = { nw: -118.6, ne: 111.6, sw: -118.4, se: 116 };
B('viaduct_boards', -119, CLOSE.nw, N1 - 0.3, -G, 2.2, 2.4 + 3.2, 'wood');
B('roadworks', CLOSE.ne, 114.4, N1 - 0.3, -G, 2.2, 2.4 + 1.25, 'stone');
B('dock_gates', -118.7, CLOSE.sw, G, S1, -0.2, 3.1, 'steel');
for (let i = 0; i < 9; i++) R('concrete_block', CLOSE.se + 0.4 + (i % 2) * 0.09, G + 0.86 + i * 1.6, 0.36, 0.7, (i % 3 - 1) * 0.05, 0.82, 'stone');

// --- south side of Quay Street
B('dock_wall', -119, -88, S1, S1 + 0.35, -0.2, 3.2, 'brick');
R('gatehouse', -115.6, 34.55, 2.2, 1.15, 0, 3.1, 'brick');
B('yard_wall_nw', -88.35, -72.5, 35.08, 35.43, -0.2, 0.17 + 2.4, 'brick');
B('yard_wall_ne', -63.5, -59.4, 35.08, 35.43, -0.2, 0.17 + 2.4, 'brick');
B('gate_pier_w', -72.5, -72, 34.98, 35.5, -0.2, 0.17 + 2.75, 'brick');
B('gate_pier_e', -64, -63.5, 34.98, 35.5, -0.2, 0.17 + 2.75, 'brick');
B('yard_wall_w', -88.35, -88, 35.43, 70.35, -0.2, 0.17 + 2.4, 'brick');
B('yard_wall_s', -88, -50, 70, 70.35, -0.2, 0.17 + 2.4, 'brick');
B('yard_wall_e', -50.35, -50, 62, 70, -0.2, 0.17 + 2.4, 'brick');
B('warehouse', -50, -10, S1, 62, -0.3, 13.6, 'brick');
export const SHED = { x0: 70, x1: 84, z0: S1, z1: 42.2, h: 4.2 };
export const PARAPET = { x0: -10, x1: 118, z0: S1, z1: S1 + 0.5, h: 0.95 };
B('harbour_wall_w', PARAPET.x0, SHED.x0, S1, S1 + 0.5, -2.6, 0.17 + 0.95, 'stone');
B('harbour_wall_e', SHED.x1, PARAPET.x1, S1, S1 + 0.5, -2.6, 0.17 + 0.95, 'stone');
B('net_store', SHED.x0, SHED.x1, S1, SHED.z1, -0.2, SHED.h, 'wood');

// --- in the yard
export const YARD = {
  office: { x0: -59.4, x1: -50, z0: 35.43, z1: 41.4, h: 3.3 },
  shop: { x0: -62, x1: -50, z0: 47, z1: 59, h: 4.3, bay: [53.4, 57.6], door: [48.2, 52.4], bayH: 3.3 },
  store: { x0: -78, x1: -63, z0: 65, z1: 70, h: 3.2 }, lean: { x0: -78, x1: -63, z0: 60.9, z1: 65, h0: 2.75, h1: 3.15 },
  van: { x: -84.3, z: 58.6, yaw: 0.07 }, boat: { x: -85.2, z: 46.4, yaw: -0.05 }, skip: { x: -83.4, z: 67.2, yaw: 1.53 }, circle: { x: -72, z: 46, r: 6 }
};
const YO = YARD.office, YS = YARD.shop, YT = YARD.store;
B('gate_leaf_w', -76.35, -72.5, 35.46, 35.62, 0.2, 2.45, 'steel');
B('gate_leaf_e', -63.5, -59.65, 35.46, 35.62, 0.2, 2.45, 'steel');
{ const T = 0.17 + YO.h, W = (n, x0, x1, z0, z1, h = T, m = 'brick', y0 = 0) => B('cab_office_' + n, x0, x1, z0, z1, y0, h, m); // walked into from the street: front with a doorway from x -53.7 to -52.7, side walls, Mickey's own room shut
W('front_w', -59.4, -53.72, 35.04, 35.33); W('front_e', -52.68, -50, 35.04, 35.33); W('west', -59.4, -59.2, 35.33, 41.4); W('back', -59.2, -50, 41.2, 41.4); W('inner', -52.3, -50, 35.33, 41.2);
W('counter', -59.2, -54.03, 37.71, 38.30, 1.28, 'wood'); W('counter_b', -53.25, -52.3, 37.71, 38.30, 1.28, 'wood'); W('desk', -57.45, -55.85, 39.10, 39.74, 0.96, 'wood'); W('files', -59.2, -58.14, 40.54, 41.2, 1.55, 'steel'); W('desk_b', -55.27, -54.56, 40.66, 41.2, 0.96, 'wood'); W('bench', -52.78, -52.3, 36.05, 37.64, 0.70, 'wood'); W('board', -59.2, -54.1, 35.33, 35.70, 0.97, 'wood'); W('seat_a', -56.86, -56.44, 40.0, 40.42, 0.72, 'wood'); W('seat_b', -54.2, -53.8, 40.12, 40.52, 0.72, 'wood'); }
B('workshop_n', YS.x0, YS.x1, YS.z0, YS.z0 + 0.16, 0, YS.h, 'steel');
B('workshop_s', YS.x0, YS.x1, YS.z1 - 0.16, YS.z1, 0, YS.h, 'steel');
B('workshop_door', YS.x0, YS.x0 + 0.16, YS.z0 + 0.16, YS.bay[0], 0, YS.h, 'steel');
B('workshop_post', YS.x0, YS.x0 + 0.16, YS.bay[1], YS.z1 - 0.16, 0, YS.h, 'steel');
B('workshop_bench', -50.9, -50, 47.3, 58.7, 0, 0.17 + 0.92, 'wood');
R('workshop_engine', -56, 49.6, 2.6, 1.4, 0, 1.5, 'steel');
B('store', YT.x0, YT.x1, YT.z0, YT.z1, 0, 0.17 + YT.h, 'brick');
/** roofs and beams over his head: only the view has to keep out of them [x0, x1, z0, z1, from, to] */
export const OVER = [[YO.x0 - .1, YO.x1, 35.0, YO.z1 + .1, 3.05, 3.8], [YARD.lean.x0 - .2, YARD.lean.x1 + .2, YARD.lean.z0 - .1, YARD.lean.z1, 2.5, 3.4], [YS.x0 - .2, YS.x0 + .3, YS.bay[0], YS.bay[1], YARD.shop.bayH, YS.h]];
for (const x of [-77.8, -71.9, -65, -63.2]) P('lean_to_post', x, 61.05, 0.065, 2.75, 'wood');
B('tool_chest', -51.66, -51.08, 47.35, 48.5, 0, 0.17 + 1.28, 'steel');
B('oil_drum', -55.94, -55.36, 58.16, 58.73, 0, 0.17 + 0.88, 'steel');
B('engine_hoist', -52.75, -51.9, 55.0, 56.0, 0, 0.17 + 2.05, 'steel');
R('dead_van', YARD.van.x, YARD.van.z, 0.90, 2.08, YARD.van.yaw, 1.95, 'steel'); // .86 wide, and her mirrors stand out a hand's width
R('old_boat', YARD.boat.x, YARD.boat.z, 0.89, 0.6, YARD.boat.yaw, 1.35, 'wood'); // the middle of her; stern and pointed bow further down
R('skip', YARD.skip.x, YARD.skip.z, 0.95, 1.75, YARD.skip.yaw, 1.15, 'steel').eye = 2.6; // the eye stays on Frank's side of it
P('yard_lamp', -80.4, 43.6, 0.1, 5.6, 'steel');

// --- street furniture. LAMPS: post at x, z; the arm reaches out over the road along yaw.
export const LAMPS = [];
const lamp = (x, z, yaw, h, mat = 'concrete', warm = 1) => { P('lamp_post', x, z, mat === 'concrete' ? 0.11 : 0.085, h, mat); LAMPS.push({ x, z, yaw, h, mat, warm }); };
const an = -(Z + HALF + 0.45), as = -(Z - HALF - 0.45), qn = Z - HALF - 0.45, qs = Z + HALF + 0.45, hi = X - HALF - 0.45, ho = X + HALF + 0.45;
for (const [x, side] of [[-84, 1], [-52, 0], [-20, 1], [12, 0], [44, 1], [78, 0]]) lamp(x, side ? as : an, side ? Math.PI : 0, 5.7);
for (const [x, side] of [[-80, 0], [-47, 1], [-15, 0], [17, 1], [49, 0], [82, 1]]) lamp(x, side ? qs : qn, side ? Math.PI : 0, 5.7, side ? 'steel' : 'concrete');
lamp(-ho, -12, Math.PI / 2, 5.4); lamp(-hi, 10.5, -Math.PI / 2, 5.4); lamp(hi, -11, Math.PI / 2, 5.4); lamp(ho, 9.5, -Math.PI / 2, 5.4);
lamp(-111.5, an, 0, 5.4, 'steel'); lamp(-110.5, qs, Math.PI, 5.4, 'steel'); lamp(107.8, an, 0, 5.4, 'steel'); lamp(111.5, qs, Math.PI, 5.4, 'steel');
LAMPS.push({ x: -80.4, z: 43.6, yaw: 2.2, h: 5.6, mat: 'steel', warm: 1, yard: true });
export const POLES = []; // telegraph poles
for (const [x, z] of [[-68, an], [-4, an], [61, an], [-31, qn], [33, qn], [-ho, 3.2]]) { P('telegraph_pole', x, z, 0.13, 8.2, 'wood'); POLES.push({ x, z, h: 8.2 }); }
export const PHONE = { x: -5.2, z: 34.72, yaw: Math.PI };
R('phone_box', PHONE.x, PHONE.z, 0.46, 0.46, 0, 2.45, 'steel').only = 'car';   // to a car one solid thing; who comes on foot can step in: back with its shelf, two sides, the posts of the door
export const PILLAR = { x: -86.6, z: -22.95 };
P('pillar_box', PILLAR.x, PILLAR.z, 0.24, 1.55, 'steel');
export const BENCHES = [{ x: 9, z: 34.83, yaw: Math.PI }, { x: 34, z: 34.83, yaw: Math.PI }, { x: 58, z: 34.83, yaw: Math.PI }];   // loose things (kind bench), .4 clear of the harbour wall so that a pushed one is not pinned
export const BOLLARDS = [];
for (const [x, z] of [[-73.4, 32.95], [-62.6, 32.95], [94.46, 20.58], [93.64, 21.64], [92.58, 22.46], [-94.46, -20.58], [-93.64, -21.64], [-92.58, -22.46], [92.2, 32.95], [94.2, 32.95], [96.2, 32.95]]) { P('bollard', x, z, 0.1, 0.95, 'steel'); BOLLARDS.push({ x, z }); }
export const SIGNPOSTS = [{ x: -91.6, z: -33.1, yaw: Math.PI / 2, kind: 'no-through' }, { x: 104.9, z: 15.2, yaw: Math.PI, kind: 'hill' }, { x: -96, z: 33.1, yaw: Math.PI / 2, kind: 'docks' }];
for (const s of SIGNPOSTS) P('sign_post', s.x, s.z, 0.045, 2.6, 'steel');

// --- what stands out from a wall so far that a man would walk into it. tools/tests/fits.mjs compares everything drawn with the solids and lists such places. Added last, so that the numbers of the others stay as they were.
for (const [cx, cz, sx, sz] of CUTS) for (const [x, z] of [[cx, cz + sz * CH], [cx + sx * CH, cz]]) P('corner_post', x, z, 0.115, 2.6, 'wood').y0 = height(cx, cz); // the turned posts of the corner shops, drawn by posts.js
B('store_planks', -73.74, -72.58, 64.52, 65, 0, 2.5, 'wood'); P('lean_to_butt', -78, 60.93, 0.3, 1.05, 'steel');
B('yard_wall_pier', -50.47, -50.34, 63.82, 64.18, 0, 1.25, 'brick'); B('yard_wall_pier', -50.47, -50.34, 67.82, 68.18, 0, 1.25, 'brick'); // piers and ribs flat on a wall are given lower than 1.3: the eye goes round thin things that are higher
B('yard_wall_pipes', -88, -87.64, 58.96, 62.14, 0, 0.42, 'steel'); B('yard_wall_bricks', -88, -87.71, 56.68, 58.32, 0, 0.46, 'brick');
B('cab_office_meter', -51.2, -50.65, 41.4, 41.58, 0, 1.75, 'steel'); B('cab_office_chairs', -59.2, -58.64, 35.94, 36.92, 0, .95, 'wood'); B('cab_office_table', -59.12, -58.58, 37.03, 37.49, 0, .60, 'wood'); B('tool_chest_drawer', -51.92, -51.66, 47.36, 48.48, 0, 0.95, 'steel'); B('workshop_buckets', -55.13, -54.45, 58.59, 58.84, 0, 1.8, 'steel');
for (const x of [-58, -54.1]) { B('workshop_rib', x - 0.08, x + 0.08, 47.16, 47.3, 0, 1.25, 'steel'); B('workshop_rib', x - 0.08, x + 0.08, 58.7, 58.84, 0, 1.25, 'steel'); }
for (const [a, b, w] of [[-2.28, -0.6, 0.86], [0.6, 1.3, 0.74], [1.3, 1.8, 0.56], [1.8, 2.24, 0.33]]) R('old_boat', YARD.boat.x + Math.sin(YARD.boat.yaw) * (a + b) / 2, YARD.boat.z + Math.cos(YARD.boat.yaw) * (a + b) / 2, w, (b - a) / 2, YARD.boat.yaw, 1.35, 'wood');
B('net_store_rakes', 74.01, 74.42, 35.17, S1, -0.2, 2.7, 'wood'); B('net_store_floats', 80.18, 80.38, 35.31, S1, -0.2, 2.5, 'wood');
// --- the evening: the walls of the phone box for who comes on foot; the shop windows that stand out from the north row (Ada sees through hers: glass); what stands about in the cab office
for (const [n, x, z, hx, hz] of [['back', 0, .33, .46, .11], ['e', .44, 0, .02, .46], ['w', -.44, 0, .02, .46]]) R('phone_wall_' + n, PHONE.x + x, PHONE.z + z, hx, hz, 0, 2.45, 'steel').only = 'foot';
B('front_rita', -59.62, -54.38, 21.3, 21.74, -.2, 2.6, 'wood'); for (const [x0, x1, z1] of [[-72.35, -70.85, 21.92], [-72.56, -70.64, 21.64]]) B('front_ada', x0, x1, 21.3, z1, -.2, 2.6, 'wood').glass = true;
B('cab_office_coats', -59.2, -58.7, 39.30, 40.42, 0, 1.25, 'wood'); B('cab_office_corner', -53.82, -53.32, 40.30, 40.66, 0, .95, 'wood'); B('cab_office_lost', -58.14, -57.46, 40.74, 41.2, 0, .72, 'wood'); B('cab_office_bucket', -54.74, -54.42, 35.70, 36.02, 0, .32, 'steel'); B('cab_office_mop', -52.58, -52.3, 38.36, 38.60, 0, .6, 'wood'); B('cab_office_fire', -52.98, -52.66, 38.62, 39.18, 0, .32, 'steel'); B('cab_office_can', -53.0, -52.80, 40.56, 40.76, 0, .3, 'steel'); B('cab_office_list', -53.98, -53.80, 35.33, 35.52, 0, 1.25, 'wood');

// ---------------------------------------------------------------- everything a man could shove and a car sends flying
// { id, kind, x, z, yaw, mass, h } and r (round things) or hx + hz (boxes; r is then only a rough circle round them); y = underside, given when a thing stands on another. x, z = middle.
export const LOOSE = [];
const KINDS = {
  cone: { r: .17, h: .72, mass: 3 }, bin: { r: .24, h: .86, mass: 13 }, dustbin: { r: .24, h: .66, mass: 9 }, bucket: { r: .14, h: .26, mass: 2 },
  drum: { r: .29, h: .88, mass: 22 }, tyre: { r: .31, h: .175, mass: 9 }, bottle: { r: .165, h: .74, mass: 20 }, gas: { r: .115, h: 1.42, mass: 45 },
  crate: { hx: .3, hz: .2, h: .24, mass: 6 }, carton: { hx: .23, hz: .18, h: .32, mass: 7 }, pallet: { hx: .6, hz: .5, h: .138, mass: 18 }, kennel: { hx: .42, hz: .55, h: .82, mass: 24 }, seat: { hx: .9, hz: .2, h: .84, mass: 18 }, bench: { hx: .85, hz: .27, h: .84, mass: 45 }, jack: { hx: .17, hz: .33, h: .2, mass: 28 }
};
let lid = 0;
const L = (kind, x, z, yaw = 0, y, more) => { const o = { id: 'l' + lid++, kind, x: +x.toFixed(4), z: +z.toFixed(4), yaw: +yaw.toFixed(4), ...KINDS[kind], ...more }; if (o.hx) o.r = +(Math.hypot(o.hx, o.hz) * .85).toFixed(3); if (y != null) o.y = +y.toFixed(4); LOOSE.push(o); return o; };
for (const [x, z] of [[110.7, -31.6], [110.3, -29.5], [110.5, -27.3], [110.2, -25], [108.6, -32]]) L('cone', x, z, x * 3);
for (const [x, z] of [[-86.4, -1.8], [-71.3, 1.83], [-70.7, 1.8], [-48.2, -1.82], [-27.5, 1.82], [-6.6, -1.8], [-6.0, -1.83], [22.4, 1.8], [46.7, -1.82], [58.9, 1.83], [59.5, 1.8], [81.5, -1.8]]) L('dustbin', x, z, x);
for (const [x, z] of [[-36.5, -22.95], [29.5, 22.95], [1.6, 33.0], [98 - 34, 33.0]]) L('bin', x, z, 0);
for (const [x, z, y] of [[68.9, 35.0, .1], [68.2, 34.95, -.2], [67.5, 35.05, .3], [86.0, 35.0, .1], [86.8, 35.02, -.1]]) L('crate', x, z, y);
{ // the yard. Stacks: each thing rests on the one below it
  const wob = (i, k) => Math.sin(i * 12.9898 + k * 4.1) * 43758.5453 % 1, up = (x, z, dy) => height(x, z) + dy, P = KINDS.pallet.h, C = KINDS.carton.h, T = KINDS.tyre.h; let n = 1;
  const stack = (x, z, yaw, layers, gone) => { L('pallet', x, z, yaw); const c = Math.cos(yaw), s = Math.sin(yaw); for (let k = 0; k < layers; k++) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { n++; if (k === layers - 1 && gone(i, j)) continue; const u = (i - .5) * .485 + wob(n, 1) * .008, v = (j - .5) * .385 + wob(n, 2) * .008; L('carton', x + u * c + v * s, z - u * s + v * c, yaw + wob(n, 3) * .025, up(x, z, P + k * C)); } };
  L('pallet', -68.3, 62.45, 0, null, { hx: .75, hz: .5 }); stack(-70.45, 63.4, 0, 4, (i, j) => i === 1 && j === 0); stack(-66.2, 63.7, .04, 3, i => i === 0);
  L('crate', -75.75, 63.6, .02, null, { hx: .5, hz: .4, h: .62, mass: 12 }); L('crate', -74.65, 63.62, -.03, null, { hx: .475, hz: .425, h: .6, mass: 12 }); L('crate', -75.62, 63.55, .08, up(-75.75, 63.6, .62), { hx: .45, hz: .375, h: .6, mass: 11 }); L('crate', -74.58, 63.7, -.12, up(-74.65, 63.62, .6), { hx: .35, hz: .3, h: .42, mass: 8, open: true });
  for (let i = 0; i < 7; i++) L('pallet', -87.1 + wob(i, 5) * .02, 52.4 + wob(i, 6) * .02, .05 + wob(i, 7) * .02, i ? up(-87.1, 52.4, i * P) : null);
  for (const [x, z, k] of [[-79.3, 64.2, 5], [-79.0, 64.95, 3], [-80.0, 64.8, 4], [-51.56, 57.9, 4]]) for (let i = 0; i < k; i++) L('tyre', x + wob(i + x, 8) * .02, z + wob(i + z, 9) * .02, i * 1.3, i ? up(x, z, i * T) : null);
  for (const [x, z] of [[-63.0, 47.5], [-63.05, 48.15], [-63.65, 47.8]]) L('drum', x, z, x * 7); L('kennel', -60.9, 43.4, -.3); L('seat', -54.5, 41.66, 0); L('bucket', -59.63, 40.42, 0); L('bottle', -51.85, 41.66, 0); L('bottle', -51.45, 41.65, 1); L('gas', -53.3, 58.62, 0); L('gas', -53.03, 58.62, 1);
  L('crate', -60.5, 62.6, .4); L('crate', -61.2, 63.3, 1.1); L('jack', -60.2, 52.3, .5);
}
for (const b of BENCHES) L('bench', b.x, b.z, b.yaw);

// ---------------------------------------------------------------- parked cars (drawn by carview.js). By the kerb: 3.45 from the centre line; two wheels up: 4.05
const EW = Math.PI / 2;
export const PARKED = [];
const C = (model, tint, x, z, yaw) => PARKED.push({ id: 'p' + PARKED.length, model, tint, x, z, yaw });
// Albion Street, north side (facing east), then south side (facing west)
C(3, 0, -74.5, -31.44, EW + .012); C(1, 1, -64.6, -31.5, EW - .01); C(5, 2, -43.8, -32.0, EW + .02); C(2, 0, -34.2, -31.42, EW); C(4, 1, -26.4, -31.5, -EW + .015);
C(1, 0, 4.6, -24.55, -EW + .02); C(2, 2, 24.8, -24.5, -EW - .012); C(3, 1, 31.4, -24.02, -EW); C(1, 2, 52.6, -24.56, EW + .01); C(5, 0, 66.5, -24.5, -EW + .008);
// Quay Street: vans by the warehouse, then the north side, one on the harbour side
C(4, 0, -41.6, 31.46, -EW + .01); C(4, 1, -26.6, 31.5, -EW - .015); C(5, 1, 11.6, 24.52, EW + .01); C(1, 1, 21.5, 24.0, EW - .02); C(2, 1, 38.6, 24.5, EW + .012); C(3, 2, 56.2, 24.55, EW - .01); C(1, 0, 73.4, 31.48, -EW + .015);
// two of Mickey's cars wait before his office; the way from its door over the road to Rita's stays free, and so does the look
C(1, 1, -60.7, 31.5, -EW + .012); C(3, 0, -49.3, 31.44, -EW - .01);
// the hills, on the outer side
C(3, 1, -103.44, -7.2, Math.PI + .012); C(2, 2, 103.46, -6.4, -.01); C(4, 1, 104.0, 3.4, .015);

// ---------------------------------------------------------------- pavement ways for six walkers (d = metres from the kerb)
const arc = (cx, cz, r, a0, a1, n = 5) => { const o = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; o.push([+(cx + r * Math.cos(a)).toFixed(3), +(cz + r * Math.sin(a)).toFixed(3)]); } return o; };
const H = Math.PI / 2, bx = X - HALF - RAD, bz = Z - HALF - RAD, fx = X + HALF + RAD; // 90, 18, 110
const ring = d => { const r = RAD - d; return [...arc(-bx, -bz, r, 2 * H, 3 * H), ...arc(bx, -bz, r, 3 * H, 4 * H), ...arc(bx, bz, r, 0, H), ...arc(-bx, bz, r, H, 2 * H)]; }; // clockwise seen from above
const AS = -(Z - HALF), AN = -(Z + HALF), QN = Z - HALF, QS = Z + HALF;
const flankW = d => [[-117, AS + d], ...arc(-fx, -bz, RAD - d, 3 * H, 4 * H), ...arc(-fx, bz, RAD - d, 0, H), [-111.6, QN - d]];
const outback = (a, b) => [...a, ...b.slice().reverse()];
export const WALKS = [
  { name: 'round the block', loop: true, pts: ring(1.2) },
  { name: 'round the block, the other way', loop: true, pts: ring(1.6).reverse() },
  { name: 'Albion Street, over the road and back', loop: true, crosses: true, pts: [[-56, AN - 1.3], [18, AN - 1.35], [47.5, AN - 1.3], [48.2, AN - .8], [48.2, AS + .8], [47.5, AS + 1.45], [0, AS + 1.4], [-55, AS + 1.4], [-56.6, AS + .8], [-56.6, AN - .8]] },
  { name: 'Quay Street, over the road and back', loop: true, crosses: true, pts: [[-1, QN - 1.45], [45, QN - 1.4], [45.8, QN - .8], [45.8, QS + .8], [45, QS + 1.3], [20, QS + 1.35], [-1, QS + 1.3], [-1.8, QS + .8], [-1.8, QN - .8]] },
  { name: 'Chapel Hill, up and down', loop: true, pts: outback(flankW(1.0), flankW(1.6)) },
  { name: 'along the harbour', loop: true, pts: [[-2.6, QS + 1.0], [50, QS + 1.0], [113.5, QS + 1.0], [114.2, QS + 1.4], [113.5, QS + 1.75], [50, QS + 1.75], [-2.6, QS + 1.75], [-3.3, QS + 1.4]] }
];

// ---------------------------------------------------------------- places the game needs
const cd = n => CORNERS.find(c => c.name === n);
const at = (c, out) => ({ x: c.x + Math.sin(c.yaw) * out, z: c.z + Math.cos(c.yaw) * out, yaw: c.yaw + Math.PI });
export const BOX = { w: 0.46, h: 0.32, d: 0.36 };
const boxY = height(-68.3, 62.45) + KINDS.pallet.h;   // on the first pallet
export const SPOTS = {
  car: { x: -68, z: 53, yaw: Math.PI },
  frank: { x: -70.5, z: 58.7, yaw: Math.PI - 0.38 },
  boxes: [{ x: -68.8, y: boxY, z: 62.2, yaw: 0.04 }, { x: -68.28, y: boxY, z: 62.22, yaw: -0.05 }, { x: -67.78, y: boxY, z: 62.19, yaw: 0.02 }], // y = underside
  bay: { x: -56.6, z: 55.5, yaw: Math.PI / 2 },
  // doors: stand here, look along yaw and you face the door. kerb = where the small white mark goes, park = middle of a free place for the car
  doors: [
    { name: 'cafe', ...at(cd('cafe'), 0.55), kerb: { x: 84.5, z: QN }, park: { x: 84.5, z: QN + 1.05, yaw: EW } },
    { name: 'launderette', x: -16.2, z: -G - 0.55, yaw: 0, kerb: { x: -14, z: AS }, park: { x: -13, z: AS - 1.05, yaw: -EW } },
    { name: 'shop', ...at(cd('shop'), 0.55), kerb: { x: -80, z: AS }, park: { x: -79, z: AS - 1.05, yaw: -EW } },
    { name: 'office', x: -59.95, z: 39.6, yaw: Math.PI / 2, kerb: { x: -60.6, z: 41.2 }, park: { x: -66, z: 42, yaw: 0 } },
    { name: 'chandler', ...at(cd('chandler'), 0.55), kerb: { x: -104.5, z: 12 }, park: { x: -103.45, z: 12, yaw: Math.PI } }
  ]
};

// ---------------------------------------------------------------- street centre lines
export const LINES = [
  { name: 'albion', pts: [[-118, -Z], [-X, -Z], [X, -Z], [111, -Z]], width: 9 },
  { name: 'quay', pts: [[-118, Z], [-X, Z], [X, Z], [115.5, Z]], width: 9 },
  { name: 'chapel_hill', pts: [[-X, -Z], [-X, 0], [-X, Z]], width: 9 },
  { name: 'custom_house_hill', pts: [[X, -Z], [X, 0], [X, Z]], width: 9 },
  { name: 'lane', pts: [[-X, 0], [X, 0]], width: 4.4 },
  { name: 'yard_gate', pts: [[-68, Z], [-68, 48]], width: 8 }
];
// where a man or a car can be, roughly: nothing reachable lies outside this
export const BOUNDS = { x0: -119, x1: 116.6, z0: -35, z1: 70 };
