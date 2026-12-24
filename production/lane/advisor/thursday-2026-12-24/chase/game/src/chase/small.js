// Small sums the chase files share. No three.js, no clock, no Math.random.
// Axes as in car.js: x east, z south; a car faces (sin yaw, cos yaw), its LEFT is (cos yaw, -sin yaw); yaw grows when it turns left.
export const MPH = 0.44704, G = 9.81, TAU = Math.PI * 2;
export const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const wrap = a => { a = (a + Math.PI) % TAU; return a < 0 ? a + Math.PI : a - Math.PI; };
export const hyp = (a, b) => Math.sqrt(a * a + b * b);
export const mix = (a, b, t) => a + (b - a) * t;
export const round2 = x => Math.round(x * 100) / 100;

/** Chance that can be saved: the state is one whole number, kept in an object somebody else saves. */
export class Luck {
  constructor(seed = 1) { this.s = seed >>> 0; }
  next() { let t = (this.s = (this.s + 0x6D2B79F5) | 0); t = Math.imul(t ^ (t >>> 15), 1 | t); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  between(a, b) { return a + (b - a) * this.next(); }
  pick(list) { return list[Math.floor(this.next() * list.length)]; }
  /** about a bell curve, middle 0, width 1 */
  bell() { return (this.next() + this.next() + this.next() + this.next() - 2) * 1.73; }
}

/** nearest point of the piece a-b to p: share 0..1 along it */
export const along = (px, pz, ax, az, bx, bz) => { const dx = bx - ax, dz = bz - az, l = dx * dx + dz * dz; return l > 0 ? clamp(((px - ax) * dx + (pz - az) * dz) / l, 0, 1) : 0; };

/** how far a point lies outside a box that stands at (x, z) turned by yaw: 0 or less = inside. front/rear/half as a car's measures */
export function boxGap(px, pz, o) {
  const s = Math.sin(o.yaw), c = Math.cos(o.yaw), dx = px - o.x, dz = pz - o.z, u = dx * c - dz * s, v = dx * s + dz * c;
  const a = Math.abs(u) - o.half, b = v > 0 ? v - o.front : -v - o.rear;
  if (a <= 0 && b <= 0) return Math.max(a, b);
  return hyp(Math.max(a, 0), Math.max(b, 0));
}
