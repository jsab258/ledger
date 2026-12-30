// From sounds with their times to what his mouth does. Every way of speaking ends here in the same few movements of his face, so that only the way differs.
// A line is a list of [sound, start, end, index, heard]. Nothing here knows whether the line was made beforehand or is still arriving.
const clamp = (x, a, b) => x < a ? a : x > b ? b : x, mix = (a, b, t) => a + (b - a) * t, ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
export const SHAPES = ['AA', 'EH', 'EE', 'OH', 'OO', 'MB', 'FV', 'SS', 'SH', 'TH', 'RR', 'press', 'TT', 'KK'];
const VOWEL = new Set('AA AE AH AO AW AY EH ER EY IH IY OW OY UH UW'.split(' '));
// what each sound asks of the mouth: [where in the sound 0..1, shapes], how strongly it insists, how far it reaches into its neighbours (s)
const V = (a, s = 1, r = .045) => ({ a, s, r }), SOUND = {
  AA: V([[.5, { AA: .56, EH: .06 }]], 1.15, .055), AE: V([[.5, { EH: .50, AA: .24 }]], 1.15, .05), AH: V([[.5, { EH: .30, AA: .19 }]], .8, .045), AO: V([[.5, { OH: .56, OO: .16 }]], 1.15, .055), EH: V([[.5, { EH: .52, EE: .10 }]], 1, .045), ER: V([[.5, { EH: .24, RR: .30, OH: .08 }]], 1, .05), IH: V([[.5, { EE: .42, EH: .16 }]], .8, .045), IY: V([[.5, { EE: .80 }]], 1, .05), UH: V([[.5, { OO: .50, EH: .14 }]], .9, .05), UW: V([[.5, { OO: .82 }]], 1.2, .06),
  AY: V([[.3, { AA: .54, EH: .10 }], [.88, { EE: .52, EH: .10 }]], 1.1, .05), AW: V([[.3, { AA: .46, EH: .18 }], [.88, { OO: .58, OH: .12 }]], 1.1, .05), EY: V([[.25, { EH: .48, EE: .16 }], [.85, { EE: .64 }]], 1, .045), OW: V([[.25, { OH: .34, EH: .20 }], [.85, { OO: .70 }]], 1.1, .055), OY: V([[.25, { OH: .60 }], [.88, { EE: .50 }]], 1.1, .05),
  W: V([[.4, { OO: 1.0 }]], 2.2, .06), R: V([[.5, { RR: .72, OO: .12 }]], 1.1, .05), Y: V([[.5, { EE: .62 }]], .9, .045), L: V([[.5, { EH: .30, EE: .06 }]], .55, .04), HH: V([[.6, { EH: .20 }]], .15, .04),
  T: V([[.5, { SS: .45, EH: .08 }]], .6, .035), D: V([[.5, { SS: .40, EH: .12 }]], .6, .035), N: V([[.5, { SS: .34, EH: .15 }]], .55, .04), K: V([[.5, { EH: .28 }]], .35, .04), G: V([[.5, { EH: .28 }]], .35, .04), NG: V([[.5, { EH: .26 }]], .4, .04),
  S: V([[.5, { SS: .92, EE: .08 }]], 1.5, .04), Z: V([[.5, { SS: .86, EE: .08 }]], 1.4, .04), SH: V([[.5, { SH: .82 }]], 1.7, .05), CH: V([[.5, { SH: .78 }]], 1.6, .05), JH: V([[.5, { SH: .74 }]], 1.6, .05), ZH: V([[.5, { SH: .78 }]], 1.6, .05), TH: V([[.5, { TH: .62 }]], 1.5, .04), DH: V([[.5, { TH: .50 }]], 1.1, .035),
  M: V([[.5, { EH: .10 }]], .5, .03), B: V([[.5, { EH: .12 }]], .5, .03), P: V([[.5, { EH: .12 }]], .5, .03), F: V([[.5, { FV: .12 }]], .6, .03), V: V([[.5, { FV: .12 }]], .5, .03), SIL: V([[.5, {}]], 1.4, .05) };
const LIPS = { M: 1, B: .62, P: .55 }, BITE = { F: .94, V: .80 }, TIP = { T: .60, D: .66, N: .95, L: .95 }, BACK = { K: .7, G: .7, NG: .95 };
// one bump: rises before a, full from a to b, falls after; r0, r1 how long it takes
const bump = (t, a, b, r0, r1) => t < a ? ease((t - a + r0) / r0) : t <= b ? 1 : 1 - ease((t - b) / r1);
// ---- the line turned into events
export function plan(line, snd, o = {}) {
  const soft = [], hard = []; line.forEach(([p, a, b, i, h], k) => {
    if (b <= a) return; const S = SOUND[p] ?? SOUND.AH, stress = i >= 0 && VOWEL.has(p) ? snd[i]?.s : null, d = b - a, big = VOWEL.has(p) ? (stress ? 1.06 : .70) : 1, long = VOWEL.has(p) ? clamp(.80 + 1.9 * (d - .06), .78, 1.12) : 1; const n = S.a.length;
    S.a.forEach(([f, sh], q) => { const c = a + f * d, hw = p === 'SIL' ? d / 2 : n > 1 ? d * .22 : d * .5; soft.push({ c: p === 'SIL' ? (a + b) / 2 : c, h: hw, r: S.r, s: S.s * (n > 1 ? .95 : 1), w: sh, k: big * long, v: VOWEL.has(p), sil: p === 'SIL' }); });
    const prev = line[k - 1], next = line[k + 1], len = q => q ? q[2] - q[1] : 0;
    // lips shut: the closing falls in the end of the sound before, the parting right after the held part; two lip sounds in a row are one closure
    if (p in LIPS) { const again = next && next[0] in LIPS, bit = prev && prev[0] in BITE; hard.push({ n: 'shut', a: a + (bit ? Math.min(.014, d * .4) : -.004), b: again ? b : Math.max(a + d * LIPS[p] + (p === 'M' ? -.004 : 0), a + (bit ? .030 : .022)), r0: prev && prev[0] === 'SIL' ? .11 : bit ? .034 : clamp(prev ? len(prev) * .62 : .08, .055, .085), r1: .075, k: 1, t: p === 'M' ? -.55 : -1.0 }); }
    // teeth on the lower lip; if a lip sound follows at once he lets go sooner
    if (p in BITE) { const lip = next && next[0] in LIPS; hard.push({ n: 'bite', a: a + (lip ? -.012 : .006), b: lip ? b - .010 : a + d * (p === 'F' ? .86 : .78), r0: .062, r1: lip ? .034 : .062, k: BITE[p] }); }
    if (p in TIP) hard.push({ n: 'tip', a: a + .008, b: a + d * TIP[p] - .004, r0: .050, r1: p === 'L' ? .060 : .045, k: 1 });
    if (p in BACK) hard.push({ n: 'back', a: a + .008, b: a + d * BACK[p], r0: .055, r1: .055, k: 1 });
    if (p === 'SIL' && (d > .15 || !line[k + 1] || !line[k - 1])) { const last = !line[k + 1], first = !line[k - 1]; hard.push({ n: 'rest', a: first ? a - 9 : a + Math.min(.155, d * .55), b: last ? b + 9 : b - .050 - .0, r0: .150, r1: .072, k: 1 }); }
  }); return { soft, hard, end: line.length ? line[line.length - 1][2] : 0 };
}
// ---- the shapes at one moment, from the events. loud: 0..1
export function shapes(P, t, loud = .6, o = {}) {
  const w = {}; let sum = 1e-9; for (const e of P.soft) { const d = Math.abs(t - e.c); if (d > e.h + .32) continue; const x = Math.max(d - e.h * .55, 0) / (e.h * .45 + e.r), k = e.s * Math.exp(-Math.pow(x, 1.6) * 2.3); if (k < 1e-4) continue; sum += k; const g = e.v ? e.k * (.80 + .34 * loud) * (o.open ?? 1) : e.k; for (const n in e.w) w[n] = (w[n] || 0) + k * g * e.w[n]; } for (const n in w) w[n] /= sum; return w;
}
export function holds(P, t) { const h = { shut: 0, bite: 0, tip: 0, back: 0, rest: 0, t: -1 }; for (const e of P.hard) { if (t < e.a - e.r0 || t > e.b + e.r1) continue; const v = e.k * bump(t, e.a, e.b, e.r0, e.r1); if (v > h[e.n]) { h[e.n] = v; if (e.n === 'shut') h.t = e.t; } } return h; }
// ---- lips that must meet do meet, teeth that must touch the lip do: whatever the other shapes ask, the gap is brought to where the sound needs it. m: the measured effect of every movement (mm)
export function close(w, h, m, o = {}) {
  const gap = q => { let g = m.gap0; for (const n in q) g += (m.G[n] ?? 0) * q[n]; return g; }, out = { ...w };
  if (h.bite > .001) { const f = 1 - .93 * h.bite; for (const n of ['AA', 'EH', 'EE', 'OH', 'OO', 'SS', 'SH', 'TH', 'RR']) if (out[n]) out[n] *= f; out.FV = Math.max(out.FV || 0, 0) * (1 - h.bite) + h.bite; }
  if (h.rest > .001) for (const n in out) if (n !== 'press') out[n] *= 1 - h.rest;
  if (h.shut > .001) { const g = gap(out), want = mix(g, h.t ?? -.9, h.shut), free = g - (out.MB || 0) * m.G.MB; out.MB = (out.MB || 0) * (1 - h.shut) + .72 * h.shut; let open = 0; for (const n in out) if ((m.G[n] ?? 0) > 0) open += m.G[n] * out[n]; const need = want - m.gap0 - out.MB * m.G.MB; if (open > 1e-6) { const f = clamp(need / open, 0, 1); for (const n in out) if ((m.G[n] ?? 0) > 0) out[n] *= f; } }
  if (h.tip > .001) { let drop = 0; for (const n in out) drop -= (m.T[n] ?? 0) * out[n]; out.TT = clamp(h.tip * (m.reach + drop) / 10, 0, 1.6); } if (h.back > .001) out.KK = h.back * .9; for (const n in out) if (out[n] < 0 && n !== 'MB') out[n] = 0; return out;
}
// ---- how loud, 0..1, at any moment: from the listener's own steps of 5 ms. lev: how loud this voice usually is
export function loudness(top, lev, t, wide = .022) { const c = t / .005, s = wide / .005; let v = 0, k = 0; for (let i = Math.max(0, Math.floor(c - 2.5 * s)); i <= c + 2.5 * s && i < top.length; i++) { const g = Math.exp(-.5 * ((i + .5 - c) / s) ** 2); v += g * clamp((top[i] - lev + 5.2) / 5.2, 0, 1); k += g; } return k > 1e-3 ? v / k : 0; }
// ---- the ways
export const WAYS = {
  // 1. loudness only: a jaw that opens as he gets louder (what the game would do today, done well)
  loudness: c => { const l = c.loud(.030), k = Math.pow(l, 1.25); return k > .015 ? { AA: .40 * k, EH: .34 * k, OH: .08 * k } : {}; },
  // 2. out of the sound alone: his own small voice model without any words says how likely each sound is just now; the mouth is the mean of what they would ask
  sound: c => { const D = [-.030, -.015, 0, .015, .030], K = [.12, .24, .28, .24, .12], w = {}; let shut = 0, bite = 0, any = 0; const l = c.loud(.040); for (let i = 0; i < 5; i++) { const q = c.guess(c.t + D[i]); if (!q) continue; for (let p = 0; p < q.length; p++) { const v = q[p] * K[i], n = c.names[p]; if (v < .002) continue; any += v; if (n in LIPS) shut += v; else if (n in BITE) bite += v; const S = SOUND[n] ?? SOUND.AH, g = VOWEL.has(n) ? .80 + .34 * l : 1; for (const [, sh] of S.a) for (const m in sh) w[m] = (w[m] || 0) + v * g * sh[m] / S.a.length; } } if (!any) return {}; const sil = clamp(1 - l * 6, 0, 1); for (const n in w) w[n] *= 1 - sil; return close(w, { shut: ease((shut - .25) / .4), bite: ease((bite - .25) / .4), tip: 0, back: 0, rest: 0, t: -.8 }, c.m); },
  // (tried first: a listener for fifteen mouth shapes that knows no words (HeadAudio, MIT); on his voice it hears the right shape one time in four)
  headaudio: c => { const q = c.heard(c.t); if (!q) return {}; const l = c.loud(.022), w = {}, add = (n, v) => { w[n] = (w[n] || 0) + v; }, M = [{ AA: .56, EH: .10 }, { EH: .52, EE: .1 }, { EE: .55, EH: .12 }, { OH: .58, OO: .14 }, { OO: .80 }, {}, { SS: .88 }, { TH: .58 }, { SS: .40, EH: .12 }, {}, { EH: .28 }, { SS: .34, EH: .14 }, { RR: .62 }, { SH: .80 }, {}]; let open = 0; for (let i = 0; i < 15; i++) { const k = q[i] * (i < 5 ? .62 + .55 * l : 1); for (const n in M[i]) add(n, k * M[i][n]); } return close(w, { shut: ease((q[5] - .30) / .35), bite: ease((q[9] - .30) / .4), tip: 0, back: 0 }, c.m); },
  // 3. out of the words with their times: what every sound asks of the mouth, blended with its neighbours
  words: c => close(shapes(c.plan, c.t, c.loud(.045)), holds(c.plan, c.t), c.m)
};
