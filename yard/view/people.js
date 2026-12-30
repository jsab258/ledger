// people.js - the two men as bodies. The game says where a man is and what he is doing; here the walking man from src/ walks
// there, and what his hands and back do is laid over it. Reading him from his body alone is the point: calm, listening,
// searching, running, out of breath, holding on.
import { Walker, wrap } from '../../src/walker.js';
import { makeBody, J, NJ } from '../../src/body.js';
import { trunk, arm, leg, turn, clamp, mix, smooth } from './pose.js';

const QUICK = { accNow: 11, accWalk: 12, accRun: 15, accDown: 16, tauU: 0.07, jerkTau: 0.03, turnMax: 7, turnAcc: 60, turnSpot: 6, turnAcc0: 60 };
export const SHEETS = {
  frank: { body: { height: 1.80 }, sheet: { vigour: 1.1, looks: 0.3, headDown: 0.6, uneven: 0.8 }, seed: 11, how: QUICK },
  watch: { body: { height: 1.76, shoulderWidth: 0.108 }, sheet: { stride: 0.95, heavy: 1.3, round: 1.5, vigour: 0.9, sway: 1.3, toeD: 5, looks: 0, headDown: 0.7, standWide: 1.25 }, seed: 5, how: { ...QUICK, accNow: 6, accWalk: 7, turnSpot: 4, tauU: 0.12 } },
};

const ease = (o, k, to, dt, w) => { const v = o[k] ?? 0; return o[k] = v + (to - v) * (1 - Math.exp(-dt * w)); };

export class Person {
  constructor(kind, at) { const S = SHEETS[kind]; this.kind = kind; this.b = makeBody(S.body); this.w = new Walker(this.b, S.sheet, { seed: S.seed, x: at.x, z: at.z, yaw: at.yaw || 0, how: S.how }); this.P = new Float64Array(NJ * 3); this.Q = new Float64Array(NJ * 4); this.s = {}; this.sx = this.sz = 0; this.y = 0; this.t = 0; this.a = { ...at, vx: 0, vz: 0, tvx: 0, tvz: 0 }; this.hand = [0, 0, 0]; this.land = [false, false]; this.w.step(1 / 60, { vx: 0, vz: 0 }); this.P.set(this.w.P); this.Q.set(this.w.Q); }
  place(at) { this.w.reset(at.x, at.z, at.yaw || 0); this.sx = this.sz = 0; this.y = at.y || 0; this.s = {}; }
  /** walks after the man in the game: the same place, the same speed, feet that stand where they stand */
  follow(dt, a, face, look) {
    const w = this.w; if (Math.hypot(a.x - w.bx - this.sx, a.z - w.bz - this.sz) > 2.5) { this.place({ x: a.x, z: a.z, yaw: a.yaw }); } const ux = a.vx, uz = a.vz, gx = (a.tvx ?? ux) - ux, gz = (a.tvz ?? uz) - uz, d = Math.hypot(gx, gz), T = d / (a.acc || 12), k = 3.2, W = this.W ||= [0, 0, 0];
    const plan = (t, x, z, o) => { const u = Math.min(t, T), f = T > 1e-6 ? u / T : 1, c = T > 1e-6 ? (u * u / 2 + T * Math.max(0, t - T)) / T : t; o[0] = ux + gx * f + k * (a.x + ux * t + gx * c - x); o[1] = uz + gz * f + k * (a.z + uz * t + gz * c - z); const s = Math.hypot(o[0], o[1]); if (s < 0.16 && Math.hypot(ux, uz) < 0.1) { o[0] = o[1] = 0; } o[2] = face; };
    plan(0.05, w.bx, w.bz, W); this.inp ||= {}; const inp = this.inp; inp.vx = W[0]; inp.vz = W[1]; inp.face = face; inp.plan = plan; inp.look = look || null; w.step(dt, inp); this.land[0] = w.f[0].down && !this.d0; this.land[1] = w.f[1].down && !this.d1; this.d0 = w.f[0].down; this.d1 = w.f[1].down;
    // what the feet cannot make up at once is slipped, softly; a hand's breadth he may lag
    const ex = a.x - w.bx, ez = a.z - w.bz, e = Math.hypot(ex, ez), m = 0.10, q = e > m ? (e - m) / e : 0; this.sx += (ex * q - this.sx) * (1 - Math.exp(-dt * 14)); this.sz += (ez * q - this.sz) * (1 - Math.exp(-dt * 14)); this.P.set(w.P); this.Q.set(w.Q); this.y += ((a.y || 0) - this.y) * (1 - Math.exp(-dt * 26)); for (let j = 0; j < NJ; j++) { this.P[3 * j] += this.sx; this.P[3 * j + 1] += this.y; this.P[3 * j + 2] += this.sz; }
  }
  at(f, u, s, yaw, y0 = this.y) { const P = this.P, sn = Math.sin(yaw), cs = Math.cos(yaw), o = this.o3 ||= [0, 0, 0]; o[0] = P[0] + sn * f + cs * s; o[1] = y0 + u; o[2] = P[2] + cs * f - sn * s; return o; }        // a point before him: forward, up from the ground, to his left

  // ================================================================================================= Frank
  frank(dt, p, h) {
    this.t += dt; const s = this.s, b = this.b, P = this.P, Q = this.Q, A = p.act, k = A?.kind, u = A ? clamp(A.t / (A.dur || 1), 0, 1) : 0; const yaw = p.yaw, a = this.a; a.x = p.x; a.z = p.z; a.y = p.y; a.vx = p.vx; a.vz = p.vz; a.tvx = p.tvx ?? p.vx; a.tvz = p.tvz ?? p.vz; a.yaw = yaw; a.acc = 14; if (k === 'vault' || k === 'through') a.y = p.y * 0.55; this.follow(dt, a, yaw, p.view != null && p.speed < 0.3 ? { yaw: yaw + clamp(wrap(p.view - yaw), -1.1, 1.1), pitch: 0.05 } : null);
    const air = k === 'vault' || k === 'through' || k === 'climb' || k === 'mount' || k === 'drop', cr = ease(s, 'cr', p.crouch && !p.held && !air ? 1 : 0, dt, 15), on = ease(s, 'on', p.on ? 1 : 0, dt, 12), ln = ease(s, 'ln', p.lean ? 1 : 0, dt, 13), force = k === 'force' && A.go ? A.beat || 0 : 0, held = ease(s, 'held', p.held ? 1 : 0, dt, 18), work = ease(s, 'work', k === 'two' || k === 'pick' || k === 'unlock' || k === 'shut' || k === 'force' ? 1 : 0, dt, 18), low = ease(s, 'low', k === 'pick' && !A.high || k === 'two' && A.at ? 1 : 0, dt, 16), up = ease(s, 'up', air ? 1 : 0, dt, 20), run = ease(s, 'run', p.mode === 'run' ? 1 : 0, dt, 9);
    const crawl = cr * (0.36 + 0.05 * on), sneak = clamp(p.speed / 1.7, 0, 1) * cr; const wob = Math.sin(this.t * 1.9) * 0.01;
    trunk(b, P, Q, yaw, { low: crawl + low * 0.34 * (1 - cr) + held * 0.06 + (k === 'force' ? 0.08 : 0) + ln * 0.03 + 0.02 * Math.abs(Math.sin(this.t * 5)) * sneak, back: crawl * 0.42 + low * 0.10 - ln * 0.04 + force * -0.16, pitch: cr * (0.62 + 0.10 * sneak) + low * 0.55 * (1 - cr * 0.6) + work * 0.10 + force * 0.32 - ln * 0.05 + held * 0.25 + run * 0.06, head: -cr * 0.16 + wob, twist: force * -0.55 + (k === 'throw' ? this.throwTwist(u) : 0) + held * 0.5 * Math.sin(this.t * 13) * (p.held ? 1 : 0), roll: held * 0.12 * Math.sin(this.t * 9 + 1), headYaw: ln * clamp(p.view != null ? wrap(p.view - yaw) : 0, -1.2, 1.2) * 0.8, hang: 0.35 });
    // hands
    const R = (i, q, w, e = null, tw = 0) => { const sg = i ? -1 : 1, sn = Math.sin(yaw), cs = Math.cos(yaw); const ex = e ? e[0] : 0.1, ey = e ? e[1] : -1, es = e ? e[2] : 0.5; arm(b, P, Q, i, q[0], q[1], q[2], w, sn * ex + cs * es * sg, ey, cs * ex - sn * es * sg, tw); }, sh = P[3 * J.chest + 1] - this.y;
    if (cr > 0.02 && !work && !air) { const g = 0.10 * Math.sin(this.t * 5.2) * sneak; R(0, this.at(0.42 + g, sh - 0.30, 0.20, yaw).slice(), cr * 0.75); if (!p.tin) R(1, this.at(0.42 - g, sh - 0.30, -0.20, yaw).slice(), cr * 0.75); }
    if (ln > 0.02) { R(0, this.at(-0.06, sh - 0.52, 0.42, yaw).slice(), ln * 0.9, [-0.6, -0.4, 1]); if (!p.tin) R(1, this.at(-0.06, sh - 0.52, -0.42, yaw).slice(), ln * 0.9, [-0.6, -0.4, 1]); }
    const tin = ease(s, 'tin', p.tin ? 1 : 0, dt, 16); if (tin > 0.02 && !air) R(1, this.at(0.16, sh - 0.33, -0.27, yaw).slice(), tin, [-0.7, -0.6, 0.6]);
    if (work > 0.02) { const z = low > 0.4 ? 0.50 : k === 'pick' ? 1.35 : 1.08, m = k === 'two' ? 0.05 * Math.sin(this.t * 21) * (A.how === 'slow' ? 0.4 : 1) : 0, f = 0.52 + (k === 'two' ? -0.16 * clamp(A.p || 0, 0, 1) : 0) + m * 0.4; if (k === 'force') { R(1, this.at(0.30 + 0.1 * force, sh - 0.20, -0.10, yaw).slice(), work, [0.2, -0.4, 1]); R(0, this.at(0.34, 1.12, 0.05, yaw).slice(), work); } else { R(p.tin ? 0 : 1, this.at(f, z + m, p.tin ? 0.14 : -0.14, yaw).slice(), work); if (k === 'two') R(0, this.at(f - 0.02, z - 0.02, 0.18, yaw).slice(), work * (p.tin ? 0 : 0.85)); } }
    if (p.aim) { s.aim = Math.min(1, (s.aim || 0) + dt * 9); } else s.aim = Math.max(0, (s.aim || 0) - dt * 7); if (s.aim > 0.01 && k !== 'throw') { R(1, this.at(-0.20, sh + 0.22, -0.40, yaw).slice(), smooth(s.aim), [-0.5, -0.2, 1]); R(0, this.at(0.50, sh + 0.05, 0.16, yaw).slice(), smooth(s.aim) * 0.8); }
    if (k === 'throw') { const f = smooth((u - 0.12) / 0.34), g = smooth((u - 0.5) / 0.5); R(1, this.at(mix(-0.32, 0.62, f), sh + mix(0.30, 0.02 - 0.35 * g, f) + 0.28 * Math.sin(Math.PI * f), mix(-0.36, 0.06 * g - 0.10, f), yaw).slice(), 1 - 0.7 * smooth((u - 0.75) / 0.25), [-0.3, 0.1, 1]); }
    if (held > 0.02) { for (const i of [0, 1]) R(i, this.at(0.22 + 0.10 * Math.sin(this.t * 17 + i * 2), sh + 0.05 + 0.08 * Math.sin(this.t * 14 + i), (i ? -1 : 1) * 0.26, yaw).slice(), held * 0.9, [0.2, -0.2, 1]); }
    if (up > 0.02) this.fly(k, u, A, up, yaw, p, R, sh);
  }
  throwTwist(u) { return -0.7 * (1 - smooth((u - 0.10) / 0.32)) + 0.45 * smooth((u - 0.10) / 0.35) * (1 - smooth((u - 0.6) / 0.4)); }
  /** over a wall, through a window, up onto the van: legs and hands find their hold */
  fly(k, u, A, w, yaw, p, R, sh) {
    const b = this.b, P = this.P, Q = this.Q, g = (i, f, up_, s) => { const h = 3 * (i ? J.thighR : J.thighL), sn = Math.sin(yaw), cs = Math.cos(yaw), x = P[h] + sn * f + cs * s, y = P[h + 1] + up_, z = P[h + 2] + cs * f - sn * s; const a = 3 * (i ? J.footR : J.footL); leg(b, P, Q, i, mix(P[a], x, w), mix(P[a + 1], y, w), mix(P[a + 2], z, w), sn + cs * (i ? -0.3 : 0.3), 0.6, cs - sn * (i ? -0.3 : 0.3)); };
    if (k === 'vault' || k === 'through') { const q = Math.sin(Math.PI * clamp(u, 0, 1)); trunk(b, P, Q, yaw, { low: 0, pitch: 0.55 * q * w, roll: -0.35 * q * w, twist: 0.2 * q * w }); g(0, mix(0.05, 0.42, u), -0.86 + 0.52 * q, 0.10 + 0.30 * q); g(1, mix(-0.12, 0.30, u), -0.86 + 0.50 * q, 0.02 + 0.30 * q); if (u < 0.72) { R(1, this.at(mix(0.45, -0.25, u / 0.72), 1.16 - this.y + (p.y || 0) * 0 + 0.02, -0.18, yaw, 0).slice(), w * (1 - smooth((u - 0.5) / 0.22))); R(0, this.at(mix(0.5, 0.2, u), sh + 0.05, 0.42, yaw).slice(), w * 0.6); } }
    else if (k === 'climb' || k === 'mount') { const top = k === 'climb' ? 2.4 : A.y1 ?? 1.95, a = smooth(u / 0.16) * (1 - smooth((u - 0.42) / 0.16)), q = Math.sin(Math.PI * clamp((u - 0.25) / 0.6, 0, 1)); trunk(b, P, Q, yaw, { low: 0.30 * q * w, back: 0.12 * q, pitch: (0.15 + 0.75 * q) * w }); if (u < 0.92) { g(0, mix(0.05, 0.34, q), -0.84 + 0.42 * Math.max(q, 0.5 + 0.5 * Math.sin(u * 26)), 0.10); g(1, mix(0.0, 0.10, q), -0.84 + 0.36 * Math.max(q * 0.9, 0.5 - 0.5 * Math.sin(u * 26)), -0.10); } for (const i of [0, 1]) R(i, this.at(0.34, Math.max(top - this.y, 0.5), (i ? -1 : 1) * 0.22, yaw).slice(), Math.max(a, q * 0.7) * w, [0.3, -0.6, 0.6]); }
    else if (k === 'drop') { const q = Math.sin(Math.PI * u); trunk(b, P, Q, yaw, { low: 0.10 * q, pitch: 0.25 * q }); g(0, 0.12 * q, -0.88 + 0.14 * q, 0.10); g(1, 0.02, -0.88 + 0.10 * q, -0.10); for (const i of [0, 1]) R(i, this.at(0.25, sh - 0.05, (i ? -1 : 1) * 0.5, yaw).slice(), w * q); }
  }

  // ================================================================================================= the watchman
  watch(dt, m, prey) {
    this.t += dt; const s = this.s, b = this.b, P = this.P, Q = this.Q, a = this.a, yaw = m.yaw, po = m.posture; a.x = m.x; a.z = m.z; a.y = m.y || 0; a.vx = a.tvx = m.vx; a.vz = a.tvz = m.vz; a.yaw = yaw; a.acc = 6; const off = wrap(m.face - yaw); this.follow(dt, a, yaw, null);
    const sit = ease(s, 'sit', m.sitting ? 1 : 0, dt, 5), listen = ease(s, 'listen', po === 'listen' ? 1 : 0, dt, 9), search = ease(s, 'search', po === 'search' || po === 'guard' ? 1 : 0, dt, 7), run = ease(s, 'run', po === 'run' && m.speed > 2 ? 1 : 0, dt, 8), puff = ease(s, 'puff', po === 'puffed' ? 1 : 0, dt, 7), hold = ease(s, 'hold', po === 'hold' ? 1 : 0, dt, 14), stag = ease(s, 'stag', po === 'stagger' ? 1 : 0, dt, 12), mv = clamp(m.speed / 1.2, 0, 1);
    const heave = Math.sin(this.t * 6.5), tw = clamp(off, -1.25, 1.25);
    trunk(b, P, Q, yaw, { low: sit * 0.46 + puff * 0.16 + stag * 0.12 + hold * 0.05 + search * 0.04 + listen * 0.03, back: sit * 0.10 + puff * 0.16 - stag * 0.05, pitch: sit * 0.08 + puff * (0.95 + 0.06 * heave) - stag * 0.35 + search * 0.16 + listen * 0.08 + run * 0.10 + hold * 0.12, twist: tw * (0.30 + 0.12 * listen) * (1 - puff), headYaw: tw * 0.62 * (1 - puff) + (Math.abs(off) > 1.25 ? (off - tw) * 0.7 : 0), head: clamp(-m.pitch, -0.35, 0.4) * 0.45 - puff * 0.35 - listen * 0.06 + search * 0.03, roll: listen * 0.09, feet: sit > 0.3 ? this.sitFeet(yaw, sit) : null, hang: 0.30 });
    const sn = Math.sin(m.face), cs = Math.cos(m.face), f3 = (f, u, q) => { const c = 3 * J.chest; return [P[c] + sn * f + cs * q, P[c + 1] + u, P[c + 2] + cs * f - sn * q]; }, R = (i, q, w, e) => { const sg = i ? -1 : 1, ex = e ? e[0] : -0.2, ey = e ? e[1] : -1, es = e ? e[2] : 0.45; arm(b, P, Q, i, q[0], q[1], q[2], w, sn * ex + cs * es * sg, ey, cs * ex - sn * es * sg); };
    // the torch: low at the hip when he is easy, up at the shoulder when he is not
    const high = clamp(search + listen + run * 0.7, 0, 1), torch = ease(s, 'torch', m.torch && !puff ? 1 : 0, dt, 8), bob = 0.02 * Math.sin(this.t * 7) * mv; if (torch > 0.02) R(1, f3(mix(0.30, 0.34, high), mix(-0.24, 0.10, high) + bob, mix(-0.22, -0.24, high)), torch * (1 - hold), high > 0.5 ? [-0.3, -0.8, 0.8] : [-0.6, -0.9, 0.3]);
    if (listen > 0.02 && !hold) R(0, f3(0.10, 0.27, 0.17), listen * 0.92, [0.5, -0.3, 1]);                          // a hand behind his ear
    if (puff > 0.02) for (const i of [0, 1]) { const k = 3 * (i ? J.shinR : J.shinL); R(i, [P[k] + Math.sin(yaw) * 0.05, P[k + 1] + 0.05, P[k + 2] + Math.cos(yaw) * 0.05], puff, [-0.5, 0.1, 1]); }
    if (hold > 0.02 && prey) { const c = 3 * J.neck, q = prey.P; R(1, [q[c] - Math.sin(prey.a.yaw) * 0.08, q[c + 1] - 0.02, q[c + 2] - Math.cos(prey.a.yaw) * 0.08], hold, [0, -0.7, 0.8]); R(0, [q[c] + Math.cos(prey.a.yaw) * 0.16, q[c + 1] - 0.26, q[c + 2] - Math.sin(prey.a.yaw) * 0.16], hold * 0.9, [0, -0.7, 0.8]); }
    if (stag > 0.02) { R(0, f3(0.25, 0.10 + 0.1 * Math.sin(this.t * 11), 0.62), stag, [0, -0.2, 1]); R(1, f3(0.1, 0.18 - 0.1 * Math.sin(this.t * 11), -0.62), stag, [0, -0.2, 1]); }
    if (sit > 0.05) { const drink = po === 'tea' ? smooth(Math.sin(this.t * 0.9) * 2.5 - 1) : 0; const kn = 3 * J.shinL; R(0, [mix(P[kn], P[3 * J.head] + Math.sin(yaw) * 0.16, drink), mix(P[kn + 1] + 0.10, P[3 * J.head + 1] - 0.02, drink), mix(P[kn + 2], P[3 * J.head + 2] + Math.cos(yaw) * 0.16, drink)], sit * 0.95, [0, -0.6, 0.8]); const kr = 3 * J.shinR; R(1, [P[kr], P[kr + 1] + 0.08, P[kr + 2]], sit * 0.9 * (1 - torch), [0, -0.6, 0.8]); }
    if (po === 'door') R(0, f3(0.5, -0.22, 0.05), 0.8);
    const h = 3 * J.handR; this.hand[0] = P[h]; this.hand[1] = P[h + 1]; this.hand[2] = P[h + 2];
  }
  sitFeet(yaw, k) { const P = this.P, sn = Math.sin(yaw), cs = Math.cos(yaw), o = this.sf ||= [[0, 0, 0], [0, 0, 0]]; for (let i = 0; i < 2; i++) { const s = i ? -0.13 : 0.13, a = 3 * (i ? J.footR : J.footL); o[i][0] = mix(P[a], P[0] + sn * 0.42 + cs * s, k); o[i][1] = P[a + 1]; o[i][2] = mix(P[a + 2], P[2] + cs * 0.42 - sn * s, k); } return o; }
}
