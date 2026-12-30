// map.js - the haulier's yard, 40 by 30 metres, as numbers. No pictures here: boxes, floors, lamps, doors, ways and hiding places.
// x runs east, z runs south, y up. The yard is 0..40 by 0..30; a lane goes round it on all four sides.
// The picture (yard/view) dresses the same boxes; the watchman, the bots and the player all live in these.

export const YARD = { x0: 0, x1: 40, z0: 0, z1: 30 };
export const WORLD = { x0: -5, x1: 45, z0: -5, z1: 36 };
export const WALL_H = 2.4, LOW_H = 1.1;

/** a small, even random number maker: the same seed gives the same night */
export function rng(seed) { let t = (seed >>> 0) || 1; const f = () => { t = (t + 0x6D2B79F5) >>> 0; let r = Math.imul(t ^ (t >>> 15), t | 1); r ^= r + Math.imul(r ^ (r >>> 7), r | 61); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; f.pick = a => a[Math.floor(f() * a.length)]; f.span = (a, b) => a + (b - a) * f(); f.shuffle = a => { const o = [...a]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; }; return f; }

const B = (kind, x0, x1, z0, z1, y1, o = {}) => ({ kind, x0, x1, z0, z1, y0: o.y0 ?? 0, y1, ...o });

/** what a young man goes over with one hand on it and the watchman walks round */
const OVER = new Set(['crate', 'pallets', 'barrels', 'butt', 'tyres', 'timber', 'cable', 'blocks', 'pipes']);

/** Where the lorry may stand. The night decides. */
const LORRY = [
  { x: 21.2, z: 16.4, along: 'x', nose: 1 },
  { x: 17.0, z: 17.2, along: 'z', nose: -1 },
  { x: 25.4, z: 15.6, along: 'z', nose: 1 },
];

/** the driver's door, on the right as they are here: some nights the tin is under the seat. x, z: the door; at: where one stands before it */
export function cabOf(L) { const y = L.along === 'x' ? (L.nose > 0 ? Math.PI / 2 : -Math.PI / 2) : (L.nose > 0 ? 0 : Math.PI), c = Math.round(Math.cos(y)), s = Math.round(Math.sin(y)), P = (u, w) => [L.x + u * c + w * s, L.z - u * s + w * c], [x, z] = P(-1.2, 2.32), at = P(-1.68, 1.92); return { id: 'cab', name: 'the lorry', cab: true, x, z, at, y: 1.4, yaw: y, hinge: P(-1.19, 3.45), face: Math.atan2(x - at[0], z - at[1]), a: 0, locked: true }; }

/** One night: everything that differs from one night to the next comes out of the seed. */
export function makeMap(seed = 1, o = {}) {
  const R = rng(seed * 7919 + 17); for (let i = 0; i < 3; i++) R();
  const first = o.first ?? false;                                     // the first night anybody plays is a fixed, fair one
  const S = [];                                                       // the boxes
  // ---- the wall round the yard -----------------------------------------------------------------------------
  const w = 0.3, H = WALL_H, wall = (x0, x1, z0, z1, y1 = H, o) => S.push(B('wall', x0, x1, z0, z1, y1, { solidWall: true, ...o }));
  wall(-w, 33.0, -w, 0); wall(34.0, 40 + w, -w, 0); wall(33.0, 34.0, -w, 0, H, { y0: 2.05 });                       // north, with the back door of the shed
  wall(-w, 0, 0, 19.4); wall(-w, 0, 22.6, 30); wall(-w, 0, 19.4, 22.6, LOW_H, { low: true });                       // west, with the broken stretch
  wall(-w, 16.8, 30, 30 + w); wall(22.2, 40 + w, 30, 30 + w);                                                      // south, with the gate
  wall(40, 40 + w, 0, 10.2); wall(40, 40 + w, 11.4, 30);                                                           // east, with the hole behind the sheet of tin
  S.push(B('gate', 16.8, 21.1, 30.05, 30.25, 2.3, { solidWall: true }));                                             // the two leaves; the wicket is a door
  // ---- the world ends -----------------------------------------------------------------------------------------
  const W = WORLD; for (const b of [[W.x0 - 1, W.x1 + 1, W.z0 - 1, W.z0], [W.x0 - 1, W.x1 + 1, W.z1, W.z1 + 1], [W.x0 - 1, W.x0, W.z0, W.z1]]) S.push(B('edge', ...b, 6)); S.push(B('rail', W.x1, W.x1 + 0.2, W.z0, W.z1, 1.1, { see: false }));
  // ---- the office: front room to the south, back room to the north ---------------------------------------------
  const oh = 2.9, t = 0.25, ow = (x0, x1, z0, z1, o = {}) => S.push(B('office', x0, x1, z0, z1, oh, { solidWall: true, ...o }));
  ow(14, 15.4, 8.15, 8.4); ow(17.4, 19.8, 8.15, 8.4); ow(20.75, 22, 8.15, 8.4); ow(15.4, 17.4, 8.15, 8.4, { y1: 0.95 }); ow(15.4, 17.4, 8.15, 8.4, { y0: 2.0 }); ow(19.8, 20.75, 8.15, 8.4, { y0: 2.05 });      // front: window, door
  ow(14, 17.4, 2.4, 2.65); ow(18.5, 22, 2.4, 2.65); ow(17.4, 18.5, 2.4, 2.65, { y1: 0.95 }); ow(17.4, 18.5, 2.4, 2.65, { y0: 1.95 });                                                                             // back: window
  ow(14, 14 + t, 2.65, 8.15); ow(22 - t, 22, 2.65, 8.15);
  ow(15.7, 20.0, 5.3, 5.42, { inner: true }); ow(20.95, 21.75, 5.3, 5.42, { inner: true }); ow(20.0, 20.95, 5.3, 5.42, { inner: true, y0: 2.05 });          // between the rooms; open at the west end and by the stove, so one can go round
  S.push(B('desk', 19.5, 21.2, 2.95, 3.7, 0.78)); S.push(B('cabinet', 16.6, 18.4, 4.85, 5.3, 1.35)); S.push(B('table', 16.2, 17.8, 6.3, 6.95, 0.8)); S.push(B('stove', 21.1, 21.75, 5.55, 6.5, 0.85)); S.push(B('cupboard', 14.25, 14.72, 6.7, 7.7, 1.0));
  // ---- the shed: open to the south, a hole in the west side, the back door to the lane -------------------------------
  const sh = 3.0, sw = (x0, x1, z0, z1, o = {}) => S.push(B('shed', x0, x1, z0, z1, sh, { solidWall: true, ...o }));
  sw(28.5, 30.0, 6.4, 6.6); sw(32.4, 38, 6.4, 6.6); sw(30, 32.4, 6.4, 6.6, { y0: 2.4 }); sw(28.5, 28.7, 0, 2.3); sw(28.5, 28.7, 3.4, 6.4); sw(28.5, 28.7, 2.3, 3.4, { y0: 1.9 }); sw(37.8, 38, 0, 3.6); sw(37.8, 38, 4.7, 6.6); sw(37.8, 38, 3.6, 4.7, { y0: 1.9 });
  S.push(B('bench', 34.8, 37.7, 5.5, 6.35, 0.9)); S.push(B('shelves', 36.9, 37.75, 0.6, 3.2, 1.9)); S.push(B('drums', 28.75, 30.0, 0.05, 1.3, 1.0));
  S.push(B('tank', 38.1, 39.95, 0.05, 3.35, 1.7));                                                                     // the diesel tank fills the corner behind the shed: no dead end
  // ---- the hut beside the gate: open to the west, where he sits and looks at the gate ---------------------------------
  const hu = (x0, x1, z0, z1, o = {}) => S.push(B('hut', x0, x1, z0, z1, 2.3, { solidWall: true, ...o }));
  hu(24.4, 27.4, 26.9, 27.05); hu(27.25, 27.4, 27.05, 30); S.push(B('shelf', 26.6, 27.25, 27.2, 28.2, 0.9)); S.push(B('box', 26.35, 27.25, 29.3, 30, 0.7));
  // ---- the lorry, the van ----------------------------------------------------------------------------------------------
  const L = LORRY[first ? 0 : Math.floor(R() * LORRY.length)], lx = L.along === 'x', lh = [lx ? 3.7 : 1.2, lx ? 1.2 : 3.7], lorry = { ...L, x0: L.x - lh[0], x1: L.x + lh[0], z0: L.z - lh[1], z1: L.z + lh[1] };
  S.push(B('lorry', lorry.x0, lorry.x1, lorry.z0, lorry.z1, 2.9, { y0: 0.62, L }));                              // one can see feet underneath
  for (const a of [-2.55, 1.35, 2.35]) for (const b of [-0.95, 0.95]) { const k = a * L.nose * -1, cx = lx ? L.x + k : L.x + b, cz = lx ? L.z + b : L.z + k, q = lx ? [0.42, 0.18] : [0.18, 0.42]; S.push(B('wheel', cx - q[0], cx + q[0], cz - q[1], cz + q[1], 0.84, { of: 'lorry' })); }
  S.push(B('under', lorry.x0 + 0.05, lorry.x1 - 0.05, lorry.z0 + 0.05, lorry.z1 - 0.05, 0.62, { see: false }));     // nobody walks under it, but one sees through
  const van = { x0: 37.75, x1: 39.8, z0: 17.4, z1: 22.0, top: 1.95 }; S.push(B('van', van.x0, van.x1, van.z0, van.z1, van.top, { y0: 0.3 })); S.push(B('bonnet', van.x0 + 0.1, van.x1 - 0.1, van.z1, van.z1 + 0.75, 1.05, { y0: 0.3 })); S.push(B('under', van.x0, van.x1, van.z0, van.z1 + 0.7, 0.3, { see: false }));
  // ---- things to stand behind ---------------------------------------------------------------------------------------------
  const crate = (x0, x1, z0, z1, y1) => S.push(B('crate', x0, x1, z0, z1, y1));
  crate(4.6, 6.4, 23.6, 25.4, 1.3); crate(7.8, 9.6, 25.6, 27.4, 2.2); crate(8.4, 9.6, 21.4, 22.6, 1.15); crate(12.2, 14.0, 23.4, 24.6, 1.3); crate(3.0, 4.2, 27.7, 28.9, 1.2);
  S.push(B('pallets', 6.9, 8.5, 4.3, 5.9, 1.25)); S.push(B('barrels', 9.8, 11.2, 9.4, 10.6, 1.0)); S.push(B('butt', 13.05, 13.95, 2.7, 3.6, 1.15)); S.push(B('tyres', 24.6, 25.9, 4.0, 5.3, 1.2));
  S.push(B('timber', 30.6, 33.8, 11.4, 12.6, 1.1)); S.push(B('cable', 27.9, 29.3, 21.2, 22.4, 1.3)); S.push(B('skip', 31.4, 34.4, 24.6, 26.4, 1.45)); S.push(B('blocks', 8.6, 11.2, 14.6, 15.6, 0.95)); S.push(B('pipes', 34.6, 36.0, 13.6, 16.6, 1.0));
  S.push(B('cart', 1.2, 2.8, -1.35, -0.5, 0.9));                                                                       // outside, by the coal: a step up to the wall
  S.push(B('bin', 41.0, 41.9, 13.2, 14.1, 1.1)); S.push(B('bin', -4.4, -3.5, 12.0, 12.9, 1.1)); S.push(B('skipOut', 28, 31, 34.4, 35.8, 1.4));
  // ---- the red telephone box in the lane: open to the south. From there one can ring his office -------------------------------------
  const phone = { x: -4.34, z: 16.96, x0: -4.80, x1: -3.88, z0: 16.50, z1: 17.42, at: [-4.34, 17.12], bell: { x: 17.2, z: 6.45, y: 0.95 }, stand: [17.05, 7.42] }; { const q = phone, g = (x0, x1, z0, z1) => S.push(B('phonebox', x0, x1, z0, z1, 2.4, { see: false })); g(q.x0, q.x0 + 0.06, q.z0, q.z1); g(q.x1 - 0.06, q.x1, q.z0, q.z1); g(q.x0, q.x1, q.z0, q.z0 + 0.08); g(q.x0 - 0.05, q.x0, q.z1, q.z1 + 0.80); }
  // ---- floors: what the ground is made of -------------------------------------------------------------------------------------
  const puddles = [[15.0, 12.2, 1.25], [24.6, 11.9, 1.0], [9.2, 18.4, 1.5], [19.2, 28.2, 1.2], [31.2, 8.3, 1.1], [35.2, 10.6, 1.3], [5.2, 13.0, 1.25], [29.6, 17.0, 1.2], [13.6, 20.6, 1.0], [-2.4, 16.5, 1.1], [12, 33, 1.4], [42.6, 21, 1.2]];
  const sheet = { x0: 24.4, x1: 27.0, z0: 7.9, z1: 9.2 };                                                                // the sheet of tin that lies about, just where one would cut the corner
  const coal = { x0: 0, x1: 4.6, z0: 0, z1: 4.2, h: 1.45 }, cinders = { x0: 14.4, x1: 22.6, z0: 0, z1: 2.4 };                         // what comes out of his stove goes out of the back: it crunches
  // ---- lamps --------------------------------------------------------------------------------------------------------------------
  const lamps = [
    { id: 'gate', name: 'gate lamp', x: 16.4, y: 3.9, z: 29.6, r: 8.5, i: 0.85, sw: { x: 16.35, z: 29.55 }, on: true, broken: false },
    { id: 'office', name: 'office lamp', x: 13.72, y: 2.75, z: 6.2, r: 7.5, i: 0.8, sw: { x: 21.2, z: 8.12, in: 'office' }, on: true, broken: false },
    { id: 'shed', name: 'shed lamp', x: 28.9, y: 3.2, z: 7.0, r: 7.5, i: 0.8, sw: { x: 29.25, z: 6.1, wz: 6.37, in: 'shed' }, on: true, broken: false },
    // the big light on a pole over the hut: off, because it blows the fuse. dir: where it shines, half: how wide
    { id: 'flood', flood: true, name: 'big light', x: 25.9, y: 3.75, z: 26.86, r: 27, i: 1.4, dir: [-0.421, -0.907], half: 1.12, sw: { x: 25.1, z: 26.4, wz: 26.9 }, on: false, broken: false },
  ];
  // ---- ways into the yard. kind says what the hands do. a = outside, b = inside -------------------------------------------------------
  const ways = {
    low: { id: 'low', name: 'the low wall', kind: 'vault', x: -0.15, z: 21.0, half: 1.45, axis: 'x', a: [-0.75, 21.0], b: [0.6, 21.0], time: 0.8 },
    gate: { id: 'gate', name: 'the gate', kind: 'door', door: 'wicket', a: [21.65, 30.95], b: [21.65, 29.35] },
    tin: { id: 'tin', name: 'the tin fence', kind: 'door', door: 'fence', a: [40.95, 10.8], b: [39.35, 10.8] },
    shed: { id: 'shed', name: 'the shed', kind: 'door', door: 'back', a: [33.5, -0.95], b: [33.5, 0.65] },
    coal: { id: 'coal', name: 'the coal', kind: 'climb', x: 2.0, z: -0.15, half: 0.8, axis: 'z', a: [2.0, -1.75], b: [2.0, 0.75], time: 1.7, back: 1.3 },
    van: { id: 'van', name: 'the van', kind: 'over', a: [40.95, 19.7], b: [38.5, 19.7], outOnly: true },
  };
  // ---- doors: leaves that open. a: how far open, 0..1 ------------------------------------------------------------------------------------
  const doors = {
    wicket: { id: 'wicket', name: 'gate', x: 21.1, z: 30.15, w: 1.05, axis: 'x', hinge: 1, y1: 2.05, a: 0, state: 'shut', locked: false, quick: 0.55, slow: 2.6, loud: 11, soft: 2.6, thick: 0.08, opens: -1 },
    fence: { id: 'fence', name: 'sheet of tin', x: 40.15, z: 10.2, w: 1.2, axis: 'z', hinge: 0, y1: 1.9, a: 0, state: 'shut', locked: false, quick: 0.7, slow: 3.2, loud: 15, soft: 3.0, thick: 0.05, opens: 1, sheet: true },
    back: { id: 'back', name: 'shed door', x: 33.0, z: -0.15, w: 1.0, axis: 'x', hinge: 0, y1: 2.05, a: 0, state: 'shut', locked: false, quick: 0.55, slow: 2.8, loud: 10, soft: 2.6, thick: 0.08, opens: 1 },
    office: { id: 'office', name: 'office door', x: 19.8, z: 8.28, w: 0.95, axis: 'x', hinge: 0, y1: 2.05, a: 0, state: 'shut', locked: true, quick: 0.45, slow: 1.9, loud: 7, soft: 1.8, thick: 0.08, opens: -1 },
  };
  const window_ = { id: 'window', name: 'back window', x0: 17.4, x1: 18.5, z: 2.52, sill: 0.95, a: 0, state: 'shut', quick: 0.55, slow: 6.2, loud: 45, soft: 2.8, out: [17.95, 1.85], in: [17.95, 3.2], nailed: false };
  const front = { x0: 15.4, x1: 17.4, z: 8.3, y0: 0.95, y1: 2.0, broken: false };                                                              // the front window has bars: nobody climbs in there, but a stone goes through the glass
  const NIGHT = first ? 1 : R(); const KN = first ? 1 : R(), belt = KN < 0.42; if (NIGHT < 0.42) window_.nailed = true; else if (NIGHT < 0.54) doors.office.barred = true;                       // some nights one way in is worse than the other: one has to look
  // ---- drawers: one of them holds the tin ------------------------------------------------------------------------------------------------------
  const drawers = [                                                                                                        // x, z: the front of it; at: where one stands; face: the way one looks
    { id: 'desk', name: 'desk', x: 20.7, z: 3.72, at: [20.7, 4.15], face: Math.PI, a: 0 },
    { id: 'desk2', name: 'desk', x: 19.9, z: 3.72, at: [19.9, 4.15], face: Math.PI, a: 0 },
    { id: 'desktable', name: 'table', x: 17.0, z: 6.97, at: [17.0, 7.4], face: Math.PI, a: 0, front: true },
    { id: 'deskcabinet', name: 'cabinet', x: 17.5, z: 4.83, at: [17.5, 4.38], face: 0, a: 0 },
    { id: 'deskcupboard', name: 'cupboard', x: 14.74, z: 7.2, at: [15.18, 7.2], face: -Math.PI / 2, a: 0, front: true },
  ];
  const tinIn = first ? 1 : Math.floor(R() * 5), kq = first ? 0 : R(), keyAt = kq < 0.2 ? 0 : kq < 0.6 ? 1 : 2; drawers[tinIn].locked = true;            // the drawer that is locked is the one worth opening
  const keys = [{ x: 28.9, y: 1.5, z: 5.0, at: [29.3, 5.0], name: 'on a nail in the shed' }, { x: 26.9, y: 1.0, z: 27.6, at: [26.25, 27.7], name: 'by the wireless' }, { x: 37.725, y: 1.02, z: 20.95, at: [37.22, 20.95], name: 'in the van door' }];
  // ---- hiding places: what he calls them, where a man would crouch, and from where he looks ------------------------------------------------------------
  const spots = spotsOf(lorry, van);
  // ---- where his round may lead -------------------------------------------------------------------------------------------------------------------------
  const stations = {
    gate: { id: 'gate', x: 20.0, z: 28.7, face: 0, looks: [0.5, -0.8] },
    low: { id: 'low', x: 2.6, z: 20.6, face: -Math.PI / 2, looks: [-0.7, 0.9] },
    crates: { id: 'crates', x: 7.0, z: 23.4, face: Math.PI * 0.05, looks: [-0.9, 0.8] },
    coal: { id: 'coal', x: 5.7, z: 3.4, face: -Math.PI * 0.6, looks: [-0.4, 0.9] },
    door: { id: 'door', x: 20.3, z: 9.15, face: Math.PI, looks: [0, 0.0], tryDoor: true },
    pane: { id: 'pane', x: 16.4, z: 9.0, face: Math.PI, looks: [0.45, -0.45], pane: true },
    rear: { id: 'rear', x: 23.0, z: 1.5, face: -Math.PI / 2, looks: [0.05, 0.0] },
    shed: { id: 'shed', x: 31.2, z: 7.4, face: Math.PI, looks: [0.6, -0.55] },
    fence: { id: 'fence', x: 38.2, z: 11.6, face: Math.PI * 0.62, looks: [0.4, -0.7] },
    van: { id: 'van', x: 36.4, z: 23.2, face: Math.PI * 0.75, looks: [0.6, -0.5] },
    lorry: { id: 'lorry', x: lorry.x0 - 1.1, z: lorry.z1 + 1.0, face: Math.PI * 0.75, looks: [0.5, -0.4] },
  };
  const hut = { x: 26.2, z: 28.6, face: -Math.PI / 2, wireless: { x: 26.75, y: 0.95, z: 27.7, at: [26.1, 27.75] } };
  const tea = { x: 20.4, z: 6.15, sit: [19.5, 6.6], face: 0.15, kettle: { x: 21.4, y: 0.9, z: 6.0 } };
  const starts = [{ x: -1.7, z: 21.9, yaw: Math.PI * 0.56 }, { x: 26.0, z: -2.5, yaw: Math.PI * 0.5 }, { x: 42.7, z: 18.4, yaw: -Math.PI }, { x: 28.6, z: 32.3, yaw: -Math.PI * 0.5 }], start = first ? starts[0] : R.pick(starts);          // another night, another corner: always near one way in, never far from a second
  for (const b of S) if (OVER.has(b.kind) && b.x0 > 0 && b.y0 < 0.1 && b.y1 <= 1.32) b.over = true;
  return { seed, first, solids: S, puddles, sheet, coal, cinders, lamps, ways, doors, front, window: window_, drawers, tinIn, keyAt, key: { ...keys[keyAt], belt }, keys, spots, stations, hut, tea, phone, lorry, van, start };
}

function spotsOf(l, v) {
  // name: what he calls it. x, z: where a man would be. from: where he stands to look. call: said before he goes there
  return [
    { id: 'crateA', name: 'the crates', x: 5.5, z: 26.0, from: [[3.7, 26.3], [7.0, 24.6]], call: ['Behind them crates, are you?', 'I’ll look round them crates.'] },
    { id: 'crateB', name: 'the big crate', x: 8.7, z: 28.1, from: [[10.6, 27.6], [6.9, 27.8]], call: ['Back of the big crate, then.', 'That big crate next.'] },
    { id: 'crateC', name: 'the crates', x: 9.0, z: 20.7, from: [[7.4, 21.0], [10.7, 21.2]], call: ['Round this side of the crate?', 'Behind that crate, is it?'] },
    { id: 'crateD', name: 'the middle crates', x: 13.1, z: 25.2, from: [[11.3, 25.0], [14.9, 25.1]], call: ['Them middle crates.', 'Middle crates, are you?'] },
    { id: 'coal', name: 'the coal', x: 4.6, z: 4.6, from: [[6.0, 3.2], [5.6, 6.1]], call: ['In the coal, are you?', 'I’ll see that coal.'] },
    { id: 'pallets', name: 'the pallets', x: 7.7, z: 3.5, from: [[6.2, 3.3], [9.3, 3.4]], call: ['Behind them pallets?', 'Pallets, then.'] },
    { id: 'butt', name: 'the water butt', x: 13.3, z: 2.0, from: [[11.9, 2.3], [12.6, 4.6]], call: ['By the water butt?', 'That water butt.'] },
    { id: 'rear', name: 'the back of the office', x: 16.4, z: 1.2, from: [[13.2, 1.3], [22.9, 1.2]], call: ['Round the back of the office.', 'Back of the office, are you?'] },
    { id: 'tyres', name: 'the tyres', x: 25.2, z: 3.3, from: [[23.7, 3.8], [26.9, 3.7]], call: ['Behind them tyres?', 'I’ll look at them tyres.'] },
    { id: 'barrels', name: 'the barrels', x: 10.5, z: 8.7, from: [[9.0, 8.9], [12.0, 9.0]], call: ['Barrels, is it?', 'Behind them barrels.'] },
    { id: 'blocks', name: 'the blocks', x: 9.9, z: 16.2, from: [[7.8, 15.9], [12.0, 15.8]], call: ['Down behind them blocks?', 'Them blocks.'] },
    { id: 'lorryA', name: 'the lorry', x: (l.x0 + l.x1) / 2, z: l.z1 + 0.55, from: [[l.x0 - 1.0, l.z1 + 0.9], [l.x1 + 1.0, l.z1 + 0.9]], call: ['Other side of the lorry, are you?', 'Round that lorry.'] },
    { id: 'lorryB', name: 'the lorry', x: (l.x0 + l.x1) / 2, z: l.z0 - 0.55, from: [[l.x0 - 1.0, l.z0 - 0.9], [l.x1 + 1.0, l.z0 - 0.9]], call: ['Back of the lorry, then.', 'Lorry. Other side.'] },
    { id: 'timber', name: 'the timber', x: 32.2, z: 13.2, from: [[29.8, 13.2], [34.4, 13.1]], call: ['Behind that timber?', 'Timber stack, then.'] },
    { id: 'pipes', name: 'the pipes', x: 36.7, z: 15.1, from: [[36.7, 12.8], [36.5, 17.2]], call: ['Them pipes.', 'Behind the pipes, is it?'] },
    { id: 'vanA', name: 'the van', x: 38.4, z: 23.5, from: [[36.6, 23.9], [38.8, 25.0]], call: ['Front of the van?', 'I’ll look round that van.'] },
    { id: 'vanB', name: 'the van', x: 38.5, z: 16.8, from: [[36.9, 16.9], [38.2, 14.9]], call: ['Tail of the van, are you?', 'That van. Back end.'] },
    { id: 'cable', name: 'the cable drum', x: 28.6, z: 20.6, from: [[27.2, 20.5], [30.2, 20.7]], call: ['That cable drum.', 'Behind the drum, are you?'] },
    { id: 'skip', name: 'the skip', x: 32.9, z: 27.0, from: [[30.7, 27.2], [35.2, 27.1]], call: ['Behind the skip?', 'That skip, then.'] },
    { id: 'shedA', name: 'the shed', x: 29.6, z: 3.9, from: [[31.0, 5.6], [27.6, 2.9]], call: ['In the shed, are you?', 'Shed. I’ll have a look.'], room: 'shed' },
    { id: 'shedB', name: 'the shed', x: 35.6, z: 4.6, from: [[32.4, 4.4]], call: ['Back of the shed?', 'By the bench, are you?'], room: 'shed' },
    { id: 'hut', name: 'the hut', x: 28.0, z: 28.4, from: [[28.6, 26.2], [23.4, 28.6]], call: ['Back of my hut?', 'By the hut, are you?'] },
    { id: 'officeA', name: 'the office', x: 18.8, z: 4.2, from: [[14.95, 4.3]], call: ['In the back room, are you?', 'Office. Back room.'], room: 'office' },
    { id: 'officeB', name: 'the office', x: 15.0, z: 7.4, from: [[19.6, 7.4]], call: ['In my office, are you?', 'Office. I’ll look.'], room: 'office' },
  ];
}

/** which room a point is in */
export function roomAt(x, z) { if (x > 14 && x < 22 && z > 2.4 && z < 8.4) return 'office'; if (x > 28.5 && x < 38 && z > 0 && z < 6.6) return 'shed'; if (x < 0 || x > 40 || z < 0 || z > 30) return 'out'; return 'yard'; }
export const inYard = (x, z) => x > 0 && x < 40 && z > 0 && z < 30;

/** what he treads on: [name, how far a walking step carries at night in metres] */
export const FLOOR = { mud: 3.0, setts: 5.0, gravel: 8.5, water: 8.0, coal: 9.0, cinders: 9.0, tin: 17, boards: 4.4, roof: 9, lane: 3.6 };
export function floorAt(m, x, z, y = 0) {
  if (y > 1.6) return 'roof'; const s = m.sheet; if (x > s.x0 && x < s.x1 && z > s.z0 && z < s.z1) return 'tin';
  const c = m.coal; if (x > 0 && z > 0 && x < c.x1 && z < c.z1 && coalH(c, x, z) > 0.06) return 'coal'; const r = roomAt(x, z); if (r === 'office' || r === 'shed') return 'boards';
  for (const p of m.puddles) if ((x - p[0]) ** 2 + (z - p[1]) ** 2 * 1.7 < p[2] * p[2]) return 'water';
  if (r === 'out') return 'lane'; const q = m.cinders; if (x > q.x0 && x < q.x1 && z > q.z0 && z < q.z1) return 'cinders'; if (z > 26.4 && x > 15.5 && x < 24.4 || z > 8.4 && z < 10.0 && x > 13 && x < 23.4 || x > 27.6 && x < 34 && z > 6.6 && z < 8.0) return 'setts';
  if (x > 11.6 && x < 35 && z > 10 && z < 27.2) return 'gravel'; return 'mud';
}
export function coalH(c, x, z) { const u = Math.max(0, 1 - x / c.x1), v = Math.max(0, 1 - z / c.z1); return c.h * Math.min(1, 1.55 * Math.min(u, 1) ** 0.8 * Math.min(1, v * 1.5) ** 0.8); }
