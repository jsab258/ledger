// Taking a parked car: how he gets in, how he gets it going, how long and how loud each is, who hears or sees it, the owner on his step, the telephone, and the number on the police's list.
// No little game with the hands (design 1.2.10): he holds the button, it takes its time, and what it costs is noise and time in the open.
import { clamp, hyp, Luck, wrap } from './small.js';
import { LINES } from './words.js';
const { min, max, sin, cos, atan2, abs } = Math;

export const THEFT = {
  // getting in. secs: how long; reach: how far it is heard by day out of doors (m); mark: what stays to be seen; needs: what he must have on him
  ways: {
    key: { secs: [1.4, 1.4], reach: 6, mark: null, needs: 'the key', says: 'his own key' }, // lent, copied, lifted, or left in the car
    slimjim: { secs: [7, 14], reach: 5, mark: null, needs: 'a steel strip', slips: .22, says: 'a strip down the glass' }, // slow and quiet; one try in five slips and he starts again
    brick: { secs: [1.8, 1.8], reach: 45, mark: 'the quarter-light broken', needs: 'a stone or a brick', says: 'the quarter-light' }, // tune: broken glass 45 m
    force: { secs: [3, 3], reach: 40, mark: 'the door sprung', needs: 'a tyre lever', says: 'a lever at the door' } // tune: forced door 40 m; with the ignition below it makes the design's 6 s
  },
  // getting it going
  starts: { key: { secs: 1, reach: 0 }, screwdriver: { secs: 3, reach: 7, until: 'D', mark: 'the ignition broken' }, wires: { secs: 8.5, reach: 2, mark: 'wires hanging' } }, // a screwdriver turns the ignition of a car up to D registration; later ones have to be wired
  lock: { secs: 6, reach: 40, from: 'F' }, // steering lock: F registration and later (vehicles.json), snapped off, loud (GV8)
  alarm: { reach: 60, secs: 40, cut: 5, from: 'G', share: .4 }, // some G and H cars have one: it sounds until its battery is off or it has run itself down
  crank: { reach: 24 }, // the starter and the first roar
  heard: { indoors: .5, asleep: .33, toWindow: [3.5, 7], night: 2, ownCar: .5 }, // evening numbers: throughWindow .5, asleep .33, comes to the window in 5 s
  owner: { out: [3, 6.5], runs: 4.2, phone: [10, 34], call: 12, neighbourWaits: [25, 60], others: .4, boxWalk: [45, 90] }, // others: each one who already means to ring makes the next less likely to ("somebody will have rung"); evening: Ada rings after 34 s, a call takes 12 s
  passer: { key: [8, .1], slimjim: [3.5, .35], brick: [1.2, .7], force: [1.4, .7], sees: 26 }, // how long somebody on the pavement has to see it until he thinks something of it, and how likely he then walks to the box and rings: a man with a strip at his own door is only locked out
  asleep: [23, 6], news: 20 // seconds from the end of the call until the pandas have the number
};
const PLAIN = new Set(['starts', 'car_door', 'at_the_car']); // noises of any street: nobody gets up for them, only the owner may know his own car by its sound
const letter = plate => { const p = (plate || '').trim(); return /^[A-H]\d/.test(p) ? p[0] : ''; }; // the year letter in front (Aug 1983 on); older cars have it behind

export class Theft {
  /** chase: the Chase (its clock, its cues, its police). cars: { id: { plate, colour, model, owner: { id, x, z (his door), nerve 0..1, phone: true|false, wants: game minute he next wants it, home: true|false }, keyIn } }, homes: other doors on the street [{ id, x, z, law 0..1, phone }] */
  constructor(chase, { cars = {}, homes = [], rules = THEFT, seed = 5 } = {}) { this.C = chase; this.R = rules; this.cars = cars; this.homes = homes; this.luck = new Luck(seed * 409 + 3); this.s = { at: null, cars: {}, folk: {}, calls: [], gone: [], taken: null }; }
  save() { return JSON.parse(JSON.stringify({ s: this.s, luck: this.luck.s })); } load(o) { o = JSON.parse(JSON.stringify(o)); this.s = o.s; this.luck.s = o.luck; }
  facts(id) { const q = this.cars[id] || {}, l = letter(q.plate); return { lock: q.lock ?? l >= this.R.lock.from, alarm: q.alarm ?? (l >= this.R.alarm.from && hashShare(id) < this.R.alarm.share), old: !l || l <= this.R.starts.screwdriver.until }; }

  /** what he could do to this car with what he has on him: [{ way, start, secs (about), loud (m) }], for the prompt and for whoever writes the hands */
  choices(id, tools = []) { const f = this.facts(id), T = this.R, out = [], has = n => tools.includes(n), q = this.cars[id] || {}; const start = has('key:' + id) || q.keyIn ? 'key' : f.old && has('screwdriver') ? 'screwdriver' : 'wires'; for (const way of Object.keys(T.ways)) { const w = T.ways[way]; if (way === 'key' && !has('key:' + id)) continue; if (way === 'slimjim' && !has('strip') || way === 'force' && !has('lever') || way === 'brick' && !has('stone')) continue; out.push({ way, start, secs: (w.secs[0] + w.secs[1]) / 2 + T.starts[start].secs + (f.lock && start !== 'key' ? T.lock.secs : 0), loud: max(w.reach, f.lock && start !== 'key' ? T.lock.reach : 0) }); } return out; }
  /** he begins. car: the parked car (collide.js Parked). Returns false if it is one of the police's or already going */
  begin(car, { way = 'force', start = 'wires' } = {}) {
    if (!car || car.police || car.gone) return false; const id = car.id, k = this.s.cars[id] ??= { open: false, lock: this.facts(id).lock, wired: false, marks: [], alarm: 0, noticed: 0, by: {} }; if (start === 'screwdriver' && !this.facts(id).old) start = 'wires'; this.s.at = { id, way, start, step: k.open ? k.lock && start !== 'key' ? 'lock' : 'start' : 'in', t: 0, need: 0, x: car.x, z: car.z, yaw: car.yaw, total: 0, tries: 0 }; this.need(); this.at0 = car; this.C.cue('hands', { what: way, x: car.x, z: car.z, strength: 0, reach: 0 }); return true;
  }
  need() { const a = this.s.at, R = this.R, k = this.s.cars[a.id]; a.t = 0; a.need = a.step === 'in' ? this.luck.between(...R.ways[a.way].secs) : a.step === 'lock' ? R.lock.secs : R.starts[a.start].secs; void k; }
  /** he lets go: what he has done to the car stays done */
  leave() { this.s.at = null; }
  /** how far he is: { step, share } for a hand's movement; nothing of it is a bar on the screen */
  get progress() { const a = this.s.at; return a ? { id: a.id, step: a.step, share: clamp(a.t / (a.need || 1), 0, 1), way: a.way, start: a.start } : null; }

  /** every step. him: { x, z } where he stands or sits; holding: he still has the button down */
  step(dt, him, holding = true) {
    const s = this.s, R = this.R, a = s.at; this.him = him; let done = null; if (a) { a.total += dt; const near = hyp(him.x - a.x, him.z - a.z) < 3.2; if (!near) this.leave(); else if (holding) { a.t += dt; this.scrape(a, dt); if (a.t >= a.need) done = this.next(a); } }
    for (const id in s.cars) { const k = s.cars[id]; if (k.alarm > 0) { k.alarm -= dt; k.hootT = (k.hootT || 0) - dt; if (k.hootT <= 0) { k.hootT = 1; this.noise('car_alarm', k.x, k.z, R.alarm.reach, id, 1); } } } this.people(dt); this.phones(dt); return done;
  }
  scrape(a, dt) { const w = this.R.ways[a.way], q = a.step === 'in' ? w.reach : a.step === 'start' ? this.R.starts[a.start].reach : 0; a.nT = (a.nT || 0) - dt; if (a.step === 'in' && ['brick', 'force'].includes(a.way)) return; if (a.nT <= 0 && q > 1) { a.nT = 1.4; this.noise('at_the_car', a.x, a.z, q, a.id, .25); } }
  next(a) {
    const s = this.s, R = this.R, k = s.cars[a.id]; k.x = a.x; k.z = a.z; if (a.step === 'in') { const w = R.ways[a.way]; if (w.slips && this.luck.next() < w.slips && a.tries < 3) { a.tries++; this.need(); a.need *= .6; this.C.cue('hands', { what: 'slips', x: a.x, z: a.z, strength: .1, reach: 5 }); return null; } k.open = true; if (w.mark) k.marks.push(w.mark); if (['brick', 'force'].includes(a.way)) this.noise(a.way === 'brick' ? 'glass' : 'door_forced', a.x, a.z, w.reach, a.id, .9); else this.noise('car_door', a.x, a.z, 8, a.id, .4); if (this.facts(a.id).alarm && a.way !== 'key' && !k.quiet) { k.alarm = R.alarm.secs; k.hootT = 0; } a.step = k.lock && a.start !== 'key' ? 'lock' : 'start'; this.need(); return null; }
    if (a.step === 'lock') { k.lock = false; k.marks.push('the steering lock snapped'); this.noise('lock_snaps', a.x, a.z, R.lock.reach, a.id, .8); a.step = 'start'; this.need(); return null; }
    const st = R.starts[a.start]; if (st.mark) k.marks.push(st.mark); k.wired = true; this.noise('starts', a.x, a.z, R.crank.reach, a.id, .6); const q = this.cars[a.id] || {}, out = { id: a.id, secs: a.total, marks: k.marks.slice(), look: { plate: q.plate || null, colour: q.colour || null, model: q.model || null, sign: null }, taken: a.way !== 'key' || !q.lent }; s.taken = { id: a.id, t: this.C.s.t, min: this.C.minute(), x: a.x, z: a.z, moved: false }; this.drop(a.id); s.at = null; return out;
  }
  /** nobody knows it yet; the owner will, when he next wants it */
  drop(id) { const o = this.cars[id]?.owner; this.s.gone.push({ id, t: this.C.s.t, wants: o?.wants ?? this.C.minute() + 60 + Math.floor(this.luck.next() * 600), told: false }); }
  /** the battery off: the alarm stops. He has to be at the bonnet for it */
  cutAlarm(id) { const k = this.s.cars[id]; if (k) { k.alarm = 0; k.quiet = true; } }

  // ------------------------------------------------------------ who notices
  noise(what, x, z, reach, id, strength) {
    const C = this.C, H = this.R.heard, night = 1 + (H.night - 1) * C.night(), r = reach * night; C.cue('noise', { what, x, z, y: 1, strength, reach: r }); const hour = (C.minute() / 60) % 24, late = hour >= this.R.asleep[0] || hour < this.R.asleep[1];
    for (const h of this.doors(id)) { if (h.home === false) continue; const d = hyp(h.x - x, h.z - z); if (d > r * H.indoors * (late ? H.asleep : 1)) continue; if (PLAIN.has(what) && !(late && what === 'starts') && !(h.owner && this.luck.next() < H.ownCar)) continue; if (!h.owner && this.luck.next() < .2 + .6 * d / (r * H.indoors)) continue; /* the television is on, or he is at the back */ const f = this.s.folk[h.id] ??= { state: 'in', t: 0, car: id, x: h.x, z: h.z }; if (f.state === 'in') { f.state = 'coming'; f.t = this.luck.between(...H.toWindow) * (late ? 1.8 : 1); f.car = id; f.heard = what; } }
    for (const p of C.ctx?.people || []) { const d = hyp(p.x - x, p.z - z); if (d < r && !p.down) { const m = this.s.folk['p' + p.id] ??= { state: 'street', t: 0, saw: 0, id: p.id, car: id }; m.look = 4; m.car = id; } } for (const c of C.crews) if (!c.car.gone && c.s.role === 'patrol') { const p = C.senses.hear(C.eyeOf(c), { x, z }, reach, C.earOf(c.n + 9)); if (p && reach > 30) { c.s.to = { x: p.x, z: p.z }; c.s.there = false; c.role('goto'); } }
  }
  doors(id) { const o = this.cars[id]?.owner; return o ? [{ ...o, owner: true }, ...this.homes] : this.homes; }
  people(dt) {
    const s = this.s, C = this.C, R = this.R, O = R.owner, a = s.at, him = this.him; for (const key in s.folk) { const f = s.folk[key]; f.t -= dt; const h = this.doors(f.car).find(h => h.id === key), car = this.at0 && this.at0.id === f.car ? this.at0 : null, there = !!a && a.id === f.car || !!s.taken && s.taken.id === f.car && !s.taken.moved;
      if (f.state === 'street') { const p = (C.ctx?.people || []).find(p => p.id === f.id); if (!p || !a) { f.saw = 0; continue; } const d = hyp(p.x - him.x, p.z - him.z); f.look = max(0, (f.look || 0) - dt); const N = R.passer[a.way] || R.passer.force; if (d < R.passer.sees * (.4 + .6 * C.light(him.x, him.z)) && C.senses.open(p.x, C.L.height(p.x, p.z) + 1.6, p.z, { x: him.x, z: him.z, y: C.L.height(him.x, him.z), man: true })) { f.saw += dt; if (f.saw > N[0] && !f.noted) { f.noted = true; const ev = this.ev(f.car); C.witness(ev, { ...p, yaw: atan2(him.x - p.x, him.z - p.z) }, ev, false); C.cue('shout', { x: p.x, z: p.z, y: 1.6, line: 'passer_what', text: LINES.passer_what.text, who: 'passer', id: p.id, strength: .5, reach: 14 }); if (this.luck.next() < N[1] * O.others ** s.calls.filter(c => c.car === f.car).length) s.calls.push({ by: p.id, car: f.car, t: this.luck.between(...O.boxWalk), knows: 'look', went: false }); } } continue; }
      if (!h) continue; if (f.state === 'coming' && f.t <= 0) { f.state = 'window'; f.t = 20; C.cue('window', { x: h.x, z: h.z, y: 4, id: h.id, strength: .3, reach: 0, lit: true }); const L = C.light(h.x, h.z), x0 = this.at0?.x ?? s.taken?.x ?? h.x, z0 = this.at0?.z ?? s.taken?.z ?? h.z, d = hyp(h.x - x0, h.z - z0); f.sees = !!there && d < 60; if (f.sees) { const ev = this.ev(f.car), rung = C.senses.rung(d, C.light(him.x, him.z), {}); C.hold(h.id, ev, rung >= 2 ? 'saw' : 'heard', max(rung, 1), { car: h.owner ? { ...this.lookOf(f.car), plate: this.cars[f.car]?.plate } : this.lookOf(f.car) }); void L; if (h.owner) { C.cue('shout', { x: h.x, z: h.z, y: 4, line: 'owner_oi', text: LINES.owner_oi.text, who: 'owner', id: h.id, strength: .9, reach: 40 }); if ((h.nerve ?? .5) >= .4) { f.state = 'out'; f.t = this.luck.between(...O.out); } else this.ring(h, f.car, 'plate', 0); } else if (this.luck.next() < (h.law ?? .5) * O.others ** s.calls.filter(c => c.car === f.car).length) this.ring(h, f.car, 'look', 1); } else if (h.owner && s.taken?.id === f.car) { this.found(f.car, h); } }
      else if (f.state === 'out' && f.t <= 0) { f.state = 'runs'; f.px = h.x; f.pz = h.z; C.cue('owner_out', { x: h.x, z: h.z, id: h.id, strength: .6, reach: 20 }); }
      else if (f.state === 'runs') { const x = car?.x ?? f.px, z = car?.z ?? f.pz, d = hyp(x - f.px, z - f.pz); if (there && d > 1.9) { const v = min(O.runs * dt, d); f.px += (x - f.px) / d * v; f.pz += (z - f.pz) / d * v; } else if (there) { if (!f.met) { f.met = true; C.cue('owner_at_car', { x: f.px, z: f.pz, id: h.id, strength: 1, reach: 6 }); } } if (!there) { f.state = 'gone'; C.cue('shout', { x: f.px, z: f.pz, y: 1.6, line: 'owner_gone', text: LINES.owner_gone.text, who: 'owner', id: h.id, strength: .6, reach: 20 }); this.ring(h, f.car, 'plate', 0); } }
      else if (f.state === 'window' && f.t <= 0) { f.state = 'in'; }
    }
    // the owner comes for his car and it is not there
    for (const g of s.gone) if (!g.told && C.minute() >= g.wants) { const h = this.cars[g.id]?.owner; g.told = true; if (h) this.found(g.id, h); }
  }
  found(id, h) { const g = this.s.gone.find(g => g.id === id); if (g) g.told = true; const ev = this.ev(id); this.C.hold(h.id, ev, 'found', 1, { car: { ...this.lookOf(id), plate: this.cars[id]?.plate } }, { sure: .6 }); this.ring(h, id, 'plate', 0); }
  ev(id) { const s = this.s; const old = this.C.s.ev.find(e => e.id === s.cars[id]?.ev); if (old) return old; const k = s.cars[id], at = this.at0?.id === id ? this.at0 : s.taken, ev = { id: 'e' + this.C.s.next++, kind: 'car_taken', min: this.C.minute(), t: this.C.s.t, at: this.C.placeName(at.x, at.z), x: at.x, z: at.z, by: 'frank', on: this.cars[id]?.owner?.id ?? null, slots: { plate: this.cars[id]?.plate, marks: k?.marks.slice() } }; this.C.s.ev.push(ev); if (k) k.ev = ev.id; return ev; }
  lookOf(id) { const q = this.cars[id] || {}; return { colour: q.colour || null, model: q.model || null, sign: null, plate: null }; }
  ring(h, car, knows, waits) { const O = this.R.owner; if (this.s.calls.some(c => c.by === h.id && c.car === car)) return; this.s.calls.push({ by: h.id, car, t: (waits ? this.luck.between(...O.neighbourWaits) : this.luck.between(...O.phone)) + (h.phone === false ? this.luck.between(...O.boxWalk) : 0), knows, x: h.x, z: h.z, watches: true, went: this.s.taken?.id === car }); }
  /** the call, then the number goes out to the cars. Before that no policeman knows anything */
  phones(dt) { const s = this.s, C = this.C, R = this.R; for (let i = s.calls.length - 1; i >= 0; i--) { const c = s.calls[i]; c.t -= dt; if (c.t > 0) continue; if (!c.on) { c.on = true; if (c.watches && s.taken?.id === c.car) c.went = true; /* from the window he has seen it go; who walked to the box has not */ c.t = R.owner.call; C.cue('phone', { x: c.x, z: c.z, id: c.by, strength: .2, reach: 4 }); continue; } if (!c.out) { c.out = true; c.t = R.news; continue; } s.calls.splice(i, 1); const q = this.cars[c.car] || {}, k = s.cars[c.car], moved = c.went; C.reported({ why: moved ? 'car_taken' : 'obstruct', plate: c.knows === 'plate' && moved ? q.plate : null, look: moved ? { colour: q.colour, model: q.model, sign: null } : null, x: k?.x ?? c.x, z: k?.z ?? c.z, by: c.by, go: true }); const ev = this.ev(c.car), from = C.s.holds.find(h => h.who === c.by && h.ev === ev.id); if (from) C.hold('station', ev, 'told', from.rung, { ...from.slots }, { from: c.by, fromHold: from.id, hop: 1, sure: from.sure * .8 }); } }
}
const hashShare = id => { let h = 7; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return (h % 1000) / 1000; };

/** the player's car takes the place of the parked one: where it stands, its dents, its weight. Give the parked car back with `home` afterwards */
export function sitIn(car, parked, handling) {
  car.place(parked.x, parked.z, parked.yaw); car.mend(); const S = car.shell; if (S) { parked.shell.depth.forEach((a, i) => { for (let k = 0; k < a.length && k < S.depth[i].length; k++) S.depth[i][k] = a[k]; }); S.dirty = true; S.commit(); S.place(car.x, car.z, car.yaw); } void handling; car.engineOn = true; car.driver = true; parked.gone = true; parked.x0 = parked.x; parked.z0 = parked.z; parked.x = 900; parked.z = 1100; parked.shell.place(900, 1100, 0);
}
