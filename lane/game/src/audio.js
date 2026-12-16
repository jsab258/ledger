// Procedural WebAudio sound engine: every sound is synthesised at run time.
import { clamp } from './math.js';

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.listenerPos = [0, 0, 0];
    this.listenerRight = [1, 0, 0];
    this.ambienceGain = null;
    this.droneHumGain = null;
    this.started = false;
  }

  start() {
    if (this.started) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
    } catch (e) { return; }
    const ctx = this.ctx;
    this.started = true;
    this.master = ctx.createGain();
    this.master.gain.value = 0.85;
    this.muffle = ctx.createBiquadFilter();
    this.muffle.type = 'lowpass'; this.muffle.frequency.value = 20000; this.muffle.Q.value = 0.4;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.knee.value = 20; comp.ratio.value = 6; comp.attack.value = 0.003; comp.release.value = 0.2;
    this.master.connect(this.muffle);
    this.muffle.connect(comp);
    comp.connect(ctx.destination);

    // reverb bus
    this.reverb = ctx.createConvolver();
    this.reverb.buffer = this.makeImpulse(2.4, 2.6);
    this.reverbGain = ctx.createGain();
    this.reverbGain.gain.value = 0.32;
    this.reverb.connect(this.reverbGain);
    this.reverbGain.connect(this.master);

    // noise buffer
    const len = ctx.sampleRate * 2;
    this.noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const nd = this.noise.getChannelData(0);
    for (let i = 0; i < len; i++) nd[i] = Math.random() * 2 - 1;

    this.startAmbience();
    this.ready = true;
  }

  resume() { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); }

  setMuffle(amount) {
    if (!this.ready || !this.muffle) return;
    const f = 20000 * Math.pow(0.055, Math.max(0, Math.min(1, amount)));
    if (Math.abs(f - (this._muffleF || 20000)) > 15) {
      this._muffleF = f;
      this.muffle.frequency.setTargetAtTime(f, this.ctx.currentTime, 0.12);
    }
  }

  makeImpulse(seconds, decay) {
    const ctx = this.ctx;
    const rate = ctx.sampleRate;
    const len = Math.floor(rate * seconds);
    const buf = ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const n = Math.random() * 2 - 1;
        lp = lp * 0.55 + n * 0.45; // darker tail
        d[i] = lp * Math.pow(1 - t, decay) * (i < rate * 0.012 ? 0.4 : 1);
      }
    }
    return buf;
  }

  // ---- ambience: sub drone, air hiss, metallic hum, occasional drips
  startAmbience() {
    const ctx = this.ctx;
    const amb = ctx.createGain();
    amb.gain.value = 0.0;
    amb.connect(this.master);
    this.ambienceGain = amb;
    amb.gain.linearRampToValueAtTime(0.55, ctx.currentTime + 2.5);

    // brown-ish noise air
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 180; lp.Q.value = 0.4;
    const g = ctx.createGain(); g.gain.value = 0.22;
    src.connect(lp); lp.connect(g); g.connect(amb);
    src.start();

    // room tone hums
    for (const [f, v] of [[49, 0.045], [98, 0.028], [147, 0.012]]) {
      const o = ctx.createOscillator();
      o.type = 'sine'; o.frequency.value = f;
      const og = ctx.createGain(); og.gain.value = v;
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07 + f * 0.0007;
      const lg = ctx.createGain(); lg.gain.value = v * 0.4;
      lfo.connect(lg); lg.connect(og.gain);
      o.connect(og); og.connect(amb);
      o.start(); lfo.start();
    }
    // high faint electrical whine
    const w = ctx.createOscillator(); w.type = 'triangle'; w.frequency.value = 6200;
    const wg = ctx.createGain(); wg.gain.value = 0.0022;
    w.connect(wg); wg.connect(amb); w.start();

    // drone hum bed (rises when drones are alerted)
    const dh = ctx.createGain(); dh.gain.value = 0;
    const d1 = ctx.createOscillator(); d1.type = 'sawtooth'; d1.frequency.value = 62;
    const d2 = ctx.createOscillator(); d2.type = 'sawtooth'; d2.frequency.value = 93.5;
    const dlp = ctx.createBiquadFilter(); dlp.type = 'lowpass'; dlp.frequency.value = 320; dlp.Q.value = 2.0;
    const dg = ctx.createGain(); dg.gain.value = 0.5;
    d1.connect(dlp); d2.connect(dlp); dlp.connect(dg); dg.connect(dh); dh.connect(this.master);
    d1.start(); d2.start();
    this.droneHumGain = dh;

    // random distant creaks / drips
    const tick = () => {
      if (!this.started) return;
      const now = ctx.currentTime;
      const kind = Math.random();
      if (kind < 0.5) {
        // metallic creak
        const o = ctx.createOscillator(); o.type = 'sawtooth';
        const f0 = 120 + Math.random() * 180;
        o.frequency.setValueAtTime(f0, now);
        o.frequency.linearRampToValueAtTime(f0 * (0.7 + Math.random() * 0.6), now + 1.6);
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 500 + Math.random() * 900; bp.Q.value = 8;
        const cg = ctx.createGain(); cg.gain.value = 0;
        cg.gain.linearRampToValueAtTime(0.035, now + 0.4);
        cg.gain.linearRampToValueAtTime(0.0, now + 1.8);
        o.connect(bp); bp.connect(cg); cg.connect(this.master); cg.connect(this.reverb);
        o.start(now); o.stop(now + 1.9);
      } else {
        // water drip
        const o = ctx.createOscillator(); o.type = 'sine';
        const f0 = 900 + Math.random() * 900;
        o.frequency.setValueAtTime(f0, now);
        o.frequency.exponentialRampToValueAtTime(f0 * 0.55, now + 0.09);
        const cg = ctx.createGain(); cg.gain.value = 0;
        cg.gain.linearRampToValueAtTime(0.03, now + 0.005);
        cg.gain.exponentialRampToValueAtTime(0.0005, now + 0.18);
        o.connect(cg); cg.connect(this.master); cg.connect(this.reverb);
        o.start(now); o.stop(now + 0.2);
      }
      this._ambTimer = setTimeout(tick, 2500 + Math.random() * 6000);
    };
    this._ambTimer = setTimeout(tick, 3000);
  }

  setListener(pos, forward) {
    this.listenerPos = pos;
    // right vector on the ground plane
    this.listenerRight = [-forward[2], 0, forward[0]];
  }

  setDroneHum(level) {
    if (!this.ready || !this.droneHumGain) return;
    const t = this.ctx.currentTime;
    this.droneHumGain.gain.setTargetAtTime(clamp(level, 0, 1) * 0.16, t, 0.4);
  }

  spatial(pos, maxDist = 28) {
    if (!pos) return { gain: 1, pan: 0 };
    const dx = pos[0] - this.listenerPos[0], dy = pos[1] - this.listenerPos[1], dz = pos[2] - this.listenerPos[2];
    const d = Math.hypot(dx, dy, dz);
    const gain = clamp(1 - d / maxDist, 0, 1) ** 1.5;
    const r = this.listenerRight;
    const pan = d > 0.01 ? clamp((dx * r[0] + dz * r[2]) / d, -1, 1) * 0.8 : 0;
    return { gain, pan };
  }

  noiseBurst(opts) {
    if (!this.ready) return;
    const ctx = this.ctx, t0 = ctx.currentTime + (opts.when || 0);
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    if (opts.rate) src.playbackRate.value = opts.rate;
    const filt = ctx.createBiquadFilter();
    filt.type = opts.type || 'bandpass';
    filt.frequency.setValueAtTime(opts.freq || 1000, t0);
    if (opts.freqTo) filt.frequency.exponentialRampToValueAtTime(opts.freqTo, t0 + (opts.sweep || opts.dur));
    filt.Q.value = opts.q ?? 1;
    const g = ctx.createGain();
    const peak = opts.gain ?? 0.3;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(peak, t0 + (opts.attack ?? 0.002));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + opts.dur);
    src.connect(filt); filt.connect(g);
    this.route(g, opts.pan, opts.wet);
    src.start(t0, Math.random() * 1.5);
    src.stop(t0 + opts.dur + 0.05);
  }

  tone(opts) {
    if (!this.ready) return;
    const ctx = this.ctx, t0 = ctx.currentTime + (opts.when || 0);
    const o = ctx.createOscillator();
    o.type = opts.type || 'sine';
    o.frequency.setValueAtTime(opts.f0, t0);
    if (opts.f1) o.frequency.exponentialRampToValueAtTime(Math.max(1, opts.f1), t0 + (opts.sweep || opts.dur));
    const g = ctx.createGain();
    const peak = opts.gain ?? 0.2;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(peak, t0 + (opts.attack ?? 0.003));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + opts.dur);
    let node = o;
    if (opts.lp) {
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = opts.lp; f.Q.value = opts.q ?? 0.7;
      o.connect(f); node = f;
    }
    node.connect(g);
    this.route(g, opts.pan, opts.wet);
    o.start(t0); o.stop(t0 + opts.dur + 0.05);
  }

  route(node, pan = 0, wet = 0.25) {
    const ctx = this.ctx;
    let out = node;
    if (pan && ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = pan;
      node.connect(p);
      out = p;
    }
    out.connect(this.master);
    if (wet > 0) {
      const w = ctx.createGain(); w.gain.value = wet;
      out.connect(w); w.connect(this.reverb);
    }
  }

  // ---------------------------------------------------------------- sfx
  gunshot() {
    if (!this.ready) return;
    const p = 0.95 + Math.random() * 0.1;
    this.noiseBurst({ type: 'bandpass', freq: 1500 * p, freqTo: 500 * p, sweep: 0.09, q: 0.8, dur: 0.14, gain: 0.55, attack: 0.001, wet: 0.35 });
    this.noiseBurst({ type: 'highpass', freq: 3200, q: 0.5, dur: 0.045, gain: 0.35, attack: 0.0005, wet: 0.2 });
    this.tone({ type: 'sine', f0: 150 * p, f1: 42, sweep: 0.12, dur: 0.16, gain: 0.55, attack: 0.001, wet: 0.2 });
    this.tone({ type: 'square', f0: 320 * p, f1: 90, dur: 0.03, gain: 0.12, wet: 0.1 });
  }

  dryFire() {
    this.noiseBurst({ type: 'bandpass', freq: 2400, q: 4, dur: 0.03, gain: 0.18, wet: 0.05 });
  }

  reloadStart() {
    this.noiseBurst({ type: 'bandpass', freq: 1800, q: 3, dur: 0.05, gain: 0.22, wet: 0.1 });
    this.tone({ type: 'square', f0: 210, f1: 120, dur: 0.05, gain: 0.08 });
    // magazine slide out
    this.noiseBurst({ type: 'bandpass', freq: 900, freqTo: 500, sweep: 0.25, q: 2, dur: 0.3, gain: 0.1, when: 0.3, wet: 0.1 });
  }

  reloadEnd() {
    this.noiseBurst({ type: 'bandpass', freq: 1400, q: 3, dur: 0.05, gain: 0.22, when: 0.02, wet: 0.1 });
    this.noiseBurst({ type: 'bandpass', freq: 2200, q: 3, dur: 0.04, gain: 0.2, when: 1.25, wet: 0.1 });
    this.tone({ type: 'square', f0: 300, f1: 160, dur: 0.04, gain: 0.08, when: 1.25 });
  }

  hitMarker(kill) {
    if (kill) {
      this.tone({ type: 'triangle', f0: 880, f1: 1320, dur: 0.12, gain: 0.14, wet: 0.2 });
      this.tone({ type: 'triangle', f0: 1320, dur: 0.1, gain: 0.1, when: 0.07, wet: 0.2 });
    } else {
      this.tone({ type: 'triangle', f0: 1500 + Math.random() * 200, dur: 0.045, gain: 0.1, wet: 0.1 });
    }
  }

  droneCharge(e) {
    if (!this.ready) return;
    const sp = this.spatial(e.pos, 26);
    if (sp.gain < 0.03) return;
    this.tone({ type: 'sawtooth', f0: 280, f1: 980, sweep: 0.4, dur: 0.42, gain: 0.07 * sp.gain, attack: 0.05, lp: 2200, pan: sp.pan, wet: 0.2 });
  }

  droneShot(e) {
    if (!this.ready) return;
    const sp = this.spatial(e.pos, 30);
    if (sp.gain < 0.03) return;
    this.tone({ type: 'sawtooth', f0: 1300, f1: 180, sweep: 0.16, dur: 0.2, gain: 0.2 * sp.gain, lp: 2600, pan: sp.pan, wet: 0.3 });
    this.noiseBurst({ type: 'bandpass', freq: 2000, freqTo: 600, sweep: 0.12, q: 1.2, dur: 0.15, gain: 0.16 * sp.gain, pan: sp.pan, wet: 0.2 });
  }

  explosion(pos, scale = 1) {
    if (!this.ready) return;
    const sp = this.spatial(pos, 40);
    const g = Math.max(0.08, sp.gain);
    this.noiseBurst({ type: 'lowpass', freq: 1400, freqTo: 90, sweep: 0.5, q: 0.6, dur: 0.7 * scale, gain: 0.75 * g, attack: 0.002, pan: sp.pan, wet: 0.45 });
    this.tone({ type: 'sine', f0: 110, f1: 30, sweep: 0.4, dur: 0.5, gain: 0.6 * g, attack: 0.002, pan: sp.pan, wet: 0.2 });
    this.noiseBurst({ type: 'highpass', freq: 2500, q: 0.7, dur: 0.12, gain: 0.3 * g, attack: 0.001, pan: sp.pan, wet: 0.3 });
    // crackle
    for (let i = 0; i < 4; i++) {
      this.noiseBurst({ type: 'bandpass', freq: 1200 + Math.random() * 1800, q: 2, dur: 0.06, gain: 0.14 * g, when: 0.15 + Math.random() * 0.4, pan: sp.pan, wet: 0.2 });
    }
  }

  footstep(sprinting) {
    if (!this.ready) return;
    const v = sprinting ? 1.25 : 1.0;
    this.noiseBurst({ type: 'bandpass', freq: 280 + Math.random() * 120, q: 0.9, dur: 0.09, gain: 0.16 * v, attack: 0.003, wet: 0.18 });
    this.noiseBurst({ type: 'highpass', freq: 2500, q: 0.6, dur: 0.035, gain: 0.05 * v, attack: 0.001, wet: 0.1 });
    this.tone({ type: 'sine', f0: 90 + Math.random() * 20, f1: 50, dur: 0.08, gain: 0.14 * v, attack: 0.002, wet: 0.05 });
  }

  heartbeat(strength = 1) {
    if (!this.ready) return;
    this.tone({ type: 'sine', f0: 64, f1: 40, dur: 0.16, gain: 0.26 * strength, attack: 0.01, wet: 0.05 });
    this.tone({ type: 'sine', f0: 54, f1: 34, dur: 0.14, gain: 0.19 * strength, when: 0.21, attack: 0.01, wet: 0.05 });
  }

  playerHurt() {
    this.tone({ type: 'sine', f0: 130, f1: 55, dur: 0.2, gain: 0.4, attack: 0.002, wet: 0.1 });
    this.noiseBurst({ type: 'bandpass', freq: 700, q: 0.8, dur: 0.15, gain: 0.25, attack: 0.002, wet: 0.15 });
    this.tone({ type: 'square', f0: 1600, f1: 1200, dur: 0.05, gain: 0.05, wet: 0.05 });
  }

  pickup(kind) {
    if (!this.ready) return;
    if (kind === 'medkit') {
      this.tone({ type: 'sine', f0: 523, f1: 784, sweep: 0.12, dur: 0.18, gain: 0.16, attack: 0.005, wet: 0.3 });
      this.tone({ type: 'triangle', f0: 1046, dur: 0.22, gain: 0.1, when: 0.1, attack: 0.005, wet: 0.3 });
    } else {
      this.noiseBurst({ type: 'bandpass', freq: 1600, q: 2, dur: 0.06, gain: 0.2, wet: 0.1 });
      this.tone({ type: 'square', f0: 320, f1: 520, sweep: 0.08, dur: 0.12, gain: 0.1, lp: 1800, wet: 0.2 });
    }
  }

  klaxon() {
    if (!this.ready) return;
    // three descending two-tone wails
    for (let i = 0; i < 3; i++) {
      const when = i * 0.56;
      this.tone({ type: 'square', f0: 392, dur: 0.27, gain: 0.075, when, lp: 1500, wet: 0.55, attack: 0.012 });
      this.tone({ type: 'sawtooth', f0: 294, dur: 0.27, gain: 0.06, when: when + 0.28, lp: 1150, wet: 0.55, attack: 0.012 });
    }
  }

  thunder(power = 1, delayMs = 0) {
    if (!this.ready) return;
    setTimeout(() => {
      if (!this.ready) return;
      this.noiseBurst({ type: 'lowpass', freq: 190, freqTo: 55, sweep: 2.2, q: 0.5, dur: 2.9, gain: 0.5 * power, attack: 0.25, wet: 0.6 });
      this.noiseBurst({ type: 'lowpass', freq: 420, freqTo: 90, sweep: 0.6, q: 0.6, dur: 0.7, gain: 0.28 * power, attack: 0.02, wet: 0.5 });
      this.noiseBurst({ type: 'bandpass', freq: 900, freqTo: 300, sweep: 0.35, q: 0.8, dur: 0.4, gain: 0.12 * power, attack: 0.005, wet: 0.5 });
      this.tone({ type: 'sine', f0: 52, f1: 28, sweep: 1.4, dur: 2.0, gain: 0.28 * power, attack: 0.05, wet: 0.3 });
    }, delayMs);
  }

  uiClick() {
    this.noiseBurst({ type: 'bandpass', freq: 2200, q: 3, dur: 0.03, gain: 0.14, wet: 0.05 });
    this.tone({ type: 'triangle', f0: 720, f1: 520, dur: 0.06, gain: 0.08, wet: 0.1 });
  }

  extraction() {
    if (!this.ready) return;
    // rising two-tone chime
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.tone({ type: 'triangle', f0: f, dur: 0.6, gain: 0.14, when: i * 0.12, wet: 0.5, attack: 0.01 });
      this.tone({ type: 'sine', f0: f * 2, dur: 0.4, gain: 0.04, when: i * 0.12, wet: 0.5, attack: 0.01 });
    });
  }

  stinger(win) {
    if (!this.ready) return;
    const notes = win ? [146.83, 220, 293.66, 369.99] : [110, 130.81, 155.56, 164.81];
    notes.forEach((f, i) => {
      this.tone({ type: 'sawtooth', f0: f, dur: 2.4, gain: 0.06, when: i * 0.05, lp: 700, attack: 0.08, wet: 0.6 });
      this.tone({ type: 'sine', f0: f / 2, dur: 2.4, gain: 0.07, when: i * 0.05, attack: 0.08, wet: 0.4 });
    });
  }
}
