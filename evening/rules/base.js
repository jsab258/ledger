// Small helpers every rule file may use. Plain values in, plain values out.
export const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
export function copy(o) {
  if (o === null || typeof o !== 'object') return o;
  if (Array.isArray(o)) return o.map(copy);
  const c = {};
  for (const k in o) if (o[k] !== undefined) c[k] = copy(o[k]);
  return c;
}
export const far = (a, b) => Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.z - b.z) * (a.z - b.z));
// Chance only from the seed and a name: the same evening gives the same answer to the same question, in any order,
// before or after a save. Returns 0 up to but not 1.
export function roll(seed, name, N) {
  const s = String(seed) + '|' + name;
  let h = N.hash.start >>> 0;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), N.hash.times) >>> 0;
  h = Math.imul(h ^ (h >>> (N.clock.firstDay - 1)), N.hash.times) >>> 0;
  return h / N.hash.span;
}
export const pickOne = (list, seed, name, N) => list[Math.floor(roll(seed, name, N) * list.length)];
// A value moved by up to 'by' either way, fixed by the seed.
export const wobble = (value, by, seed, name, N) => value + Math.round((roll(seed, name, N) * N.clock.half - 1) * by);
export const round = (v, to) => Math.round(v * to) / to;
