// Builds the grey figure once: body and hand as smooth skins over the skeleton (data/body.json, about 400 KB). No model from outside.
import fs from 'node:fs';
const idx = JSON.parse(fs.readFileSync(new URL('../data/clips.json', import.meta.url)));
const NJ = idx.names.length, J = Object.fromEntries(idx.names.map((n, i) => [n, i])), PAR = idx.parent;
// mean skeleton over people, left and right made alike
const seen = {}, off = Array.from({ length: NJ }, () => [0, 0, 0]);
for (const c of idx.clips) seen[c.id.split('_')[0] + c.s] = c.off;
const people = Object.values(seen); for (const o of people) o.forEach((v, j) => v.forEach((x, k) => off[j][k] += x / people.length));
for (let j = 0; j < NJ; j++) { const n = idx.names[j]; if (n.startsWith('Left')) { const r = J[n.replace('Left', 'Right')], a = off[j], b = off[r], m = [(a[0] - b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]; off[j] = m; off[r] = [-m[0], m[1], m[2]]; } else if (!n.startsWith('Right')) off[j][0] = 0; }
const P = []; for (let j = 0; j < NJ; j++) { const p = PAR[j]; P[j] = p < 0 ? [0, 0, 0] : P[p].map((v, k) => v + off[j][k]); }
// the skin is laid on in an easy stance (arms half lowered, legs under the hips), not in the T of the recordings: shoulders and hips fold less
const REST = P.map(p => [...p]), BR = Array.from({ length: NJ }, () => 0); // turn about z of each joint in that stance
for (const [L, s] of [['Left', 1], ['Right', -1]]) { for (const n of ['Arm', 'ForeArm', 'Hand']) BR[J[L + n]] = -s * 48 * Math.PI / 180; for (const n of ['UpLeg', 'Leg']) BR[J[L + n]] = -s * 14 * Math.PI / 180; }
for (let j = 1; j < NJ; j++) { const p = PAR[j], a = BR[p], o = off[j]; P[j] = [P[p][0] + o[0] * Math.cos(a) - o[1] * Math.sin(a), P[p][1] + o[0] * Math.sin(a) + o[1] * Math.cos(a), P[p][2] + o[2]]; }
console.log(people.length, 'people; mean skeleton', idx.names.map((n, j) => n + ' ' + P[j].map(v => v.toFixed(3)).join(',')).join(' | '));
const v = (a, b, s = 1) => a.map((x, i) => x + b[i] * s), sub = (a, b) => a.map((x, i) => x - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = a => Math.hypot(...a);
const cone = (a, b, ra, rb) => { const ba = sub(b, a), l2 = dot(ba, ba); return p => { const pa = sub(p, a), h = Math.max(0, Math.min(1, dot(pa, ba) / l2)); return len(v(pa, ba, -h)) - (ra + (rb - ra) * h); }; };
const egg = (c, r) => p => { const q = sub(p, c), k0 = Math.hypot(q[0] / r[0], q[1] / r[1], q[2] / r[2]), k1 = Math.hypot(q[0] / r[0] ** 2, q[1] / r[1] ** 2, q[2] / r[2] ** 2); return k1 < 1e-9 ? -Math.min(...r) : k0 * (k0 - 1) / k1; };
const box = (c, h, r) => p => { const q = sub(p, c).map((x, i) => Math.abs(x) - h[i]); return Math.hypot(Math.max(q[0], 0), Math.max(q[1], 0), Math.max(q[2], 0)) + Math.min(Math.max(q[0], q[1], q[2]), 0) - r; };
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k / 4; };
// ---- skin of a field: surface nets, then drawn onto the zero level
function nets(f, lo, hi, h) {
  const n = lo.map((l, i) => Math.ceil((hi[i] - l) / h) + 1), [nx, ny, nz] = n, F = new Float32Array(nx * ny * nz), id = (i, j, k) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) F[id(i, j, k)] = f([lo[0] + i * h, lo[1] + j * h, lo[2] + k * h]);
  const V = [], at = new Map();
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let s = 0, c = [0, 0, 0], m = 0; const g = []; for (let q = 0; q < 8; q++) { g[q] = F[id(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2 & 1))]; if (g[q] < 0) s++; }
    if (s === 0 || s === 8) continue;
    for (let a = 0; a < 8; a++) for (const d of [1, 2, 4]) if (!(a & d)) { const b = a | d; if ((g[a] < 0) !== (g[b] < 0)) { const t = g[a] / (g[a] - g[b]), A = [a & 1, a >> 1 & 1, a >> 2 & 1], B = [b & 1, b >> 1 & 1, b >> 2 & 1]; for (let e = 0; e < 3; e++) c[e] += A[e] + (B[e] - A[e]) * t; m++; } }
    at.set(id(i, j, k), V.length); V.push([lo[0] + (i + c[0] / m) * h, lo[1] + (j + c[1] / m) * h, lo[2] + (k + c[2] / m) * h]);
  }
  const T = [];
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) for (let d = 0; d < 3; d++) {
    const a = F[id(i, j, k)], b = F[id(i + (d === 0), j + (d === 1), k + (d === 2))]; if ((a < 0) === (b < 0)) continue;
    const o = d === 0 ? [[0, 0, 0], [0, -1, 0], [0, -1, -1], [0, 0, -1]] : d === 1 ? [[0, 0, 0], [0, 0, -1], [-1, 0, -1], [-1, 0, 0]] : [[0, 0, 0], [-1, 0, 0], [-1, -1, 0], [0, -1, 0]];
    const q = o.map(e => at.get(id(i + e[0], j + e[1], k + e[2]))); if (a >= 0) q.reverse(); T.push(q[0], q[2], q[1], q[0], q[3], q[2]);
  }
  const N = V.map(p => { const e = h * .3; let g; for (let it = 0; it < 3; it++) { const d = f(p); g = [0, 1, 2].map(k => { const a = [...p], b = [...p]; a[k] += e; b[k] -= e; return (f(a) - f(b)) / (2 * e); }); const l2 = dot(g, g) || 1; if (it < 2) for (let k = 0; k < 3; k++) p[k] -= g[k] * Math.max(-h, Math.min(h, d)) / l2; } const l = len(g) || 1; return g.map(x => x / l); });
  // outward winding check on the first triangles
  let s = 0; for (let t = 0; t < Math.min(T.length, 3000); t += 3) { const [a, b, c] = [V[T[t]], V[T[t + 1]], V[T[t + 2]]], u = sub(b, a), w = sub(c, a), x = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; s += Math.sign(dot(x, N[T[t]])); }
  if (s < 0) for (let t = 0; t < T.length; t += 3) [T[t + 1], T[t + 2]] = [T[t + 2], T[t + 1]];
  return { V, N, T };
}
// ---- the body
const S = P[J.Spine1], H = P[J.Head], HE = v(H, [0, .097, -.004]);
const trunk = [
  egg([0, -.055, .028], [.168, .125, .112]), egg([-.05, -.09, -.022], [.095, .1, .085]), egg([.05, -.09, -.022], [.095, .1, .085]),
  egg([0, .06, .036], [.152, .17, .106]), egg([0, .185, .03], [.166, .18, .116]), egg([0, .04, .045], [.135, .13, .092]), cone([-.115, S[1] + .03, -.012], [.115, S[1] + .03, -.012], .062, .062), cone([-.15, S[1] + .042, -.014], [0, S[1] + .075, -.012], .045, .055), cone([.15, S[1] + .042, -.014], [0, S[1] + .075, -.012], .045, .055),
  cone([0, S[1] + .05, .0], [0, S[1] + .02, .0], .08, .1), cone([-.115, S[1] + .062, -.016], [-.02, S[1] + .125, -.012], .036, .046), cone([.115, S[1] + .062, -.016], [.02, S[1] + .125, -.012], .036, .046)];
const neck = cone([0, S[1] + .05, .0], [0, HE[1] - .035, .012], .06, .053);
const hc = [0, HE[1] + .062, .022];
const head = [egg(hc, [.08, .118, .102]), egg(v(hc, [0, -.062, .03]), [.055, .055, .06]), egg(v(hc, [0, -.088, .058]), [.03, .022, .026])];
const nose = cone(v(hc, [0, .0, .094]), v(hc, [0, -.026, .114]), .008, .012), ears = [egg(v(hc, [.077, -.012, -.004]), [.01, .03, .018]), egg(v(hc, [-.077, -.012, -.004]), [.01, .03, .018])];
const brow = egg(v(hc, [0, .02, .078]), [.05, .014, .02]);
const limb = s => { const L = s > 0 ? 'Left' : 'Right', a = P[J[L + 'UpLeg']], k = P[J[L + 'Leg']], f = P[J[L + 'Foot']], t = P[J[L + 'ToeBase']], sh = P[J[L + 'Arm']], e = P[J[L + 'ForeArm']], w = P[J[L + 'Hand']];
  const sk = v(k, sub(f, k), .3);
  return { leg: [cone(v(a, [s * .004, -.01, -.008]), k, .087, .054), cone(k, f, .053, .037), egg(v(sk, [0, 0, -.018]), [.05, .1, .046]), egg(v(k, [0, 0, .012]), [.045, .05, .045])],
    foot: [box(v(f, [0, -.024, .032]), [.022, .006, .078], .018), cone(v(f, [0, .02, -.008]), v(f, [0, -.012, .05]), .04, .032), egg(v(f, [0, -.02, -.03]), [.034, .03, .042])],
    toe: [box(v(t, [0, .004, .03]), [.026, .001, .03], .019)],
    arm: [egg(v(sh, [-s * .004, -.012, .002]), [.056, .066, .058]), cone(v(sh, sub(e, sh), .1), e, .049, .04), cone(e, w, .042, .028), egg(v(e, sub(w, e), .24), [.052, .07, .046])] }; };
const LL = limb(1), RR = limb(-1);
const body = p => { let d = trunk[0](p); for (let i = 1; i < trunk.length; i++) d = smin(d, trunk[i](p), .05);
  d = smin(d, neck(p), .035); let h = head[0](p); h = smin(h, head[1](p), .03); h = smin(h, head[2](p), .02); h = smin(h, brow(p), .012); h = smin(h, nose(p), .012); h = smin(h, ears[0](p), .008); h = smin(h, ears[1](p), .008); d = smin(d, h, .025);
  for (const S of [LL, RR]) { let l = S.leg[0](p); for (let i = 1; i < 4; i++) l = smin(l, S.leg[i](p), .025); let f = S.foot[0](p); f = smin(f, S.foot[1](p), .025); f = smin(f, S.foot[2](p), .02); f = smin(f, S.toe[0](p), .012); l = smin(l, f, .018); let a = S.arm[0](p); for (let i = 1; i < 4; i++) a = smin(a, S.arm[i](p), .03); d = smin(d, l, .03); d = smin(d, a, .022); }
  return d; };
const lo = [-.86, P[J.LeftToeBase][1] - .06, -.2], hi = [.86, hc[1] + .16, .26];
console.time('body'); const B = nets(body, lo, hi, .0125); console.timeEnd('body');
// bones for the skin: 23 joints and two for the turning of the lower arm (23 left, 24 right)
const seg = (a, b) => { const ba = sub(b, a), l2 = dot(ba, ba) || 1e-9; return p => { const pa = sub(p, a), h = Math.max(0, Math.min(1, dot(pa, ba) / l2)); return len(v(pa, ba, -h)); }; };
const Z = .03, z = a => [a[0], a[1], a[2] + Z];
const core = new Array(NJ).fill(null), near = {};
core[J.Hips] = seg([-.06, -.07, Z], [.06, -.07, Z]); core[J.LowerBack] = seg([0, .035, Z], [0, P[J.Spine][1] - .01, Z]); core[J.Spine] = seg(z(P[J.Spine]), z(v(P[J.Spine1], [0, -.03, 0]))); { const a = seg([0, S[1] - .02, Z], [0, S[1] + .03, .01]), b = seg([-.13, S[1] + .03, -.01], [.13, S[1] + .03, -.01]); core[J.Spine1] = p => Math.min(a(p), b(p)); }
core[J.Neck] = seg(v(S, [0, .05, 0]), P[J.Neck1]); core[J.Neck1] = seg(P[J.Neck1], P[J.Head]); core[J.Head] = seg(v(P[J.Head], [0, .03, .01]), hc);
for (const L of ['Left', 'Right']) { core[J[L + 'UpLeg']] = seg(P[J[L + 'UpLeg']], P[J[L + 'Leg']]); core[J[L + 'Leg']] = seg(P[J[L + 'Leg']], P[J[L + 'Foot']]); core[J[L + 'Foot']] = seg(v(P[J[L + 'Foot']], [0, -.02, 0]), P[J[L + 'ToeBase']]); core[J[L + 'ToeBase']] = seg(P[J[L + 'ToeBase']], v(P[J[L + 'ToeBase']], [0, 0, .06])); core[J[L + 'Arm']] = seg(P[J[L + 'Arm']], P[J[L + 'ForeArm']]); core[J[L + 'ForeArm']] = seg(P[J[L + 'ForeArm']], P[J[L + 'Hand']]); }
const kin = j => { const r = [j]; for (let k = 0; k < NJ; k++) if (PAR[k] === j || PAR[j] === k) r.push(k); if (j === J.Spine1) r.push(J.LeftArm, J.RightArm); if (j === J.LeftArm || j === J.RightArm) r.push(J.Spine1); return r; };
const SI = [], SW = [], C = [], WD = [];
for (const p of B.V) {
  let best = 1e9, bj = 0; for (let j = 0; j < NJ; j++) if (core[j]) { const d = core[j](p); if (d < best) { best = d; bj = j; } }
  const trunkish = bj === J.Hips || bj === J.LowerBack || bj === J.Spine || bj === J.Spine1, sg = trunkish ? .034 : .017;
  let w = kin(bj).filter(j => core[j]).map(j => [j, Math.exp(-(core[j](p) - best) / sg)]);
  // the lower arm turns towards the wrist
  const out = []; for (const [j, x] of w) { if (j === J.LeftForeArm || j === J.RightForeArm) { const L = j === J.LeftForeArm ? 'Left' : 'Right', a = P[j], b = P[J[L + 'Hand']], t = Math.max(0, Math.min(1, dot(sub(p, a), sub(b, a)) / dot(sub(b, a), sub(b, a)))); out.push([j, x * (1 - t)], [L === 'Left' ? 23 : 24, x * t]); } else out.push([j, x]); }
  const s = out.reduce((a, b) => a + b[1], 0), w25 = new Float32Array(25); for (const o of out) w25[o[0]] += o[1] / s; WD.push(w25);
  // tone: 0 head and neck, 1 upper clothes, 2 trousers, 3 shoes; between them it runs over a centimetre
  const y = p[1], st = (x, e0, e1) => { const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); }, legs = [J.LeftUpLeg, J.RightUpLeg, J.LeftLeg, J.RightLeg, J.LeftFoot, J.RightFoot, J.LeftToeBase, J.RightToeBase], arm = [J.LeftArm, J.RightArm, J.LeftForeArm, J.RightForeArm].includes(bj);
  let tone = 1; if (Math.hypot(p[0], p[2]) < .16 && y > S[1] + .05) tone = 1 - st(y - .25 * Math.max(0, p[2]) * 0 + .35 * Math.abs(p[0]) * 0, S[1] + .1, S[1] + .128); else if (legs.includes(bj)) { const fy = P[J.LeftFoot][1]; tone = 2 + 1 - st(y, fy + .005, fy + .032); } else if (!arm) tone = 1 + 1 - st(y, -.036, -.008);
  C.push(Math.round(tone * 80));
}
{ const adj = B.V.map(() => new Set()); for (let t = 0; t < B.T.length; t += 3) for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) if (a !== b) adj[B.T[t + a]].add(B.T[t + b]);
  let W = WD; for (let it = 0; it < 14; it++) W = W.map((w, i) => { const r = new Float32Array(25), A = adj[i]; for (const k of A) for (let b = 0; b < 25; b++) r[b] += W[k][b]; for (let b = 0; b < 25; b++) r[b] = .4 * w[b] + .6 * r[b] / A.size; return r; });
  for (const w of W) { const o = Array.from(w, (x, i) => [i, x]).sort((a, b) => b[1] - a[1]).slice(0, 4), s = o.reduce((a, b) => a + b[1], 0); SI.push(...o.map(x => x[0])); SW.push(...o.map(x => x[1] / s)); } }
// ---- the hand (left; the right one is its mirror): x to the finger tips, y back of the hand, z thumb
const FING = [ // knuckle, lengths, radii
  { k: [.087, 0, .0265], l: [.041, .025, .02], r: [.0092, .0082, .0074, .0066] }, { k: [.09, .002, .005], l: [.045, .029, .021], r: [.0094, .0084, .0076, .0068] },
  { k: [.085, .0, -.0155], l: [.041, .027, .02], r: [.009, .008, .0072, .0064] }, { k: [.077, -.003, -.034], l: [.032, .02, .018], r: [.008, .007, .0064, .0058] }];
const TH = { k: [.024, -.008, .024], d: [.72, -.12, .68], l: [.042, .032, .027], r: [.0135, .011, .0102, .0082] }; { const l = len(TH.d); TH.d = TH.d.map(x => x / l); }
const chain = f => { const d = f.d || [1, 0, 0], pts = [f.k]; for (const l of f.l) pts.push(v(pts[pts.length - 1], d, l)); return pts; };
const pf = FING.map(chain), pt = chain(TH);
const palm = [box([.05, .0005, -.003], [.034, .002, .027], .0125), cone([.0, 0, 0], [.03, 0, -.002], .0265, .024), cone(TH.k, pt[1], .0165, .0135), egg([.036, -.008, -.024], [.036, .013, .016])];
const digits = [...pf, pt].map((pts, i) => pts.slice(0, 3).map((a, k) => cone(a, pts[k + 1], (FING[i] || TH).r[k], (FING[i] || TH).r[k + 1])));
const hand = p => { let d = palm[0](p); for (let i = 1; i < 4; i++) d = smin(d, palm[i](p), .014); for (let i = 0; i < 5; i++) { let f = Math.min(...digits[i].map(g => g(p))); d = smin(d, f, .0055); } return d; };
console.time('hand'); const HD = nets(hand, [-.03, -.04, -.07], [.2, .035, .1], .0036); console.timeEnd('hand');
const HI = [], HW = []; const cores = [seg([.01, 0, 0], [.07, 0, 0])]; const own = [-1]; [...pf, pt].forEach((pts, i) => { for (let k = 0; k < 3; k++) { cores.push(seg(pts[k], pts[k + 1])); own.push(i); } });
for (const p of HD.V) {
  const d = cores.map((c, i) => i ? c(p) : palm[0](p) + .012), order = d.map((x, i) => i).sort((a, b) => d[a] - d[b]), b = order[0];
  const ok = i => i === b || (own[i] === own[b] && Math.abs(i - b) === 1) || (i === 0 && (b - 1) % 3 === 0) || (b === 0 && i > 0 && (i - 1) % 3 === 0 && i === order.find(q => q > 0));
  const w = d.map((x, i) => ok(i) ? [i, Math.exp(-(x - d[b]) / .0035)] : null).filter(Boolean).sort((a, b) => b[1] - a[1]).slice(0, 4), s = w.reduce((a, c) => a + c[1], 0); while (w.length < 4) w.push([0, 0]);
  HI.push(...w.map(o => o[0])); HW.push(...w.map(o => o[1] / s));
}
const f32 = a => Buffer.from(new Float32Array(a.flat()).buffer).toString('base64'), q16 = (a, s) => Buffer.from(Int16Array.from(a.flat(), x => Math.round(x * s)).buffer).toString('base64'), u8 = a => Buffer.from(Uint8Array.from(a)).toString('base64'), u16 = a => Buffer.from(Uint16Array.from(a).buffer).toString('base64');
const pack = (M, SI, SW, C) => ({ n: M.V.length, pos: q16(M.V, 20000), nor: Buffer.from(Int8Array.from(M.N.flat(), x => Math.round(x * 127)).buffer).toString('base64'), tri: u16(M.T), si: u8(SI), sw: u8(SW.map(x => Math.round(x * 255))), ...(C ? { tone: u8(C) } : {}) });
fs.writeFileSync(new URL('../data/body.json', import.meta.url), JSON.stringify({ off: off.map(o => o.map(x => +x.toFixed(5))), rest: P.map(o => o.map(x => +x.toFixed(5))), bindZ: BR.map(x => +x.toFixed(5)), headCentre: hc.map(x => +x.toFixed(4)), fingers: FING, thumb: TH, body: pack(B, SI, SW, C), hand: pack(HD, HI, HW) }));
console.log('body', B.V.length, 'points', B.T.length / 3, 'triangles; hand', HD.V.length, HD.T.length / 3, fs.statSync(new URL('../data/body.json', import.meta.url)).size / 1e3, 'KB');
