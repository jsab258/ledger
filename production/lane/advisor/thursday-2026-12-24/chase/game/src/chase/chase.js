// The whole course of it: a patrol that sees something, the blue lamp, the order to stop, stop or flee, the chase, the search, caught or lost, and who knows what afterwards.
// The game calls before(dt, ctx) ahead of Collide.step and after(dt, ctx) behind it; everything else is asked of `events`, `now`, `men`, `cars` and `report()`.
import { MPH, clamp, wrap, hyp, smooth, Luck, round2 } from './small.js';
import { Net } from './roads.js';
import { PoliceCar, remembered } from './rig.js';
import { Crew } from './mind.js';
import { Senses, RUNGS } from './senses.js';
import { RULES } from './rules.js';
import { man, walk, dodge, clear } from './foot.js';
import { Folk } from './folk.js';
import { LINES } from './words.js';
import { pack, open } from './keep.js';
const { abs, min, max, sin, cos, atan2, floor } = Math;

export class Chase {
  /**
   * layout: LINES (centre lines), height(x, z), kerbDist(x, z) (optional), ENDS (soft edges, optional), LAMPS; handling: handling.json; world: the town's Collide; ground: car.js's ground
   * light(x, z) 0..1 and night() 0..1: left out it is day. look: what the player's car is like { plate, colour, model, sign }. beat: [[x, z, seconds to stand]] the round of the patrol
   */
  constructor({ layout, handling, world, ground, light = () => 1, night = () => 0, seed = 1, rules = RULES, look = {}, beat = null, titles = {}, minute = () => 0 }) {
    this.L = layout; this.H = handling; this.W = world; this.ground = ground; this.R = rules; this.minute = minute; this.light = light; this.night = night; this.net = new Net(layout.LINES, { ends: layout.ENDS || [], titles }); this.luck = new Luck(seed * 7919 + 13); this.ears = new Luck(1); this.earSeed = seed * 104729 + 5; /* chance in what is heard is kept apart, and made anew for each moment and each pair of ears: else a noise nobody hears would change what they do next */ this.look = look;
    this.senses = new Senses({ ray: (...a) => world.ray(...a), height: layout.height, light, night, rules }); this.solid = (x, z, r) => world.near(x, z, r, true).slice();
    const known = this.known = { net: this.net, R: rules, luck: this.luck, solid: this.solid, beat: beat || this.round(), now: () => this.s.t, mates: (me, all = false) => this.mates(me, all) };
    const floor0 = remembered(ground); this.cars = []; this.crews = []; for (let n = 0; n < rules.police.cars + rules.police.called; n++) { const p = new PoliceCar({ n, handling, ground: floor0, world }); this.cars.push(p); world.parked.push(p); this.crews.push(new Crew(p, handling, known, seed * 31 + n)); } world.movers = undefined;
    this.folk = new Folk(this); this.events = []; this.kept = []; this.live = false; this.now = { sirens: [], lamps: [], mirror: null, radio: null }; this.him = null; this.k = 0; this.reset();
  }
  reset() { for (const p of this.cars) p.leave(); for (const c of this.crews) { c.s = c.blank(); c.drv.path = null; c.drv.s.shunt = null; } this.s = { t: 0, phase: 'calm', pT: 0, causes: [], why: null, order: null, chase: null, want: null, danger: 0, warned: 0, unseen: 99, last: null, men: [], radio: [], talkT: 0, relayT: 0, lines: {}, file: { plates: {}, looks: [], face: false }, ev: [], holds: [], next: 1, results: [], called: null, script: null, pave: 0, fast: 0, touched: 0, prev: null, noted: {}, dark: 0 }; }
  /** a round for the patrol when the town gives none: every wide road once, corner by corner */
  round() { const net = this.net, L = [], seen = new Set(); let n = net.nodes.find(n => n.out.filter(o => !net.edges[o.e].dead && !net.edges[o.e].narrow).length > 1) ?? net.nodes[0], from = -1; for (let i = 0; i < 40; i++) { const X = n.out.filter(o => o.e !== from && !net.edges[o.e].dead && !net.edges[o.e].narrow && !net.edges[o.e].yard && !net.end(o.e, o.dir).end); if (!X.length) break; X.sort((a, b) => (seen.has(a.e) - seen.has(b.e)) || a.e - b.e); const o = X[0]; seen.add(o.e); from = o.e; n = net.end(o.e, o.dir); L.push([n.x, n.z, 0]); } if (L.length < 2) for (const e of net.edges) if (!e.yard && !e.narrow) for (const at of [min(9, e.len / 3), max(e.len - 9, e.len * .66)]) { const o = net.at(e, at, {}); L.push([o.x, o.z, 0]); } /* no round to be had: up and down */ return L; }

  // ------------------------------------------------------------ setting the scene
  /** puts the patrol on the road: at a place, or somewhere nobody looks */
  patrol(at = null, n = 0) { const p = this.cars[n], c = this.crews[n]; at ??= this.farPlace(n); if (!at) return false; p.enter(at.x, at.z, at.yaw, at.v || 0); c.s = c.blank(); c.drv.path = null; c.role('patrol'); c.s.beat = this.nearBeat(at); return true; }
  nearBeat(at) { const B = this.known.beat; let b = 0, bd = 1e9; B.forEach((q, i) => { const dx = q[0] - at.x, dz = q[1] - at.z, d = hyp(dx, dz) + (dx * sin(at.yaw) + dz * cos(at.yaw) < 0 ? 60 : 0); if (d < bd) { bd = d; b = i; } }); return b; }
  /** on a road, out of Frank's sight, an end of the quarter first */
  farPlace(n = 0) {
    const net = this.net, h = this.him, L = []; for (const e of net.edges) { if (e.narrow || e.yard || e.len < 14) continue; for (let s = 6; s < e.len - 5; s += 12) for (const dir of [1, -1]) { const o = net.at(e, s, {}), x = o.x + o.hz * dir * 2.1, z = o.z - o.hx * dir * 2.1, d = h ? hyp(x - h.x, z - h.z) : 99; if (d < 90) continue; if (this.W.parked.some(p => !p.gone && hyp(p.x - x, p.z - z) < 9)) continue; if (h && this.W.ray(h.x, h.y + 1.6, h.z, x, this.L.height(x, z) + 1, z, .05) > .98) continue; const E = net.nodes.filter(q => q.end); if (E.some(q => hyp(q.x - x, q.z - z) < 50 && (q.x - x) * o.hx * dir + (q.z - z) * o.hz * dir > 0)) continue; /* he comes in, he does not go out */ const end = E.length ? min(...E.map(q => hyp(q.x - x, q.z - z))) : 60; L.push({ x, z, yaw: atan2(o.hx * dir, o.hz * dir), v: 8, w: end * 2 + d * .1 + this.luck.next() * 30 + n }); } } L.sort((a, b) => a.w - b.w); return L[0] || null;
  }
  /** the police are told of something. o: { why, plate, look, x, z, by } (a report over the telephone; theft.js and the town's own witnesses use it) */
  reported(o) { const F = this.s.file, days = this.R.after.hotDays[o.why] ?? 2; if (o.plate) F.plates[o.plate] = { why: o.why, t: this.s.t, min: this.minute(), days, by: o.by || null }; if (o.look) F.looks.push({ ...o.look, why: o.why, t: this.s.t, days, by: o.by || null }); this.air('control', o.why === 'car_taken' ? 'ctl_stolen' : 'ctl_report', { why: o.why }); if (o.x !== undefined && o.go !== false) { const c = this.crews.find(c => !c.car.gone && c.s.role === 'patrol'); if (c) { c.s.to = { x: o.x, z: o.z }; c.s.there = false; c.role('goto'); } } }

  // ------------------------------------------------------------ the truth, for the senses only
  truth(ctx) {
    const c = ctx.car, f = ctx.frank, inCar = !f || f.state === 'drive'; if (inCar) return { man: false, x: c.x, y: c.y, z: c.z, yaw: c.yaw, vx: c.vx, vz: c.vz, v: c.speed, lamps: ctx.lamps !== false, brake: c.lights.brake, rpm: c.rpm, on: c.engineOn };
    const q = this.foot0 ??= { x: f.pos.x, z: f.pos.z, vx: 0, vz: 0 }, d = max(ctx.dt, 1e-4); q.vx += ((f.pos.x - q.x) / d - q.vx) * .15; q.vz += ((f.pos.z - q.z) / d - q.vz) * .15; if (hyp(q.vx, q.vz) > 12) q.vx = q.vz = 0; q.x = f.pos.x; q.z = f.pos.z; return { man: true, x: q.x, y: f.pos.y, z: q.z, yaw: f.yaw, vx: q.vx, vz: q.vz, v: hyp(q.vx, q.vz), lamps: false };
  }

  // ============================================================ one step, first half: the police drive, walk and think
  before(dt, ctx) {
    const s = this.s; s.t += dt; s.pT += dt; ctx.dt = dt; this.ctx = ctx; this.events.length = 0; this.events.push(...this.kept); this.kept.length = 0; this.live = true; this.him = this.truth(ctx); this.k++;
    for (const c of this.crews) if (!c.car.gone && (this.k + c.n * 3) % 6 === 0) c.think(.05, this.thingsFor(c)); /* twenty times a second each, but never both in the same step */
    for (const c of this.crews) if (!c.car.gone) { c.car.drive(dt, c.drv.step(dt)); this.ownNoise(c); }
    this.menStep(dt, ctx); this.folk.traffic(ctx, this.k);
  }
  /** what a crew sees round their car: other cars, people. Frank's car only if they see it now */
  thingsFor(c) {
    const me = c.car, out = [], near = 55; for (const p of this.W.parked) { if (p === me || p.gone || hyp(p.x - me.x, p.z - me.z) > near) continue; const D = p.dim, still = p.asleep && !p.police; out.push({ id: p.id, kind: 'car', x: p.x, z: p.z, yaw: p.yaw, front: D.front, rear: D.rear, half: D.half, vx: still ? 0 : p.vx, vz: still ? 0 : p.vz }); }
    const h = this.him, D = this.H.car.dims, f = c.s.last; if (this.W.car) { if (!h.man && c.s.seenT < .5 && f) { const a = min(.5, this.s.t - f.t); out.push({ id: 'frank', kind: 'car', x: f.x + f.vx * a, z: f.z + f.vz * a, yaw: f.yaw, front: D.front, rear: D.rear, half: D.half, vx: f.vx, vz: f.vz }); } else if (h.man) { const q = this.W.car; if (this.clearTo(c, q.x, q.z)) out.push({ id: 'his car', kind: 'car', x: q.x, z: q.z, yaw: q.yaw, front: D.front, rear: D.rear, half: D.half, vx: 0, vz: 0 }); if (c.s.seenT < .5 && f) out.push({ id: 'frank', kind: 'man', x: f.x, z: f.z, vx: f.vx, vz: f.vz }); } }
    for (const p of this.ctx.people || []) if (hyp(p.x - me.x, p.z - me.z) < 45) out.push({ id: p.id, kind: 'man', x: p.x, z: p.z, vx: p.vx || 0, vz: p.vz || 0 }); for (const m of this.s.men) if (hyp(m.x - me.x, m.z - me.z) < 30) out.push({ id: m.id, kind: 'man', x: m.x, z: m.z, vx: 0, vz: 0 }); return out;
  }
  clearTo(c, x, z) { const e = this.eyeOf(c); return this.W.ray(e.x, e.y, e.z, x, this.L.height(x, z) + 1.1, z, .02) > .99; }
  eyeOf(c) { const p = c.car, S = sin(p.yaw), K = cos(p.yaw); return { x: p.x - S * .1, y: p.y + 1.22, z: p.z - K * .1, yaw: p.yaw, gaze: p.yaw + c.s.gaze, lamps: true, deaf: p.siren, front: c.s.tactic === 'lie' && c.s.cut?.there ? 2.4 : undefined }; }

  // ============================================================ second half: who saw what, and what follows from it
  after(dt, ctx) {
    const s = this.s; this.knocks(ctx); this.deeds(dt, ctx); if (this.k % 12 === 0) { this.eyes(.1); this.course(.1, ctx); } if (this.k % 60 === 30) this.bystanders(ctx); this.folk.step(dt, ctx); if (this.k % 6 === 3) this.cues(ctx); this.speak(dt); this.live = false; void s;
  }
  /** Frank's car against a police car: the town's Collide has told only Frank's side */
  knocks(ctx) { for (const e of ctx.car.events) if (e.type === 'hit' && e.other?.police && !e.light && !e.second) { const p = e.other; p.car.struck(e.v, e.x, e.z, ctx.car); p.car.wound(); if (e.v > .8) { this.cue('crash', { x: e.x, z: e.z, y: e.y, strength: clamp(e.v / 9, .05, 1), reach: 25 + e.v * 6, by: 'both' }); this.s.danger += this.R.danger.touch * min(2, e.v / 3); this.s.touched++; if (this.s.chase) { this.s.chase.touches++; this.s.chase.hard = max(this.s.chase.hard, e.v); } } } }
  ownNoise(c) { for (const e of c.car.car.events) { if (e.type === 'hit' && !e.light && e.v > 1 && this.s.t - (c.s.bangT ?? -9) > .3) { c.s.bangT = this.s.t; this.cue('crash', { x: e.x, z: e.z, y: e.y, strength: clamp(e.v / 9, .05, 1), reach: 25 + e.v * 6, by: 'police', id: c.car.id }); c.s.hits = (c.s.hits || 0) + 1; c.s.hard = max(c.s.hard || 0, e.v); if (this.s.chase) { this.s.chase.copHits++; this.s.chase.copHard = max(this.s.chase.copHard, e.v); } this.s.danger += this.R.danger.crash * min(2, e.v / 4) * .6; if (e.v > 4) this.air(c.car.id, 'car_hit', {}); } } }

  // ---- what Frank does that is against the law, and who is there to see it
  deeds(dt, ctx) {
    const s = this.s, h = this.him, L = this.R.law; for (const e of ctx.car.events) { if (e.type !== 'hit' || e.light || e.second || e.v < 1.5) continue; if (s.t - (s.lastHit ?? -9) < .4 && e.v < 6) continue; s.lastHit = s.t; const o = e.other; if (!h.man) { if (o && (o.mover || o.tint !== undefined)) { if (!o.police) this.deed('hit_car', e, { hit: o.mover ? 'a car' : 'a parked car', v: e.v }); } else if (e.v > 3) this.deed('hit_thing', e, { hit: o?.name || 'a wall', v: e.v }); if (this.known_(e)) s.danger += this.R.danger.crash * min(2.5, e.v / 4); if (s.chase) { s.chase.hits++; s.chase.hisHard = max(s.chase.hisHard, e.v); } } }
    for (const q of ctx.struck || []) { const officer = q.officer || s.men.some(m => m.id === q.id); this.deed(officer ? 'struck_officer' : 'hit_person', q, { on: q.id, v: q.v }); if (this.known_(q)) s.danger += this.R.danger.hurt; if (s.chase) s.chase.people++; }
    if (h.man) { s.pave = 0; return; } const v = abs(h.v), kerb = this.L.kerbDist ? this.L.kerbDist(h.x, h.z) : this.net.near(h.x, h.z, this.kn ??= {}).off; this.onPave = kerb > .5 && v > 2.2 && !this.net.edges[this.net.near(h.x, h.z, this.kn ??= {}).e].yard && this.kn.off > .5; if (this.onPave) { s.pave += dt; if (s.unseen < .5) s.danger += this.R.danger.pavement * dt; if (s.pave > L.pavementSecs && !s.paveSaid) { s.paveSaid = true; this.deed('reckless', h, { how: 'the pavement' }); } } else { s.pave = max(0, s.pave - dt); if (s.pave === 0) s.paveSaid = false; }
  }
  /** do the police know of what has just happened: one of them had him in sight, or was near enough to hear it */
  known_(e) { const s = this.s; if (s.unseen < .5) return true; const heard = this.crews.some(c => !c.car.gone && hyp(c.car.x - e.x, c.car.z - e.z) < this.R.hear.crash * (c.car.siren ? this.R.hear.ownSiren : 1)); if (heard) s.bangT = s.t; return heard; }
  /** something happened: one record, and everybody who caught it holds his own piece of it */
  deed(kind, at, slots = {}) {
    const s = this.s, ev = { id: 'e' + s.next++, kind, min: this.minute(), t: round2(s.t), at: this.placeName(at.x, at.z), x: round2(at.x), z: round2(at.z), by: 'frank', on: slots.on ?? null, slots: { ...slots, v: slots.v === undefined ? undefined : round2(slots.v) } }; s.ev.push(ev); if (s.ev.length > 60) s.ev.shift();
    for (const p of this.ctx.people || []) this.witness(ev, p, at, false); for (const c of this.crews) if (!c.car.gone && c.s.seenT < .35) { this.hold(c.car.id, ev, 'saw', 3, { car: this.carSlots(c.s.plate, true) }); this.cause(kind, c, ev); }
    else if (!c.car.gone && (kind === 'hit_car' || kind === 'hit_thing' || kind === 'hit_person')) { const p = this.senses.hear(this.eyeOf(c), at, this.R.hear.crash, this.earOf(c.n + 5)); if (p && !['chase', 'signal', 'stop'].includes(c.s.role)) { c.heard(p, s.t); if (c.s.role === 'patrol' && (slots.v || 0) > 4) { c.s.to = { x: p.x, z: p.z }; c.s.there = false; c.role('goto'); this.hold(c.car.id, ev, 'heard', 1, {}); } } }
    return ev;
  }
  placeName(x, z) { const o = this.net.near(x, z, {}), e = this.net.edges[o.e]; return e.title || e.name; }
  /** which way: towards the end he heads for, as people say it */
  wayName(x, z, vx, vz) { const o = this.net.near(x, z, {}), e = this.net.edges[o.e], n = this.net.end(o.e, vx * o.hx + vz * o.hz >= 0 ? 1 : -1), X = n.out.find(q => q.e !== e.i && this.net.edges[q.e].name !== e.name); return X ? 'towards ' + this.net.edges[X.e].title : n.end ? 'out of town' : 'to the end'; }
  /** what can be said of a car: colour first, then what it is, then the sign, the plate as far as it was read */
  carSlots(plate, near) { const k = this.look, o = { colour: k.colour || null, model: near ? k.model || null : null, sign: near && k.sign ? k.sign : null, plate: null }; if (plate >= 1) o.plate = k.plate || null; else if (plate >= .45 && k.plate) o.plate = k.plate.split(' ')[0] + ' ...'; if (this.W.car?.damage?.hits > 1 && near) o.dent = true; return o; }
  hold(who, ev, how, rung, slots, o = {}) {
    const s = this.s, SURE = [0, .2, .35, .55, .8, .95], sure = o.sure ?? SURE[rung]; let h = s.holds.find(h => h.who === who && h.ev === ev.id && h.how !== 'told' && how !== 'told'); if (h) { if (sure > h.sure) Object.assign(h, { sure, rung, how, by: o.by ?? h.by }); for (const k in slots) if (slots[k] !== null && slots[k] !== undefined) h.slots[k] = k === 'car' ? { ...h.slots.car, ...Object.fromEntries(Object.entries(slots.car).filter(e => e[1] !== null)) } : slots[k]; return h; }
    h = { id: 'h' + s.next++, ev: ev.id, kind: ev.kind, who, how, by: o.by ?? null, rung, sure, from: o.from ?? null, fromHold: o.fromHold ?? null, hop: o.hop ?? 0, min: this.minute(), slots: { when: this.minute(), where: ev.at, ...slots }, lost: [], because: [], told: [] }; s.holds.push(h); if (s.holds.length > 400) s.holds.shift(); return h;
  }
  /** one passer-by and one deed. person: { id, x, z, yaw, knows (he knows Frank), upright } */
  witness(ev, p, at, soft) {
    const h = this.him, d = hyp(p.x - h.x, p.z - h.z), L = this.light(h.x, h.z); if (d > 70) return; const y = this.L.height(p.x, p.z) + 1.6; const to = atan2(h.x - p.x, h.z - p.z), turned = abs(wrap(to - (p.yaw || 0))) > 1.75; if (this.senses.open(p.x, y, p.z, h) < .3) { if (d < 45 && !soft) this.hold(p.id, ev, 'heard', 1, {}); return; } if (turned && soft) return;
    const rung = this.senses.rung(d, L, { car: !h.man, knows: !!p.knows, turned: false }); if (rung < 2) return; const from = wrap(atan2(p.x - h.x, p.z - h.z) - h.yaw), end = min(abs(from), Math.PI - abs(from)), plate = !h.man && d < this.R.sight.plate * L && end < .7 ? (abs(h.v) < 6 ? 1 : .5) : 0;
    this.hold(p.id, ev, 'saw', rung, { car: h.man ? undefined : this.carSlots(plate, d < 30), way: this.wayName(h.x, h.z, h.vx, h.vz), hit: ev.slots.hit, police: this.s.phase === 'chase' ? true : undefined }, { by: rung >= 5 ? 'frank' : null });
  }
  /** twice a second: who stands there and looks after them */
  bystanders(ctx) { const s = this.s; if (s.phase !== 'chase' || !s.chase) return; const ev = s.ev.find(e => e.id === s.chase.ev); if (!ev) return; for (const p of ctx.people || []) if (hyp(p.x - this.him.x, p.z - this.him.z) < 40) { const had = s.holds.length; this.witness(ev, p, this.him, true); if (s.holds.some(q => q.who === p.id && q.ev === ev.id && q.how === 'saw') && this.senses.open(p.x, this.L.height(p.x, p.z) + 1.6, p.z, this.him) > .3) this.folk.noted(p.id, this.him, s.t); if (s.holds.length > had) s.chase.seenBy++; } }

  // ---- eyes: ten times a second
  /**
   * They are after a car they have seen, or a man they have seen get out of it. If he leaves the car, or changes it, where nobody sees him do it, they do not know him:
   * then he is a man on the pavement, or somebody in another car. Until one who has seen his face comes near.
   */
  knownNow(h) {
    const s = this.s, W = s.want; if (!W) return true; const seen = s.unseen < 1.5; if (h.man !== W.man) { W.known = (seen || s.phase === 'stopped') && W.known; W.man = h.man; W.left = h.man && !W.known; if (!h.man && this.look.plate === W.plate) W.known = true; } if (!h.man && this.look.plate !== W.plate) { if (seen && W.known) W.plate = this.look.plate; else W.known = false; } else if (!h.man) W.known = true; return W.known;
  }
  /** near enough to know him again by his face */
  sameFace(e, h) { const s = this.s, S = this.R.sight, d = hyp(h.x - e.x, h.z - e.z); if (!(s.chase?.face || this.R.police.knowsFrank) || d > (h.man ? S.known : S.face) * this.light(h.x, h.z)) return false; const p = this.senses.look(e, h, true); return !!p && (h.man ? p.behind === false : p.face > 0); }
  /** the car stands there and he is gone */
  foundCar(c) { const s = this.s, q = this.W.car; if (!q) return false; const e = this.eyeOf(c), p = this.senses.look(e, { x: q.x, y: q.y, z: q.z, yaw: q.yaw, vx: 0, vz: 0, lamps: false, man: false }, true, true); if (!p) return false; s.chase.plate = true; c.s.read = this.look.plate; this.cue('car_found', { x: q.x, z: q.z, y: q.y + 1, strength: .3, reach: 10 }); this.air(c.car.id, 'car_empty', {}); this.finish('lost', 'left the car'); return true; }
  eyes(dt) {
    const s = this.s, h = this.him, S = this.R.sight, known = this.knownNow(h); let any = false; for (const c of this.crews) {
      if (c.car.gone) continue; const held = !['patrol', 'wait', 'off', 'goto'].includes(c.s.role), e = this.eyeOf(c), p = known || !held && !h.man ? this.senses.look(e, h, held && known, c.s.seenT > 2.5) : this.sameFace(e, h) ? (s.want.known = true, this.senses.look(e, h, true)) : null; if (!known && !p && s.phase === 'search' && h.man && s.want?.left && s.chase && this.foundCar(c)) return; if (p) { any = true; c.saw(p, s.t);
        if (p.plate) { c.s.plateT += dt * (p.open > .6 ? 1 : .5); c.s.plate = clamp(c.s.plateT / S.plateSecs, 0, 1); if (c.s.plate >= 1 && !c.s.read) { c.s.read = this.look.plate || '?'; this.plateRead(c); } } if (p.face) { c.s.faceT += dt * p.face; if (c.s.faceT > S.faceSecs && !c.s.face) { c.s.face = true; if (s.chase) s.chase.face = true; } }
      } else if (!held || c.s.seenT > 1.5) this.listen(c, e, h);
      // what they can see is empty is struck out of the picture in their head
      if (c.s.guess && !p) c.strike((x, z) => { const d = hyp(x - e.x, z - e.z); if (d > (this.night() > .5 ? 55 : 90)) return false; const a = atan2(x - e.x, z - e.z); if (d > 7 && abs(wrap(a - e.yaw)) > .95 && abs(wrap(a - e.gaze)) > 1.08) return false; return this.W.ray(e.x, e.y, e.z, x, this.L.height(x, z) + 1.1, z, .02) > .99; });
    }
    for (const m of s.men) { const y = this.L.height(m.x, m.z) + 1.62, p = m.downT > 0 || !known && !this.sameFace({ x: m.x, y, z: m.z, yaw: m.yaw, gaze: m.look ?? m.yaw, front: 1.3, half: 1.3 }, h) ? null : this.senses.look({ x: m.x, y, z: m.z, yaw: m.yaw, gaze: m.look ?? m.yaw, front: 1.3, half: 1.3 }, h, true, (m.unseen || 0) > 2.5); m.sees = p; m.unseen = p ? 0 : (m.unseen || 0) + dt; if (p) { any = true; m.last = { x: p.x, z: p.z, yaw: p.yaw }; const c = this.crews[m.n]; if (!c.car.gone && c.s.seenT > .8 && s.t - (m.callT ?? -9) > 2) { m.callT = s.t; c.told({ x: p.x, z: p.z, vx: p.vx, vz: p.vz, wide: 5, man: p.man }, s.t); } if (p.face && !p.man) { m.faceT = (m.faceT || 0) + dt; if (m.faceT > .8 && s.chase) s.chase.face = true; } } }
    if (h.man && s.want && s.chase && !s.chase.plate && this.W.car && s.want.plate === this.look.plate) this.readLeft(dt);
    s.unseen = any ? 0 : s.unseen + dt; if (any) s.last = { x: h.x, z: h.z, vx: h.vx, vz: h.vz, man: h.man, t: s.t }; this.anySee = any;
  }
  /** he has got out and run: the number of the car he left stands there for anybody of them who comes past it */
  readLeft(dt) { const s = this.s, q = this.W.car, S = this.R.sight, t = { x: q.x, y: q.y, z: q.z, yaw: q.yaw, vx: 0, vz: 0, lamps: false, man: false }; let near = false; for (const c of this.crews) if (!c.car.gone && this.senses.look(this.eyeOf(c), t, true, true)?.plate) near = true; for (const m of s.men) if (!(m.downT > 0) && hyp(m.x - q.x, m.z - q.z) < 7 && this.light(q.x, q.z) > .2) near = true; s.leftT = near ? (s.leftT || 0) + dt : s.leftT || 0; if (s.leftT > S.plateSecs) { s.chase.plate = true; this.air(this.leadId(), 'car_plate', { plate: this.look.plate }); } }
  /** the ears of crew n at this moment */
  earOf(n) { this.ears.s = (Math.imul(this.k + 1, 2654435761) ^ Math.imul(n + 3, 40503 * 65537) ^ this.earSeed) >>> 0; this.ears.next(); return this.ears; }
  listen(c, e, h) { if (h.man) return; const H = this.R.hear, v = abs(h.v); let reach = 0; if (h.on) reach = H.engine * clamp((h.rpm - 1500) / 2600, 0, 1); const car = this.ctx.car; if (car.wheels && car.wheels.some(w => w.slide > 1.2)) reach = max(reach, H.squeal); if (this.ctx.horn) reach = max(reach, H.horn); const ears = this.earOf(c.n); if (reach > 2 && ears.next() < .25) { const p = this.senses.hear(e, h, reach, ears); if (p && v > .5) { c.heard(p, this.s.t); if (c.s.role === 'search' && this.s.t - (c.s.earT ?? -9) > 12) { c.s.earT = this.s.t; this.air(c.car.id, 'car_hear', {}); } } } }
  plateRead(c) { const s = this.s, P = this.look.plate, F = s.file; this.air(c.car.id, 'car_plate', { plate: P }); const hot = F.plates[P]; if (s.chase) s.chase.plate = true; s.noted[P] = round2(s.t); if (hot && ['patrol', 'look', 'goto', 'wait'].includes(c.s.role)) { this.air('control', hot.why === 'car_taken' ? 'ctl_match_stolen' : 'ctl_match', {}); this.cause(hot.why === 'car_taken' ? 'car_taken' : 'wanted', c, null); } else if (!hot && c.s.role !== 'chase') this.air('control', 'ctl_nothing', {}); }

  // ---- why they want him
  cause(kind, c, ev) {
    const s = this.s, w = this.R.weight[kind] ?? .1; if (!s.causes.some(q => q.kind === kind)) s.causes.push({ kind, t: round2(s.t), ev: ev?.id ?? null, w }); if (kind === 'hit_thing' && w < .12 && s.phase === 'calm' && !(ev?.slots.v > 5)) return; if (['calm', 'eyed'].includes(s.phase) && c) this.signal(c);
  }
  /** is it more than fast driving and running away from it */
  grave() { return this.s.causes.some(q => this.R.police.grave.includes(q.kind)); }
  weight() { return this.s.causes.reduce((a, q) => max(a, q.w), 0); }
  phase(p) { const s = this.s; if (s.phase !== p) { s.phase = p; s.pT = 0; this.cue('phase', { phase: p, strength: 0, reach: 0 }); } }
  signal(c) { const s = this.s; if (s.phase === 'signal') return; s.want = { plate: this.look.plate, man: this.him.man, known: true, left: false }; this.phase('signal'); s.order = { n: c.n, lit: 0, given: false, t: 0, v0: abs(this.him.v), low: 0 }; c.role('signal'); s.results.length = 0; }

  // ============================================================ the course, ten times a second
  course(dt, ctx) {
    const s = this.s, R = this.R, h = this.him; for (const c of this.crews) if (!c.car.gone && c.car.car.damage.engine > .8 && c.s.role !== 'out' && c.s.role !== 'off') { c.role('off'); c.car.siren = false; this.air(c.car.id, 'car_out', {}); }
    this['at_' + s.phase]?.(dt, h, ctx); this.lampsOn(); this.second(dt);
    // the road out of the made town
    if ((s.phase === 'chase' || s.phase === 'search') && !h.man && s.chase) for (const n of this.net.nodes) if (n.end) { const d = hyp(n.x - h.x, n.z - h.z); if (d > this.R.edge.warn) continue; const behind = this.crews.reduce((a, c) => c.car.gone || c.s.seenT > .6 ? a : min(a, hyp(c.car.x - h.x, c.car.z - h.z)), 1e9), held = behind < this.R.edge.near; if (d >= 11) { if (held && !s.edgeSaid) { s.edgeSaid = true; this.cue('edge_held', { x: n.x, z: n.z, way: n.end, d: round2(behind), strength: 0, reach: 0 }); } continue; } if (held) { this.cue('edge', { x: n.x, z: n.z, way: n.end, held: true, strength: 0, reach: 0 }); return this.finish('caught', 'on the road out'); } if (s.left) return; this.cue('edge', { x: n.x, z: n.z, way: n.end, strength: 0, reach: 0 }); if (s.unseen < 1) return this.finish('edge'); this.leaves(); return; } /* the game may now let its hour go by. If nobody saw him leave, the police go on exactly as before: they cannot know */ if (s.left && !this.net.nodes.some(n => n.end && hyp(n.x - h.x, n.z - h.z) < 16)) s.left = false; // he has come back
  }
  lampsOn() { const s = this.s; for (const c of this.crews) { const p = c.car, r = c.s.role; p.blue = !p.gone && (['signal', 'stop', 'chase'].includes(r) || r === 'goto' && s.phase === 'chase' || r === 'search' && s.phase === 'chase'); const was = p.siren; p.siren = p.blue && s.phase === 'chase' && r !== 'stop' && abs(p.v) > 2 && !(c.s.tactic === 'pin'); if (p.siren !== was) this.cue(p.siren ? 'siren_on' : 'siren_off', { x: p.x, y: p.y + 1.4, z: p.z, id: p.id, strength: 1, reach: 180 }); } }
  // ---- nothing is the matter
  at_calm(dt, h) {
    const s = this.s, L = this.R.law; for (const c of this.crews) {
      if (c.s.role === 'search' && c.s.t > (c.s.lookFor || 40)) { c.role('wait'); this.air(c.car.id, 'car_nothing', {}); } if (c.car.gone || !['patrol', 'look', 'goto', 'wait', 'search'].includes(c.s.role)) continue; if (c.s.role === 'goto' && c.s.there) { c.role('patrol'); continue; } if (c.s.role === 'wait' && c.s.t > this.R.search.wait) { c.role('patrol'); c.s.guess = null; c.s.fix = null; continue; }
      const p = c.s.last; if (c.s.seenT > .3 || !p || p.man || h.man) { if (c.s.role === 'look' && c.s.seenT > 3) c.role('patrol'); continue; } const v = hyp(p.vx, p.vz) / MPH; c.s.speedT = v > L.stopMph ? (c.s.speedT || 0) + dt : 0; if (c.s.speedT > .6) { this.air(c.car.id, 'car_speeder', {}); this.cause('speed', c, this.deed('speed', h, { mph: Math.round(v) })); return; }
      if (this.night() > .6 && !h.lamps && v > 6 && p.d < 40) { s.dark += dt; if (s.dark > 1.2) { s.dark = 0; this.cause('obstruct', c, this.deed('no_lamps', h, {})); return; } }
      const like = s.file.looks.find(q => (q.colour && q.colour === this.look.colour ? 1 : 0) + (q.model && q.model === this.look.model ? 1 : 0) + (q.sign && q.sign === this.look.sign ? 1 : 0) + (q.dent && this.W.car.damage.hits > 1 ? 1 : 0) >= 2), curious = like || v > L.lookMph; if (curious && c.s.role === 'patrol' && !c.s.read) { c.role('look'); c.s.like = !!like; if (like) this.air(c.car.id, 'car_like', {}); }
      if (c.s.role === 'look' && (c.s.read || c.s.t > 14)) { c.role('patrol'); c.s.plateT = 0; c.s.read = c.s.read ? '' + c.s.read : null; }
    }
  }
  // ---- the blue lamp, and what he does about it
  at_signal(dt, h) {
    const s = this.s, o = s.order, c = this.crews[o.n], L = this.R.law; o.t += dt; const l = c.s.last, d = l ? hyp(l.x - c.car.x, l.z - c.car.z) : 99, seen = c.s.seenT < .5; /* what they last saw of him, not where he is */ if (h.man) { this.flee(c, 'on foot'); return; }
    if (!o.given) { if (seen) o.lit += dt * (d < 38 ? 1 : d < 95 ? .3 : 0); if (o.lit > L.orderSecs) { o.given = true; o.t = 0; o.v0 = abs(h.v); o.d0 = d; this.cue('horns', { x: c.car.x, y: c.car.y + 1.4, z: c.car.z, id: c.car.id, strength: .8, reach: 120 }); this.cue('flash', { x: c.car.x, y: c.car.y + .7, z: c.car.z, id: c.car.id, strength: 1, reach: 60 }); this.air(c.car.id, 'car_stopping', {}); } if (!seen && c.s.seenT > (this.weight() < .2 ? 12 : 4) || o.t > 40) { if (this.weight() < .2) { this.phase('calm'); c.role('patrol'); s.causes = []; return; } this.flee(c, 'gone'); } return; }
    const v = seen ? abs(h.v) : o.v ?? abs(h.v); o.v = v; o.low = seen && v < .6 ? o.low + dt : 0; o.min = min(o.min ?? 99, v); if (o.low > .8) { this.phase('stopped'); s.script = { step: 'park', t: 0, x: h.x, z: h.z }; c.role('stop'); return; }
    const faster = seen && o.t > 1.2 && v > max(o.v0, o.min) + 2.6 && v > 7, away = d > 95 && d > (o.d0 ?? 99) + 20 || c.s.seenT > (o.min < o.v0 * .92 ? 9 : 4), late = seen && o.t > L.chooseSecs && v > (o.t > L.chooseSecs + 14 ? 1 : o.t > L.chooseSecs + 7 ? 3 : max(L.fleeAbove, o.v0 * .55)); if (o.t > 4.5 && !o.again && v > 5) { o.again = true; this.cue('horns', { x: c.car.x, y: c.car.y + 1.4, z: c.car.z, id: c.car.id, strength: .9, reach: 130 }); this.shout(c, 'pull_over'); } if (faster || away || late) this.flee(c, faster ? 'put his foot down' : away ? 'gone' : 'drove on');
  }
  flee(c, how) {
    const s = this.s, ev = this.deed('fled', this.him, { how, police: true }); if (!s.causes.some(q => q.kind === 'fled')) s.causes.push({ kind: 'fled', t: round2(s.t), ev: ev.id, w: this.R.weight.fled }); s.chase = { t0: round2(s.t), secs: 0, search: 0, ev: ev.id, how: null, plate: !!c.s.read, face: c.s.face, touches: 0, hard: 0, hits: 0, hisHard: 0, copHits: 0, copHard: 0, people: 0, seenBy: 0, lost: 0, resumed: 0, called: false, cause: s.causes.map(q => q.kind), top: 0 }; s.danger = min(s.danger, 25); s.warned = 0; s.unseen = min(s.unseen, 1); this.phase('chase'); c.role('chase'); c.s.tries = 0; this.air(c.car.id, 'car_off', {}); for (const q of this.crews) if (q !== c && !q.car.gone && q.s.role === 'patrol') { q.role('chase'); }
  }
  // ---- after him
  at_chase(dt, h) {
    const s = this.s, C = s.chase, R = this.R, D = R.danger; C.secs += dt; const v = abs(h.v); C.top = max(C.top, v); this.radioFix(dt);
    // the sergeant listens: how fast, how many people about, how much has been hit
    if (s.unseen < 1) { s.danger += dt * (D.base + max(0, v - D.speed[0]) * D.speed[1]) * (C.plate && !this.grave() ? D.known : 1); if (v > D.calmPace) for (const p of this.ctx.people || []) if (hyp(p.x - h.x, p.z - h.z) < D.peopleWithin) { s.danger += dt * D.people; break; } } if (s.danger > D.most * .6 && !s.warned) { s.warned = 1; this.air('sergeant', 'sgt_careful', {}); }
    if (s.danger > D.most || C.secs > R.chase.most || C.secs + C.search > R.chase.total) return this.letGo(s.danger > D.most ? 'danger' : 'long');
    if (!this.crews.some(c => !c.car.gone && !['off'].includes(c.s.role)) && !s.men.some(m => m.unseen < 3)) return this.finish('lost', 'no car left');
    let near = 1e9; for (const c of this.crews) if (!c.car.gone && c.s.role === 'chase') { near = min(near, s.last ? hyp(c.car.x - s.last.x, c.car.z - s.last.z) + hyp(s.last.vx, s.last.vz) * s.unseen : 0); } const F = R.foot, wide = s.last?.man ? R.chase.footFar : R.chase.far; /* how far off he was when they last had him, and has got since: not where he really is (test/fair.mjs) */ if (s.unseen > R.chase.unseen || s.unseen > 1.5 && near > wide) { C.lost++; s.lostAt = { ...s.last }; s.searchFor = this.luck.between(...R.search.secs); this.phase('search'); for (const c of this.crews) if (!c.car.gone && c.s.role === 'chase') { c.role('search'); c.s.cold = 0; } this.air(this.leadId(), 'car_lost', {}); return; } void F;
    this.alongside(h, v); for (const c of this.crews) if (!c.car.gone && this.grave() && c.s.tactic === 'cut' && c.s.cut?.there && c.s.fix && hyp(c.s.fix.x - c.car.x, c.s.fix.z - c.car.z) < 130 && abs(c.car.v) < .5 && !s.men.some(m => m.n === c.n)) this.getOut(c).gate = true; /* across the road, and it is a grave matter: one of the two gets out and stands in the gap. For a speeder nobody puts himself before a bonnet */
  }
  leadId() { let b = null, t = 1e9; for (const c of this.crews) if (!c.car.gone && c.s.seenT < t) { t = c.s.seenT; b = c; } return b?.car.id ?? 'police0'; }
  /** what one car sees the other hears, a moment later and not to the yard */
  radioFix(dt) {
    const s = this.s; s.relayT -= dt; const see = this.crews.filter(c => !c.car.gone && c.s.seenT < .4 && c.s.last); for (const c of this.crews) c.s.alone = see.length < 2; if (s.relayT > 0 || !see.length) return; const c = see[0], p = c.s.last; s.relayT = this.R.chase.relay; const others = this.crews.filter(q => q !== c && !q.car.gone && q.s.seenT > 1 && ['chase', 'goto', 'search'].includes(q.s.role)); const X = this.net.near(p.x, p.z, {}), a = this.luck.bell() * 8; for (const q of others) { q.s.q.push({ at: s.t + 1.6, how: 'radio', x: p.x + X.hx * a, z: p.z + X.hz * a, vx: p.vx, vz: p.vz, yaw: p.yaw, wide: 14, t: s.t, man: p.man }); this.ahead(q, p); } if (s.lines.car_where === undefined || s.t - s.lines.car_where > 8) this.air(c.car.id, 'car_where', { place: this.placeName(p.x, p.z), way: this.wayName(p.x, p.z, p.vx, p.vz) });
  }
  /** what the crews tell each other over the radio of themselves: where each stands, or where it is going to stand */
  mates(me, all) { const L = []; for (const c of this.crews) { if (c === me || c.car.gone || !['chase', 'search', 'goto'].includes(c.s.role)) continue; if (all) L.push({ x: c.car.x, z: c.car.z, part: c.s.part }); else if (c.s.cut && ['cut', 'lie'].includes(c.s.tactic)) L.push(c.s.cut); } return L; }
  /** the car that has not got him before it is told where he is and which way he goes: is there a mouth of a street he has to come by, and can it be there before him? If not, it drives to where it comes least too late */
  ahead(c, p) {
    const net = this.net, v = hyp(p.vx, p.vz), old = c.s.tactic === 'cut' ? c.s.cut : null; if (p.man || c.s.role !== 'chase') return; if (v < 2.5) { if (old && !(old.there && hyp(old.x - p.x, old.z - p.z) < 40)) c.tactic('hunt'); c.s.lead = null; return; } if (old?.there && hyp(old.x - p.x, old.z - p.z) < 45) return;
    const o = net.near(p.x, p.z, {}), dir = p.vx * o.hx + p.vz * o.hz >= 0 ? 1 : -1, u = clamp(v * .95, 10, 17), r = c.askPost([{ e: o.e, s: o.s, dir, v: u, p: .92 }, { e: o.e, s: o.s, dir: -dir, v: u * .7, p: .08 }], old, this.R.chase.post, { worth: q => q.narrow || q.w < 2.8 ? 1 : q.w < 3.6 ? .95 : .75 });
    if (r.post && this.net.nodes.some(n => n.end)) { /* they stand across a road to keep him from getting away. Where no road leads out, the second car just comes from the other side */ if (!old || old.i !== r.post.i) { c.s.cut = r.post; c.s.planT = 0; } c.tactic('cut'); } else if (old) c.tactic('hunt'); const l = r.late?.q; c.s.lead = l ? { x: l.x, z: l.z, e: l.e, s: l.s, dir: 0, t: this.s.t } : null; // no corner it can be at before him: at least to the one where it comes least too late
  }
  /** "he's made off" is heard in the next beat's car: if it is free it sets off at once, and has to drive here */
  second(dt) {
    const s = this.s, P = this.R.police; void dt; if (!['chase', 'search'].includes(s.phase) || !s.chase || P.called < 1) return; if (!s.called) { if (s.phase === 'chase' && s.chase.secs > (s.askAt ?? P.callAfter)) { this.air(this.leadId(), 'car_help', {}); const g = this.grave() ? 1 : 0; if (this.luck.next() < P.free[g]) { s.called = { t: s.t + this.luck.between(...P.comesAfter[g]), here: false }; s.chase.called = true; this.air('control', 'ctl_coming', {}); } else { s.askAt = s.chase.secs + P.askAgain; this.air('control', 'ctl_nobody', {}); } } }
    else if (!s.called.here && s.t > s.called.t) { const n = this.cars.findIndex(c => c.gone); if (n < 0) { s.called.here = true; return; } s.called.ways ??= this.waysIn(n); const at = s.called.ways.find(q => !this.seesItCome(q)); if (!at) return; s.called.here = true; this.cars[n].enter(at.x, at.z, at.yaw, 9); const c = this.crews[n]; c.s = c.blank(); c.drv.path = null; c.role(s.phase); if (s.last) { c.told({ ...s.last, wide: 14 }, s.t); c.take(s.t); if (s.phase === 'chase' && s.unseen < 3) this.ahead(c, s.last); } this.air(this.cars[n].id, 'car2_here', {}); }
  }
  /** by which road the second car comes in: the ways into the quarter, first the one he seems to be making for as the radio has it */
  waysIn(n) {
    const net = this.net, l = this.s.last; let E = net.nodes.filter(q => q.end); if (!E.length) E = net.nodes.filter(q => q.dead && !net.edges[q.out[0].e].yard && !net.edges[q.out[0].e].narrow); const L = []; for (const q of E) { const o = q.out[0], e = net.edges[o.e], p = net.at(e, o.dir > 0 ? 5 : e.len - 5, {}), hx = p.hx * o.dir, hz = p.hz * o.dir, lx = l ? q.x - l.x : 0, lz = l ? q.z - l.z : 0, ld = hyp(lx, lz) || 1; L.push({ x: p.x + hz * 2.1, z: p.z - hx * 2.1, yaw: atan2(hx, hz), end: !!q.end, w: ld - 90 * (l ? (l.vx * lx + l.vz * lz) / ld / (hyp(l.vx, l.vz) + 1) : 0) + this.luck.next() * 60 }); } L.sort((a, b) => a.w - b.w); if (!L.length) { const q = this.farPlace(n); if (q) L.push(q); } return L;
  }
  /** no car may come out of nothing before the player's eyes: only for this Frank's true place is asked. Where a road really leads out of the made town a car may come in sight there (JOIN.md: the road needs a bend or a brow), only not on top of him; in a town without such a road it comes by another street, or a moment later */
  seesItCome(q) { const h = this.him; if (this.W.parked.some(p => !p.gone && hyp(p.x - q.x, p.z - q.z) < 7)) return true; if (!h) return false; const d = hyp(q.x - h.x, q.z - h.z); return d < 45 || !q.end && d < 170 && this.W.ray(h.x, (h.y || 0) + 1.6, h.z, q.x, this.L.height(q.x, q.z) + 1, q.z, .05) > .98; }
  // ---- he stands, and they are there: out of the car, to his door
  alongside(h, v) {
    const s = this.s; for (const c of this.crews) { if (c.car.gone || c.s.role !== 'chase' || c.s.seenT > .8) continue; if (c.s.tactic === 'along' && abs(c.s.gap) < 3 && s.t - (c.s.waveT ?? -99) > 14) { c.s.waveT = s.t; this.shout(c, 'pull_over'); } /* beside him, the window down */ const d = hyp(c.car.x - h.x, c.car.z - h.z); if (abs(c.car.v) < .7 && d < 17 && (h.man ? true : v < 1.3 || v < 2.4 && c.s.slowT > 1.2) && !s.men.some(m => m.n === c.n)) { this.getOut(c); if (!h.man && !s.saidOut) { s.saidOut = s.t; this.shout(c, 'out_car'); } } }
  }
  getOut(c) { const p = c.car, S = sin(p.yaw), K = cos(p.yaw), q = { x: p.x + K * 1.5 + S * .1, z: p.z - S * 1.5 + K * .1 }; this.W.pushCircle(q, .28, p); const m = man('pc' + c.n + '_' + this.s.next++, c.n, q.x, q.z, p.yaw); m.outT = this.R.foot.starts; const l = c.s.last; if (l) { m.last = { x: l.x, z: l.z, yaw: l.yaw }; m.unseen = c.s.seenT; m.look = atan2(l.x - m.x, l.z - m.z); } this.s.men.push(m); this.cue('car_door', { x: q.x, z: q.z, y: p.y + 1, strength: .4, reach: 22, id: p.id }); return m; }
  /** where he goes to: Frank's door (on the right), or the other one, or the bonnet, if a wall stands there */
  door(h) { const S = sin(h.yaw), K = cos(h.yaw), r = this.R.foot.window, at = (a, b) => ({ x: h.x + K * a + S * b, z: h.z - S * a + K * b }), L = [at(-r, -.1), at(r, -.1), at(0, 2.75), at(0, -2.9)]; return L.find(q => clear(this.W, q.x, q.z, .26, null)) ?? L[0]; }
  /** Frank's car against a constable: he goes down, is hurt and gets up again; never more than that */
  runDown(m, c) { if (m.downT > 0 || abs(c.x - m.x) > 4 || abs(c.z - m.z) > 4) return false; const v = hyp(c.vx, c.vz); if (v < 2.7) return false; const q = this.W.circle(c.shell, m.x, m.z, .24); if (!q) return false; const into = c.vx * q.nx + c.vz * q.nz; if (into < 2.7) return false; const mph = into / MPH; m.downT = mph < 10 ? 2 : mph < 25 ? 6 : 16; m.x += q.nx * (q.d + .3); m.z += q.nz * (q.d + .3); m.mode = 'down'; m.way = null; m.atDoor = 0; this.cue('struck', { x: m.x, z: m.z, y: 1, id: m.id, strength: clamp(into / 10, .2, 1), reach: 30 }); this.deed('struck_officer', { x: m.x, z: m.z }, { on: m.id, v: into }); this.s.danger += this.R.danger.hurt * .5; if (this.s.chase) this.s.chase.people++; return true; }
  /** the fight rules tell it here when a constable is put down by hand: who, for how long */
  felled(id, secs = 12) { const m = this.s.men.find(m => m.id === id); if (!m) return false; m.downT = secs; m.mode = 'down'; m.way = null; this.deed('struck_officer', { x: m.x, z: m.z }, { on: id, how: 'by hand' }); this.s.danger += this.R.danger.hurt * .3; return true; }
  menStep(dt, ctx) {
    const s = this.s, h = this.him, F = this.R.foot; if (!s.men.length) return; const cars = [ctx.car]; for (const c of cars) { this.box0 ??= {}; Object.assign(this.box0, { x: c.x, z: c.z, vx: c.vx, vz: c.vz, yaw: c.yaw, half: this.H.car.dims.half, front: this.H.car.dims.front, rear: this.H.car.dims.rear }); }
    for (let i = s.men.length - 1; i >= 0; i--) { const m = s.men[i], c = this.crews[m.n]; if (m.outT > 0) { m.outT -= dt; m.mode = 'getting out'; continue; } if (this.runDown(m, ctx.car)) continue; if (dodge(m, dt, this.W, [this.box0])) continue; let goal = null, pace = F.walk;
      const see = m.unseen < 1.5 && m.last; if (s.phase === 'chase' || s.phase === 'stopped') { if (s.phase === 'chase') pace = F.run; if (h.man ? see && hyp(m.last.x - m.x, m.last.z - m.z) < 60 : see && abs(h.v) < 3.2) { goal = h.man ? { x: m.last.x, z: m.last.z } : this.door({ ...m.last }); m.look = atan2(m.last.x - m.x, m.last.z - m.z);
          const d = hyp(goal.x - m.x, goal.z - m.z); m.atDoor = !h.man && d < (abs(h.v) < 1.2 ? .55 : .8) && abs(h.v) < 2.2 ? (m.atDoor || 0) + dt : 0; if (d < .3) goal = null; if (s.phase === 'chase' && (h.man ? hyp(h.x - m.x, h.z - m.z) < F.collar && (m.grab = (m.grab || 0) + dt) > F.collarSecs : m.atDoor > F.doorSecs)) { this.shout(m, h.man ? 'got_you' : 'keys_out'); return this.finish('caught'); } if (h.man && hyp(h.x - m.x, h.z - m.z) >= F.collar) m.grab = 0; if (h.man && s.t - (m.shoutT ?? -9) > 6) { m.shoutT = s.t; this.shout(m, 'stop_there'); } } else if (h.man && m.last && s.unseen < this.R.chase.footUnseen) { goal = { x: m.last.x, z: m.last.z }; if (hyp(goal.x - m.x, goal.z - m.z) < 1) goal = null; } }
      if (!goal && s.phase === 'chase' && !h.man && c.s.tactic === 'cut' && c.s.cut?.there && !c.car.gone) { goal = this.gate(m, c); if (hyp(goal.x - m.x, goal.z - m.z) < .3) { goal = null; m.v = 0; m.mode = 'halt'; m.yaw = m.last ? atan2(m.last.x - m.x, m.last.z - m.z) : m.yaw; continue; } pace = F.run; }
      if (!goal && (s.phase !== 'stopped' && !(s.phase === 'chase' && !h.man && abs(h.v) < 2.6 && see))) { // back to the car if it is there, else he walks on by himself
        const p = c.car, dc = hyp(p.x - m.x, p.z - m.z), calls = !p.gone && dc < 13 && (m.waitT = (m.waitT || 0) + dt) < 6 && c.s.role !== 'off'; if (calls) c.s.holdFor = .25; /* the driver sees him come and waits for him, six seconds at the most */ if (!p.gone && (abs(p.v) < .6 || calls)) { const S = sin(p.yaw), K = cos(p.yaw), q = { x: p.x + K * 1.35, z: p.z - S * 1.35 }; if (hyp(q.x - m.x, q.z - m.z) < .8) { s.men.splice(i, 1); this.cue('car_door', { x: m.x, z: m.z, y: p.y + 1, strength: .5, reach: 22, id: p.id }); continue; } goal = q; pace = s.phase === 'chase' ? F.run : F.walk; } else if (s.phase === 'calm' && hyp(m.x - h.x, m.z - h.z) > 60) { s.men.splice(i, 1); continue; } else if (s.lostAt || s.last) goal = { x: (s.last ?? s.lostAt).x, z: (s.last ?? s.lostAt).z }; }
      walk(m, dt, this.W, goal, pace, F, null); }
  }
  /** beside the car that stands across the road, in the wider of the two gaps, his hand up. If Frank comes on he jumps clear (foot.js, dodge) */
  gate(m, c) {
    const p = c.car, g = c.s.cut, S = sin(p.yaw), K = cos(p.yaw), D = p.dim, y = this.L.height(p.x, p.z) + .8; if (!g.man) { const free = k => 9 * this.W.ray(p.x + S * k * 2.6, y, p.z + K * k * 2.6, p.x + S * k * 11.6, y, p.z + K * k * 11.6, .1); g.man = free(1) > free(-1) + .3 ? 1 : -1; } const k = g.man * ((g.man > 0 ? D.front : D.rear) + 1.35), q = { x: p.x + S * k, z: p.z + K * k }; return clear(this.W, q.x, q.z, .28, null) ? q : { x: p.x + S * k * .75, z: p.z + K * k * .75 };
  }
  // ---- gone from sight
  at_search(dt, h) {
    const s = this.s, C = s.chase, R = this.R; C.search += dt; if (this.crews.some(c => !c.car.gone && c.s.last && s.t - c.s.last.t < .5) || s.men.some(m => m.sees)) { C.resumed++; this.phase('chase'); for (const c of this.crews) if (!c.car.gone && ['search', 'goto', 'wait'].includes(c.s.role)) c.role('chase'); this.air(this.leadId(), 'car_again', {}); return; }
    this.radioFix(dt); const cold = this.crews.filter(c => !c.car.gone && c.s.role === 'search'), done = s.pT > s.searchFor || s.pT > this.R.search.secs[0] && cold.length && cold.every(c => (c.s.cold || 0) > 2) || C.secs + C.search > R.chase.total; if (done || !cold.length && !s.men.length) this.finish('lost'); void h;
  }
  /** the sergeant calls it off: they know the car, or enough has been broken */
  letGo(why) { const s = this.s; s.chase.why = why; this.air('sergeant', s.chase.plate ? 'sgt_off_plate' : 'sgt_off', {}); this.phase('drop'); for (const c of this.crews) if (!c.car.gone && c.s.role !== 'off') c.role('drop'); }
  at_drop() { if (this.s.pT > this.R.danger.letGo) this.finish('letgo'); }
  // ---- he stopped of his own accord
  at_stopped(dt, h) {
    const s = this.s, q = s.script, c = this.crews[s.order.n], S = this.R.stop; q.t += dt; if (!q.done && (s.unseen < 1 || s.unseen > 3) && (hyp(h.x - q.x, h.z - q.z) > 5 || abs(h.v) > 3.2 || h.man && hyp(h.x - this.W.car.x, h.z - this.W.car.z) > 9)) return this.flee(c, 'drove off from the stop'); if (this.held) return; const m = s.men.find(m => m.n === c.n), next = n => { q.step = n; q.t = 0; }; if (s.pT > S.most) return this.wave(c);
    if (q.step === 'park') { if (c.s.parked && abs(c.car.v) < .3 || q.t > 12) { if (hyp(c.car.x - h.x, c.car.z - h.z) < 26) { this.getOut(c); next('walk'); } else if (q.t > 20) this.wave(c); } }
    else if (q.step === 'walk') { if (m && m.atDoor > .2 || q.t > 14) { next('look'); this.shout(m || c, this.weight() > .2 ? 'window_grave' : 'window'); this.cue('at_window', { x: h.x, z: h.z, y: h.y + 1.2, strength: 1, reach: 5 }); c.s.face = true; } }
    else if (q.step === 'look') { if (q.t > S.look) { next('check'); this.air('constable', 'pc_check', { plate: this.look.plate }); c.s.read = this.look.plate; s.noted[this.look.plate] = round2(s.t); c.s.plate = 1; } }
    else if (q.step === 'check') { if (q.t > S.check) { const hot = s.file.plates[this.look.plate], grave = hot && ['car_taken', 'wanted', 'hit_person', 'struck_officer'].includes(hot.why) || s.causes.some(k => this.R.police.grave.includes(k.kind)); this.air('control', hot ? hot.why === 'car_taken' ? 'ctl_match_stolen' : 'ctl_match' : 'ctl_nothing', {}); q.grave = grave; next('reply'); } }
    else if (q.step === 'reply') { if (q.t > 2.8) { if (q.grave) { this.shout(m || c, 'arrest'); return this.finish('caught', 'at the stop'); } next('caution'); this.shout(m || c, 'caution'); } } // he waits for the answer
    else if (q.step === 'caution') { if (q.t > S.caution) this.wave(c); }
  }
  /** the game may take the talk at the window over: chase.held = true stops the clock of it, and one of these ends it */
  verdict(what) { this.held = false; const c = this.crews[this.s.order?.n ?? 0]; if (what === 'arrest') this.finish('caught', 'at the stop'); else this.wave(c); }
  wave(c) { const s = this.s; if (s.script) s.script.done = true; this.shout(c, 'wave_on'); s.results.push({ how: 'stopped', t: round2(s.t), secs: round2(s.pT), causes: s.causes.map(q => q.kind), plate: true, face: true }); this.close('stopped'); c.role('patrol'); c.s.last = null; c.s.fix = null; }

  // ============================================================ over
  /** he has gone out of the quarter and nobody saw it: written down for the game, not for the police */
  leaves() { const s = this.s, C = s.chase; s.left = true; s.results.push(this.outcome('edge', 'unseen')); this.cue('end', { how: 'edge', note: 'unseen', strength: 0, reach: 0 }); void C; }
  /** what stopped him, for the records and the talk afterwards */
  byWhat(h) { const s = this.s, near = this.crews.filter(c => !c.car.gone && hyp(c.car.x - h.x, c.car.z - h.z) < 18); if (h.man) return 'on foot'; if (this.crews.some(c => !c.car.gone && s.t - (c.s.acrossT ?? -99) < 14 && hyp(c.car.x - h.x, c.car.z - h.z) < 30)) return 'road block'; if (near.length > 1) return 'between two cars'; if (this.net.edges[this.net.near(h.x, h.z, {}).e].dead) return 'dead end'; if (s.t - (s.lastHit ?? -9) < 9) return 'after a crash'; return 'turning or standing'; }
  outcome(how, note) { const s = this.s, C = s.chase, h = this.him, secs = C ? C.secs : 0, knowsPlate = C?.plate || this.crews.some(c => c.s.read); return { how, note, by: how === 'caught' ? (['at the stop', 'on the road out'].includes(note) ? note : this.byWhat(h)) : null, t: round2(s.t), secs: round2(secs), search: round2(C?.search ?? 0), causes: s.causes.map(q => q.kind), plate: !!knowsPlate, face: !!C?.face || how === 'caught', ...(C ? { why: C.why ?? null, touches: C.touches, hard: round2(C.hard), hits: C.hits, hisHard: round2(C.hisHard), copHits: C.copHits, copHard: round2(C.copHard), people: C.people, seenBy: C.seenBy, lost: C.lost, resumed: C.resumed, called: C.called, top: round2(C.top) } : {}) }; }
  /** how: caught, lost, edge, letgo, wrecked */
  finish(how, note = null) {
    const s = this.s, C = s.chase, h = this.him; if (how === 'caught' && !h.man && this.W.car.damage.engine > .8) note = 'wrecked'; const knowsPlate = C?.plate || this.crews.some(c => c.s.read), o = this.outcome(how, note); if (s.left) s.left = false; else s.results.push(o);
    if (knowsPlate && this.look.plate && how !== 'caught') { const why = s.causes.slice().sort((a, b) => b.w - a.w)[0]?.kind ?? 'fled'; s.file.plates[this.look.plate] = { why: why === 'speed' || why === 'reckless' ? 'fled' : why, t: s.t, min: this.minute(), days: this.R.after.hotDays[why] ?? 2, by: 'police' }; } else if (how !== 'caught' && C) s.file.looks.push({ colour: this.look.colour, model: this.look.model, sign: this.look.sign, dent: this.W.car.damage.hits > 1, why: 'fled', t: s.t, days: 2, by: 'police' });
    if (how === 'lost' || how === 'edge' && note !== 'unseen') this.air(this.leadId(), how === 'edge' ? 'car_edge' : 'car_nothing', {}); if (how === 'caught') { this.air(this.leadId(), 'car_got', {}); for (const c of this.crews) if (!c.car.gone) c.role('off'); } else for (const c of this.crews) if (!c.car.gone && c.s.role !== 'off') { if (c.n === 0 || how !== 'lost') c.role(how === 'lost' || how === 'edge' ? 'wait' : 'patrol'); else c.role('patrol'); c.s.read = null; c.s.plateT = 0; c.s.plate = 0; } if (how === 'letgo') this.air('sergeant', 'sgt_stand', {}); this.close(how);
  }
  close(how) { const s = this.s; this.cue('end', { how, strength: 0, reach: 0 }); this.phase(how === 'caught' ? 'caught' : 'calm'); s.chase = null; s.want = null; s.causes = []; s.order = null; s.script = null; s.called = null; s.askAt = null; s.left = false; s.edgeSaid = false; s.leftT = 0; s.danger = 0; s.warned = 0; s.saidOut = 0; for (const c of this.crews) { c.s.pinned = null; c.s.pinTry = 0; c.s.tries = 0; c.s.cut = null; } }
  /** after an arrest the game takes Frank away (a skip of hours); this puts the street back to normal */
  over() { this.s.men = []; for (const c of this.crews) if (!c.car.gone) { c.car.car.mend(); c.role('patrol'); } this.phase('calm'); }

  // ============================================================ what the town knows
  /** everything that is worth keeping, in the shape of the evening's minds.js: events and holds; the station's own file beside it */
  report() { const s = this.s; return { events: s.ev.map(e => ({ ...e })), holds: s.holds.map(h => ({ ...h, slots: { ...h.slots } })), police: JSON.parse(JSON.stringify(s.file)), results: s.results.map(r => ({ ...r })), rungs: RUNGS }; }

  /**
   * The next morning. He got away, but what do they have of him? { found, how, at (time of day), where, could: [who could name him if asked], line }.
   * plate: one of them read the whole number (or a witness gave it) and the car is his own or the firm's: the keeper's address is on the computer, a constable stands at the door at ten.
   * sign: nobody has the number, but somebody saw what is written on the car: they ask at the office. face: a constable saw his face from close by in light enough: he knows him again when he next passes within 25 m.
   * A taken car leads to its owner and not to him. Those who know him by sight and saw it are in `could`: whether they say so is their affair (the evening's minds).
   */
  morning() {
    const s = this.s, r = s.results.at(-1); const out = { found: false, how: null, at: null, where: null, could: [...new Set(s.holds.filter(h => h.rung >= 5 && h.by === 'frank' && !h.who.startsWith('police')).map(h => h.who))], line: null }; if (!r || r.how === 'caught' || r.how === 'stopped') return out; const mine = !this.look.taken && s.file.plates[this.look.plate]?.why !== 'car_taken', number = mine && this.look.plate && s.file.plates[this.look.plate], sign = mine && this.look.sign && s.holds.some(h => h.slots.car?.sign);
    if (number) return { ...out, found: true, how: 'plate', at: '10:00', where: "the keeper's door", line: 'morning_plate' }; if (sign) return { ...out, found: true, how: 'sign', at: '10:00', where: 'the office', line: 'morning_sign' }; if (r.face) return { ...out, found: true, how: 'face', at: null, where: 'wherever a constable next passes him within 25 m', line: 'morning_face' }; return out;
  }

  // ============================================================ seen and heard
  cue(type, o) { (this.live ? this.events : this.kept).push({ type, t: round2(this.s.t), ...o }); } // said between two steps (theft.js, verdict, over): it comes with the next one
  /** somebody says it in the open air */
  shout(from, id) { const p = from.car && from.car.x !== undefined ? from.car : from, L = LINES[id]; if (!L) return; this.cue('shout', { x: p.x, z: p.z, y: this.L.height(p.x, p.z) + 1.6, line: id, text: L.text, who: L.who, strength: .7, reach: 35 }); }
  /** it goes over the air: heard in Frank's ears only near an open police car, or if he holds a police radio; the queue keeps two from talking at once */
  air(from, id, fill) { const s = this.s, L = LINES[id]; if (!L) return; if (s.lines[id] !== undefined && s.t - s.lines[id] < (L.again ?? 6)) return; s.lines[id] = s.t; s.radio.push({ from, id, fill, t: s.t }); if (s.radio.length > 6) s.radio.shift(); }
  speak(dt) { const s = this.s; s.talkT -= dt; if (s.talkT > 0 || !s.radio.length) return; const q = s.radio.shift(); if (s.t - q.t > 9) return; const L = LINES[q.id], text = (L.text).replace(/\{(\w+)\}/g, (_, k) => q.fill?.[k] ?? ''); s.talkT = .6 + text.length * .055; let best = null, d = 1e9; for (const p of this.cars) if (!p.gone) { const e = hyp(p.x - this.him.x, p.z - this.him.z); if (e < d) { d = e; best = p; } } for (const m of s.men) { const e = hyp(m.x - this.him.x, m.z - this.him.z); if (e < d) { d = e; best = { ...m, y: this.L.height(m.x, m.z) }; } } if (best) this.cue('radio', { x: best.x, y: (best.y || 0) + 1, z: best.z, line: q.id, text, who: L.who, from: q.from, strength: .35, reach: 9, secs: round2(s.talkT) }); }
  /** what goes on all the time: the lamps, the horns, the lamp in his mirror */
  cues(ctx) {
    const N = this.now, h = this.him; N.sirens.length = N.lamps.length = 0; N.mirror = null; const c = ctx.car, S = sin(c.yaw), K = cos(c.yaw), ex = c.x + S * .1, ez = c.z + K * .1, ey = c.y + 1.15; for (const p of this.cars) { if (p.gone) continue; const d = hyp(p.x - h.x, p.z - h.z); if (p.siren) N.sirens.push({ id: p.id, x: p.x, y: p.y + 1.45, z: p.z, strength: clamp(1.15 - d / 190, 0, 1), wall: this.W.ray(h.x, (h.y || 0) + 1.3, h.z, p.x, p.y + 1.45, p.z, .02) < .99 });
      if (p.blue) { N.lamps.push({ id: p.id, x: p.x, y: p.y + 1.5, z: p.z, turns: 2 }); if (!h.man) { const dx = p.x - ex, dz = p.z - ez, back = -(dx * S + dz * K), side = dx * K - dz * S; if (back > 2 && d < 160 && abs(side) < back * .55 + 3 && this.W.ray(ex, ey, ez, p.x, p.y + 1.5, p.z, .02) > .99) { const w = clamp(1.1 - d / 150, .1, 1) * (this.night() > .5 ? 1 : .75); if (!N.mirror || w > N.mirror.strength) N.mirror = { id: p.id, strength: round2(w), side: abs(side) < back * .16 ? 'middle' : side > 0 ? 'left' : 'right', d: round2(d) }; } } } }
    if (N.mirror && !this.hadMirror) this.cue('lamp_in_mirror', { x: ex, y: ey, z: ez, strength: N.mirror.strength, reach: 0, side: N.mirror.side }); this.hadMirror = !!N.mirror; for (const k of this.crews) { const p = k.car; if (p.gone) continue; const sl = max(...p.car.wheels.map(w => w.slide || 0)); if (sl > 1.6 && this.s.t - (k.s.tyreT ?? -9) > .8) { k.s.tyreT = this.s.t; this.cue('tyres', { x: p.x, y: p.y, z: p.z, id: p.id, strength: clamp(sl / 6, .2, 1), reach: 45 }); } }
  }

  // ============================================================ saved in the middle of it
  /** everything that belongs to the chase, to the last figure (keep.js). Frank's own car, other people's cars and what stands about belong to the game: keepTown() in keep.js does the same for them */
  save() { return JSON.parse(JSON.stringify({ v: 2, s: pack(this.s), luck: this.luck.s, ears: this.earSeed, k: this.k, look: this.look, crews: this.crews.map(c => c.save()), folk: this.folk.save(), kept: this.kept, him: pack(this.him), hadMirror: !!this.hadMirror, onPave: !!this.onPave, foot0: this.foot0 ? pack(this.foot0) : null, held: !!this.held, anySee: !!this.anySee })); }
  load(o) { o = JSON.parse(JSON.stringify(o)); this.s = open(o.s); this.luck.s = o.luck; this.earSeed = o.ears; this.k = o.k; this.look = o.look; this.crews.forEach((c, i) => c.load(o.crews[i])); this.folk.load(o.folk); this.hadMirror = o.hadMirror; this.onPave = o.onPave; this.foot0 = o.foot0 ? open(o.foot0) : undefined; this.held = o.held; this.anySee = o.anySee; this.kept = o.kept; this.him = open(o.him); this.events.length = 0; }
}
