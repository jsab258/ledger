// A man at the wheel. He gets a line to drive and a pace, sees what stands near him, and works the same pad as the player: stick, gas, brake, handbrake.
// Nothing else reaches the car. How well he does it is a row of SKILL.
import { MPH, G, clamp, smooth, wrap, hyp, boxGap, Luck } from './small.js';
import { Path } from './roads.js';
const { abs, min, max, sin, cos, atan, atan2, sqrt, sign, PI } = Math;

/** side: how hard he takes a bend (g). stop: how hard he plans to brake (m/s2). late: seconds from seeing to doing. hand: how fast his thumb goes (whole stick a second). far: how far ahead he aims (m, and seconds of travel).
 *  shaky: how unsteady. room: what he likes to keep between him and things (m). over: how much he turns too much and too late. eye: how often he looks for a way past (s). turn: how briskly he works her round (m/s) */
export const SKILL = {
  constable: { side: .49, stop: 4.9, late: .18, hand: 3.6, far: [3.2, .58], shaky: .035, room: .4, over: 0, eye: .1, top: 46, turn: 2.6 },
  steady: { side: .3, stop: 3.4, late: .2, hand: 3.0, far: [3.4, .62], shaky: .02, room: .55, over: 0, eye: .1, top: 34 },
  quick: { side: .56, stop: 5.6, late: .12, hand: 4.6, far: [3.0, .54], shaky: .02, room: .3, over: 0, eye: .07, top: 60 },
  wild: { side: .74, stop: 6.6, late: .16, hand: 5.0, far: [2.8, .44], shaky: .06, room: .05, over: .15, eye: .1, top: 70 },
  novice: { side: .62, stop: 5.4, late: .34, hand: 6.0, far: [3.4, .32], shaky: .10, room: .15, over: .55, eye: .22, top: 45 }
};
const DISCS = [1.42, 0, -1.5], DISC = .93, BASE = 2.58; // the car as three round things in a row; metres between its axles
const SHUNT = { R: 4.2, step: 1.5, most: 2600, pace: 1.9 };

export class Driver {
  /** H: handling.json; skill: a name of SKILL; seed for his unsteadiness */
  constructor(H, skill = 'constable', seed = 1) { this.H = H; this.K = SKILL[skill]; this.luck = new Luck(seed); this.path = null; this.pad = { steer: 0, throttle: 0, brake: 0, handbrake: 0 }; this.L = []; this.s = { skill, i: 0, off: 0, now: 0, eyeT: 0, aim: 0, gas: 0, brk: 0, hand: 0, back: false, stuckT: 0, stucks: 0, freed: 0, wob: 0, wobTo: 0, wobT: 0, shunt: null, seg: 0, segT: 0, tries: 0, holdT: 0, vWant: 0, hit: null, why: '', done: false, restT: 0 }; }
  save() { return { s: JSON.parse(JSON.stringify(this.s)), luck: this.luck.s, path: this.path?.save() ?? null, pad: { ...this.pad }, lat: this.lat ?? null, head: this.head ?? null }; }
  load(o) { this.s = JSON.parse(JSON.stringify(o.s)); this.K = SKILL[this.s.skill]; this.luck.s = o.luck; this.path = o.path ? Path.load(o.path) : null; this.pad = { ...o.pad }; this.lat = o.lat ?? undefined; this.head = o.head ?? undefined; }

  /** a new line. He keeps what he was doing with his hands */
  take(path, car) { const S = this.s, old = this.path ? this.path.find(car.x, car.z, S.i, {}).lat : null; this.path = path; const f = path.find(car.x, car.z, -1, {}); S.i = f.i; S.done = false; S.now = old === null ? f.lat : clamp(S.now + f.lat - old, f.lat - 3, f.lat + 3); const e = abs(wrap(car.yaw - atan2(path.hx[f.i], path.hz[f.i]))); if (S.shunt && (S.anew || S.turning) && e < (S.anew ? .9 : .45) && f.d < 5) { S.shunt = null; S.freed = .5; S.off = S.now = f.lat; S.eyeT = 0; } S.anew = false; } // the working round was for the old way, and she points along the new one already: off he goes

  /**
   * Think: 20 times a second or so. want = { v: pace he would like (m/s), pref: metres left (+) of the line he would like, stop: metres along the line where he wants to stand, or null,
   * wide: may he use the pavement if need be, press: how much of his skill he uses (1 = all), touch: the thing he may come close to }.
   * things = what he sees near him: [{ x, z, yaw, front, rear, half, vx, vz, kind: 'car' | 'man' , id }], solid(x, z, r) = the walls and posts within r.
   */
  think(dt, car, want, things, solid) {
    const S = this.s, K = this.K, P = this.path; if (!P) { S.vWant = 0; S.why = 'no line'; return; }
    this.car = car; this.want = want; this.things = things; const v = car.speed, av = abs(v), press = want.press ?? 1; const f = P.find(car.x, car.z, S.i, this.f ??= {}); S.i = f.i; const i = f.i; this.lat = f.lat; const head = this.head = wrap(car.yaw - atan2(P.hx[i], P.hz[i]));
    this.walls = solid(car.x, car.z, min(34, 12 + av * 2)).filter(o => !o.down && o.only !== 'foot' && !((o.h ?? 9) < .3)); if (this.walls.length > 60) { for (const w of this.walls) w.dd = hyp(w.x - car.x, w.z - car.z) - (w.rad || w.r || 0); this.walls.sort((a, b) => a.dd - b.dd); this.walls.length = 60; }
    // his unsteadiness: a slow drift of the thumb
    S.wobT -= dt; if (S.wobT <= 0) { S.wobT = this.luck.between(.3, 1.1); S.wobTo = this.luck.bell() * K.shaky; } S.wob += (S.wobTo - S.wob) * min(1, dt * 3);
    if (want.halt) { S.gas = 0; S.brk = av > .4 ? .6 : 0; S.hand = av < .8 ? 1 : 0; S.back = false; S.vWant = 0; S.why = 'waits for his mate'; S.stuckT = S.restT = 0; return; }
    if (want.swing !== undefined) { /* full lock until she points that way, then stands */ const e = wrap(want.swing - car.yaw); S.shunt = null; S.hit = null; S.back = false; S.stuckT = S.restT = 0; S.why = 'swings across'; if (abs(e) < .16 || S.done) { S.aim = 0; S.gas = 0; S.brk = 1; S.hand = av < 1 ? 1 : 0; S.vWant = 0; if (av < .25) S.done = true; return; } S.aim = e > 0 ? -1 : 1; S.vWant = want.v; const q = want.v - v; S.hand = 0; S.gas = q > 0 ? clamp(.25 + q * .3, 0, .8) : 0; S.brk = q < -.6 ? clamp(-q * .3, 0, 1) : 0; return; }
    if (want.roll !== undefined) { /* stands across the road and moves a yard forwards or back to close the gap he makes for */ const g = want.roll, q = clamp(g * 2.2, -3.4, 3.4), e = q - v; S.shunt = null; S.hit = null; S.aim = 0; S.hand = abs(g) < .25 && av < .5 ? 1 : 0; S.back = q < -.3; S.vWant = q; S.why = 'closes the gap'; S.stuckT = S.restT = 0; if (S.hand || abs(g) < .25) { S.gas = 0; S.brk = av > .3 ? .5 : 0; if (v < -.3) { S.brk = 0; S.gas = .3; } } else if (g > 0) { S.brk = v < -.3 ? 0 : e < -.6 ? .4 : 0; S.gas = e > 0 ? clamp(.3 + e * .3, 0, .9) : 0; } else { S.gas = 0; S.brk = v > .3 ? .8 : clamp(.3 - e * .3, 0, .9); } return; }
    if (want.v < .01 && av < .08 && !S.shunt) { S.gas = 0; S.brk = .5; S.hand = 1; S.back = false; S.vWant = 0; S.why = 'stands'; S.hit = null; S.stuckT = S.restT = 0; S.aim *= .9; if (want.stop != null && want.stop - i < 1.5) S.done = true; return; } // he stands and is meant to stand: nothing to look for
    if (S.shunt) return this.shunting(dt, car);
    // the way goes back where he came from: he brakes in his lane first, straight on, and turns round when she is slow
    if (abs(head) > 2.1 && av >= 3 && v > 0) { S.hit = null; S.gas = 0; S.hand = 0; S.back = false; S.brk = clamp(.35 + av * .025, 0, .8); S.aim = clamp(wrap(head - PI) * 1.1, -.5, .5); S.vWant = 0; S.why = 'turns back'; S.stuckT = S.restT = 0; S.off = S.now = f.lat; return; }
    // turned the wrong way, or far from his line: he has to work her round first
    if (av < 3 && (abs(head) > 1.35 || f.d > 7) && S.freed <= 0) { if (this.plan(car)) { S.turning = true; return this.shunting(dt, car); } S.freed = 1.5; } S.freed -= dt;
    // which side of the line he takes: looked at anew every tenth of a second or so
    S.eyeT -= dt; if (S.eyeT <= 0) { S.eyeT = K.eye; this.choose(car, want); }
    const j = this.j = this.ahead(i, K.far[0] + K.far[1] * av), side1 = this.drift(av) * dt; S.now += clamp(S.off - S.now, -side1, side1); if (abs(S.now - f.lat) > 3) S.now = f.lat + clamp(S.now - f.lat, -3, 3); const steer = this.aimAt(car, j, S.now, v);
    // pace: the bend ahead, what stands in the way, where he wants to stop
    let vt = min(want.v, K.top * MPH), why = 'pace', need = 0; const side = K.side * press * G, stop = K.stop * (.6 + .4 * press); const lag = av * K.late;
    for (let d = 0; d < 4 + av * av / (2 * stop) + 12 && i + d < P.n; d += 2) { const k = abs(this.bend(i + d)); if (k > .008) { const e = min(1, max(0, d - lag)), m = side * (P.w[min(P.n - 1, i + d + 7)] < 2.7 ? .6 : 1) / k, q = sqrt(m + 2 * stop * max(0, d - lag) * e), n = (v * v - m) / (2 * max(1.5, d - lag * .5)); if (q < vt) { vt = q; why = 'bend'; } if (n > need) need = n; } }
    const end = (P.n - 1 - i), to = want.stop == null ? null : want.stop - i; if (to != null) { const q = to < .5 ? 0 : sqrt(2 * min(stop, 3.4) * max(0, to - .4)); if (q < vt) { vt = q; why = 'stop'; } if (to < 1.5 && av < .6) S.done = true; } else if (end < av * 2 + 6) { const q = sqrt(2 * stop * max(0, end - 1)) + .5; if (q < vt) { vt = q; why = 'end'; } }
    if (S.hit) { const h = S.hit, gap = max(0, h.d - (h.man ? 2.6 : want.near ?? 1.6)), q = max(0, h.v) + sqrt(2 * (h.man ? 6.2 : stop) * max(0, gap - lag * .5)); if (q < vt) { vt = q; why = h.man ? 'somebody' : 'in the way'; } if (gap <= 0 && h.v < .5) { vt = min(vt, 0); } const n = (v * v - max(0, h.v) ** 2) / (2 * max(.8, gap)); if (n > 2.4) { need = max(need, n); } }
    if (K.room > .1 && S.gap < .9) { const q = 8 + 15 * max(0, S.gap); if (q < vt) { vt = q; why = 'tight'; } } if (abs(this.lat - S.now) > 1.8 && av > 6) vt = min(vt, av * .9); if (abs(head) > .7) vt = min(vt, 6); // off his line: he collects her first
    S.vWant = vt; S.why = why; S.aim = clamp(steer + S.wob * (.5 + min(1, av / 12)), -1, 1);
    if (K.over) S.aim = clamp(S.aim * (1 + K.over * smooth(.15, .6, abs(S.aim))) , -1, 1);
    const err = vt - v; S.hand = 0; S.back = false;
    if (vt < .3 && av < .8) { S.gas = 0; S.brk = .5; if (av < .1) S.hand = 1; }
    else if (err > -.4) { S.gas = clamp(v / (72 * MPH) + .12 + err * (.16 + .2 * press), 0, press > .8 ? 1 : .62); S.brk = 0; if (err < 0) S.gas *= .6; }
    else { S.gas = 0; S.brk = err < -1.0 ? clamp((-err - .6) * .26, .08, 1) : 0; }
    if (need > min(stop * .72, 3) && v > 2) { S.gas = 0; S.brk = max(S.brk, clamp(Math.pow(need / 6.7, .85), 0, 1)); } // the bend is near: he brakes as hard as it takes, not only as hard as he is too fast now
    // stuck: he has his foot down and nothing happens
    const wants = vt > 1.2 && why !== 'somebody', still = av < .45; S.stuckT = wants && still ? S.stuckT + dt : max(0, S.stuckT - dt * 3); S.restT = still && !wants && (why === 'in the way') ? S.restT + dt : max(0, S.restT - dt * 2);
    S.manT = still && why === 'somebody' && want.v > 1.2 ? (S.manT || 0) + dt : 0; if (S.manT > 1.6) { S.manT = 0; if (!this.plan(car)) this.backOff(car); return; } // somebody stands before the bonnet and does not move: a yard back and round him
    if (S.stuckT > .8 || S.restT > (S.hit && !S.hit.man && S.hit.id === null ? .5 : want.patience ?? 2.4)) { S.stuckT = S.restT = 0; S.stucks++; if (!this.plan(car)) this.backOff(car); }
  }
  /** how fast he moves over to another line (m/s): a lane in a second and a half, not a jerk */
  drift(v) { return 1.1 + .07 * min(v, 20); }
  bend(i) { const P = this.path, a = max(0, i - 1), b = min(P.n - 1, i + 1); return (P.k[a] + P.k[min(P.n - 1, max(0, i))] + P.k[b]) / 3; }
  ahead(i, d) { return min(this.path.n - 1, i + max(2, Math.round(d))); }
  /** where the point j of his line lies, `off` metres left of it */
  spot(j, off, o) { const P = this.path; o.x = P.x[j] + P.hz[j] * off; o.z = P.z[j] - P.hx[j] * off; return o; }
  /** the stick that takes her to that point */
  aimAt(car, j, off, v) { const t = this.spot(j, off, this.t ??= {}), dx = t.x - car.x, dz = t.z - car.z, d = max(1.5, hyp(dx, dz)), a = wrap(atan2(dx, dz) - car.yaw), k = 2 * sin(clamp(a, -1.5, 1.5)) / d; return this.stick(car, -k, abs(v)); }
  /** how far the stick must go for a bend k (1/radius, + = right) at this speed: the inverse of car.lock */
  stick(car, k, v) { const deg = abs(atan(k * BASE)) * 180 / PI * (1.06 + .0011 * v * v); let a = 0, b = 1; const mph = v / MPH; if (car.lock(1, mph) <= deg) return sign(k); for (let n = 0; n < 7; n++) { const m = (a + b) / 2; if (car.lock(m, mph) < deg) a = m; else b = m; } return sign(k) * (a + b) / 2; }

  // ------------------------------------------------------------ which side
  /** he looks at a handful of ways to go on, a little more left or right, runs each through his head for two and a half seconds and takes the best */
  choose(car, want) {
    const S = this.s, P = this.path, K = this.K, v = max(2.5, car.speed), pref = want.pref ?? 0, i = S.i, half = P.w[i], c = P.c[i], list = [S.off, pref, 0]; for (const d of [.7, 1.4, 2.2, 3.1, 4.2]) list.push(pref + d, pref - d);
    let best = null, bc = 1e9; const near = this.close(car, v * 2.6 + 6), all = this.walls, far = v * 2.55 + 5.5, sn = sin(car.yaw), cs = cos(car.yaw); this.walls = all.filter(w => { const r = w.rad ?? w.r, dx = w.x - car.x, dz = w.z - car.z; return dx * dx + dz * dz < (far + r) * (far + r) && dx * sn + dz * cs > -3.8 - r; }); /* only what he can reach in two and a half seconds and does not lie behind him */ try {
    if (abs(S.off - pref) < .3 && abs(c + S.off) <= half - (half > 2.6 ? .5 : 0)) { const r = this.run(car, S.off, v, near, this.r ??= {}); if (r.d > 1e8 && r.gap > K.room && r.men > 1.2) { S.off += (pref - S.off) * .5; S.hit = null; S.cost = 0; S.gap = r.gap; return; } } // the way he is going is clear: no need to look for another
    for (const off of list) {
      const road = c + off, out = max(0, abs(road) - (half - 1.0)); if (out > (want.wide ? 2.6 : .5) && half > 2.6) continue; if (half <= 2.6 && abs(off) > max(.6, half - .9)) continue;
      const r = this.run(car, off, v, near, this.r ??= {}); let cost = abs(off - pref) * .6 + abs(off - S.off) * (S.hit ? .9 : .32) + out * (want.wide ? 2.2 : 6); if (r.d < 1e8) cost += (r.man ? 50 : 26) + 46 * max(0, 1 - r.d / (v * 2.4)); if (r.gap < K.room) cost += (K.room - r.gap) * 15; if (r.men < 1.2) cost += (1.2 - r.men) * 14; if (want.hug && off > pref) cost += .2;
      if (cost < bc) { bc = cost; best = { off, d: r.d, v: r.v, man: r.man, id: r.id, gap: r.gap }; }
    }
    if (!best) best = { off: clamp(0, -9, 9), d: 1e9, v: 0 }; S.off = best.off; S.hit = best.d < 1e8 ? { d: best.d, v: best.v, man: !!best.man, id: best.id ?? null } : null; S.cost = bc; S.gap = best.gap ?? 9; } finally { this.walls = all; }
  }
  /** what is near enough to matter */
  close(car, r) { const out = this.nr ??= []; out.length = 0; for (const o of this.things) if (hyp(o.x - car.x, o.z - car.z) < r + 3) out.push(o); return out; }
  /** drives on in his head along his line, `off` beside it. r.d: metres until she touches something (1e9: nothing), r.v: how fast that goes away from him, r.gap: least room on the way, r.men: least room to a person */
  run(car, off, v, near, r) {
    const P = this.path, K = this.K, h = .17, D = this.disc ??= {}, t = this.t2 ??= {}; let x = car.x, z = car.z, yaw = car.yaw, i = this.s.i, gone = 0, at = this.s.now; const mv = this.drift(v) * h; r.d = 1e9; r.v = 0; r.gap = 9; r.men = 9; r.man = false; r.id = null; const act = this.want?.touch;
    for (let n = 1; n <= 15; n++) {
      const j = this.ahead(i, K.far[0] + K.far[1] * v); at += clamp(off - at, -mv, mv); this.spot(j, at, t); const dx = t.x - x, dz = t.z - z, d = max(1.5, hyp(dx, dz)), k = clamp(2 * sin(clamp(wrap(atan2(dx, dz) - yaw), -1.4, 1.4)) / d, -.22, .22), st = v * h; yaw += k * st; x += sin(yaw) * st; z += cos(yaw) * st; gone += st; let bd = 1e18; for (let q = i; q < min(P.n, i + 9); q++) { const e = (P.x[q] - x) ** 2 + (P.z[q] - z) ** 2; if (e < bd) { bd = e; i = q; } } if (i >= P.n - 2) break;
      const s = sin(yaw), c = cos(yaw), T = n * h;
      for (let q = 0; q < 3; q++) { const px = x + s * DISCS[q], pz = z + c * DISCS[q];
        for (const w of this.walls) { const ax = px - w.x, az = pz - w.z, rr = (w.rad ?? w.r) + 2; if (ax * ax + az * az > rr * rr) continue; const g = wallGap(w, px, pz) - DISC; if (g < r.gap) r.gap = g; if (g < -.02) { r.d = max(0, gone - st); r.v = 0; return r; } }
        for (const o of near) { const ox = o.vx * T, oz = o.vz * T; if (o.kind === 'man') { const g = hyp(px - o.x - ox, pz - o.z - oz) - .3 - DISC, g0 = hyp(px - o.x, pz - o.z) - .3 - DISC, m = min(g, g0); if (m < r.men) r.men = m; if (m < .12) { r.d = max(0, gone - st); r.v = 0; r.man = true; r.id = o.id; return r; } }
          else { D.x = o.x + ox; D.z = o.z + oz; D.yaw = o.yaw; D.front = o.front; D.rear = o.rear; D.half = o.half; let g = boxGap(px, pz, D) - DISC; const vv = o.vx * o.vx + o.vz * o.vz; if (vv > .05 && o.id !== act) { const slow = vv < 14, cross = abs(o.vx * c - o.vz * s) > 2; if (slow || cross) { const q = slow ? 0 : min(T, .6); D.x = o.x + o.vx * q; D.z = o.z + o.vz * q; g = min(g, boxGap(px, pz, D) - DISC); } if (slow) g -= .35; } /* one that creeps may stop where it is, one that comes out of a side street may brake in the middle: he reckons with both */ const e = o.id === act ? g + .3 : g; if (e < r.gap) r.gap = e; if (e < -.02) { r.d = max(0, gone - st); r.v = o.vx * s + o.vz * c; r.id = o.id; return r; } } } }
    }
    return r;
  }

  // ------------------------------------------------------------ working her round: forwards, back, forwards
  /** looks for a few short moves, forwards and back on full lock, that bring her onto his line again. A search over places and headings, as a man does it with three looks over his shoulder */
  plan(car) {
    const P = this.path, S = this.s, i0 = max(0, S.i - 2), wallsAll = this.walls, near = this.close(car, 16), R = SHUNT.R, st = SHUNT.step, D = this.disc ??= {};
    const free = (x, z, yaw, m) => { const s = sin(yaw), c = cos(yaw); for (let q = 0; q < 3; q++) { const px = x + s * DISCS[q], pz = z + c * DISCS[q]; for (const w of wallsAll) if (wallGap(w, px, pz) < DISC + m) return false; for (const o of near) { if (o.kind === 'man') { if (hyp(px - o.x, pz - o.z) < DISC + .8) return false; } else { D.x = o.x; D.z = o.z; D.yaw = o.yaw; D.front = o.front; D.rear = o.rear; D.half = o.half; if (boxGap(px, pz, D) < DISC + m) return false; } } } return true; };
    const ok = (x, z, yaw) => { let b = 1e18, k = 0; for (let j = i0; j < min(P.n, i0 + 26); j++) { const d = (P.x[j] - x) ** 2 + (P.z[j] - z) ** 2; if (d < b) { b = d; k = j; } } const e = abs(wrap(yaw - atan2(P.hx[k], P.hz[k]))); this.q0 = sqrt(b); this.q1 = e; return this.q0 < max(1.6, P.w[k] - 1.4) && e < .5 && free(x + sin(yaw) * 3, z + cos(yaw) * 3, yaw, -.05); };
    const key = (x, z, yaw, g) => (Math.round((x - car.x) / .7) + 200) * 4e6 + (Math.round((z - car.z) / .7) + 200) * 4000 + ((Math.round(wrap(yaw) / .27) + 40) * 2 + (g > 0 ? 1 : 0));
    const seen = new Set(), open = [{ x: car.x, z: car.z, yaw: car.yaw, g: 0, f: 0, dir: 0, from: null, k: 0 }]; let end = null, n = 0; const push = q => { let i = open.length; open.push(q); while (i > 0) { const p = (i - 1) >> 1; if (open[p].f <= q.f) break; open[i] = open[p]; i = p; } open[i] = q; }, pop = () => { const top = open[0], q = open.pop(); if (open.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= open.length) break; if (c + 1 < open.length && open[c + 1].f < open[c].f) c++; if (open[c].f >= q.f) break; open[i] = open[c]; i = c; } open[i] = q; } return top; };
    const tight = !free(car.x, car.z, car.yaw, .02); // she is touching something already: the first moves may too
    while (open.length && n++ < SHUNT.most) {
      const q = pop(), kk = key(q.x, q.z, q.yaw, q.dir); if (seen.has(kk)) continue; seen.add(kk); if (q.from && ok(q.x, q.z, q.yaw)) { end = q; break; }
      for (const dir of [1, -1]) for (const k of [0, 1, -1]) { const m = st, a = k * dir * m / R, y = q.yaw + a / 2, x = q.x + sin(y) * m * dir, z = q.z + cos(y) * m * dir, yaw = q.yaw + a; if (seen.has(key(x, z, yaw, dir))) continue; const first = tight && (!q.from || !q.from.from); if (!free(x, z, yaw, first ? -.3 : .06)) continue; ok(x, z, yaw); const g = q.g + m * (dir < 0 ? 1.35 : 1) + (q.dir && dir !== q.dir ? 3.2 : 0) + (k ? .1 : 0); push({ x, z, yaw, g, f: g + this.q0 * .7 + this.q1 * R * .9, dir, k, from: q }); }
    }
    this.nn = n; if (!end) return false; const seq = []; for (let q = end; q.from; q = q.from) seq.push(q); seq.reverse(); const segs = []; for (const q of seq) { const l = segs[segs.length - 1]; if (!l || l.dir !== q.dir) segs.push({ dir: q.dir, pts: [[q.from.x, q.from.z], [q.x, q.z]], k: [q.k] }); else { l.pts.push([q.x, q.z]); l.k.push(q.k); } }
    S.shunt = segs; S.seg = 0; S.segT = 0; S.at = 0; S.went = 0; S.turning = false; S.moves = (S.moves || 0) + segs.length; return true;
  }
  /** backwards along these points, as far as they go: out of a lane in which somebody comes the other way */
  backOut(pts) { const S = this.s; S.shunt = [{ dir: -1, pts, k: pts.map(() => 0) }]; S.seg = 0; S.segT = 0; S.at = 0; S.went = 0; S.turning = true; }
  /** no way found: straight back a little, or forwards if something stands behind */
  backOff(car) { const S = this.s, s = sin(car.yaw), c = cos(car.yaw), dir = S.tries++ % 3 === 2 ? 1 : -1, l = 2 + this.luck.next() * 2.5; const pts = []; for (let d = 0; d <= l; d += .8) pts.push([car.x + s * d * dir, car.z + c * d * dir]); S.shunt = [{ dir, pts, k: pts.map(() => 0), blind: true }]; S.seg = 0; S.segT = 0; S.at = 0; S.went = 0; S.turning = false; }
  shunting(dt, car) {
    const S = this.s, K = this.K, g = S.shunt[S.seg]; S.segT += dt; const v = car.speed, av = abs(v), s = sin(car.yaw), c = cos(car.yaw), last = g.pts[g.pts.length - 1];
    // how far along this move
    let b = 1e18, k = S.at; for (let j = S.at; j < g.pts.length; j++) { const d = (g.pts[j][0] - car.x) ** 2 + (g.pts[j][1] - car.z) ** 2; if (d < b) { b = d; k = j; } } S.at = k; const left = ((last[0] - car.x) * s + (last[1] - car.z) * c) * g.dir, going = v * g.dir > .3;
    S.stuckT = !going && S.segT > .9 && av < .25 ? S.stuckT + dt : 0; S.went += av * dt; const over = left < .25 || S.segT > max(7, g.pts.length * .9) || S.went > (g.pts.length - 1) * SHUNT.step + .8;
    if (over || S.stuckT > .7) { const bumped = S.stuckT > .7; S.stuckT = 0; S.seg++; S.segT = 0; S.at = 0; S.went = 0; if (bumped && S.seg < S.shunt.length) { S.shunt = null; S.tries++; if (S.tries > 6 || !this.plan(car)) this.backOff(car); return; } if (S.seg >= S.shunt.length) { S.shunt = null; S.freed = .8; S.off = S.now = this.lat ?? 0; S.eyeT = 0; if (!bumped) S.tries = 0; S.aim = 0; return; } }
    const q = S.shunt[S.seg], dir = q.dir, pts = q.pts, j = min(pts.length - 1, S.at + 2), tx = pts[j][0] - car.x, tz = pts[j][1] - car.z, d2 = max(1, tx * tx + tz * tz), lat = tx * c - tz * s, meant = (q.k[min(q.k.length - 1, S.at)] || 0) / SHUNT.R;
    // wheels to the left turn her round a point on her left, forwards and backwards alike: one sum for both
    S.aim = q.blind ? 0 : clamp(this.stick(car, -(.5 * 2 * lat / d2 + .5 * meant), av) * 1.05, -1, 1); const pace = g.pts.length > 9 ? 4 : K.turn ?? SHUNT.pace; S.vWant = pace * dir; S.why = 'shunt'; S.hit = null;
    const people = this.things.some(o => o.kind === 'man' && ((o.x - car.x) * s + (o.z - car.z) * c) * dir > 0 && hyp(o.x - car.x, o.z - car.z) < 4.4 && abs((o.x - car.x) * c - (o.z - car.z) * s) < 1.5); S.hand = 0;
    if (people) { S.gas = 0; S.brk = 0; S.hand = 1; S.segT -= dt; S.stuckT = 0; return; } // somebody stands there: he waits
    const e = pace - v * dir, pull = clamp(.2 + e * .3, 0, .75); S.back = dir < 0; if (dir > 0) { S.gas = pull; S.brk = 0; } else { S.gas = 0; S.brk = v > .3 ? .6 : pull; }
  }

  /** every step of the game: his thumbs move towards what he has decided, no faster than thumbs do */
  step(dt) { const S = this.s, K = this.K, p = this.pad, go = (x, to, r) => x + clamp(to - x, -r * dt, r * dt); p.steer = go(p.steer, S.aim, K.hand * (abs(S.aim) < abs(p.steer) ? 1.6 : 1)); p.throttle = go(p.throttle, S.gas, S.gas > p.throttle ? 4 : 9); p.brake = go(p.brake, S.brk, S.brk > p.brake ? 6 : 10); p.handbrake = S.hand; return p; }
}
/** metres from a point to a wall or post of collide.js (below 0: inside) */
export function wallGap(w, x, z) { const dx = x - w.x, dz = z - w.z; if (w.kind === 'post') return hyp(dx, dz) - w.r; const u = abs(dx * w.c - dz * w.s) - w.hx, v = abs(dx * w.s + dz * w.c) - w.hz; return u <= 0 && v <= 0 ? max(u, v) : hyp(max(u, 0), max(v, 0)); }
