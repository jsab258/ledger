// C2b-O4's page hook (an init script; read-only to the builder): keeps who is connected to whom in the audio graph, so
// the gain the game marks as the room's wet level (gain.ledgerReverbWet = true) counts only when it truly stands on the
// one reverb's way: within two connections of a ConvolverNode, before it or after it.
(() => {
  const A = window.AudioNode; if (!A) return;
  const out = new Map(), orig = A.prototype.connect;
  A.prototype.connect = function (d, ...r) { if (d instanceof A) { if (!out.has(this)) out.set(this, new Set()); out.get(this).add(d); } return orig.call(this, d, ...r); };
  const near = (from, test, hops) => { for (const d of out.get(from) || []) if (test(d) || (hops > 1 && near(d, test, hops - 1))) return true; return false; };
  const conv = (n) => n instanceof ConvolverNode;
  Object.defineProperty(window, '__c2bWet', { get() {
    const marked = [...out.keys()].filter((n) => n.ledgerReverbWet === true && n.gain);
    if (marked.length !== 1) return null;
    const n = marked[0];
    return near(n, conv, 2) || [...out.keys()].some((c) => conv(c) && near(c, (d) => d === n, 2)) ? n : null;
  } });
  // The level itself, recorded on the audio thread, so a page held up by drawing cannot hide a jump between two reads:
  // a steady 1 is put into the marked gain, and its mean over each 10 ms block at the gain's way out is the gain.
  window.__c2bRecord = async () => {
    const n = window.__c2bWet; if (!n) return false;
    const c = n.context, code = `registerProcessor('c2b-wet', class extends AudioWorkletProcessor { constructor() { super(); this.s = 0; this.n = 0; this.l = []; } process(i) { const ch = i[0][0]; for (let k = 0; k < 128; k++) this.s += ch ? ch[k] : 0; this.n += 128; if (this.n >= sampleRate / 100) { this.l.push([currentTime, this.s / this.n]); this.s = 0; this.n = 0; if (this.l.length >= 10) { this.port.postMessage(this.l); this.l = []; } } return true; } })`;
    await c.audioWorklet.addModule(URL.createObjectURL(new Blob([code], { type: 'text/javascript' })));
    const one = c.createConstantSource(), w = new AudioWorkletNode(c, 'c2b-wet', { numberOfOutputs: 1, channelCount: 1, channelCountMode: 'explicit' }), mute = c.createGain();
    mute.gain.value = 0; window.__c2bTrace = [];
    w.port.onmessage = (e) => { for (const [t, v] of e.data) window.__c2bTrace.push({ t, v }); };
    orig.call(one, n); orig.call(n, w); orig.call(w, mute); orig.call(mute, c.destination); one.start();
    return true;
  };
})();
// O1 (amended 22 Dec 2026): every start of a named source counted by its name, and an ear on the audio thread for short
// sounds: the page's own reader samples between drawings and misses a 12 ms tick, or cannot tell it from a held tone.
(() => {
  const A = window.AudioNode; if (!A) return;
  window.__c2bStarts = {};
  const live = new Set(), ears = new Map(), out = new Map(), into = new Map(), orig = A.prototype.connect;
  A.prototype.connect = function (d, ...r) { if (d instanceof A) { if (!out.has(this)) out.set(this, new Set()); out.get(this).add(d); into.set(d, (into.get(d) || 0) + 1); } return orig.call(this, d, ...r); };
  // where a source's own envelope comes out: the first gain on its way that nothing else feeds, else the source itself
  const own = (s) => { let n = s; for (let k = 0; k < 5; k++) { const d = [...(out.get(n) || [])].find((x) => x instanceof AudioNode && into.get(x) === 1); if (!d) break; n = d; if (n instanceof GainNode) return n; } return s; };
  const hear = (s) => { const e = ears.get(s.ledgerSound); if (e && !e.on.has(s)) { e.on.add(s); orig.call(own(s), e.node); } };
  for (const C of [window.AudioScheduledSourceNode, window.AudioBufferSourceNode]) {
    if (!C || !Object.prototype.hasOwnProperty.call(C.prototype, 'start')) continue;
    const start = C.prototype.start;
    C.prototype.start = function (...a) {
      const id = this.ledgerSound;
      if (id) window.__c2bStarts[id] = (window.__c2bStarts[id] || 0) + 1;
      live.add(this); this.addEventListener('ended', () => live.delete(this)); hear(this);
      return start.apply(this, a);
    };
  }
  // __c2bEar(id): from now on, how many blocks of about 6 ms went by and how many held that sound above -60 dB
  window.__c2bEar = async (id) => {
    const s0 = [...live][0]; if (!s0) return false;
    const c = s0.context;
    if (!c.__c2bEarOn) { c.__c2bEarOn = true; const code = `registerProcessor('c2b-ear', class extends AudioWorkletProcessor { constructor() { super(); this.p = 0; this.k = 0; this.n = 0; this.up = 0; } process(i) { const ch = i[0][0]; if (ch) for (const v of ch) this.p += v * v; if (++this.k === 2) { this.n++; if (Math.sqrt(this.p / 256) > 0.001) this.up++; this.p = 0; this.k = 0; if (this.n % 8 === 0) this.port.postMessage([this.n, this.up]); } return true; } })`; await c.audioWorklet.addModule(URL.createObjectURL(new Blob([code], { type: 'text/javascript' }))); }
    const e = { node: new AudioWorkletNode(c, 'c2b-ear', { numberOfOutputs: 1, channelCount: 1, channelCountMode: 'explicit' }), on: new Set(), n: 0, up: 0 }, mute = c.createGain();
    mute.gain.value = 0; e.node.port.onmessage = (m) => { [e.n, e.up] = m.data; };
    orig.call(e.node, mute); orig.call(mute, c.destination);
    ears.set(id, e); for (const s of live) hear(s);
    return true;
  };
  window.__c2bHeard = (id) => { const e = ears.get(id); return e ? { blocks: e.n, up: e.up } : null; };
})();
