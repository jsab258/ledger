// util.js - small arithmetic everybody needs. y is up, yaw 0 looks along +z, +x is then on the left hand.
export const TAU = Math.PI * 2, D2R = Math.PI / 180;
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const mix = (a, b, t) => a + (b - a) * t;
export const smooth = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
export const wrap = a => { a = (a + Math.PI) % TAU; return a < 0 ? a + Math.PI : a - Math.PI; };
export const hyp = Math.hypot;
export const ease = (v, to, dt, rate) => v + (to - v) * (1 - Math.exp(-dt * rate));
/** goes from v to `to` by at most `by` */
export const toward = (v, to, by) => v < to ? Math.min(to, v + by) : Math.max(to, v - by);
/** even chance numbers out of a seed: the same seed, the same fight */
export function rng(seed) {
  let t = (seed >>> 0) || 1;
  const f = () => { t = (t + 0x6D2B79F5) >>> 0; let r = Math.imul(t ^ (t >>> 15), t | 1); r ^= r + Math.imul(r ^ (r >>> 7), r | 61); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; };
  f.span = (a, b) => a + (b - a) * f(); f.pick = a => a[Math.floor(f() * a.length)];
  /** round 0, spread 1 (bell curve) */
  f.bell = () => Math.sqrt(-2 * Math.log(1 - f() * 0.999999)) * Math.cos(TAU * f());
  f.shuffle = a => { const o = [...a]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
  return f;
}
/** slow wandering without repeat: a sum of sines, spread 1, worked out from the time alone */
export class Wander {
  constructor(R, parts) { let s = 0; this.w = parts.map(([hz, a]) => { s += a * a / 2; return [hz * R.span(0.86, 1.16) * TAU, a, R() * TAU]; }); this.k = 1 / Math.sqrt(s); }
  at(t) { let v = 0; for (const [w, a, p] of this.w) v += a * Math.sin(w * t + p); return v * this.k; }
}
