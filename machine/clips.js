// Opens the packed recordings.
import { NJ, NP } from './skel.js';
// a recording that ran at double speed: a picture is set between every two (smooth curve through four)
function twice(A, T) { const O = new Float32Array((2 * T - 1) * NP), g = t => Math.max(0, Math.min(T - 1, t)) * NP; for (let t = 0; t < T; t++) { O.set(A.subarray(t * NP, t * NP + NP), 2 * t * NP); if (t + 1 >= T) break; const o = (2 * t + 1) * NP, a = g(t - 1), b = g(t), c = g(t + 1), d = g(t + 2), k = [-.0625, .5625, .5625, -.0625]; for (let i = 0; i < 3; i++) O[o + i] = A[a + i] * k[0] + A[b + i] * k[1] + A[c + i] * k[2] + A[d + i] * k[3]; for (let j = 0; j < NJ; j++) { const q = 3 + 4 * j, sg = x => { let s = 0; for (let i = 0; i < 4; i++) s += A[x + q + i] * A[b + q + i]; return s < 0 ? -1 : 1; }, sa = sg(a), sc = sg(c), sd = sg(d); let l = 0; for (let i = 0; i < 4; i++) { const v = A[a + q + i] * k[0] * sa + A[b + q + i] * k[1] + A[c + q + i] * k[2] * sc + A[d + q + i] * k[3] * sd; O[o + q + i] = v; l += v * v; } l = 1 / Math.sqrt(l); for (let i = 0; i < 4; i++) O[o + q + i] *= l; } } return even(O, 2 * T - 1); }
// the pictures in between are calmer than the true ones: one light pass takes that beat out
function even(A, T) { const O = A.slice(); for (let t = 1; t < T - 1; t++) { const b = t * NP, a = b - NP, c = b + NP; for (let i = 0; i < 3; i++) O[b + i] = .25 * A[a + i] + .5 * A[b + i] + .25 * A[c + i]; for (let j = 0; j < NJ; j++) { const q = 3 + 4 * j; let sa = 0, sc = 0, l = 0; for (let i = 0; i < 4; i++) { sa += A[a + q + i] * A[b + q + i]; sc += A[c + q + i] * A[b + q + i]; } sa = sa < 0 ? -.25 : .25; sc = sc < 0 ? -.25 : .25; for (let i = 0; i < 4; i++) { const v = sa * A[a + q + i] + .5 * A[b + q + i] + sc * A[c + q + i]; O[b + q + i] = v; l += v * v; } l = 1 / Math.sqrt(l); for (let i = 0; i < 4; i++) O[b + q + i] *= l; } } return O; }
export function openClips(index, buffer) {
  const by = new Map();
  for (const c of index.clips) by.set(c.id + c.s, c);
  const cache = new Map();
  const get = key => {
    if (cache.has(key)) return cache.get(key);
    const c = by.get(key); if (!c) throw new Error('no recording ' + key);
    const root = new Float32Array(buffer.slice(c.at, c.at + c.T * 12)), q = new Int16Array(buffer.slice(c.at + c.T * 12, c.at + c.T * 12 + c.T * NJ * 8));
    const pose = new Float32Array(c.T * NP);
    for (let t = 0; t < c.T; t++) {
      const a = t * NP; pose[a] = root[3 * t]; pose[a + 1] = root[3 * t + 1]; pose[a + 2] = root[3 * t + 2];
      for (let j = 0; j < NJ; j++) { const i = (t * NJ + j) * 4, x = q[i], y = q[i + 1], z = q[i + 2], w = q[i + 3], l = 1 / Math.hypot(x, y, z, w), o = a + 3 + 4 * j; pose[o] = x * l; pose[o + 1] = y * l; pose[o + 2] = z * l; pose[o + 3] = w * l; }
    }
    const off = new Float64Array(NJ * 3); c.off.forEach((o, j) => { off[3 * j] = o[0]; off[3 * j + 1] = o[1]; off[3 * j + 2] = o[2]; });
    const m = { id: key, what: c.what, T: c.T, fps: 60, off, pose }; if (c.slow === 2) { m.pose = twice(pose, c.T); m.T = 2 * c.T - 1; } cache.set(key, m); return m;
  };
  return { list: index.clips.map(c => ({ ...c, T: c.slow === 2 ? 2 * c.T - 1 : c.T })), get, has: k => by.has(k) };
}
