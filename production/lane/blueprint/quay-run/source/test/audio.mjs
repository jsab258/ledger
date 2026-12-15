// Renders 18 seconds of the game's sound offline in Chrome, through the real mix, and reports levels per second.
import { chromium } from 'playwright';
import { serve } from './serve.mjs';
import fs from 'fs';
const { server, url } = await serve('dist');
const browser = await chromium.launch({ headless: true, args: ['--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 480, height: 270 } });
const errs = []; page.on('pageerror', (e) => errs.push(String(e))); page.on('console', (m) => { if (m.type() === 'error' && !/ERR_TUNNEL/.test(m.text())) errs.push(m.text()); });
await page.goto(url); await page.waitForFunction(() => window.QR && window.QR.frames > 1, null, { timeout: 180000 });
const res = await page.evaluate(async () => {
  const sr = 44100, secs = 18, oc = new OfflineAudioContext(2, sr * secs, sr), A = window.QR.audio.constructor, a = new A(); a.vol = 0.8; await a.init(oc);
  const L = (x, a, b, c, d) => c + (d - c) * Math.min(1, Math.max(0, (x - a) / (b - a)));
  const st = (t) => {
    const s = { rpm: 850, load: 0, cut: false, speed: 0, slip: 0, wet: 1, rain: 0.5, cobble: 0, puddle: 0, scrape: 0, steam: 0, horn: false };
    if (t >= 2 && t < 6) { s.rpm = L(t, 2, 6, 1500, 6400); s.load = 1; s.speed = L(t, 2, 6, 0, 20); s.slip = t < 3 ? 0.7 : 0; }
    else if (t >= 6 && t < 7) { s.rpm = 6450; s.load = 1; s.cut = Math.floor(t * 12) % 2 === 0; s.speed = 20; }
    else if (t >= 7 && t < 9) { s.rpm = L(t, 7, 9, 5200, 2000); s.load = 0; s.speed = L(t, 7, 9, 20, 12); }
    else if (t >= 9 && t < 10) { s.rpm = 3000; s.load = 0.4; s.speed = 14; s.wet = 0; s.rain = 0; s.slip = 1; }
    else if (t >= 10 && t < 11) { s.rpm = 2500; s.load = 0.3; s.speed = 10; s.cobble = 1; }
    else if (t >= 11 && t < 12) { s.rpm = 1200; s.speed = 2; }
    else if (t >= 12 && t < 13) { s.rpm = 2000; s.speed = 8; s.scrape = t < 12.5 ? 0.8 : 0; }
    else if (t >= 13 && t < 14) { s.horn = t < 13.5; }
    else if (t >= 14 && t < 15) { s.rpm = 2500; s.speed = 12; s.puddle = 0.8; s.load = 0.3; }
    else if (t >= 15 && t < 16.5) { s.rain = 1; s.steam = 1; }
    else if (t >= 16.5) { s.rpm = 4000; s.load = 0.5; s.speed = 31; s.rain = 1; }   // 70 mph cruise in heavy rain
    return s;
  };
  const ev = { 11: () => { a.impact(10, 'wall'); }, 11.3: () => a.glass(), 11.6: () => a.impact(4, 'bollard'), 14: () => a.kerb(4), 14.4: () => a.splash(0.4), 5: () => a.click(true), 8: () => a.hit(0.11, 1700, 3, 0.03) };
  for (let i = 1; i < secs * 20; i++) { const t = i / 20; oc.suspend(t).then(() => { a.update(0.05, st(t)); for (const k in ev) if (Math.abs(t - Number(k)) < 0.024) ev[k](); oc.resume(); }); }
  const buf = await oc.startRendering(), d0 = buf.getChannelData(0), d1 = buf.getChannelData(1), rows = []; let nan = 0, peak = 0;
  for (let s = 0; s < secs; s++) { let sum = 0, pk = 0, zc = 0; for (let i = s * sr; i < (s + 1) * sr; i++) { const v = d0[i]; if (!isFinite(v)) nan++; sum += v * v; if (Math.abs(v) > pk) pk = Math.abs(v); if (i > 0 && (d0[i - 1] < 0) !== (v < 0)) zc++; } peak = Math.max(peak, pk); rows.push([s, (10 * Math.log10(sum / sr + 1e-12)).toFixed(1), pk.toFixed(3), Math.round(zc / 2)]); }
  // 16-bit mono wav for anyone who wants to listen
  const n = d0.length, wav = new DataView(new ArrayBuffer(44 + n * 2)); const w = (o, s) => { for (let i = 0; i < s.length; i++) wav.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); wav.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); wav.setUint32(16, 16, true); wav.setUint16(20, 1, true); wav.setUint16(22, 1, true); wav.setUint32(24, sr, true); wav.setUint32(28, sr * 2, true); wav.setUint16(32, 2, true); wav.setUint16(34, 16, true); w(36, 'data'); wav.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) wav.setInt16(44 + i * 2, Math.max(-1, Math.min(1, (d0[i] + d1[i]) * 0.5)) * 32767, true);
  let bin = ''; const u8 = new Uint8Array(wav.buffer); for (let i = 0; i < u8.length; i += 8192) bin += String.fromCharCode.apply(null, u8.subarray(i, i + 8192));
  return { mode: a.mode, rows, nan, peak, wav: btoa(bin) };
});
const what = ['idle, light rain', 'idle, light rain', 'full throttle, wheelspin in the wet', 'full throttle 2700-3900', 'full throttle 3900-5200', 'full throttle 5200-6400', 'on the limiter', 'off throttle 5200-3600', 'off throttle 3600-2000', 'dry tyre squeal', 'cobbles at 22 mph', 'wall hit, glass, bollard', 'scrape', 'horn', 'kerb, puddle splash', 'idle, heavy rain, steam', 'heavy rain, steam / 70 mph', '70 mph cruise, heavy rain'];
console.log('engine runs as:', res.mode, '| NaN samples:', res.nan, '| peak:', res.peak.toFixed(3));
for (const r of res.rows) console.log(String(r[0]).padStart(2) + ' s  ' + String(r[1]).padStart(6) + ' dB rms  peak ' + r[2] + '  ~' + String(r[3]).padStart(5) + ' Hz  ' + what[r[0]]);
fs.writeFileSync('shots/mix.wav', Buffer.from(res.wav, 'base64'));
if (errs.length) console.log('errors:', errs.slice(0, 5).join('\n'));
await browser.close(); server.close();
