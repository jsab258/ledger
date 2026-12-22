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
