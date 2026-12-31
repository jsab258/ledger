// props.js - small things that can be shot: tins fly, crockery bursts, boards take holes, the sack swings, lamps go out.
import { clamp, hyp } from './util.js';
import { LANE } from './map.js';

/** upright drum of radius r and height h: where a ray enters it, or -1 */
function drum(q, ox, oy, oz, dx, dy, dz) { const mx = ox - q.x, mz = oz - q.z, a = dx * dx + dz * dz, b = mx * dx + mz * dz, c = mx * mx + mz * mz - q.r * q.r, h = b * b - a * c, y0 = q.y - q.h / 2, y1 = q.y + q.h / 2; if (h < 0 || a < 1e-9) return -1; const s = Math.sqrt(h), t = (-b - s) / a, u = (-b + s) / a; for (const v of [t]) { const y = oy + dy * v; if (v >= 0 && y >= y0 && y <= y1) return v; } if (Math.abs(dy) > 1e-6) for (const Y of [y0, y1]) { const v = (Y - oy) / dy; if (v >= Math.max(0, t) && v <= u) return v; } return -1; }

export class Prop {
  constructor(g, kind, x, y, z, o = {}) { const K = KINDS[kind]; Object.assign(this, { g, kind, x, z, r: K.r, h: K.h, cls: K.cls, stops: !!K.stops, less: K.less || 0, col: K.col, col2: K.col2, bit: K.bit, gone: false, vx: 0, vy: 0, vz: 0, a: 0, b: o.yaw || 0, wa: 0, wb: 0, rest: true, ...o }); this.y = y + this.h / 2; this.home = [this.x, this.y, this.z, this.b]; if (kind === 'sack') { this.len = o.len || 1.0; this.px = x; this.pz = z; this.py = y; this.sx = o.sx || 0; this.sz = o.sz || 0; this.vx = this.vz = 0; this.rest = false; this.swing(0); } }
  hit(ox, oy, oz, dx, dy, dz, max) { if (this.kind === 'lamp') { const mx = this.x - ox, my = this.y - oy, mz = this.z - oz, t = mx * dx + my * dy + mz * dz; if (t < 0 || t > max) return -1; return hyp(ox + dx * t - this.x, oy + dy * t - this.y, oz + dz * t - this.z) < this.r ? Math.max(0, t - this.r * 0.6) : -1; } return drum(this, ox, oy, oz, dx, dy, dz); }
  /** the bullet has gone through it, or into it */
  struck(h, gun) {
    const d = h.d, R = this.g.R, k = (gun === 'sawnoff' ? 0.45 * Math.min(6, h.count || 1) : 1), off = clamp((h.y - this.y) / (this.h / 2), -1, 1); if (this.kind === 'sack') { this.vx += d[0] * 0.85 * k; this.vz += d[2] * 0.85 * k; this.leaks = Math.min(3, (this.leaks || 0) + 1); return; }
    if (this.kind === 'lamp') { this.gone = true; this.g.say2('break', { prop: this, x: this.x, y: this.y, z: this.z, d, bits: 16 }); this.g.say2('noise', { what: 'glassCrack', x: this.x, z: this.z, gain: 0.8, reach: 10 }); const l = this.lamp; if (l) l.out = true; return; }
    if (this.cls === 'crock') { this.gone = true; this.g.say2('break', { prop: this, x: this.x, y: this.y, z: this.z, d, bits: this.kind === 'jug' || this.kind === 'pot' ? 22 : 14 }); return; }
    this.rest = false; this.vx = d[0] * R.span(2.4, 4.2) * k; this.vz = d[2] * R.span(2.4, 4.2) * k + R.span(-0.6, 0.6); this.vy = R.span(1.3, 2.6) * (1 - off * 0.7) + d[1]; this.wa = R.span(6, 17) * (off < 0 ? -1 : 1); this.wb = R.span(-6, 6); this.floor = 0; this.dents = (this.dents || 0) + 1;
  }
  swing() { const L = this.len; this.x = this.px + this.sx; this.z = this.pz + this.sz; this.y = this.py - Math.sqrt(Math.max(0.05, L * L - this.sx * this.sx - this.sz * this.sz)); }
  step(dt) {
    if (this.kind === 'sack') { const w = 9.8 / this.len; this.vx += (-w * this.sx - 0.10 * this.vx) * dt; this.vz += (-w * this.sz - 0.10 * this.vz) * dt; this.sx += this.vx * dt; this.sz += this.vz * dt; const m = hyp(this.sx, this.sz), q = this.len * 0.85; if (m > q) { this.sx *= q / m; this.sz *= q / m; this.vx *= 0.8; this.vz *= 0.8; } this.swing(); return; }
    if (this.rest || this.gone) return; this.vy -= 9.8 * dt; this.x += this.vx * dt; this.y += this.vy * dt; this.z += this.vz * dt; this.a += this.wa * dt; this.b += this.wb * dt; const f = this.r; if (this.y < f) { this.y = f; const v = -this.vy; if (v > 0.5) { this.vy = v * 0.36; this.g.say2('noise', { what: 'tin', x: this.x, z: this.z, gain: clamp(v * 0.13, 0.05, 0.5), reach: 7, rate: 1.05 + this.g.R() * 0.2 }); this.vx *= 0.65; this.vz *= 0.65; this.wa *= -0.5; } else { this.vy = 0; this.vx *= 1 - 2.4 * dt; this.vz *= 1 - 2.4 * dt; this.a += (Math.PI / 2 - this.a % Math.PI) * Math.min(1, dt * 12); this.wa = 0; this.roll = (this.roll || 0) + hyp(this.vx, this.vz) * dt / this.r; if (hyp(this.vx, this.vz) < 0.06) this.rest = true; } }
    const hit = this.g.place.push(this, this.r, this.y - this.h / 2, this.h); if (hit) { this.vx *= -0.35; this.vz *= -0.35; }
  }
  reset() { if (this.kind === 'sack') return; [this.x, this.y, this.z, this.b] = this.home; this.a = this.roll = 0; this.vx = this.vy = this.vz = 0; this.rest = true; this.gone = false; }
}
export const KINDS = {
  tin: { r: 0.050, h: 0.145, cls: 'tin', col: 0xb8b9b4, col2: 0x9a3b2f }, bigtin: { r: 0.078, h: 0.200, cls: 'tin', col: 0xb8b9b4, col2: 0x35608a }, mug: { r: 0.046, h: 0.100, cls: 'crock', col: 0xe6e0d0, col2: 0x3f6a8c, bit: 0.03 }, jug: { r: 0.075, h: 0.220, cls: 'crock', col: 0xd8cdb4, col2: 0x7c5a3c, bit: 0.05 }, plate: { r: 0.118, h: 0.236, cls: 'crock', col: 0xeae6da, col2: 0x4a6a9a, bit: 0.05 }, pot: { r: 0.095, h: 0.170, cls: 'crock', col: 0x6b3f2c, col2: 0x53301f, bit: 0.05 }, sack: { r: 0.19, h: 0.78, cls: 'sack', stops: true, col: 0xa58f66 }, lamp: { r: 0.17, h: 0.2, cls: 'glass', col: 0xfff0c8, bit: 0.03 },
};
/** what stands on the planks of the range */
export function rangeProps(g) {
  const L = [], x = LANE.x, put = (k, d, y, z, o) => L.push(new Prop(g, k, x - d, y, z, o)); ['tin', 'mug', 'tin', 'jug', 'tin', 'mug', 'tin'].forEach((k, i) => put(k, 3.2 + (i % 2) * 0.03, 0.86, 1.84 + i * 0.285)); ['bigtin', 'plate', 'pot', 'bigtin', 'plate', 'jug', 'bigtin'].forEach((k, i) => put(k, 8.2, 0.92, 1.66 + i * 0.35)); ['bigtin', 'pot', 'bigtin', 'plate', 'bigtin', 'jug'].forEach((k, i) => put(k, 15.2, 0.95, 1.6 + i * 0.44)); ['bigtin', 'bigtin', 'pot', 'bigtin'].forEach((k, i) => put(k, 25.0, 1.05, 1.8 + i * 0.6));
  L.push(new Prop(g, 'sack', x - 12, 2.52, 2.75, { len: 1.15, sz: 0.55, sx: 0.04 })); return L;
}
export function lampProps(g, map) { return map.lamps.filter(l => l.kind === 'arm').map(l => { const p = new Prop(g, 'lamp', l.x, l.y - 0.1, l.z); p.lamp = l; l.out = false; return p; }); }
