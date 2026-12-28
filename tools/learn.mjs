// What people do with their whole body when a hand goes somewhere: the spread of joint changes between two moments of one recording while both feet stand.
// Writes data/prior.json: three spreads (one hand, both hands, sitting) of 72 numbers (hips 3, 23 joints x 3), and the range of every joint.
import fs from 'node:fs'; import { recordings } from './film.mjs'; import { joints, plants, cut, headingAt, mirrorOff } from '../machine/body.js'; import { NJ, NP, J, NAMES, MIRROR } from '../machine/skel.js'; import { qlog, qmul, qinv, qrot, yawq } from '../machine/math.js';
const C = await recordings(), N = 72, skip = /33_0|22_14|22_15|22_16|20_1[03]|86_01|143_24|127_|13_33|14_33|143_37|81_14|86_13|40_06|41_08/;
const S = { one: new Float64Array(N * N), both: new Float64Array(N * N), sit: new Float64Array(N * N) }, W = { one: 0, both: 0, sit: 0 }, count = { one: 0, both: 0, sit: 0 };
const mirrorD = d => { const r = new Float64Array(N); r[0] = -d[0]; r[1] = d[1]; r[2] = d[2]; for (let j = 0; j < NJ; j++) { const m = 3 + 3 * MIRROR[j], a = 3 + 3 * j; r[m] = d[a]; r[m + 1] = -d[a + 1]; r[m + 2] = -d[a + 2]; } return r; };
for (const c of C.list) { if (skip.test(c.id)) continue; const m = C.get(c.id + c.s), F = joints(m), pl = plants(m, F), T = m.T, stand = pl.map(L => { const u = new Int16Array(T).fill(-1); L.forEach((p, i) => u.fill(i, p.a, p.b + 1)); return u; });
  const hipH = m.off[1] ; const leg = Math.hypot(m.off[6], m.off[7], m.off[8]) + Math.hypot(m.off[9], m.off[10], m.off[11]);
  for (const lag of [18, 36, 60, 100]) for (let t = 0; t + lag < T; t += 6) { const u = t + lag; if (stand[0][t] < 0 || stand[0][t] !== stand[0][u] || stand[1][t] < 0 || stand[1][t] !== stand[1][u]) continue;
    const q = yawq(-headingAt(m.pose, t)), dr = qrot(q, [m.pose[u * NP] - m.pose[t * NP], m.pose[u * NP + 1] - m.pose[t * NP + 1], m.pose[u * NP + 2] - m.pose[t * NP + 2]]), d = new Float64Array(N); d[0] = dr[0]; d[1] = dr[1]; d[2] = dr[2];
    for (let j = 0; j < NJ; j++) { const a = t * NP + 3 + 4 * j, b = u * NP + 3 + 4 * j, v = qlog(qmul(qinv([m.pose[a], m.pose[a + 1], m.pose[a + 2], m.pose[a + 3]]), [m.pose[b], m.pose[b + 1], m.pose[b + 2], m.pose[b + 3]])); d[3 + 3 * j] = v[0]; d[4 + 3 * j] = v[1]; d[5 + 3 * j] = v[2]; }
    let big = 0; for (let i = 3; i < N; i++) big = Math.max(big, Math.abs(d[i])); if (big > 2.2) continue;
    const h = k => { const i = t * 69 + 3 * k, o = u * 69 + 3 * k; return Math.hypot(F.P[o] - F.P[i], F.P[o + 1] - F.P[i + 1], F.P[o + 2] - F.P[i + 2]); }, l = h(J.LeftHand), r = h(J.RightHand), mx = Math.max(l, r); if (mx < .12) continue;
    const sit = m.pose[t * NP + 1] < leg * .78 && m.pose[u * NP + 1] < leg * .78; const kind = sit ? 'sit' : Math.min(l, r) < .4 * mx ? 'one' : 'both', w = 1 / (mx * mx + .04);
    const add = v => { const M = S[kind]; for (let i = 0; i < N; i++) { const a = v[i] * w; if (a) for (let k = 0; k <= i; k++) M[i * N + k] += a * v[k]; } W[kind] += w; };
    // the working hand is always the right one in 'one'
    if (kind === 'one') add(l > r ? mirrorD(d) : d); else { add(d); add(mirrorD(d)); } count[kind]++; } }
const out = {}; for (const k in S) { const M = S[k], r = []; for (let i = 0; i < N; i++) for (let q = 0; q <= i; q++) r.push(+(M[i * N + q] / W[k]).toExponential(3)); out[k] = r; const sd = i => Math.sqrt(M[i * N + i] / W[k]); console.log(k, count[k], 'pairs; hips m', [0, 1, 2].map(i => sd(i).toFixed(3)).join(' '), '|', NAMES.map((n, j) => n + ' ' + [0, 1, 2].map(a => (sd(3 + 3 * j + a) * 57.3).toFixed(0)).join('/')).join(', ')); }
fs.writeFileSync(new URL('../data/prior.json', import.meta.url), JSON.stringify(out)); console.log(fs.statSync(new URL('../data/prior.json', import.meta.url)).size / 1e3, 'KB');
