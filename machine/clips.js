// Opens the packed recordings.
import { NJ, NP } from './skel.js';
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
    const m = { id: key, what: c.what, T: c.T, fps: 60, off, pose }; cache.set(key, m); return m;
  };
  return { list: index.clips, get, has: k => by.has(k) };
}
