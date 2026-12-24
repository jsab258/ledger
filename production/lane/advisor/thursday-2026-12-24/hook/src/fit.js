// The Hook's place in the game's world, and the two shapes Quay Street can have. No three.js.
// The map (x east, y north) lies here a quarter turned: X = y - 100, Z = x - 92, so that the map's Quay Street (x 120) runs along the game's Z 28 and the map's
// The Quay (y 0) along the game's X -100, where Chapel Hill was. A turn, not a mirror: right stays right.
import { PLAN } from './plan.js';
export const DX = -100, DZ = -92;
export const at = (x, y) => [y + DX, x + DZ], onMap = (X, Z) => [Z - DZ, X - DX];
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
/** compass degrees (which way a front looks) -> the game's yaw */
export const yawOf = b => wrap((90 - b) * Math.PI / 180);
/** 'evening': Quay Street as it stands in the game today, X -95 to -41, to the centimetre, and the Hook fitted round it. 'map': Quay Street as map.json has it. */
export const QUAY = globalThis.hookQuay ?? 'evening', EVENING = QUAY === 'evening';
/** the piece of the present street that is kept (game metres): row B from its corner house to Peart's, the road, Mickey's side, the yard */
export const STRETCH = { x0: -93.42, x1: -41.38, z0: 2.18, z1: 70.4, top: -39 };

const copy = o => JSON.parse(JSON.stringify(o));
function evening(P) {
  // Quay Street: 9 m of road, 2.2 and 3.0 m of pavement, flat, 61 m to the bend instead of 57.1. The 3 m it climbs on the map are climbed by Back Parade and North Road.
  const R = id => P.roads.find(r => r.id === id), Y1 = 61, node = [160, 66.5], qs = R('quay_street'), bp = R('back_parade'), nr = R('north_road');
  Object.assign(qs, { pts: [[120, 0], [120, 4.5], [120, Y1]], z: [0, 0, 0.15], wide: 9, left: { kind: 'pavement', width_m: 2.2 }, right: { kind: 'pavement', width_m: 3.0 } });
  const a0 = Math.atan2(node[1] - 57.1, 40), a1 = Math.atan2(node[1] - Y1, 40), t = a1 - a0, c = Math.cos(t), s = Math.sin(t), turn = ([x, y]) => { const u = x - node[0], v = y - node[1]; return [+(node[0] + u * c - v * s).toFixed(3), +(node[1] + u * s + v * c).toFixed(3)]; }, deg = -t * 180 / Math.PI;
  bp.pts = [[120, Y1], node]; bp.z = [0.15, 1.7]; nr.z = nr.z.slice(); nr.z[0] = 1.7;
  // Back Parade's three houses, its lamp, plate and doors turn with it about the foot of North Road
  const its = new Set(['bp_chippy', 'bp_house_3', 'bp_house_5']); for (const p of P.plots) if (its.has(p.id)) p.outline = p.outline.map(turn);
  for (const d of P.doors) if (its.has(d.plot)) { [d.x, d.y] = turn([d.x, d.y]); d.facing = +(d.facing + deg).toFixed(2); }
  for (const l of [...P.lamps, ...P.plates]) if (l.road === 'back_parade') [l.x, l.y] = turn([l.x, l.y]);
  // the six shops and the store that have no room in the present street stand along The Quay, five metres deep, with their backs to the wall of Mickey's yard
  const row = [['qs_ironmonger', 6], ['qs_copper_kettle', 6], ['qs_empty_unit', 5.6], ['qs_launderette', 5.6], ['qs_grocer', 5.6], ['qs_chandler', 5.6]]; let x = 127.32; for (const [id, w] of row) { const p = P.plots.find(q => q.id === id); p.outline = [[x, 6.65], [x + w, 6.65], [x + w, 11.6], [x, 11.6]]; p.street = 'quay_road'; p.lockup = true; const d = P.doors.find(q => q.plot === id && q.kind === 'front'); d.x = +(x + (row.findIndex(r => r[0] === id) % 2 ? .75 : w - .75)).toFixed(3); d.y = 6.65; d.facing = 180; d.street = 'quay_road'; x += w; }
  // what has no place at all in this shape of the street: its yards (Mickey's yard is the present one), two cottages (they are two of the plain houses of the present row), the store at the top
  const gone = new Set(P.plots.filter(p => /_yard$/.test(p.id) && /^qs_/.test(p.id)).map(p => p.id)), kept = { qs_mickeys: 1, qs_laveracks: 1, qs_ritas: 1, qs_ada: 1, qs_pearts: 1, qs_cottage_4: 1, qs_cottage_6: 1, qs_corner_store: 1, qs_mickeys_yard: 1 };
  for (const p of P.plots) if (gone.has(p.id) || kept[p.id]) p.present = true;   // stands in the present street, built by the game's own files
  P.plots.push({ id: 'evening_end', name: 'the store over Laverack\'s', use: 'store_over', building: true, storeys: 4, street: 'quay_street', outline: [[127.5, 50], [127.5, 54.6], [154, 58.24], [154, 50]] });   // the present warehouse is 40 m long and would stand across Back Parade: this is what is left of it, the shop in its foot unchanged
  P.doors = P.doors.filter(d => !(gone.has(d.plot) || kept[d.plot]) && !(/_back$/.test(d.id) && row.some(r => r[0] === d.plot)));
  const mc = P.plots.find(p => p.id === 'quay_metcalfes'); mc.outline = mc.outline.map(([a, b]) => [Math.max(a, 162.5), b]);   // 50 cm off Metcalfe's west side: the yard's back wall stands at 162.35
  // the yards' lane goes round the back of the yard; the gap from Quay Street to the ginnel lies above Peart's, not below
  const yl = R('yards_lane'); yl.pts = [[173, 4.5], [173, 22.6], [163.6, 22.6], [163.6, 60.4]]; yl.wide = 1.8; yl.z = undefined; const gap = R('quay_gap'); gap.pts = [[116, 60.6], [88.5, 60.6]]; gap.wide = 2.2;
  P.vaults = P.vaults.filter(v => v.id !== 'vault_mickeys_fence').concat([{ id: 'vault_yards_lane', x: 163.6, y: 40, way: 'yards_lane', across: [0, 180], height_m: 1.1 }]);
  P.phones = P.phones.filter(p => p.id !== 'phone_parade').concat([{ id: 'phone_parade', x: 126.72, y: 15 }]);   // against Mickey's yard wall, door to the street as it is today: 42.0 m from Peart's door (the evening's rule: 40 to 45). evening/places.js PHONE.x must say -85
  P.lamps = P.lamps.filter(l => l.road !== 'quay_street' && l.id !== 'lamp_yards_lane_2').concat([{ id: 'lamp_yards_lane_2', x: 172.2, y: 7.4, road: 'yards_lane', height_m: 5 }]);
  P.plates = P.plates.filter(l => l.road !== 'quay_street').concat([{ id: 'plate_quay_street_a', x: 113.25, y: 9, road: 'quay_street', text: 'QUAY STREET' }, { id: 'plate_quay_street_b', x: 127.35, y: 12.2, road: 'quay_street', text: 'QUAY STREET' }]);
  P.furniture = P.furniture.filter(f => !/_qs/.test(f.id)); P.shelters = P.shelters.filter(f => f.id !== 'shelter_bus_qs'); P.ranks = P.ranks.filter(r => r.id !== 'rank_mickeys'); P.rails = P.rails.filter(r => r.id !== 'rail_qs_guard'); P.climbs = P.climbs.filter(r => !/pearts/.test(r.id)); P.roofs = P.roofs.filter(r => !/pearts/.test(r.id));
  for (const l of Object.values(P.loops)) for (const p of l) if (p[0] === 120 && p[1] > 50) p[1] = Y1;
  P.props = P.props.filter(([, , y, r]) => r !== 'quay_street' && !(r === 'back_parade'));
  return P;
}
// what the data gets wrong or leaves to the builder, in both shapes: each with its reason
function mend(P) {
  const L = id => P.lamps.find(l => l.id === id), move = (id, x, y) => { const l = L(id); if (l) { l.x = x; l.y = y; } };
  move('lamp_ginnel_3', 154.75, 326.6);          // the data has it at (160, 330): the middle of North Road
  move('lamp_ginnel_1', 58.95, 5.225);           // (60, 4.5) is on the kerb line, in the mouth of the ginnel
  move('lamp_yards_lane_1', 152.0, 59.2);        // (150.9, 62) is Back Parade's carriageway
  move('lamp_yards_lane_2', 157.0, 5.225);       // (159.6, 5.2) stands in the lane's mouth
  move('lamp_ginnel_2', 141.4, 264.2);           // (139.8, 262.5) lies on Chapel Lane's carriageway (edge 263.5)
  hands(P);
  return P;
}
/** The terraces: the data has every door in the middle of its front. A terrace is built in pairs, the doors of two neighbours side by side at the wall they share and the rooms beyond them: so in the measured photograph
 *  (TERRACE-KIT-TABLE-2026-10-29.md, sections 1 and 4: 1,125 mm from door to door) and in the owner's own pictures of 22 December. First and last number of each row; detached houses (cl_w, cs_house, bp, the priest's) keep the door in the middle */
export const HANDED = [['nr_', 2, 14], ['nr_', 18, 34], ['nr_', 38, 48], ['nr_', 50, 68], ['nr_', 1, 9], ['nr_', 13, 27], ['nr_', 31, 49], ['nr_', 53, 57], ['cl_', 7, 15], ['cl_', 17, 35], ['cl_', 4, 24]], DOOR_IN = 1.0; // middle of the door from the party wall
function hands(P) {
  for (const [pre, a, b] of HANDED) { const get = n => { const p = P.plots.find(q => q.id === pre + n), d = P.doors.find(q => q.plot === pre + n && q.kind === 'front'); return p && p.use === 'home' && d ? { p, d } : null; };
    for (let n = a, k = 0; n <= b; n += 2, k++) { const h = get(n); if (!h) continue; const mate = get(k & 1 ? n - 2 : n + 2) ?? get(k & 1 ? n + 2 : n - 2); if (!mate) continue; const dx = mate.d.x0 ?? mate.d.x, dy = mate.d.y0 ?? mate.d.y, x = h.d.x, y = h.d.y, l = Math.hypot(dx - x, dy - y), w = Math.min(l, 6); h.d.x0 = x; h.d.y0 = y; h.d.x = +(x + (dx - x) / l * (w / 2 - DOOR_IN)).toFixed(3); h.d.y = +(y + (dy - y) / l * (w / 2 - DOOR_IN)).toFixed(3); } }
}
export const DATA = mend(EVENING ? evening(copy(PLAN)) : copy(PLAN)); if (EVENING) { const l = DATA.lamps.find(l => l.id === 'lamp_yards_lane_1'); l.x = 162.6; l.y = 59.3; const m = DATA.lamps.find(l => l.id === 'lamp_yards_lane_2'); m.x = 171.4; m.y = 5.225; }

// ---------------------------------------------------------------- roads as the ground wants them
const QS = [[0, 0], [16.5, 0], [52.5, 3], [57.1, 3.06]];   // flat for the first 12 m from the kerb, then 1 in 12 (map note)
/** { id, name, foot, half, l, r = widths beside it, lk, rk = kinds, P = [[X, Z]...], S = lengths, H = [[s, height]...] } */
// the three roads that leave the map go on a little as scenery behind a barrier: { id, x, y (map) of the barrier, across = half width, yaw }
export const ENDS = [{ id: 'north', at: at(160, 399.2), yaw: yawOf(180), half: 6.4 }, { id: 'west', at: at(-79.2, 260), yaw: yawOf(90), half: 5.4 }, { id: 'quay', at: at(-3.2, -.6), yaw: yawOf(90), half: 7 }];
const BEYOND = { north_road: r => { r.pts = [...r.pts, [160, 426]]; r.z = [...r.z, 7.4]; }, chapel_lane: r => { r.pts = [...r.pts, [-100, 260]]; r.z = [...r.z, 6.6]; } }; for (const r of DATA.roads) BEYOND[r.id]?.(r);
export const ROADS = []; const piece = (r, pts, z, o = {}) => { const P = pts.map(p => at(...p)), S = [0]; for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); ROADS.push({ id: r.id, name: r.name, foot: r.foot_only, half: r.wide / 2, l: r.left.width_m || 0, r: r.right.width_m || 0, lk: r.left.kind, rk: r.right.kind, P, S, H: z ? z.map((h, i) => [S[i], h]) : null, ...o }); };
for (const r of DATA.roads) { if (r.id === 'quay_road') { const s = r.spans[0]; piece(r, [[-50, 0], [250, 0]], [0, 0]); piece(r, [[250, 0], [480, 0]], [0, 0], { l: s.left.width_m, r: s.right.width_m, lk: 'bridge', rk: 'bridge', bridge: true }); piece(r, [[480, 0], [540, 0]], [0, 0]); } else piece(r, r.pts, r.z, r.id === 'quay_street' && !EVENING ? { H: QS } : {}); }
export const DRIVES = ROADS.filter(r => !r.foot), LANES = ROADS.filter(r => r.foot);
/** where roads meet: [X, Z, radius of the kerb]. Narrow streets have tight corners, so that two people still pass on the pavement */
export const CORNER = [['quay_street foot', 120, 0, EVENING ? 5.5 : 3.6], ['bend top', 120, EVENING ? 61 : 57.1, 4], ['north road foot', 160, 66.5, 5], ['chapel lane', 160, 260, 4], ['cold store west', 160, 350, 5], ['basin road top', 210, 350, 5], ['basin road foot', 250, 0, 5], ['basin top west', 220.857, 255, 5.5], ['basin top east', 480, 255, 4.5], ['warehouse row foot', 480, 0, 4.5], ['warehouse row top', 480, 350, 4.5], ['dock road foot', 540, 0, 6], ['dock road top', 540, 350, 4.5]].map(([n, x, y, r]) => [...at(x, y), r, n]);

// ---------------------------------------------------------------- plots and doors
export const PLOTS = DATA.plots.map(p => ({ ...p, P: p.outline.map(q => at(...q)), notch: p.loading_yard?.map(q => at(...q)) }));
export const plot = Object.fromEntries(PLOTS.map(p => [p.id, p]));
export const DOORS = DATA.doors.map(d => { const [X, Z] = at(d.x, d.y); return { ...d, x: X, z: Z, y: undefined, yaw: yawOf(d.facing) }; });
const two = l => l.map(o => { const [X, Z] = at(o.x, o.y); return { ...o, x: X, z: Z, y: undefined }; });
export const POINTS = { plates: two(DATA.plates), lamps: two(DATA.lamps), floods: two(DATA.floods).map(f => ({ ...f, yaw: yawOf(f.aim_deg) })), vaults: two(DATA.vaults).map(v => ({ ...v, yaw: yawOf(v.across[0]) })), ladders: two(DATA.ladders), bollards: two(DATA.bollards), phones: two(DATA.phones), steps: two(DATA.steps), marks: two(DATA.marks), furniture: two(DATA.furniture), fishing: two(DATA.fishing), shelters: two(DATA.shelters), soft: two(DATA.soft), props: DATA.props.map(([kind, x, y, road]) => { const [X, Z] = at(x, y); return { kind, x: X, z: Z, road }; }) };
export const RAILS = DATA.rails.map(r => ({ ...r, pts: r.pts.map(p => at(...p)) })), RANKS = DATA.ranks.map(r => ({ ...r, pts: r.pts.map(p => at(...p)) })), WATER = DATA.water.map(w => ({ id: w.id, P: w.poly.map(p => at(...p)) })), EDGES = DATA.edges.map(e => ({ id: e.id, P: e.pts.map(p => at(...p)), cope: e.cope_m, drop: e.drop_to_water_m })), LOOPS = Object.fromEntries(Object.entries(DATA.loops).map(([k, l]) => [k, l.map(p => at(...p))]));
/** the front of a building: where its main door is. { x, z = left foot as one sees it from outside, yaw, w, d, cx, cz = middle } for the four-cornered plots */
export function front(p) {
  const d = DOORS.find(q => q.plot === p.id && /office/.test(q.kind)) ?? DOORS.find(q => q.plot === p.id && /front|loading|yard_gate|garage|gate|workshop|side/.test(q.kind)), O = p.P, n = O.length; let best = null;
  for (let i = 0; i < n; i++) { const a = O[i], b = O[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l; let e = 0; if (d) { const t = Math.max(0, Math.min(l, (d.x - a[0]) * ux + (d.z - a[1]) * uz)); e = Math.hypot(d.x - a[0] - ux * t, d.z - a[1] - uz * t); } if (!best || e < best.e - 1e-4) best = { e, a, b, l, i, ux, uz }; }
  if (p.notch) { const [a, b] = [O[0], O.reduce((m, q) => Math.abs(q[0] - O[0][0]) < .01 && Math.hypot(q[0] - O[0][0], q[1] - O[0][1]) > Math.hypot(m[0] - O[0][0], m[1] - O[0][1]) ? q : m, O[0])], l = Math.hypot(b[0] - a[0], b[1] - a[1]); best = { a, b, l, ux: (b[0] - a[0]) / l, uz: (b[1] - a[1]) / l }; }   // the cold stores: the whole front, not the bay cut into it
  let { a, b, l, ux, uz } = best; const c = O.reduce((s, q) => [s[0] + q[0] / n, s[1] + q[1] / n], [0, 0]); // front normal looks away from the middle; right (u) = (nz, -nx)
  let nx = uz, nz = -ux; if ((c[0] - a[0]) * nx + (c[1] - a[1]) * nz > 0) { nx = -nx; nz = -nz; } const rx = nz, rz = -nx, left = (b[0] - a[0]) * rx + (b[1] - a[1]) * rz > 0 ? a : b; let dep = 0; for (const q of O) dep = Math.max(dep, -((q[0] - a[0]) * nx + (q[1] - a[1]) * nz));
  const W = l; return { x: left[0], z: left[1], yaw: Math.atan2(nx, nz), nx, nz, rx, rz, w: W, d: dep, cx: left[0] + rx * W / 2 - nx * dep / 2, cz: left[1] + rz * W / 2 - nz * dep / 2, door: d };
}
