// Builder probe init script: logs every oscillator/buffer source start, stop and ended with AudioContext time and
// absolute wall clock (performance.now()), so the door sound's true life can be seen.
(() => {
  window.__aud = [];
  const rec = (kind, self, args) => {
    try {
      const ctx = self.context;
      window.__aud.push({ kind, wall: Math.round(performance.now()), ctxT: ctx ? +ctx.currentTime.toFixed(3) : null, ledger: self.ledgerSound || null, args: Array.prototype.slice.call(args).map((x) => (typeof x === 'number' ? +x.toFixed(3) : String(x))), state: ctx ? ctx.state : null });
    } catch (e) { window.__aud.push({ kind, err: String(e) }); }
  };
  for (const proto of [window.OscillatorNode && window.OscillatorNode.prototype, window.AudioBufferSourceNode && window.AudioBufferSourceNode.prototype]) {
    if (!proto) continue;
    const s0 = proto.start, t0 = proto.stop;
    proto.start = function (...a) { rec('start', this, a); this.addEventListener('ended', () => rec('ended', this, [])); return s0.apply(this, a); };
    proto.stop = function (...a) { rec('stop', this, a); return t0.apply(this, a); };
  }
  // 20 ms timer like the harness's sound sampler, to see how often the page's thread is free
  window.__int = [];
  const iv = setInterval(() => window.__int.push(Math.round(performance.now())), 20);
  window.__stopInt = () => clearInterval(iv);
  // long tasks (blocking the sampler)
  window.__long = [];
  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) window.__long.push({ s: Math.round(e.startTime), d: Math.round(e.duration) });
    }).observe({ entryTypes: ['longtask'] });
  } catch (e) { /* none */ }
  // rAF callbacks timed
  const raf0 = window.requestAnimationFrame;
  window.requestAnimationFrame = function (cb) {
    return raf0.call(window, (t) => {
      const a = performance.now();
      try { return cb(t); } finally { window.__long.push({ s: Math.round(a), d: Math.round(performance.now() - a), raf: 1 }); }
    });
  };
})();
