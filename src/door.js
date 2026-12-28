// door.js - a door that a hand pushes open: takes the handle, goes with the leaf, lets go when he is through; then it falls shut slowly.
// Hung in a wall that runs along x (turned by yaw). It swings away from whoever comes.
import { clamp, sm, wrap } from './walker.js';
export class Door {
  /** x, z: middle of the opening on the floor; yaw: the way one goes through; width; hinge: 1 on his left, -1 on his right when going through along yaw */
  constructor(o = {}) { this.x = o.x || 0; this.z = o.z || 0; this.yaw = o.yaw || 0; this.w = o.width ?? 0.92; this.h = o.height ?? 2.03; this.hinge = o.hinge ?? 1; this.y = o.y || 0; this.a = 0; this.av = 0; this.hand = null; this.state = 'shut'; }
  /** seen from the door: how far before (-) or behind (+) the wall, how far to the left of the middle */
  rel(x, z) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw), dx = x - this.x, dz = z - this.z; return [dx * s + dz * c, dx * c - dz * s]; }
  /** a point of the leaf: r from the hinge, off the face by f */
  point(r, f = 0) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw), u = this.hinge * (this.w / 2) - this.hinge * r * Math.cos(this.a) - this.hinge * f * Math.sin(this.a) * 0, q = r * Math.sin(this.a); const l = u, f0 = q + f * Math.cos(this.a); return [this.x + f0 * s + l * c, this.z + f0 * c - l * s]; }
  /** the handle on the side he stands (d: the way he goes): place of the wrist that holds it */
  handle(d) { const S = Math.sin(this.yaw), C = Math.cos(this.yaw), r = this.w - 0.118, sa = Math.sin(this.a), ca = Math.cos(this.a), l = this.hinge * (this.w / 2 - r * ca - d * 0.105 * sa), f = r * sa - d * 0.105 * ca; return [this.x + f * S + l * C, this.y + 1.055 - 0.05 * (this.press || 0), this.z + f * C - l * S]; }
  /** call before w.step(): may slow the wish, leads him to the middle, gives the hand its aim */
  step(dt, w, inp) {
    const [f, l] = this.rel(w.bx, w.bz), ws = Math.hypot(inp.vx, inp.vz), head = ws > 0.1 ? Math.atan2(inp.vx, inp.vz) : w.th, along = Math.cos(wrap(head - this.yaw)), dir = along >= 0 ? 1 : -1; inp.hand = null; let aim = this.a, k = 14;
    const [cf] = this.rel(w.cx, w.cz), near = Math.abs(l) < 0.8 && Math.abs(along) > 0.6 && ws > 0.1;
    if (this.state === 'shut' && near && f * dir > -1.7 && f * dir < 0) { this.state = 'reach'; this.dir = dir; this.side = -this.hinge * dir; this.press = 0; }          // the hand on the side of the handle
    if (this.state !== 'shut') {
      const d = this.dir, F = f * d, B = cf * d, H = this.handle(d), i = this.side > 0 ? 0 : 1, G = w.gr && w.gr[i], ja = i ? 13 : 8, P = w.P, arm = w.b.uarm + w.b.farm, u = Math.hypot(w.ux, w.uz), reach = Math.hypot(H[0] - P[3 * ja], H[1] - P[3 * ja + 1], H[2] - P[3 * ja + 2]), A = Math.abs(this.a), hand = { side: this.side, x: H[0], y: H[1], z: H[2] };
      if (this.state === 'reach') {
        if (reach < arm + 0.12 + 0.36 * u) inp.hand = hand; if (G && G.k > 0.92 && G.gap < 0.03) { this.press = Math.min(1, this.press + dt / 0.12); if (this.press > 0.7) this.state = 'push'; } if (!near && F < -0.2) this.state = 'shut'; aim = 0;
      } else if (this.state === 'push') {
        inp.hand = hand; this.press = Math.min(1, this.press + dt / 0.12); aim = d * Math.max(Math.atan2(B + 0.40 + 0.10 * u, this.w * 0.5), A); k = 11; if (ws < 0.1 && B < -0.35) aim = this.a;
        if (A > 0.98 || reach > arm + 0.03 && A > 0.45 || !near && F < -0.5) { this.state = 'open'; this.t = 0; }
      } else {
        this.press = Math.max(0, this.press - dt / 0.15); this.t += dt; const pass = F < 0.95 && F > -0.9; aim = pass ? d * 1.5 : 0; k = pass ? 4.5 : 1.5;
        if (A < 0.015 && aim === 0) { this.state = 'shut'; this.a = this.av = 0; } else if (aim === 0 && near && F < 0 && F > -1.35 && this.dir === dir && A < 0.7) this.state = 'reach';
      }
      // a shut door: he comes up to it no faster than his hand can open it
      const shut = 1 - sm((A - 0.25) / 0.5); if (F < 0.1 && this.state !== 'shut' && shut > 0) { const v = this.state === 'push' ? Math.min(ws, 0.95) : Math.min(ws, 0.16 + Math.max(0, -F - 0.56) * 1.9), q = ws > 0.01 ? (ws + (v - ws) * shut) / ws : 1; inp.vx *= q; inp.vz *= q; }
      if (F > -1.6 && F < 0.6 && Math.abs(along) > 0.6 && ws > 0.1) { const ls = clamp(-(l + this.hinge * 0.03) * 1.8, -0.5, 0.5) * Math.min(1, ws); inp.vx += ls * Math.cos(this.yaw); inp.vz -= ls * Math.sin(this.yaw); }
    }
    this.av += (k * k * (aim - this.a) - 2 * k * this.av) * dt; if (this.state === 'open' && aim === 0) this.av = clamp(this.av, -0.9, 0.9); this.a += this.av * dt;
  }
}
