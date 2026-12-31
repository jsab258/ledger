// Hears where he is in a sentence whose words are known, while the sound is still arriving. The same small model as speech/listen.py, taught on other lines of his voice.
// feed(samples) takes whatever has arrived (16 kHz); place() then gives every sound a time: those heard, the one he is in, and a guess for the next ones.
export const RATE = 16000, HOP = 80, STEP = HOP / RATE;
const WIN = 400, NF = 512, NC = 13, CTX = [-8, -4, -2, 0, 2, 4], LONG = 90, EAR = .30, SPREAD = .50, LONGWORD = 2, LOW = -1e12;
const each = (s, v) => Object.fromEntries(s.split(' ').map(k => [k, v])), SHORT = { ...each('AY AW OY EY OW', 14), ...each('AA AE AO IY UW ER', 9), ...each('EH IH UH AH', 5), ...each('S SH CH JH F TH ZH M', 8), ...each('Z V N NG L R W Y K G P B', 6), ...each('T D DH HH', 4), SIL: 4 }, DROP = { T: 7, D: 7, HH: 6, AH: 14, DH: 14 };
// ---- sound to numbers
const HAM = Float64Array.from({ length: WIN }, (_, i) => .54 - .46 * Math.cos(2 * Math.PI * i / (WIN - 1)));
const MEL = (() => { const n = 26, f = m => 700 * (Math.exp(m / 1127) - 1), g = x => 1127 * Math.log(1 + x / 700), a = g(80), b = g(7600), e = Array.from({ length: n + 2 }, (_, i) => f(a + (b - a) * i / (n + 1))), out = []; for (let i = 0; i < n; i++) { const w = []; for (let k = 0; k <= NF / 2; k++) { const x = k * RATE / NF, v = Math.min((x - e[i]) / (e[i + 1] - e[i]), (e[i + 2] - x) / (e[i + 2] - e[i + 1])); if (v > 0) w.push([k, v]); } out.push(w); } return out; })();
const DCT = Array.from({ length: NC }, (_, i) => Float64Array.from({ length: 26 }, (_, j) => Math.cos(Math.PI / 26 * i * (j + .5)) * Math.sqrt(2 / 26) * (i ? 1 : Math.SQRT1_2))), D0 = DCT[0].reduce((a, b) => a + b, 0);
const REV = Uint16Array.from({ length: NF }, (_, i) => { let r = 0; for (let b = 0; b < 9; b++) r |= ((i >> b) & 1) << (8 - b); return r; }), COS = Float64Array.from({ length: NF / 2 }, (_, i) => Math.cos(2 * Math.PI * i / NF)), SIN = Float64Array.from({ length: NF / 2 }, (_, i) => -Math.sin(2 * Math.PI * i / NF)), re = new Float64Array(NF), im = new Float64Array(NF);
function power(buf) { for (let i = 0; i < NF; i++) { re[i] = 0; im[i] = 0; } for (let i = 0; i < WIN; i++) re[REV[i]] = buf[i]; for (let s = 1; s < NF; s <<= 1) { const st = NF / (2 * s); for (let i = 0; i < NF; i += 2 * s) for (let k = 0; k < s; k++) { const a = i + k, b = a + s, c = COS[k * st], d = SIN[k * st], x = re[b] * c - im[b] * d, y = re[b] * d + im[b] * c; re[b] = re[a] - x; im[b] = im[a] - y; re[a] += x; im[a] += y; } } }
// a t before a stressed vowel is never swallowed ('told'), an h only in the little words (he, him, her, his, have)
const firm = (p, n) => n && n.w === p.w && n.s === 1 && (p.p === 'T' || p.p === 'HH' && !['IH', 'IY', 'ER', 'AE'].includes(n.p));
// which sounds may follow each other: a pause may stand before every word, some quick sounds may fail
export function chain(snd) { const seq = ['SIL'], who = [-1], opt = [0]; snd.forEach((p, i) => { const b = snd[i - 1], n = snd[i + 1]; if (i && p.w !== b.w) { seq.push('SIL'); who.push(-1); opt.push(b.end ? 4 : 0); } seq.push(p.p); who.push(i); opt.push(p.p in DROP && !(i && b.w === p.w && n && n.w !== p.w && p.p === 'AH') && !firm(p, n) ? DROP[p.p] : null); }); seq.push('SIL'); who.push(-1); opt.push(0); return { seq, who, opt }; }
export class Ear {
  constructor(model) { this.m = model; this.reset([]); }
  reset(snd = []) { this.x = new Float32Array(RATE * 4); this.n = 0; this.C = []; this.N = 0; this.snd = []; this.seq = []; this.who = []; this.opt = []; this.D = []; this.BK = []; this.FR = []; this.IN = []; this.cum = []; this.run = []; this.top = []; this.shift = 0; this.over = false; if (snd.length) this.say(snd); }
  // the sounds of the sentence that comes now (its words are known before its sound); more may be added later
  say(snd) { if (this.N) throw new Error('add sentences before their sound, or start a new one'); this.snd = snd; Object.assign(this, chain(snd)); const k = this.seq.length; this.ix = this.seq.map(p => this.m.names.indexOf(p)); this.IN = [new Float64Array(8192).fill(LOW)]; this.IN[0][0] = 0; for (let j = 0; j < k; j++) { this.IN.push(new Float64Array(8192).fill(LOW)); this.BK.push(new Int16Array(8192)); this.FR.push(new Uint8Array(8192)); this.cum.push([new Float64Array(8192), new Float64Array(8192), new Float64Array(8192)]); this.run.push({ v: LOW, a: 0 }); } for (let j = 0; j < k; j++) if (this.opt[j] !== null) { const v = this.IN[j][0] - this.opt[j]; if (v > this.IN[j + 1][0]) { this.IN[j + 1][0] = v; this.FR[j][0] = 1; } }
    for (let j = 0; j < k; j++) if (this.seq[j] === 'SIL') this.run[j] = { v: this.IN[j][0], a: 0 }; }
  feed(s) { if (this.n + s.length > this.x.length) { const y = new Float32Array(2 * this.x.length + s.length); y.set(this.x.subarray(0, this.n)); this.x = y; } this.x.set(s, this.n); this.n += s.length; this.listen(false); }
  end() { this.over = true; this.listen(true); }
  cep(k) { const o = k * HOP - WIN / 2, x = this.x, n = this.n, b = new Float64Array(WIN), at = i => i < 0 || i >= n ? 0 : x[i]; for (let i = 0; i < WIN; i++) b[i] = (at(o + i) - (o + i === -WIN / 2 ? 0 : .97 * at(o + i - 1))) * HAM[i]; power(b); const L = new Float64Array(26); for (let i = 0; i < 26; i++) { let v = 0; for (const [q, w] of MEL[i]) v += w * (re[q] * re[q] + im[q] * im[q]); L[i] = Math.log(v + 1e-7); } const c = new Float64Array(NC); for (let i = 0; i < NC; i++) { let v = 0; for (let j = 0; j < 26; j++) v += L[j] * DCT[i][j]; c[i] = v; } return c; }
  listen(all) {
    while (this.C.length * HOP + WIN / 2 <= this.n || (all && this.C.length <= Math.floor(this.n / HOP))) { const k = this.C.length; this.C.push(this.cep(k)); if (k) { let e = 0; const a = (k - 1) * HOP; for (let i = 0; i < HOP; i++) { const v = a + i < this.n ? this.x[a + i] : 0; e += v * v; } this.top.push(Math.log(e / HOP + 1e-9)); } }
    // how loud he is: what this voice usually is, bent by what has been heard so far
    if (this.top.length) { const t = [...this.top].sort((a, b) => b - a), q = t.slice(0, Math.max(1, t.length / 5 | 0)), w = q.length / (q.length + (this.trust ?? 30)), v = q.reduce((a, b) => a + b, 0) / q.length, k = v > this.m.lev - 3 ? w : 0; this.shift = all && this.whole ? this.m.lev - v : (this.m.lev - v) * k + (this.carry ?? 0) * (1 - k); }
    const last = this.C.length - 1, stop = all ? last : last - 4, m = this.m, F = new Float64Array(NC * CTX.length), Z = new Float64Array(m.d); if (!this.seq.length && !this.free) return;
    for (; this.N <= stop; this.N++) {
      const t = this.N; for (let c = 0; c < CTX.length; c++) { const f = this.C[Math.max(0, Math.min(last, t + CTX[c]))]; for (let i = 0; i < NC; i++) F[c * NC + i] = f[i] - m.mu[i] + (i ? 0 : this.shift * D0); } let zz = 0; for (let j = 0; j < m.d; j++) { let v = 0; for (let i = 0; i < F.length; i++) v += F[i] * m.A[i * m.d + j]; Z[j] = v; zz += v * v; }
      if (this.free) { this.guess(Z, zz); if (!this.seq.length) continue; }
      const got = new Map(), e = t + 1; for (let j = 0; j < this.seq.length; j++) { const p = this.ix[j]; let s = got.get(p); if (!s) { s = [0, 1, 2].map(a => { const o = (p * 3 + a) * m.d; let v = zz; for (let i = 0; i < m.d; i++) { const q = m.M[o + i]; v += q * q - 2 * Z[i] * q; } return -.5 * v * EAR; }); got.set(p, s); } for (let a = 0; a < 3; a++) this.cum[j][a][e] = this.cum[j][a][t] + s[a]; }
      for (let j = 0; j < this.seq.length; j++) {
        const p = this.seq[j], IN = this.IN[j], [c1, c2, c3] = this.cum[j]; let best = LOW, bk = 0;
        if (p === 'SIL') { const c = i => (c1[i] + c2[i] + c3[i]) / 3, r = this.run[j], a = e - 4; if (a >= 0) { const v = IN[a] - c(a); if (a === 0 || v > r.v) { r.v = v; r.a = a; } best = r.v + c(e) - 1; bk = e - r.a; } }
        else { const mean = Math.max(m.dur[p] / STEP, (SHORT[p] ?? 5) + 2); for (let n = SHORT[p] ?? 5; n < LONG && n <= e; n++) { const s = e - n, v0 = IN[s]; if (v0 < LOW / 2) continue; const a = s + Math.round(n / 3), b = s + Math.round(2 * n / 3), z = Math.log(n / mean) / SPREAD, v = v0 + c1[a] - c1[s] + c2[b] - c2[a] + c3[e] - c3[b] - .5 * LONGWORD * z * z; if (v > best) { best = v; bk = n; } } }
        this.BK[j][e] = bk; this.FR[j][e] = 0; if (this.opt[j] !== null && IN[e] - this.opt[j] > best) { best = IN[e] - this.opt[j]; this.FR[j][e] = 1; } this.IN[j + 1][e] = best;
      }
    }
  }
  back(j, e, out) { while (j > 0) { if (this.FR[j - 1][e]) { j--; continue; } const n = this.BK[j - 1][e]; if (n <= 0) break; out.push([this.seq[j - 1], (e - n - .5) * STEP, (e - .5) * STEP, this.who[j - 1]]); e -= n; j--; } return out; }
  // -> [[sound, start, end, index, heard]]: heard 1 = over, .5 = he is in it, 0 = still to come, guessed
  place() {
    const e = this.N, k = this.seq.length, m = this.m; if (!k || !e) return this.snd.length ? [['SIL', 0, .1, -1, .5]] : []; if (this.over) return this.back(k, e, []).reverse().map(a => [...a, 1]);
    let B = { v: LOW }; for (let j = 0; j < k; j++) { const p = this.seq[j], IN = this.IN[j], [c1, c2, c3] = this.cum[j], mean = Math.max(m.dur[p] / STEP, (SHORT[p] ?? 5) + 2); if (p === 'SIL') { for (let s = Math.max(0, e - 400); s < e; s++) { const v = IN[s] + (c1[e] + c2[e] + c3[e] - c1[s] - c2[s] - c3[s]) / 3 - 1; if (v > B.v) B = { v, j, s }; } } else for (let s = Math.max(0, e - LONG + 1); s < e; s++) { const v0 = IN[s]; if (v0 < LOW / 2) continue; const n = e - s, M = Math.max(n, mean), a = Math.min(e, s + Math.round(M / 3)), b = Math.min(e, s + Math.round(2 * M / 3)), z = n > mean ? Math.log(n / mean) / SPREAD : 0, v = v0 + c1[a] - c1[s] + c2[b] - c2[a] + c3[e] - c3[b] - .5 * LONGWORD * z * z; if (v > B.v) B = { v, j, s }; } }
    if (B.v <= LOW / 2) return [['SIL', 0, e * STEP, -1, .5]]; const past = this.back(B.j, B.s, []).reverse().map(a => [...a, 1]);
    // his pace so far, against how long his sounds usually last
    let had = .5, use = .5; for (const [p, a, b] of past) if (p !== 'SIL') { had += b - a; use += m.dur[p]; } const pace = Math.max(.7, Math.min(1.5, had / use)), t0 = (B.s - .5) * STEP, now = (e - .5) * STEP, p = this.seq[B.j], el = now - t0; const left = p === 'SIL' ? .5 : Math.max(.012, m.dur[p] * pace - el, el > m.dur[p] * pace ? .25 * m.dur[p] : 0), out = [...past, [p, t0, now + left, this.who[B.j], .5]]; let t = now + left;
    if (p !== 'SIL') for (let j = B.j + 1; j < k && t < now + .6; j++) { const q = this.seq[j]; if (q === 'SIL') { const w = this.who[j - 1], end = w >= 0 && (this.snd[w].end || w === this.snd.length - 1); if (end) { out.push(['SIL', t, t + .6, -1, 0]); break; } continue; } const d = m.dur[q] * pace; out.push([q, t, t + d, this.who[j], 0]); t += d; } return out;
  }
}
// the same ear without any words: which sound is it, from the sound alone. at(T) -> how likely each sound is, using what is known up to 80 ms later
export class Bare extends Ear {
  constructor(model, stay = .945) { super(model); this.free = true; this.f = []; this.al = []; this.stay = stay; this.K = model.names.length; }
  guess(Z, zz) { const m = this.m, K = this.K, e = new Float64Array(K), a = new Float64Array(K); let hi = -1e9; for (let p = 0; p < K; p++) { let b = -1e9; for (let q = 0; q < 3; q++) { const o = (p * 3 + q) * m.d; let v = zz; for (let i = 0; i < m.d; i++) { const w = m.M[o + i]; v += w * w - 2 * Z[i] * w; } b = Math.max(b, -.5 * v * EAR); } e[p] = b; if (b > hi) hi = b; } let s = 0; const was = this.al[this.al.length - 1]; for (let p = 0; p < K; p++) { e[p] = Math.exp(e[p] - hi); a[p] = e[p] * (was ? this.stay * was[p] + (1 - this.stay) / K : 1 / K); s += a[p]; } for (let p = 0; p < K; p++) a[p] /= s; this.f.push(e); this.al.push(a); }
  at(T, ahead = 16) { const n = this.al.length, K = this.K; if (!n) return null; const i = Math.max(0, Math.min(n - 1, Math.round(T / STEP + .5))), L = Math.min(n - 1, i + ahead); let b = new Float64Array(K).fill(1); for (let t = L; t > i; t--) { const e = this.f[t]; let s = 0; for (let p = 0; p < K; p++) s += e[p] * b[p]; s *= (1 - this.stay) / K; const c = new Float64Array(K); let z = 0; for (let p = 0; p < K; p++) { c[p] = this.stay * e[p] * b[p] + s; z += c[p]; } for (let p = 0; p < K; p++) c[p] /= z; b = c; } const o = new Float64Array(K), a = this.al[i]; let z = 0; for (let p = 0; p < K; p++) { o[p] = a[p] * b[p]; z += o[p]; } for (let p = 0; p < K; p++) o[p] /= z; return o; }
}
// several sentences on end: the words of each become known with the first piece of its own sound, not before
export class Talk {
  constructor(model) { this.m = model; this.ear = null; this.old = []; this.oldTop = []; this.n = 0; this.t0 = 0; this.i0 = 0; }
  say(snd) { if (this.ear) { this.ear.end(); this.old = this.place(); this.oldTop = this.top; this.i0 += this.ear.snd.length; } const s = this.ear?.shift ?? 0; this.ear = new Ear(this.m); this.ear.carry = s; this.ear.say(snd); this.t0 = this.n / RATE; }
  feed(x) { this.ear.feed(x); this.n += x.length; }
  end() { this.ear.end(); }
  get top() { return this.oldTop.length ? this.oldTop.concat(this.ear.top) : this.ear.top; }
  get shift() { return this.ear.shift; }
  place() { const now = this.ear.place().map(([p, a, b, i, h]) => [p, a + this.t0, b + this.t0, i < 0 ? -1 : i + this.i0, h]), out = this.old.map(q => [...q]); for (const q of now) { const l = out[out.length - 1]; if (l && l[0] === 'SIL' && q[0] === 'SIL') { l[2] = Math.max(l[2], q[2]); l[4] = q[4]; } else { if (l && l[2] > q[1]) l[2] = Math.max(l[1], q[1]); out.push(q); } } return out; }
}
// a model kept as text: numbers in base64
export function readModel(o) { const f = s => { const b = typeof atob === 'function' ? Uint8Array.from(atob(s), c => c.charCodeAt(0)) : Buffer.from(s, 'base64'); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); }; return { names: o.names, d: o.d, mu: f(o.mu), A: f(o.A), M: f(o.M), dur: o.dur, lev: o.lev }; }
