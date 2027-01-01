// map.js - the wharf yard and the street beside it, as numbers. x runs east, z runs south, y up. The dock lies to the north (z < 0),
// the yard is 0..38 by 0..26, the street runs along its south wall (z 26..34.5), a terrace of houses faces the yard across it.
// Every solid has a class (what a shot does to it: guns.json, cover) and a name men can shout.
import { frame, toWorld } from './geom.js';
import { rng } from './util.js';

export const WORLD = { x0: -16, x1: 54, z0: -1.2, z1: 36 }, YARD = { x0: 0, x1: 38, z0: 0, z1: 26 }, STREET = { z0: 26.4, z1: 34.5, kerbN: 27.9, kerbS: 33.0 };
export const LANE = { x: 27, z: 2.7 };                                       // where one stands on the range; it runs west along the quay

const B = (kind, cls, x0, x1, z0, z1, y1, o = {}) => ({ kind, cls, x0: Math.min(x0, x1), x1: Math.max(x0, x1), z0: Math.min(z0, z1), z1: Math.max(z0, z1), y0: o.y0 ?? 0, y1, ...o });

/** a car in its own frame: nose along +z. Doors are thin, the engine is not, one sees feet underneath */
function car(S, C, id, name, x, z, yaw, o) {
  const g = frame(x, z, yaw), L = 2.15, w = 0.83, y0 = 0.30, belt = 0.92, T = o.estate ? -2.05 : -1.25, p = (kind, cls, x0, x1, z0, z1, y1, q) => S.push(B(kind, cls, x0, x1, z0, z1, y1, { g, car: id, name, ...q }));
  S.push(B('hull', 'car_body', -w, w, -L, L, 1.38, { g, car: id, name, see: false, shot: false }));
  for (const s of [-1, 1]) { p('carside', 'car_body', s * w, s * (w - 0.07), -L, 0.98, belt, { y0 }); p('carside', 'car_body', s * w, s * (w - 0.05), 0.98, L, 0.88, { y0 }); p('carglass', 'glass', s * (w - 0.06), s * (w - 0.10), T + 0.15, 0.62, 1.32, { y0: belt, see: false, pane: true }); for (const q of [-1.30, 1.32]) p('wheel', 'heavy_metal', s * (w - 0.02), s * (w - 0.20), q - 0.29, q + 0.29, 0.58, {}); }
  p('carbody', 'car_body', -w, w, -L, -L + 0.07, belt, { y0 }); p('carbody', 'car_body', -w, w, L - 0.06, L, 0.80, { y0 }); p('engine', 'heavy_metal', -0.42, 0.42, 1.06, 1.86, 0.82, { y0: 0.34 }); p('bonnet', 'car_body', -w, w, 0.98, L, 0.92, { y0: 0.86 }); if (!o.estate) p('boot', 'car_body', -w, w, -L, -1.32, 0.95, { y0: 0.89 });
  p('windscreen', 'windscreen', -w + 0.1, w - 0.1, 0.66, 0.74, 1.32, { y0: belt, see: false }); p('rearglass', 'glass', -w + 0.1, w - 0.1, T, T + 0.06, 1.32, { y0: belt, see: false, pane: true }); p('roof', 'car_body', -w + 0.1, w - 0.1, T, 0.70, 1.38, { y0: 1.32 }); p('seats', 'packed', -0.62, 0.62, -0.85, -0.45, 0.98, { y0: 0.35, thick: 15, walk: false });
  C.push({ id, name, g, x0: -w, x1: w, z0: -L, z1: L, y1: 0.92, hard: [1.0, 1.9], low: true });
}

export function makeMap(o = {}) {
  const S = [], C = [], R = rng(41), cover = (id, name, x0, x1, z0, z1, y1, hard, q = {}) => C.push({ id, name, x0, x1, z0, z1, y1, low: y1 < 1.45, hard, ...q });
  const solid = (kind, cls, x0, x1, z0, z1, y1, q) => S.push(B(kind, cls, x0, x1, z0, z1, y1, q)), wall = (x0, x1, z0, z1, y1, q) => solid('wall', 'masonry', x0, x1, z0, z1, y1, { name: 'the wall', ...q });
  // ---- the edge of the quay: one cannot walk into the dock ----------------------------------------------------------------------
  solid('quayrail', 'none', WORLD.x0, WORLD.x1, -0.4, 0.12, 1.2, { see: false, shot: false });
  // ---- walls. The gate stands open, only in the fight it is chained from outside until they break it; beside the warehouse a path runs out along the quay --------------------------------------------
  wall(-0.35, 0, -0.4, 26.35, 2.6); wall(0, 20.6, 26, 26.35, 2.4); wall(27.0, 38, 26, 26.35, 2.4); for (const x of [20.6, 26.6]) wall(x, x + 0.45, 25.95, 26.40, 2.7, { kind: 'pier' });
  for (const x of [20.75, 26.85]) solid('gateleaf', 'sheet_metal', x, x + 0.08, 22.9, 25.9, 2.2, { name: 'the gate', leaf: true }); for (const x of [20.84, 23.85]) solid('shutgate', 'sheet_metal', x, x + 2.99, 25.82, 25.90, 2.2, { name: 'the gate', leaf: true });
  solid('warehouse', 'masonry', 38, 45.5, 7.5, 26.35, 9, { name: 'the warehouse' }); wall(45.2, 45.5, 0, 0.9, 2.4); wall(45.2, 45.5, 2.1, 7.5, 2.4); wall(45.2, 45.5, 0.9, 2.1, 2.4, { y0: 2.1 }); solid('quaydoor', 'sheet_metal', 45.28, 45.34, 0.9, 2.1, 2.1, { name: 'the quay door', leaf: true });  wall(41.2, 45.2, 3.6, 3.9, 2.4);                  // a door at the end of the quay: beyond it a path runs round the warehouse to the street
  // ---- the shed: tin on posts, a door to the south, one to the east, a window to the quay ------------------------------------------------
  const sh = (x0, x1, z0, z1, q) => solid('shed', 'sheet_metal', x0, x1, z0, z1, 2.7, { name: 'the shed', ...q }), X0 = 8, X1 = 15, Z0 = 6, Z1 = 11.4, t = 0.06;
  sh(X0, X1, Z0, Z0 + t, { y1: 1.05 }); sh(X0, X1, Z0, Z0 + t, { y0: 1.85 }); sh(X0, 10.4, Z0, Z0 + t, { y0: 1.05, y1: 1.85 }); sh(11.8, X1, Z0, Z0 + t, { y0: 1.05, y1: 1.85 }); solid('pane', 'glass', 10.4, 11.8, Z0 + 0.01, Z0 + 0.03, 1.85, { y0: 1.05, see: false, name: 'the shed window', pane: true });
  sh(X0, X0 + t, Z0, Z1); sh(X0, 10.6, Z1 - t, Z1); sh(12.1, X1, Z1 - t, Z1); sh(10.6, 12.1, Z1 - t, Z1, { y0: 2.1 }); sh(X1 - t, X1, Z0, 7.7); sh(X1 - t, X1, 9.0, Z1); sh(X1 - t, X1, 7.7, 9.0, { y0: 2.1 }); sh(X0 - 0.2, X1 + 0.2, Z0 - 0.25, Z1 + 0.25, { y0: 2.7, y1: 2.78, kind: 'shedroof' });
  solid('bench', 'board', 8.1, 8.85, 7.0, 10.6, 0.9, { thick: 4, name: 'the bench', hollow: true }); solid('stove', 'heavy_metal', 13.9, 14.6, 10.2, 11.0, 1.0, { name: 'the stove' });
  cover('shedS', 'the shed', X0, 10.6, Z1 - t, Z1, 2.7, false); cover('shedS2', 'the shed', 12.1, X1, Z1 - t, Z1, 2.7, false); cover('shedE', 'the shed', X1 - t, X1, Z0, 7.7, 2.7, false); cover('shedE2', 'the shed', X1 - t, X1, 9.0, Z1, 2.7, false); cover('shedN', 'the shed', X0, X1, Z0, Z0 + t, 2.7, false); cover('shedW', 'the shed', X0, X0 + t, Z0, Z1, 2.7, false);
  // ---- two cars, askew as they were left ----------------------------------------------------------------------------------------------------
  car(S, C, 'red', 'the red car', 20.6, 14.6, 1.83, {}); car(S, C, 'white', 'the white car', 30.2, 19.2, -0.42, { estate: true });
  // ---- what stands about -------------------------------------------------------------------------------------------------------------------
  const crate = (x0, x1, z0, z1, y1, q = {}) => solid('crate', 'board', x0, x1, z0, z1, y1, { thick: 2.2, hollow: true, name: 'the crates', ...q });
  crate(4.6, 6.2, 14.2, 15.6, 1.15); crate(4.9, 6.0, 15.75, 16.8, 1.0); cover('crW', 'the crates', 4.6, 6.2, 14.2, 16.8, 1.12, false);
  crate(16.6, 18.2, 8.2, 9.6, 1.15); crate(16.7, 18.1, 8.3, 9.5, 2.25, { y0: 1.15 }); crate(18.35, 19.5, 8.5, 9.6, 1.05); cover('crM', 'the crates', 16.6, 18.2, 8.2, 9.6, 2.25, false); cover('crM2', 'the crates', 18.3, 19.5, 8.5, 9.6, 1.05, false);
  crate(24.4, 26.0, 10.4, 11.8, 1.15); cover('crE', 'the crates', 24.4, 26.0, 10.4, 11.8, 1.15, false);
  wall(11.4, 17.4, 18.0, 18.28, 1.08, { kind: 'lowwall', name: 'the low wall' }); wall(11.4, 11.68, 16.6, 18.0, 1.08, { kind: 'lowwall', name: 'the low wall' }); cover('low', 'the low wall', 11.4, 17.4, 18.0, 18.28, 1.08, true); cover('lowW', 'the low wall', 11.4, 11.68, 16.6, 18.0, 1.08, true);
  for (const [x, z] of [[23.7, 6.7], [24.35, 6.75], [23.95, 7.3], [24.65, 7.35]]) solid('drum', 'packed', x - 0.29, x + 0.29, z - 0.29, z + 0.29, 0.9, { thick: 58, name: 'the drums' }); cover('drums', 'the drums', 23.4, 24.95, 6.4, 7.65, 0.95, true);
  solid('blocks', 'masonry', 3.2, 5.6, 9.2, 10.3, 1.0, { name: 'the blocks' }); cover('blocks', 'the blocks', 3.2, 5.6, 9.2, 10.3, 1.0, true);
  solid('skip', 'plate_steel', 5.0, 8.0, 21.4, 23.2, 1.35, { mm: 4, name: 'the skip', full: true }); cover('skip', 'the skip', 5.0, 8.0, 21.4, 23.2, 1.35, true);
  solid('pallets', 'heavy_timber', 33.9, 35.3, 13.4, 14.8, 1.15, { thick: 12, name: 'the pallets' }); cover('pallets', 'the pallets', 33.9, 35.3, 13.4, 14.8, 1.15, true);
  solid('container', 'plate_steel', 29.2, 35.3, 7.3, 9.75, 2.6, { mm: 2, name: 'the container', hollow: true }); cover('cont', 'the container', 29.2, 35.3, 7.3, 9.75, 2.6, true);
  solid('tyres', 'packed', 17.0, 18.2, 22.6, 23.8, 1.1, { thick: 40, name: 'the tyres' }); cover('tyres', 'the tyres', 17.0, 18.2, 22.6, 23.8, 1.1, true);
  for (const x of [5, 13, 21, 29.5, 37]) solid('bollard', 'heavy_metal', x - 0.2, x + 0.2, 0.55, 0.95, 0.72, { name: 'the bollard' });
  // ---- the range: planks on trestles, a frame with a sack --------------------------------------------------------------------------------------
  const tr = (x, z0, z1, y) => solid('trestle', 'board', x - 0.16, x + 0.16, z0, z1, y, { y0: y - 0.05, thick: 4, name: 'the plank', plank: true }); tr(LANE.x - 3.2, 1.7, 3.7, 0.86); tr(LANE.x - 8.2, 1.5, 3.9, 0.92); tr(LANE.x - 15.2, 1.4, 4.0, 0.95); tr(LANE.x - 25.0, 1.4, 4.0, 1.05);
  solid('table', 'board', 27.3, 28.1, 3.9, 5.2, 0.8, { y0: 0.74, thick: 4, name: 'the table', plank: true }); for (const z of [1.2, 4.3]) solid('post', 'heavy_timber', LANE.x - 12.08, LANE.x - 11.92, z - 0.08, z + 0.08, 2.7, { thick: 14, name: 'the post' }); solid('beam', 'heavy_timber', LANE.x - 12.08, LANE.x - 11.92, 1.2, 4.3, 2.7, { y0: 2.54, thick: 14, name: 'the beam' });
  // boards to shoot at: man-high at 25 metres, half as high at 15, a thin one to look through at 8
  for (const [d, z, w, h, y] of [[25.6, 1.7, 0.5, 1.75, 0], [25.6, 2.7, 0.5, 1.75, 0], [25.6, 3.7, 0.5, 1.75, 0], [15.9, 0.9, 0.42, 1.5, 0.25], [15.9, 4.45, 0.42, 1.5, 0.25]]) solid('target', 'board', LANE.x - d - 0.011, LANE.x - d + 0.011, z - w / 2, z + w / 2, y + h, { y0: y, thick: 2.2, name: 'the board', target: true });
  // ---- the street: houses, telephone box, lamp posts, the far ends -------------------------------------------------------------------------------
  const houses = [], windows = []; for (let i = 0; i < 11; i++) { const x0 = -16 + i * 6.4, x1 = x0 + 6.4; houses.push({ i, x0, x1, door: x0 + 1.15, shop: i === 7 ? 'chips' : i === 4 ? 'paper' : null, blind: false }); for (const [wx, y0, y1, w] of i === 7 || i === 4 ? [[1.6, 3.9, 5.5, 1.1], [4.7, 3.9, 5.5, 1.1]] : [[4.2, 0.95, 2.55, 1.5], [1.6, 3.9, 5.5, 1.0], [4.6, 3.9, 5.5, 1.0]]) windows.push({ id: windows.length, house: i, x: x0 + wx, y0, y1, w, z: 34.5, up: y0 > 3, lit: R() < 0.24, who: false }); }
  solid('houses', 'masonry', WORLD.x0, WORLD.x1, 34.5, 36, 6.6, { name: 'the houses' }); solid('phonebox', 'glass', 33.05, 33.95, 33.55, 34.45, 2.4, { see: false, name: 'the telephone box' }); for (const x of [-15.8, 53.8]) solid('end', 'none', x - 0.2, x + 0.2, 26, 36, 5, { shot: false }); wall(-16, -0.35, 26, 26.35, 2.4); wall(38, 54, 26, 26.35, 2.4); wall(53.65, 54, -0.4, 12, 2.6); solid('end', 'masonry', 53.8, 54.4, 12, 26, 6, { name: 'the warehouse' });
  const posts = [[4, 27.6], [29.6, 27.6], [16, 33.3], [44, 33.3]]; for (const [x, z] of posts) solid('lamppost', 'heavy_metal', x - 0.07, x + 0.07, z - 0.07, z + 0.07, 4.6, { name: 'the lamp post' });
  const lamps = [ // x y z, how far, how strong, colour. All of them can be shot out except the street's
    { id: 'shed', x: 13.4, y: 3.0, z: 11.9, r: 11, i: 1.0, kind: 'arm' }, { id: 'gate', x: 20.4, y: 3.35, z: 25.6, r: 11, i: 0.9, kind: 'arm' }, { id: 'lane', x: 14.4, y: 3.1, z: 5.3, r: 12, i: 1.1, kind: 'arm' }, { id: 'cont', x: 36.9, y: 4.2, z: 12, r: 13, i: 1.0, kind: 'arm' }, { id: 'wall', x: 0.5, y: 3.0, z: 4.9, r: 8, i: 0.8, kind: 'arm' }, ...posts.map(([x, z], i) => ({ id: 'street' + i, x, y: 4.9, z, r: 12, i: 1.0, kind: 'street' }))];
  const exits = [{ id: 'gate', name: 'the street', x: -11, z: 30.4, r: 3 }, { id: 'gate', name: 'the street', x: 52.4, z: 31.2, r: 3 }, { id: 'quay', name: 'the quay path', x: 49.6, z: 23.0, r: 3.0 }];
  return { world: WORLD, solids: S, covers: C, houses, windows, lamps, phone: { x: 33.5, z: 34.0, front: [33.5, 32.95] }, exits,
    /** which way out has he taken? The whole breadth of the street counts: nobody runs past it into nothing */
    out: (x, z) => z > 26.4 ? x < -8.6 ? exits[0] : x > 49.6 ? exits[1] : null : x > 45.6 && (z > 20.4 || x > 52.4) ? exits[2] : null, wet: (x, z) => z < 0.1,
    ground: (x, z) => 0, floor(x, z) { if (z > STREET.kerbN && z < STREET.kerbS) return 'tar'; if (z > 26.2) return 'flags'; if (z < 1.4) return 'stone'; if (x > X0 && x < X1 && z > Z0 && z < Z1) return 'boards'; if (z < 5.2 || x > 19.5 && x < 28 && z > 17) return 'setts'; return 'gravel'; } };
}
/** the place names men shout, nearest thing first */
export function placeName(map, x, z, near = 2.6) {
  let best = null, bd = near; for (const c of map.covers) { const cx = (c.x0 + c.x1) / 2, cz = (c.z0 + c.z1) / 2; let lx = x, lz = z; if (c.g) { const dx = x - c.g.x, dz = z - c.g.z; lx = dx * c.g.c - dz * c.g.s; lz = dx * c.g.s + dz * c.g.c; } const ex = Math.max(c.x0 - lx, 0, lx - c.x1), ez = Math.max(c.z0 - lz, 0, lz - c.z1), d = Math.hypot(ex, ez); if (d < bd) { bd = d; best = c.name; } }
  if (x > 8 && x < 15 && z > 6 && z < 11.4) return 'in the shed'; if (best) return best; if (z > 26) return 'the street'; if (z < 4.6) return 'the quay'; if (x > 20 && x < 27.5 && z > 21) return 'the gate'; return null;
}
/** a thing by the name one would give it in a sentence: "through the wall of the shed" */
export function thingName(b) { if (!b) return null; if (b.kind === 'windscreen') return `the windscreen of ${b.name}`; if (b.kind === 'carglass') return `the side window of ${b.name}`; if (b.kind === 'rearglass') return `the rear window of ${b.name}`; if (b.kind === 'seats') return `the seats of ${b.name}`; if (b.kind === 'shed') return 'the wall of the shed'; return b.name || null; }
export { toWorld };
