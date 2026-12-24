// The Hook as numbers, in the shapes src/layout.js has always exported, so that car, collisions, people, camera and tests read it without knowing the difference. No three.js.
// In the shape 'evening' everything of the present street between X -93.4 and -41.4 comes from the present layout itself (layout0.js), unchanged; the rest is made from map.json.
import * as NOW from '../layout0.js';
import { EVENING, QUAY, STRETCH, ROADS, DRIVES, LANES, PLOTS, POINTS, RAILS, EDGES, WATER as WATERS, LOOPS, ENDS, CORNER, DOORS as GATES0, plot, front, at, yawOf } from './fit.js';
import { K, SURF, kerbDist, bandDist, laneDist, walkDist, bare, height, surface, ground, dip, DIPS as HOLLOWS, DROPS, RAISED, polyDist, BOX as WORLD, streetH } from './ground.js';
import { MADE } from './made.js';
import { ROADFILES } from './roads/all.js';
import { SPEC, HOMES, rng, seedOf } from './spec.js';
export { SURF, kerbDist, bandDist, laneDist, walkDist, bare, height, surface, ground, dip, streetH, QUAY, EVENING, STRETCH, WORLD, ENDS, LANES, CORNER };
const inStretch = (x, z) => EVENING && x > STRETCH.x0 - .3 && x < STRETCH.x1 + .1 && z > STRETCH.z0 - .1 && z < STRETCH.z1 + .1, { hypot, abs, min, max, sin, cos, PI } = Math;
/** the present street's measures: yard.js, the evening and jobs.js go on reading them. Nothing of the Hook uses them */
export const DIM = NOW.DIM, { NORTH, WEST, EAST, CLOSE, SHED, PARAPET, YARD, HILLWALLS, GRAVEL, WALL_T, BOX } = NOW, WATER = K.WATER;

// ---------------------------------------------------------------- things that never move
export const STATICS = []; let nid = 0;
const put = o => { o.id = 'h' + nid++; STATICS.push(o); return o; };
const turned = (name, x, z, hx, hz, yaw, y0, h, mat, more) => put({ kind: 'box', x, z, hx, hz, yaw, y0, h, mat, name, ...more }), post = (name, x, z, r, h, mat, more) => put({ kind: 'post', x, z, r, y0: height(x, z), h, mat, name, ...more });
// the present street keeps its solids and their numbers; what reaches out of it is cut off at its edge, and the long warehouse gives way to what is left of it
if (EVENING) for (const s of NOW.STATICS) { const long = /^(quay_north|lane_wall_s)$/.test(s.name); if (s.name === 'warehouse' || /^(harbour_wall|net_store|hill_wall|lane_wall_n|guard_stone|dock_wall)/.test(s.name)) continue; if (long) { const x0 = max(s.x - s.hx, s.name === 'quay_north' ? -93.3 : STRETCH.x0), x1 = min(s.x + s.hx, STRETCH.x1 - .02); STATICS.push({ ...s, x: (x0 + x1) / 2, hx: (x1 - x0) / 2 }); continue; } if (s.name === 'phone_box' || /^phone_wall/.test(s.name)) continue; if (inStretch(s.x, s.z)) STATICS.push(s); }
/** a point of a building's own frame: u along the front from its left foot, w out of it */
const of = (F, u, w) => [F.x + F.rx * u + F.nx * w, F.z + F.rz * u + F.nz * w], block = (name, F, u0, u1, w0, w1, y0, h, mat, more) => { const [x, z] = of(F, (u0 + u1) / 2, (w0 + w1) / 2); return turned(name, x, z, (u1 - u0) / 2, (w1 - w0) / 2, F.yaw, y0, h, mat, more); };
export const BUILT = [];   // plots that stand: { id, spec }
const STONE = new Set(['dock_customs', 'dock_harbour_board', 'priests_house']), STEEL = new Set(['cold_stores', 'dent_4', 'cs_garage', 'lot_hut', 'landing_shelter', 'cammack_lockups', 'cammack_lockups_s', 'dent_2']), WOOD = new Set(['iveson_hut', 'ice_hut', 'pigeon_loft', 'quay_smokehouse', 'quay_net_store']);
for (const [id, s] of SPEC) { const F = s.F, mat = STONE.has(id) ? 'stone' : STEEL.has(id) ? 'steel' : WOOD.has(id) ? 'wood' : 'brick', y0 = s.base - max(s.drop, s.backDrop) - .2, H = s.base + s.eaves + (s.roof === 'flat' ? .4 : s.rise * .6) - y0, name = 'house_' + id; BUILT.push(id);
  if (id === 'cold_stores') { block(name, F, 124, 170, -F.d, 0, y0, H, mat); block(name, F, 0, 124, -F.d, 0, y0, H, mat); STATICS.length -= 2; const N = plot[id].notch, u = p => (p[0] - F.x) * F.rx + (p[1] - F.z) * F.rz, a = min(...N.map(u)), b = max(...N.map(u)); block(name, F, 0, a, -F.d, 0, y0, H, mat); block(name, F, b, F.w, -F.d, 0, y0, H, mat); block(name, F, a, b, -F.d, -15.375, y0, H, mat); continue; }
  if (id === 'evening_end') { turned(name, -47.7, 48.75, 2.3, 13.25, 0, y0, H, mat); turned(name, -44.92, 48.9, .8, 13.1, Math.atan2(3.64, 26.5), y0, H, mat); turned(name, -44.4, 57.5, 2.2, 4.4, 0, y0, H, mat); continue; }
  if (id === 'landing_shelter') { block('shelter_back', F, 0, F.w, -F.d, -F.d + .12, y0, H, mat); for (const u of [.06, F.w - .06]) block('shelter_side', F, u - .06, u + .06, -F.d, -.3, y0, H, mat); block('shelter_seat', F, .3, F.w - .3, -F.d + .12, -F.d + .52, s.base, .46, 'wood'); continue; }
  if (id === 'qs_corner_store') { const c = 1.7; block(name, F, 0, F.w - c, -F.d, 0, y0, H, mat); block(name, F, F.w - c, F.w, -F.d, -c, y0, H, mat); const [x, z] = of(F, F.w - c, -c); turned(name, x, z, c * .7071, c * .7071, F.yaw + PI / 4, y0, H, mat); continue; }   // its corner is cut off where the bend comes close
  if (id === 'dock_gate') { block(name, F, 0, 7, -F.d, 0, y0, H, mat); block('dock_gates', F, 7, F.w, -F.d, -F.d + .7, y0, s.base + 3.6 - y0, 'steel'); block('dock_pier', F, F.w - .3, F.w + .35, -F.d, 0, y0, s.base + 3.1 - y0, 'brick'); block('dock_pole', F, 6.75, 19.7, -.62, -.38, s.base - .2, 1.35, 'steel'); continue; }
  if (id === 'cs_garage') { const R = [120, 130].map(() => 0); void R; block(name, F, 0, 44, -F.d, 0, y0, H, mat); block(name, F, 54, F.w, -F.d, 0, y0, H, mat); block(name, F, 44, 54, -F.d, -7, y0, H, mat); block('garage_office', F, 44, 54, -7, 0, y0, s.base + 3.2 - y0, 'brick'); continue; }
  block(name, F, 0, F.w, -F.d, 0, y0, H, mat); if (s.wing) { const w = s.wing, u0 = w.side ? 0 : F.w - w.w; block('wing_' + id, F, u0, u0 + w.w, -F.d - w.len, -F.d, s.base - s.backDrop - .3, w.h + s.backDrop + 1.2, 'brick'); } }

// ---- walls, fences, rails, quay edges: pieces of at most 6 m, each stepping with the ground. { k, F-like frame, l, y0 = foot, top, gate }
const KIND = { quay: [.36, .3, 'wood'], parapet: [1.1, .36, 'stone'], end: [2.1, .1, 'wood'], school: [1.75, .23, 'steel'], pales: [1.15, .08, 'wood'], iron: [2.4, .1, 'steel'], dock: [3.1, .35, 'brick'], mouth: [3.1, .35, 'brick'], rail: [1.15, .25, 'steel'], low: [.62, .23, 'brick'], ginnel: [1.95, .23, 'brick'], works: [2.5, .33, 'brick'], yard: [1.9, .23, 'brick'], garden: [1.35, .23, 'brick'], brick: [2.1, .23, 'brick'], side: [1.95, .16, 'wood'], party: [1.75, .23, 'brick'] };
export const WALLS = [];
{ const near = (x, z) => { let y = bare(x, z); return y < -3 ? .1 : y; }, wall = (k, a, b, o = {}) => { const [h, t, mat] = KIND[k], L = hypot(b[0] - a[0], b[1] - a[1]); if (L < .05) return; const n = max(1, Math.ceil(L / (k === 'quay' ? 12 : 6))), dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L, nx = dz, nz = -dx; for (let i = 0; i < n; i++) { const p = [a[0] + dx * L * i / n, a[1] + dz * L * i / n], q = [a[0] + dx * L * (i + 1) / n, a[1] + dz * L * (i + 1) / n], g = [.02, .5, .98].flatMap(s => [.25, -.4].map(w => near(p[0] + (q[0] - p[0]) * s + nx * w, p[1] + (q[1] - p[1]) * s + nz * w))), lo = min(...g), hi = max(...g), l = L / n, e = l > .3 ? .01 : 0;
    const W = { k, x: q[0], z: q[1], yaw: Math.atan2(nx, nz), nx, nz, rx: -dx, rz: -dz, l, t, lo: lo - .25, foot: near((p[0] + q[0]) / 2 + nx * .25, (p[1] + q[1]) / 2 + nz * .25), top: hi + h, gate: o.gate || null, of: o.of || null, i: WALLS.length }; WALLS.push(W); W.solid = turned((o.gate ? 'gate_' : 'wall_') + k, (p[0] + q[0]) / 2 - nx * t / 2, (p[1] + q[1]) / 2 - nz * t / 2, l / 2 + e, t / 2, W.yaw, W.lo, W.top - W.lo, mat, { ...(k === 'quay' ? { low: true } : {}), ...(o.gate ? { gate: o.gate } : {}) }); } };
  for (const [k, x0, z0, x1, z1, gate, yard] of MADE.walls) wall(k, [x0, z0], [x1, z1], { gate, of: yard });
  // round a bend the wall is made of short pieces: they keep the height of the piece before them, so that its top does not look like battlements
  for (let i = 1; i < WALLS.length; i++) { const p = WALLS[i - 1], q = WALLS[i]; if (q.k !== p.k || q.gate || q.l > 1.3 && p.l > 1.3 || hypot(p.x - q.x - q.rx * q.l, p.z - q.z - q.rz * q.l) > .05 && hypot(q.x - p.x, q.z - p.z) > q.l + .05) continue; if (q.l <= 1.3 && abs(p.top - q.top) < .45) { q.top = p.top; q.solid.h = q.top - q.lo; } }
  // where the edge of the basin turns away from the water the timber of one side goes on over the corner
  for (const q of WALLS) if (q.k === 'quay' && WALLS.some(v => v !== q && v.k === 'quay' && hypot(q.x + q.rx * q.l - v.x, q.z + q.rz * q.l - v.z) < .05 && v.rx * q.nx + v.rz * q.nz > .8)) q.on = true; }
/** gates and back doors: { id, plot, x, z, yaw (which way one looks out of it), w, kind, wall } */
export const YARDGATES = MADE.gates.map(([id, p, x, z, yaw, w, kind]) => ({ id, plot: p, x, z, yaw, w, kind, ...(id === 'd_cl_2' ? { locked: 'a padlock: the old school stays shut' } : {}) }));
// rails and other bars the map names
for (const r of RAILS) if (!/bridge/.test(r.id)) { const [a, b] = r.pts, l = hypot(b[0] - a[0], b[1] - a[1]), gap = r.id === 'rail_landing'; for (const [s, e] of gap ? [[0, .42], [.58, 1]] : [[0, 1]]) { const m = (s + e) / 2, x = a[0] + (b[0] - a[0]) * m, z = a[1] + (b[1] - a[1]) * m; turned('rail', x, z, l * (e - s) / 2, .04, Math.atan2(-(b[1] - a[1]), b[0] - a[0]), max(bare(x, z), .1), r.height_m, 'steel', { rail: r.id }); } if (gap) turned('gate_gangway', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, l * .08, .04, Math.atan2(-(b[1] - a[1]), b[0] - a[0]), .1, 1.0, 'steel'); }
for (const v of POINTS.vaults) { const L = LANES.find(r => r.id === v.way), y = bare(v.x, v.z), along = v.yaw; turned('vault_' + v.id.slice(6), v.x, v.z, L.half - .02, .12, along, y - .3, v.height_m + .3, 'wood', { vault: v.id }); }
// the three ends of the map: boards across the road
for (const e of ENDS) turned('road_closed', e.at[0], e.at[1], e.half, .08, e.yaw, bare(...e.at) - .1, 1.25, 'stone');
{ const [x, z] = at(549.5, 197.5); turned('tea_stall', x, z, 1.5, 1.4, yawOf(270), bare(x, z), 2.5, 'wood'); }
if (!EVENING) { const [x, z] = at(116.0, 34.5); turned('bus_shelter', x - .0, z - .55, 1.6, .06, yawOf(90), bare(x, z), 2.3, 'steel'); }

// ---- street furniture. LAMPS: post at x, z; the arm reaches over the road along yaw
export const LAMPS = [], POLES = EVENING ? NOW.POLES.filter(p => inStretch(p.x, p.z)) : [];
const toRoad = (x, z) => { let b = 1e9, y = 0; for (const r of DRIVES) for (let i = 1; i < r.P.length; i++) { const [ax, az] = r.P[i - 1], [bx, bz] = r.P[i], l = hypot(bx - ax, bz - az), t = max(0, min(l, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / l)), qx = ax + (bx - ax) * t / l, qz = az + (bz - az) * t / l, d = hypot(x - qx, z - qz) - r.half; if (d < b) { b = d; y = Math.atan2(qx - x, qz - z); } } return y; };
if (EVENING) { let k = 0; const mine = NOW.STATICS.filter(s => s.name === 'lamp_post'); NOW.LAMPS.forEach(l => { if (l.yard) { LAMPS.push(l); return; } const s = mine[k++]; if (inStretch(l.x, l.z)) LAMPS.push(l); void s; }); }
/** the map puts some columns a little inside a rounded kerb: those are set back to 45 cm behind it. Said here, so that the check can name them */
export const MOVED = [];
const behind = (p, id, least = .3, to = .45) => { let { x, z } = p, d = kerbDist(x, z); if (d >= least) return p; const x0 = x, z0 = z; for (let i = 0; i < 40 && Math.abs(d - to) > .01; i++) { const e = .05, gx = kerbDist(x + e, z) - kerbDist(x - e, z), gz = kerbDist(x, z + e) - kerbDist(x, z - e), l = hypot(gx, gz) || 1; x += gx / l * (to - d) * .7; z += gz / l * (to - d) * .7; d = kerbDist(x, z); } { const e = .05, o = {}, b = bandDist(x, z, o); if (b > -.9 && b < 0) { const gx = bandDist(x + e, z) - bandDist(x - e, z), gz = bandDist(x, z + e) - bandDist(x, z - e), l = hypot(gx, gz) || 1; x += gx / l * (-.17 - b); z += gz / l * (-.17 - b); } }   /* where the pavement is narrow: at its back, so that two can pass */ MOVED.push({ id, by: +hypot(x - x0, z - z0).toFixed(2) }); return Object.assign(p, { x: +x.toFixed(3), z: +z.toFixed(3) }); };
/** no column in the line of a door: it stands at least 80 cm to the side of a house door, 1.9 m of a loading door. Eight of the map's stood there */
const aside = (l, yaw) => { const ax = Math.cos(yaw), az = -Math.sin(yaw); for (const d of GATES0) { const x = d.x - l.x, z = d.z - l.z, u = x * ax + z * az, w = -x * Math.sin(yaw) - z * Math.cos(yaw), least = /loading|garage|gate|workshop/.test(d.kind) ? 1.9 : .8; if (w < 0 || w > 4 || Math.abs(u) >= least) continue; const by = u > 0 ? u - least : u + least; l.x = +(l.x + ax * by).toFixed(3); l.z = +(l.z + az * by).toFixed(3); MOVED.push({ id: l.id, by: +Math.abs(by).toFixed(2) }); return; } };
for (const l of POINTS.lamps) { behind(l, l.id); if (!/ginnel|yards_lane/.test(l.road)) aside(l, toRoad(l.x, l.z)); const yaw = toRoad(l.x, l.z), foot = /ginnel|yards_lane/.test(l.road) && kerbDist(l.x, l.z) > 1.6; post('lamp_post', l.x, l.z, .11, 5.7, 'concrete'); LAMPS.push({ x: l.x, z: l.z, yaw, h: 5.7, mat: 'concrete', warm: 1, map: l.id, foot }); }
/* posts.js takes the lamps in the order of their posts; the yard lamp, which has a post of another name, comes last */ LAMPS.sort((a, b) => (a.yard ? 2 : a.map ? 1 : 0) - (b.yard ? 2 : b.map ? 1 : 0));
export const PHONES = POINTS.phones.map(p => { const yaw = toRoad(p.x, p.z); return { ...p, yaw }; }), PHONE = PHONES.find(p => p.id === 'phone_parade');
for (const p of PHONES) turned('phone_box', p.x, p.z, .46, .46, p.yaw, height(p.x, p.z) - .05, 2.5, 'steel', p === PHONE ? { only: 'car' } : undefined);
{ const P = PHONE, c = cos(P.yaw), s = sin(P.yaw), q = (n, u, w, hu, hw) => turned('phone_wall_' + n, P.x + c * u + s * w, P.z - s * u + c * w, hu, hw, P.yaw, height(P.x, P.z) - .05, 2.5, 'steel', { only: 'foot' }); q('back', 0, -.33, .46, .11); q('e', .44, 0, .02, .46); q('w', -.44, 0, .02, .46); }
export const PILLARS = POINTS.furniture.filter(f => f.kind === 'pillar_box').map(f => ({ x: f.x, z: f.z, yaw: toRoad(f.x, f.z) })), PILLAR = PILLARS[0]; for (const p of PILLARS) post('pillar_box', p.x, p.z, .24, 1.55, 'steel');
export const MOORINGS = POINTS.bollards.filter(b => b.edge && kerbDist(b.x, b.z) > .3 && !PLOTS.some(p => p.on_quay_apron && polyDist(p.P, b.x, b.z) < .5)); for (const b of MOORINGS) post('mooring', b.x, b.z, .17, .55, 'steel');
/** the pole of a finished road and the wires that hang from it to the eaves round about: { a, b = [x, y, z], sag, pole = number in POLES }. world/life.js draws them (JOIN.md) */
export const WIRES = [];
const pole = (id, u, w, h = 8.2) => { const s = SPEC.get(id); if (!s) return () => { }; const [x, z] = of(s.F, u, w), y = bare(x, z); POLES.push({ x, z, h, yaw: s.F.yaw }); post('telegraph_pole', x, z, .13, h, 'wood'); const k = POLES.length - 1; return (to, u, v, w = .06) => { const q = SPEC.get(to); if (!q) return; const [X, Z] = of(q.F, u, w); WIRES.push({ a: [x, y + h - 1.1, z], b: [X, q.base + v, Z], sag: .3 + hypot(X - x, Z - z) * .012, pole: k }); }; };
export const BENCHES = [], BOLLARDS = EVENING ? NOW.BOLLARDS.filter(b => inStretch(b.x, b.z)) : [], SIGNPOSTS = [];
{ // two posts at each end of every foot way, so that no car goes in (map note)
  for (const r of LANES) for (const [i, j] of [[0, 1], [r.P.length - 1, r.P.length - 2]]) { const [ax, az] = r.P[i], [bx, bz] = r.P[j], l = hypot(bx - ax, bz - az), ux = (bx - ax) / l, uz = (bz - az) / l; let t = 0; while (t < l && bandDist(ax + ux * t, az + uz * t) < .1) t += .1; const x = ax + ux * (t + .5), z = az + uz * (t + .5); if (r.half < .8) { post('bollard', x, z, .1, .95, 'steel'); BOLLARDS.push({ x, z }); } else for (const s of [-1, 1]) { const o = r.half > 1.4 ? .55 : .5, X = x + uz * o * s, Z = z - ux * o * s; post('bollard', X, Z, .1, .95, 'steel'); BOLLARDS.push({ x: X, z: Z }); } } }
/** where plates with street names hang: { x, z, yaw, text } on the wall next to the point of the map */
export const PLATES = POINTS.plates.map(p => ({ ...p, yaw: toRoad(p.x, p.z) }));

// ---------------------------------------------------------------- steps and floors that are built up
{ const s = SPEC.get('chapel'); if (s) { const d = s.F.door, top = s.base + .5; RAISED.push({ x: d.x, z: d.z, r: 3, f: (x, z) => { const u = (x - d.x) * cos(d.yaw) - (z - d.z) * sin(d.yaw), w = (x - d.x) * sin(d.yaw) + (z - d.z) * cos(d.yaw); if (abs(u) > 1.9 || w < 0 || w > 2.05) return null; const k = w < 1.25 ? 3 : w < 1.65 ? 2 : 1, y = s.base + .5 * k / 3; return y > bare(x, z) ? min(y, top) : null; } }); } }

{ // the stair at the side of the net store up to the Widow's office: seventeen steps and a landing, a rail on the open side
  const s = SPEC.get('quay_net_store'), F = s.F, H = 3.4, run = 5.2, n = 17, uw = (x, z) => [(x - F.x) * F.rx + (z - F.z) * F.rz - F.w, (x - F.x) * F.nx + (z - F.z) * F.nz], [cx, cz] = of(F, F.w + .7, -3.6);
  RAISED.push({ x: cx, z: cz, r: 5, f: (x, z) => { const [u, w] = uw(x, z); if (u < 0 || u > 1.3 || w > -.2 || w < -7.4) return null; const k = Math.min(n, Math.floor((-w - .2) / run * n) + 1); return s.base + H * k / n; } }); block('stair_rail', F, F.w + 1.24, F.w + 1.32, -7.4, -.2, s.base - .1, H + 1, 'wood'); block('stair_end', F, F.w, F.w + 1.32, -7.48, -7.4, s.base, H + 1, 'wood'); }

// ---------------------------------------------------------------- things a man could shove and a car sends flying
const KINDS = { cone: { r: .17, h: .72, mass: 3 }, bin: { r: .24, h: .86, mass: 13 }, dustbin: { r: .24, h: .66, mass: 9 }, crate: { hx: .3, hz: .2, h: .24, mass: 6 }, bench: { hx: .85, hz: .27, h: .84, mass: 45 }, drum: { r: .29, h: .88, mass: 22 }, tyre: { r: .31, h: .175, mass: 9 } };
export const LOOSE = EVENING ? NOW.LOOSE.filter(l => inStretch(l.x, l.z)) : []; const loose = (kind, x, z, yaw = 0, more) => { const o = { id: 'k' + LOOSE.length, kind, x: +x.toFixed(3), z: +z.toFixed(3), yaw: +yaw.toFixed(3), ...KINDS[kind], ...more }; if (o.hx) o.r = +(hypot(o.hx, o.hz) * .85).toFixed(3); LOOSE.push(o); return o; };
const wide = (x, z, r) => !STATICS.some(s => { const dx = x - s.x, dz = z - s.z; if (abs(dx) > 90 || abs(dz) > 90) return false; if (s.kind === 'post') return hypot(dx, dz) < s.r + r; const c = cos(s.yaw || 0), n = sin(s.yaw || 0); return abs(dx * c - dz * n) < s.hx + r && abs(dx * n + dz * c) < s.hz + r; });
for (const e of ENDS) { const c = cos(e.yaw), s = sin(e.yaw); for (const u of [-4.2, -1.6, 1.3, 4.4]) loose('cone', e.at[0] + c * u + s * .9, e.at[1] - s * u + c * .9, u); }
{ // the map scatters 1,596 things; a car that sends each of them flying is too dear, so of dustbins and fish boxes one in some is a real thing, and only where 1.1 m of pavement stay free
  const every = { dustbin: 6, crates: 14, fish_boxes: 5, bench: 14 }, n = {}; for (const p of POINTS.props) { const k = every[p.kind]; if (!k || inStretch(p.x, p.z)) continue; n[p.kind] = (n[p.kind] ?? 0) + 1; if (n[p.kind] % k) continue; const d = kerbDist(p.x, p.z), b = bandDist(p.x, p.z); if (d < .15 || b > 0 || laneDist(p.x, p.z) < .6) continue; const kind = { dustbin: 'dustbin', crates: 'crate', fish_boxes: 'crate', bench: 'bench' }[p.kind], toWall = -b - .35; // against the wall
    const e = .1, gx = (bandDist(p.x + e, p.z) - bandDist(p.x - e, p.z)) / (2 * e), gz = (bandDist(p.x, p.z + e) - bandDist(p.x, p.z - e)) / (2 * e), l = hypot(gx, gz) || 1, x = p.x + gx / l * toWall, z = p.z + gz / l * toWall; if (l < .5 || !wide(x, z, .33) || DOORS0().some(q => hypot(q.x - x, q.z - z) < 1.3)) continue; const yaw = Math.atan2(-gx, -gz); if (kind === 'bench') { if (d + toWall < 1.6) continue; const o = loose('bench', x, z, yaw); BENCHES.push({ x: o.x, z: o.z, yaw }); } else loose(kind, x, z, yaw + ((n[p.kind] * 37) % 10 - 5) * .03); } }
{ // what the roads put on their own pavements (roads/*.js, stand): u along the front of a plot, w out from it. thing = loose, flies when hit (false if there is no room for it); post and box = fixed, with a body
  const K = { EVENING, width: id => SPEC.get(id)?.F.w ?? 0, pole, thing(kind, id, u, w, turn = 0) { const s = SPEC.get(id); if (!s) return false; const [x, z] = of(s.F, u, w); if (!wide(x, z, .3) || kerbDist(x, z) < .15) return false; loose(kind, x, z, s.F.yaw + turn); return true; },
    post(name, id, u, w, r, h, mat = 'steel') { const s = SPEC.get(id); if (s) post(name, ...of(s.F, u, w), r, h, mat); }, box(name, id, u0, u1, w0, w1, h, mat = 'stone') { const s = SPEC.get(id); if (s) block(name, s.F, u0, u1, w0, w1, height(...of(s.F, (u0 + u1) / 2, (w0 + w1) / 2)) - .1, h + .1, mat); } };
  for (const r of Object.values(ROADFILES)) r.stand(K); }
function DOORS0() { return GATES0; }

// ---------------------------------------------------------------- doors: { id, plot, x, z, yaw, kind, number, locked, w } as the map has them, and the yards' gates
export const DOORS = GATES0.map(d => ({ ...d }));

// ---------------------------------------------------------------- parked cars: every legal place, and which of them are taken
const EW = PI / 2;
/** { x, z, yaw, road }: a metre from the kerb, not within 11 m of a corner, not before a gate, a drop, a phone or a rank */
export const PLACES = []; { const gates = [...DROPS, ...GATES0.filter(d => d.vehicle_access)]; for (const r of DRIVES) { if (r.id === 'quay_street' && !EVENING || r.bridge || r.id === 'back_parade') continue; for (const side of r.half < 4 ? [1] : [1, -1]) for (let i = 1; i < r.P.length; i++) { const [ax, az] = r.P[i - 1], [bx, bz] = r.P[i], l = hypot(bx - ax, bz - az), ux = (bx - ax) / l, uz = (bz - az) / l; for (let t = 5.5; t < l - 4; t += 6.4) { const o = side * (r.half - 1.02), x = ax + ux * t + uz * o, z = az + uz * t - ux * o; if (inStretch(x, z) || !(kerbDist(x, z) < -.85) || CORNER.some(c => hypot(c[0] - x, c[1] - z) < 12 + r.half) || gates.some(g => hypot(g.x - x, g.z - z) < 5.6 + (g.w ?? 2)) || ENDS.some(e => hypot(e.at[0] - x, e.at[1] - z) < 14) || (x - WORLD.x0 < 40 && z < -95) || bz < -168 && z < -170 || x > 298) continue; PLACES.push({ x, z, yaw: Math.atan2(ux, uz) + (side > 0 ? 0 : PI), road: r.id }); } } } }
/** the cars for sale in the lot: { x, z, yaw } in two rows, noses to the road */
export const FORSALE = [[172.5, 362.5], [176.2, 362.5], [179.9, 362.5], [183.6, 362.5], [174.5, 387], [178.2, 387], [181.9, 387], [189.3, 387], [193, 387]].map(([a, b], i) => { const [x, z] = at(a, b); return { x, z, yaw: yawOf(i < 4 ? 180 : 0) + [.03, -.02, .01, -.04][i % 4] }; });
export const PARKED = [], car = (model, tint, x, z, yaw) => PARKED.push({ id: 'p' + PARKED.length, model, tint, x: +x.toFixed(3), z: +z.toFixed(3), yaw: +yaw.toFixed(4) });
if (EVENING) for (const p of NOW.PARKED) if (p.x > STRETCH.x0 + 3 && p.x < STRETCH.x1 - 2 && p.z > 20 && p.z < 36) car(p.model, p.tint, p.x, p.z, p.yaw);
{ const share = { north_road: .20, chapel_lane: .16, quay_road: .14, coldstore_road: .13, dock_road: .10, warehouse_row: .10, basin_top: .10, basin_road: .07 }, R = rng(1990); let last = null; for (const p of PLACES) { if (!R.p(share[p.road] ?? 0)) continue; const vans = /dock|ware|basin|cold/.test(p.road), m = vans && R.p(.45) ? 4 : R.pick([1, 2, 3, 5, 1, 2, 3]); void last; car(last === m && m !== 4 ? m % 3 + 1 : m, R.i(3), p.x + R.r(-.05, .05), p.z + R.r(-.05, .05), p.yaw + R.r(-.02, .02)); last = m; } FORSALE.forEach((p, i) => car([1, 3, 2, 5, 3, 1, 5, 2, 3][i], i % 3, p.x, p.z, p.yaw)); }

// ---------------------------------------------------------------- walkers' ways, street lines, traffic
export const WALKS = MADE.walks.map(([name, ...pts]) => { const a = pts[0], b = pts[pts.length - 1], loop = hypot(a[0] - b[0], a[1] - b[1]) < .01; if (loop) return { name, loop: true, pts: pts.slice(0, -1) }; const side = pts.map(([x, z], i) => { const p = pts[max(0, i - 1)], q = pts[min(pts.length - 1, i + 1)], l = hypot(q[0] - p[0], q[1] - p[1]) || 1; return [+(x + (q[1] - p[1]) / l * -.42).toFixed(2), +(z + (q[0] - p[0]) / l * .42).toFixed(2)]; }); return { name, loop: true, pts: [...pts, ...side.reverse()] }; });   // a way that ends at the edge of the map goes there and back, an arm's length apart
export const LINES = [...DRIVES.map(r => ({ name: r.id + (r.bridge ? '_bridge' : ''), pts: r.P.map(p => [...p]), width: r.half * 2 })), ...LANES.map(r => ({ name: r.id, pts: r.P.map(p => [...p]), width: r.half * 2, foot: true })), ...(EVENING ? [NOW.LINES.find(l => l.name === 'yard_gate')] : [])];
/** loops for the traffic, clockwise or not, along the middle of the road: traffic.js puts each lane T.lane beside it (JOIN.md) */
export const TRAFFIC = Object.entries(LOOPS).map(([name, pts]) => ({ name, pts: pts.slice(0, -1) }));
export const BOUNDS = { x0: -108, x1: 300, z0: -172, z1: 464 };

// ---------------------------------------------------------------- places the game needs
const FD = id => { const d = GATES0.find(q => q.id === id); return { x: d.x + sin(d.yaw) * .55, z: d.z + cos(d.yaw) * .55, yaw: d.yaw + PI }; }, by = (id, name) => { const d = FD(id), y = d.yaw + PI, s = sin(y), c = cos(y); let t = 0; while (t < 6 && kerbDist(d.x + s * t, d.z + c * t) > 0) t += .05; const kx = d.x + s * t, kz = d.z + c * t; return { name, ...d, kerb: { x: kx, z: kz }, park: { x: kx + s * 1.05, z: kz + c * 1.05, yaw: y + EW } }; };
export const CORNERS = EVENING ? NOW.CORNERS.filter(c => inStretch(c.x, c.z)) : [];
const start = EVENING ? NOW.SPOTS : { car: { x: -72.0, z: 26.0, yaw: -EW }, frank: { x: -89, z: 31.9, yaw: PI }, boxes: [], bay: { x: -60, z: 30, yaw: 0 }, doors: [] };
/** SPOTS.doors: the same names jobs.js knows; each now at a door of the map */
export const SPOTS = { ...start, doors: [by('d_quay_4', 'cafe'), by('d_nr_36', 'shop'), by(EVENING ? 'd_qs_9' : 'd_qs_9', 'launderette'), ...(EVENING ? [NOW.SPOTS.doors.find(d => d.name === 'office')] : [by('d_qs_1', 'office')]), by('d_qs_13', 'chandler')] };
// ---------------------------------------------------------------- what only the picture asks for
/** true: this is the Hook, not the present block (world.js, ground.js, life.js, traffic.js, pvsbake.js ask) */
export const HOOK = true;
/** the present block's own numbers, for its own builders */
export { NOW };
/** hollows with water: [x, z, half length along X, half length along Z, depth], as the present block has them; in the kept piece its own */
export const DIPS = [...HOLLOWS.map(([x, z, rx, rz, d, ux, uz]) => abs(ux) > abs(uz) ? [x, z, rx, rz, d] : [x, z, rz, rx, d]), ...(EVENING ? NOW.DIPS.filter(d => inStretch(d[0], d[1])) : [])];
/** the frame of the picture that says where water stands: [x0, z0, wide, deep] in metres, 8 points to the metre */
export const FRAME = [-120, -184, 424, 656];
/** the table of what is seen from where (world/clusters.js VIEW): squares of 4 m */
export const VIEW = { x: -116, z: -180, cell: 4, nx: 105, nz: 162, top: 5.3 };
/** seas and basin as [x0, x1, z0, z1], and whether water lies within `far` metres: the mirror of the harbour is only drawn then */
export const SEAS = [[-420, -106.6, -260, 560], ...WATERS.filter(w => !/sea/.test(w.id)).map(w => [min(...w.P.map(p => p[0])), max(...w.P.map(p => p[0])), min(...w.P.map(p => p[1])), max(...w.P.map(p => p[1]))])];
export const nearWater = (x, z, far = 60) => WATERS.some(w => polyDist(w.P, x, z) < far);
/** where an eye can be: on everything one can walk or drive on, in the yards beside it, two metres beyond */
export const eyeZone = (x, z) => x > BOUNDS.x0 - 4 && x < BOUNDS.x1 + 4 && z > BOUNDS.z0 - 4 && z < BOUNDS.z1 + 4 && (walkDist(x, z) < 2 || inStretch(x, z) || surface(x, z) !== SURF.GRASS);
/** does the light baked for the present block reach here? (light_a, light_b, light_g: X -128..128, Z -48..80) */
export const lightKnown = b => { const P = b.p.a; return P[0] > -120 && P[0] < 120 && P[2] > -44 && P[2] < 72; };
/** houses that borrow the room of world/cafe.js behind their glass (rooms.js): the caff, the Copper Kettle, and the fish shop with its range */
export const CAFES = [['bp_chippy', .28, true], ['quay_caff', EVENING ? 3.6 : 3.6, false], ['qs_copper_kettle', -.1, false]].filter(([id]) => SPEC.has(id)).map(([id, u, chip]) => { const s = SPEC.get(id), F = s.F; return { x: +(F.x + F.rx * u).toFixed(3), y: +(s.base + .02).toFixed(3), z: +(F.z + F.rz * u).toFixed(3), yaw: +F.yaw.toFixed(5), chip }; });
/** where passers-by stop for a while (people/who.js): shop windows, doors, telephones, the water, the notice at the chapel */
export const HABITS = [];
{ const put = (kind, x, z, yaw, look, stay) => HABITS.push({ kind, x: +x.toFixed(2), z: +z.toFixed(2), yaw, look, stay, ways: [] }), front = (id, off, kind, stay) => { const d = GATES0.find(q => q.id === id); if (!d) return; const s = sin(d.yaw), c = cos(d.yaw), x = d.x + s * .72 + c * off, z = d.z + c * .72 - s * off; put(kind, x, z, d.yaw + PI, [d.x - s * .5 + c * off, bare(x, z) + 1.2, d.z - c * .5 - s * off], stay); };
  for (const [id, off] of [['d_bp_1', 2.4], ['d_nr_16', 2.2], ['d_nr_36', -2.0], ['d_cl_5', 1.8], ['d_quay_4', 2.6], ['d_quay_5', -2.0], ['d_quay_6', 1.9], ['d_qs_13', 1.6], ['d_qs_9', 1.6]]) front(id, off, 'window', [6, 12]); front('d_nr_36', .9, 'door', [5, 9]); front('d_cl_1', 2.6, 'notice', [5, 9]);
  for (const p of PHONES) put('phone', p.x + sin(p.yaw) * 1, p.z + cos(p.yaw) * 1, p.yaw + PI, [p.x, bare(p.x, p.z) + 1.45, p.z], [9, 16]);
  for (const [mx, my] of [[30, -5.4], [92, -5.4], [140, -5.4], [508, -5.6]]) { const [x, z] = at(mx, my); put('sea', x, z, -EW, [x - 30, .4, z + 6], [8, 16]); } }
/** roofs and lintels: only the view knows them */
export const OVER = EVENING ? [...NOW.OVER] : [];
/** the water: polygons at height WATER, the bed 2 m below; quay edges with their cope */
export const SEA = WATERS, QUAYS = EDGES, FLOODS = POINTS.floods, LADDERS = POINTS.ladders, MARKS = POINTS.marks, FISHING = POINTS.fishing;
export { HOMES, SPEC, ROADS, PLOTS, plot, front, seedOf };
