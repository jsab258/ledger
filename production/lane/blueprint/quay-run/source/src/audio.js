// All sound is made in the page with Web Audio: no sound files at all.
//
// The engine is three layers made from one firing-pulse train and crossfaded by revs and load:
//   idle        a soft, slightly uneven beat, there below about 1500 rpm;
//   on throttle a hard-edged pulse with intake roar, there in proportion to the load;
//   off throttle a mellow exhaust note with a burble on the overrun, there when the throttle is shut above idle.
// A four-cylinder four-stroke fires twice a turn, so the beat is rpm / 30: about 28 Hz at an 850 rpm idle and
// about 210 Hz at the 6350 rpm change-up point. Each gear change of the automatic box dips the note briefly.
//
// Sounds are in three groups with their own volumes: engine, tyres (squeal, road noise, wet hiss, cobbles) and
// world (wind, rain, impacts, horns, the siren, switches and doors).
import { clamp, clamp01 } from './util.js';

const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// The three layer weights for an engine speed and a load (0..1). Shared by the sound model and its test.
export function engineLayers(rpm, load) {
  const up = ss(950, 1700, rpm), idle = (1 - up) * (1 - 0.5 * load);
  return { idle, on: Math.pow(Math.max(0, load), 0.7) * (0.35 + 0.65 * up), off: up * Math.pow(Math.max(0, 1 - load), 1.6) };
}
export const firingHz = (rpm) => rpm / 30;

// Self-contained so its source can also be loaded as an AudioWorklet (so it uses nothing from outside itself).
export class EngineDSP {
  constructor(sr) {
    this.sr = sr; this.th = 0; this.rpm = 850; this.load = 0; this.cut = 0; this.dip = 0; this.tRpm = 850; this.tLoad = 0; this.tCut = 0; this.tDip = 0; this.seed = 12345;
    this.cyl = 0; this.amp = 1; this.lastPh = 0; this.pop = 0; this.tick = 0; this.dc = 0; this.dcx = 0; this.lpOff = 0; this.lpIdle = 0; this.lp2 = 0; this.nz = 0;
    this.bias = [1.0, 0.84, 1.08, 0.92];
    const bp = (f, q) => { const w = 2 * Math.PI * f / sr, a = Math.sin(w) / (2 * q), a0 = 1 + a; return { b0: a / a0, b2: -a / a0, a1: -2 * Math.cos(w) / a0, a2: (1 - a) / a0, x1: 0, x2: 0, y1: 0, y2: 0 }; };
    // resonances: [idle body, idle box], [exhaust, manifold, intake roar], [overrun pipe, overrun body], mechanical
    this.fi = [bp(92, 2.6), bp(138, 3.0)]; this.fo = [bp(205, 2.2), bp(430, 1.6), bp(760, 1.3)]; this.ff = [bp(170, 2.0), bp(330, 1.5)]; this.fm = bp(2900, 0.9);
    this.w = [1, 0, 0];
  }
  rnd() { this.seed = (Math.imul(this.seed, 1664525) + 1013904223) | 0; return (this.seed >>> 8) / 16777216; }
  run(f, x) { const y = f.b0 * x + f.b2 * f.x2 - f.a1 * f.y1 - f.a2 * f.y2; f.x2 = f.x1; f.x1 = x; f.y2 = f.y1; f.y1 = y; return y; }
  process(out, n) {
    const sr = this.sr, k = 1 - Math.exp(-1 / (0.012 * sr)), kl = 1 - Math.exp(-1 / (0.03 * sr)), kd = 1 - Math.exp(-1 / (0.02 * sr)), w = this.w;
    for (let i = 0; i < n; i++) {
      this.rpm += (this.tRpm - this.rpm) * k; this.dip += (this.tDip - this.dip) * kd; this.cut += (this.tCut - this.cut) * 0.02;
      this.load += (this.tLoad * (1 - this.dip) - this.load) * kl;                 // a gear change shuts the throttle for a moment
      const rpm = this.rpm, load = this.load, rn = rpm / 6000;
      this.th += rpm / 30 / sr;                                   // one unit per firing
      const ph = this.th - Math.floor(this.th);
      if (ph < this.lastPh) {                                     // a cylinder fires
        this.cyl = (this.cyl + 1) & 3;
        const idleK = Math.max(0, Math.min(1, 1.4 - rpm / 1100)), jit = 0.05 + 0.13 * idleK;
        this.amp = this.bias[this.cyl] * (1 + (this.rnd() - 0.5) * 2 * jit) * (1 - 0.88 * this.cut);
        this.tick = 1;
        if (load < 0.12 && rpm > 1900 && this.rnd() < 0.085) this.pop = 0.5 + this.rnd() * 0.5;     // burble on the overrun
        if (this.th > 64) this.th -= 64;
        // layer weights, once per firing: idle, on throttle, off throttle
        const t = Math.min(1, Math.max(0, (rpm - 950) / 750)), up = t * t * (3 - 2 * t);
        w[0] = (1 - up) * (1 - 0.5 * load); w[1] = Math.pow(Math.max(0, load), 0.7) * (0.35 + 0.65 * up); w[2] = up * Math.pow(Math.max(0, 1 - load), 1.6);
      }
      this.lastPh = ph;
      const white = this.rnd() * 2 - 1; this.nz += (white - this.nz) * 0.35;
      this.tick *= 0.985; this.pop *= 0.9992;
      // idle layer: a soft pulse, uneven from cylinder to cylinder, heard through the body
      const pI = this.amp * (Math.exp(-ph * 3.4) * (1 - Math.exp(-ph * 38)) - 0.26);
      this.lpIdle += (pI - this.lpIdle) * 0.05;
      const sIdle = this.run(this.fi[0], pI) * 1.7 + this.run(this.fi[1], pI) * 0.9 + this.lpIdle * 1.1;
      // on-throttle layer: a quick rise and a decay that sharpens with load, plus intake noise let in on the half
      // of the cycle between firings
      const d = 3.2 + 7.5 * load, pO = this.amp * (0.45 + 0.55 * load) * (Math.exp(-ph * d) * (1 - Math.exp(-ph * 55)) - 0.5 / d);
      const gate = 0.5 - 0.5 * Math.cos(2 * Math.PI * (ph + 0.5)), intake = this.nz * gate * load * load * (0.35 + 0.9 * rn);
      let sOn = this.run(this.fo[0], pO) * (1.25 + 0.25 * load) + this.run(this.fo[1], pO * (0.5 + load) + intake * 0.7) * (0.75 + 0.6 * load) + this.run(this.fo[2], intake + pO * (0.2 + 0.5 * load)) * (0.34 + 0.66 * load);
      sOn = Math.tanh(sOn * (1.4 + 1.6 * load)) * 0.72;                       // grit under load
      // off-throttle layer: the same beat with the edge taken off, and pops in the pipe now and then
      const pF = this.amp * (Math.exp(-ph * 2.6) * (1 - Math.exp(-ph * 30)) - 0.33);
      this.lpOff += (pF - this.lpOff) * 0.06;
      const popx = this.nz * this.pop * this.pop * (1 - this.cut);
      const sOff = this.run(this.ff[0], pF + popx * 0.6) * 1.5 + this.run(this.ff[1], pF * 0.5 + popx) * 0.8 + this.lpOff * 0.9;
      // valve gear and injector tick, always there a little
      const mech = this.run(this.fm, white * this.tick * this.tick * (0.05 + 0.08 * rn)) * 0.6;
      let s = (sIdle * Math.sqrt(w[0]) * 0.62 + sOn * Math.sqrt(w[1]) * (0.85 + 0.5 * rn) + sOff * Math.sqrt(w[2]) * (0.42 + 0.35 * rn) + mech) * (1 - 0.72 * this.dip);
      this.lp2 += (s - this.lp2) * 0.45;
      const y = this.lp2 - this.dcx + 0.995 * this.dc; this.dcx = this.lp2; this.dc = y;
      out[i] = y * 0.8;
    }
  }
}
const WORKLET = (cls) => `const EngineDSP = ${cls};
class P extends AudioWorkletProcessor {
  static get parameterDescriptors() { return [{ name: 'rpm', defaultValue: 850, automationRate: 'k-rate' }, { name: 'load', defaultValue: 0, automationRate: 'k-rate' }, { name: 'cut', defaultValue: 0, automationRate: 'k-rate' }, { name: 'dip', defaultValue: 0, automationRate: 'k-rate' }]; }
  constructor() { super(); this.d = new EngineDSP(sampleRate); }
  process(inp, out, p) { const d = this.d; d.tRpm = p.rpm[0]; d.tLoad = p.load[0]; d.tCut = p.cut[0]; d.tDip = p.dip[0]; d.process(out[0][0], out[0][0].length); return true; }
}
registerProcessor('qr-engine', P);`;

// Tyre squeal: nothing below 80% of the grip a tyre has, rising to the limit, and on with the slip beyond it.
// use: the share of its grip the hardest-working tyre is using (0..1); slip: how far past the peak it is (0..1).
export function squealLevel(use, slip) { return 0.42 * ss(0.8, 1.0, use) + 0.58 * Math.pow(clamp01(slip), 1.3); }
// Which impact sound an impact speed gives.
export function impactTier(mph) { return mph < 5 ? 'tap' : mph < 15 ? 'thump' : mph < 30 ? 'crunch' : 'glass'; }

export class AudioSys {
  constructor() { this.ok = false; this.vol = 0.8; this.vols = { engine: 1, tyres: 1, world: 1 }; this.t = 0; this.lastImpact = 0; this.mode = 'none'; this.dipT = 0; this.sirenOn = 0; this.carNear = 1; }
  // given: an existing context to build on (used by the offline mix test); normally one is made here
  async init(given) {
    if (this.ok) return;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC && !given) return;
    const ctx = (this.ctx = given || new AC({ latencyHint: 'interactive' })), sr = ctx.sampleRate;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.knee.value = 12; comp.ratio.value = 5; comp.attack.value = 0.004; comp.release.value = 0.18;
    this.master = ctx.createGain(); this.master.gain.value = this.vol; comp.connect(this.master); this.master.connect(ctx.destination);
    // a short generated room so the car does not sound like it is in a void
    const rv = ctx.createConvolver(), len = Math.floor(sr * 1.1), ir = ctx.createBuffer(2, len, sr);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) { const t = i / len; d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 3.2) * (i < 600 ? i / 600 : 1) * (1 + 1.5 * Math.exp(-Math.pow((t - 0.07) / 0.02, 2))); } }
    rv.buffer = ir; rv.connect(comp);
    // the three groups: everything a group makes goes through its gain, dry and into the room
    const group = (send) => { const g = ctx.createGain(); g.connect(comp); const s = ctx.createGain(); s.gain.value = send; g.connect(s); s.connect(rv); return g; };
    this.gEng = group(0.16); this.gTyre = group(0.1); this.gWorld = group(0.16);
    this.applyVolumes();
    // noise sources
    const mkNoise = (brown) => { const b = ctx.createBuffer(1, sr * 2, sr), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; if (brown) { l = (l + 0.02 * w) / 1.02; d[i] = l * 3.5; } else d[i] = w; } return b; };
    this.white = mkNoise(false); this.brown = mkNoise(true);
    const loop = (buf, type, f, q, dest) => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = ctx.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(dest); s.start(0, Math.random()); return { f: fl, g }; };
    const T = this.gTyre, Wd = this.gWorld;
    this.road = loop(this.brown, 'lowpass', 300, 0.5, T); this.hiss = loop(this.white, 'bandpass', 5200, 0.7, T); this.cob = loop(this.brown, 'bandpass', 120, 1.2, T); this.squealN = loop(this.white, 'bandpass', 1500, 6, T);
    this.wind = loop(this.white, 'bandpass', 380, 0.6, Wd); this.wind2 = loop(this.brown, 'highpass', 900, 0.4, Wd);
    this.rain = loop(this.white, 'bandpass', 3300, 0.45, Wd); this.rain2 = loop(this.brown, 'highpass', 500, 0.3, Wd); this.scrape = loop(this.white, 'bandpass', 2400, 2.5, Wd); this.steam = loop(this.white, 'highpass', 4200, 0.4, Wd);
    // tyre squeal: two detuned saws through a resonant band
    { const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(); o1.type = o2.type = 'sawtooth'; const fl = ctx.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = 1150; fl.Q.value = 5; const g = ctx.createGain(); g.gain.value = 0; o1.connect(fl); o2.connect(fl); fl.connect(g); g.connect(T); o1.start(); o2.start(); this.sq = { o1, o2, f: fl, g }; }
    // horns: the player's (two reedy notes), and one voice shared by the traffic, placed by loudness and side
    const horn = (f1, f2) => { const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(); o1.type = o2.type = 'square'; o1.frequency.value = f1; o2.frequency.value = f2; const fl = ctx.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = 1300; fl.Q.value = 0.8; const g = ctx.createGain(); g.gain.value = 0; const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null; o1.connect(fl); o2.connect(fl); fl.connect(g); if (pan) { g.connect(pan); pan.connect(Wd); } else g.connect(Wd); o1.start(); o2.start(); return { g, pan, o1, o2 }; };
    this.horn = horn(415, 520).g; this.other = horn(370, 466);
    // siren: one saw swept between two notes, well away from any real two-tone pattern being copied note for note
    { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 600; const fl = ctx.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = 1100; fl.Q.value = 1.1; const g = ctx.createGain(); g.gain.value = 0; const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null; o.connect(fl); fl.connect(g); if (pan) { g.connect(pan); pan.connect(Wd); } else g.connect(Wd); o.start(); this.siren = { o, g, pan, ph: 0 }; }
    // engine: AudioWorklet where the page is allowed one, otherwise the same model on a script processor
    try {
      const url = URL.createObjectURL(new Blob([WORKLET(EngineDSP.toString())], { type: 'application/javascript' }));
      await ctx.audioWorklet.addModule(url);
      const node = new AudioWorkletNode(ctx, 'qr-engine', { numberOfInputs: 0, numberOfOutputs: 1, outputChannelCount: [1] });
      node.connect(this.gEng); this.engP = { rpm: node.parameters.get('rpm'), load: node.parameters.get('load'), cut: node.parameters.get('cut'), dip: node.parameters.get('dip') }; this.mode = 'worklet';
    } catch (e) {
      const dsp = (this.dsp = new EngineDSP(sr)), sp = ctx.createScriptProcessor(1024, 0, 1);
      sp.onaudioprocess = (ev) => dsp.process(ev.outputBuffer.getChannelData(0), 1024); sp.connect(this.gEng); this.mode = 'script';
    }
    this.ok = true;
    if (!given && ctx.state === 'suspended') { try { await ctx.resume(); } catch (e) { /* will resume on the next click */ } }
  }
  setVolume(v) { this.vol = v; if (this.ok) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05); }
  // Volumes of the three groups, each 0..1.
  setVolumes(v) { Object.assign(this.vols, v); this.applyVolumes(); }
  // carNear: 1 in or beside the car, falling toward 0 as the player walks away from it (engine and tyres only)
  applyVolumes() { if (!this.gEng) return; const t = this.ctx.currentTime, v = this.vols, n = this.carNear; this.gEng.gain.setTargetAtTime(0.9 * v.engine * n, t, 0.05); this.gTyre.gain.setTargetAtTime(v.tyres * n, t, 0.05); this.gWorld.gain.setTargetAtTime(v.world, t, 0.05); }
  suspend(on) { if (!this.ok) return; if (on) this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08); else { this.ctx.resume(); this.master.gain.setTargetAtTime(this.vol, this.ctx.currentTime, 0.1); } }
  // a short percussive voice: filtered noise burst plus an optional pitched thump. Goes to the world group.
  hit(gain, freq, q, dur, type = 'bandpass', thump = 0, thumpF = 60, delay = 0) {
    if (!this.ok || gain <= 0.001) return; const ctx = this.ctx, t = ctx.currentTime + delay;
    const s = ctx.createBufferSource(); s.buffer = this.white; const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; const g = ctx.createGain();
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur); s.connect(f); f.connect(g); g.connect(this.gWorld); s.start(t, Math.random() * 1.5, dur + 0.05);
    if (thump > 0) { const o = ctx.createOscillator(), og = ctx.createGain(); o.frequency.setValueAtTime(thumpF * 1.6, t); o.frequency.exponentialRampToValueAtTime(thumpF * 0.6, t + 0.16); og.gain.setValueAtTime(thump, t); og.gain.exponentialRampToValueAtTime(0.0008, t + 0.22); o.connect(og); og.connect(this.gWorld); o.start(t); o.stop(t + 0.25); }
  }
  ping(freq, gain, dur, delay = 0) { if (!this.ok) return; const ctx = this.ctx, t = ctx.currentTime + delay, o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = freq; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0005, t + dur); o.connect(g); g.connect(this.gWorld); o.start(t); o.stop(t + dur + 0.02); }
  // An impact, sized by its speed (m/s). Under 5 mph a tap; to 15 a thump; to 30 a crunch; above that a crunch
  // with breaking glass. loud scales it (a crash seen from a distance). Returns the tier.
  impact(v, kind, loud = 1) {
    const mph = v * 2.23694, tier = impactTier(mph);
    if (!this.ok) return tier; const now = this.ctx.currentTime; if (now - this.lastImpact < 0.09) return tier; this.lastImpact = now;
    if (kind === 'crate') { const a = clamp(v / 14, 0.04, 1) * loud; this.hit(0.35 * a + 0.1 * loud, 900, 1.2, 0.12, 'bandpass', 0.2 * a, 110); return tier; }
    if (tier === 'tap') { const a = (0.25 + 0.75 * clamp01(mph / 5)) * loud; this.hit(0.16 * a, 1900, 2.2, 0.05, 'bandpass', 0.14 * a, 95); }
    else if (tier === 'thump') { const a = (0.45 + 0.55 * clamp01((mph - 5) / 10)) * loud; this.hit(0.55 * a, 480, 0.7, 0.2, 'lowpass', 0.7 * a, 58); this.hit(0.2 * a, 2300, 1.4, 0.09, 'bandpass'); }
    else {
      const a = (0.7 + 0.3 * clamp01((mph - 15) / 15)) * loud;
      this.hit(0.95 * a, 520, 0.7, 0.34, 'lowpass', 0.95 * a, 50);                                   // the body takes it
      for (let i = 0; i < 5; i++) this.hit((0.5 - i * 0.07) * a, 1700 + Math.random() * 2200, 2.5, 0.07 + Math.random() * 0.1, 'bandpass', 0, 60, i * 0.035 + Math.random() * 0.02);   // metal folding, in a rattle
      if (tier === 'glass') this.glass(loud);
    }
    if (kind === 'lamp' || kind === 'post' || kind === 'bollard' || kind === 'chain') { const a = clamp(v / 14, 0.04, 1) * loud; this.ping(kind === 'chain' ? 1900 : 640, 0.12 * a, 0.5); this.ping(kind === 'chain' ? 2750 : 1570, 0.06 * a, 0.35, 0.01); }
    return tier;
  }
  glass(loud = 1) { if (!this.ok) return; this.hit(0.3 * loud, 6500, 1.2, 0.22, 'highpass'); for (let i = 0; i < 9; i++) this.ping(3200 + Math.random() * 5200, (0.05 + Math.random() * 0.05) * loud, 0.08 + Math.random() * 0.2, Math.random() * 0.35); }
  kerb(v) { this.hit(clamp(v * 0.06, 0, 0.35), 260, 0.8, 0.1, 'lowpass', clamp(v * 0.12, 0, 0.7), 70); }
  // A gear change: the engine note dips for a moment, with a small click from the box.
  shift() {
    if (!this.ok) return; const t = this.ctx.currentTime;
    if (this.engP) { const d = this.engP.dip; d.cancelScheduledValues(t); d.setValueAtTime(1, t); d.setValueAtTime(1, t + 0.11); d.linearRampToValueAtTime(0, t + 0.3); } else this.dipT = 0.3;
    this.hit(0.07, 1500, 3, 0.03); this.hit(0.09, 1000, 2.5, 0.04, 'bandpass', 0.05, 150, 0.1);
  }
  ratchet() { for (let i = 0; i < 4; i++) this.hit(0.08, 2600, 5, 0.02, 'bandpass', 0, 60, i * 0.045); }
  splash(a) { this.hit(clamp(a, 0, 0.6), 1800, 0.5, 0.35, 'bandpass'); }
  click(hi) { this.hit(0.07, hi ? 3100 : 2200, 6, 0.018); }
  // A car door: the latch, then the thud of it opening or shutting.
  door(shut) { if (shut) { this.hit(0.3, 420, 0.9, 0.12, 'lowpass', 0.5, 85); this.hit(0.12, 2400, 3, 0.03, 'bandpass', 0, 60, 0.01); } else { this.hit(0.12, 2100, 4, 0.03); this.hit(0.1, 700, 1.2, 0.08, 'bandpass', 0.12, 120, 0.05); } }
  // A footstep, quiet: a little scuff on the road.
  step(wet) { this.hit(0.035, wet ? 2600 : 1500, 1.2, 0.05, 'bandpass', 0.02, 140); }
  // Another driver's horn for a moment. near: 1 right beside the listener, falling toward 0 far away; pan: -1 left .. 1 right.
  honk(near, pan = 0, dur = 0.5) {
    if (!this.ok) return; const t = this.ctx.currentTime, g = this.other.g.gain, a = 0.2 * clamp01(near);
    g.cancelScheduledValues(t); g.setTargetAtTime(a, t, 0.012); g.setTargetAtTime(0, t + dur, 0.02); if (this.other.pan) this.other.pan.pan.setTargetAtTime(clamp(pan, -1, 1), t, 0.03);
  }
  // continuous sounds, once a frame. s: rpm, load, cut, speed (m/s), use (share of grip in use, 0..1), slip (past
  // the peak, 0..1), wet, rain, cobble, puddle, scrape, steam (0..1), horn (bool), siren: { near, pan } or null,
  // carNear (0..1, optional): how near the listener is to the car
  update(dt, s) {
    if (!this.ok) return; const ctx = this.ctx, t = ctx.currentTime, set = (p, v, tc = 0.04) => p.setTargetAtTime(v, t, tc);
    { const n = s.carNear == null ? 1 : clamp01(s.carNear); if (Math.abs(n - this.carNear) > 0.01 || (n === 1) !== (this.carNear === 1)) { this.carNear = n; this.applyVolumes(); } }
    if (this.engP) { set(this.engP.rpm, s.rpm, 0.02); set(this.engP.load, s.load, 0.03); set(this.engP.cut, s.cut ? 1 : 0, 0.005); }
    else if (this.dsp) { this.dsp.tRpm = s.rpm; this.dsp.tLoad = s.load; this.dsp.tCut = s.cut ? 1 : 0; this.dipT = Math.max(0, this.dipT - dt); this.dsp.tDip = this.dipT > 0.19 ? 1 : this.dipT / 0.19; }
    const v = Math.abs(s.speed), vn = clamp01(v / 40);
    // road noise rises with speed; on a wet road a hiss rides on it; cobbles rumble
    set(this.road.g.gain, 0.5 * Math.pow(vn, 0.8) + 0.02 * clamp01(v)); set(this.road.f.frequency, 160 + 900 * vn);
    set(this.hiss.g.gain, 0.2 * s.wet * Math.pow(clamp01(v / 28), 1.3) * (1 + 1.4 * s.puddle)); set(this.hiss.f.frequency, 3600 + 3200 * vn);
    set(this.cob.g.gain, 0.9 * s.cobble * clamp01(v / 14)); set(this.cob.f.frequency, 70 + clamp(v / 0.14, 0, 260) * 0.6);
    // wind: a low rush that grows with the square of speed, and a thin whistle on top of it once past about 50 mph
    set(this.wind.g.gain, 0.24 * vn * vn); set(this.wind.f.frequency, 260 + 520 * vn); set(this.wind2.g.gain, 0.05 * ss(20, 42, v));
    set(this.rain.g.gain, 0.055 * s.rain + 0.05 * s.rain * s.rain, 0.3); set(this.rain2.g.gain, 0.05 * s.rain * s.rain, 0.3);
    // squeal from 80% of the grip limit, louder and higher past it; on a wet road it is a duller scrub
    const lv = squealLevel(s.use || 0, s.slip || 0), sl = clamp01(s.slip || 0), dry = 1 - 0.8 * s.wet;
    set(this.sq.g.gain, 0.16 * lv * dry * (1 - 0.7 * s.cobble), 0.05); const sf = 760 + 180 * ss(0.8, 1, s.use || 0) + 480 * sl + 9 * v; set(this.sq.o1.frequency, sf, 0.08); set(this.sq.o2.frequency, sf * 1.012 + 3, 0.08); set(this.sq.f.frequency, sf * 1.2, 0.08);
    set(this.squealN.g.gain, 0.3 * lv * (0.35 + 0.65 * s.wet), 0.05); set(this.squealN.f.frequency, 900 + 900 * sl, 0.08);
    set(this.scrape.g.gain, 0.45 * s.scrape, 0.03); set(this.scrape.f.frequency, 1500 + 2200 * s.scrape + Math.random() * 500, 0.02);
    set(this.steam.g.gain, 0.05 * s.steam, 0.3);
    set(this.horn.gain, s.horn ? 0.16 : 0, 0.012);
    // siren: a slow rise and fall between two notes while the police car's lights are on
    const sr = this.siren, on = s.siren ? clamp01(s.siren.near) : 0;
    set(sr.g.gain, 0.11 * on, 0.08); if (on > 0) { sr.ph += dt; const u = 0.5 - 0.5 * Math.cos(sr.ph * 2 * Math.PI / 3.2); set(sr.o.frequency, 620 + 520 * u, 0.02); if (sr.pan) set(sr.pan.pan, clamp(s.siren.pan, -1, 1), 0.05); }
  }
}
