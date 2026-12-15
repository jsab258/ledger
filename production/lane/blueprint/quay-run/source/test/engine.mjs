// Render the engine model offline and report level and spectrum, since nobody here can listen to it.
import { EngineDSP } from '../src/audio.js';
import fs from 'fs';
const sr = 48000;
function render(rpm, load, secs = 1.0, cut = 0) { const d = new EngineDSP(sr); d.tRpm = d.rpm = rpm; d.tLoad = d.load = load; d.tCut = cut; const out = new Float32Array(sr * secs); d.process(out, out.length); return out.subarray(sr * 0.3); }
function stats(x) { let p = 0, s = 0, dc = 0; for (const v of x) { p = Math.max(p, Math.abs(v)); s += v * v; dc += v; } return { peak: p, rms: Math.sqrt(s / x.length), dc: dc / x.length }; }
function band(x, f0, f1) { // crude DFT power between f0 and f1
  const n = 8192, re = new Float32Array(n), w = (i) => 0.5 - 0.5 * Math.cos(2 * Math.PI * i / n); let tot = 0;
  for (let k = Math.floor(f0 * n / sr); k <= Math.ceil(f1 * n / sr); k++) { let a = 0, b = 0; for (let i = 0; i < n; i++) { const v = x[i] * w(i), ph = 2 * Math.PI * k * i / n; a += v * Math.cos(ph); b -= v * Math.sin(ph); } tot += a * a + b * b; }
  return 10 * Math.log10(tot / n / n + 1e-12);
}
function peakFreq(x, fmax = 600) { const n = 16384; let best = 0, bf = 0; for (let k = 2; k < fmax * n / sr; k++) { let a = 0, b = 0; for (let i = 0; i < n; i += 2) { const v = x[i] * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / n)), ph = 2 * Math.PI * k * i / n; a += v * Math.cos(ph); b -= v * Math.sin(ph); } const m = a * a + b * b; if (m > best) { best = m; bf = k * sr / n; } } return bf; }
for (const [rpm, load] of [[850, 0.12], [2000, 0.1], [2000, 1], [3500, 0.1], [3500, 1], [5500, 0.05], [5500, 1], [6500, 1]]) {
  const x = render(rpm, load), s = stats(x);
  console.log(`rpm ${rpm} load ${load}: peak ${s.peak.toFixed(3)} rms ${s.rms.toFixed(3)} (${(20 * Math.log10(s.rms)).toFixed(1)} dBFS) dc ${s.dc.toExponential(1)} | firing ${(rpm / 30).toFixed(0)} Hz, strongest below 600 Hz at ${peakFreq(x).toFixed(0)} Hz | bands dB: <150 ${band(x, 30, 150).toFixed(0)}  150-500 ${band(x, 150, 500).toFixed(0)}  500-2k ${band(x, 500, 2000).toFixed(0)}  2k-6k ${band(x, 2000, 6000).toFixed(0)}`);
}
const lim = stats(render(6500, 1, 1, 1)); console.log('limiter cut: rms', lim.rms.toFixed(3));
// write a WAV sweep for the record: idle, rev up under load, lift, limiter
{ const d = new EngineDSP(sr), secs = 9, out = new Float32Array(sr * secs), blk = 128;
  for (let i = 0; i < out.length; i += blk) { const t = i / sr; let rpm, load, cut = 0; if (t < 1.5) { rpm = 850; load = 0.12; } else if (t < 5) { rpm = 1200 + (t - 1.5) / 3.5 * 5300; load = 1; } else if (t < 6) { rpm = 6500; load = 1; cut = (Math.floor(t * 12) % 2); } else { rpm = 6500 - (t - 6) / 3 * 4500; load = 0; } d.tRpm = rpm; d.tLoad = load; d.tCut = cut; d.process(out.subarray(i, Math.min(out.length, i + blk)), Math.min(blk, out.length - i)); }
  const buf = Buffer.alloc(44 + out.length * 2); buf.write('RIFF', 0); buf.writeUInt32LE(36 + out.length * 2, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22); buf.writeUInt32LE(sr, 24); buf.writeUInt32LE(sr * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(out.length * 2, 40);
  let nan = 0; for (let i = 0; i < out.length; i++) { if (!isFinite(out[i])) nan++; buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * 32767))), 44 + i * 2); }
  fs.writeFileSync('shots/engine_sweep.wav', buf); console.log('sweep written, NaN samples:', nan, 'peak', stats(out).peak.toFixed(3)); }
