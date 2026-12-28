// draw.mjs seed : ten pairs for a round of the blind test, drawn by lot under a rule fixed beforehand: from every kind of movement so many, clip, window and view by chance.
// Left out: 77_01 (a crouching, sneaking person), 86_11 (stretching), steps and stairs (their floor cannot be seen in the recordings), look-abouts of 0.3 m/s.
const POOL = { slow: '07_04 08_04 37_01 91_10', walk: '02_01 05_01 06_01 07_01 08_01 12_01 16_15 35_01 35_28 38_01 39_01 43_01 45_01 46_01 49_01 55_04 69_01 82_11', fast: '07_12 82_12', run: '09_01 09_05 16_35 35_17', stop: '16_33 16_34 82_14 16_57 16_08', stand: '77_02 82_08:0:8 82_08:7.6:12', turn: '16_17 16_19 69_20 69_24 69_28 69_31 83_36 16_41', round: '36_02 39_11 47_01 69_06 38_04', spot: '69_13 69_16 69_18', long: '15_01 91_04 91_17' };
const PLAN = ['slow', 'walk', 'walk', 'fast', 'run', 'stop', 'stand', 'turn', 'round', 'spot'], VIEWS = ['side', 'sideR', 'back', 'back', 'front', 'q', 'fq'];
import { loadReal } from './shootreal.mjs';
let q = +process.argv[2] >>> 0; const dir = process.argv[3], rnd = () => { q = (q + 0x6D2B79F5) >>> 0; let t = q; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; for (let i = 0; i < 9; i++) rnd();
const used = new Set(), out = [];
for (const k of PLAN) { let c; do c = POOL[k].split(' ')[Math.floor(rnd() * POOL[k].split(' ').length)]; while (used.has(c)); used.add(c); const [clip, a0, z0] = c.split(':'), n = loadReal(dir, clip).F.length / 60, lo = a0 ? +a0 : 0, hi = z0 ? Math.min(+z0, n) : n, L = Math.min(hi - lo, 3.5 + 1.5 * rnd()), a = lo + (hi - lo - L) * rnd(); out.push(`${clip}:${VIEWS[Math.floor(rnd() * VIEWS.length)]}:${a.toFixed(2)}:${(a + L).toFixed(2)}`); }
for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
console.log(out.join(' '));
