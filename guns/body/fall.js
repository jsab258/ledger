// fall.js - a man goes down. Fifteen points with weight, held together by his bones; the muscles let go one after the other:
// the legs buckle, the trunk curls over the wound, a hand goes there, the ground takes him. No clip, so no two falls are the same.
import { J, NJ } from '../../src/body.js';
import { arm, leg, frame, lay, follow, clamp, mix, smooth, rot, turn } from './pose.js';

const [PE, CH, HD, SL, SR, EL, ER, HL, HR, IL, IR, KL, KR, AL, AR] = Array.from({ length: 15 }, (_, i) => i * 3);
const FROM = [J.pelvis, J.chest, J.head, J.armL, J.armR, J.foreL, J.foreR, J.handL, J.handR, J.thighL, J.thighR, J.shinL, J.shinR, J.footL, J.footR];
const RAD = [0.115, 0.12, 0.105, 0.075, 0.075, 0.05, 0.05, 0.04, 0.04, 0.09, 0.09, 0.065, 0.065, 0.07, 0.07], INV = [0.35, 0.40, 0.9, 0.6, 0.6, 1.4, 1.4, 2.0, 2.0, 0.5, 0.5, 0.9, 0.9, 1.3, 1.3];
const RODS = [[SL, EL], [EL, HL], [SR, ER], [ER, HR], [IL, KL], [KL, AL], [IR, KR], [KR, AR]], TRUNK = [[PE, IL, 1], [PE, IR, 1], [IL, IR, 1], [CH, SL, 1], [CH, SR, 1], [SL, SR, 1], [PE, CH, 1], [HD, CH, 0.9], [HD, SL, 0.35], [HD, SR, 0.35], [SL, IL, 0.22], [SR, IR, 0.22], [SL, IR, 0.12], [SR, IL, 0.12]];
const LIST = Array.from({ length: NJ - 1 }, (_, i) => i + 1);

export class Fall {
  /** b: the person, as he stands this moment. o: { vx vz, d: way of the shot, push m/s, at: height it struck, hold: seconds his legs still carry, how: 'curl' | 'loose', side } */
  constructor(b, o, R, place) {
    const P = b.P, n = 45; this.b = b.b; this.o = o; this.place = place; this.t = 0; this.p = new Float64Array(n); this.q = new Float64Array(n); FROM.forEach((j, i) => { for (let k = 0; k < 3; k++) this.p[3 * i + k] = P[3 * j + k]; }); this.p[HD + 1] += 0.09; const D = (a, c) => Math.hypot(this.p[a] - this.p[c], this.p[a + 1] - this.p[c + 1], this.p[a + 2] - this.p[c + 2]);
    this.rods = RODS.map(([a, c]) => [a, c, D(a, c)]); this.trunk = TRUNK.map(([a, c, k]) => [a, c, D(a, c), k]); this.up0 = [Math.max(D(IL, AL), D(IR, AR))]; this.R = R; this.hold = o.hold ?? 0.28; this.gone = this.hold + (o.buckle ?? 0.42); this.Q0 = Float64Array.from(b.Q); this.P0 = Float64Array.from(b.P); this.sleep = 0; this.quiet = false; this.seed = R() * 6; this.land = []; this.hit = false;
    const h = 1 / 180, d = o.d || [0, 0, 1], s = o.push || 0; for (let i = 0; i < 15; i++) { const y = this.p[3 * i + 1], k = Math.exp(-(((y - (o.at ?? 1.1)) / 0.36) ** 2)) * (i > 10 ? 0.15 : 1), v = [o.vx || 0, 0, o.vz || 0], w = i > 12 ? 0 : 1; this.q[3 * i] = this.p[3 * i] - (v[0] * w + d[0] * s * k) * h; this.q[3 * i + 1] = this.p[3 * i + 1] - d[1] * s * k * h; this.q[3 * i + 2] = this.p[3 * i + 2] - (v[2] * w + d[2] * s * k) * h; }
    this.side = o.side ?? (R() < 0.5 ? 1 : -1); this.lean = [R.span(-0.25, 0.25), R.span(-0.1, 0.35)]; this.feet = [[this.p[AL], this.p[AL + 2]], [this.p[AR], this.p[AR + 2]]]; const f = rot(b.Q, J.pelvis, 0, 0, 1); this.f0 = [f[0], f[2]];
  }
  /** which way his front points, from hips and shoulders */
  axes() { const p = this.p, u = [p[CH] - p[PE], p[CH + 1] - p[PE + 1], p[CH + 2] - p[PE + 2]], l = [p[IL] - p[IR] + (p[SL] - p[SR]) * 0.5, p[IL + 1] - p[IR + 1] + (p[SL + 1] - p[SR + 1]) * 0.5, p[IL + 2] - p[IR + 2] + (p[SL + 2] - p[SR + 2]) * 0.5], N = v => { const k = 1 / (Math.hypot(...v) || 1); return [v[0] * k, v[1] * k, v[2] * k]; }; const U = N(u), L = N(l), F = N([L[1] * U[2] - L[2] * U[1], L[2] * U[0] - L[0] * U[2], L[0] * U[1] - L[1] * U[0]]); return { U, L, F }; }
  step(h) {
    const p = this.p, q = this.q, t = this.t += h, tone = 1 - smooth((t - this.hold) / (this.gone - this.hold)), loose = this.o.how === 'loose', A = this.axes(), { U, L, F } = A, acc = new Float64Array(45); for (let i = 0; i < 15; i++) acc[3 * i + 1] = -9.8; if (tone > 0.02) for (const a of [PE, CH, HD, SL, SR, IL, IR]) acc[a + 1] += (loose ? 6.4 : 5.2) * tone;            // legs that give way still carry a part of him: he sinks, he does not drop
    const pull = (a, x, y, z, k, c = 0.0) => { acc[a] += (x - p[a]) * k; acc[a + 1] += (y - p[a + 1]) * k; acc[a + 2] += (z - p[a + 2]) * k; }, at = (f, u, l, o = PE) => [p[o] + F[0] * f + U[0] * u + L[0] * l, p[o + 1] + F[1] * f + U[1] * u + L[1] * l, p[o + 2] + F[2] * f + U[2] * u + L[2] * l];
    if (tone > 0.02 && !loose) { // still on his legs: tries to stay over his feet, folds over the wound
      const mx = (p[AL] + p[AR]) / 2, mz = (p[AL + 2] + p[AR + 2]) / 2, f = this.f0; acc[CH] += (p[PE] + f[0] * 0.22 - p[CH]) * 42 * tone; acc[CH + 2] += (p[PE + 2] + f[1] * 0.22 - p[CH + 2]) * 42 * tone; acc[CH + 1] += 7 * tone; acc[PE] += (mx - p[PE]) * 16 * tone; acc[PE + 2] += (mz - p[PE + 2]) * 16 * tone; }
    const curl = smooth((t - 0.12) / 0.3) * (loose ? 0.12 : 1), w = this.o.wound || [0.13, 0.14, 0.03]; { const a = at(w[0], w[1], w[2]); const k = 90 * curl * (this.quiet ? 0.6 : 1); pull(HL, ...a, k); const c = at(w[0], w[1] - 0.05, w[2] - 0.10); pull(HR, ...c, k * (this.o.oneHand ? 0.3 : 0.85)); }
    { const late = smooth((t - this.gone + 0.1) / 0.5) * (loose ? 0.1 : 1), a = at(0.34, -0.24, 0.10), c = at(0.24, -0.30, -0.08); const low = (j, q, k) => { acc[j] += (q[0] - p[j]) * k; acc[j + 2] += (q[2] - p[j + 2]) * k; acc[j + 1] += Math.min(0, q[1] - p[j + 1]) * k; }; low(KL, a, 26 * late); low(KR, c, 22 * late); const e = at(-0.02, -0.52, 0.10), g = at(-0.12, -0.60, -0.08); low(AL, e, 16 * late); low(AR, g, 13 * late); const hd = at(0.14, 0.66, 0); pull(HD, ...hd, 14 * late); }
    if (t > this.gone - 0.15 && !this.quiet) { const s = this.side * (loose ? 0.4 : 1.6) * (1 - smooth((t - this.gone - 0.5) / 0.4)); for (const a of [SL, SR, CH]) { acc[a] += L[0] * s * 1.6 + this.f0[0] * this.lean[1] * 3; acc[a + 2] += L[2] * s * 1.6 + this.f0[1] * this.lean[1] * 3; } }
    for (const a of [KL, KR, AL, AR]) { const o = p[a + 1] - Math.max(0.30, p[PE + 1] + (a === KL || a === KR ? 0.22 : 0.02)); if (o > 0) acc[a + 1] -= 90 * Math.min(o, 0.4) + 9 * (p[a + 1] - q[a + 1]) / h; }
    const damp = 1 - (this.quiet ? 6 : 1.1) * h; for (let i = 0; i < 45; i++) { const v = (p[i] - q[i]) * damp + acc[i] * h * h; q[i] = p[i]; p[i] += clamp(v, -0.12, 0.12); }
    const join = (a, c, len, k, min = false) => { let dx = p[c] - p[a], dy = p[c + 1] - p[a + 1], dz = p[c + 2] - p[a + 2]; const d = Math.hypot(dx, dy, dz) || 1e-6; if (min && d >= len) return; const wa = INV[a / 3], wc = INV[c / 3], e = (d - len) / d / (wa + wc) * k; dx *= e; dy *= e; dz *= e; p[a] += dx * wa; p[a + 1] += dy * wa; p[a + 2] += dz * wa; p[c] -= dx * wc; p[c + 1] -= dy * wc; p[c + 2] -= dz * wc; };
    // legs carry as long as there is strength in them: a strut that grows shorter
    const reach = mix(loose ? 0.30 : 0.40, this.up0[0], tone);
    for (let n = 0; n < 7; n++) {
      if (tone > 0.02) { join(IL, AL, reach, 0.55 * Math.min(1, tone * 2), true); join(IR, AR, reach * (1 - 0.06 * (1 - tone)), 0.55 * Math.min(1, tone * 2), true); }
      for (const [a, c, len, k] of this.trunk) join(a, c, len, k); for (const [a, c, len] of this.rods) join(a, c, len, 1); join(SL, HL, 0.22, 0.5, true); join(SR, HR, 0.22, 0.5, true); join(IL, AL, 0.36, 0.6, true); join(IR, AR, 0.36, 0.6, true); join(KL, KR, 0.13, 0.6, true); join(AL, AR, 0.12, 0.5, true); join(HD, PE, 0.50, 0.6, true); join(KL, CH, 0.24, 0.5, true); join(KR, CH, 0.24, 0.5, true); join(EL, CH, 0.17, 0.5, true); join(ER, CH, 0.17, 0.5, true);
      // a knee bends one way, an elbow the other
      for (const [a, k, c, s] of [[IL, KL, AL, 1], [IR, KR, AR, 1], [SL, EL, HL, -1], [SR, ER, HR, -1]]) { const mx = (p[a] + p[c]) / 2, my = (p[a + 1] + p[c + 1]) / 2, mz = (p[a + 2] + p[c + 2]) / 2, dt = ((p[k] - mx) * F[0] + (p[k + 1] - my) * F[1] + (p[k + 2] - mz) * F[2]) * s; if (dt < 0.02) { const e = (0.02 - dt) * 0.4 * s; p[k] += F[0] * e; p[k + 1] += F[1] * e; p[k + 2] += F[2] * e; } }
      this.solid(n === 6);
    }
    if (tone > 0.3) for (const [a, i] of [[AL, 0], [AR, 1]]) { const f = this.feet[i], k = 0.35 * tone; p[a] += (f[0] - p[a]) * k; p[a + 2] += (f[1] - p[a + 2]) * k; }
  }
  solid(last) {
    const p = this.p, q = this.q; for (let i = 0; i < 15; i++) { const a = 3 * i, r = RAD[i]; if (p[a + 1] < r) { if (last && !this.hit && i < 2) { this.hit = true; this.land.push(this.t); } p[a + 1] = r; const k = i > 12 ? 0.35 : 0.22; q[a] += (p[a] - q[a]) * k; q[a + 2] += (p[a + 2] - q[a + 2]) * k; if (q[a + 1] > p[a + 1]) q[a + 1] = p[a + 1] + (q[a + 1] - p[a + 1]) * 0.1; }
      if (i === 5 || i === 6 || !this.place) continue; for (const b of this.place.near(p[a], p[a + 2])) { if (b.y1 < p[a + 1] - r || b.y0 > p[a + 1] + r || b.kind === 'quayrail') continue; let x = p[a], z = p[a + 2]; if (b.g) { const g = b.g, dx = x - g.x, dz = z - g.z; x = dx * g.c - dz * g.s; z = dx * g.s + dz * g.c; } const e = [x - b.x0 + r, b.x1 + r - x, z - b.z0 + r, b.z1 + r - z, b.y1 + r - p[a + 1]]; if (e[0] <= 0 || e[1] <= 0 || e[2] <= 0 || e[3] <= 0 || e[4] <= 0) continue; let k = 0; for (let n = 1; n < 5; n++) if (e[n] < e[k]) k = n; if (k === 4) p[a + 1] = b.y1 + r; else { const sx = k === 0 ? -e[0] : k === 1 ? e[1] : 0, sz = k === 2 ? -e[2] : k === 3 ? e[3] : 0; if (b.g) { p[a] += sx * b.g.c + sz * b.g.s; p[a + 2] += -sx * b.g.s + sz * b.g.c; } else { p[a] += sx; p[a + 2] += sz; } } } }
  }
  /** puts the points back on his bones */
  pose(b, dt, m) {
    if (!this.quiet) { const n = 3; for (let i = 0; i < n; i++) this.step(dt / n); let v = 0; for (let i = 0; i < 45; i++) v = Math.max(v, Math.abs(this.p[i] - this.q[i]) * 180); this.sleep = v < 0.12 && this.t > this.gone + 0.4 ? this.sleep + dt : 0; if (this.sleep > 0.35 || this.t > 4) this.quiet = true; } else this.t += dt;
    const p = this.p, P = b.P, Q = b.Q, B = this.b, { U, L, F } = this.axes(), up = [p[HD] - p[CH], p[HD + 1] - p[CH + 1], p[HD + 2] - p[CH + 2]], sl = [p[SL] - p[SR], p[SL + 1] - p[SR + 1], p[SL + 2] - p[SR + 2]], hl = [p[IL] - p[IR], p[IL + 1] - p[IR + 1], p[IL + 2] - p[IR + 2]], br = (m.still ? 0 : 0.022) * Math.sin(this.t * (m.pain ? 4.2 : 2.4) + this.seed);
    P[0] = p[PE]; P[1] = p[PE + 1]; P[2] = p[PE + 2]; const set = (j, u, l, k = 1) => { frame(Q, j, u[0], u[1], u[2], l[0], l[1], l[2]); lay(Q, j, k); }; const mid = (a, c, t) => a.map((v, i) => v + (c[i] - v) * t), n = v => { const k = 1 / (Math.hypot(...v) || 1); return v.map(x => x * k); }, h0 = n(hl), s0 = n(sl), H = n(up);
    set(J.pelvis, U, h0); set(J.spine, U, mid(h0, s0, 0.35)); set(J.loin, U, mid(h0, s0, 0.7)); set(J.chest, mid(U, H, 0.18), s0); set(J.neck, mid(U, H, 0.7), s0); set(J.head, H, s0); set(J.crown, H, s0); for (const j of [J.clavL, J.clavR]) set(j, U, s0); turn(Q, J.chest, s0[0], s0[1], s0[2], br); turn(Q, J.head, s0[0], s0[1], s0[2], (this.quiet ? br * 1.5 : 0) + 0.15); follow(B, P, Q, LIST);
    // limbs: to where the points of hands and feet are, bent the way elbows and knees are
    const el = (i, s, e, h) => { const mx = (p[s] + p[h]) / 2, my = (p[s + 1] + p[h + 1]) / 2, mz = (p[s + 2] + p[h + 2]) / 2; arm(B, P, Q, i, p[h], Math.max(0.045, p[h + 1]), p[h + 2], 1, p[e] - mx - F[0] * 0.03, p[e + 1] - my, p[e + 2] - mz - F[2] * 0.03); }, kn = (i, s, k, a) => { const mx = (p[s] + p[a]) / 2, my = (p[s + 1] + p[a + 1]) / 2, mz = (p[s + 2] + p[a + 2]) / 2, jf = i ? J.footR : J.footL, sx = p[k] - p[a], sy = p[k + 1] - p[a + 1], sz = p[k + 2] - p[a + 2]; const onfoot = p[a + 1] < 0.10 && sy > 0.25 ? 1 : 0, u = onfoot ? [0, 1, 0] : n([sx, sy, sz]); let fl = n(hl); set(jf, u, fl, 0.6); for (let q = 0; q < 4; q++) Q[4 * jf + 4 + q] = Q[4 * jf + q]; leg(B, P, Q, i, p[a], Math.max(0.05, p[a + 1]), p[a + 2], p[k] - mx + F[0] * 0.02, p[k + 1] - my + 0.01, p[k + 2] - mz + F[2] * 0.02); };
    el(0, SL, EL, HL); el(1, SR, ER, HR); kn(0, IL, KL, AL); kn(1, IR, KR, AR); const f = this.quiet ? 0.5 : 0.35; b.hand(0, f); b.hand(1, f);
    // the first tenth of a second he comes out of the pose he had; getting up he goes back into one
    const k = 1 - smooth(this.t / 0.10); if (k > 0) blend(P, Q, this.P0, this.Q0, k * 0.5); b.y = 0;
  }
}
const inQ = new Float64Array(4);
/** mixes a kept pose into the present one: k 1 = only the kept one */
export function blend(P, Q, P0, Q0, k) { for (let i = 0; i < P.length; i++) P[i] = mix(P[i], P0[i], k); for (let j = 0; j < NJ; j++) { const o = 4 * j; let d = 0; for (let i = 0; i < 4; i++) d += Q[o + i] * Q0[o + i]; const s = d < 0 ? -1 : 1; let l = 0; for (let i = 0; i < 4; i++) { inQ[i] = Q[o + i] * (1 - k) + s * Q0[o + i] * k; l += inQ[i] ** 2; } l = 1 / Math.sqrt(l); for (let i = 0; i < 4; i++) Q[o + i] = inQ[i] * l; } }
export { CH, PE, HD };
