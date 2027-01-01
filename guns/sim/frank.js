// frank.js - the player's man. The view is his wish (vy, vp); his arm follows it as well as an arm can: it sways, tires, is
// thrown up by the shot and comes back. The eye of the camera sits on the line of the gun's own sights (eye()), so whatever the
// front sight covers is what the bullet flies at. There is no crosshair because none is needed.
import { N } from './num.js';
import { Gun } from './gun.js';
import { Person } from '../body/person.js';
import { Fall } from '../body/fall.js';
import { D2R, clamp, mix, smooth, wrap, hyp, ease, toward, Wander } from './util.js';

const A = N.aim, F = N.frank, B = N.body, UP = [0, 1, 0];
const STANDS = []; for (const l of A.leans) for (const r of A.rises) for (const s of l ? [1, -1] : [1]) STANDS.push({ ln: l * s, up: r, cost: l * 1.25 + r * 0.55 + (s < 0 ? 0.06 : 0) }); STANDS.sort((a, b) => a.cost - b.cost);
export const dir = (y, p) => [Math.sin(y) * Math.cos(p), Math.sin(p), Math.cos(y) * Math.cos(p)];

export class Frank {
  constructor(g, at) { this.kind = 'frank'; this.name = 'Frank';
    this.g = g; this.name = 'Frank'; this.x = at.x; this.z = at.z; this.y = 0; this.yaw = this.vy = at.yaw || 0; this.vp = 0; this.vx = this.vz = this.tvx = this.tvz = 0; this.body = new Person('frank', at); const R = g.R;
    this.guns = { revolver: new Gun('revolver'), sawnoff: new Gun('sawnoff') }; this.gun = null; this.last = 'revolver'; this.act = null; this.up = 0; this.set = 0; this.held = 0; this.crouch = false; this.cr = 0; this.ln = 0; this.lnv = 0; this.crv = 0; this.wind = 1; this.near = 0; this.kick = []; this.queue = 0; this.snap = 0; this.out = null; this.hurt = null; this.limp = null; this.pain = 0; this.stand = null; this.look = 0; this.m = { do: {}, look: { yaw: 0, pitch: 0 } };
    this.sw = [0, 1].map(() => new Wander(R, [[0.17, 1], [0.41, 0.72], [0.93, 0.34], [2.3, 0.13], [6.1, 0.07]])); this.hold = { g: [0, 0, 0], d: [0, 0, 1], u: [0, 1, 0] }; this.eyeAt = [0, 1.6, 0]; this.line = { o: [0, 1.6, 0], d: [0, 0, 1] }; this.t = 0; this.still = 0; this.fired = -9;
  }
  get P() { return this.body.P; }
  zones() { return this.body.zones(); }
  get G() { return this.gun ? this.guns[this.gun] : null; }
  get num() { return N[this.gun] || N.revolver; }
  get aiming() { return this.up > 0.5; }
  get speed() { return hyp(this.vx, this.vz); }
  get free() { return !this.out && !this.g.over; }
  /** the way the barrel points this moment, sway and kick and all */
  get barrel() { return this.line.d; }

  /** empty hands, and he stands: nobody shoots at that */
  get harmless() { return this.calm > N.fight.calm; }
  step(dt, h) {
    this.t += dt; const g = this.g; this.calm = !this.gun && !this.act && !this.out && this.speed < 0.8 ? (this.calm || 0) + dt : 0; this.talkT = Math.max(0, (this.talkT || 0) - dt); if (this.out) return this.lying(dt, h); if (this.yielded) h = { dyaw: h.dyaw, dpitch: h.dpitch };
    // ---- where he looks -------------------------------------------------------------------------------------------------------
    this.vy = wrap(this.vy + (h.dyaw || 0)); this.vp = clamp(this.vp + (h.dpitch || 0), -A.pitchDown * D2R, A.pitchUp * D2R);
    if (this.cr > 0.6) this.wasLow = true; else if (this.cr < 0.42 && this.wasLow) { this.wasLow = false; this.roseAt = g.t; } if (h.crouch && (!this.crouch || this.room())) { this.crouch = !this.crouch; g.say2('stance', { who: this, low: this.crouch }); }
    if (h.use && !this.act) this.use(); this.heal(dt); this.hands(dt, h); this.walk(dt, h); this.sights(dt, h); this.shoot(dt, h); this.dress(dt); this.steps(dt);
  }
  // ============================================================================================================= hands
  hands(dt, h) {
    const g = this.g, G = this.G, say = (k, n) => g.gunSound(this, k, n), A_ = this.act; for (const k of ['revolver', 'sawnoff']) if (k !== this.gun) this.guns[k].cool = Math.max(0, this.guns[k].cool - dt);
    if (h.swap && this.has('revolver') && this.has('sawnoff') && !(A_ && A_.k === 'draw' && A_.t < 0.2)) { const to = (this.gun || this.last) === 'revolver' ? 'sawnoff' : 'revolver'; this.last = to; if (this.gun) { this.begin('away', N[this.gun].away * 0.8); this.act.then = to; } else this.begin('draw', N[to].draw); }
    else if (h.draw) { if (A_?.k === 'draw') { this.begin('away', N[this.last].away, 1 - clamp(A_.t / A_.dur, 0, 1)); } else if (this.gun) this.begin('away', N[this.gun].away); else if (this.has(this.last)) this.begin('draw', N[this.last].draw, A_?.k === 'away' ? 1 - clamp(A_.t / A_.dur, 0, 1) : 0); }
    else if ((h.aim || h.fire) && !this.gun && !A_ && this.has(this.last)) this.begin('draw', N[this.last].draw);                       // who wants to aim must first have it in his hand
    if (this.act) { const a = this.act; a.t += dt; if (a.k === 'draw' && !this.gun && a.t > a.dur * 0.46) { this.gun = this.last; g.gunSound(this, 'out'); g.showed(this); } if (a.k === 'away' && this.gun && a.t > a.dur * 0.6) { this.gun = null; g.gunSound(this, 'in'); } if (a.t >= a.dur) { this.act = null; if (a.then) this.begin('draw', N[a.then].draw * 0.8); else if (a.done) a.done(); } }
    if (G) { const calm = !h.aim && this.up < 0.3 && !this.act; if (h.load && calm) { const r = G.load(); if (r === 'close' && !G.act) g.gunSound(this, 'full'); } if (G.busy && (h.aim || h.fire)) G.hurry(); G.step(dt, !!h.loadHeld && calm, say); }
  }
  begin(k, dur, from = 0) { const G = this.G; this.g.gunSound(this, 'reach'); if (G?.busy) G.lock(); this.act = { k, t: from * dur, dur }; if (k === 'draw') this.g.reached(this); }
  has(k) { return !this.lost?.has(k); }
  // ============================================================================================================= feet
  /** room to stand up here? */
  room() { return this.g.place.free(this.x, this.z, F.radius - 0.01, 0, 1.6); }
  walk(dt, h) {
    let f = h.f || 0, r = h.r || 0; const l = hyp(f, r); if (l > 1) { f /= l; r /= l; } const s = Math.min(1, l), aim = this.up > 0.25 || h.aim && this.gun, hurry = h.run && s > 0.3 && !this.limp && !(this.side && this.pain > 0) && !(this.G?.busy) && !(aim) && this.wind > 0;
    const under = this.crouch && !this.room(); if (hurry && !under) this.crouch = false; const top = hurry && !under ? F.run : aim ? F.aimWalk : this.crouch ? F.creep : F.walk, v = top * s * (this.limp ? F.limp : 1) * (this.pain > 0 ? 0.6 : 1) * (this.G?.busy ? 0.85 : 1), sn = Math.sin(this.vy), cs = Math.cos(this.vy);
    if (this.shove) { const q = this.shove, k = Math.exp(-(this.t - q.t) / B.shoveFor); if (k < 0.05) this.shove = null; else { this.x += q.x * k * dt; this.z += q.z * k * dt; } }
    this.tvx = l > 0.05 ? (sn * f - cs * r) / Math.max(l, 1e-6) * v : 0; this.tvz = l > 0.05 ? (cs * f + sn * r) / Math.max(l, 1e-6) * v : 0; const dx = this.tvx - this.vx, dz = this.tvz - this.vz, d = hyp(dx, dz), m = F.acc * dt, k = d > m ? m / d : 1; this.vx += dx * k; this.vz += dz * k; const ox = this.x, oz = this.z; this.x += this.vx * dt; this.z += this.vz * dt;
    this.g.place.push(this, F.radius, 0, this.cr > 0.6 ? 1.0 : 1.6); for (const q of this.g.men) if (!q.flat && !q.gone) { const ex = this.x - q.x, ez = this.z - q.z, e = hyp(ex, ez); if (e < 0.55 && e > 1e-6) { this.x += ex / e * (0.55 - e); this.z += ez / e * (0.55 - e); } } this.vx = clamp((this.x - ox) / dt, -8, 8) * 0.6 + this.vx * 0.4; this.vz = clamp((this.z - oz) / dt, -8, 8) * 0.6 + this.vz * 0.4;
    this.run = hurry; const sp = this.speed; this.wind = hurry && sp > 3 ? Math.max(0, this.wind - dt / F.wind) : Math.min(1, this.wind + dt / F.windBack); this.still = sp < 0.15 ? this.still + dt : 0; this.pain = Math.max(0, this.pain - dt); this.near = Math.max(0, this.near - dt);
    // which way his body stands: with the walk; behind the gun when it is up
    const stance = this.vy + (this.gun === 'sawnoff' ? A.stanceTwo : A.stance), go = this.up > 0.02 || aim && this.gun; let to = this.yaw; if (go) to = stance; else if (sp > 0.3) to = Math.atan2(this.vx, this.vz); else if (Math.abs(wrap(this.vy - this.yaw)) > 1.2) to = this.vy; this.yawTo = to; const e = wrap(to - this.yaw), rate = go ? 13 : sp > 3 ? 10 : 8; this.yaw = wrap(this.yaw + clamp(e, -rate * dt, rate * dt) * (Math.abs(e) < 0.02 ? 0.3 : 1));
  }
  // ============================================================================================================= sights
  steps() { const L = this.body.land, v = this.speed; if ((L[0] || L[1]) && v > 0.35) { const run = this.run && v > 2.6, low = this.cr > 0.5, S = N.sound, g = this.g; g.say2('step', { who: this, x: this.x, z: this.z, floor: g.map.floor(this.x, this.z), run, low, soft: v < 0.9 ? 0.6 : 1 }); L[0] = L[1] = false; g.noise({ who: this, x: this.x, z: this.z, kind: 'step', reach: run ? S.run : low || v < 0.9 ? S.creep : S.walk }); } }
  // ============================================================================================================= things, wounds, giving up
  /** picks up what lies there: a gun, or the rounds out of it */
  use() { const g = this.g, i = g.itemNear(this); if (!i) return g.dir?.use?.(); if (this.hurt?.armR && this.hurt.armR > 0) return; if (i.kind === 'bag') { this.act = { k: 'pick', t: 0, dur: 0.7, at: [i.x, i.y + 0.2, i.z], done: () => { if (!g.items.includes(i)) return; g.items.splice(g.items.indexOf(i), 1); this.bag = true; g.dir.bagTaken = true; g.note('took', { who: this }); g.say2('noise', { what: 'pickup', x: this.x, z: this.z, gain: 0.3, reach: 5 }); } }; return; } const from = i.from === this; this.act = { k: 'pick', t: 0, dur: 0.75, at: [i.x, i.y, i.z], done: () => { if (!g.items.includes(i)) return; g.items.splice(g.items.indexOf(i), 1); g.gunSound(this, 'pick'); const G = i.gun; if (from || this.lost?.has(i.kind)) { this.lost?.delete(i.kind); this.guns[i.kind] = G; this.last = i.kind; this.gun = i.kind; } else { const n = G.live + G.loose; this.guns[i.kind].loose += n; } g.note('pick', { who: this, gun: i.kind }); } }; }
  drop(d = [0, 0, 0]) { if (!this.gun) return; const p = this.body.gun, k = this.gun; (this.lost ||= new Set()).add(k); this.g.items.push({ kind: k, gun: this.guns[k], x: p.x, y: p.y, z: p.z, vx: d[0] * 0.8, vy: 0.5, vz: d[2] * 0.8, a: this.g.R() * 6, from: this, t: this.g.t }); this.g.gunSound(this, 'drop'); this.gun = null; this.up = 0; this.act = null; this.trig = null; if (this.last === k) this.last = k === 'revolver' && this.has('sawnoff') ? 'sawnoff' : this.has('revolver') ? 'revolver' : k; }
  yield() { if (this.out || this.yielded) return; const had = !!this.gun; if (had) this.drop(); this.act = null; this.yielded = true; this.yieldAt = this.g.t; this.m.do.up = 1; this.crouch = false; this.warn = 0; this.g.note('frankyield', { who: this, had }); }
  heal(dt) { const u = this.hurt; if (u?.armR > 0) u.armR = Math.max(0, u.armR - dt); if (u?.armL > 0) u.armL = Math.max(0, u.armL - dt); }
  /** he is hit. Arm: the gun falls, and for some seconds the hand is no use. Leg: he limps. Trunk: once he may keep his feet, not twice. He never dies */
  struck(h, gun, by) {
    if (this.out || this.g.over && this.g.over.how !== 'away') return null; const g = this.g, d = h.d, a = this.yaw, bk = -(d[0] * Math.sin(a) + d[2] * Math.cos(a)), sd = d[0] * Math.cos(a) - d[2] * Math.sin(a), z = h.zone, limb = /^arm/.test(z) ? 'arm' : /^leg/.test(z) ? 'leg' : 'body', H = this.hurt ||= {}; { const k = clamp(h.str / 3, 0.4, 1) * (gun === 'sawnoff' ? 1.5 : 1), v = (B.shove + B.shovePer * h.str) * (gun === 'sawnoff' ? 1.4 : 1); this.body.knock(bk * B.lean, sd * B.lean, g.R.span(-0.6, 0.6) + (z === 'armR' ? -0.9 : z === 'armL' ? 0.9 : 0), k, 0.7); this.shove = { x: d[0] * v, z: d[2] * v, t: this.t }; this.reel = B.reel + B.reelPer * h.str; this.clutch = B.clutch; } this.near = 1.5; this.vy += g.R.span(-0.10, 0.10); this.vp += 0.05; this.hurtSeen = true; this.pain = 1.6; this.hits = (this.hits || 0) + 1; let out;
    if (h.str <= 1) out = 'sting'; else if (limb === 'arm') { out = 'arm'; if (z === 'armR') { H.armR = 3.2; H.badR = true; this.drop(d); } else { H.armL = 3.2; H.badL = true; } g.say(this, 'armhit', null, { urgent: true }); } else if (limb === 'leg') { if (this.limp) out = 'down'; else { this.limp = z; out = 'leg'; g.say(this, 'leghit', null, { urgent: true }); } } else if (z === 'head' && (gun !== 'sawnoff' && h.str > 1 || h.str > 2)) out = 'down'; else { const deep = gun === 'sawnoff' && h.str >= 3 && (h.far < 3 || g.R() < N.wounds.deepShot * 0.5); if (deep || this.side) out = 'down'; else { this.side = true; this.pain = 3; out = 'side'; g.say(this, 'hit', null, { urgent: true }); } }
    if (out === 'down') this.fell(h, gun, by); this.lastHit = { t: g.t, by, zone: limb, out }; return out;
  }
  fell(h, gun, by) { const g = this.g; if (this.gun) this.drop(h.d); this.m.fall = new Fall(this.body, { vx: this.vx, vz: this.vz, d: h.d, push: gun === 'sawnoff' ? 2.2 : 1.1, at: h.y, run: this.speed > 2.2, hold: this.speed > 2.2 ? 0.05 : 0.28, buckle: this.speed > 2.2 ? 0.45 : 0.62, how: 'curl' }, g.R, g.place); this.m.pain = true; this.out = { by, t: g.t, zone: h.zone }; this.up = 0; g.later(0.6, () => g.say2('noise', { what: 'fall', x: this.x, z: this.z, gain: 0.9, reach: 9 })); }
  /** the point his shoulder turns about, for a stand: how low, how far to the side */
  shoulder(cr, ln, vy = this.vy) { const s = A.right + ln; return [this.x - Math.cos(vy) * s, mix(A.eyeUp, A.eyeUpLow, cr) - 0.05 * Math.abs(ln), this.z + Math.sin(vy) * s]; }
  /** how far the line is free. panes: a car's windows count too, for a bullet is bent by them: he would sooner shoot over the roof */
  clear(S, d, far = 1.9, panes = false) { const pl = this.g.place, lx = -Math.cos(this.vy), lz = Math.sin(this.vy); this.cov ||= [pl.stop.filter(b => b.cls !== 'glass' && b.cls !== 'windscreen'), pl.stop.filter(b => b.cls !== 'glass' && b.cls !== 'windscreen' || b.car)]; let least = 99; for (const [s, u] of [[0, 0], [0.07, -0.03], [-0.07, -0.03], [0, -0.10]]) { const x = S[0] + lx * s, y = S[1] + u, z = S[2] + lz * s; for (const b of this.cov[panes ? 1 : 0]) { if (b.gone) continue; const e = b.box; if (e[0] > x + far || e[1] < x - far || e[2] > z + far || e[3] < z - far) continue; const t = pl.slab(b, x, y, z, d[0], d[1], d[2], far); if (t && t[1] > 0 && t[0] < least) least = t[0]; } } return least; }
  sights(dt, h) {
    this.reel = Math.max(0, (this.reel || 0) - dt); const g = this.g, G = this.G, n = this.num, ready = this.gun && !this.act && !G.busy && !(this.hurt?.armR > 0) && !(this.reel > 0), want = (h.aim || this.snap > 0 || this.warn) && ready, was = this.up; this.snap = Math.max(0, this.snap - dt); this.up = want ? Math.min(1, this.up + dt / n.raise) : Math.max(0, this.up - dt / n.lower); if (want && was === 0) { this.set = 0; this.held = 0; g.gunSound(this, 'raise'); g.showed(this); } if (this.up >= 1) { this.set += dt; this.held += dt; } else { this.set = 0; if (!want) this.held = Math.max(0, this.held - dt * 2); }
    // ---- how he stands behind his cover: rises or leans just as far as the line needs ----------------------------------------------
    const d = dir(this.vy, this.vp), base = this.crouch ? 1 : 0; let to = { ln: 0, up: 0 }; if (want || this.up > 0.3) { this.lookT = (this.lookT || 0) - dt; const now = this.stand; if (now && (now.ln || now.up)) to = now; if (this.lookT <= 0 || !now) { this.lookT = 0.08; to = STANDS[0]; for (const panes of [true, false]) { const free = q => this.clear(this.shoulder(base * (1 - q.up), q.ln), d, 1.9, panes); if (free(STANDS[0]) >= 1.7) break; let best = null; if (now && now !== STANDS[0] && free(now) > 1.85) best = now; for (const q of STANDS) { if (best && q.cost >= best.cost - 0.12) break; if (q.up && !base) continue; if (free(q) > 1.88 && this.g.place.free(this.x - Math.cos(this.vy) * q.ln * 0.8, this.z + Math.sin(this.vy) * q.ln * 0.8, 0.14, 0.5, 0.7)) { best = q; break; } } if (best) { to = best; break; } } this.stand = to; } } else this.stand = null;
    const w = 1 / A.leanFor * 2.2, sp = (x, v, t) => { this[v] += (w * w * (t - this[x]) - 2 * w * this[v]) * dt; this[x] += this[v] * dt; }; sp('cr', 'crv', base * (1 - to.up)); sp('ln', 'lnv', to.ln); this.cr = clamp(this.cr, -0.02, 1.02);
    // ---- sway: what is asked of the arm, and how steady it can be ----------------------------------------------------------------
    const still = this.crouch && this.speed < 0.2 ? A.low : 1, br = to !== STANDS[0] && (to.ln || to.up) ? A.braced : 1, tired = 1 + (A.tired - 1) * smooth((this.held - A.holdFree) / (A.holdFull - A.holdFree)), k = A.sway * mix(A.snap, 1, smooth(this.set / A.settle)) * Math.min(still, br) * tired * mix(1, A.moving, clamp(this.speed / A.movingAt, 0, 1)) * (this.wind < 0.4 ? mix(A.winded, 1, this.wind / 0.4) : 1) * (this.near > 0 ? A.flinch : 1) * (this.limp ? 1.15 : 1) * (this.side ? 1.35 : 1) * (this.hurt?.badR ? 1.7 : 1) * (this.hurt?.badL ? (this.gun === 'sawnoff' ? 1.7 : 1.15) : 1); this.swayK = ease(this.swayK ?? k, k, dt, 9); const sy = this.sw[0].at(this.t) * this.swayK * D2R, sx = this.sw[1].at(this.t + 7) * this.swayK * D2R;
    // ---- kick: up at once, back like something heavy ----------------------------------------------------------------------------------
    let up = 0, side = 0, flip = 0, push = 0, rock = 0; this.kick = this.kick.filter(q => this.t - q.t < 1.4); for (const q of this.kick) { const t = this.t - q.t, K = N[q.kind].kick, s = t < K.peak ? Math.sin(Math.PI / 2 * t / K.peak) : back((t - K.peak) / (K.back - K.peak)), s2 = t < K.peak * 0.8 ? Math.sin(Math.PI / 2 * t / (K.peak * 0.8)) : back((t - K.peak * 0.8) / (K.handBack - K.peak * 0.8)); up += K.line * s; side += q.side * s; flip += K.hand * s2; push += K.push * s2; rock += K.body * back(t / 0.5) * smooth(t / 0.05); } this.rock = rock;
    // ---- weight: the arm comes after the eye, a breath late and a hair too far --------------------------------------------------------
    const K2 = n.heft; if (this.up < 0.02 || this.ay == null) { this.ay = this.vy; this.ap = this.vp - 0.10; this.ayv = this.apv = 0; } const ey = wrap(this.vy - this.ay), ep = this.vp - this.ap; this.ayv += (K2.w * K2.w * ey - 2 * K2.z * K2.w * this.ayv) * dt; this.apv += (K2.w * K2.w * ep - 2 * K2.z * K2.w * this.apv) * dt; this.ay = wrap(this.ay + this.ayv * dt); this.ap += this.apv * dt;
    const S = this.shoulder(this.cr, this.ln), yaw = this.ay + sy - side * D2R, pit = this.ap + sx + up * D2R, d1 = dir(yaw, pit), arm = this.gun === 'sawnoff' ? A.armTwo : A.arm; let bk = A.eyeBack; if (this.up > 0) { bk = Math.min(bk, Math.max(0.12, g.place.ray(S[0], S[1], S[2], -d[0], -d[1], -d[2], A.eyeBack + 0.15) - 0.15)); } this.back = ease(this.back ?? bk, bk, dt, bk < (this.back ?? 1) ? 40 : 6);
    const E = this.eyeAt; for (let i = 0; i < 3; i++) E[i] = S[i] - d[i] * this.back; const L = this.line, E0 = [E[0], E[1], E[2]]; for (let i = 0; i < 3; i++) { L.o[i] = E[i] + d1[i] * this.back; L.d[i] = d1[i]; }
    // for a moment after a shot his eye leaves the sights and looks past the gun: what has it done?
    { const t = this.t - this.fired, k = t < A.overFor * 1.6 ? smooth(t / 0.07) * (1 - smooth((t - A.overFor * 0.7) / (A.overFor * 0.9))) * A.over : 0; if (k > 0) { E[0] -= Math.cos(this.vy) * k; E[1] += k * 0.35; E[2] += Math.sin(this.vy) * k; } }
    // the gun as it is drawn: on that line, thrown up in the hand for the first moment after a shot
    const H = this.hold, r = [-Math.cos(yaw), 0, Math.sin(yaw)], u1 = [r[1] * d1[2] - r[2] * d1[1], r[2] * d1[0] - r[0] * d1[2], r[0] * d1[1] - r[1] * d1[0]], c = Math.cos(flip * D2R), s = Math.sin(flip * D2R), roll = this.gun === 'sawnoff' ? 0 : 0.0; { const need = this.back + arm + n.muzzle + 0.05, room = this.up > 0 ? g.place.ray(E0[0], E0[1], E0[2], d1[0], d1[1], d1[2], need + 0.1) : 9, t = clamp(need - room, 0, 0.42); this.tight = ease(this.tight ?? 0, t, dt, t > (this.tight ?? 0) ? 30 : 8); }                  // a wall close in front: he takes the gun back to his chest
    const reach = this.back + arm - push - this.tight; for (let i = 0; i < 3; i++) { H.d[i] = d1[i] * c + u1[i] * s; H.u[i] = u1[i] * c - d1[i] * s + r[i] * roll; H.g[i] = E0[i] + d1[i] * reach - u1[i] * n.sightUp; }
  }
  // ============================================================================================================= the shot
  shoot(dt, h) {
    const G = this.G, g = this.g; if (h.fire) this.queue = 0.55; else this.queue = Math.max(0, this.queue - dt); if (!G || this.act) return; if (h.fire && !h.aim && !this.warn) this.snap = Math.max(this.snap, 0.75);
    if (this.trig != null) { this.trig -= dt; if (this.trig <= 0) { this.trig = null; this.bang(); } return; }
    if (this.queue > 0 && this.up > 0.86 && !G.busy && G.cool <= 0) { this.queue = 0; this.trig = N[this.gun].hammer; g.gunSound(this, 'cock'); if (this.warn) this.warn = Math.min(this.warn, 0.7); }
    if (this.warn) { this.warn = Math.max(0, this.warn - dt); if (this.warn < 0.02) this.warn = 0; }
  }
  bang() {
    const G = this.G, g = this.g, r = G.pull(); if (r === 'click') { g.gunSound(this, 'click'); g.clicked(this); return; } const K = N[this.gun].kick; this.set = Math.min(this.set, -A.resettle); this.kick.push({ t: this.t, kind: this.gun, side: g.R.bell() * K.side }); this.fired = this.t; this.shots = (this.shots || 0) + 1; this.body.knock(B.kick * K.body, 0, -B.kickTwist * Math.sqrt(K.body), 1, B.kickKnee * (K.body - 1)); if (K.body > 2) { const d = this.line.d; this.shove = { x: -d[0] * B.step, z: -d[2] * B.step, t: this.t }; } const n = this.num, L = this.line, m = this.muzzle(); g.shot(this, L.o, L.d, this.gun, m); this.vp += 0.6 * D2R * K.body * 0.5; this.vy += g.R.bell() * 0.25 * D2R;
  }
  muzzle() { const n = this.num, L = this.line, r = this.back + (this.gun === 'sawnoff' ? A.armTwo : A.arm) + n.muzzle - (this.tight || 0), E = this.eyeAt; return [E[0] + L.d[0] * r, E[1] + L.d[1] * r - 0.012, E[2] + L.d[2] * r]; }
  // ============================================================================================================= his bones
  dress(dt) {
    const m = this.m, G = this.G, two = this.gun === 'sawnoff' ? 1 : 0; m.x = this.x; m.z = this.z; m.y = 0; m.vx = this.vx; m.vz = this.vz; m.tvx = this.tvx; m.tvz = this.tvz; m.yaw = this.yaw; m.yawTo = this.yawTo; m.run = this.run; m.cr = clamp(this.cr, 0, 1); m.ln = this.ln * smooth(this.up); m.gun = this.gun; m.raise = this.up; m.hold = this.hold; m.two = two; m.twist = two ? A.twistTwo : A.twist; m.sideTwo = two ? A.sideTwo : 0; this.clutch = Math.max(0, (this.clutch || 0) - dt); m.kickBack = -0.055 * (this.rock || 0); m.braced = !two && this.gun ? smooth(this.set / 0.3) * (this.crouch || this.stand?.ln ? 1 : 0) : 0; m.look.yaw = this.vy; m.look.pitch = this.up > 0.4 ? -this.vp * 0.6 : clamp(-this.vp, -0.3, 0.5) * 0.7; m.limp = this.limp; m.hurtArm = this.hurt?.armR > 0 ? 'armR' : this.hurt?.armL > 0 ? 'armL' : null; m.do.belly = this.yielded || this.act || G?.busy || this.up > 0.1 && !(this.reel > 0) ? 0 : this.side ? this.gun && !(this.clutch > 0) ? 0.6 : 1 : 0; m.do.pick = this.act?.k === 'pick' ? 1 : 0; if (this.act?.k === 'pick') m.pickAt = this.act.at; m.puff = this.wind < 0.35;
    const a = this.act, q = G?.act; m.act = a && (a.k === 'draw' || a.k === 'away') ? { k: a.k, u: clamp(a.t / a.dur, 0, 1) } : G?.busy ? { k: q?.k || 'open', u: q ? clamp(q.t / q.dur, 0, 1) : 1, w: this.loadW = ease(this.loadW || 0, 1, dt, 14) } : null; if (!G?.busy && this.loadW) this.loadW = ease(this.loadW, 0, dt, 14); m.side = 1; if (G?.busy && this.speed < 0.6) m.twist = 0; this.body.pose(dt, m);
  }
  lying(dt, h) { this.vx = this.vz = this.tvx = this.tvz = 0; this.vy = wrap(this.vy + (h.dyaw || 0)); this.vp = clamp(this.vp + (h.dpitch || 0), -0.8, 0.8); this.dress(dt); this.x = this.P[0]; this.z = this.P[2]; }
}
/** comes back as a heavy thing does: quickly at first, a breath too far, then still */
const back = s => s <= 0 ? 1 : s >= 1.6 ? 0 : Math.exp(-3.2 * s) * (Math.cos(2.1 * s) + 0.35 * Math.sin(2.1 * s));
export { back, STANDS };
