#!/usr/bin/env node
// Films a stretch of the tester's play for a judge: plays a recording (OUTDIR/recordings or OUTDIR/replays) through the
// game's door again, draws and photographs the screen at a steady rate inside a window of game time, and joins the
// pictures into an MP4 at true speed where ffmpeg is there (the pictures alone are enough for a picture judge).
// node film.mjs --rec RECORDING.json --dist DIST --src SRC --from S --to S [--fps 5] --out DIR
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
const args = process.argv.slice(2);
const arg = (n, d = null) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const PT = dirname(fileURLToPath(import.meta.url));
const { Session, serve, openBrowser } = await import(join(PT, 'lib', 'session.mjs'));
const { loadData, solids } = await import(join(PT, 'lib', 'edges.mjs'));
const rec = JSON.parse(readFileSync(resolve(arg('--rec')), 'utf8'));
const dist = resolve(arg('--dist')), src = resolve(arg('--src')), out = resolve(arg('--out'));
const fps = Number(arg('--fps', '5')), from = Number(arg('--from', '0')), to = Number(arg('--to'));
const HZ = 60, every = 3 * Math.max(1, Math.round(20 / Math.min(20, fps))), s0 = Math.round(from * HZ), s1 = s0 + every * Math.floor(Math.round((to - from) * HZ) / every);
mkdirSync(join(out, 'frames'), { recursive: true });
const browser = await openBrowser(), server = await serve(dist);
const { MAP, LABS } = loadData(src);
const rs = rec.lab === 'walk' ? (LABS && LABS.reset) : (LABS && LABS.drive_yard && LABS.drive_yard.reset);
const s = await Session.open({ browser, server, src, seed: rec.seed, logDir: join(out, 'logs'), name: 'clip-' + rec.script, lab: rec.lab, solids: solids(MAP), renderEvery: 1e9, cutControls: rs ? new Set([rs.pad, rs.key]) : null });
const frames = [];
try {
  const events = rec.events.slice();
  let nextFrame = s0, ei = 0;
  while (s.step < s1 || ei < events.length && events[ei].step <= s1) {
    const nextEv = ei < events.length ? events[ei].step : Infinity;
    const target = Math.min(nextEv, nextFrame, s1);
    // up to the window the steps run undrawn; inside it the film runs at true speed (session.mjs filmTicks), a frame of
    // the game every third step, so a picture falls only on a whole three from the window's start
    if (target > s.step) { if (s.film) await s.filmTicks(target - s.step, target === nextFrame); else await s.ticks(target - s.step); }
    while (ei < events.length && events[ei].step <= s.step) {
      const e = events[ei++];
      if (e.call === 'press') await s.press(e.args);
      else if (e.call === 'mouse') await s.mouseDrag(e.args.dx, e.args.dy, e.args);
      else if (e.call === 'save') await s.save(e.args.name);
      else if (e.call === 'restore') await s.restore(e.args.name);
    }
    if (s.step >= nextFrame && nextFrame <= s1) {
      if (!s.film) { await s.drawNow(true); await s.filmOn(); }
      const buf = await s.filmShot(80);
      const i = frames.length;
      writeFileSync(join(out, 'frames', `f${String(i).padStart(5, '0')}.jpg`), buf);
      frames.push({ i, step: s.step, t: +((s.step - s0) / HZ).toFixed(3) });
      nextFrame += every;
    }
    if (s.step >= s1 && ei >= events.length) break;
    if (s.step >= s1 && nextEv > s1) break;
  }
} finally { await s.close(); await browser.close(); await server.close(); }
try { execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(HZ / every), '-i', join(out, 'frames', 'f%05d.jpg'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '23', join(out, 'clip.mp4')]); } catch { /* no ffmpeg: the pictures stand */ }
const trips = s.trips.filter((t) => !t.perf).map((t) => ({ kind: t.kind, step: t.step, t: +((t.step - s0) / HZ).toFixed(2), inWindow: t.step >= s0 && t.step <= s1, detail: (t.detail || '').slice(0, 240) }));
writeFileSync(join(out, 'truth-machine.json'), JSON.stringify({ script: rec.script, lab: rec.lab, seed: rec.seed, build: s.build, from, to, fps: HZ / every, frames: frames.length, trips }, null, 1));
console.log(JSON.stringify({ out, frames: frames.length, build: s.build, tripsInWindow: trips.filter((t) => t.inWindow).length }));
