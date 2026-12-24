// One police car's crew: what they know, what they make of it, where they drive. They know the streets, what they themselves saw or heard, and what the radio says. Nothing else is handed in.
// The place of Frank reaches this file only through `saw(look)`, `heard(noise)` and `told(message)`; think() uses what those left behind.
import { MPH, clamp, wrap, hyp, smooth, Luck } from './small.js';
import { lineOf, Path } from './roads.js';
import { Driver } from './hands.js';
import * as Guess from './guess.js';
import * as Posts from './posts.js';
import { pack, open } from './keep.js';
const { abs, min, max, sin, cos, atan2, sign } = Math;

export class Crew {
  /** known: { net, R (rules), luck, solid(x, z, r), beat: [[x, z, secs]], now() } */
  constructor(car, H, known, seed) { this.car = car; this.K = Object.create(known); this.K.luck = new Luck(seed * 7 + 3); /* each crew guesses for itself */ this.drv = new Driver(H, 'constable', seed); this.n = car.n; this.s = this.blank(); }
  blank() { return { role: 'off', tactic: '', t: 0, tacT: 0, q: [], last: null, seenT: 99, own: null, fix: null, trail: [], guess: null, goal: null, goalT: 0, planT: 0, beat: this.n * 3, gaze: 0, plateT: 0, plate: 0, faceT: 0, face: false, followed: 0, legs: null, passT: 0, blockV: 0, still: 0, strikeT: 0, post: 0, slot: 0, tries: 0, dirT: 0, off: 0, holdFor: 0 }; }
  save() { return { luck: this.K.luck.s, s: pack(this.s), drv: this.drv.save(), car: this.car.save() }; }
  load(o) { this.K.luck.s = o.luck; this.s = open(o.s); this.drv.load(o.drv); this.car.load(o.car); }
  role(r) { const s = this.s; if (s.role === r) return; s.role = r; this.drv.s.anew = true; s.t = 0; s.planT = 0; s.tactic = ''; s.tacT = 0; s.goal = null; s.legs = null; s.part = null; this.drv.s.done = false; }
  tactic(a) { const s = this.s; if (s.tactic !== a) { this.drv.s.anew = true; s.tactic = a; s.tacT = 0; s.planT = 0; s.blockV = 0; } }

  // ------------------------------------------------------------ what comes in
  /** they made him out. It takes them a moment to do something with it */
  saw(p, now) { this.s.q.push({ at: now + this.K.R.sight.late, how: 'saw', x: p.x, z: p.z, yaw: p.yaw, vx: p.vx, vz: p.vz, d: p.d, man: p.man, lamps: p.lamps, t: now }); }
  heard(p, now) { this.s.q.push({ at: now + .5, how: 'heard', x: p.x, z: p.z, yaw: 0, vx: 0, vz: 0, wide: p.wide, t: now }); }
  /** over the radio, or shouted by somebody on the pavement: { x, z, vx, vz, wide, t } */
  told(p, now, how = 'radio') { this.s.q.push({ at: now, how, x: p.x, z: p.z, yaw: p.yaw || 0, vx: p.vx || 0, vz: p.vz || 0, wide: p.wide ?? 12, t: p.t ?? now, man: p.man }); }
  take(now) {
    const s = this.s; for (let i = 0; i < s.q.length;) { if (s.q[i].at > now) { i++; continue; } /* a message still on its way does not close their eyes */ const p = s.q.splice(i, 1)[0];
      if (p.how === 'saw') { s.last = p; s.seenT = now - p.t; s.fix = p; s.guess = null; const l = s.trail[s.trail.length - 1]; if (!l || hyp(l[0] - p.x, l[1] - p.z) > 1.4) { s.trail.push([+p.x.toFixed(2), +p.z.toFixed(2)]); if (s.trail.length > 60) s.trail.shift(); } }
      else if (!s.fix || p.t > s.fix.t + .3 && (p.how !== 'heard' || s.seenT > 1.5)) { s.fix = p; s.guess = Guess.begin(this.K.net, p, p.wide ?? 12, this.K.luck, this.K.R.search.guesses, !!p.man); const lag = now - p.t; if (lag > .3) Guess.roll(this.K.net, s.guess, lag, this.K.luck); s.goal = null; s.goalT = 0; if (p.ahead) this.K.heardOf(this, p); } }
  }

  // ------------------------------------------------------------ roads
  place() { const c = this.car.car, o = this.K.net.near(c.x, c.z, {}); o.dir = sin(c.yaw) * o.hx + cos(c.yaw) * o.hz >= 0 ? 1 : -1; return o; }
  /** a line from here to there (and `on` metres further). to: { x, z, e, s, dir } */
  drive(to, { lane = 1, cut = 14, on = 0, turn = 9, tail = null, cost = null } = {}) {
    const net = this.K.net, A = this.place(), B = to.e === undefined ? net.near(to.x, to.z, {}) : to, q = this.s.shut, shut = q && this.K.now() - q.t < 120 ? q : null, from = { e: A.e, s: A.s, dir: A.dir }, goal = { e: B.e, s: B.s, dir: to.dir || 0 }, full = this.lanesTaken(A.e), dear = full.size ? e => full.has(e.i) ? 9 : 1 : cost, r = net.route(from, goal, { turn, cost: dear, shut }) || (shut ? net.route(from, goal, { turn, cost: dear }) : null); if (!r) return null; if (!tail && this.goesOn(r)) return this.drv.path; if (on) this.onward(r, on, to.dir); const p = lineOf(net, r, { lane, cut, tail }); if (p.n < 3) return null; this.drv.take(p, this.car.car); this.s.legs = r.map(l => [l.e, l.dir]); return p;
  }
  /** lanes one car wide in which the other panda is (it has said so): two cars do not pass each other there */
  lanesTaken(mine) { const net = this.K.net, L = new Set(); for (const o of this.K.mates(this, true)) { const e = net.near(o.x, o.z, {}).e; if (net.edges[e].narrow && e !== mine) L.add(e); } return L; }
  /** nose to nose with the other panda in a lane: the second car backs out of it to the corner it came from */
  noseToNose(dt) {
    const s = this.s, D = this.drv, S = D.s, id = S.hit?.id; s.noseT = this.n > 0 && String(id).startsWith('police') && abs(this.car.v) < .8 && !(S.shunt && S.shunt[0].pts.length > 9) ? (s.noseT || 0) + dt : max(0, (s.noseT || 0) - dt * .5); if (s.noseT < 1.2) return; const net = this.K.net, A = this.place(), e = net.edges[A.e]; if (!e.narrow) { s.noseT = 0; return; } s.noseT = 0;
    const c = this.car.car, back = -A.dir, L = back > 0 ? e.len - A.s : A.s, pts = [[c.x, c.z]], o = {}; for (let d = 1.5; d < L + 7; d += 1.5) { net.at(A.e, clamp(A.s + back * d, 0, e.len), o); const more = max(0, d - L); pts.push([o.x + o.hx * back * more, o.z + o.hz * back * more]); } if (pts.length > 3) { D.backOut(pts); s.shut = { e: A.e, s: A.s, t: this.K.now() }; }
  }
  /** the line he drives already leads there: he keeps it. A new one begun in the middle of a corner makes him stop and think */
  goesOn(r) { const s = this.s, D = this.drv, P = D.path, L = s.legs; if (!P || !L || D.s.anew || D.s.shunt || P.n - D.s.i < 45 || abs(D.lat ?? 9) > 2.5 || abs(D.head ?? 9) > .7) return false; let k = L.findIndex(l => l[0] === r[0].e && l[1] === r[0].dir); if (k < 0) return false; let far = 0; for (let j = 0; j < r.length; j++) { if (k + j >= L.length || L[k + j][0] !== r[j].e || L[k + j][1] !== r[j].dir) return false; far += abs(r[j].s1 - r[j].s0); } return far + 14 < P.n - D.s.i; }
  /** the way goes on: along the road and, at its end, whichever way is straightest */
  onward(r, m) { const net = this.K.net, s = this.s; for (let g = 0; g < 6 && m > 0; g++) { const l = r[r.length - 1], e = net.edges[l.e], left = l.dir > 0 ? e.len - l.s1 : l.s1, d = min(left, m); l.s1 += d * l.dir; m -= d; if (m <= .5) break; const shut = s.shut && this.K.now() - s.shut.t < 120 ? s.shut.e : -1, X = net.exits(l.e, l.dir).filter(o => o.e !== shut); if (!X.length) break; const a = net.at(e, l.dir > 0 ? e.len : 0, {}); let best = null, bv = -9; for (const o of X) { const b = net.edges[o.e], q = net.at(b, o.dir > 0 ? 0 : b.len, {}), v = (q.hx * a.hx + q.hz * a.hz) * o.dir * l.dir - (b.yard ? 1.2 : b.dead ? .6 : 0) - (net.end(o.e, o.dir).end && s.role === 'patrol' ? 3 : 0); if (v > bv) { bv = v; best = { e: o.e, dir: o.dir, s0: o.dir > 0 ? 0 : b.len, s1: o.dir > 0 ? 0 : b.len }; } } r.push(best); } }

  // ------------------------------------------------------------ think
  /** 20 times a second. things: what stands near them (Frank's car among them only while they see it) */
  think(dt, things) {
    const s = this.s, now = this.K.now(), c = this.car.car; s.t += dt; s.tacT += dt; s.seenT += dt; s.planT -= dt; s.goalT -= dt; this.take(now); this.things = things; this.want = { v: 0, stop: null, pref: 0, wide: false, press: .8 };
    if (s.guess) { s.strikeT -= dt; if (s.strikeT <= 0) { s.strikeT = this.K.R.search.every; Guess.roll(this.K.net, s.guess, this.K.R.search.every, this.K.luck); } }
    if (s.driverOut) { this.want.halt = true; this.drv.think(dt, c, this.want, things, this.K.solid); return; } /* both are out: she stands */ const f = this['do_' + s.role]; if (f) f.call(this, dt, now); if (s.holdFor > 0) { s.holdFor -= dt; this.want.halt = true; } this.noseToNose(dt); this.drv.think(dt, c, this.want, things, this.K.solid); this.jammed(now, c);
    // where the one beside the driver looks
    const lead = s.fix && s.seenT < 4 && !['patrol', 'wait', 'off'].includes(s.role) ? wrap(atan2(s.fix.x - c.x, s.fix.z - c.z) - c.yaw) : (s.tactic === 'lie' ? 2.1 : 1.5) * sin(now * (s.role === 'search' ? 1.9 : .7) + this.n * 2); s.gaze += clamp(clamp(lead, -2.1, 2.1) - s.gaze, -3.2 * dt, 3.2 * dt);
  }
  /** three times stuck at one place: there is no getting through. He remembers it for two minutes and goes another way */
  jammed(now, c) {
    const s = this.s, n = this.drv.s.stucks; if (n === (s.jamN ?? 0)) return; s.jamN = n; if (s.tactic === 'pin' || s.role === 'stop' || s.role === 'off') return; const j = s.jam; if (j && hyp(j.x - c.x, j.z - c.z) < 12 && now - j.t < 40) { j.n++; j.t = now; } else s.jam = { x: c.x, z: c.z, t: now, n: 1 }; if (s.jam.n < 3) return;
    const A = this.place(), e = this.K.net.edges[A.e]; s.jam = null; s.shut = { e: A.e, s: clamp(A.s + A.dir * 3.5, .5, e.len - .5), t: now }; s.planT = 0; s.goal = null; s.goalT = 0; s.cut = null; if (s.tactic === 'cut') this.tactic('hunt'); if (this.drv.path) this.drv.path = null; this.drv.s.shunt = null;
  }
  do_off() { this.want.v = 0; }
  /** round the quarter, at the pace of the traffic, on the left */
  do_patrol() {
    const s = this.s, R = this.K.R, W = this.want, D = this.drv; W.v = R.pace.patrol; W.press = .6; if (s.post > 0) { s.post -= .05; W.v = 0; return; }
    if (!D.path || s.planT <= 0 && D.path.n - D.s.i < 40 || s.t < .1) { s.planT = 1; const B = this.K.beat; let p = B[s.beat % B.length]; const c = this.car.car; if (hyp(p[0] - c.x, p[1] - c.z) < 30) { if (p[2] && s.slot !== s.beat) { s.slot = s.beat; s.post = p[2]; } s.beat++; p = B[s.beat % B.length]; } this.drive({ x: p[0], z: p[1] }, { lane: 2.1, cut: 8, on: 60, turn: 300 }); }
  }
  /** behind him: near enough to see what he does, far enough to stop */
  tail(gapS, gapT, fast, far = 60) {
    const s = this.s, R = this.K.R, W = this.want, D = this.drv, f = s.fix; if (!f) return 1e9; const age = min(1.2, this.K.now() - f.t), vF = hyp(f.vx, f.vz), fx = f.x + f.vx * age, fz = f.z + f.vz * age, net = this.K.net;
    if (s.planT <= 0 || !D.path) { s.planT = .45; const B = net.near(fx, fz, {}), dir = vF > 1 ? (f.vx * B.hx + f.vz * B.hz >= 0 ? 1 : -1) : 0; let tail = null; if (B.off > 2.2 && s.trail.length > 2) { let k = s.trail.length - 1; while (k > 0 && net.near(s.trail[k][0], s.trail[k][1], {}).off > .5) k--; const q = net.near(s.trail[k][0], s.trail[k][1], {}); tail = s.trail.slice(k); B.e = q.e; B.s = q.s; } this.drive({ x: fx, z: fz, e: B.e, s: B.s, dir }, { lane: .7, cut: 16, on: tail ? 0 : far, tail }); }
    const P = D.path; if (!P) return 1e9; const q = P.find(fx, fz, -1, {}), gap = q.d < 12 ? q.i - D.s.i : hyp(fx - this.car.x, fz - this.car.z) * 1.4, want = gapS + gapT * vF; s.gap = gap; s.latF = q.lat;
    W.v = clamp(vF + clamp((gap - want) * .32, -5, 9), 0, fast); if (gap > 45) W.v = fast; W.near = 1.6; this.fileIn(f, W); return gap;
  }
  /** two pandas behind one car: the one that is nearer to him goes first, the other drops in behind it and not beside it */
  fileIn(f, W) { const c = this.car.car, S = sin(c.yaw), K = cos(c.yaw), mine = hyp(c.x - f.x, c.z - f.z); for (const o of this.things) if (String(o.id).startsWith('police')) { const dx = o.x - c.x, dz = o.z - c.z, on = dx * S + dz * K, its = hyp(o.x - f.x, o.z - f.z); if (on > -4 && on < 16 && abs(dx * K - dz * S) < 5 && (its < mine - .8 || its < mine + .8 && this.car.id > o.id)) W.v = min(W.v, max(0, hyp(o.vx, o.vz) + (on - 10) * .45)); } }
  /** has his eye on a car: gets near enough to read the plate, no lamp */
  do_look() { const g = this.tail(7, .6, this.K.R.pace.look + 3); this.want.press = .7; if (g > 900) this.want.v = this.K.R.pace.patrol; }
  /** lamp on, close behind him: he is to pull in */
  do_signal() { if (this.s.seenT > 1.6 && this.s.fix) return this.hunt(this.K.R.pace.near + 3, true); this.tail(6, .62, this.K.R.pace.chase); this.want.press = .8; }
  /** he has pulled in: stands behind him, a little further out */
  do_stop() {
    const s = this.s, f = s.fix, W = this.want, S = this.K.R.stop; W.press = .5; if (!f) return; if (s.planT <= 0 || !this.drv.path) { s.planT = 1.2; if (!s.parked) this.drive({ x: f.x, z: f.z }, { lane: 2.0, cut: 9, on: 6 }); } const P = this.drv.path; if (!P) return; const q = P.find(f.x, f.z, -1, {}); W.v = 7; W.stop = max(0, q.i - S.behind - 1.2); W.pref = clamp(q.lat - S.aside, -1.5, 1.5); s.parked = this.drv.s.done || abs(this.car.v) < .15 && q.i - this.drv.s.i < S.behind + 4;
  }
  do_wait() { this.want.v = 0; }
  /** let him go: slower, lamp out */
  do_drop() { const s = this.s, D = this.drv; this.want.v = max(this.K.R.danger.letGo * .6, 13 - s.t * 2); this.want.press = .5; if (!D.path || D.path.n - D.s.i < 25 && s.planT <= 0) { s.planT = 1; const A = this.place(); this.drive({ x: 0, z: 0, e: A.e, s: A.s, dir: A.dir }, { lane: 2.1, cut: 8, on: 70 }); } }

  // ---- after him
  do_chase(dt, now) {
    const s = this.s, R = this.K.R, C = R.chase, f = s.fix, W = this.want, c = this.car.car; W.press = 1; W.wide = true; if (!f) return this.do_search(dt, now);
    if (s.cut?.lie) { /* they lay in wait, and here he is. If he comes towards them, they turn across his way; else after him */ const g = s.cut, dx = c.x - f.x, dz = c.z - f.z, d = hyp(dx, dz), v = hyp(f.vx, f.vz), A = this.place(), on = this.K.net.edges[A.e]; s.cut = null; if (g.there && s.seenT < .6 && v > 3 && d > 14 + v && d < 120 && (dx * f.vx + dz * f.vz) / d / v > .8 && abs(c.speed) < 3) { const o = this.K.net.at(A.e, A.s, {}), left = (c.x - o.x) * Math.cos(c.yaw) - (c.z - o.z) * Math.sin(c.yaw) >= 0; s.cut = { i: -3, e: A.e, s: A.s, x: o.x, z: o.z, w: on.w, there: false, fine: true, swing: wrap(c.yaw + (left ? -1.15 : 1.15)), at: 0 }; this.tactic('cut'); this.drv.s.done = false; } }
    if (s.tactic === 'cut' && s.cut && s.seenT > 1.6) { if (s.tacT < 60 && this.cutOff()) return; s.cut = null; } if (s.seenT > 1.6 && !(f.how !== 'saw' && now - f.t < 1.2)) { this.tactic('hunt'); return this.hunt(R.pace.near + 3, true); }
    const vF = hyp(f.vx, f.vz), fresh = s.seenT < .6; if (f.man) return this.afoot(now, vF, fresh);
    if (s.tactic === 'cut' && s.cut) { if (s.tacT < 60 && this.cutOff()) return; s.cut = null; this.tactic('tail'); } if (fresh && this.meets(f, c)) return; if (['along', 'block', 'hem'].includes(s.tactic) && !(vF < 1.3 && fresh && s.still > .45 && !(s.baits > 1))) { s.still = vF < 1.3 && fresh ? s.still + dt : 0; s.followed = 0; return this.beside(dt, vF, fresh); } const gap = this.tail(C.gap[0] * (vF < 7 ? .75 : 1), C.gap[1], R.pace.chase); s.followed = fresh && gap < 26 ? s.followed + dt : max(0, s.followed - dt * 2);
    s.still = vF < 1.3 && fresh ? s.still + dt : 0; s.slowT = vF < 2.4 && fresh ? (s.slowT || 0) + dt : 0;
    if (s.still > .45 && gap < 20 && s.tactic !== 'pin') { if (s.baits > 1 && !s.driverOut && gap > 4 && this.roomBeside(1)) { this.tactic('along'); return; } /* twice he has let them come up and driven off again: this time they go in front of him first */ this.tactic('pin'); }
    if (s.tactic === 'pin') { if (vF > 2.2 || !fresh && s.seenT > 1.2) { this.tactic('tail'); if (vF > 2.2) s.baits = (s.baits || 0) + 1; } else return this.pin(); }
    this.tactic('tail'); s.passT -= dt; if (s.followed > (vF < 3.5 ? 1.5 : C.alongAfter) && s.passT <= 0 && vF > .9 && vF < C.alongMost && gap < 12 + vF && this.roomBeside(vF) && this.leads(f)) this.tactic('along'); else if (s.followed > 1.2 && s.passT <= 0 && vF > 1.3 && vF < C.alongMost && gap < 12 + vF && this.mateAhead(f, vF) && this.roomBeside(vF)) this.tactic('hem');
    if (vF <= 2.5 && gap < 12) W.near = 2.2; void c;
  }
  /**
   * After a man on his feet. A car is quicker than he is: past him, and stand where he is running to; there one of them gets out in front of him (chase.js, alongside) and the other keeps the car with him.
   * In a lane, or where there is no road beside him, close behind him, and one of them runs. s.mate: is one of them out already
   */
  afoot(now, vF, fresh) {
    const s = this.s, f = s.fix, W = this.want, D = this.drv, c = this.car.car, net = this.K.net, R = this.K.R, age = min(1.2, now - f.t), fx = f.x + f.vx * age, fz = f.z + f.vz * age, B = net.near(fx, fz, {}), e = net.edges[B.e], runs = vF > 2 && fresh, on = runs ? ((c.x - fx) * f.vx + (c.z - fz) * f.vz) / vF : 0, same = sin(c.yaw) * f.vx + cos(c.yaw) * f.vz > 0, d = hyp(fx - c.x, fz - c.z); this.tactic('near'); W.press = .9; W.near = 1.6; s.offRoad = B.off > 6.5 || e.yard; if (fresh && !s.mate && d < 30 && d > 3 && (fx - c.x) * sin(c.yaw) + (fz - c.z) * cos(c.yaw) < -1.5) { s.head = 0; W.v = 0; return; } /* he is behind them: before the car is turned round one of them is out and after him */
    if (s.head) { if (on < -2 || d > 24 || now - s.head > 7 || !runs && d > 14) s.head = 0; else { W.v = 0; return; } } if (!runs && d < 14 && fresh) { W.v = 0; return; }
    const pass = runs && !e.narrow && !s.offRoad, lead = 7 + vF * 1.15, meets = on > 2 && !same; if (runs && (on > lead || meets && on < 9 + vF * .9 + c.speed * c.speed / 9)) { s.head = now; W.v = 0; return; }
    if (s.planT <= 0 || !D.path) { s.planT = .6; const dir = runs && !meets ? (f.vx * B.hx + f.vz * B.hz >= 0 ? 1 : -1) : 0; this.drive({ x: fx, z: fz, e: B.e, s: B.s, dir }, { lane: 1, cut: 14, on: pass && !meets ? 45 : 8, turn: 6 }); } const P = D.path; if (!P) { W.v = 0; return; }
    const q = P.find(fx, fz, -1, {}), gap = q.d < 16 ? q.i - D.s.i : d * 1.3; W.v = min(R.pace.near, 5 + max(0, meets ? gap - 8 : pass ? gap + lead : gap - 5) * .5); W.wide = true;
    if (pass && !meets) { if (q.d < 16) W.stop = min(P.n - 1, q.i + lead + 2); if (abs(q.lat) < 2.5 && gap > -4 && gap < 26) W.pref = q.lat + (q.lat >= 0 ? -2.7 : 2.7); } else { W.stop = max(0, q.d < 16 ? q.i - (meets ? 8 : 5) : P.n - 1); if (gap < 10 && !s.mate && fresh) W.v = 0; } /* he runs down the middle: past him on the side with more room */
  }
  /** he drives round and round: whoever is behind him stops following and stands where he has to come by next. When: the radio has had him in the same street, the same way, for the third time */
  goesRound(round) { const s = this.s; if (!round || s.waited === round || !['tail', 'hunt'].includes(s.tactic) || s.fix?.man) return; s.waited = round; const c = this.car.car, A = this.place(), e = this.K.net.edges[A.e], q = clamp(A.s + A.dir * (6 + c.speed * c.speed / 7), 6, e.len - 6), o = this.K.net.at(A.e, q, {}); if (e.dead || e.len < 26) { s.waited = null; return; } s.cut = { i: -2, e: A.e, s: q, x: o.x, z: o.z, w: e.w, there: false, fine: true, round: true }; this.tactic('cut'); s.planT = 0; }
  /** he comes straight at them: well over to the left, slow down, let him by and then round after him. Nobody plays at who gives way first */
  meets(f, c) {
    const s = this.s, S = sin(c.yaw), K = cos(c.yaw), dx = f.x - c.x, dz = f.z - c.z, d = hyp(dx, dz), on = dx * S + dz * K, his = f.vx * S + f.vz * K; if (!(his < (s.tactic === 'face' ? -.4 : -1.5) && on > 1 && d < 95 && abs(dx * K - dz * S) < 5 + d * .2)) return false; const W = this.want;
    if (hyp(f.vx, f.vz) < 7.5) { if (d > 60 || cos(f.yaw - c.yaw) > -.2) return false; /* backing out of a wall towards them is not coming at them */ /* he only creeps: they stand in his way, bonnet to bonnet */ if (s.tactic !== 'face') { this.tactic('face'); const A = this.place(); this.drive({ x: 0, z: 0, e: A.e, s: A.s, dir: A.dir }, { lane: 1, cut: 8, on: 70 }); } W.pref = this.across(f); W.touch = 'frank'; W.near = 1; W.wide = true; W.press = .7; W.v = d < 11 ? 0 : clamp((d - 9) * .3, 0, 7); return true; }
    if (his > -3) return false; if (s.tactic !== 'meet') { this.tactic('meet'); const A = this.place(); this.drive({ x: 0, z: 0, e: A.e, s: A.s, dir: A.dir }, { lane: 3.1, cut: 8, on: 60 }); } W.v = clamp((d - 26) * .22, 0, 11); W.wide = true; W.press = .9; return true;
  }
  /** how far left of the line he drives on Frank's car is, at the place where that is (+ = left) */
  across(f) { const o = this.K.net.near(f.x, f.z, this.oo ??= {}), c = this.car.car, d = sin(c.yaw) * o.hx + cos(c.yaw) * o.hz >= 0 ? 1 : -1, P = this.drv.path; return o.lat * d - (P ? P.c[min(P.n - 1, this.drv.s.i + 6)] : 0); }
  /** a straight stretch, wide enough for two, with nobody coming: there a car can be passed. The slower he goes the less of it they need */
  roomBeside(vF) {
    const D = this.drv, P = D.path, i = D.s.i, s = this.s, need = clamp(vF * 4.5, 24, this.K.R.chase.alongStraight); if (!P || P.n - i < 24) return false; let w = 9; for (let j = i; j < min(P.n, i + need); j++) { if (P.w[j] < 2.9 || abs(P.k[j]) > .025) return false; w = min(w, P.w[j]); } const lat = s.latF + P.c[min(P.n - 1, i + 10)], kerb = w - .85 + (vF < 6 ? .5 : 0); // slowly, with two wheels up the kerb if need be
    const c = this.car.car, S = sin(c.yaw), K = cos(c.yaw); side: for (const side of [-1, 1]) { if (side < 0 ? lat - 2.3 < -kerb : lat + 2.3 > kerb) continue; for (const o of this.things) { if (o.id === 'frank') continue; const dx = o.x - c.x, dz = o.z - c.z, on = dx * S + dz * K, off = dx * K - dz * S, v = o.vx * S + o.vz * K; if (on > 0 && on < (v < -2 ? 70 : need + 8) && v < 2 && abs(off - (s.latF + side * 2.3)) < (o.kind === 'man' ? 1.4 : 1.8)) continue side; } s.sideF = side; return true; } return false;
  }
  /** pulls out beside him, waves him in; once ahead he moves across and slows: a man can still drive round him, but he must want to */
  beside(dt, vF, fresh) {
    const s = this.s, W = this.want, C = this.K.R.chase, f = s.fix, c = this.car.car, D = this.drv, age = min(.6, this.K.now() - f.t), dx = f.x + f.vx * age - c.x, dz = f.z + f.vz * age - c.z, S = sin(c.yaw), K = cos(c.yaw), gap = dx * S + dz * K;
    if (!fresh || vF > C.alongMost + 2.5 || abs(dx * K - dz * S) > 9 || gap > 24 || s.tactic === 'along' && (s.tacT > 11 || !this.stillRoom())) { this.tactic('tail'); s.passT = 4; return; }
    if (s.planT <= 0 || !D.path) { s.planT = .8; const A = this.place(); this.drive({ x: 0, z: 0, e: A.e, s: A.s, dir: A.dir }, { lane: 1.0, cut: 9, on: 90 }); if (!D.path) return; } s.latF = this.across(f); W.touch = 'frank'; W.wide = true; s.gap = gap;
    if (s.tactic === 'hem') { /* the other car is in front of him: this one stays at his side, so that he cannot pull out */ W.pref = s.latF + s.sideF * 2.3; W.v = clamp(vF + gap * .7, 0, C.alongMost + 2); W.near = 0; if (s.tacT > 12) { this.tactic('tail'); s.passT = 3; } return; }
    if (s.tactic === 'along') { W.pref = s.latF + s.sideF * 2.35; W.v = min(vF + 3.6, C.alongMost + 3); W.near = 0; if (gap > 3.5 && abs((this.drv.lat ?? 0) - s.latF) < 1.95) { W.v = min(W.v, vF + clamp((gap - 6) * .5, -4, 3.6)); W.touch = null; W.near = 1; } /* still behind him: first out, then past */ if (gap < -C.blockAhead - vF * .35) { this.tactic('block'); s.blockV = this.car.v; } return; }
    if (this.car.v < 5.2 && gap < -5.5 && fresh) { const A = this.place(), e = this.K.net.edges[A.e], q = clamp(A.s + A.dir * 3, 1, e.len - 1), o = this.K.net.at(A.e, q, {}); s.cut = { i: -1, e: A.e, s: q, x: o.x, z: o.z, w: e.w, there: false, fine: true, front: true }; this.tactic('cut'); s.cut.swing = wrap(atan2(A.hx * A.dir, A.hz * A.dir) + (s.latF >= (D.lat ?? 0) ? 1.05 : -1.05)); s.cut.at = 0; W.swing = s.cut.swing; W.v = 2.8; D.s.done = false; return; } /* she turns across his bonnet, towards the side he is on */
    s.blockV = max(0, s.blockV - 2.1 * dt); W.pref = s.latF * .8; W.v = s.blockV; W.near = 0; if (gap > 2 || s.tacT > 14) { this.tactic('tail'); s.passT = 3; } if (gap < -26) s.blockV = max(s.blockV, vF - 1);
  }
  /** no other panda is nearer to him */
  leads(f) { const c = this.car.car, mine = hyp(c.x - f.x, c.z - f.z); for (const o of this.things) if (String(o.id).startsWith('police') && hyp(o.x - f.x, o.z - f.z) < mine) return false; return true; }
  /** he sees the other panda in front of Frank's bonnet */
  mateAhead(f, vF) { const S = sin(f.yaw), K = cos(f.yaw); for (const o of this.things) if (String(o.id).startsWith('police')) { const dx = o.x - f.x, dz = o.z - f.z, on = dx * S + dz * K, off = dx * K - dz * S; if (on > 3 && on < 26 && abs(off) < 3.6 && hyp(o.vx, o.vz) < vF + 2) return true; } return false; }
  stillRoom() { const D = this.drv, P = D.path; if (!P) return false; for (let j = D.s.i; j < min(P.n, D.s.i + 14); j++) if (P.w[j] < 2.9 || abs(P.k[j]) > .035) return false; return true; }
  /** he stands: across his bonnet if there is a way, else close behind him */
  pin() {
    const s = this.s, f = s.fix, c = this.car.car, W = this.want, S = sin(f.yaw), K = cos(f.yaw); W.touch = 'frank'; W.wide = true; W.press = .6;
    if (!s.pinned || s.planT <= 0 && s.pinTry < 2 && hyp(s.pinned.x - f.x, s.pinned.z - f.z) > 1.5) {
      s.pinned = { x: f.x, z: f.z }; s.held = false; s.pinTry = (s.pinTry || 0) + 1; s.planT = 2; const lat = (c.x - f.x) * K - (c.z - f.z) * S, on = (c.x - f.x) * S + (c.z - f.z) * K, side = lat >= 0 ? 1 : -1, at = (a, b) => ({ x: f.x + S * a + K * b, z: f.z + K * a - S * b, c: 0, w: 6, e: -1 }), behind = this.n % 2 === 1 || on > 2;
      const free = p => { for (const w of this.K.solid(p.x, p.z, 1.6)) if (!w.down && w.only !== 'foot' && (w.h ?? 9) > .3) return false; for (const o of this.things) if (o.id !== 'frank' && hyp(o.x - p.x, o.z - p.z) < 2.4) return false; return true; };
      const pts = [{ x: c.x, z: c.z, c: 0, w: 6, e: -1 }]; const pass = b => [at(-1.5, b * 2.45), at(2.6, b * 2.3), at(5.0, b * .9)]; let way = null; if (!behind) for (const b of [side, -side]) { const L = pass(b); if (L.every(free) && (b === side || on < -5)) { way = L; break; } } if (!way) way = on < 0 ? [at(-8, 0), at(-4.9, side * .3)] : [at(8, 0), at(5.4, side * .3)]; pts.push(...way); this.drv.take(new Path(pts), c); s.pinFront = way.length === 3 || on > 0;
    }
    W.v = s.pinFront ? 3.4 : 2.6; W.near = .5; W.stop = this.drv.path.n - 1; W.patience = 99; const past = (c.x - f.x) * S + (c.z - f.z) * K, going = (sin(c.yaw) * S + cos(c.yaw) * K) * c.speed; if (this.drv.s.done || s.tacT > 7 || s.held || past > 5 && going > 0 || past < -5 && going < 0) { s.held = true; W.v = 0; W.stop = null; } /* never away from him: where she is now she stands */
  }
  /** where he has to come by: asked of the streets (posts.js), of what was last seen or told, and of where the other car stands */
  askPost(roots, old, least, o = {}) { const net = this.K.net, W = Posts.ways(net, roots, o), A = this.place(), r = Posts.choose(net, W, A, { old, taken: this.K.mates(this), ...o }); const b = r.best; if (!b || b.v < least) return { post: null, late: r.late }; const q = { i: b.q.i, e: b.q.e, s: b.q.s, x: b.q.x, z: b.q.z, w: b.q.w, there: false }; if (A.e === q.e && abs(A.s - q.s) < 24 && !(old && old.i === q.i)) { /* he is there already: he stops where he is and does not turn round for a few yards */ const v = abs(this.car.v); q.s = clamp(A.s + A.dir * (5 + v * v / 7), 6, net.edges[q.e].len - 6); const o = net.at(q.e, q.s, {}); q.x = o.x; q.z = o.z; q.fine = true; } return { post: q, p: b.p, late: r.late }; }
  /** the second car: to the mouth of a street he has to come by. In along the left, then on full lock across the middle, and there it stands with the lamp on */
  cutOff() {
    const s = this.s, g = s.cut; if (!g) return false; const f = s.fix, c = this.car.car, net = this.K.net, W = this.want, D = this.drv, age = min(1, this.K.now() - f.t), fx = f.x + f.vx * age, fz = f.z + f.vz * age, vF = hyp(f.vx, f.vz), av = abs(c.speed); if (s.seenT < 1 && hyp(f.x - g.x, f.z - g.z) < 16 && vF > 3 && f.vx * (c.x - fx) + f.vz * (c.z - fz) < -2) return false; // he is past
    if (g.round && s.seenT > 2 && s.tacT > 50) return false;
    s.awayT = s.seenT < 1 && vF > 2 && f.vx * (c.x - fx) + f.vz * (c.z - fz) < 0 && hyp(fx - c.x, fz - c.z) > 13 && !g.round ? (s.awayT || 0) + .05 : 0; if (s.awayT > 1.2) { s.awayT = 0; return false; } /* he has turned round and drives away from them */
    if (g.there) { s.acrossT = this.K.now(); W.v = 0; /* for a man who only drove too fast they stand there and do not move into his way */ W.roll = s.seenT < .6 && !f.man && (this.K.grave() || g.front || vF < 4.5) ? this.closes(fx, fz, f.vx, f.vz, vF) : 0; return true; } if (g.swing !== undefined) { W.swing = g.swing; W.v = 2.8; W.touch = null; if (D.s.done || s.tacT - g.at > 5) { g.there = true; g.yaw = c.yaw; } return true; }
    const mine = hyp(g.x - c.x, g.z - c.z), A = this.place(); if (!g.fine && mine < 45) { g.fine = true; this.tightest(g); s.planT = 0; } const left = A.e === g.e ? (g.s - A.s) * A.dir : 99, along = abs(sin(c.yaw) * A.hx + cos(c.yaw) * A.hz);
    if (left < 4.4 && left > -4 && av < 5.5 && along > .8) { g.swing = wrap(atan2(A.hx * A.dir, A.hz * A.dir) - 1.1); g.at = s.tacT; W.swing = g.swing; W.v = 2.8; D.s.done = false; return true; } if (left <= -4 && left > -20 && along > .8) { const o = net.at(g.e, clamp(A.s + A.dir * (5 + av * av / 6), 6, net.edges[g.e].len - 6), {}); g.s = clamp(A.s + A.dir * (5 + av * av / 6), 6, net.edges[g.e].len - 6); g.x = o.x; g.z = o.z; g.fine = true; }
    if (s.planT <= 0 && !D.s.shunt || !D.path) { s.planT = 1; this.drive({ x: g.x, z: g.z, e: g.e, s: g.s, dir: 0 }, { lane: 2.3, cut: 14, turn: 10, on: 14 }); if (!D.path) return false; } W.press = 1; W.wide = true; W.v = left < 60 ? min(this.K.R.pace.chase, Math.sqrt(12 + 2 * 3.8 * max(0, left - 4))) : this.K.R.pace.chase; return true;
  }
  /** the yards round that mouth where she can stand across and where walls, posts and parked cars leave the least room beside her: he sees it when he comes near */
  tightest(g) {
    const net = this.K.net, e = net.edges[g.e], o = {}, full = (x, z, r) => this.K.solid(x, z, r).some(w => !w.down && w.only !== 'foot' && (w.h ?? 9) > .3 && hyp(w.x - x, w.z - z) < (w.rad ?? w.r) + r) || this.things.some(q => q.kind === 'car' && q.id !== 'frank' && !String(q.id).startsWith('police') && hyp(q.x - x, q.z - z) < 1.2 + r); let best = g.s, bv = 1e9;
    for (let ds = -6; ds <= 12; ds += 2) { const s = clamp(g.s + (g.s < e.len / 2 ? ds : -ds), 7, e.len - 7); net.at(e, s, o); let room = 0, bad = 0; for (const k of [1, -1]) { let free = e.w + 1.9; for (let a = 0; a < e.w + 2; a += .6) if (full(o.x + o.hz * k * a, o.z - o.hx * k * a, .9)) { free = a; if (a < e.w - 1.2) bad += 3; break; } room += free; } const v = room + bad + abs(ds) * .08; if (v < bv - .2) { bv = v; best = s; } } g.s = best; net.at(e, best, o); g.x = o.x; g.z = o.z;
  }
  /** he comes: on which side of them does he mean to pass? They wait until he has made up his mind (too early, and he simply takes the other side), then roll that way, a yard or three. + forwards. The constable on foot stands in the other gap (chase.js, gate) */
  closes(fx, fz, vx, vz, vF) {
    const g = this.s.cut, c = this.car.car, S = sin(c.yaw), K = cos(c.yaw), D = this.car.dim, dx = fx - c.x, dz = fz - c.z, on = dx * S + dz * K, off = dx * K - dz * S, von = vx * S + vz * K, voff = vx * K - vz * S, d = hyp(dx, dz); if (g.x0 === undefined) { g.x0 = c.x; g.z0 = c.z; } const gone = (c.x - g.x0) * S + (c.z - g.z0) * K, t = abs(voff) > .5 ? -off / voff : 9; if (t < .3 || d > 6 + vF * 1.5 || vF < .6) return 0;
    const at = on + von * min(t, 1.0), man = g.man || 0; if (at > -D.rear + .3 && at < D.front - .3) return 0; const to = at > 0 ? at - D.front + 1.1 : at + D.rear - 1.1; return clamp(to, (man < 0 ? -.8 : -3.2) - gone, (man > 0 ? .8 : 3.2) - gone);
  }
  /** lost from sight: where would he be? */
  hunt(pace, hot) {
    const s = this.s, W = this.want, net = this.K.net, c = this.car.car; W.v = pace; W.wide = hot; W.press = hot ? .95 : .55; if (!s.guess) { if (!s.fix) return; const age = this.K.now() - s.fix.t; s.guess = Guess.begin(net, s.fix, 3 + age * 2, this.K.luck, this.K.R.search.guesses, !!s.fix.man); if (age > .3) Guess.roll(net, s.guess, age, this.K.luck); }
    if (s.goalT <= 0 || !s.goal || !this.drv.path) { s.goalT = hot ? .7 : 1.4; const A = this.place(), b = Guess.best(net, s.guess, { x: c.x, z: c.z, yaw: c.yaw, e: A.e, s: A.s, dir: A.dir }, s.goal); if (hot && s.lead && this.K.now() - s.lead.t < 6 && b && hyp(b.x - c.x, b.z - c.z) > 70) Object.assign(b, s.lead); if (b) { const same = s.goal && hyp(s.goal.x - b.x, s.goal.z - b.z) < 14 && this.drv.path && this.drv.path.n - this.drv.s.i > 25; s.goal = b; if (!same) this.drive({ x: b.x, z: b.z, e: b.e, s: b.s, dir: 0 }, { lane: hot ? .8 : 2, cut: hot ? 16 : 9, on: hot ? 60 : 25, turn: hot || s.fix?.man ? 8 : 14 }); } }
    // past a turning or a gateway he slows down enough to look in
    if (!hot && s.t > 8) { let near = 99; for (const n of net.nodes) if (n.out.length > 2) near = min(near, hyp(n.x - c.x, n.z - c.z)); if (near < 13) W.v = min(W.v, this.K.R.pace.slow + 1); }
  }
  /** gone from sight. The one that is nearer to where he was turns the streets over, first at a good pace, then at a crawl; the other drives to where he has to come by if he wants out, stands there without lamp or horns and looks both ways */
  do_search(dt, now) {
    const s = this.s, R = this.K.R.search, P = this.K.R.pace; s.lieT = (s.lieT || 0) - dt; if (!s.part) { const m = this.K.mates(this, true), f = s.fix, d = o => f ? hyp(o.x - f.x, o.z - f.z) : 0; s.part = m.length && (m.some(o => o.part === 'turns over') || !m.some(o => o.part === 'waits') && m.some(o => d(o) < d(this.car) + (this.n ? 0 : -.01))) ? 'waits' : 'turns over'; }
    if (s.part === 'waits' && s.guess) { if (s.lieT <= 0) { const G = s.guess.L.filter((q, i) => i % 3 === 0), roots = G.filter(q => !q.hold).map(q => ({ e: q.e, s: q.s, dir: q.dir, v: s.guess.man ? 4.5 : max(9, q.v), p: 1 / G.length })), old = s.cut, a = this.askPost(roots, old, .02, { least: .003, secs: 36, keep: 2, worth: q => q.narrow ? 0 : 1 }); /* nobody waits in a lane: there he sees nothing, and stands in the way */ s.lieT = 5; if (a.post && !(old && old.i === a.post.i)) { s.cut = a.post; s.cut.lie = true; s.planT = 0; s.lieT = 9; } } if (s.cut) { this.tactic('lie'); if (this.lie()) return; } }
    if (s.part !== 'waits') s.cut = null; this.tactic('search'); this.hunt(s.t < R.first && !s.fix?.man ? R.quick : P.search, false);
  }
  /** drives there quietly and stands at the kerb, a car's length from the corner */
  lie() {
    const s = this.s, g = s.cut, W = this.want; if (!g.there && (s.planT <= 0 || !this.drv.path)) { s.planT = 1.5; if (!this.drive({ x: g.x, z: g.z, e: g.e, s: g.s, dir: 0 }, { lane: 2.2, cut: 10, turn: 7 })) return false; } W.v = this.K.R.pace.near; W.press = .85; if (!this.drv.path) return false; W.stop = this.drv.path.n - 2; if (this.drv.s.done || g.there) { g.there = true; W.v = 0; W.stop = null; } return true;
  }
  /** to a place, quickly but no chase: to where something was reported, or in from the next beat */
  do_goto() { const s = this.s, W = this.want; W.v = this.K.R.pace.near; W.press = .85; W.wide = true; if (!s.to) return; if (s.planT <= 0 || !this.drv.path) { s.planT = 2.5; this.drive({ x: s.to.x, z: s.to.z }, { lane: 1.6, cut: 11, on: 10 }); } if (hyp(s.to.x - this.car.x, s.to.z - this.car.z) < 14) s.there = true; }
  /** clears from the picture in his head what he can see is empty. sees(x, z) -> is that place open to their eyes now */
  strike(sees) { const s = this.s, K = this.K; if (!s.guess) return 1; const n = Guess.strike(K.net, s.guess, sees, K.luck, K.R.search.miss); if (!n) { const f = s.fix; s.cold = (s.cold || 0) + 1; s.guess = Guess.begin(K.net, { x: f.x, z: f.z, vx: 0, vz: 0 }, 25, K.luck, K.R.search.guesses, !!f.man); Guess.roll(K.net, s.guess, min(40, K.now() - f.t), K.luck); s.goal = null; s.goalT = 0; } return n; }
}
