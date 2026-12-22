#!/usr/bin/env node
// The player's chair: holds one lab of a built game open and lets a player with no knowledge of the code play it by
// DualSense, one short stretch at a time, seeing the film of what his hands did. A player is a fresh model session (or
// a person at a shell): it is told what the game wants to be and nothing about its faults, its checks or its history.
//   node player.mjs --dist DIST --src SRC --lab drive|walk [--drill N] --out DIR [--port 8871]     (the chair)
//   curl -s localhost:8871/play -d '[{"left":[0,1],"s":2},{"left":[0,1],"hold":["L3"],"s":1}]'      (one stretch)
// Each part of a stretch: left/right [x,y] -1 to 1 (y 1 is up), L2/R2 0 to 1, hold [buttons], tap [buttons], s seconds,
// fps (5 by default, up to 20: a wheel's turning wants 10 or more). The answer names a sheet of the frames in order, the words on screen, and the speed and turning a
// player's eyes would take from the motion. Nothing here says what is right or wrong.
import { mkdirSync, writeFileSync, appendFileSync } from 'node:fs';
import http from 'node:http';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { Session, serve, openBrowser } from './lib/session.mjs';
import { loadData, solids } from './lib/edges.mjs';
import { enterYard, enterDrill } from './lib/checklist.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2), arg = (n, d = null) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const dist = resolve(arg('--dist')), src = resolve(arg('--src')), out = resolve(arg('--out')), lab = arg('--lab', 'drive');
const BTN = { cross: 'PadA', circle: 'PadB', square: 'PadX', triangle: 'PadY', l1: 'PadLB', r1: 'PadRB', l3: 'PadLS', r3: 'PadRS', options: 'PadStart', create: 'PadBack', up: 'PadUp', down: 'PadDown', left: 'PadLeft', right: 'PadRight' };
const btn = (b) => { const c = BTN[String(b).toLowerCase()]; if (!c) throw new Error(`no button "${b}": use ${Object.keys(BTN).join(', ')}, and L2/R2 as numbers`); return c; };
for (const d of ['frames', 'sheets', 'logs']) mkdirSync(join(out, d), { recursive: true });
const browser = await openBrowser(), server = await serve(dist), { MAP } = loadData(src);
const s = await Session.open({ browser, server, src, seed: Number(arg('--seed', '1990')), logDir: join(out, 'logs'), name: 'player', lab, solids: solids(MAP), renderEvery: 1e9 });
if (lab === 'walk') await enterDrill(s, Number(arg('--drill', '1')) - 1, 'pad'); else await enterYard(s, 'pad');
await s.drawNow(true); await s.filmOn(); await s.filmTicks(3); // from here the film runs at true speed (footproof.mjs)
let n = 0, play = 0, frameNo = 0;
const shot = async (label) => {
  const f = join(out, 'frames', `f${String(frameNo++).padStart(5, '0')}.jpg`);
  writeFileSync(f, await s.filmShot());
  const st = await s.state(), who = st.tom.inCar ? st.car : st.tom;
  return { f, t: +play.toFixed(2), label, inCar: st.tom.inCar, x: who.x, y: who.y, ang: who.ang };
};
const wrap = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
async function stretch(parts) {
  if (!Array.isArray(parts)) parts = [parts];
  const total = parts.reduce((t, p) => t + Number(p.s || 1), 0); if (total > 12) throw new Error('a stretch is 12 seconds at most');
  const frames = [await shot('before')], prev = {};
  const set = async (p) => {
    for (const [k, w] of [['left', 'L'], ['right', 'R']]) { const v = p[k] || [0, 0]; if (JSON.stringify(v) !== JSON.stringify(prev[k] || [0, 0])) { await s.stick(w, +v[0] || 0, +v[1] || 0); prev[k] = v; } }
    for (const [k, c] of [['L2', 'PadLT'], ['R2', 'PadRT']]) { const v = +(p[k] ?? 0); if (v !== (prev[k] || 0)) { if (v > 0) await s.padValue(c, Math.min(1, v)); else await s.padUp(c); prev[k] = v; } }
    const want = new Set((p.hold || []).map(btn)), had = prev.hold || new Set();
    for (const c of had) if (!want.has(c)) await s.padUp(c);
    for (const c of want) if (!had.has(c)) await s.padDown(c);
    prev.hold = want;
    for (const b of p.tap || []) await s.padTap(btn(b));
  };
  for (const p of parts) {
    await set(p);
    const every = 3 * Math.max(1, Math.round(20 / Math.min(20, Number(p.fps || 5)))); let left = 3 * Math.max(1, Math.round(Number(p.s || 1) * 20));
    while (left > 0) { const k = Math.min(every, left); await s.filmTicks(k); left -= k; play += k / 60; frames.push(await shot('')); }
  }
  await set({});
  const rd = await s.readout(), motion = [];
  for (let i = 1; i < frames.length; i++) { const a = frames[i - 1], b = frames[i], dt = b.t - a.t; motion.push(a.inCar !== b.inCar || dt <= 0 ? null : { t: b.t, mph: +((Math.hypot(b.x - a.x, b.y - a.y) / dt) * 2.237).toFixed(1), turnDegPerSec: Math.round((wrap(b.ang - a.ang) * 57.2958) / dt) }); }
  // sheets of twelve, so each picture stays large enough to see; the picture before the stretch leads the first
  const sheets = [];
  for (let i = 0; i < frames.length; i += 12) {
    const sheet = join(out, 'sheets', `s${String(n + 1).padStart(3, '0')}-${sheets.length + 1}.jpg`);
    execFileSync('python3', [join(here, 'lib', 'sheet.py'), sheet, ...frames.slice(i, i + 12).map((f) => `${f.t}|${f.f}`)]); sheets.push(sheet);
  }
  n++;
  const r = { stretch: n, playedSeconds: +play.toFixed(1), sheets, frames: `${frames[0].f} to ${frames[frames.length - 1].f}`, inCar: frames[frames.length - 1].inCar, onScreen: { prompts: rd.prompts, panels: rd.panels, subtitles: rd.subtitles }, motion: motion.filter(Boolean) };
  appendFileSync(join(out, 'play.jsonl'), JSON.stringify({ parts, r }) + '\n');
  writeFileSync(join(out, 'recording.json'), JSON.stringify(s.recording()));
  return r;
}
let busy = Promise.resolve();
http.createServer((q, r) => {
  let body = ''; q.on('data', (c) => (body += c)); q.on('end', () => { busy = busy.then(async () => {
    try {
      if (q.url === '/stop') { r.end('{"ok":true}\n'); await s.close(); await browser.close(); await server.close(); process.exit(0); }
      const a = await stretch(JSON.parse(body || '[{"s":0.5}]')); r.end(JSON.stringify(a, null, 1) + '\n');
    } catch (e) { r.statusCode = 400; r.end(JSON.stringify({ error: String((e && e.message) || e).slice(0, 300) }) + '\n'); }
  }); });
}).listen(Number(arg('--port', '8871')), '127.0.0.1', () => console.log('the chair is ready'));
