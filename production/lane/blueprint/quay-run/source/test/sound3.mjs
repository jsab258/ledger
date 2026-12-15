// Sound checks (round three, A4), headless. Nobody here can listen, so the engine model is rendered and measured:
// its beat, its three layers, the dip at a gear change, where the tyre squeal starts, and the impact sizes.
//   node test/sound3.mjs
import { EngineDSP, engineLayers, firingHz, squealLevel, impactTier } from '../src/audio.js';
import { defaultParams } from '../src/params.js';
let fails = 0; const ok = (name, cond, extra = '') => { if (!cond) fails++; console.log((cond ? 'ok   ' : 'FAIL ') + name + (extra ? '  ' + extra : '')); };
const sr = 48000, p = defaultParams();
function render(rpm, load, secs = 1.2, dip = 0) { const d = new EngineDSP(sr); d.tRpm = d.rpm = rpm; d.tLoad = d.load = load; d.tDip = d.dip = dip; const out = new Float32Array(Math.round(sr * secs)); d.process(out, out.length); return out.subarray(Math.round(sr * 0.4)); }
const rms = (x) => { let s = 0; for (const v of x) s += v * v; return Math.sqrt(s / x.length); };
const dB = (v) => 20 * Math.log10(v + 1e-12);
// the beat of a rendered sound: the period (lag) at which it best repeats, searched around the expected firing rate
function beatHz(x, expect) {
  const n = Math.min(x.length, sr), lo = Math.floor(sr / (expect * 1.6)), hi = Math.ceil(sr / (expect * 0.62)); let best = -1e9, bl = 0;
  for (let lag = lo; lag <= hi; lag++) { let s = 0; for (let i = 0; i + lag < n; i += 2) s += x[i] * x[i + lag]; s /= (n - lag); if (s > best) { best = s; bl = lag; } }
  return sr / bl;
}
// energy in a band, by a plain DFT over a windowed stretch
function band(x, f0, f1) { const n = 8192; let tot = 0; for (let k = Math.max(1, Math.floor(f0 * n / sr)); k <= Math.ceil(f1 * n / sr); k++) { let a = 0, b = 0; for (let i = 0; i < n; i++) { const v = x[i] * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / n)), ph = 2 * Math.PI * k * i / n; a += v * Math.cos(ph); b -= v * Math.sin(ph); } tot += a * a + b * b; } return 10 * Math.log10(tot / n / n + 1e-12); }

// ---- the beat: rpm / 30 for a four-cylinder
const idleHz = firingHz(p.idleRpm), topHz = firingHz(p.limiterRpm), upHz = firingHz(p.autoShiftRpm);
ok('firing rate is about 28 Hz at idle and about 210 Hz at the limit', Math.abs(idleHz - 28) < 1.5 && topHz > 200 && topHz < 220, `${idleHz.toFixed(1)} Hz at ${p.idleRpm} rpm, ${upHz.toFixed(1)} Hz where the automatic changes up (${p.autoShiftRpm} rpm), ${topHz.toFixed(1)} Hz at the ${p.limiterRpm} rpm limiter`);
const bIdle = beatHz(render(p.idleRpm, 0.1, 2.4), idleHz), bTop = beatHz(render(p.limiterRpm, 1), topHz), bMid = beatHz(render(3000, 0.6), 100);
ok('the rendered engine beats at that rate', Math.abs(bIdle - idleHz) < 1 && Math.abs(bTop - topHz) < 4 && Math.abs(bMid - 100) < 2, `measured ${bIdle.toFixed(1)} Hz at idle, ${bMid.toFixed(1)} Hz at 3000 rpm, ${bTop.toFixed(1)} Hz at the limiter`);
// ---- three layers, crossfaded by revs and load
const L = engineLayers, a = L(850, 0.05), b = L(4500, 1), c = L(4500, 0), d = L(1300, 0.3);
ok('idle layer at idle, on-throttle layer under load, off-throttle layer on a shut throttle', a.idle > 0.9 && a.on < 0.2 && a.off < 0.05 && b.on > 0.95 && b.idle === 0 && b.off === 0 && c.off > 0.95 && c.on === 0 && c.idle === 0, JSON.stringify([a, b, c].map((w) => [w.idle.toFixed(2), w.on.toFixed(2), w.off.toFixed(2)])));
ok('between them the layers overlap (a crossfade, not a switch)', d.idle > 0.1 && d.on > 0.1 && d.off > 0.05, JSON.stringify([d.idle.toFixed(2), d.on.toFixed(2), d.off.toFixed(2)]));
let step = 0; for (let rpm = 700; rpm < 6500; rpm += 10) for (let k = 0; k <= 20; k++) { const ld = k / 20, u = L(rpm, ld), v = L(rpm + 10, ld), w = L(rpm, Math.min(1, ld + 0.05)); step = Math.max(step, Math.abs(u.idle - v.idle), Math.abs(u.on - v.on), Math.abs(u.off - v.off), Math.abs(u.idle - w.idle), Math.abs(u.off - w.off)); }
ok('no layer jumps anywhere across revs and load', step < 0.09, 'largest change for 10 rpm or 5% load: ' + step.toFixed(3));
const on = render(3500, 1), off = render(3500, 0), part = render(3500, 0.4);
ok('on throttle is louder and harder-edged than off throttle at the same revs', dB(rms(on)) - dB(rms(off)) > 4 && band(on, 500, 3000) - band(off, 500, 3000) > 6 && rms(part) > rms(off) && rms(part) < rms(on), `${dB(rms(on)).toFixed(1)} dB on, ${dB(rms(part)).toFixed(1)} dB at 40% load, ${dB(rms(off)).toFixed(1)} dB off; 0.5 to 3 kHz ${(band(on, 500, 3000) - band(off, 500, 3000)).toFixed(0)} dB apart`);
// overrun burble: pops only off the throttle above about 1900 rpm
{ const d1 = new EngineDSP(sr); d1.tRpm = d1.rpm = 4000; d1.tLoad = d1.load = 0; let pops = 0, last = 0; const buf = new Float32Array(128); for (let i = 0; i < sr * 6 / 128; i++) { d1.process(buf, 128); if (d1.pop > 0.3 && last <= 0.3) pops++; last = d1.pop; }
  const d2 = new EngineDSP(sr); d2.tRpm = d2.rpm = 4000; d2.tLoad = d2.load = 0.8; let pops2 = 0; for (let i = 0; i < sr * 6 / 128; i++) { d2.process(buf, 128); if (d2.pop > 0.3) pops2++; }
  ok('overrun burble: pops in the exhaust off the throttle, none under load', pops >= 4 && pops2 === 0, pops + ' pops in 6 s at 4000 rpm off the throttle'); }
// ---- a short dip at each automatic gear change
{ const dsp = new EngineDSP(sr); dsp.tRpm = dsp.rpm = 5000; dsp.tLoad = dsp.load = 1; const blk = 480, lev = []; const buf = new Float32Array(blk);
  for (let i = 0; i < 150; i++) { const t = i * blk / sr; dsp.tDip = t >= 0.5 && t < 0.69 ? 1 : 0; dsp.process(buf, blk); lev.push(rms(buf)); }
  const before = lev.slice(30, 48).reduce((x, y) => x + y) / 18, low = Math.min(...lev.slice(50, 75)), after = lev.slice(110, 140).reduce((x, y) => x + y) / 30, tLow = (50 + lev.slice(50, 75).indexOf(low)) * blk / sr;
  ok('a gear change dips the engine note briefly and it comes back', dB(before) - dB(low) > 6 && Math.abs(dB(after) - dB(before)) < 1.5 && tLow - 0.5 < 0.3, `down ${(dB(before) - dB(low)).toFixed(1)} dB, lowest ${(tLow - 0.5).toFixed(2)} s after the change starts, back to within ${Math.abs(dB(after) - dB(before)).toFixed(1)} dB`); }
// ---- tyre squeal starts at about 80% of the grip limit and rises with slip
ok('tyre squeal: silent up to 80% of the grip limit', squealLevel(0.5, 0) === 0 && squealLevel(0.8, 0) === 0);
ok('tyre squeal: rises from there to the limit', squealLevel(0.85, 0) > 0 && squealLevel(0.9, 0) > squealLevel(0.85, 0) && squealLevel(1, 0) > squealLevel(0.9, 0), [0.8, 0.85, 0.9, 0.95, 1].map((u) => squealLevel(u, 0).toFixed(2)).join(' '));
ok('tyre squeal: and on with the slip past the limit', squealLevel(1, 0.3) > squealLevel(1, 0) && squealLevel(1, 1) > squealLevel(1, 0.3) && squealLevel(1, 1) <= 1.0001, [0, 0.3, 0.6, 1].map((s) => squealLevel(1, s).toFixed(2)).join(' '));
// ---- impact sounds sized by impact speed
ok('impact sounds by speed: tap under 5 mph, thump to 15, crunch to 30, crunch with glass above', impactTier(2) === 'tap' && impactTier(4.9) === 'tap' && impactTier(5) === 'thump' && impactTier(14.9) === 'thump' && impactTier(15) === 'crunch' && impactTier(29.9) === 'crunch' && impactTier(30) === 'glass' && impactTier(60) === 'glass');
// ---- nothing breaks: no NaN, no clipping, no DC, across the range
{ let bad = 0, peak = 0; for (const rpm of [600, 850, 1500, 3000, 5000, 6500, 7200]) for (const ld of [0, 0.3, 1]) { const x = render(rpm, ld, 0.8); for (const v of x) { if (!isFinite(v)) bad++; if (Math.abs(v) > peak) peak = Math.abs(v); } }
  ok('the engine model stays finite and below full scale everywhere', bad === 0 && peak < 1, 'peak ' + peak.toFixed(2)); }
console.log(fails ? fails + ' FAILED' : 'all passed'); process.exit(fails ? 1 : 0);
