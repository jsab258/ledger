// The mouth learned from films: a small net from the sounds round a moment, and how loud they are, to eight movements of the face.
// The movements were found in films of men talking and lie in the same 383 numbers that move his head; here they are eight more movements of his, L0..L7.
const f16 = s => { const b = typeof atob === 'function' ? Uint8Array.from(atob(s), c => c.charCodeAt(0)) : Buffer.from(s, 'base64'), h = new Uint16Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)), o = new Float32Array(h.length); for (let i = 0; i < h.length; i++) { const v = h[i], e = v >> 10 & 31, m = v & 1023; o[i] = (v & 32768 ? -1 : 1) * (e ? Math.pow(2, e - 15) * (1 + m / 1024) : m / 16777216); } return o; };
const edge = z => 1 / (1 + Math.exp(-Math.max(-30, Math.min(30, z * 141.667))));
export class Films {
  constructor(o) { this.ix = Object.fromEntries(o.snd.map((s, i) => [s, i])); this.off = o.off; this.loff = o.loff; this.k = o.k; this.h = o.h; this.d = o.e; this.gain = o.gain; this.mid = o.mid; this.base = o.base ?? o.mid; this.spread = o.spread ?? []; this.nets = o.nets.map(n => Object.fromEntries(Object.entries(n).map(([k, v]) => [k, f16(v)]))); this.x = new Float64Array(o.off.length * o.e + o.loff.length); this.u = new Float64Array(o.h); this.v = new Float64Array(o.h); this.names = Array.from({ length: o.k }, (_, i) => 'L' + i); }
  // line: [[sound, start, end, ...]]; loud(T): 0..1 -> how far each movement goes; live: how lively he is against the mean of the men in the films
  at(line, loud, t, live = 1) {
    const H = this.h, D = this.d, K = this.k, u = this.u, v = this.v, x = this.x, w = {}, here = this.off.map(d => { const T = t + d, l = []; let s = 0; for (const [p, a, b] of line) { if (b < T - .06) continue; if (a > T + .06) break; const z = edge(T - a) - edge(T - b); if (z < 1e-3) continue; s += z; l.push([this.ix[p] ?? 0, z]); } if (s < 1) l.push([this.ix.SIL, 1 - s]); return l; }), L = this.loff.map(d => loud(t + d)), sum = new Float64Array(K);
    for (const n of this.nets) { x.fill(0); here.forEach((l, q) => { for (const [p, z] of l) for (let j = 0; j < D; j++) x[q * D + j] += z * n.e[p * D + j]; }); L.forEach((z, q) => x[this.off.length * D + q] = z); const N = x.length;
      for (let j = 0; j < H; j++) { let s = n.ab[j]; for (let i = 0; i < N; i++) s += n.aw[j * N + i] * x[i]; u[j] = Math.tanh(s); } for (let j = 0; j < H; j++) { let s = n.bb[j]; for (let i = 0; i < H; i++) s += n.bw[j * H + i] * u[i]; v[j] = Math.tanh(s); } for (let k = 0; k < K; k++) { let s = n.cb[k]; for (let i = 0; i < H; i++) s += n.cw[k * H + i] * v[i]; sum[k] += s / this.nets.length; } }
    for (let k = 0; k < K; k++) w['L' + k] = this.base[k] + (sum[k] - this.mid[k]) * this.gain[k] * (this.spread[k] ?? 1) * live; return w;
  }
}
