// log.mjs - a run written down as what the hands did, step by step. Played back it is the same run: for films and for looking up what went wrong.
import fs from 'node:fs'; import zlib from 'node:zlib';
const F = ['run', 'slow', 'use', 'crouch', 'lean', 'aim', 'fire', 'tear', 'drop'], r = (x, n) => Math.round(x * n) / n;
export class Log {
  constructor(opts) { this.o = { opts, steps: [] }; this.last = null; this.n = 0; }
  add(h, yaw = 0, pitch = 0.22) { let f = 0; F.forEach((k, i) => { if (h[k]) f |= 1 << i; }); const aim = f & (32 | 64), a = [r(h.mx, 200), r(h.mz, 200), f, r(yaw, 200), r(pitch, 200)]; if (aim) a.push(r(h.tx, 50), r(h.ty, 50), r(h.tz, 50)); const s = a.join(); if (s === this.last) this.o.steps[this.o.steps.length - 1][0]++; else this.o.steps.push([1, ...a]); this.last = s; this.n++; }
  save(file, more = {}) { Object.assign(this.o, more); fs.writeFileSync(file, zlib.gzipSync(JSON.stringify(this.o))); }
}
export const load = file => { const b = fs.readFileSync(file); return JSON.parse(b[0] === 0x1f ? zlib.gunzipSync(b) : b); };
/** the hands of every step. h is exactly what was written, so the run repeats to the last bit */
export function* hands(o) { for (const s of o.steps) { const h = { mx: s[1], mz: s[2], tx: s[6] ?? 0, ty: s[7] ?? 0, tz: s[8] ?? 0 }; F.forEach((k, i) => { h[k] = !!(s[3] & (1 << i)); }); if (o.look) h.look = s[4]; for (let i = 0; i < s[0]; i++) yield { h, yaw: s[4], pitch: s[5] }; } }
/** the bots round their wishes the same way before the game sees them */
export function even(h) { h.mx = r(h.mx, 200); h.mz = r(h.mz, 200); if (h.aim || h.fire) { h.tx = r(h.tx, 50); h.ty = r(h.ty, 50); h.tz = r(h.tz, 50); } else { h.tx = h.ty = h.tz = 0; } return h; }
