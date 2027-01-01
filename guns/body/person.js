// person.js - one human being as bones. The mind (sim/) says where he is, how low, what his hands are to do and where his gun
// points; here the walking man of src/ walks there and trunk, arms and head are laid over it. The same bones are drawn and hit.
import { Walker, wrap } from '../../src/walker.js';
import { makeBody, J, NJ } from '../../src/body.js';
import { trunk, arm, leg, turn, rot, frame, lay, follow, soften, clamp, mix, smooth } from './pose.js';
import { Run } from './run.js';
import { zones } from '../sim/shot.js';

const QUICK = { accNow: 11, accWalk: 12, accRun: 15, accDown: 16, tauU: 0.07, jerkTau: 0.03, turnMax: 7, turnAcc: 60, turnSpot: 6, turnAcc0: 60 };
export const SHEETS = {
  frank: { body: { height: 1.80 }, sheet: { vigour: 1.1, looks: 0.3, headDown: 0.3, uneven: 0.8, standWide: 1.3 }, seed: 11, how: QUICK },
  terry: { body: { height: 1.86, shoulderWidth: 0.112 }, sheet: { stride: 1.0, heavy: 1.25, round: 1.2, vigour: 0.9, sway: 1.2, toeD: 6, looks: 0, headDown: 0.15, standWide: 1.6 }, seed: 5, how: QUICK },
  col: { body: { height: 1.73, shoulderWidth: 0.101 }, sheet: { stride: 0.97, vigour: 1.25, looks: 0.2, headDown: 0.2, uneven: 1.1, standWide: 1.3 }, seed: 23, how: QUICK },
  len: { body: { height: 1.77, shoulderWidth: 0.106 }, sheet: { heavy: 1.1, round: 1.2, vigour: 1.0, looks: 0.2, headDown: 0.2, standWide: 1.3 }, seed: 31, how: QUICK },
  constable: { body: { height: 1.84, shoulderWidth: 0.110 }, sheet: { stride: 1.02, heavy: 1.1, vigour: 1.0, looks: 0, headDown: 0.1, standWide: 1.5 }, seed: 41, how: QUICK },
  man: { body: { height: 1.76 }, sheet: { heavy: 1.1, round: 1.3, headDown: 0.3, standWide: 1.2 }, seed: 3, how: QUICK }, woman: { body: { height: 1.64, shoulderWidth: 0.095, hipWidth: 0.052 }, sheet: { vigour: 1.05, headDown: 0.2 }, seed: 9, how: QUICK }, old: { body: { height: 1.68 }, sheet: { round: 2.0, heavy: 1.3, stride: 0.86, vigour: 0.7 }, seed: 17, how: QUICK }, slim: { body: { height: 1.79, shoulderWidth: 0.099 }, sheet: { vigour: 1.2 }, seed: 27, how: QUICK },
};
const ease = (o, k, to, dt, w) => { const v = o[k] ?? 0; return o[k] = v + (to - v) * (1 - Math.exp(-dt * w)); };
const [CH, NK, HD, AR, AL, HR, HL, FR, FL] = [J.chest, J.neck, J.head, J.armR, J.armL, J.handR, J.handL, J.fingR, J.fingL].map(j => 3 * j);

export class Person {
  constructor(kind, at, seed = 0) {
    const S = SHEETS[kind] || SHEETS.man; this.kind = kind; this.b = makeBody(S.body); this.rn = new Run(); this.w = new Walker(this.b, S.sheet, { seed: S.seed + seed * 7, x: at.x, z: at.z, yaw: at.yaw || 0, how: S.how }); this.P = new Float64Array(NJ * 3); this.Q = new Float64Array(NJ * 4); this.s = {}; this.sx = this.sz = 0; this.y = 0; this.t = seed * 1.37; this.a = { x: at.x, z: at.z, yaw: at.yaw || 0, vx: 0, vz: 0, tvx: 0, tvz: 0, y: 0, acc: 14 }; this.land = [false, false];
    this.w.step(1 / 60, { vx: 0, vz: 0 }); this.P.set(this.w.P); this.Q.set(this.w.Q); this.j = { p: 0, pv: 0, r: 0, rv: 0, t: 0, tv: 0, s: 0, sv: 0, b: 0, bv: 0, k: 0, kv: 0 }; this.gun = { x: 0, y: 0, z: 0, d: [0, -1, 0], u: [0, 0, 1], k: 0 }; this.zn = null; this.zt = -1; this.n = 0;
  }
  place(at) { this.w.reset(at.x, at.z, at.yaw || 0); this.sx = this.sz = 0; this.y = at.y || 0; this.s = {}; this.soft = {}; this.rn = new Run(); }
  /** the zones a bullet can hit, worked out when somebody asks */
  zones() { if (this.zt !== this.n) { this.zt = this.n; this.zn = zones(this.P); } return this.zn; }
  /** walks after the man in the game: the same place, the same speed, feet that stand where they stand */
  follow(dt, a, face, look, runs = false) {
    const w = this.w; if (Math.hypot(a.x - w.bx - this.sx, a.z - w.bz - this.sz) > 2.5) this.place({ x: a.x, z: a.z, yaw: a.yaw }); const ux = a.vx, uz = a.vz, gx = (a.tvx ?? ux) - ux, gz = (a.tvz ?? uz) - uz, d = Math.hypot(gx, gz), T = d / (a.acc || 12), k = 3.2, W = this.W ||= [0, 0, 0];
    const plan = (t, x, z, o) => { const u = Math.min(t, T), f = T > 1e-6 ? u / T : 1, c = T > 1e-6 ? (u * u / 2 + T * Math.max(0, t - T)) / T : t; o[0] = ux + gx * f + k * (a.x + ux * t + gx * c - x); o[1] = uz + gz * f + k * (a.z + uz * t + gz * c - z); const s = Math.hypot(o[0], o[1]); if (s < 0.16 && Math.hypot(ux, uz) < 0.1) { o[0] = o[1] = 0; } o[2] = face; };
    plan(0.05, w.bx, w.bz, W); this.inp ||= {}; const inp = this.inp; inp.vx = W[0]; inp.vz = W[1]; inp.face = face; inp.plan = plan; inp.look = look || null;
    // out of a run to a stand: his feet are set down anew where he will stand
    const rn = this.rn, tv = Math.hypot(a.tvx ?? ux, a.tvz ?? uz), sp0 = Math.hypot(ux, uz); if (runs) this.ran = true; if (rn.halt && !rn.halt.live && rn.halt.t > 0.03 && this.go.b > 0.19 && Math.hypot(a.x - this.rest[0], a.z - this.rest[1]) > 0.14 && sp0 < 1.8) { rn.halt = null; this.ran = true; }                  // something stood in his way: he stops here, not there
    if (!runs && !rn.halt && this.ran && rn.w > 0.4) {
      this.ran = false; const go = tv > 0.5, l = clamp((sp0 * sp0 - tv * tv) / (2 * (a.acc || 12)), 0, 1.1) / (sp0 || 1), px = this.P[0], pz = this.P[2], to = a.yawTo ?? face; this.rest = [a.x + ux * l, a.z + uz * l]; w.reset(this.rest[0], this.rest[1], to); w.step(1 / 60, { vx: 0, vz: 0, face: to }); this.sx = px - w.P[0]; this.sz = pz - w.P[2];
      if (go) rn.stop(this.P, this.y, null, true); else { const T = [J.footL, J.footR].map(j => [w.P[3 * j], w.P[3 * j + 2]]); rn.stop(this.P, this.y, T); const f = rn.halt.i, hx = rn.hx, hz = rn.hz; w.f.forEach((F, i) => { const s = i === f ? 0.10 : -0.05; F.x += hx * s; F.z += hz * s; T[i][0] += hx * s; T[i][1] += hz * s; }); }
    }
    if (rn.halt && !rn.halt.live) { inp.vx = inp.vz = 0; inp.plan = null; }
    w.step(dt, inp); { let q = 0; for (let j = 0; j < NJ * 3; j++) q += w.P[j]; if (!(q - q === 0)) { this.place({ x: a.x, z: a.z, yaw: a.yaw, y: this.y }); w.step(dt, { vx: 0, vz: 0 }); } }
    this.land[0] = w.f[0].down && !this.d0; this.land[1] = w.f[1].down && !this.d1; this.d0 = w.f[0].down; this.d1 = w.f[1].down;
    const ex = a.x - w.P[0], ez = a.z - w.P[2], e = Math.hypot(ex, ez), go = Math.hypot(ux, uz), m = go > 0.3 ? 0.07 : 0.02, q = e > m ? (e - m) / e : 0; this.sx += (ex * q - this.sx) * (1 - Math.exp(-dt * 16)); this.sz += (ez * q - this.sz) * (1 - Math.exp(-dt * 16)); this.P.set(w.P); this.Q.set(w.Q); this.y += ((a.y || 0) - this.y) * (1 - Math.exp(-dt * 26)); for (let j = 0; j < NJ; j++) { this.P[3 * j] += this.sx; this.P[3 * j + 1] += this.y; this.P[3 * j + 2] += this.sz; }
    { // stands still: his feet come under him, one after the other
      const P = this.P, L = 3 * J.footL, R = 3 * J.footR, st = this.st ||= { x: 0, z: 0, k: 0, t: 0 }, sp = Math.hypot(a.vx, a.vz), still = sp < 0.25 && w.f[0].down && w.f[1].down; st.t = still ? st.t + dt : 0; const gx = still && st.t > 0.05 ? P[0] - Math.sin(face) * 0.02 - (P[L] + P[R]) / 2 : 0, gz = still && st.t > 0.05 ? P[2] - Math.cos(face) * 0.02 - (P[L + 2] + P[R + 2]) / 2 : 0, r = 1 - Math.exp(-dt * (still ? 6 : 9)), ox = st.x, oz = st.z; st.x += (gx - st.x) * r; st.z += (gz - st.z) * r; const ow = st.w || 0; st.w = ow + ((still && a.wide ? 0.085 : 0) - ow) * (1 - Math.exp(-dt * (still ? 6 : 10))); const mv = Math.hypot(st.x - ox, st.z - oz) / dt + Math.abs(st.w - ow) / dt; st.k += (clamp(mv * 1.4, 0, 1) - st.k) * (1 - Math.exp(-dt * 14)); st.p = ((st.p || 0) + dt * 2.6) % 1; if (Math.abs(st.x) + Math.abs(st.z) + st.w > 0.004) for (const [q, o, e] of [[L, 0, 1], [R, 0.5, -1]]) { P[q] += st.x + e * st.w * Math.cos(face); P[q + 2] += st.z - e * st.w * Math.sin(face); P[q + 1] += 0.07 * st.k * Math.max(0, Math.sin(Math.PI * 2 * (st.p + o))); }
    }
    if (this.rn.halt && !runs) this.rn.halting(this.b, this.P, dt, this.y); else this.rn.step(this.b, this.P, dt, runs, a.vx, a.vz, face, this.y); if (this.rn.w > 0.5) { this.land[0] = this.rn.land[0]; this.land[1] = this.rn.land[1]; }
  }
  /** a knock: the body gives and comes back. side to his left, back away from where he looks, k how hard */
  knock(back, side, twist, k = 1, knee = 0) { const j = this.j; j.pv -= back * 5.5 * k; j.rv += side * 5 * k; j.tv += twist * 9 * k; j.bv += back * 1.3 * k; j.sv += side * 1.1 * k; j.kv += knee * 2.2 * k; }
  springs(dt) { const j = this.j, S = (x, v, w, z) => { j[v] += (-w * w * j[x] - 2 * z * w * j[v]) * dt; j[x] += j[v] * dt; }; S('p', 'pv', 10, 0.55); S('r', 'rv', 10, 0.55); S('t', 'tv', 11, 0.5); S('s', 'sv', 8, 0.7); S('b', 'bv', 8, 0.7); S('k', 'kv', 7.5, 0.7); }
  /** the arm of a man who runs */
  pump(i, o) { const c = this.rn.swing(i), f = Math.max(0, c); o[0] = 0.05 + 0.27 * c; o[1] = -0.33 + 0.21 * f; o[2] = (i ? -1 : 1) * (0.235 - 0.09 * f); return o; }
  /** hand i closes round something: fingers k (0 flat, 1 fist); d where the hand points, l where his left is */
  hand(i, k, d = null, l = null, w = 1) { const h = i ? J.handR : J.handL, f = i ? J.fingR : J.fingL, Q = this.Q; if (d) { frame(Q, h, -d[0], -d[1], -d[2], l[0], l[1], l[2]); lay(Q, h, w); } if (k != null) { for (let q = 0; q < 4; q++) Q[4 * f + q] = Q[4 * h + q]; const z = rot(Q, h, 0, 0, 1), a = z[0], b = z[1], c = z[2]; turn(Q, f, a, b, c, (i ? 1 : -1) * k * 1.95); } follow(this.b, this.P, Q, [f]); }

  /** m: x y z vx vz tvx tvz yaw run speed look cr ln  gun raise hold two  do {name: 0..1}  act {k u} */
  pose(dt, m) {
    this.n++; this.t += dt; const s = this.s, b = this.b, P = this.P, Q = this.Q, a = this.a, yaw = m.yaw, D = m.do || NONE, t = this.t; if (m.fall) { m.fall.pose(this, dt, m); return this.gunPose(m, 0, dt); }
    // leaning out: the outer foot steps out with him, else he would stand there like a falling plank
    const st = 0.55 * (m.ln || 0) + (m.foot || 0), ox = -Math.cos(yaw) * st, oz = Math.sin(yaw) * st, ovx = (ox - (this.ox || 0)) / (dt || 1), ovz = (oz - (this.oz || 0)) / (dt || 1), ok = Math.abs(ovx) + Math.abs(ovz) < 6 ? 1 : 0; this.ox = ox; this.oz = oz;
    a.x = m.x + ox; a.z = m.z + oz; a.y = m.y || 0; a.vx = m.vx + ovx * ok; a.vz = m.vz + ovz * ok; a.tvx = (m.tvx ?? m.vx) + ovx * ok; a.tvz = (m.tvz ?? m.vz) + ovz * ok; a.yaw = yaw; a.yawTo = m.yawTo; a.wide = (m.raise || 0) > 0.3 && (m.cr || 0) < 0.5; { // a wall, a table, another man: something holds him back. Then his legs must not plan to go on
      const q = this.go ||= { x: 0, z: 0, b: 0 }, ex = a.tvx - q.x, ez = a.tvz - q.z, e = Math.hypot(ex, ez), k = Math.min(1, (a.acc || 12) * dt / (e || 1)), off = Math.hypot(a.vx - q.x - ex * k, a.vz - q.z - ez * k); q.b = off > 0.12 ? 0.2 : Math.max(0, q.b - dt); q.x = a.vx; q.z = a.vz; if (q.b > 0) { a.tvx = a.vx; a.tvz = a.vz; } }
    const sp = Math.hypot(m.vx, m.vz), low = m.cr || 0, limp = ease(s, 'limp', m.limp && sp > 0.15 ? 1 : 0, dt, 6), runs = !!m.run && sp > 1.6 && low < 0.6; this.follow(dt, a, yaw, null, runs); this.springs(dt); const rn = this.rn, rw = rn.w, rq = clamp((sp - 2) / 3.5, 0, 1), j = this.j;
    const w = {}; for (const k of WAYS) w[k] = ease(s, k, D[k] || 0, dt, SPEED[k] || 9); const aim = m.raise || 0, A = smooth(aim), sneak = clamp(sp / 1.5, 0, 1) * low, off = m.look ? wrap(m.look.yaw - yaw) : 0, hy = ease(s, 'hy', clamp(off, -1.5, 1.5), dt, 12), hp = ease(s, 'hp', m.look?.pitch || 0, dt, 12), kneel = w.kneel, sit = w.sit, cower = w.cower, breath = Math.sin(t * (m.puff ? 7 : 1.7)) * (m.puff ? 0.035 : 0.008);
    // the side step of a man with a bad leg: he falls into it and pushes off again
    const lp = limp * Math.max(0, Math.sin(2 * Math.PI * ((this.w.ph || 0) + (m.limp === 'legR' ? 0.5 : 0)))), ls = m.limp === 'legR' ? -1 : 1;
    const crawl = low * (0.40 + 0.03 * Math.sin(t * 5) * sneak), dash = (m.dash || 0) * rw; const tw = (m.twist || 0) * A, lean = 0.45 * (m.ln || 0);
    trunk(b, P, Q, yaw, {
      low: -0.024 * (this.up1 = ease(s, 'up1', sp < 0.3 && low < 0.1 ? 1 : 0, dt, 8)) + crawl + kneel * 0.40 + sit * 0.66 + cower * 0.16 + w.help * 0.12 + w.belly * 0.05 + w.reach * 0.03 + lp * 0.06 + Math.max(0, j.k) * 0.5 + dash * 0.10 + w.pick * 0.42, back: crawl * 0.40 + w.belly * 0.05 + cower * 0.05 + j.b + w.pick * 0.12 + sit * 0.05, side: -lean + j.s - (m.sideTwo || 0) * A,
      pitch: low * (0.50 + 0.08 * sneak) * (1 - 0.45 * A) + kneel * 0.16 + cower * 0.75 + w.help * 0.55 + w.belly * 0.42 + rw * (0.10 + 0.09 * rq + clamp(rn.acc, -8, 14) * 0.011) + dash * 0.30 + j.p + breath + w.pick * 0.85 + w.slump * 0.22 + (m.kickBack || 0) + sit * 0.12 - w.up * 0.04,
      twist: tw + rw * 0.13 * rn.swing(1) * (1 - A) + j.t + hy * 0.22 * (1 - A) + w.phone * 0.1, roll: j.r + lean * 0.42 + lp * 0.12 * ls, head: hp * 0.8 - low * 0.22 - cower * 0.25 - rw * 0.10 + w.slump * 0.25 - w.help * 0.05 + w.belly * 0.12, headYaw: hy * (0.78 + 0.22 * A) - tw * 0.98, hang: 0.35, feet: kneel > 0.02 || sit > 0.02 || w.pick > 0.02 ? this.feetDown(yaw, kneel, sit, w.pick) : null });
    rn.legs(b, P, Q, this.y);
    const sn = Math.sin(yaw), cs = Math.cos(yaw), F = (f, u, q) => [P[CH] + sn * f + cs * q, P[CH + 1] + u, P[CH + 2] + cs * f - sn * q], R = (i, q, k, e = E0, tws = 0) => { const sg = i ? -1 : 1; arm(b, P, Q, i, q[0], q[1], q[2], k, sn * e[0] + cs * e[2] * sg, e[1], cs * e[0] - sn * e[2] * sg, tws); };
    const L0 = m.hurtArm === 'armL', R0 = m.hurtArm === 'armR';
    { const hg = ease(s, 'hang', sp < 0.35 && !low && !kneel && !sit ? 1 : 0, dt, 6) * (1 - rw); if (hg > 0.02) for (const i of [0, 1]) R(i, F(0.035 + 0.012 * Math.sin(t * 0.7 + i * 2), -0.565, (i ? -1 : 1) * (0.226 + 0.006 * Math.sin(t * 0.9 + i))), hg * 0.9, [-1, -0.25, 0.35]); }
    if (rw > 0.02) for (const i of [0, 1]) { const q = this.pump(i, [0, 0, 0]); R(i, F(q[0], q[1], q[2]), rw * (1 - A), [-1, -0.45, 0.25]); }
    if (low > 0.02) { const g = 0.08 * Math.sin(t * 5.2) * sneak; R(0, F(0.36 + g, -0.30, 0.17), low * 0.8); R(1, F(0.36 - g, -0.30, -0.17), low * 0.8); }
    // the gun low at his side, shown: muzzle down and a little forward
    const gun = ease(s, 'gun', m.gun ? 1 : 0, dt, 14), two = m.two || 0; if (gun > 0.02 && !R0) { const c = low * 0.6, f = mix(0.13, 0.34, Math.max(c, rw * 0.5)), u = mix(-0.47, -0.27, Math.max(c, rw * 0.6)); if (two > 0.5) { R(1, F(0.16, -0.42 + 0.1 * c, -0.20), gun, [-1, -0.5, 0.6]); R(0, F(0.36, -0.36 + 0.1 * c, 0.02), gun, [-0.2, -1, 0.5]); } else R(1, F(f + 0.03 * Math.sin(t * 1.3), u, -0.28), gun, [-1, -0.35, 0.35]); }
    if (w.ready > 0.02 && !R0) { R(1, F(0.35, -0.20, -0.015), w.ready * (1 - A), [-0.6, -1, 0.75]); if (two > 0.5) R(0, F(0.52, -0.20, 0.04), w.ready * (1 - A), [0, -1, 0.5]); }
    if (w.up > 0.02) { const q = 0.012 * Math.sin(t * 9) * (m.shake || 0); if (!L0) R(0, F(0.16 + q, 0.40 + q, 0.33), w.up, [-0.1, -0.7, 1]); if (!R0) R(1, F(0.16 - q, 0.40 - q, -0.33), w.up, [-0.1, -0.7, 1]); }
    if (w.calm > 0.02) { const q = 0.02 * Math.sin(t * 2.3); if (!L0) R(0, F(0.44, 0.0 + q, 0.20), w.calm, [-0.3, -1, 0.6]); if (!R0 && !(m.gun && w.calm < 0.5)) R(1, F(0.42, -0.02 - q, -0.22), w.calm * (m.gun ? 0.2 : 1), [-0.3, -1, 0.6]); }
    if (cower > 0.02) { R(0, F(0.16, 0.30, 0.10), cower, [0.5, 0.2, 1]); R(1, F(0.16, 0.30, -0.10), cower, [0.5, 0.2, 1]); }
    if (w.point > 0.02) { const q = m.pointAt, yw = q ? wrap(Math.atan2(q[0] - P[AR], q[1] - P[AR + 2]) - yaw) : 0; R(1, [P[AR] + Math.sin(yaw + yw) * 0.55, P[AR + 1] - 0.02, P[AR + 2] + Math.cos(yaw + yw) * 0.55], w.point, [0, -1, 0.4]); }
    if (w.phone > 0.02) R(1, [P[HD] - cs * 0.10 + sn * 0.05, P[HD + 1] + 0.02, P[HD + 2] + sn * 0.10 + cs * 0.05], w.phone, [0.3, -1, 0.8]);
    if (w.temple > 0.02) R(0, [P[HD] + cs * 0.11 + sn * 0.05, P[HD + 1] + 0.07, P[HD + 2] - sn * 0.11 + cs * 0.05], w.temple, [0.4, -1, 0.8]);
    if (w.mouth > 0.02) R(0, [P[HD] + sn * 0.15 + cs * 0.02, P[HD + 1] + 0.01, P[HD + 2] + cs * 0.15 - sn * 0.02], w.mouth, [0, -1, 0.6]);
    if (w.reach > 0.02) { const q = m.reachK ?? 1; R(1, F(mix(0.18, 0.10, q), mix(-0.32, -0.20, q), mix(-0.20, 0.10, q)), w.reach, [-0.2, -0.8, 1]); }        // a hand goes into the coat
    if (w.help > 0.02 && m.helpAt) { const q = m.helpAt; R(0, [q[0] + cs * 0.14, q[1] + 0.12, q[2] - sn * 0.14], w.help, [0, -0.4, 1]); if (!m.gun || w.help > 0.8) R(1, [q[0] - cs * 0.14, q[1] + 0.12, q[2] + sn * 0.14], w.help, [0, -0.4, 1]); }
    if (w.pick > 0.02 && m.pickAt) { const q = m.pickAt; R(1, [q[0], q[1] + 0.08, q[2]], w.pick, [0, -0.2, 1]); }
    if (w.belly > 0.02) { R(0, F(0.17, -0.33, 0.05), w.belly, [0, -0.6, 1]); if (!m.gun) R(1, F(0.17, -0.27, -0.06), w.belly, [0, -0.6, 1]); }
    if (w.wave > 0.02) { const q = 0.16 * Math.sin(t * 4.2); R(0, F(0.42, 0.06, 0.42 + q), w.wave, [0, -0.7, 0.8]); R(1, F(0.42, 0.06, -0.42 - q), w.wave, [0, -0.7, 0.8]); }
    if (w.radio > 0.02) R(0, F(0.13, 0.12, 0.10), w.radio, [0.2, -1, 0.8]);
    // a hit arm hangs, the other hand holds it
    const ha = ease(s, 'ha', m.hurtArm ? 1 : 0, dt, 9); if (ha > 0.02) { const bad = R0 ? 1 : 0, e = 3 * (bad ? J.foreR : J.foreL), sg = bad ? -1 : 1; R(bad, F(0.10, -0.42, sg * 0.20), ha, [-0.7, -0.5, 0.5]); const q = [P[e] + sn * 0.04, P[e + 1] + 0.05, P[e + 2] + cs * 0.04]; if (!(bad === 0 && m.gun && aim > 0)) R(1 - bad, q, ha * (bad === 0 && m.gun ? 0 : 1) * (1 - w.up * 0.6), [0.2, -0.7, 0.8]); }
    const leg_ = m.limp ? ease(s, 'lg', sp < 0.3 && !m.gun && !w.up && !low ? 1 : 0, dt, 5) : 0; if (leg_ > 0.02) { const k = 3 * (m.limp === 'legR' ? J.thighR : J.thighL); R(m.limp === 'legR' ? 1 : 0, [P[k] + sn * 0.12, P[k + 1] - 0.18, P[k + 2] + cs * 0.12], leg_, [-0.4, -0.2, 1]); }
    if (m.act) this.actArms(m, F, R, dt); soften(b, P, Q, this.soft ||= {}, dt);
    // last: the arm that aims. Nothing holds it back; it is where the sights are
    if (aim > 0.001 && m.hold) this.aimArm(m, A, two, dt); else if (m.gun && gun > 0.02) this.hand(1, 1); this.gunPose(m, A, dt);
    // a long gun wants the other hand under its barrels, wherever the first one carries it
    const fk = ease(s, 'fore', m.gun === 'sawnoff' && !m.act && !L0 && !R0 ? 1 - Math.max(rw * 0.9, w.belly, w.up, w.calm, w.mouth, w.help, w.pick, w.point, w.phone) : 0, dt, 11); if (fk > 0.02 && this.gun.k) this.fore(fk);
  }
  /** the left hand lies under the wood of the short shotgun; the barrels rest in its palm */
  fore(k) {
    const { x, y, z, d, u } = this.gun, P = this.P, Q = this.Q, b = this.b, l = [u[1] * d[2] - u[2] * d[1], u[2] * d[0] - u[0] * d[2], u[0] * d[1] - u[1] * d[0]], f = [0, 1, 2].map(i => d[i] * 0.82 - l[i] * 0.55 + u[i] * 0.12), n = [0, 1, 2].map(i => u[i] * 0.88 - l[i] * 0.46), W = [x, y, z].map((c, i) => c + d[i] * 0.175 + u[i] * 0.014 - f[i] * 0.082 - n[i] * 0.040);
    { const ax = W[0] - P[AL], ay = W[1] - P[AL + 1], az = W[2] - P[AL + 2], e = Math.hypot(ax, ay, az) || 1, q = clamp(e - (b.uarm + b.farm) * 0.96, 0, 0.09) * k / e; P[AL] += ax * q; P[AL + 1] += ay * q; P[AL + 2] += az * q; } arm(b, P, Q, 0, W[0], W[1], W[2], k, l[0] * 0.55 - d[0] * 0.1, -1, l[2] * 0.55 - d[2] * 0.1); this.hand(0, 0.62, f, [-n[0], -n[1], -n[2]], k);
  }
  aimArm(m, A, two, dt) {
    const h = m.hold, { d, u, g } = h, l = [u[1] * d[2] - u[2] * d[1], u[2] * d[0] - u[0] * d[2], u[0] * d[1] - u[1] * d[0]], b = this.b, P = this.P, Q = this.Q, ey = m.elbow ?? 0.22; const wx = g[0] - d[0] * 0.075 - l[0] * 0.026 - u[0] * 0.016, wy = g[1] - d[1] * 0.075 - l[1] * 0.026 - u[1] * 0.016, wz = g[2] - d[2] * 0.075 - l[2] * 0.026 - u[2] * 0.016;
    // the shoulder goes forward with a long reach: the arm that aims is all but straight
    { const ax = wx - P[AR], ay = wy - P[AR + 1], az = wz - P[AR + 2], e = Math.hypot(ax, ay, az) || 1, q = clamp(e - (b.uarm + b.farm) * (m.gun === 'sawnoff' ? 0.90 : 0.994), m.gun === 'sawnoff' ? 0 : -0.05, 0.075) * A / e; P[AR] += ax * q; P[AR + 1] += ay * q; P[AR + 2] += az * q; }
    arm(b, P, Q, 1, wx, wy, wz, A, -l[0] * ey, -1, -l[2] * ey); this.hand(1, 1, [d[0] - u[0] * 0.10, d[1] - u[1] * 0.10, d[2] - u[2] * 0.10], l, A);
    const t2 = m.gun === 'sawnoff' ? 0 : m.braced || 0; if (t2 > 0.02 && !(m.hurtArm === 'armL')) { const f = 0.012, dn = -0.035, sd = 0.040; const x = g[0] + d[0] * f + u[0] * dn + l[0] * sd - d[0] * 0.05, y = g[1] + d[1] * f + u[1] * dn + l[1] * sd - d[1] * 0.05 - 0.03, z = g[2] + d[2] * f + u[2] * dn + l[2] * sd - d[2] * 0.05; arm(b, P, Q, 0, x, y, z, A * t2, l[0] * 0.5, -1, l[2] * 0.5); this.hand(0, 0.85, [d[0] - l[0] * 0.35, d[1] + 0.25, d[2] - l[2] * 0.35], [l[0], l[1] + 0.4, l[2]], A * t2); }
  }
  /** where the gun is and where it points, as drawn: out of the hand, or out of the sights when it is up */
  gunPose(m, A, dt) {
    const G = this.gun, P = this.P, Q = this.Q; if (!m.gun) { G.k = 0; return; } const dn = rot(Q, J.handR, 0, -1, 0), d = [dn[0], dn[1], dn[2]], up = rot(Q, J.handR, 0, 0, 1), u = [up[0], up[1], up[2]], lf = rot(Q, J.handR, 1, 0, 0), l = [lf[0], lf[1], lf[2]]; G.k = 1; const x = P[HR] + d[0] * 0.075 + l[0] * 0.026 + u[0] * 0.016, y = P[HR + 1] + d[1] * 0.075 + l[1] * 0.026 + u[1] * 0.016, z = P[HR + 2] + d[2] * 0.075 + l[2] * 0.026 + u[2] * 0.016;
    // the gun sits in the palm on its whole way up; only when the arm has all but arrived do the sights say where it is
    const far = A > 0.8 && m.hold ? Math.hypot(x - m.hold.g[0], y - m.hold.g[1], z - m.hold.g[2]) : 1, q0 = A > 0.8 ? smooth((A - 0.84) / 0.16) * (1 - smooth((far - 0.05) / 0.06)) : 0; if (q0 > 0.001) { const h = m.hold, q = q0; G.x = mix(x, h.g[0], q); G.y = mix(y, h.g[1], q); G.z = mix(z, h.g[2], q); for (let i = 0; i < 3; i++) { G.d[i] = mix(d[i], h.d[i], q); G.u[i] = mix(u[i], h.u[i], q); } } else { G.x = x; G.y = y; G.z = z; for (let i = 0; i < 3; i++) { G.d[i] = d[i]; G.u[i] = u[i]; } } const n = Math.hypot(...G.d) || 1; G.d[0] /= n; G.d[1] /= n; G.d[2] /= n; const k = G.u[0] * G.d[0] + G.u[1] * G.d[1] + G.u[2] * G.d[2]; for (let i = 0; i < 3; i++) G.u[i] -= k * G.d[i]; const e = Math.hypot(...G.u) || 1; for (let i = 0; i < 3; i++) G.u[i] /= e;
  }
  /** what both hands do at the coat and at the cylinder. m.act = { k, u } */
  actArms(m, F, R, dt) {
    const { k, u } = m.act; if (k === 'draw' || k === 'away') { const v = k === 'draw' ? u : 1 - u, i = smooth(v / 0.30) * (1 - smooth((v - 0.62) / 0.26)), o = smooth((v - 0.40) / 0.28) * (1 - smooth((v - 0.72) / 0.28)); R(1, F(mix(0.20, 0.09, smooth(v / 0.35)) + 0.10 * o, -0.24 + 0.03 * Math.sin(v * 20) * (1 - o) - 0.02 * o, mix(-0.10, 0.09, smooth(v / 0.35)) - 0.12 * o), Math.max(i, o * 0.8), [-0.3, -0.7, 1]); R(0, F(0.17, -0.10, 0.19), i * 0.95, [-0.2, -1, 0.7]); return; }
    // loading: both hands before the belly, the gun open in the right one
    const w = m.act.w ?? 1, dip = k === 'round' ? 1 - smooth(u / 0.30) + smooth((u - 0.86) / 0.14) * 0.6 : 0, push = k === 'round' ? smooth((u - 0.45) / 0.2) * (1 - smooth((u - 0.72) / 0.12)) : 0, flick = k === 'close' ? Math.sin(Math.PI * clamp(u, 0, 1)) : 0, tip = k === 'open' ? Math.sin(Math.PI * clamp((u - 0.4) / 0.6, 0, 1)) : 0; const sx = m.side ?? 0; if (m.hurtArm !== 'armR') R(1, F(0.33 + 0.03 * sx + 0.02 * push, -0.13 + 0.07 * tip + 0.05 * flick + 0.16 * sx, -0.07 - 0.26 * sx + 0.06 * flick), w, [-0.5, -1, 0.9]); if (m.hurtArm !== 'armL') R(0, F(mix(0.41 + 0.03 * sx - 0.03 * push, 0.10, dip), mix(-0.10 + 0.07 * tip + 0.17 * sx, -0.44, dip), mix(0.05 - 0.20 * sx, 0.21, dip)), w, [-0.2, -1, 0.9]); this.pinch = k === 'round' && u > 0.20 && u < 0.62 ? 1 : 0; if (k === 'round') this.hand(0, mix(0.75, 0.45, dip));
  }
  feetDown(yaw, kneel, sit, pick) {
    const P = this.P, sn = Math.sin(yaw), cs = Math.cos(yaw), o = this.sf ||= [[0, 0, 0], [0, 0, 0]]; for (let i = 0; i < 2; i++) { const s = i ? -0.13 : 0.13, a = 3 * (i ? J.footR : J.footL), x = P[a], z = P[a + 2], kf = i ? -0.42 : 0.30, k = kneel, sf = i ? 0.62 : 0.50; o[i][0] = mix(mix(x, P[0] + sn * kf + cs * s, k), P[0] + sn * sf + cs * s * 1.5, sit); o[i][1] = P[a + 1] + (i ? 0.03 * k : 0); o[i][2] = mix(mix(z, P[2] + cs * kf - sn * s, k), P[2] + cs * sf - sn * s * 1.5, sit); } return o;
  }
}
const NONE = {}, E0 = [0.1, -1, 0.5], WAYS = ['up', 'calm', 'cower', 'point', 'phone', 'mouth', 'reach', 'help', 'pick', 'belly', 'temple', 'wave', 'radio', 'kneel', 'sit', 'slump', 'ready'], SPEED = { up: 11, reach: 13, cower: 10, kneel: 6, sit: 4, ready: 13, pick: 9, help: 6, mouth: 12 };
export { J, NJ };
