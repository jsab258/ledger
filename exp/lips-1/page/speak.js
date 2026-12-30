// From sounds with their times to what his mouth does. Every way of speaking ends here in the same few movements of his face, so that only the way differs.
// A line is a list of [sound, start, end, index, heard]. Nothing here knows whether the line was made beforehand or is still arriving.
const clamp = (x, a, b) => x < a ? a : x > b ? b : x, mix = (a, b, t) => a + (b - a) * t, ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
export const SHAPES = ['AA', 'EH', 'EE', 'OH', 'OO', 'MB', 'FV', 'SS', 'SH', 'TH', 'RR', 'press', 'TT', 'KK', 'UL'];
const VOWEL = new Set('AA AE AH AO AW AY EH ER EY IH IY OW OY UH UW'.split(' '));
// (how far lips open and narrow on each sound is taken from films of some twenty men talking, films/table)
// what each sound asks of the mouth: [where in the sound 0..1, shapes], how strongly it insists, how far it reaches into its neighbours (s)
const V = (a, s = 1, r = .045) => ({ a, s, r }), SOUND = {
  AA: V([[.5, { AA: .44, EH: .12 }]], 1.15, .050), AE: V([[.5, { EH: .56, AA: .15, EE: .06, UL: .12 }]], 1.15, .048), AH: V([[.5, { EH: .34, AA: .12 }]], .8, .042), AO: V([[.5, { OH: .26, OO: .12, AA: .07, UL: -.18 }]], 1.15, .050), EH: V([[.5, { EH: .54, EE: .04 }]], 1, .042), ER: V([[.5, { EH: .14, RR: .34, UL: -.12 }]], 1, .046), IH: V([[.5, { EE: .18, EH: .30 }]], .8, .042), IY: V([[.5, { EE: .34, EH: .32 }]], 1, .046), UH: V([[.5, { OO: .16, EH: .32 }]], .9, .046), UW: V([[.5, { OO: .34, EH: .14, UL: -.14 }]], 1.3, .055),
  AY: V([[.3, { AA: .44, EH: .18 }], [.88, { EE: .28, EH: .26 }]], 1.1, .046), AW: V([[.3, { AA: .40, EH: .22 }], [.88, { OO: .26, OH: .10 }]], 1.1, .048), EY: V([[.25, { EH: .52, EE: .06, UL: .10 }], [.85, { EE: .30, EH: .32 }]], 1, .042), OW: V([[.25, { OH: .22, EH: .16 }], [.85, { OO: .32, EH: .09, UL: -.22 }]], 1.1, .050), OY: V([[.25, { OH: .40 }], [.88, { EE: .28, EH: .18 }]], 1.1, .048),
  W: V([[.4, { OO: .39, EH: .17, UL: -.70 }]], 2.4, .052), R: V([[.5, { RR: .42, EH: .08, UL: -.20 }]], 1.1, .046), Y: V([[.5, { EE: .18, EH: .26, RR: .05 }]], .9, .042), L: V([[.5, { EH: .36 }]], .55, .038), HH: V([[.6, { EH: .40 }]], .15, .038),
  T: V([[.5, { SS: .50, EH: .24 }]], .6, .033), D: V([[.5, { SS: .44, EH: .24 }]], .6, .033), N: V([[.5, { SS: .30, EH: .32 }]], .55, .038), K: V([[.5, { EH: .46 }]], .35, .038), G: V([[.5, { EH: .46 }]], .35, .038), NG: V([[.5, { EH: .44 }]], .4, .038),
  S: V([[.5, { SS: .92, EH: .06, UL: .14 }]], 1.5, .038), Z: V([[.5, { SS: .84, EH: .04, UL: .12 }]], 1.4, .038), SH: V([[.5, { SH: .44, SS: .16, EH: .08 }]], 1.7, .046), CH: V([[.5, { SH: .42, SS: .16, EH: .08 }]], 1.6, .046), JH: V([[.5, { SH: .38, SS: .18, EH: .10 }]], 1.6, .046), ZH: V([[.5, { SH: .42, SS: .16, EH: .08 }]], 1.6, .046), TH: V([[.5, { TH: .58 }]], 1.5, .038), DH: V([[.5, { TH: .50 }]], 1.1, .033),
  M: V([[.5, { EH: .14 }]], .5, .03), B: V([[.5, { EH: .16 }]], .5, .03), P: V([[.5, { EH: .16 }]], .5, .03), F: V([[.5, { FV: .12 }]], .6, .03), V: V([[.5, { FV: .12 }]], .5, .03), SIL: V([[.5, {}]], 1.4, .05) };
// how high the front of the tongue stands over the edge of the lower teeth (mm): low for the open vowels, up for ee and s; it is set for every sound, whatever moves the jaw
const HIGH = { AA: -4.0, AE: -3.2, AH: -2.2, AO: -3.6, AW: -3.2, AY: -2.6, EH: -2.0, ER: -.6, EY: -1.0, IH: -.6, IY: .4, OW: -2.2, OY: -1.8, UH: -.9, UW: -.4, W: -.6, R: -.2, Y: .4, L: -1.0, HH: -2.0, T: -.2, D: -.2, N: -.2, K: -2.4, G: -2.4, NG: -2.4, S: .1, Z: .1, SH: .3, ZH: .3, CH: .3, JH: .3, TH: .3, DH: .3, SIL: -1.0 };
const LIPS = { M: 1, B: .62, P: .55 }, BITE = { F: .94, V: .80 }, TIP = { T: .60, D: .66, N: .95, L: .95 }, BACK = { K: .7, G: .7, NG: .95 };
// one bump: rises before a, full from a to b, falls after; r0, r1 how long it takes
const bump = (t, a, b, r0, r1) => t < a ? ease((t - a + r0) / r0) : t <= b ? 1 : 1 - ease((t - b) / r1);
// ---- the line turned into events
export function plan(line, snd, o = {}) {
  const soft = [], hard = []; line.forEach(([p, a, b, i, h], k) => {
    if (b <= a) return; const S = SOUND[p] ?? SOUND.AH, stress = i >= 0 && VOWEL.has(p) ? snd[i]?.s : null, d = b - a, big = VOWEL.has(p) ? (stress ? 1.26 : .82) : 1, long = VOWEL.has(p) ? clamp(.80 + 1.9 * (d - .06), .78, 1.12) : 1; const n = S.a.length;
    S.a.forEach(([f, sh], q) => { const c = a + f * d, hw = p === 'SIL' ? d / 2 : n > 1 ? d * .22 : d * .5; soft.push({ c: p === 'SIL' ? (a + b) / 2 : c, h: hw, r: S.r, s: S.s * (n > 1 ? .95 : 1), w: sh, k: big * long, v: VOWEL.has(p), sil: p === 'SIL', y: HIGH[p] ?? 0 }); });
    const prev = line[k - 1], next = line[k + 1], len = q => q ? q[2] - q[1] : 0;
    // lips shut: the closing falls in the end of the sound before, the parting right after the held part; two lip sounds in a row are one closure
    if (p in LIPS) { const again = next && next[0] in LIPS, bit = prev && prev[0] in BITE; hard.push({ n: 'shut', a: a + (bit ? Math.min(.014, d * .4) : -.004), b: again ? b : Math.max(a + d * LIPS[p] + (p === 'M' ? -.004 : 0), a + (bit ? .030 : .022)), r0: prev && prev[0] === 'SIL' ? .11 : bit ? .034 : clamp(prev ? len(prev) * .62 : .08, .055, .085), r1: .075, k: 1, t: p === 'M' ? -.55 : -1.0 }); }
    // teeth on the lower lip; if a lip sound follows at once he lets go sooner
    if (p in BITE) { const lip = next && next[0] in LIPS; hard.push({ n: 'bite', a: a + (lip ? -.012 : .006), b: lip ? b - .010 : a + d * (p === 'F' ? .86 : .78), r0: line[k - 2] && line[k - 2][0] in BITE && len(prev) < .09 ? .034 : .062, r1: lip ? .034 : line[k + 2] && line[k + 2][0] in BITE && len(next) < .09 ? .036 : .062, k: BITE[p] }); }
    if (p in TIP) hard.push({ n: 'tip', a: a + .008, b: a + d * TIP[p] - .004, r0: .080, r1: p === 'L' ? .085 : .072, k: 1 });
    if (p in BACK) hard.push({ n: 'back', a: a + .008, b: a + d * BACK[p], r0: .070, r1: .070, k: 1 });
    if (p === 'SIL' && (d > .15 || !line[k + 1] || !line[k - 1])) { const last = !line[k + 1], first = !line[k - 1]; hard.push({ n: 'rest', a: first ? a - 9 : a + Math.min(.155, d * .55), b: last ? b + 9 : b - .038, r0: .150, r1: .070, k: 1 }); }
  });
  // before the first sound and after the last his mouth is shut, whether or not the line itself holds any silence there
  if (line.length && line[0][0] !== 'SIL') hard.push({ n: 'rest', a: -9, b: line[0][1] - .038, r0: .15, r1: .07, k: 1 }); if (line.length && line[line.length - 1][0] !== 'SIL' && o.over !== false) hard.push({ n: 'rest', a: line[line.length - 1][2] + .12, b: 1e9, r0: .15, r1: .07, k: 1 });
  return { soft, hard, end: line.length ? line[line.length - 1][2] : 0 };
}
// ---- the shapes at one moment, from the events. loud: 0..1
export function shapes(P, t, loud = .6, o = {}) {
  const w = {}; let sum = 1e-9; for (const e of P.soft) { const d = Math.abs(t - e.c); if (d > e.h + .32) continue; const x = Math.max(d - e.h * .55, 0) / (e.h * .45 + e.r), k = e.s * Math.exp(-Math.pow(x, 1.6) * 2.3); if (k < 1e-4) continue; sum += k; const g = e.v ? e.k * (.80 + .34 * loud) * (o.open ?? 1) : e.k; for (const n in e.w) w[n] = (w[n] || 0) + k * g * e.w[n]; } for (const n in w) w[n] /= sum; return w;
}
export function high(P, t) { let k = 1e-6, y = .4e-6; for (const e of P.soft) { const d = Math.abs(t - e.c); if (d > e.h + .2) continue; const x = Math.max(d - e.h * .6, 0) / (e.h * .4 + .034), g = Math.exp(-Math.pow(x, 1.7) * 2.2); k += g; y += g * e.y; } return y / k; }
// teeth on the lower lip: how far the lip stands up over the edge of the upper teeth is known for every movement (m.B); what is missing is made up by pushing the lip up
function lipup(out, bite, m) { if (!m.B?.press || bite < .001) return; let up = m.bite0 + (m.B.CH ?? 0) * .62 * bite; for (const n in out) up += (m.B[n] ?? 0) * out[n]; const need = 1.45 - up; if (need > 0) out.press = (out.press || 0) + bite * bite * bite * Math.min(.95, need / m.B.press); let g = m.gap0 + (m.G.CH ?? 0) * .62 * bite; for (const n in out) g += (m.G[n] ?? 0) * out[n]; if (m.G.UL > 0 && g < 1.05) out.UL = (out.UL || 0) + bite * bite * (1.05 - g) / m.G.UL; }
// the tongue is laid where the sound wants it, whatever the jaw and the other movements did to it. out: what the mouth does; hi: wanted height (mm)
function tongue(out, hi, h, m) { if (!m.O?.TL) { return out; } let over = m.over0, drop = 0; for (const n in out) if (n !== 'TT' && n !== 'KK' && n !== 'TL') over += (m.O[n] ?? 0) * out[n]; out.TL = clamp((over - hi) / -m.O.TL, -.7, 2.2); for (const n in out) if (n !== 'TT' && n !== 'KK') drop -= (m.T[n] ?? 0) * out[n]; if (h.tip > .001) out.TT = clamp(h.tip * (m.reach + drop) / 10, 0, 1.9); if (h.back > .001) out.KK = h.back * .9; return out; }
// the chin muscle pushes the lower lip up: with shut lips, teeth on lip, and pursed lips
export function chin(out, h, k = 1) { const v = .80 * h.shut + .62 * h.bite + .55 * Math.max(0, (out.OO || 0) - .12) + .5 * Math.max(0, out.press || 0); if (v > .002) out.CH = v * k; return out; }
export function holds(P, t) { const h = { shut: 0, bite: 0, tip: 0, back: 0, rest: 0, t: -1 }; for (const e of P.hard) { if (t < e.a - e.r0 || t > e.b + e.r1) continue; const v = e.k * bump(t, e.a, e.b, e.r0, e.r1); if (v > h[e.n]) { h[e.n] = v; if (e.n === 'shut') h.t = e.t; } } return h; }
// ---- lips that must meet do meet, teeth that must touch the lip do: whatever the other shapes ask, the gap is brought to where the sound needs it. m: the measured effect of every movement (mm)
export function close(w, h, m, o = {}) {
  const all = Object.keys(w).filter(n => n[0] === 'L' && n.length === 2); if (all.length) return closeAll(w, h, m, all);
  const gap = q => { let g = m.gap0; for (const n in q) g += (m.G[n] ?? 0) * q[n]; return g; }, out = { ...w };
  if (h.bite > .001) { const f = 1 - .93 * h.bite; for (const n of ['AA', 'EH', 'EE', 'OH', 'OO', 'SS', 'SH', 'TH', 'RR', 'UL']) if (out[n]) out[n] *= f; out.FV = Math.max(out.FV || 0, 0) * (1 - h.bite) + h.bite; lipup(out, h.bite, m); }
  if (h.rest > .001) { for (const n in out) if (n !== 'press') out[n] *= 1 - h.rest; const g = gap(out) + .12; if (g > 0) out.MB = (out.MB || 0) + h.rest * h.rest * Math.min(.6, g / -m.G.MB); }
  if (h.shut > .001) { const g = gap(out), want = mix(g, h.t ?? -.9, h.shut), free = g - (out.MB || 0) * m.G.MB; out.MB = (out.MB || 0) * (1 - h.shut) + .72 * h.shut; let open = 0; for (const n in out) if ((m.G[n] ?? 0) > 0) open += m.G[n] * out[n]; const need = want - m.gap0 - out.MB * m.G.MB; if (open > 1e-6) { const f = clamp(need / open, 0, 1); for (const n in out) if ((m.G[n] ?? 0) > 0) out[n] *= f; } }
  for (const n in out) if (out[n] < 0 && n !== 'MB' && n !== 'UL') out[n] = 0; chin(out, h); return tongue(out, h.high ?? -1.6, h, m);
}
// the same when the mouth comes from the films: what they give is one movement; while the lips must meet it is held back as a whole, just as far as needed, and the lips are pressed together
function closeAll(w, h, m) {
  const out = { ...w }, G = n => m.G[n] ?? 0, opens = q => { let g = 0; for (const n in q) if (n !== 'MB' && n !== 'press') g += G(n) * q[n]; return g; };
  if (h.rest > .001) { for (const n in out) if (n !== 'press') out[n] *= 1 - h.rest; const g = m.gap0 + opens(out) + (out.MB || 0) * G('MB') + .12; if (g > 0) out.MB = (out.MB || 0) + h.rest * h.rest * Math.min(.6, g / -G('MB')); }
  if (h.bite > .001) { const f = 1 - .90 * h.bite; for (const n in out) if (n !== 'MB' && n !== 'press') out[n] *= f; out.FV = (out.FV || 0) * (1 - h.bite) + h.bite; lipup(out, h.bite, m); }
  if (h.shut > .001) { const g = m.gap0 + opens(out) + (out.MB || 0) * G('MB'), want = mix(g, h.t ?? -.9, h.shut); out.MB = (out.MB || 0) * (1 - h.shut) + .72 * h.shut; const open = opens(out), need = want - m.gap0 - out.MB * G('MB'); if (open > 1e-6) { const f = clamp(need / open, 0, 1); for (const n in out) if (n !== 'MB' && n !== 'press') out[n] *= f; } }
  chin(out, h, .9); return tongue(out, h.high ?? -1.6, h, m);
}
// ---- how loud, 0..1, at any moment: from the listener's own steps of 5 ms. lev: how loud this voice usually is
export function loudness(top, lev, t, wide = .022) { const c = t / .005, s = wide / .005; let v = 0, k = 0; for (let i = Math.max(0, Math.floor(c - 2.5 * s)); i <= c + 2.5 * s && i < top.length; i++) { const g = Math.exp(-.5 * ((i + .5 - c) / s) ** 2); v += g * clamp((top[i] - lev + 5.2) / 5.2, 0, 1); k += g; } return k > 1e-3 ? v / k : 0; }
// a tight mouth (angry, wary) keeps the lips drawn and a little pressed even while he speaks
// the learned mouth, as the middle of two moments 24 ms apart: takes out ripples of a tenth of a second that no mouth makes
const calm = (c, live) => { const a = c.films.at(c.line, c.loudat, c.t - .012, live), b = c.films.at(c.line, c.loudat, c.t + .012, live); for (const n in a) a[n] = (a[n] + b[n]) / 2; return a; };
const tone = (w, c) => { const t = (c.mood?.tight ?? 0) * clamp(c.loud(.10) * 3, 0, 1); if (t > .001) { w.EE = (w.EE || 0) + 1.5 * t; w.press = (w.press || 0) + 1.2 * t; } return w; };
// ---- the ways
export const WAYS = {
  // 1. loudness only: a jaw that opens as he gets louder (what the game would do today, done well)
  loudness: c => { const l = c.loud(.030), k = Math.pow(l, 1.25); return tongue(k > .015 ? { AA: .40 * k, EH: .34 * k, OH: .08 * k } : {}, -1.6, {}, c.m); },
  // 2. out of the sound alone: his own small voice model without any words says how likely each sound is just now; the mouth is the mean of what they would ask
  sound: c => { const D = [-.030, -.015, 0, .015, .030], K = [.12, .24, .28, .24, .12], w = {}; let shut = 0, bite = 0, any = 0; const l = c.loud(.040); for (let i = 0; i < 5; i++) { const q = c.guess(c.t + D[i]); if (!q) continue; for (let p = 0; p < q.length; p++) { const v = q[p] * K[i], n = c.names[p]; if (v < .002) continue; any += v; if (n in LIPS) shut += v; else if (n in BITE) bite += v; const S = SOUND[n] ?? SOUND.AH, g = VOWEL.has(n) ? .80 + .34 * l : 1; for (const [, sh] of S.a) for (const m in sh) w[m] = (w[m] || 0) + v * g * sh[m] / S.a.length; } } if (!any) return {}; const sil = clamp(1 - l * 6, 0, 1); for (const n in w) w[n] *= 1 - sil; return close(w, { shut: ease((shut - .25) / .4), bite: ease((bite - .25) / .4), tip: 0, back: 0, rest: 0, t: -.8 }, c.m); },
  // (tried first: a listener for fifteen mouth shapes that knows no words (HeadAudio, MIT); on his voice it hears the right shape one time in four)
  headaudio: c => { const q = c.heard(c.t); if (!q) return {}; const l = c.loud(.022), w = {}, add = (n, v) => { w[n] = (w[n] || 0) + v; }, M = [{ AA: .56, EH: .10 }, { EH: .52, EE: .1 }, { EE: .55, EH: .12 }, { OH: .58, OO: .14 }, { OO: .80 }, {}, { SS: .88 }, { TH: .58 }, { SS: .40, EH: .12 }, {}, { EH: .28 }, { SS: .34, EH: .14 }, { RR: .62 }, { SH: .80 }, {}]; let open = 0; for (let i = 0; i < 15; i++) { const k = q[i] * (i < 5 ? .62 + .55 * l : 1); for (const n in M[i]) add(n, k * M[i][n]); } return close(w, { shut: ease((q[5] - .30) / .35), bite: ease((q[9] - .30) / .4), tip: 0, back: 0 }, c.m); },
  // 3. out of the words with their times: what every sound asks of the mouth, blended with its neighbours
  words: c => close(tone(shapes(c.plan, c.t, c.loud(.045), c.mood), c), { ...holds(c.plan, c.t), high: high(c.plan, c.t) }, c.m),
  // 4. learned from films of men talking: the net alone; only when he has finished does he shut his mouth
  films: c => { const w = calm(c, 1), h = holds(c.plan, c.t); for (const n in w) w[n] *= 1 - h.rest; return tongue(w, -1.6, {}, c.m); },
  // 5. all together: how far and how fast from the films, what must touch from the words, the tongue from the words
  together: c => { const h = { ...holds(c.plan, c.t), high: high(c.plan, c.t) }, r = tone(shapes(c.plan, c.t, c.loud(.045), c.mood), c), f = calm(c, c.mood?.open ?? 1), w = { ...f }, round = clamp(((r.OO || 0) + .55 * (r.SH || 0) + .45 * (r.RR || 0) + .3 * (r.OH || 0)) / .34, 0, 1), k = (c.share ?? .30) + .46 * round; for (const n in w) w[n] *= 1 - k; for (const n in r) w[n] = (w[n] || 0) + k * r[n]; return close(w, h, c.m); }
};
