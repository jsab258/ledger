// Cuts every recording into strokes of either hand (from one rest of the hand to the next) and notes what the body did. Writes data/strokes.json.
import fs from 'node:fs'; import { recordings } from './film.mjs'; import { joints, plants, headingAt, legLength } from '../machine/body.js'; import { NP, J } from '../machine/skel.js'; import { qrot } from '../machine/math.js';
const C = await recordings(), out = [];
export const LEG0 = 0.4 + 0.42 + .06;
for (const c of C.list) { const key = c.id + c.s, m = C.get(key), F = joints(m), T = m.T, k = LEG0 / legLength(m.off), pl = plants(m, F);
  const pal = {}; for (const S of ['Left', 'Right']) { const h = J[S + 'Hand'], a = new Float64Array(T * 3); for (let t = 0; t < T; t++) { const q = t * 92 + 4 * h, v = qrot([F.Q[q], F.Q[q + 1], F.Q[q + 2], F.Q[q + 3]], [S === 'Left' ? .085 : -.085, -.02, 0]); for (let i = 0; i < 3; i++) a[3 * t + i] = F.P[t * 69 + 3 * h + i] + v[i]; } pal[S] = a; }
  const sp = (A, w) => { const v = new Float64Array(T); for (let t = 0; t < T; t++) { const a = Math.max(0, t - w), b = Math.min(T - 1, t + w), d = (b - a) / 60; v[t] = Math.hypot(A[3 * b] - A[3 * a], A[3 * b + 1] - A[3 * a + 1], A[3 * b + 2] - A[3 * a + 2]) / d; } return v; };
  const rel = (A, t, t0) => { const y = -headingAt(m.pose, t0), s = Math.sin(y), c = Math.cos(y), dx = A[3 * t] - m.pose[t0 * NP], dz = A[3 * t + 2] - m.pose[t0 * NP + 2]; return [k * (c * dx + s * dz), k * A[3 * t + 1], k * (-s * dx + c * dz)].map(x => +x.toFixed(3)); };
  const up = (t, j) => { const q = t * 92 + 4 * j; return qrot([F.Q[q], F.Q[q + 1], F.Q[q + 2], F.Q[q + 3]], [0, 1, 0]); }, lean = t => { const u = up(t, J.Spine1); return +(Math.acos(Math.max(-1, Math.min(1, u[1]))) * 57.3).toFixed(0); };
  const ball = S => { const b = J[S + 'ToeBase'], a = new Float64Array(T * 3); for (let t = 0; t < T; t++) for (let i = 0; i < 3; i++) a[3 * t + i] = F.P[t * 69 + 3 * b + i]; return a; }, bl = ball('Left'), br = ball('Right');
  for (const S of ['Left', 'Right']) { const A = pal[S], O = pal[S === 'Left' ? 'Right' : 'Left'], v = sp(A, 3);
    // rests: local lows of the speed
    const low = [0]; for (let t = 4; t < T - 4; t++) { let ok = v[t] < .45; for (let d = -4; d <= 4 && ok; d++) if (v[t + d] < v[t] - 1e-9) ok = false; if (ok && t - low[low.length - 1] > 5) low.push(t); } low.push(T - 1);
    // join lows with no real movement between them
    const st = []; for (let i = 0; i + 1 < low.length; i++) { const a = low[i], b = low[i + 1]; let vm = 0; for (let t = a; t <= b; t++) vm = Math.max(vm, v[t]); const d = Math.hypot(A[3 * b] - A[3 * a], A[3 * b + 1] - A[3 * a + 1], A[3 * b + 2] - A[3 * a + 2]); if (vm > .45 && d > .12) st.push([a, b, vm, d]); }
    for (let [a, b, vm, d] of st) {
      // tighten: start when the hand really goes, end when it has really come
      let a1 = a; while (a1 < b && v[a1 + 1] < .12 * vm) a1++; let b1 = b; while (b1 > a1 && v[b1 - 1] < .12 * vm) b1--; if (b1 - a1 < 8 || b1 - a1 > 150) continue;
      let hold = 0; while (b1 + hold + 1 < T && v[b1 + hold + 1] < .28 && Math.hypot(A[3 * (b1 + hold)] - A[3 * b1], A[3 * (b1 + hold) + 1] - A[3 * b1 + 1], A[3 * (b1 + hold) + 2] - A[3 * b1 + 2]) < .06) hold++; let pre = 0; while (a1 - pre - 1 >= 0 && v[a1 - pre - 1] < .28 && pre < 200) pre++;
      let fl = 0, fr = 0; for (let t = a1; t <= b1; t++) { fl = Math.max(fl, Math.hypot(bl[3 * t] - bl[3 * a1], bl[3 * t + 1] - bl[3 * a1 + 1], bl[3 * t + 2] - bl[3 * a1 + 2])); fr = Math.max(fr, Math.hypot(br[3 * t] - br[3 * a1], br[3 * t + 1] - br[3 * a1 + 1], br[3 * t + 2] - br[3 * a1 + 2])); }
      const s = rel(A, a1, a1), e = rel(A, b1, a1), os = rel(O, a1, a1), oe = rel(O, b1, a1); const hip = t => +(m.pose[t * NP + 1] * k).toFixed(3), root = rel(Float64Array.from([0, 1, 2].map(i => m.pose[b1 * NP + i])), 0, a1);
      { const y = -headingAt(m.pose, a1), sn = Math.sin(y), cs = Math.cos(y), dx = m.pose[b1 * NP] - m.pose[a1 * NP], dz = m.pose[b1 * NP + 2] - m.pose[a1 * NP + 2]; root[0] = +(k * (cs * dx + sn * dz)).toFixed(3); root[2] = +(k * (-sn * dx + cs * dz)).toFixed(3); }
      out.push({ c: key, h: S[0], a: a1, b: b1, v: +vm.toFixed(2), s, e, os, oe, hip: [hip(a1), hip(b1)], go: [root[0], root[2]], lean: [lean(a1), lean(b1)], L: rel(bl, a1, a1), R: rel(br, a1, a1), feet: [+(fl * k).toFixed(3), +(fr * k).toFixed(3)], hold, pre }); } } }
fs.writeFileSync(new URL('../data/strokes.json', import.meta.url), '[\n' + out.map(o => JSON.stringify(o)).join(',\n') + '\n]');
console.log(out.length, 'strokes', fs.statSync(new URL('../data/strokes.json', import.meta.url)).size / 1e3, 'KB');
const q = (f, n) => { const r = out.filter(f); console.log(n, r.length); return r; };
q(o => o.e[1] > .95 && o.e[1] < 1.35 && o.e[2] > .4 && Math.max(...o.feet) < .06, 'standing, feet still, forward at chest height');
q(o => o.e[1] < .5 && o.hip[0] > .85 && o.e[2] > .15 && Math.max(...o.feet) < .06, 'standing to low');
q(o => o.e[1] > 1.6 && Math.max(...o.feet) < .1, 'high');
q(o => o.hip[0] < .7 && o.e[2] > .4, 'seated or low, forward');
q(o => o.hold > 15, 'with a hold of a quarter second');
for (const o of out.filter(o => o.e[1] > 1. && o.e[1] < 1.3 && o.e[2] > .45 && o.s[1] < .85 && Math.max(...o.feet) < .06 && o.hip[0] > .85).slice(0, 40)) console.log(o.c, o.h, (o.a / 60).toFixed(2), (o.b / 60).toFixed(2), 'v', o.v, 's', o.s.join(','), 'e', o.e.join(','), 'other', o.oe.join(','), 'lean', o.lean.join('>'), 'hold', o.hold);
