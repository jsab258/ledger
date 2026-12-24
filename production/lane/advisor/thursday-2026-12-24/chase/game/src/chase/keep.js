// Saving to the last figure. A game saved in the middle of a chase has to go on, after loading, exactly like the one that was played through; car.js rounds what it saves (dents, the turn of the wheels) and leaves small things out
// (what a spring did a moment ago), and after ten seconds a car stands three metres elsewhere. Here everything an object remembers is written down as it is, and put back as it was.
// keep(o) gives plain data that survives JSON; give(o, data) puts it back into an object of the same kind. Functions and other people's objects are left out, unless `names` knows them (a Map from object to name): then the name is written.
const plain = v => { const p = Object.getPrototypeOf(v); return p === Object.prototype || p === null; }, TYPES = { Float32Array, Float64Array, Int32Array, Uint8Array, Uint32Array };
const OUT = undefined;
/** one value as plain data; undefined = it cannot be kept (a function, a thing that belongs to somebody else) */
export function pack(v, names = null, deep = 0) {
  if (v === null || typeof v === 'string' || typeof v === 'boolean') return v; if (typeof v === 'number') return Number.isFinite(v) && !Object.is(v, -0) ? v : { $: 'n', v: Object.is(v, -0) ? '-0' : String(v) }; if (typeof v !== 'object') return OUT; if (names?.has(v)) return { $: '@', v: names.get(v) }; if (deep > 7) return OUT;
  if (Array.isArray(v)) { const a = []; for (const x of v) { const q = x === undefined ? { $: 'u' } : pack(x, names, deep + 1); if (q === OUT) return OUT; a.push(q); } return a; }
  for (const t in TYPES) if (v instanceof TYPES[t]) { const a = Array.from(v, x => pack(x)); return a.every(x => x === 0) ? { $: t, n: a.length } : { $: t, v: a }; }
  if (v instanceof Map) { const a = []; for (const [k, x] of v) { const q = pack(x, names, deep + 1), p = pack(k, names, deep + 1); if (q !== OUT && p !== OUT) a.push([p, q]); } return { $: 'Map', v: a }; } if (!plain(v)) return OUT;
  const o = {}; for (const k of Object.keys(v)) { const d = Object.getOwnPropertyDescriptor(v, k); if (d.get) return OUT; if (typeof d.value === 'function') return OUT; const q = pack(d.value, names, deep + 1); if (q !== OUT) o[k] = q; else if (d.value !== undefined) return OUT; } return o;
}
export function open(v, things = null) {
  if (v === null || typeof v !== 'object') return v; if (Array.isArray(v)) return v.map(x => open(x, things)); if (v.$ === undefined) { const o = {}; for (const k in v) o[k] = open(v[k], things); return o; }
  if (v.$ === 'n') return v.v === '-0' ? -0 : Number(v.v); if (v.$ === 'u') return undefined; if (v.$ === '@') return things?.get(v.v) ?? null; if (v.$ === 'Map') return new Map(v.v.map(([k, x]) => [open(k, things), open(x, things)])); return v.n !== undefined ? new TYPES[v.$](v.n) : TYPES[v.$].from(v.v.map(x => open(x)));
}
/** everything an object remembers of itself. but: names of fields to leave out (its tables, its surroundings) */
export function keep(o, but = [], names = null) { const r = {}; for (const k of Object.keys(o)) { if (but.includes(k)) continue; const d = Object.getOwnPropertyDescriptor(o, k); if (d.get || typeof d.value === 'function' || d.value === undefined) continue; const v = pack(d.value, names); if (v !== OUT) r[k] = v; } return r; }
/** and back. What the object remembers now and did not then is forgotten */
export function give(o, data, but = [], things = null) {
  const now = keep(o, but, null); for (const k in now) if (!(k in data)) o[k] = undefined; for (const k in data) { if (but.includes(k)) continue; const v = open(data[k], things), was = o[k]; if (ArrayBuffer.isView(was) && ArrayBuffer.isView(v) && was.length === v.length) was.set(v); else if (Array.isArray(was) && Array.isArray(v) && was.length === v.length && !was.some(x => x && typeof x === 'object')) for (let i = 0; i < v.length; i++) was[i] = v[i]; else if (Array.isArray(was) && Array.isArray(v) && was.length === v.length && was.every((x, i) => x && v[i] && typeof x === 'object' && typeof v[i] === 'object' && !Array.isArray(x))) was.forEach((x, i) => { for (const q of Object.keys(x)) if (!(q in v[i])) x[q] = undefined; Object.assign(x, v[i]); }); else o[k] = v; }
}
// ---------------------------------------------------------------- a car of car.js with its metal (Shell of collide.js) and what collide.js remembers of its body
const CAR = ['H', 'ground', 'shell', 'events', 'touching', 'org', 'o', 'driverOf'], SHELL = ['d', 'pts', 'cabin', 'L', 'n', 'r', 'lx', 'lz', 'wx', 'wz', 'c', 's'], BODY = ['nodded', 'tossed'];
const bodyOf = b => { const o = {}; for (const k of BODY) if (b?.[k] !== undefined) o[k] = b[k]; return o; };
export function keepShell(S) { return keep(S, SHELL); }
export function giveShell(S, d) { const at = [d.ox, d.oz, d.yaw].map(x => open(x)); give(S, d, SHELL); const v = S.version; S.shape(); S.version = v; S.place(...at); }
export function keepCar(c, body = null) { return { c: keep(c, CAR), s: c.shell ? keepShell(c.shell) : null, b: bodyOf(body) }; }
export function giveCar(c, d, body = null) { give(c, d.c, CAR); c.events.length = 0; c.frame(); if (c.shell && d.s) giveShell(c.shell, d.s); if (body) for (const k of BODY) body[k] = d.b[k]; }
/** what a Collide remembers from step to step (the town's, or a panda's own) */
const TOWN = ['layout', 'over', 'K', 'grid', 'solids', 'gates', 'parked', 'loose', 'soft', 'tmp', 'tmp2', 'tmp3', 'found', 'mark', 'list', 'busy', 'movers', 'vv', 'gave', 'look', 'body', 'car', 'world', 'me', 'ghost'];
export function keepBumps(W) { return { w: keep(W, TOWN), b: bodyOf(W.body) }; }
export function giveBumps(W, d) { const last = W.last; give(W, d.w, TOWN); if (!(W.last instanceof Map)) W.last = last; for (const k of BODY) if (W.body) W.body[k] = d.b[k]; }

// ---------------------------------------------------------------- the rest of the street, for whoever saves the game: Frank's car, what stands and lies about, other people's cars
const PARKED = ['K', 'ground', 'dim', 'shell', 'body', 'o', 'T', 'walls', 'm', 'I', 'id', 'police', 'mover', 'seen'];
/** chance for Traffic that can be saved: new Traffic({ ..., rnd: savable(new Luck(seed)) }) gives the same row of numbers as util.js's seeded(seed) */
export const savable = luck => { const f = () => luck.next(); f.luck = luck; return f; };
/** W: the town's Collide with Frank's car in it; traffic: Traffic or null. Pandas are not in here, chase.save() has them */
export function keepTown(W, traffic = null) {
  const names = nameThem(W, traffic); return { car: keepCar(W.car, W.body), town: keepBumps(W), solids: W.solids.flatMap((s, i) => s.down || s.snagT !== undefined ? [[i, s.down ? 1 : 0, s.snagT ?? null]] : []), parked: W.parked.filter(p => !p.police).map(p => ({ p: keep(p, PARKED, names), s: keepShell(p.shell), b: bodyOf(p.body) })), loose: W.loose.map(o => keep(o, ['ground', 'home', 'M', 'o'])), traffic: traffic ? keep(traffic, TRAFFIC, names) : null, others: traffic ? traffic.others.map(o => pack({ ...o }, names)) : null, luck: traffic?.rnd?.luck ? traffic.rnd.luck.s : null };
}
export function giveTown(W, d, traffic = null) {
  if (traffic && d.others) { traffic.others.length = 0; for (const o of d.others) traffic.others.push({}); } const names = nameThem(W, traffic), things = new Map([...names].map(([o, n]) => [n, o])); if (traffic && d.others) d.others.forEach((o, i) => Object.assign(traffic.others[i], open(o, things))); if (d.luck !== null && traffic?.rnd?.luck) traffic.rnd.luck.s = d.luck; giveBumps(W, d.town); giveCar(W.car, d.car, W.body); for (const s of W.solids) { s.down = false; s.snagT = undefined; } for (const [i, down, t] of d.solids) { W.solids[i].down = !!down; if (t !== null) W.solids[i].snagT = t; }
  W.parked.filter(p => !p.police).forEach((p, i) => { const q = d.parked[i]; if (!q) return; give(p, q.p, PARKED, things); giveShell(p.shell, q.s); if (Object.keys(q.b).length || p.body) { W.asBody(p); for (const k of BODY) p.body[k] = q.b[k]; } }); W.loose.forEach((o, i) => { if (d.loose[i]) give(o, d.loose[i], ['ground', 'home', 'M', 'o']); }); if (traffic && d.traffic) give(traffic, d.traffic, TRAFFIC, things);
}
const TRAFFIC = ['layout', 'H', 'W', 'collide', 'ground', 'rnd', 'T', 'list', 'ways', 'K', 'others'];
function nameThem(W, traffic) { const M = new Map(); W.parked.forEach((p, i) => M.set(p, 'p' + (p.id ?? i))); if (W.car) M.set(W.car, 'frank'); (traffic?.ways || []).forEach((w, i) => M.set(w, 'way' + i)); W.loose.forEach((o, i) => M.set(o, 'l' + i)); (traffic?.others || []).forEach((o, i) => M.set(o, 'o' + i)); W.solids.forEach((o, i) => M.set(o, 's' + i)); return M; }
