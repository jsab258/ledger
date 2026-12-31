// From sounds with their times to what his mouth does. Every way of speaking ends here in the same few movements of his face, so that only the way differs.
// A line is a list of [sound, start, end, index, heard]. Nothing here knows whether the line was made beforehand or is still arriving.
const clamp = (x, a, b) => x < a ? a : x > b ? b : x, mix = (a, b, t) => a + (b - a) * t, ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
export const SHAPES = ['AA', 'EH', 'EE', 'OH', 'OO', 'MB', 'OM', 'FV', 'SS', 'SH', 'TH', 'RR', 'press', 'TT', 'KK', 'UL'];
const VOWEL = new Set('AA AE AH AO AW AY EH ER EY IH IY OW OY UH UW'.split(' '));
// (how far lips open and narrow on each sound is taken from films of some twenty men talking, films/table)
// what each sound asks of the mouth: [where in the sound 0..1, shapes], how strongly it insists, how far it reaches into its neighbours (s)
const V = (a, s = 1, r = .045) => ({ a, s, r }), SOUND = {
  AA: V([[.5, { AA: .44, EH: .12 }]], 1.15, .050), AE: V([[.5, { EH: .56, AA: .15, EE: .06, UL: .12 }]], 1.15, .048), AH: V([[.5, { EH: .34, AA: .12 }]], .8, .042), AO: V([[.5, { OH: .33, OO: .36, AA: .03 }]], 1.2, .056), EH: V([[.5, { EH: .54, EE: .04 }]], 1, .042), ER: V([[.5, { EH: .24, RR: .37, UL: -.08 }]], 1, .046), IH: V([[.5, { EE: .18, EH: .30 }]], .8, .042), IY: V([[.5, { EE: .34, EH: .32 }]], 1, .046), UH: V([[.5, { OO: .36, EH: .24 }]], .9, .046), UW: V([[.5, { OO: 1.02, EH: .10 }]], 2.4, .058),
  AY: V([[.3, { AA: .44, EH: .18 }], [.88, { EE: .28, EH: .26 }]], 1.1, .046), AW: V([[.3, { AA: .40, EH: .22 }], [.88, { OO: .54, OH: .14 }]], 1.1, .048), EY: V([[.25, { EH: .52, EE: .06, UL: .10 }], [.85, { EE: .30, EH: .32 }]], 1, .042), OW: V([[.25, { OH: .46, OO: .34, EH: .05 }], [.85, { OO: .88, EH: .09 }]], 1.5, .052), OY: V([[.25, { OH: .42, OO: .26 }], [.88, { EE: .28, EH: .18 }]], 1.1, .048),
  W: V([[.45, { OO: .98, UL: -.35 }]], 2.4, .056), R: V([[.5, { RR: .50, EH: .06, UL: -.20 }]], 1.2, .046), R1: V([[.5, { RR: .66, OO: .50, UL: -.32 }]], 2.6, .056), Y: V([[.5, { EE: .18, EH: .26, RR: .05 }]], .9, .042), L: V([[.5, { EH: .36 }]], .55, .038), HH: V([[.6, { EH: .40 }]], .15, .038),
  T: V([[.5, { SS: .50, EH: .24 }]], .6, .033), D: V([[.5, { SS: .44, EH: .24 }]], .6, .033), N: V([[.5, { SS: .30, EH: .32 }]], .55, .038), K: V([[.5, { EH: .46 }]], .35, .038), G: V([[.5, { EH: .46 }]], .35, .038), NG: V([[.5, { EH: .44 }]], .4, .038),
  S: V([[.5, { SS: .92, EH: .06, UL: .14 }]], 1.5, .038), Z: V([[.5, { SS: .84, EH: .04, UL: .12 }]], 1.4, .038), SH: V([[.5, { SH: .44, SS: .16, EH: .08 }]], 1.7, .046), CH: V([[.5, { SH: .42, SS: .16, EH: .08 }]], 1.6, .046), JH: V([[.5, { SH: .38, SS: .18, EH: .10 }]], 1.6, .046), ZH: V([[.5, { SH: .42, SS: .16, EH: .08 }]], 1.6, .046), TH: V([[.5, { TH: .58 }]], 1.5, .038), DH: V([[.5, { TH: .50 }]], 1.1, .033),
  M: V([[.5, { EH: .14 }]], .5, .03), B: V([[.5, { EH: .16 }]], .5, .03), P: V([[.5, { EH: .16 }]], .5, .03), F: V([[.5, { FV: .12 }]], .6, .03), V: V([[.5, { FV: .12 }]], .5, .03), SIL: V([[.5, {}]], 1.4, .05) };
// how high the front of the tongue stands over the edge of the lower teeth (mm): low for the open vowels, up for ee and s; it is set for every sound, whatever moves the jaw
const HIGH = { AA: -4.0, AE: -3.2, AH: -2.2, AO: -3.6, AW: -3.2, AY: -2.6, EH: -2.0, ER: -.6, EY: -1.0, IH: -.6, IY: .4, OW: -2.2, OY: -1.8, UH: -.9, UW: -.4, W: -.6, R: -.2, Y: .4, L: -1.0, HH: -2.0, T: -.2, D: -.2, N: -.2, K: -2.4, G: -2.4, NG: -2.4, S: .1, Z: .1, SH: .3, ZH: .3, CH: .3, JH: .3, TH: 3.4, DH: 2.8, SIL: -1.0 };
const LIPS = { M: 1, B: .62, P: .55 }, BITE = { F: .92, V: .78 }, TIP = { T: .60, D: .66, N: .95, L: .95 }, BACK = { K: .7, G: .7, NG: .95 }, NEAR = { W: .9, R: 1.9 };
// Between vowels the tongue sounds hold the mouth back: the men's lips stay 5 to 6 mm open on d, t and n however open the vowels are, 3 to 4 on s and z; an r inside a word ('Darren') only dips, to some 4 (films/inner.py). No vowel opens much beyond a dozen: past TOP it takes half. To and from such a hold the lips go at PACE, mm a second: the men's steepest is 1.8 to 2.2 mm a picture from n, d, th and t into an open vowel, nine in ten under 3.5.
const SLIM = { T: 5.2, D: 5.2, N: 5.5, L: 6.5, S: 3.7, Z: 3.7, K: 7, G: 7, NG: 6.5, DH: 5.4, TH: 5.4 }, TOP = 10.5, PACE = 150;
// no vowel sounds through shut lips: the least opening in the middle of each (mm), also of a short one between two lip sounds
const LEAST = { AA: 6, AE: 6, AY: 5.5, AW: 4.5, EH: 4.5, EY: 4.5, AH: 3.6, IH: 3.6, IY: 3.4, ER: 3.0, AO: 3.2, OW: 2.6, OY: 3.2, UH: 2.6, UW: 1.8 };
// th: the rows of teeth part, so that the tongue between them can be seen
const BETWEEN = { TH: 4.2, DH: 3.3 };
// f and v: so much of the upper teeth stands in sight above the lower lip (mm)
const TEETH = 2.3;
// one bump: rises before a, full from a to b, falls after; r0, r1 how long it takes
const bump = (t, a, b, r0, r1) => t < a ? ease((t - a + r0) / r0) : t <= b ? 1 : 1 - ease((t - b) / r1);
// ---- where the voice opens up. A listener puts the end of a W, R, Y or L in the middle of the glide; the lips part 30 to 90 ms sooner, while the voice opens up. So this step is moved to the steepest rise of the loudness, as far as it has been heard; not yet heard, it is taken a little earlier by habit. (films/tune.py did the same for the filmed men.) top: how loud, every 5 ms
const GLIDE = new Set(['W', 'R', 'Y', 'L']);
export function tune(line, top, live = false) {
  if (!top?.length) return line; const L = line.map(q => [...q]), n = top.length, at = k => Math.exp(top[Math.min(Math.max(k, 0), n - 1)]), s = k => Math.log((at(k - 1) + at(k) + at(k + 1)) / 3 + 1e-12);
  for (let i = 1; i < L.length; i++) {
    const a = L[i - 1], b = L[i], lip = a[0] in LIPS || a[0] in BITE; if (!GLIDE.has(a[0]) && !lip || !VOWEL.has(b[0])) continue; const lo = Math.max(a[1] + .3 * (a[2] - a[1]), b[1] - (lip ? .026 : .10)), hi = Math.min(b[1] + .5 * (b[2] - b[1]), b[1] + (lip ? .012 : .04)); let best = 1.2, t = null;
    for (let k = Math.max(2, Math.ceil(lo / .005 - .5)); k <= Math.min(n - 3, Math.floor(hi / .005 - .5)); k++) { const v = s(k + 2) - s(k - 2); if (v > best) { best = v; t = (k + .5) * .005; } }
    if (t === null && live && !lip && b[1] > n * .005) t = Math.max(b[1] - .027, a[1] + .02); if (t !== null) a[2] = b[1] = t;
  }
  return L;
}
// tongue sounds ask nothing of the lips: between round sounds the lips stay round (men: as narrow on the T of 'who told' as on its vowels)
const ROUND = { UW: 1, W: 1, OW: .8, AO: .55, UH: .5, OY: .5, AW: .3, R: .45, ER: .45, SH: .5, CH: .5, JH: .4, ZH: .5 }, CLEAR = { T: 1, D: 1, N: 1, L: 1, K: 1, G: 1, NG: 1, HH: 1, TH: .6, DH: .7, S: .6, Z: .6 };
function sides(line, k) { const side = d => { let j = k + d, gone = 0; while (line[j] && (CLEAR[line[j][0]] || line[j][0] === 'SIL') && gone < .16) { gone += line[j][2] - line[j][1]; j += d; } const q = line[j]; return q && gone < .20 ? (q[0] === 'OW' && d > 0 ? .78 : q[0] === 'AW' && d > 0 ? 0 : q[0] === 'Y' && d > 0 && line[j + 1] ? .8 * (ROUND[line[j + 1][0]] || 0) : ROUND[q[0]] || 0) * (1 - gone * 2.5) : 0; }; return [side(-1), side(1)]; }
function both(line, k) { const [a, b] = sides(line, k); return Math.sqrt(a * b); }
function rounded(line, k) { const [a, b] = sides(line, k); return Math.max(.45 * a, .50 * b, .92 * Math.sqrt(a * b)); }
// Lips that are shut or bitten are free to be round already: behind an M or B the men's lips are fully drawn together 70 ms before they part. NAR: how far a shape draws the corners in, as a share of the full oo
const NAR = { OO: 1, OH: .79, RR: .53, SH: .60, OM: .95 }, nar = (q, last) => { const A = q && SOUND[q[0]]?.a; if (!A) return 0; const w = A[last ? A.length - 1 : 0][1]; let v = 0; for (const n in NAR) v += NAR[n] * (w[n] || 0); return v; };
// while he breathes in, his lips already lean towards the first sound of what he is about to say: half round before 'who' and 'walk', the jaw lower before 'ah' and 'I'
export function posture(snd, i = 0) { const p = snd[i]?.p, n = snd[i + 1]?.p, r = Math.max(ROUND[p] || 0, p === 'HH' || p === 'Y' ? .9 * (ROUND[n] || 0) : 0), low = q => q === 'AA' || q === 'AY' || q === 'AW' || q === 'AE' ? 1 : q === 'EH' || q === 'EY' || q === 'AH' || q === 'AO' ? .5 : 0; return { OO: p in LIPS || p in BITE ? 0 : .46 * r, AA: .11 * Math.max(low(p), p === 'HH' ? low(n) : 0), EE: p === 'IY' || p === 'IH' || p === 'S' || (p === 'L' && n === 'IY') ? .12 : 0 }; }
// ---- the line turned into events
export function plan(line, snd, o = {}) {
  const soft = [], hard = []; line.forEach(([p, a, b, i, h], k) => {
    // an r or l that has swallowed its vowel ('fr'm my') carries the voice and opens like one
    const alone = (p === 'R' || p === 'L') && line[k - 1] && line[k + 1] && !VOWEL.has(line[k - 1][0]) && !VOWEL.has(line[k + 1][0]) && line[k + 1][0] !== 'SIL' && line[k - 1][0] !== 'SIL';
    if (b <= a) return; const behind = p === 'HH' && line[k + 1] && VOWEL.has(line[k + 1][0]) ? SOUND[line[k + 1][0]] : null, S = behind ? { a: [[.6, behind.a[0][1]]], s: behind.s * .55, r: behind.r } : alone ? { a: [[.5, { EH: .40, RR: .16 }]], s: 1.3, r: .034 } : p === 'R' && i >= 0 && snd[i] && snd[i].w !== snd[i - 1]?.w ? SOUND.R1 : SOUND[p] ?? SOUND.AH, stress = i >= 0 && VOWEL.has(p) ? snd[i]?.s : null, d = b - a, big = VOWEL.has(p) ? (stress ? 1.26 : .82) : 1, tail = line[k + 1] && (line[k + 1][0] === 'L' || line[k + 1][0] === 'R') && line[k + 1][3] === i ? .6 * (line[k + 1][2] - line[k + 1][1]) : 0, long = VOWEL.has(p) ? clamp(.80 + 1.9 * (d + tail - .06), .78, 1.12) : 1, fresh = VOWEL.has(p) && line[k - 1] && (line[k - 1][0] === 'SIL' || (line[k - 1][0] === 'HH' && line[k - 2]?.[0] === 'SIL')); const lp = p in LIPS || p in BITE ? [nar(line[k - 1], 1), nar(line[k + 1], 0)] : null; if (lp && Math.max(...lp) > .12) { const [u, v] = lp, q = p in LIPS ? 1 : .55; soft.push({ c: a + .15 * d, h: d * .16, r: .045, s: 1.4, w: { EH: .12, OO: q * Math.max(.55 * u, .75 * v) }, k: 1, v: false, sil: false, y: HIGH[p] ?? 0 }, { c: a + .75 * d, h: d * .26, r: .045, s: 1.6, w: { EH: .12, OO: q * Math.max(.25 * u, .97 * v) }, k: 1, v: false, sil: false, y: HIGH[p] ?? 0 }); }
    const first = !line[k - 1] || line[k - 1][0] === 'SIL', n = S.a.length, calm = p === 'OW' && Math.max(...sides(line, k)) > .45 ? .70 : 1, ro = CLEAR[p] ? CLEAR[p] * rounded(line, k) : p === 'Y' ? .7 * sides(line, k)[1] : VOWEL.has(p) && !ROUND[p] && !stress && d < .095 ? .62 * both(line, k) : 0;
    S.a.forEach(([f, sh], q) => { const c = a + f * d, hw = p === 'SIL' ? d / 2 : n > 1 ? d * .22 : d * .5; const early = first && ROUND[p] >= .45 && q === 0 ? .055 : 0; soft.push({ c: p === 'SIL' ? (a + b) / 2 : c - early * .5, h: hw + early * .5, r: S.r * (fresh ? 1.45 : 1), s: S.s * (n > 1 ? .95 : 1) * (1 + 1.4 * ro), w: ro > .02 ? { ...Object.fromEntries(Object.entries(sh).map(([n, v]) => [n, v * (1 - .35 * ro)])), OO: (sh.OO || 0) + .80 * ro, UL: (sh.UL || 0) - .05 * ro } : sh, k: big * long * calm, v: VOWEL.has(p), sil: p === 'SIL', y: HIGH[p] ?? 0 }); });
    const prev = line[k - 1], next = line[k + 1], len = q => q ? q[2] - q[1] : 0, lippy = q => q && (q[0] in LIPS || q[0] in BITE), part = most => next && VOWEL.has(next[0]) ? clamp(len(next) * 1.0, .050, most) : most;
    // a held vowel does not stand still: past its first third the mouth slowly sinks together
    if (VOWEL.has(p) && d > .10) hard.push({ n: 'sag', a: b, b: b, r0: d * .72, r1: .070, k: Math.min(.32, (d - .10) * 2.4) });
    if (BETWEEN[p] && !lippy(prev) && !lippy(next)) hard.push({ n: 'voice', a: a + d * .25, b: a + d * .75, r0: .040, r1: .040, k: 1, t: BETWEEN[p] });
    if (LEAST[p]) hard.push({ n: 'voice', a: a + d * .30, b: a + d * .66, r0: clamp(d * .55, .024, .060), r1: clamp(d * .55, .024, .060), k: 1, t: LEAST[p] * (stress === 0 ? .85 : 1) });
    // lips shut: the closing falls in the end of the sound before, the parting right after the held part; two lip sounds in a row are one closure
    if (p in LIPS) { const again = next && next[0] in LIPS, bit = prev && prev[0] in BITE; hard.push({ n: 'shut', a: a + (bit ? Math.min(.014, d * .4) : p === 'M' ? -.004 : -.012), b: again ? b : Math.max(a + d * LIPS[p] - .024, a + (bit ? .028 : p === 'M' ? .020 : .012)), r0: prev && prev[0] === 'SIL' ? .11 : bit ? .034 : prev && len(prev) < .085 && lippy(line[k - 2]) ? .036 : prev && VOWEL.has(prev[0]) && len(prev) < .062 ? clamp(len(prev) * .9, .032, .055) : clamp(prev ? len(prev) * .85 : .09, .068, .105), r1: part(next && nar(next) > .3 ? .125 : .112), k: 1, t: p === 'M' ? -.42 : -.62 }); }
    // teeth on the lower lip; if a lip sound follows at once he lets go sooner
    if (p in BITE) { const lip = next && next[0] in LIPS; hard.push({ n: 'bite', a: a + (lip ? -.012 : .012), b: lip ? b - .010 : a + d * (next && len(next) < .085 && lippy(line[k + 2]) ? .46 : p === 'F' ? .82 : .72), r0: line[k - 2] && line[k - 2][0] in BITE && len(prev) < .09 ? .044 : prev && VOWEL.has(prev[0]) ? clamp(len(prev) * 1.15, .064, .110) : .095, r1: lip ? .034 : line[k + 2] && lippy(line[k + 2]) && len(next) < .09 ? .046 : part(.105), k: BITE[p], t: !lip && (next && VOWEL.has(next[0]) || prev && VOWEL.has(prev[0]) && !lippy(next)) ? TEETH : .85 }); }
    // W and R before a vowel: the lips come so near that they almost touch, and part as the voice opens up (men: 1 mm on W, 2 on R)
    const inner = p === 'R' && prev && VOWEL.has(prev[0]) && i >= 0 && snd[i] && snd[prev[3]]?.w === snd[i].w;
    if (p in NEAR && next && VOWEL.has(next[0])) hard.push(inner ? { n: 'near', a: a + d * .3, b: b - .012, r0: clamp(len(prev) * .8, .060, .110), r1: part(.090), k: .62, t: 3.9 } : { n: 'near', a: first ? a - .045 : Math.min(Math.max(a + .012, b - .086), b - .054), b: b - .050, r0: first ? .13 : clamp(len(prev) * .95, .078, .115), r1: clamp(len(next) * 1.4, .080, .150), k: .95, t: NEAR[p] });
    if (SLIM[p]) hard.push({ n: 'slim', a: a + d * .30, b: a + d * .72, r0: .085, r1: .085, k: 1, t: SLIM[p] });
    // the small round hole of 'who', 'you', 'told': the lips draw together in the middle of oo and towards the end of oh
    if (p === 'UW') hard.push({ n: 'near', a: prev && prev[0] === 'HH' ? prev[1] + .5 * len(prev) : a + d * .20, b: a + d * .82, r0: .070, r1: .075, k: .88, t: 2.2 });
    if (p === 'OW') hard.push({ n: 'near', a: a + d * .86, b: b + .004, r0: Math.max(.055, d * .55), r1: .070, k: sides(line, k)[1] > .45 ? .30 : .72, t: 3.0 });
    if (p in TIP) hard.push({ n: 'tip', a: a + .012, b: a + d * TIP[p] - .004, r0: .120, r1: .110, k: 1 });
    if (BETWEEN[p]) hard.push({ n: 'out', a: a + d * .12, b: a + d * .70, r0: .100, r1: .100, k: 1 });
    if (p in BACK) hard.push({ n: 'back', a: a + .008, b: a + d * BACK[p], r0: .085, r1: .085, k: 1 });
    if (p === 'SIL' && (d > .15 || !line[k + 1] || !line[k - 1])) { const last = !line[k + 1], first = !line[k - 1], after = next && next[0] === 'HH' ? line[k + 2] : next, soon = after && ROUND[after[0]] >= .45;          // lips that will be round are round before the voice
      hard.push({ n: 'rest', a: first ? a - 9 : a + (last ? .150 : Math.min(.175, d * .55)), b: last ? b + 9 : b - (soon ? .058 : Math.min(.060, .038 + .12 * Math.max(0, d - .15))), r0: d < .3 && !last ? .150 : .185, r1: d < .2 || last ? .070 : soon ? .080 : clamp(.055 + .55 * (len(next) + (VOWEL.has(next[0]) ? 0 : len(line[k + 2]))), .085, .165), k: 1 }); }
  });
  const tips = hard.filter(e => e.n === 'tip').sort((x, y) => x.a - y.a); for (let i = 1; i < tips.length; i++) { const u = tips[i - 1], v = tips[i], gone = v.a - u.b; if (gone > .02 && gone < .17) hard.push({ n: 'tip', a: u.b, b: v.a, r0: .04, r1: .04, k: clamp(.86 - 3.2 * gone, .30, .75) }); }
  // before the first sound and after the last his mouth is shut, whether or not the line itself holds any silence there
  if (line.length && line[0][0] !== 'SIL') hard.push({ n: 'rest', a: -9, b: line[0][1] - .060, r0: .15, r1: .12, k: 1 }); if (line.length && line[line.length - 1][0] !== 'SIL' && o.over !== false) hard.push({ n: 'rest', a: line[line.length - 1][2] + .12, b: 1e9, r0: .15, r1: .07, k: 1 });
  return { soft, hard, end: line.length ? line[line.length - 1][2] : 0 };
}
// ---- the shapes at one moment, from the events. loud: 0..1
export function shapes(P, t, loud = .6, o = {}) {
  const w = {}; let sum = 1e-9; for (const e of P.soft) { const d = Math.abs(t - e.c); if (d > e.h + .32) continue; const x = Math.max(d - e.h * .55, 0) / (e.h * .45 + e.r), k = e.s * Math.exp(-Math.pow(x, 1.6) * 2.3); if (k < 1e-4) continue; sum += k; const g = e.v ? e.k * (.80 + .34 * loud) * (o.open ?? 1) : e.k; for (const n in e.w) w[n] = (w[n] || 0) + k * g * e.w[n]; } for (const n in w) w[n] /= sum; return w;
}
export function high(P, t) { let k = 1e-6, y = .4e-6; for (const e of P.soft) { const d = Math.abs(t - e.c); if (d > e.h + .2) continue; const x = Math.max(d - e.h * .6, 0) / (e.h * .4 + .034), g = Math.exp(-Math.pow(x, 1.7) * 2.2); k += g; y += g * e.y; } return y / k; }
// teeth on the lower lip: how far the lip stands up over the edge of the upper teeth is known for every movement (m.B); what is missing is made up by pushing the lip up
function lipup(out, bite, m, seen = .85) { if (!m.B?.press || bite < .001) return; let up = m.bite0 + (m.B.CH ?? 0) * .45 * bite; for (const n in out) up += (m.B[n] ?? 0) * out[n]; const need = 1.15 - up; if (need > 0) out.press = (out.press || 0) + bite * bite * bite * Math.min(1.25, need / m.B.press); let g = m.gap0 + (m.G.CH ?? 0) * .45 * bite; for (const n in out) g += (m.G[n] ?? 0) * out[n]; if (m.G.UL > 0 && g < seen) out.UL = (out.UL || 0) + bite * (seen - g) / m.G.UL; }
// the tongue is laid where the sound wants it, whatever the jaw and the other movements did to it. out: what the mouth does; hi: wanted height (mm)
// (th: its blade comes forward and lies in the room between the two rows of teeth: first up, then out, and back in before it sinks, or it would go through the lower teeth)
const TONGUE = new Set(['TT', 'KK', 'TL', 'TO', 'TF']);
function tongue(out, hi, h, m) { if (!m.O?.TL) { return out; } let over = m.over0, drop = 0; for (const n in out) if (!TONGUE.has(n)) drop -= (m.J?.[n] ?? m.T[n] ?? 0) * out[n]; let low = -.7; if (h.out > .001 && m.O.TO !== undefined) { const apart = m.teeth0 + drop, room = ease(apart / 1.6) * (1 - ease((apart - 4.4) / 3.6)), up = ease(h.out / .32);          // not through shut teeth, and not hanging out of a wide open mouth
    out.TO = room * ease((h.out - .20) / .72); if (m.O.TF !== undefined) out.TF = ease(apart / 1.6) * up; hi = mix(hi, apart - .20, up); low -= .40 * up; } for (const n in out) if (!TONGUE.has(n) || n === 'TO' || n === 'TF') over += (m.O[n] ?? 0) * out[n]; out.TL = clamp((over - hi) / -m.O.TL, low, 2.2); drop -= (m.T.TL ?? 0) * out.TL; if (h.tip > .001) out.TT = clamp(h.tip * (m.reach + drop) / 10, 0, 1.9); if (h.back > .001) out.KK = h.back * .9; return out; }
// the chin muscle pushes the lower lip up: with shut lips, teeth on lip, and pursed lips
export function chin(out, h, k = 1) { const v = .50 * h.shut + .45 * h.bite + .50 * Math.max(0, (out.OO || 0) - .20) + .5 * Math.max(0, out.press || 0); if (v > .002) out.CH = v * k; return out; }
export function holds(P, t) { const h = { shut: 0, bite: 0, near: 0, sag: 0, tip: 0, back: 0, out: 0, rest: 0, voice: 0, t: -1, n: 1, f: .85, o: 0, u: 0, cap: 99 }; for (const e of P.hard) { if (t < e.a - e.r0 || t > e.b + e.r1) continue; if (e.n === 'slim') { const q = Math.max(e.a - t, t - e.b, 0); h.cap = Math.min(h.cap, e.t + PACE * q * q / (q + .008)); continue; } const v = e.k * bump(t, e.a, e.b, e.r0, e.r1); if (v > h[e.n]) { h[e.n] = v; if (e.n === 'shut') { h.t = e.t; h.u = clamp((t - e.a + .015) / (e.b - e.a + .03), 0, 1); } else if (e.n === 'near') h.n = e.t; else if (e.n === 'bite') h.f = e.t; else if (e.n === 'voice') h.o = e.t; } } return h; }
// ---- lips that must meet do meet, teeth that must touch the lip do: whatever the other shapes ask, the gap is brought to where the sound needs it. m: the measured effect of every movement (mm)
export function close(w, h, m, o = {}) {
  const all = Object.keys(w).filter(n => n[0] === 'L' && n.length === 2); if (all.length) return closeAll(w, h, m, all);
  const gap = q => { let g = m.gap0; for (const n in q) g += (m.G[n] ?? 0) * q[n]; return g; }, out = { ...w };
  if (h.voice > .001 && m.G.EH > 1) { const g = gap(out); if (g < h.o) out.EH = (out.EH || 0) + h.voice * (h.o - g) / m.G.EH; }
  if (h.bite > .001) { const f = 1 - .78 * h.bite; for (const n of ['AA', 'EH', 'EE', 'OH', 'OO', 'SS', 'SH', 'TH', 'RR', 'UL']) if (out[n]) out[n] *= f; out.FV = Math.max(out.FV || 0, 0) * (1 - h.bite) + h.bite; lipup(out, h.bite, m, h.f); }
  if (h.rest > .001) { for (const n in out) if (n !== 'press') out[n] *= 1 - h.rest; const g = gap(out) + .12; if (g > 0) out.MB = (out.MB || 0) + h.rest * h.rest * Math.min(.6, g / -m.G.MB); }
  if (h.sag > .001) for (const n in out) if (n !== 'OO' && n !== 'UL' && n !== 'SS' && (m.G[n] ?? 0) * out[n] > 0) out[n] *= 1 - h.sag;
  limit(out, gap, h, m);
  if (h.near > .001) nearly(out, gap(out), h, m);
  if (h.shut > .001) shutRound(out, gap(out), h, m, n => (m.G[n] ?? 0) > 0);
  for (const n in out) if (out[n] < 0 && n !== 'MB' && n !== 'UL') out[n] = 0; chin(out, h); return tongue(out, h.high ?? -1.6, h, m);
}
// no opening beyond what the tongue sound next to it allows (h.cap) nor much beyond TOP: whatever opens is held back together, softly
function limit(out, gap, h, m) { let g = gap(out); const soft = (x, c, w) => { const q = (x - c) / w; return q > 20 ? c : x - w * Math.log(1 + Math.exp(q)); }; let want = g; if (g > TOP - 1.5) want = g - .5 * 1.0 * Math.log(1 + Math.exp((g - TOP) / 1.0)); if (h.cap < 40) want = soft(want, h.cap, .7); if (g - want < .02) return; let open = 0; for (const n in out) if (n !== 'OO' && n !== 'MB' && n !== 'press' && n !== 'UL') { const v = (m.G[n] ?? 0) * out[n]; if (v > 0) open += v; } if (open < .1) return; const f = clamp(1 - (g - want) / open, 0, 1); for (const n in out) if (n !== 'OO' && n !== 'MB' && n !== 'press' && n !== 'UL' && (m.G[n] ?? 0) * out[n] > 0) out[n] *= f; }
// brings the opening down to h.n mm by holding back whatever opens it; the pursing itself is left alone, and what is taken from other round shapes goes over into it; what is left the upper lip does
function nearly(out, g, h, m) { const want = mix(g, Math.min(g, h.n), h.near); let open = 0; const it = n => n !== 'OO' && n !== 'UL' && (m.G[n] ?? 0) * out[n] > 0; for (const n in out) if (it(n)) open += m.G[n] * out[n]; let f = 1; if (open > 1e-6) { f = clamp(1 - (g - want) / open, 0, 1); let ring = 0; for (const n in out) if (it(n)) { if (NAR[n]) ring += NAR[n] * out[n] * (1 - f); out[n] *= f; } if (ring > .01) { out.OO = (out.OO || 0) + .9 * ring; out.UL = Math.max(-1.1, (out.UL || 0) - .9 * ring * m.G.OO / m.G.UL); } } const left = g - want - (1 - f) * open; if (left > .02 && m.G.UL > 0) out.UL = Math.max(-1.1, (out.UL || 0) - left / m.G.UL); }
// The filmed men close with both lips: the upper one comes down nearly as far as the lower one goes up, and the jaw hardly stirs (UPPER: its share of the way). While shut, the lips press together and let go again (SQUEEZE).
const UPPER = .38, SQUEEZE = .30;
// lips brought together: whatever opens them (holds) is taken back just as far as needed; what that takes from the round shapes goes over into the round shut mouth, so the lips stay drawn together while they are shut
function shutRound(out, g, h, m, holds) {
  const v = h.shut, want = mix(g, h.t ?? -.9, v), G = n => m.G[n] ?? 0, it = n => n !== 'UL' && n !== 'press' && holds(n); let ring = 0, open = 0; for (const n in NAR) if (n !== 'OM' && out[n] > 0) ring += NAR[n] * out[n]; ring = Math.min(1, ring);
  const om = 'OM' in m.G ? ring * v : 0, up0 = out.UL || 0, far = Math.max(0, g - want); let mb = .72 * v * (1 - .62 * om), ul = G('UL') > 0 ? Math.min(1.0, UPPER * Math.max(0, g - up0 * G('UL') - want) / G('UL')) * v : 0, sq = m.G.press ? SQUEEZE * v * Math.sin(Math.PI * (h.u ?? 0)) : 0;
  // from a small opening they do not slam: what presses is never more than what is left to close (but a little always)
  const c = -mb * G('MB') + ul * G('UL') - sq * G('press'); if (c > .01) { const k = clamp(.92 * far / c, Math.min(1, .75 * v / c), 1); mb *= k; ul *= k; sq *= k; }
  out.MB = (out.MB || 0) * (1 - v) + mb; if (G('UL') > 0) out.UL = up0 * (1 - v) - ul; if (sq > .002) out.press = (out.press || 0) + sq;
  for (const n in out) if (it(n)) open += G(n) * out[n]; const need = want - m.gap0 - out.MB * G('MB') - om * G('OM') - (out.UL || 0) * G('UL') - sq * G('press');
  if (open > 1e-6) { const f = clamp(need / open, 0, 1); for (const n in out) if (it(n)) out[n] *= f; if (om > .002) out.OM = Math.max(0, ring * (1 - f)) * Math.min(1, v * 1.6); } else if (om > .002) out.OM = om;
}
// the same when the mouth comes from the films: what they give is one movement; while the lips must meet it is held back as a whole, just as far as needed, and the lips are pressed together
function closeAll(w, h, m) {
  const out = { ...w }, G = n => m.G[n] ?? 0, opens = q => { let g = 0; for (const n in q) if (n !== 'MB' && n !== 'press') g += G(n) * q[n]; return g; };
  if (h.rest > .001) { for (const n in out) if (n !== 'press') out[n] *= 1 - h.rest; const g = m.gap0 + opens(out) + (out.MB || 0) * G('MB') + .12; if (g > 0) out.MB = (out.MB || 0) + h.rest * h.rest * Math.min(.6, g / -G('MB')); }
  if (h.voice > .001) { const g = m.gap0 + opens(out) + (out.MB || 0) * G('MB'); if (g < h.o && G('EH') > 1) out.EH = (out.EH || 0) + h.voice * (h.o - g) / G('EH'); }
  if (h.bite > .001) { const f = 1 - .75 * h.bite; for (const n in out) if (n !== 'MB' && n !== 'press') out[n] *= f; out.FV = (out.FV || 0) * (1 - h.bite) + h.bite; lipup(out, h.bite, m, h.f); }
  if (h.sag > .001) for (const n in out) if (n !== 'OO' && n !== 'UL' && n !== 'SS' && (m.G[n] ?? 0) * out[n] > 0) out[n] *= 1 - h.sag;
  limit(out, q => m.gap0 + opens(q) + (q.MB || 0) * G('MB'), h, m);
  if (h.near > .001) nearly(out, m.gap0 + opens(out) + (out.MB || 0) * G('MB'), h, m);
  if (h.shut > .001) shutRound(out, m.gap0 + opens(out) + (out.MB || 0) * G('MB'), h, m, n => n !== 'MB' && n !== 'press' && n !== 'OM');
  chin(out, h, .9); return tongue(out, h.high ?? -1.6, h, m);
}
// ---- no mouth is even: while he talks the lower lip slides sideways and one corner hangs lower and goes further out, partly out of habit (the more, the wider he opens), partly as it comes. Sizes from the filmed men: beyond the reader's own noise .67 mm for the lip, .41 for the corners; he has two thirds of that
const hash = (k, i) => { const s = Math.sin((i + k * 131.7) * 127.1) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; }, wob = (k, x) => { const i = Math.floor(x), u = x - i; return mix(hash(k, i), hash(k, i + 1), u * u * (3 - 2 * u)); };
export function uneven(w, h, m, t, seed = 7) { if (!('SK' in m.G)) return w; let o = m.gap0; for (const n in w) o += (m.G[n] ?? 0) * w[n]; o = clamp(o, 0, 14); const q = clamp(.2 + o / 5, 0, 1) * (1 - .75 * h.rest) + .34 * h.rest; if (h.rest > .01) { w.press = (w.press || 0) + .26 * h.rest * Math.max(0, wob(seed + 83, t * 1.6)); w.UL = (w.UL || 0) - .10 * h.rest * Math.max(0, wob(seed + 89, t * 1.2)); } w.SK = q * (.050 * o + 1.0 * wob(seed + 61, t * 1.7) + .70 * wob(seed + 67, t * 4.1)); w.CR = q * (.042 * o + .66 * wob(seed + 71, t * 1.3) + .48 * wob(seed + 73, t * 3.7)); return w; }
// ---- how loud, 0..1, at any moment: from the listener's own steps of 5 ms. lev: how loud this voice usually is
// the same in decibels against the louder fifth of this voice, not cut off above
export function level(top, lev, t, wide = .045) { const c = t / .005, s = wide / .005; let v = 0, k = 0; for (let i = Math.max(0, Math.floor(c - 2.5 * s)); i <= c + 2.5 * s && i < top.length; i++) { const g = Math.exp(-.5 * ((i + .5 - c) / s) ** 2); v += g * Math.exp(top[i] - lev); k += g; } return k > 1e-3 ? 4.343 * Math.log(v / k + 1e-6) : -9; }
export function loudness(top, lev, t, wide = .022) { const c = t / .005, s = wide / .005; let v = 0, k = 0; for (let i = Math.max(0, Math.floor(c - 2.5 * s)); i <= c + 2.5 * s && i < top.length; i++) { const g = Math.exp(-.5 * ((i + .5 - c) / s) ** 2); v += g * clamp((top[i] - lev + 5.2) / 5.2, 0, 1); k += g; } return k > 1e-3 ? v / k : 0; }
// a tight mouth (angry, wary) keeps the lips drawn and a little pressed even while he speaks
// the learned mouth, as the middle of two moments 24 ms apart: takes out ripples of a tenth of a second that no mouth makes
const calm = (c, live) => { const a = c.films.at(c.line, c.loudat, c.t - .012, live), b = c.films.at(c.line, c.loudat, c.t + .012, live); for (const n in a) a[n] = (a[n] + b[n]) / 2; return a; };
const tone = (w, c) => { const t = (c.mood?.tight ?? 0) * clamp(c.loud(.10) * 3, 0, 1); if (t > .001) { w.EE = (w.EE || 0) + 1.5 * t; w.press = (w.press || 0) + 1.2 * t; } return w; };
// his middle vowel lies this far (dB) under the louder fifth of his voice
const USUAL = -4.6;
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
  together: c => { const h = { ...holds(c.plan, c.t), high: high(c.plan, c.t) }, r = tone(shapes(c.plan, c.t, c.loud(.045), c.mood), c), f = calm(c, c.mood?.open ?? 1), w = { ...f }, round = clamp(((r.OO || 0) + .55 * (r.SH || 0) + .45 * (r.RR || 0) + .3 * (r.OH || 0)) / .40, 0, 1), sharp = clamp((r.SS || 0) / .7 + (r.EE || 0) / .5, 0, 1), k = (c.share ?? .30) + .58 * round + .22 * sharp * (1 - round), size = c.db ? clamp(1 + .020 * (c.db() - USUAL), .74, 1.18) : 1; for (const n in w) w[n] *= 1 - k; for (const n in r) w[n] = (w[n] || 0) + k * r[n]; for (const n in w) if (n !== 'OO' && n !== 'UL' && n !== 'press') w[n] *= size; return uneven(close(w, h, c.m), h, c.m, c.t, c.seed); }
};
