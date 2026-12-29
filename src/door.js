// door.js - a door that a hand pushes open: takes the handle, goes with the leaf, lets go when he is through; then it falls shut slowly.
// Hung in a wall that runs along x (turned by yaw). It swings away from whoever comes.
import { J } from './body.js'; import { clamp, mix, sm, wrap } from './walker.js';
export class Door {
  /** x, z: middle of the opening on the floor; yaw: the way one goes through; width; hinge: 1 on his left, -1 on his right when going through along yaw */
  constructor(o = {}) { this.x = o.x || 0; this.z = o.z || 0; this.yaw = o.yaw || 0; this.w = o.width ?? 0.92; this.h = o.height ?? 2.03; this.hinge = o.hinge ?? 1; this.y = o.y || 0; this.a = 0; this.av = 0; this.hand = null; this.state = 'shut'; this.off = 0.03; }
  /** seen from the door: how far before (-) or behind (+) the wall, how far to the left of the middle */
  rel(x, z) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw), dx = x - this.x, dz = z - this.z; return [dx * s + dz * c, dx * c - dz * s]; }
  /** a point of the leaf: r from the hinge, off the face by f */
  point(r, f = 0) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw), u = this.hinge * (this.w / 2) - this.hinge * r * Math.cos(this.a) - this.hinge * f * Math.sin(this.a) * 0, q = r * Math.sin(this.a); const l = u, f0 = q + f * Math.cos(this.a); return [this.x + f0 * s + l * c, this.z + f0 * c - l * s]; }
  /** the handle on the side he stands (d: the way he goes): place of the wrist when the hand lies on it from above, and which way the hand points then */
  handle(d) { const S = Math.sin(this.yaw), C = Math.cos(this.yaw), r = this.w - 0.113, sa = Math.sin(this.a), ca = Math.cos(this.a), o = 0.150, l = this.hinge * (this.w / 2 - r * ca - d * o * sa), f = r * sa - d * o * ca, nl = d * this.hinge * sa, nf = d * ca; return [this.x + f * S + l * C, this.y + 1.062 - 0.024 * (this.press || 0), this.z + f * C - l * S, nf * S + nl * C, nf * C - nl * S]; }
  /** call before w.step(): may slow the wish, leads him to the middle, gives the hand its aim */
  step(dt, w, inp) {
    const [f, l] = this.rel(w.bx, w.bz), ws = Math.hypot(inp.vx, inp.vz), head = ws > 0.1 ? Math.atan2(inp.vx, inp.vz) : w.th, along = Math.cos(wrap(head - this.yaw)), dir = along >= 0 ? 1 : -1; inp.hand = null; if (this.led) { inp.face = inp.look = null; this.led = false; } let aim = this.a, k = 14, lim = 0.9;
    const [cf] = this.rel(w.cx, w.cz), far = 1.7 + 0.9 * Math.max(0, Math.hypot(w.ux, w.uz) - 1.6), near = Math.abs(l) < 0.8 + 0.4 * (far - 1.7) && Math.abs(along) > 0.6 && ws > 0.1;          // a runner sees to the door sooner
    if (this.state === 'shut' && near && f * dir > -far && f * dir < 0) { this.state = 'reach'; this.dir = dir; this.side = -this.hinge * dir; this.press = 0; }          // the hand on the side of the handle
    if (this.state !== 'shut') {
      const d = this.dir, F = f * d, B = cf * d, H = this.handle(d), i = this.side > 0 ? 0 : 1, G = w.gr && w.gr[i], ja = i ? 13 : 8, P = w.P, arm = w.b.uarm + w.b.farm, u = Math.hypot(w.ux, w.uz), reach = Math.hypot(H[0] - P[3 * ja], H[1] - P[3 * ja + 1], H[2] - P[3 * ja + 2]), A = Math.abs(this.a), back = dir !== d && ws > 0.1, come = back && F > 0.3 && F < far + 0.8, hand = { side: this.side, x: H[0], y: H[1], z: H[2], dx: H[3], dz: H[4] };
      if (this.state === 'reach') {
        if (reach < arm - 0.03 + 0.26 * u && !back) inp.hand = hand; if (G && G.k > 0.92 && G.gap < 0.03) { this.press = Math.min(1, this.press + dt / 0.12); if (this.press > 0.7) this.state = 'push'; } if (back || !near && F < -0.2) this.state = 'shut'; aim = 0;
      } else if (this.state === 'push') {
        if (!back) inp.hand = hand; this.press = Math.min(1, this.press + dt / 0.12); aim = d * Math.max(Math.atan2(B + 0.50 + 0.16 * u, this.w * 0.5), A); k = 12; if (ws < 0.1 && B < -0.35) aim = this.a;
        if (A > 0.98 || F > -0.20 && A > 0.4 || reach > arm + 0.03 && A > 0.45 || !near && F < -0.5 || back) { this.state = 'open'; this.t = 0; }
      } else {
        this.press = Math.max(0, this.press - dt / 0.15); this.t += dt;
        // comes he back while it still stands open, it stays open for him; is it nearly shut, it falls to first and he opens it anew from that side
        const pass = come ? A > 0.5 : F < 1.8 && F > (back ? -0.3 : -0.9); aim = pass ? d * 1.5 : 0; k = pass ? 7 : come ? 5 : 1.5; if (come) lim = 2.5;
        if (A < 0.015 && aim === 0) { this.state = 'shut'; this.a = this.av = 0; } else if (aim === 0 && near && F < 0 && F > -1.35 && this.dir === dir && A < 0.7) this.state = 'reach';
      }
      // he faces the door as long as his hand is busy there, and his eyes are at the handle before his hand is
      const D = this.yaw + (d < 0 ? Math.PI : 0), busy = !back && (this.state === 'reach' || this.state === 'push'); if (busy && ws > 0.1 && F > -1.1 && F < 0.2 && inp.face == null) { inp.face = D; this.led = true; }
      if (this.state === 'reach' && !back && F > -1.6 && !(G && G.k > 0.8) && inp.look == null) { const o = 3 * J.head, ex = H[0] - P[o], ey = P[o + 1] + 0.08 - H[1], ez = H[2] - P[o + 2]; inp.look = { yaw: w.th + clamp(0.65 * wrap(Math.atan2(ex, ez) - w.th), -0.9, 0.9), pitch: 0.45 * Math.atan2(ey, Math.hypot(ex, ez)) }; this.led = true; }
      // a shut door: he comes up to it no faster than his hand can open it
      const shut = 1 - sm((A - 0.25) / 0.5); if (come && A <= 0.5 && this.state === 'open') { const v = Math.min(ws, 0.14 + Math.max(0, F - 0.75) * 1.4), q = ws > 0.01 ? v / ws : 1; inp.vx *= q; inp.vz *= q; }
      if (F < 0.1 && !back && this.state !== 'shut' && shut > 0) { const v = this.state === 'push' ? Math.min(ws, 0.95) : Math.min(ws, 0.14 + Math.max(0, -F - 0.52) * (1.9 - 0.5 * w.run)), q = ws > 0.01 ? (ws + (v - ws) * shut) / ws : 1; inp.vx *= q; inp.vz *= q; }
      // led to a point ahead of him on the line he should take, with his own swing reckoned in: first in front of the handle, not of the hinges, then through the middle
      this.off += ((this.state === 'reach' || this.state === 'push' && A < 0.35 ? 0.13 : 0.02) - this.off) * (1 - Math.exp(-dt * 5));
      const W = Math.hypot(inp.vx, inp.vz), Fd = f * dir, m = Math.abs(along) > 0.4 && W > 0.01 && !(back && F < 0) ? sm((Fd + far + 0.05) / 0.4) * (1 - sm((Fd - 0.35) / 0.5)) : 0; if (m > 0) {
        const S = Math.sin(this.yaw), C = Math.cos(this.yaw), q = clamp((-this.hinge * this.off - l - 0.60 * (w.ux * C - w.uz * S)) / 0.60, -0.8, 0.8), n = W / Math.hypot(1, q), wf = mix(inp.vx * S + inp.vz * C, dir * n, m), wl = mix(inp.vx * C - inp.vz * S, q * n, m); inp.vx = wf * S + wl * C; inp.vz = wf * C - wl * S; }
    }
    if (this.state === 'shut') { aim = 0; k = 1.5; }          // left ajar because he turned away: it still falls to
    this.av += (k * k * (aim - this.a) - 2 * k * this.av) * dt; if ((this.state === 'open' || this.state === 'shut') && aim === 0) this.av = clamp(this.av, -lim, lim); this.a += this.av * dt;
    if (this.solid) {          // open, the leaf is a wall: [x0, x1, z0, z1] for whoever minds walls (door hung along x or z)
      const b = this.solid, L = this.hinge * this.w / 2, q = this.w * Math.sin(this.a), S = Math.sin(this.yaw), C = Math.cos(this.yaw), x0 = this.x + L * C, z0 = this.z - L * S, x1 = x0 + q * S, z1 = z0 + q * C;
      if (Math.abs(this.a) < 1.2) b[0] = b[1] = b[2] = b[3] = 1e3; else { b[0] = Math.min(x0, x1) - 0.02; b[1] = Math.max(x0, x1) + 0.02; b[2] = Math.min(z0, z1) - 0.02; b[3] = Math.max(z0, z1) + 0.02; }
    }
  }
}
