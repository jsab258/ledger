// One police car's crew: what they know, what they make of it, where they drive. They know the streets, what they themselves saw or heard, and what the radio says. Nothing else is handed in.
// The place of Frank reaches this file only through `saw(look)`, `heard(noise)` and `told(message)`; think() uses what those left behind.
import { MPH, clamp, wrap, hyp, smooth } from './small.js';
import { lineOf, Path } from './roads.js';
import { Driver } from './hands.js';
import * as Guess from './guess.js';
const { abs, min, max, sin, cos, atan2, sign } = Math;

export class Crew {
  /** known: { net, R (rules), luck, solid(x, z, r), beat: [[x, z, secs]], now() } */
  constructor(car, H, known, seed) { this.car = car; this.K = known; this.drv = new Driver(H, 'constable', seed); this.n = car.n; this.s = this.blank(); }
  blank() { return { role: 'off', tactic: '', t: 0, tacT: 0, q: [], last: null, seenT: 99, own: null, fix: null, trail: [], guess: null, goal: null, goalT: 0, planT: 0, beat: this.n * 3, gaze: 0, plateT: 0, plate: 0, faceT: 0, face: false, followed: 0, legs: null, passT: 0, blockV: 0, still: 0, strikeT: 0, post: 0, slot: 0, tries: 0, dirT: 0, off: 0, holdFor: 0 }; }
  save() { return { s: JSON.parse(JSON.stringify(this.s)), drv: this.drv.save(), car: this.car.save() }; }
  load(o) { this.s = JSON.parse(JSON.stringify(o.s)); this.drv.load(o.drv); this.car.load(o.car); }
  role(r) { const s = this.s; if (s.role === r) return; s.role = r; this.drv.s.anew = true; s.t = 0; s.planT = 0; s.tactic = ''; s.tacT = 0; s.goal = null; s.legs = null; this.drv.s.done = false; }
  tactic(a) { const s = this.s; if (s.tactic !== a) { this.drv.s.anew = true; s.tactic = a; s.tacT = 0; s.planT = 0; s.blockV = 0; } }

  // ------------------------------------------------------------ what comes in
  /** they made him out. It takes them a moment to do something with it */
  saw(p, now) { this.s.q.push({ at: now + this.K.R.sight.late, how: 'saw', x: p.x, z: p.z, yaw: p.yaw, vx: p.vx, vz: p.vz, d: p.d, man: p.man, t: now }); }
  heard(p, now) { this.s.q.push({ at: now + .5, how: 'heard', x: p.x, z: p.z, yaw: 0, vx: 0, vz: 0, wide: p.wide, t: now }); }
  /** over the radio, or shouted by somebody on the pavement: { x, z, vx, vz, wide, t } */
  told(p, now, how = 'radio') { this.s.q.push({ at: now, how, x: p.x, z: p.z, yaw: p.yaw || 0, vx: p.vx || 0, vz: p.vz || 0, wide: p.wide ?? 12, t: p.t ?? now, man: p.man }); }
  take(now) {
    const s = this.s; while (s.q.length && s.q[0].at <= now) { const p = s.q.shift();
      if (p.how === 'saw') { s.last = p; s.seenT = now - p.t; s.fix = p; s.guess = null; const l = s.trail[s.trail.length - 1]; if (!l || hyp(l[0] - p.x, l[1] - p.z) > 1.4) { s.trail.push([+p.x.toFixed(2), +p.z.toFixed(2)]); if (s.trail.length > 60) s.trail.shift(); } }
      else if (!s.fix || p.t > s.fix.t + .3 && (p.how !== 'heard' || s.seenT > 1.5)) { s.fix = p; s.guess = Guess.begin(this.K.net, p, p.wide ?? 12, this.K.luck, this.K.R.search.guesses); const lag = now - p.t; if (lag > .3) Guess.roll(this.K.net, s.guess, lag, this.K.luck); s.goal = null; s.goalT = 0; } }
  }

  // ------------------------------------------------------------ roads
  place() { const c = this.car.car, o = this.K.net.near(c.x, c.z, {}); o.dir = sin(c.yaw) * o.hx + cos(c.yaw) * o.hz >= 0 ? 1 : -1; return o; }
  /** a line from here to there (and `on` metres further). to: { x, z, e, s, dir } */
  drive(to, { lane = 1, cut = 14, on = 0, turn = 9, tail = null, cost = null } = {}) {
    const net = this.K.net, A = this.place(), B = to.e === undefined ? net.near(to.x, to.z, {}) : to, q = this.s.shut, shut = q && this.K.now() - q.t < 120 ? q : null, from = { e: A.e, s: A.s, dir: A.dir }, goal = { e: B.e, s: B.s, dir: to.dir || 0 }, r = net.route(from, goal, { turn, cost, shut }) || (shut ? net.route(from, goal, { turn, cost }) : null); if (!r) return null; if (on) this.onward(r, on, to.dir); const p = lineOf(net, r, { lane, cut, tail }); if (p.n < 3) return null; this.drv.take(p, this.car.car); this.s.legs = r.map(l => [l.e, l.dir]); return p;
  }
  /** the way goes on: along the road and, at its end, whichever way is straightest */
  onward(r, m) { const net = this.K.net, s = this.s; for (let g = 0; g < 6 && m > 0; g++) { const l = r[r.length - 1], e = net.edges[l.e], left = l.dir > 0 ? e.len - l.s1 : l.s1, d = min(left, m); l.s1 += d * l.dir; m -= d; if (m <= .5) break; const shut = s.shut && this.K.now() - s.shut.t < 120 ? s.shut.e : -1, X = net.exits(l.e, l.dir).filter(o => o.e !== shut); if (!X.length) break; const a = net.at(e, l.dir > 0 ? e.len : 0, {}); let best = null, bv = -9; for (const o of X) { const b = net.edges[o.e], q = net.at(b, o.dir > 0 ? 0 : b.len, {}), v = (q.hx * a.hx + q.hz * a.hz) * o.dir * l.dir - (b.yard ? 1.2 : b.dead ? .6 : 0) - (net.end(o.e, o.dir).end && s.role === 'patrol' ? 3 : 0); if (v > bv) { bv = v; best = { e: o.e, dir: o.dir, s0: o.dir > 0 ? 0 : b.len, s1: o.dir > 0 ? 0 : b.len }; } } r.push(best); } }

  // ------------------------------------------------------------ think
  /** 20 times a second. things: what stands near them (Frank's car among them only while they see it) */
  think(dt, things) {
    const s = this.s, now = this.K.now(), c = this.car.car; s.t += dt; s.tacT += dt; s.seenT += dt; s.planT -= dt; s.goalT -= dt; this.take(now); this.things = things; this.want = { v: 0, stop: null, pref: 0, wide: false, press: .8 };
    if (s.guess) { s.strikeT -= dt; if (s.strikeT <= 0) { s.strikeT = this.K.R.search.every; Guess.roll(this.K.net, s.guess, this.K.R.search.every, this.K.luck); } }
    const f = this['do_' + s.role]; if (f) f.call(this, dt, now); if (s.holdFor > 0) { s.holdFor -= dt; this.want.halt = true; } this.drv.think(dt, c, this.want, things, this.K.solid); this.jammed(now, c);
    // where the one beside the driver looks
    const lead = s.fix && s.seenT < 4 && !['patrol', 'wait', 'off'].includes(s.role) ? wrap(atan2(s.fix.x - c.x, s.fix.z - c.z) - c.yaw) : 1.5 * sin(now * (s.role === 'search' ? 1.9 : .7) + this.n * 2); s.gaze += clamp(clamp(lead, -2.1, 2.1) - s.gaze, -3.2 * dt, 3.2 * dt);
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
    if (s.planT <= 0 || !D.path) { s.planT = .45; const B = net.near(fx, fz, {}), dir = vF > 1 ? (f.vx * B.hx + f.vz * B.hz >= 0 ? 1 : -1) : 0; let tail = null; if (B.off > 2.2 && s.trail.length > 2) { let k = s.trail.length - 1; while (k > 0 && net.near(s.trail[k][0], s.trail[k][1], {}).off > .5) k--; const q = net.near(s.trail[k][0], s.trail[k][1], {}); tail = s.trail.slice(k); B.e = q.e; B.s = q.s; } this.drive({ x: fx, z: fz, e: B.e, s: B.s, dir }, { lane: 1.0, cut: 14, on: tail ? 0 : far, tail }); }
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
    if (s.tactic === 'cut' && s.cut && s.seenT > 1.6) { if (s.tacT < 40 && this.cutOff()) return; s.cut = null; } if (s.seenT > 1.6 && !(f.how !== 'saw' && now - f.t < 1.2)) { this.tactic('hunt'); return this.hunt(R.pace.near + 3, true); }
    const vF = hyp(f.vx, f.vz), fresh = s.seenT < .6; if (f.man) { this.tactic('near'); const g = this.tail(5, .3, R.pace.near, 0); if (g < 9) W.v = 0; return; }
    if (fresh && this.meets(f, c)) return; if (['along', 'block', 'hem'].includes(s.tactic) && !(vF < 1.3 && fresh && s.still > .45)) { s.still = vF < 1.3 && fresh ? s.still + dt : 0; s.followed = 0; return this.beside(dt, vF, fresh); } const gap = this.tail(C.gap[0] * (vF < 7 ? .75 : 1), C.gap[1], R.pace.chase); s.followed = fresh && gap < 26 ? s.followed + dt : max(0, s.followed - dt * 2);
    s.still = vF < 1.3 && fresh ? s.still + dt : 0; s.slowT = vF < 2.4 && fresh ? (s.slowT || 0) + dt : 0; if (s.tactic === 'cut') { if (s.tacT < 40 && this.cutOff()) return; this.tactic('tail'); }
    if (s.still > .45 && gap < 20 && s.tactic !== 'pin' && s.tries < 3) { this.tactic('pin'); }
    if (s.tactic === 'pin') { if (vF > 2.2 || !fresh && s.seenT > 1.2) { this.tactic('tail'); s.tries = 0; } else return this.pin(); }
    this.tactic('tail'); s.passT -= dt; if (s.followed > C.alongAfter && s.passT <= 0 && vF > 2.5 && vF < C.alongMost && gap < 15 && this.roomBeside(vF) && this.leads(f)) this.tactic('along'); else if (s.followed > 1.2 && s.passT <= 0 && vF > 1.3 && vF < C.alongMost && gap < 15 && this.mateAhead(f, vF) && this.roomBeside(vF)) this.tactic('hem');
    if (vF <= 2.5 && gap < 12) W.near = 2.2; void c;
  }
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
    if (s.tactic === 'along') { W.pref = s.latF + s.sideF * 2.35; W.v = min(vF + 3.6, C.alongMost + 3); W.near = 0; if (gap > 3.5 && abs((this.drv.lat ?? 0) - s.latF) < 1.95) { W.v = min(W.v, vF + clamp((gap - 6) * .5, -4, 3.6)); W.touch = null; W.near = 1; } /* still behind him: first out, then past */ if (gap < -C.blockAhead) { this.tactic('block'); s.blockV = this.car.v; } return; }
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
      s.pinned = { x: f.x, z: f.z }; s.pinTry = (s.pinTry || 0) + 1; s.planT = 2; const lat = (c.x - f.x) * K - (c.z - f.z) * S, on = (c.x - f.x) * S + (c.z - f.z) * K, side = lat >= 0 ? 1 : -1, at = (a, b) => ({ x: f.x + S * a + K * b, z: f.z + K * a - S * b, c: 0, w: 6, e: -1 }), behind = this.n % 2 === 1 || on > 2;
      const free = p => { for (const w of this.K.solid(p.x, p.z, 1.6)) if (!w.down && w.only !== 'foot' && (w.h ?? 9) > .3) return false; for (const o of this.things) if (o.id !== 'frank' && hyp(o.x - p.x, o.z - p.z) < 2.4) return false; return true; };
      const pts = [{ x: c.x, z: c.z, c: 0, w: 6, e: -1 }]; const pass = b => [at(-1.5, b * 2.45), at(2.6, b * 2.3), at(5.0, b * .9)]; let way = null; if (!behind) for (const b of [side, -side]) { const L = pass(b); if (L.every(free) && (b === side || on < -5)) { way = L; break; } } if (!way) way = on < 0 ? [at(-8, 0), at(-4.9, side * .3)] : [at(8, 0), at(5.4, side * .3)]; pts.push(...way); this.drv.take(new Path(pts), c); s.pinFront = way.length === 3 || on > 0;
    }
    W.v = s.pinFront ? 3.4 : 2.6; W.near = .5; W.stop = this.drv.path.n - 1; W.patience = 99; if (this.drv.s.done || s.tacT > 7) W.v = 0;
  }
  /** the second car: to a corner he has to pass, across the road, and there it stands */
  cutOff() {
    const s = this.s, g = s.cut; if (!g) return false; const f = s.fix, d = hyp(f.x - g.x, f.z - g.z); if (s.seenT < 1 && d < 16 && hyp(f.vx, f.vz) > 3 && (f.vx * (g.x - f.x) + f.vz * (g.z - f.z)) < 0) return false; // he is past
    if (s.planT <= 0 && !g.there && hyp(g.x - this.car.x, g.z - this.car.z) > 16 || !g.set) { g.set = true; s.planT = 1.5; const A = this.place(), side = A.e === g.e ? (g.s - A.s >= 0 ? 1 : -1) * 1 : 0, r = this.K.net.route({ e: A.e, s: A.s, dir: A.dir }, { e: g.e, s: g.s, dir: 0 }, { turn: 7 }), d = r ? r[r.length - 1].dir : side || 1, q = this.K.net.at(g.e, g.s, {}), hx = q.hx * d, hz = q.hz * d, w = this.things.some(o => o.kind === 'car' && o.id !== 'frank' && hyp(o.x - g.x - hx * 6 + hz * 3, o.z - g.z - hz * 6 - hx * 3) < 4) ? -1 : 1; this.drive({ x: g.x, z: g.z, e: g.e, s: g.s, dir: 0 }, { lane: .8, cut: 12, turn: 7, tail: [[g.x + hx * 3 - hz * .4 * w, g.z + hz * 3 + hx * .4 * w, 6], [g.x + hx * 5 - hz * 2.6 * w, g.z + hz * 5 + hx * 2.6 * w, 6]] }); } /* the last yards across the road, nose to the far kerb */ const W = this.want; W.v = this.K.R.pace.near + 4; W.press = .9; if (!this.drv.path) return false; W.stop = this.drv.path.n - 2; if (this.drv.s.done || g.there) { g.there = true; W.v = 0; W.stop = null; } return true;
  }
  /** lost from sight: where would he be? */
  hunt(pace, hot) {
    const s = this.s, W = this.want, net = this.K.net, c = this.car.car; W.v = pace; W.wide = hot; W.press = hot ? .95 : .55; if (!s.guess) { if (!s.fix) return; const age = this.K.now() - s.fix.t; s.guess = Guess.begin(net, s.fix, 3 + age * 2, this.K.luck, this.K.R.search.guesses); if (age > .3) Guess.roll(net, s.guess, age, this.K.luck); }
    if (s.goalT <= 0 || !s.goal || !this.drv.path) { s.goalT = hot ? .7 : 1.4; const A = this.place(), b = Guess.best(net, s.guess, { x: c.x, z: c.z, yaw: c.yaw, e: A.e, s: A.s, dir: A.dir }, s.goal); if (hot && s.lead && this.K.now() - s.lead.t < 6 && b && hyp(b.x - c.x, b.z - c.z) > 70) Object.assign(b, s.lead); if (b) { const same = s.goal && hyp(s.goal.x - b.x, s.goal.z - b.z) < 14 && this.drv.path && this.drv.path.n - this.drv.s.i > 25; s.goal = b; if (!same) this.drive({ x: b.x, z: b.z, e: b.e, s: b.s, dir: 0 }, { lane: hot ? 1.2 : 2, cut: hot ? 13 : 9, on: 25, turn: hot ? 8 : 14 }); } }
    // past a turning or a gateway he slows down enough to look in
    if (!hot) { let near = 99; for (const n of net.nodes) if (n.out.length > 2) near = min(near, hyp(n.x - c.x, n.z - c.z)); if (near < 13) W.v = min(W.v, this.K.R.pace.slow + 1); }
  }
  do_search(dt, now) { void dt; void now; this.tactic('search'); this.hunt(this.K.R.pace.search, false); }
  /** to a place, quickly but no chase: to where something was reported, or in from the next beat */
  do_goto() { const s = this.s, W = this.want; W.v = this.K.R.pace.near; W.press = .85; W.wide = true; if (!s.to) return; if (s.planT <= 0 || !this.drv.path) { s.planT = 2.5; this.drive({ x: s.to.x, z: s.to.z }, { lane: 1.6, cut: 11, on: 10 }); } if (hyp(s.to.x - this.car.x, s.to.z - this.car.z) < 14) s.there = true; }
  /** clears from the picture in his head what he can see is empty. sees(x, z) -> is that place open to their eyes now */
  strike(sees) { const s = this.s, K = this.K; if (!s.guess) return 1; const n = Guess.strike(K.net, s.guess, sees, K.luck, K.R.search.miss); if (!n) { const f = s.fix; s.cold = (s.cold || 0) + 1; s.guess = Guess.begin(K.net, { x: f.x, z: f.z, vx: 0, vz: 0 }, 25, K.luck, K.R.search.guesses); Guess.roll(K.net, s.guess, min(40, K.now() - f.t), K.luck); s.goal = null; s.goalT = 0; } return n; }
}
