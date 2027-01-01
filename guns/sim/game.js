// game.js - one try in the yard: who is there, what is heard and by whom, what a shot does to things and people, what is said, what
// has happened (for the story afterwards). Runs without any picture; the same seed and the same hands give the same try.
import { N } from './num.js';
import { rng, hyp, clamp, wrap, D2R } from './util.js';
import { makeMap, placeName, thingName } from './map.js';
import { Place, frame } from './geom.js';
import { fire, passes } from './shot.js';
import { Frank } from './frank.js';
import { rangeProps, lampProps } from './props.js';
import { makeSpots } from './cover.js';
import { LINES, VOICE, fill } from './lines.js';
import { fight } from './fight.js';
import { menace } from './len.js';
import { street } from './street.js';
import { J } from '../../src/body.js';

let MAP = null, PLACE = null, SPOTS = null;
const START = { range: { x: 27, z: 2.7, yaw: -Math.PI / 2 }, menace: { x: 19.6, z: 18.3, yaw: -2.23 }, fight: [{ x: 21.6, z: 10.9, yaw: 0.10 }, { x: 13.4, z: 14.4, yaw: 0.75 }, { x: 27.6, z: 13.4, yaw: -0.35 }], shot: { x: 24.2, z: 20.4, yaw: 0 } };
export class Game {
  constructor(o = {}) {
    this.as = JSON.parse(JSON.stringify(o));                                    // how it began, for whoever writes it down: what follows changes o.past
    this.o = o; this.seed = o.seed ?? 1; this.R = rng(this.seed); this.map = MAP ||= makeMap(); this.place = PLACE ||= new Place(MAP); this.spots = SPOTS ||= makeSpots(MAP, PLACE); this.t = 0; this.n = 0; this.ev = []; this.men = []; this.props = []; this.items = []; this.log = []; this.track = []; this.wait = []; this.over = null; this.done = false; this.siren = null; this.fear = 0; this.scene = o.scene || 'range'; this.said = new Map(); this.cars = []; this.place.dyn();
    for (const l of this.map.lamps) l.out = false; for (const b of this.map.solids) if (b.gone) b.gone = false; this.place.gate(this.scene !== 'fight'); this.gateAt = null; for (const w of this.map.windows) { w.on = w.lit; w.broken = false; } const S0 = START[this.scene] || START.range; this.frank = new Frank(this, o.at || (Array.isArray(S0) ? S0[(o.place ?? this.seed) % S0.length] : S0)); this.props.push(...rangeProps(this), ...lampProps(this, this.map)); this.w = { place: this.place, bodies: [this.frank], props: this.props, R: this.R, wet: this.map.wet, floor: this.map.floor }; const S = { fight, menace, shot: street }[this.scene]; this.dir = S ? S(this, o) : null; if (this.scene === 'range') { const G = this.frank.guns; G.revolver.loose = 30; G.sawnoff.loose = 16; } this.w.bodies = [this.frank, ...this.men]; if (this.scene !== 'fight') this.openDoor(null);
  }
  step(h) {
    const dt = 1 / N.clock.hz; this.ev.length = 0; this.t += dt; this.n++; if (h.say && !this.over) this.speak(h.say); if (h.help && !(h.use && this.itemNear(this.frank))) this.dir?.finish?.(); this.frank.step(dt, h); for (const m of this.men) m.step(dt); for (const p of this.props) if (!p.gone && (!p.rest || p.kind === 'sack')) p.step(dt); for (const i of this.items) this.fallItem(i, dt);
    if (this.wait.length) { const w = this.wait; this.wait = []; for (const q of w) if (this.t < q.t) this.wait.push(q); else q.f(); } for (const c of this.cars) this.roll(c, dt); this.dir?.step(dt, h); if (this.n % 15 === 0) this.track.push([+this.t.toFixed(2), ...[this.frank, ...this.men].flatMap(m => m.gone ? [null, null] : [+m.x.toFixed(1), +m.z.toFixed(1)])]); return this.ev;
  }
  /** a motor in the street: { kind, x, z, yaw, v, to (speed it wants), acc, stopX } */
  roll(c, dt) {
    if (c.gone) return; if (c.stopX != null && c.v > 0) { const l = (c.stopX - c.x) * Math.sin(c.yaw); c.v = Math.min(c.v, Math.sqrt(Math.max(0, 2 * 4.6 * l))); if (l < 0.06) { c.v = 0; c.stopX = null; c.there = this.t; this.stands(c); } } else if (c.to != null) c.v = Math.min(c.to, c.v + (c.acc || 3) * dt);
    c.x += Math.sin(c.yaw) * c.v * dt; c.z += Math.cos(c.yaw) * c.v * dt; if (Math.abs(c.x - 19) > 90) c.gone = true;
  }
  stands(c) { const g = frame(c.x, c.z, c.yaw), b = (y0, y1, z0, z1, q) => ({ kind: 'motor', cls: 'car_body', name: 'the motor', g, x0: -0.83, x1: 0.83, z0, z1, y0, y1, ...q }); this.place.dyn([b(0.3, 0.92, -2.15, 2.15, {}), b(0.92, 1.36, -1.25, 0.7, { see: false })]); }
  /** the door at the end of the quay. In the fight it is locked until one of the two comes through it */
  openDoor(who) { const d = this.place.door; if (!d || d.gone) return; d.gone = true; this.doorAt = this.t; this.doorBy = who; if (who) { this.say2('noise', { what: 'door', x: 45.2, z: 1.5, gain: 1, reach: 45 }); this.note('door', { who }); } }
  /** the gate is chained from outside. They throw themselves against it, twice, and at the third time it flies open */
  gateHit(who) { this.shookAt = this.t; this.say2('noise', { what: 'gatehit', x: 24.4, z: 25.8, gain: 0.9, reach: 55 }); this.note('gatehit', { who }); }
  openGate(who) { if (this.place.open) return; this.place.gate(true); this.gateAt = this.t; this.say2('noise', { what: 'gate', x: 23.9, z: 25.8, gain: 1, reach: 65 }); this.note('gate', { who }); const F = this.frank; if (F.z > 22.4 && F.z < 25.8 && F.x > 20.7 && F.x < 27) { F.shove = { x: F.x < 23.9 ? -1.6 : 1.6, z: -2.4, t: F.t }; F.reel = Math.max(F.reel || 0, 0.5); } }
  later(t, f) { this.wait.push({ t: this.t + t, f }); }
  say2(kind, o) { this.ev.push({ kind, t: this.t, ...o }); }
  note(k, o = {}) { const F = this.frank; this.log.push({ t: this.t, k, ...o, wx: o.who ? +o.who.x.toFixed(1) : null, wz: o.who ? +o.who.z.toFixed(1) : null, fx: +F.x.toFixed(1), fz: +F.z.toFixed(1), looks: F.vy, up: F.up > 0.5, held: +F.held.toFixed(1), run: F.run && F.speed > 3, v: +F.speed.toFixed(1), busy: !!F.G?.busy, low: F.cr > 0.5, gun: o.gun ?? F.gun, live: F.G?.live ?? null }); }
  /** the thing he stands behind, if any */
  behind(q) { let b = null, d = 0.95; for (const s of this.spots) { const e = hyp(s.x - q.x, s.z - q.z); if (e < d) { d = e; b = s; } } return b; }
  // ============================================================================================================= speech
  /** somebody calls out. Nobody talks over himself unless it is urgent, and two do not say the same thing at once */
  say(who, key, p = null, o = {}) {
    if (who.talkT > 0.15 && !o.urgent) return false; const v = VOICE[who.voice || who.kind] || who.kind, L = LINES[v]?.[key]; if (!L) return false; if (!o.urgent && this.lastSay && this.t - this.lastSay.t < 0.35) { if (!o.tried) this.later(0.5, () => who.able !== false && (who.gang ? who.call(key, p, { ...o, tried: true }) : this.say(who, key, p, { ...o, tried: true }))); return false; } if (this.lastSay?.key === key && this.t - this.lastSay.t < 2.2 && who !== this.frank) return false;
    const id = v + key, last = this.said.get(id) ?? -1; let i = Math.floor(this.R() * L.length); if (L.length > 1 && i === last) i = (i + 1) % L.length; if (L.length > 1 && who.gang && !who.mateUp && /\b(Col|Terry)\b/.test(L[i])) { const j = L.findIndex(q => !/\b(Col|Terry)\b/.test(q)); if (j >= 0) i = j; } this.said.set(id, i); const text = fill(L[i], p); who.talkT = 0.35 + text.length * 0.062; this.lastSay = { t: this.t, key, who }; this.ev.push({ kind: 'say', t: this.t, who, key, p, text, id: v + '|' + text, loud: o.loud ?? 1, x: (o.at || who).x, z: (o.at || who).z }); this.log.push({ t: this.t, k: 'say', who, key, p, text }); this.dir?.heard?.(who, key, p); return true;
  }
  /** Frank speaks: i 1 to 4. Each number keeps its meaning through a scene: 1 is always the order, 4 always the end of it */
  speak(i) { const w = this.words().find(q => q.n === i); if (!w || this.frank.out) return; this.say(this.frank, w.line || w.key, null, { urgent: true }); this.dir?.told?.(w.key); }
  words() { return (this.dir?.words?.() || []).map((q, i) => ({ ...q, n: q.n ?? i + 1, text: LINES.frank[q.line || q.key][0] })); }
  /** has Frank this man before his eyes, this moment? */
  inView(m) { const F = this.frank, e = F.eyeAt, P = m.P; if (m.gone || Math.abs(wrap(Math.atan2(m.x - F.x, m.z - F.z) - F.vy)) > 0.75) return false; return [J.head, J.chest].some(j => !this.place.blocked(e[0], e[1], e[2], P[3 * j], P[3 * j + 1], P[3 * j + 2])); }
  // ============================================================================================================= noise and aim
  /** n: { who x z kind reach }. Every man near enough hears it; a wall between makes it shorter */
  noise(n) { for (const m of this.men) { if (m === n.who || !m.hears || m.gone) continue; const d = hyp(m.x - n.x, m.z - n.z); let r = n.reach * N.sound.dusk; if (d > r) continue; if (d > r * N.sound.wall && n.kind !== 'shot' && this.place.blocked(n.x, 1.2, n.z, m.x, 1.5, m.z)) continue; m.hears({ ...n, d }); } }
  aimsAt(F, m, deg = 5) { if (!F.gun || F.up < 0.3 && !m.w) return false; const { o, d } = F.line, P = m.P, x = P[3 * J.chest] - o[0], y = P[3 * J.chest + 1] - 0.15 - o[1], z = P[3 * J.chest + 2] - o[2], l = hyp(x, y, z) || 1, c = (x * d[0] + y * d[1] + z * d[2]) / l; if (c <= 0) return false; return Math.acos(clamp(c, -1, 1)) < deg * D2R || passes(o[0], o[1], o[2], d[0], d[1], d[2], l + 1, P[3 * J.chest], P[3 * J.chest + 1] - 0.15, P[3 * J.chest + 2]) < 0.45; }
  /** is Frank partly behind something for this man? */
  hidden(F, m) { return m.sight < 0.9 || F.cr > 0.5; }
  /** from spot s one sees a man who crouches at T: his cover is no use against it */
  shieldless(s, T) { return !this.place.blocked(s.x, 1.42, s.z, T.x, 0.6, T.z); }
  showed(F) { this.dir?.showed?.(F); }
  reached(F) { this.dir?.reached?.(F); }
  clicked(F) { this.noise({ who: F, x: F.x, z: F.z, kind: 'click', reach: N.sound.click }); this.dir?.clicked?.(F); }
  gunSound(who, k, n) {
    this.ev.push({ kind: 'gun', what: k, n, who, x: who.x, z: who.z, y: 1.2, gun: who.gun || who.last, gx: who.body?.gun.k ? who.body.gun.x : who.x, gy: who.body?.gun.k ? who.body.gun.y : 1, gz: who.body?.gun.k ? who.body.gun.z : who.z }); if (who !== this.frank) { if (k === 'open') this.frankHears?.(who, k); return; } if (k === 'open') this.noise({ who, x: who.x, z: who.z, kind: 'load', reach: N.sound.open }); else if (k === 'closing') this.noise({ who, x: who.x, z: who.z, kind: 'shut', reach: N.sound.open });
  }
  // ============================================================================================================= a shot
  shot(who, o, d, kind, muzzle) {
    const s = fire(this.w, o, d, kind, who), F = this.frank, S = N.sound; s.muzzle = muzzle || o; s.id = ++this.shots || (this.shots = 1); this.ev.push({ kind: 'shot', who, s, gun: kind, x: s.muzzle[0], y: s.muzzle[1], z: s.muzzle[2] }); const sp = N[kind].speed, hitWho = s.bodies.map(b => b.who); this.note('shot', { who, gun: kind, d: [...d], hit: s.bodies.map(b => ({ who: b.who, zone: b.zone, str: b.str })), n: s.id, dist: who === F ? null : hyp(F.x - who.x, F.z - who.z), cover: who === F ? null : this.behind(F)?.name || null, scared: who === F ? null : who.fear > 0.3, stuck: kind === 'revolver' && !s.bodies.length ? this.inWay(who, o, d, s) : null });
    this.struck(s, kind); for (const b of s.bodies) this.later(b.far / sp, () => { if (b.who.gone) return; const me = b.who === F, was = me ? { swap: F.act?.k || null, rose: F.roseAt != null ? this.t - F.roseAt : 99, still: F.still, low: F.cr > 0.5, eye: who.fix?.k || 0, eyeT: who.fix?.t || 0 } : {}, out = b.who.struck(b, kind, who); if (out == null) return; const beh = me ? this.behind(F) : null, thru = [...new Map(s.rays.filter(r => r.body?.who === b.who).flatMap(r => r.hits.filter(h => h.out && h.box)).map(h => [thingName(h.box), h.cls])).entries()].filter(q => q[0]); this.note('hit', { who: b.who, by: who, zone: b.zone, str: b.str, out, mortal: b.mortal, gun: kind, far: b.far, cover: beh?.name || null, place: placeName(this.map, b.who.x, b.who.z), from: placeName(this.map, who.x, who.z), sees: b.who.sees, thru, knew: who.knew || null, was }); if (me) who.hitHim?.(out); this.say2('hit', { who: b.who, by: who, zone: b.zone, out, x: b.x, y: b.y, z: b.z }); });
    // near misses: the line itself, and what it strikes beside him
    const close = new Map(s.near.map(q => [q.who, q.m])); for (const h of s.hits) for (const m of this.w.bodies) if (m !== who && !hitWho.includes(m)) { const q = hyp(h.x - m.x, h.z - m.z); if (q < 1.0 && (!h.pellet || q < 0.8)) close.set(m, Math.min(close.get(m) ?? 9, q)); } const sky = d[1] > 0.22; for (const [m, q] of close) { const l = hyp(m.x - o[0], m.z - o[2]); this.later(l / sp, () => { if (m === F) { F.near = N.aim.flinchFor; this.say2('pass', { m: q }); this.fear = Math.min(1, this.fear + 0.35); } else if (!m.gone) m.nearMiss?.(q, sky, who); }); }
    if (who === F) { const wide = !hitWho.length && (sky || ![...close.values()].some(q => q < 1.6)); if (wide) F.warnAt = this.t; this.dir?.fired?.(s, wide); this.noise({ who, x: o[0], z: o[2], kind: 'shot', reach: 400, gun: kind, id: s.id, wide, sky }); } else this.dir?.firedAt?.(who, s); return s;
  }
  /** a shot that would have struck a man, had it not struck something first: what was it? */
  inWay(who, o, d, s) { for (const m of who === this.frank ? this.men : [this.frank]) { if (m.gone || m.flat) continue; const P = m.P, k = 3 * J.chest, l = hyp(P[k] - o[0], P[k + 2] - o[2]); if (Math.min(passes(o[0], o[1], o[2], d[0], d[1], d[2], l + 2, P[k], P[k + 1] - 0.1, P[k + 2]), passes(o[0], o[1], o[2], d[0], d[1], d[2], l + 2, P[0], P[1], P[2])) > 0.24) continue; const h = s.hits.find(h => h.box && hyp(h.x - o[0], h.z - o[2]) < l - 0.3); if (h) return { who: m, what: thingName(h.box), cls: h.cls, stop: !!h.stop }; } return null; }
  /** what a shot does to things: tins fly, panes fall, a lamp goes out */
  struck(s, kind) { for (const p of s.props) this.later(p.far / N[kind].speed, () => { if (!p.prop.gone) { p.prop.struck(p, kind); this.dir?.prop?.(p.prop); } }); for (const h of s.hits) { const b = h.box; if (b?.pane && !b.gone) { b.gone = true; this.say2('glass', { x: h.x, y: h.y, z: h.z, d: h.d, x0: b.x0, x1: b.x1, y0: b.y0, y1: b.y1, box: b }); } if (b?.kind === 'houses' && !h.out) { const w = this.map.windows.find(w => !w.broken && Math.abs(h.x - w.x) < w.w / 2 && h.y > w.y0 && h.y < w.y1); if (w) { w.broken = true; w.on = false; this.say2('glass', { x: h.x, y: h.y, z: h.z - 0.03, d: [0, 0, -0.4], x0: w.x - w.w / 2, x1: w.x + w.w / 2, y0: w.y0, y1: w.y1, w }); this.dir?.window?.(w); } } } }
  // ============================================================================================================= things on the ground
  fallItem(i, dt) { if (i.rest) return; i.vy -= 9.8 * dt; i.x += i.vx * dt; i.y += i.vy * dt; i.z += i.vz * dt; i.tip = Math.min(1, (i.tip || 0) + dt * 5); if (i.y < 0.03) { i.y = 0.03; if (Math.abs(i.vy) > 0.8) { i.vy *= -0.25; i.vx *= 0.5; i.vz *= 0.5; } else i.rest = true; } const o = { x: i.x, z: i.z }; if (this.place.push(o, 0.12, 0, 0.4)) { i.x = o.x; i.z = o.z; i.vx = i.vz = 0; } }
  itemNear(q, r = N.frank.pickReach) { let b = null, d = r; for (const i of this.items) { const e = hyp(i.x - q.x, i.z - q.z); if (e < d) { d = e; b = i; } } return b; }
  /** who has seen enough of the end need not wait for the page */
  skip() { if (this.over && this.t - this.over.t > 0.8) this.done = true; }
  end(how, o = {}) { if (this.over) return; this.over = { how, t: this.t, ...o }; this.note('end', { how }); }
}
export { placeName, wrap };
