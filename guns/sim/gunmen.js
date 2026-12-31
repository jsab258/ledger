// gunmen.js - Terry and Col. They have come to fetch Frank. Two heads, one gang: what one sees or hears the other knows only when it
// has been shouted. Every shout is true, or believed for a reason: they count his shots and can be fooled, because Frank can count too.
import { N } from './num.js';
import { Man, HD, CH, PE } from './man.js';
import { choose, hides, opens } from './cover.js';
import { clamp, wrap, hyp, smooth, D2R } from './util.js';
import { placeName } from './map.js';

const M = N.men, X = N.menace;
export class Gang {
  constructor(g) { this.g = g; this.mem = null; this.n = 0; this.cap = 6; this.dryAt = -99; this.phase = 'come'; this.t = 0; this.first = 0; this.men = []; }
  /** both know: it was called out */
  tell(mem) { if (!this.mem || mem.t >= this.mem.t) this.mem = { ...mem }; }
  get dry() { return this.g.t - this.dryAt < 9; }
  other(m) { return this.men.find(q => q !== m); }
  /** how long this has gone on: they have not got all night */
  get late() { return this.first ? smooth((this.g.t - this.first - 14) / 45) : 0; }
}
export class Gunman extends Man {
  constructor(g, kind, at, o) { super(g, kind, at, o); this.gang = o.gang; this.gang.men.push(this); this.foe = false; this.act = { k: 'come', t: 0 }; this.temper = o.temper ?? 0.5; this.spotAt = null; this.tested = -9; this.heardT = -9; this.rounds = 0; }
  get mate() { return this.gang.other(this); }
  get mateUp() { const q = this.mate; return q && q.able && !q.yielded && !q.fleeing; }
  get know() { const a = this.mem, b = this.gang.mem; return !a ? b : !b || a.t >= b.t ? a : b; }
  /** what he still wants to do about it. RULES CS-36: 0.6 presses, 0.35 holds, 0.15 keeps his head down, less gives up or runs. resolve: without the fright of this moment */
  resolve() { const g = this.g, q = this.mate; let w = 0.42 + 0.42 * this.nerve + 0.22 * this.gang.late; if (this.mateUp) w += 0.10; else if (q) w -= q.down ? 0.07 : 0.09; if (this.gang.dry) w += 0.16; if (g.frank.hurtSeen) w += 0.10; if (this.hurt) w -= 0.18; if (this.side) w -= 0.24; if (this.limp) w -= 0.12; if (!this.gun) w -= 0.18; else if (this.G.live + this.G.loose === 0) w -= 0.30; if (g.siren) w -= 0.55; return w; }
  will() { return this.resolve() - this.fear * 0.42; }
  now(k, o = {}) { this.act = { k, t: 0, ...o }; if (k !== 'peek' && k !== 'holdup' && k !== 'stand' && k !== 'suppress' && k !== 'chase') this.want.aim = null; this.loading = false; }
  call(key, p, o) { return this.g.say(this, key, p, o); }

  // ============================================================================================================= what reaches him
  /** he has caught sight of Frank */
  spot() { const g = this.g, F = g.frank, G = this.gang, was = this.know; G.tell(this.mem || { x: F.x, z: F.z, t: g.t }); if (G.phase !== 'fight') return; const p = placeName(g.map, F.x, F.z), gone = !was || g.t - was.t > 1.6 || hyp(was.x - F.x, was.z - F.z) > 3.5; if (gone) { if (!p) this.call('open'); else if (p === 'in the shed') this.call('inshed'); else this.call(g.hidden(F, this) && !/quay|gate|wall$/.test(p) ? 'behind' : 'by', p); } if (this.act.k === 'hide' && this.exposed()) this.think2(); if (this.act.k === 'search') this.now('hide', { dur: 0.05 }); }
  lost() { const F = this.g.frank, v = hyp(F.vx, F.vz); if (this.gang.phase === 'fight' && v > 2.2 && this.mem) { const p = placeName(this.g.map, F.x + F.vx * 0.8, F.z + F.vz * 0.8); if (p && p !== 'in the shed') this.call('moves', p); this.mem.x += F.vx * 0.5; this.mem.z += F.vz * 0.5; this.gang.tell(this.mem); } }
  /** n: { x z kind reach who } a noise he is near enough to hear */
  hears(n) {
    const g = this.g, G = this.gang; if (!this.able || this.yielded) return; if (n.who === g.frank) {
      if (n.kind === 'shot') return this.hearsShot(n); if (n.kind === 'click') { if (!G.dry) { G.dryAt = g.t; G.n = G.cap; this.say3(0.25, 'dry'); this.eager(); } return; }
      if (n.kind === 'load') { if (this.sees || this.R() < 0.7) { if (!G.loadAt || g.t - G.loadAt > 5) { G.loadAt = g.t; this.say3(0.3, 'loading'); this.eager(); } } return; } if (n.kind === 'shut') { G.n = 0; G.dryAt = -99; G.maybe = true; if (g.t - (G.shutAt || -9) > 6) { G.shutAt = g.t; this.say3(0.35, 'loaded'); } return; }
      if (!this.sees && G.phase === 'fight') { const e = 0.10 * this.far(n) + 0.3, m = { x: n.x + this.R.span(-e, e), z: n.z + this.R.span(-e, e), t: g.t, how: 'heard' }; const old = this.know, far = !old || hyp(old.x - m.x, old.z - m.z) > 4; this.mem = m; if (far && g.t - this.heardT > 3) { this.heardT = g.t; G.tell(m); const p = placeName(g.map, n.x, n.z); if (p && p !== 'in the shed') this.call('heard', p); else if (p) this.call('inshed'); } } return; }
  }
  hearsShot(n) {
    const g = this.g, G = this.gang; const cap = n.gun === 'sawnoff' ? 2 : 6; if (G.gunSeen !== n.gun) { G.gunSeen = n.gun; G.n = 0; } G.cap = cap; if (n.id !== G.lastId) { G.lastId = n.id; if (G.dry && G.n >= G.cap) { G.dryAt = -99; G.n = 0; this.say3(0.3, 'notempty'); for (const q of G.men) if (q.act.k === 'rush') { q.scare(0.3); q.now('hide', { dur: 0.05 }); q.toCover({ haste: 1.1 }); } } G.n++; const k = G.n, caller = this.mate && this.mate.able && this.R() < 0.45 ? this.mate : this; if (k >= cap) { const at = g.t; g.later(0.35 + 0.35 * this.R(), () => { if (G.n >= G.cap && G.lastId === n.id) { G.dryAt = at; caller.call(cap === 6 ? 'c6' : 'b2'); for (const q of G.men) q.eager(); } }); } else if (cap === 6 ? k >= 2 : true) caller.say3(0.35, cap === 6 ? 'c' + k : 'b1'); }
    const e = 0.05 * this.far(n); if (!this.sees) { this.mem = { x: n.x + this.R.span(-e, e), z: n.z + this.R.span(-e, e), t: g.t, how: 'shot' }; G.tell(this.mem); } if (G.phase !== 'fight') g.startFight('shot'); this.scare(0.05, 1.5);
  }
  say3(t, key, p) { this.g.later(t, () => { if (this.able && !this.yielded) this.call(key, p); }); }
  /** now or never: his gun is empty or open */
  eager() { this.keen = this.g.t; if (this.act.k === 'hide' || this.act.k === 'keep') this.act.dur = Math.min(this.act.dur || 9, this.act.t + 0.2 + 0.5 * this.R()); }
  /** a shot went by, m metres off */
  nearMiss(m, sky) { if (!this.able || this.yielded) return; const k = m < M.missNearAt ? M.missNear : M.missFar; this.scare(k * (sky ? 0.5 : 1), M.fear + (this.fearT > 0 ? M.fearMore : 0)); if (m < 1 && this.R() < 0.3) this.say3(0.3, 'near'); this.gang.near = this.g.t; if (this.act.k === 'peek' && this.fear > 0.35 + 0.4 * this.nerve) this.duck(); if (this.act.k === 'rush' && this.fear > 0.5 + 0.4 * this.nerve) { this.toCover({ haste: 1.1 }); } }
  wasHit(out, h, by) {
    const g = this.g, key = { arm: 'arm', leg: 'leg', side: 'side', sting: 'sting' }[out]; if (out === 'down') { if (!this.mortal) g.later(0.9, () => { if (this.down) this.call('fell', null, { urgent: true }); }); const q = this.mate; if (q && q.able) { q.scare(0.24, 5); g.later(1.4, () => { if (q.able && !q.yielded && (q.sees || q.far(this) < 22)) q.call('matedown', null, { urgent: true }); }); } } else if (key) this.call(key, null, { urgent: true }); if (this.gang.phase !== 'fight') g.startFight('hit'); if (this.able && out !== 'sting') { this.duck(true); }
  }
  // ============================================================================================================= danger
  /** can Frank, where they think he is, see him as he is now? */
  exposed() { const T = this.know; if (!T) return false; const y = this.P[HD + 1]; return !this.g.place.blocked(T.x, 1.5, T.z, this.x, Math.max(0.6, y - 0.1), this.z); }
  duck(hard) { if (this.act.k === 'rush' && !hard) return; const s = this.spotAt; this.want.aim = null; if (s && hyp(s.x - this.x, s.z - this.z) < 0.9) { this.want.low = s.low ? 1 : 0; this.now('hide', { dur: this.R.span(...M.hide) * (hard ? 1.4 : 1) }); } else this.toCover({ haste: 1 }); }
  /** Frank's barrel lies on him, and he can see it */
  pressed(dt) {
    const F = this.g.frank, on = F.up > 0.6 && !F.out && this.sight > 0 && this.g.aimsAt(F, this); this.aimed = on ? (this.aimed || 0) + dt : 0; if (!on || this.yielded || this.aimed < 0.35) return; const d = this.far(F), near = d < X.nearAt ? X.near : 0; if (this.aimed > 0.35 && (this.markT = (this.markT || 0) - dt) <= 0) { this.markT = 1.2; this.scare((this.up > 0.5 ? 0.015 : 0.05) + near * 0.6, 2.5); }
    if (d < M.yieldAt && this.g.t - this.tested > 1.3) { const w = this.will() - near - (this.up < 0.5 ? 0.12 : 0) - (this.gun && this.G.live === 0 ? 0.15 : 0) - (F.saidAt && this.g.t - F.saidAt < 2.5 ? X.words : 0); if (w < M.down + 0.03) { this.tested = this.g.t; this.yield(); } }
  }
  /** Frank has shouted at them: what: drop, warn, walk */
  told(what) {
    const g = this.g, F = g.frank; if (!this.able || this.yielded || this.far(F) > 32) return; const shown = F.gun && F.up > 0.35, two = this.mateUp; const w = this.will(); F.saidAt = g.t; if (what === 'walk') { if (w < M.hold - 0.02 && g.t - (this.walkT || -9) > 4 && this.gang.phase === 'fight') { this.walkT = g.t; if (this.R() < 0.7) return this.leave(two); } this.scare(0.04, 3); return; }
    if (!shown) return; const p = ((two ? X.two : X.lone) * clamp(1.7 - 1.6 * w, 0.05, 1.4) + (g.t - (F.warnAt ?? -99) < 9 ? X.warn * (two ? 0.35 : 0.8) : 0)) * 0.8 ** (this.toldN || 0); this.toldN = (this.toldN || 0) + 1; this.scare(X.words * (what === 'warn' ? 0.7 : 0.5), 3.5); if (g.t - this.tested < 4) return; this.tested = g.t; if (this.R() < p) { if (this.sight > 0 && this.far(F) < M.yieldAt + 2 && g.aimsAt(F, this, 9)) this.g.later(0.4 + 0.5 * this.R(), () => this.able && this.yield()); else this.leave(two); } else if (w > 0.45 && this.R() < 0.5) this.say3(0.7, two ? 'brave' : 'alone');
  }
  // ============================================================================================================= the mind, step by step
  think(dt) {
    const a = this.act, g = this.g; if (this.down) return this.asDown(dt); a.t += dt; if (this.yielded) return this.asYielded(dt); this.alert = this.gang.phase === 'fight' || this.gang.phase === 'stand'; this.pressed(dt); if (this.yielded) return; this['do_' + a.k](dt, a); const T = this.know; if (!this.want.aim && T && this.gang.phase !== 'come') this.want.face = Math.atan2(T.x - this.x, T.z - this.z);
  }
  /** what next? Called when one thing is finished or has gone wrong */
  think2() {
    const g = this.g, G = this.gang, F = g.frank, w = this.will(), T = this.know, q = this.mate, lost = !T || g.t - T.t > 4.5; if (!this.able || this.yielded) return; if (F.out) return this.now('win'); if (F.yielded) return this.now('take'); if (g.over) return this.now('stand');
    if (g.siren && g.siren.k > 0.12) { if (!G.calledSiren) { G.calledSiren = true; this.call('siren', null, { urgent: true }); } return this.flee(); }
    if (w < M.down) { if (this.exposed() && this.far(F) < M.yieldAt && this.sight > 0 && F.up > 0.5) return this.yield(); if (this.resolve() > M.down + 0.13 && this.lowT0 !== undefined ? g.t - this.lowT0 < 14 : true) { this.lowT0 ??= g.t; if (this.exposed() || !this.spotAt) { if (this.act.k !== 'move' && this.toCover({ haste: 1 })) return; } else { if (g.t - (this.pinT ?? -99) > 8 && g.t - (G.near ?? -9) < 3) { this.pinT = g.t; this.call('pinned'); } return this.now('keep', { dur: 1.5 + 2.5 * this.R() }); } } return this.flee(); } else this.lowT0 = undefined;
    if (q && q.down && !q.mortal && !q.helped && !this.fleeing && w < M.press + 0.12 && (g.t - q.downAt > 2)) { if (!G.truce && g.t - q.downAt < 30) { G.truce = g.t; this.call('truce', null, { urgent: true }); return this.now('hide', { dur: 2.2 }); } if (g.t - (G.near ?? -9) > 2.2 || g.t - G.truce > 6) return this.now('help', {}); }
    if (!this.gun) { const it = g.items.find(i => i.gun.live + i.gun.loose > 0 && hyp(i.x - this.x, i.z - this.z) < 9); if (it && this.hurt !== 'armR' && w > M.hold) return this.now('pick', { it }); return w < M.hold + 0.1 ? this.flee() : this.toCover({}); }
    const B = this.G; if (B.live === 0 && B.loose === 0) { this.call('out'); return w > 0.62 && this.mateUp ? this.toCover({ want: 16 }) : this.flee(); }
    if (B.live === 0 || B.live <= (this.gun === 'sawnoff' ? 1 : 2) && B.loose > 0 && !this.sees && this.R() < 0.55) { if (this.exposed()) { if (this.toCover({ then: 'load', haste: 0.9 })) return; } return this.now('load', {}); }
    // he is empty, or loading: now
    if ((G.dry || G.loadAt && g.t - G.loadAt < 3) && w > M.hold + 0.12 && T && g.t - (this.rushT ?? -99) > 6 && !(q?.act.k === 'rush' && this.R() < 0.6)) { this.rushT = g.t; if (this.mateUp && this.R() < 0.5) q.call('go'); else this.call('me'); return this.now('rush', {}); }
    if (lost) return this.now('search', { n: 0 });
    if (!F.gun && hyp(T.vx || 0, T.vz || 0) > 3 && g.t - T.t < 2.5 && w > M.hold) return this.now('chase', {}); const held = !this.mateUp || ['peek', 'suppress', 'hide', 'keep'].includes(q.act.k), far = this.far(T), s = this.spotAt, here = s && hyp(s.x - this.x, s.z - this.z) < 0.8, good = here && hides(g.place, s, T);
    if (!good) { if (this.toCover({})) return; return this.now('peek', { shots: 1, dur: 1.6 }); } const can = opens(g.place, s, T) && far < (this.gun === 'sawnoff' ? 10.5 : 26);
    if (w >= M.press && held) { const r = this.R(); if (this.mateUp && r < 0.45 + 0.3 * G.late && g.t - (G.flankT ?? -99) > 7) { if (this.flank()) return; } if (r < 0.62 + 0.3 * G.late && far > 6.5 && this.advance()) return; }
    if (w >= M.hold) { if (can) return this.now('peek', { shots: 1 + Math.floor(this.R() * (this.gun === 'sawnoff' ? 1.4 : 2.4)), dur: this.R.span(...M.peek) }); if (this.advance() || this.toCover({ want: 9, whim: 3 })) return; return this.now('hide', { dur: 1.5 }); }
    if (this.fear > 0.3 && g.t - (this.pinT ?? -99) > 9) { this.pinT = g.t; this.call('pinned'); } this.now('keep', { dur: this.R.span(...M.hide) * 1.3 });
  }
  // ============================================================================================================= moving about
  toCover(o = {}) { const T = this.know || this.g.frank, q = this.mate, s = choose(this.g, this, T, { taken: [q?.spotAt], within: 9, want: this.gun === 'sawnoff' ? 7.5 : 11, ...o }); if (!s || s.score > 11) { if (o.then === 'load' || o.must) return false; const s2 = choose(this.g, this, T, { taken: [q?.spotAt], within: 16, want: 12, ...o }); if (!s2) return false; return this.runTo(s2, o); } return this.runTo(s, o); }
  runTo(s, o = {}) { this.spotAt = s; this.want.low = 0; if (hyp(s.x - this.x, s.z - this.z) < 0.35) { this.want.low = s.low ? 1 : 0; this.now(o.then || 'hide', { dur: 0.6 + this.R() }); return true; } if (!this.go(s.x, s.z, { run: true, near: 0.16, dash: true, dear: o.dear })) return false; this.now('move', { s, then: o.then || 'hide', dur: 9 }); return true; }
  /** he is coming at him: back, behind something further off, rather than be caught on the ground */
  fallBack() { const T = this.know, s = choose(this.g, this, T, { taken: [this.mate?.spotAt], within: 16, want: 14, pull: 0.5, least: 8, haste: 0.2, whim: 1.5 }); if (!s || hyp(s.x - T.x, s.z - T.z) < this.far(T) + 1.5) return false; this.backT = this.g.t; if (this.g.t - (this.saidBack ?? -99) > 8) { this.saidBack = this.g.t; this.call('back'); } return this.runTo(s); }
  /** nearer, under his friend's eyes */
  advance() { const T = this.know, d = this.far(T), s = choose(this.g, this, T, { taken: [this.mate?.spotAt], within: 11, want: Math.max(4.5, d - 4.5), pull: 0.9, least: 3.2, haste: 0.25 }); if (!s || hyp(s.x - T.x, s.z - T.z) > d - 1.2 || s.score > 9) return false; if (this.mateUp && this.R() < 0.6) this.mate.backing(this); return this.runTo(s); }
  /** round the side: where his cover does not cover him */
  flank() {
    const g = this.g, T = this.know, q = this.mate, s = choose(g, this, T, { taken: [q.spotAt], within: 22, want: 7, pull: 0.25, least: 3.5, haste: 0.16, angle: q, show: 3.5, length: M.flankFar }); if (!s || s.score > 9) return false; const a = Math.abs(wrap(Math.atan2(s.x - T.x, s.z - T.z) - Math.atan2(q.x - T.x, q.z - T.z))); if (a < 0.9) return false; this.gang.flankT = g.t; const p = s.name;
    if (this.kind === 'col' && q.kind === 'terry' && this.R() < 0.6) q.call('round', p); else this.call('iround', p); q.backing(this); g.note('flank', { who: this, p, x: s.x, z: s.z }); const seen = new Map(), dear = (x, z) => { const k = Math.round(x) + ',' + Math.round(z); let v = seen.get(k); if (v == null) seen.set(k, v = g.place.blocked(T.x, 1.5, T.z, x, 1.2, z) ? 0 : 1.6 + (hyp(x - T.x, z - T.z) < 5 ? 3 : 0)); return v; }; return this.runTo(s, { dear });
  }
  /** his friend moves: he keeps Frank busy, if he has the rounds for it */
  backing(who) { if (!this.able || this.yielded || !this.gun || this.G.live < (this.gun === 'sawnoff' ? 2 : 3) || !['hide', 'peek', 'keep'].includes(this.act.k) || this.will() < M.hold) return; const s = this.spotAt; if (!s || !this.know || !opens(this.g.place, s, this.know)) return; if (this.R() < 0.7) this.say3(0.5, 'cover'); this.now('suppress', { who, shots: this.gun === 'sawnoff' ? 1 : 2, next: 0.7 }); }
  do_move(dt, a) { this.want.low = 0; if (this.arrived) { const d = hyp(a.s.x - this.x, a.s.z - this.z); if (d < 0.8) { this.want.low = a.s.low ? 1 : 0; const T = this.know, hot = T && this.g.t - T.t < 2.5 && this.will() > M.hold; return this.now(a.then, { dur: hot ? 0.15 + 0.35 * this.R() : 0.5 + 0.9 * this.R() }); } return this.think2(); } if (a.t > a.dur) return this.think2(); if (this.gun === 'sawnoff' ? this.sees && this.far(this.g.frank) < 7 : this.sees && (this.far(this.g.frank) < 6 || a.t > 1.2 && this.far(this.g.frank) < 10)) { this.stop(); this.now('peek', { shots: 2, dur: 1.6, now: true }); } }
  do_hide(dt, a) { const T = this.know, F = this.g.frank; if (F.gun && F.speed > 2 && T && this.g.t - T.t < 1 && this.far(F) < 7.5 && this.g.t - (this.backT ?? -99) > 6 && this.R() < dt * (2.6 - 2.4 * this.nerve) && this.fallBack()) return; if (this.gun && this.G.live && !this.G.busy && a.t > 0.12 && F.speed > 2.4 && T && this.g.t - T.t < 1.5 && this.far(F) < 9 && (this.sees || F.run)) return this.now('peek', { shots: 2, dur: 2, now: !this.spotAt }); if (a.t > 0.15 && T && this.spotAt && a.t < a.dur && this.sees && this.exposed()) { if (this.will() > M.hold && this.gun && this.G.live && this.R() < 0.5) return this.now('peek', { shots: 2, dur: 1.8, now: true }); return this.think2(); } if (a.t >= (a.dur ?? 1)) this.think2(); }
  do_keep(dt, a) { this.do_hide(dt, a); }
  // ============================================================================================================= shooting
  /** the point he shoots at: what he sees of him; else where he believes him to be */
  target() { const F = this.g.frank, T = this.know; if (this.sees) { const e = this.eye(), P = F.P, pl = this.g.place, j = [CH, HD, PE].find(k => !pl.blocked(e[0], e[1], e[2], P[k], P[k + 1], P[k + 2])) ?? CH; return [P[j] + F.vx * 0.05, P[j + 1] - (j === CH ? 0.10 : 0), P[j + 2] + F.vz * 0.05]; } return T ? [T.x, 1.05, T.z] : null; }
  do_peek(dt, a) {
    const g = this.g, s = this.spotAt; this.want.low = s && hyp(s.x - this.x, s.z - this.z) < 0.9 ? (s.low ? 1 : 0) : a.now ? 0 : this.want.low; const t = this.want.aim = this.target(); if (!t) return this.think2(); this.aimFar = hyp(t[0] - this.x, t[2] - this.z); if (g.frank.yielded || g.frank.out || g.over) return this.think2(); if (!this.gun) return this.think2();
    if (this.up >= 1 && this.sees && this.canSee && this.set_ > M.look && this.off < 0.06 && !(a.shot >= a.shots) && !this.friendly()) { if (this.G.live === 0) return this.duck(); if (this.squeeze()) { a.shot = (a.shot || 0) + 1; this.wait = this.R.span(...M.between) * (this.gun === 'sawnoff' ? 1.1 : 1); a.dur = Math.max(a.dur, a.t + 0.5); } }
    if (a.t > a.dur && this.trig == null || a.shot >= a.shots && this.t - this.fired > 0.35 && this.trig == null) return s ? this.duck() : this.think2(); if (!this.sees && a.t > 1.7 && !a.shot) return s ? this.duck() : this.think2();
  }
  get set_() { return this.set0 = this.up >= 1 && this.sees ? this.setT ?? 0 : 0; }
  do_suppress(dt, a) { const s = this.spotAt, t = this.want.aim = this.target(); this.want.low = s?.low ? 1 : 0; if (!t || !this.gun || !a.who.able || a.who.act.k !== 'move' && a.who.act.k !== 'rush' || a.t > 9) return this.duck(); this.aimFar = hyp(t[0] - this.x, t[2] - this.z); if ((a.next -= dt) <= 0 && this.up >= 1 && this.canSee && !this.friendly()) { if (this.G.live <= (this.gun === 'sawnoff' ? 0 : 1)) return this.duck(); if (this.sees || a.shots > 0) { if (this.squeeze()) { a.next = M.covering; if (!this.sees) a.shots--; } } } }
  do_load(dt, a) { this.want.low = this.spotAt?.low ? 1 : 0; const B = this.G; if (!B) return this.think2(); if (!a.on) { a.on = true; this.call(this.gun === 'sawnoff' ? 'load' : 'load'); B.load(); } this.loading = true; if (a.t > 0.4 && !B.busy || B.live === B.ch.length && !B.busy) return this.think2(); if (this.sees && this.far(this.g.frank) < 6 && B.live > 0) { B.hurry(); this.now('peek', { shots: 2, dur: 1.8, now: true }); } }
  // ============================================================================================================= in for him
  do_rush(dt, a) {
    const g = this.g, F = g.frank, T = this.know; if (!T) return this.think2(); this.want.low = 0; const d = this.far(this.sees ? F : T); if (!a.on || (a.again = (a.again || 0) - dt) <= 0) { a.on = true; a.again = 0.5; this.go(T.x, T.z, { run: true, near: 1.2 }); } if (this.sees && d < 6.5 && !g.place.blocked(this.x, 1.45, this.z, F.x, 1.0, F.z)) { this.stop(); return this.now('holdup', {}); } if (this.arrived && !this.sees) return this.now('search', { n: 0 }); if (a.t > 7) return this.think2(); if (!this.gang.dry && !(this.gang.loadAt && g.t - this.gang.loadAt < 5) && this.sees && F.up > 0.4 && this.R() < dt * 5) return this.toCover({ haste: 1 }) || this.think2();
  }
  /** Frank runs for it: after him; stops, stands, shoots; runs on */
  do_chase(dt, a) {
    const g = this.g, F = g.frank, T = this.know; this.want.low = 0; if (F.yielded || F.out) return this.think2(); const d = this.sees ? this.far(F) : 99; if (F.gun && F.up > 0.4 && this.sees) return this.toCover({ haste: 0.9 }) || this.think2(); if (this.sees && d < 24 && this.gun && this.G.live && !this.friendly()) { this.stop(); const t = this.want.aim = this.target(); t[1] = 0.75; const l = d / N[this.gun].speed + 0.06; t[0] = F.P[PE] + F.vx * l; t[2] = F.P[PE + 2] + F.vz * l; this.aimFar = d; if (!a.said) { a.said = true; this.call('halt', null, { urgent: true }); } if (this.up >= 1 && this.set_ > M.look && this.off < 0.07 && this.squeeze()) { this.wait = this.R.span(...M.between); a.n = (a.n || 0) + 1; } if (F.speed < 0.8 && a.t > 2) return this.think2(); a.lost = 0; return; }
    this.want.aim = null; if (this.gun && !this.G.live && this.G.loose && !this.G.busy && d > 12) { return this.now('load', {}); } if ((a.next = (a.next || 0) - dt) <= 0) { a.next = 0.6; const e = this.sees ? null : this.heading(); const q = this.sees ? F : e || T; if (q) this.go(q.x, q.z, { run: true, near: 1.5 }); } a.lost = (a.lost || 0) + dt; if (a.lost > 7) return this.think2();
  }
  /** where he is running to, as far as one can guess */
  heading() { const T = this.know; if (!T || hyp(T.vx || 0, T.vz || 0) < 1.5) return null; let b = null, bs = -1; const l = hyp(T.vx, T.vz); for (const e of [...this.g.map.exits, { x: 23.8, z: 26.5 }]) { const dx = e.x - T.x, dz = e.z - T.z, d = hyp(dx, dz) || 1, c = (dx * T.vx + dz * T.vz) / d / l - d * 0.008; if (c > bs) { bs = c; b = e; } } return bs > 0.4 ? b : null; }
  /** gun on him, a few steps away: he may still choose */
  do_holdup(dt, a) {
    const g = this.g, F = g.frank; this.want.low = 0; const t = this.want.aim = this.target(); if (!t) return this.think2(); this.aimFar = this.far(F); if (!a.said) { a.said = 1; this.call('drop', null, { urgent: true }); g.note('holdup', { who: this }); F.heldBy = this; } if (F.yielded || F.out) return this.think2(); const armed = F.gun && F.up > 0.25 && F.G.live > 0 || F.up > 0.6; if (armed && this.up > 0.9 && a.t > 0.5) a.shoot = true; if (a.t > 1.5 && a.said < 2) { a.said = 2; this.call('last', null, { urgent: true }); } if (a.t > 2.8 || this.sees && F.speed > 2.4 && a.t > 0.7) a.shoot = true;
    if (a.shoot && this.up >= 1 && this.sees && !this.friendly()) { if (F.up < 0.3) t[1] = 0.55; if (this.G.live === 0) return this.duck(); if (this.squeeze()) { this.wait = 0.8; a.n = (a.n || 0) + 1; } } if (a.n >= 2 && this.t - this.fired > 0.6 || !this.sees && a.t > 1.2) return this.think2(); if (this.fear > 0.75) this.duck(true);
  }
  do_search(dt, a) {
    const g = this.g, T = this.know; this.want.low = 0; if (this.sees) return this.now('peek', { shots: 2, dur: 1.8, now: true }); if (!a.on) { a.on = true; if (a.n === 0 && g.t - (this.gang.askT ?? -99) > 6) { this.gang.askT = g.t; this.call('lost'); } const c = a.n === 0 && T ? { x: T.x, z: T.z } : this.guess(); if (!c) return this.think3(); a.c = c; if (a.n > 0 && c.name) this.call('look', c.name); const run = this.gang.late > 0.6; if (!this.go(c.x, c.z, { run: run && a.n > 0, near: 1.0 })) return this.think3(); } if (T && T.t > (a.memT ?? T.t)) return this.think2(); a.memT = T?.t; if (this.arrived || a.t > 12) { if (a.c?.name && this.R() < 0.5) this.call('nothing', a.c.name); if (a.n > 5) return this.think3(); const n = a.n + 1; this.now('search', { n }); }
  }
  think3() { this.now('hide', { dur: 1.2 }); this.gang.mem = this.mem = null; }
  /** where might he have gone? the covers near where he was, the likelier the nearer, not where one has looked */
  guess() { const g = this.g, T = this.know || this.gang.mem || { x: 20, z: 13 }; this.been ||= new Set(); let best = null, bs = 1e9; for (const s of g.spots) { if (this.been.has(s.c.id) || this.mate?.been?.has(s.c.id) && this.R() < 0.7) continue; const v = hyp(s.x - T.x, s.z - T.z) + 0.35 * hyp(s.x - this.x, s.z - this.z) + this.R() * 3 + (g.place.blocked(this.x, 1.5, this.z, s.x, 0.8, s.z) ? 0 : 6); if (v < bs) { bs = v; best = s; } } if (!best) { this.been.clear(); return null; } this.been.add(best.c.id); return best; }
  // ============================================================================================================= helping, giving up, going
  do_help(dt, a) {
    const g = this.g, q = this.mate; if (!q || !q.down && !q.rise || q.gone) { this.do.help = 0; return this.think2(); } this.want.aim = null; if (!a.on) { a.on = true; this.want.low = 0; this.go(q.x, q.z, { run: true, near: 0.75 }); } const d = this.far(q); if (d > 1.35 && this.arrived) { if (a.t > 10) return this.flee(); this.go(q.x, q.z, { run: true, near: 0.75 }); } if (d <= 1.35) { this.stop(); this.want.face = Math.atan2(q.x - this.x, q.z - this.z); if (!a.at) { a.at = a.t; this.call('help'); this.gun && this.holster(); } this.do.help = 1; this.m.helpAt = [q.P[CH], q.P[CH + 1], q.P[CH + 2]]; if (a.t - a.at > 1.8 && !a.up) { a.up = true; q.getUp(1.7, this.yaw); q.helped = true; q.with = this; this.call('up'); g.note('helped', { who: this, whom: q }); } if (a.up && !q.down) { this.do.help = 0; this.flee(true); q.flee(true); q.slow = this.slow = 0.75; } }
  }
  holster() { this.put = this.gun; this.gun = null; this.guns[this.put] = this.guns[this.put]; this.g.gunSound(this, 'in'); }
  yield() { if (this.yielded || !this.able) return; const g = this.g; this.yielded = true; this.yieldAt = g.t; this.stop(); this.want.aim = null; this.want.low = 0; this.now('yield'); this.call('yield', null, { urgent: true }); if (this.gun) g.later(0.35, () => this.gun && this.drop()); this.do.up = 1; g.note('yield', { who: this, by: g.frank, far: this.far(g.frank), hurt: !!(this.side || this.limp || this.hurt), mateDown: !!this.mate?.down }); const q = this.mate; if (q?.able && !q.yielded) { q.scare(0.32, 6); g.later(1.1, () => q.able && !q.yielded && q.call('mateup')); } }
  /** hands up. He stays so while he believes in the gun; and he remembers */
  asYielded(dt) {
    const g = this.g, F = g.frank; this.yT = (this.yT || 0) + dt; this.want.face = Math.atan2(F.x - this.x, F.z - this.z); if (this.freed) { this.do.up = 0; if (!this.way && this.yT - this.freed > 0.6) { const e = this.exit(); this.go(e.x, e.z, { near: 0.6 }); } return this.out(); } if (F.out || F.yielded) { this.do.up = 0; return; }
    const watched = F.up > 0.3 && g.aimsAt(F, this, 40) || this.far(F) < 6 && F.gun; this.free = watched ? 0 : (this.free || 0) + dt; if (this.free > 3.5 && this.yT > 3) { const it = g.items.find(i => i.from === this && hyp(i.x - this.x, i.z - this.z) < 3); if (it && this.nerve >= M.again && (this.grudge || 0) >= M.grudge && this.hurt !== 'armR' && !g.siren) { this.yielded = false; this.do.up = 0; g.note('again', { who: this }); return this.now('pick', { it }); } this.do.up = 0; this.freed = this.yT; }
  }
  release() { if (this.yielded && !this.freed) { this.freed = this.yT || 0.01; this.yT ||= 0.01; if (this.wounds.length === 0) this.say3(0.6, 'thanks'); this.g.note('spared', { who: this }); } }
  leave(both) { this.call('fold'); this.g.note('fold', { who: this }); this.flee(true); if (both && this.mate) { const q = this.mate; if (q.will() < M.press || q.R() < 0.6) this.g.later(0.8, () => { if (q.able && !q.yielded) q.flee(true); }); else this.g.later(1.4, () => q.able && !q.yielded && q.call('mateoff')); } }
  exit() { const F = this.g.frank; let b = null, bs = 1e9; for (const e of this.g.map.exits) { const L = this.g.place.length(this.x, this.z, e.x, e.z), v = L - 0.8 * Math.min(12, hyp(e.x - F.x, e.z - F.z)); if (v < bs) { bs = v; b = e; } } return b; }
  flee(quiet) { if (this.fleeing || !this.able) return; this.fleeing = true; const e = this.exit(); this.want.low = 0; this.now('flee', { e }); if (!quiet) this.call(this.g.siren ? 'siren' : this.kind === 'terry' && this.mateUp ? 'leave' : 'flee'); { const g = this.g, q = this.mate, p = this.gang.dry ? null : null; void p; g.note('flee', { who: this, e: e.name, because: g.siren && g.siren.k > 0.1 ? 'siren' : this.side || this.limp || this.hurt ? 'hurt' : this.G && this.G.live + this.G.loose === 0 ? 'empty' : q?.down ? 'mate' : q?.fleeing || q?.yielded ? 'alone' : 'fear', mateDown: !!q?.down }); } const q = this.mate; if (q?.able && !q.fleeing) { q.scare(0.18, 5); if (!quiet && !this.g.siren) this.g.later(1.3, () => q.able && !q.yielded && !q.fleeing && q.call('mateoff')); } this.go(e.x, e.z, { run: !this.with && !this.mate?.with, near: 0.6 }); }
  do_flee(dt, a) { this.speedK = this.slow || 1; if (this.arrived && a.t > 0.3) { const d = hyp(a.e.x - this.x, a.e.z - this.z); if (d < 1.6) return this.out(); this.go(a.e.x, a.e.z, { run: true, near: 0.6 }); } this.out(); if (this.sees && this.far(this.g.frank) < M.yieldAt && this.aimed > 0.8 && this.g.t - (this.stopT ?? -9) > 3) { this.stopT = this.g.t; if (this.R() < 0.4 && !this.slow) this.yield(); } }
  out() { for (const e of this.g.map.exits) if (hyp(e.x - this.x, e.z - this.z) < e.r) { this.gone = true; this.left = this.g.t; this.leftBy = e.name; this.g.note('left', { who: this, e: e.name }); return true; } return false; }
  do_pick(dt, a) { const it = a.it; if (!this.g.items.includes(it)) { this.do.pick = 0; return this.think2(); } if (!a.on) { a.on = true; this.go(it.x, it.z, { run: true, near: 0.5 }); } if (this.arrived) { this.do.pick = 1; this.m.pickAt = [it.x, it.y, it.z]; a.p = (a.p || 0) + dt; if (a.p > 0.75) { this.do.pick = 0; this.g.items.splice(this.g.items.indexOf(it), 1); this.gun = it.kind; this.guns[it.kind] = it.gun; this.g.gunSound(this, 'pick'); return this.think2(); } } if (a.t > 6) { this.do.pick = 0; this.think2(); } }
  asDown() { }
  risen() { this.side = true; this.now('hide', { dur: 0.6 }); }
  // ============================================================================================================= before and after
  do_come(dt, a) { const g = this.g, F = g.frank; this.alert = true; this.speedK = 1.12; if (a.t < this.lag) return; if (!a.on) { a.on = true; const s = g.standAt(this); this.go(s[0], s[1], { near: 0.4 }); } if (this.sight > 0) this.want.face = Math.atan2(F.x - this.x, F.z - this.z); if (this.arrived) this.now('stand', {}); }
  do_stand(dt, a) { const F = this.g.frank; if (this.g.over && this.up > 0) this.want.aim = null; this.want.face = Math.atan2(F.x - this.x, F.z - this.z); this.want.low = 0; }
  do_win(dt, a) { const F = this.g.frank; if (!a.on) { a.on = true; this.go(F.x, F.z, { near: 1.3 }); } this.want.face = Math.atan2(F.x - this.x, F.z - this.z); if (this.arrived && !this.gang.wonSaid) { this.gang.wonSaid = true; this.call('down'); } }
  do_take(dt, a) { const F = this.g.frank; if (!a.on) { a.on = true; this.go(F.x, F.z, { near: 1.8 }); this.call('good'); } this.want.face = Math.atan2(F.x - this.x, F.z - this.z); if (this.far(F) < 7) this.want.aim = [F.x, 1.0, F.z]; }
  sensed(dt) { this.setT = this.up >= 1 && this.sees ? (this.setT || 0) + dt : 0; }
}
