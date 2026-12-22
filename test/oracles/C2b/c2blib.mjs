// C2b's shared oracle plumbing (STAGE-1-PROMPT heading 5 C2b "The Hook's sound"; BUILD-METHOD 4.4, 4.5, 4.12, 4.13).
// Written by the verifier opening C2b (hb-20261222-1506-verify). Read-only to the builder from "C2b tests red" on.
//
// The game is opened in play as A4a's oracles open it. The oracle puts Frank at a place and the clock at a minute by
// the test hook (LEDGER.G, as C5's and C6's oracles do): scaffolding for what a story reaches by hours of play, never a
// thing a driver may do. What is heard is read from the harness's mix() alone, by the name each source carries
// (source.ledgerSound = the data/sounds.json id). What the game says of itself (LEDGER.hookSounds and the rest, README)
// only tells the oracle where to listen and what is owed; a sound not owed must be heard there.
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { REPO, openGame } from '../A1/lib.mjs';
export { distOf, SEEDS, REPO } from '../A1/lib.mjs';
export const HERE = dirname(fileURLToPath(import.meta.url));
// A4a's openInPlay with C2b's page hook in before the game loads (O4's audio graph).
export async function openInPlay(dist, seed, name) {
  const g = await openGame(dist, { seed, log: join(process.env.C2B_LOG_DIR || join(tmpdir(), 'ledger-oracles-C2b'), `${name}-${seed}.jsonl`), extra: [join(HERE, 'wet-init.js'), ...(process.env.C2B_PLANT ? [process.env.C2B_PLANT] : [])] });
  const key = (control) => g.door.press({ device: 'keyboard', control, action: 'tap' });
  await key('Enter'); await g.door.tick({ steps: 1 }); await key('Escape');
  for (let n = 0; n < 1600; n++) { const c = await g.door.control(); if (c && c.movesFrank) { await g.door.tick({ steps: 30 }); return g; } await g.door.tick({ steps: 1 }); }
  await g.close(); throw new Error('no control after the ferry shot');
}
const data = (f) => JSON.parse(readFileSync(join(REPO, 'data', f), 'utf8'));
export const SOUNDS = data('sounds.json'), T = data('timetables.json'), MAP = data('map.json'), CUES = JSON.parse(readFileSync(join(HERE, 'cues.json'), 'utf8'));
export const ROW = new Map(SOUNDS.sound_list.map((r) => [r.id, r]));
export const MIN = 120; // logic steps a game minute (A1: 7,200 an hour)
export const DAY = 1440;
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export const has = (g, fn) => g.page.evaluate((k) => typeof window.LEDGER[k] === 'function', fn);
export const ask = (g, fn, arg) => g.page.evaluate(([k, a]) => window.LEDGER[k](a), [fn, arg]);
export async function clockTo(g, minute) {
  await g.page.evaluate((m) => { window.LEDGER.G.t = m; }, minute);
  await g.door.tick({ steps: 2 });
}
// out: put Frank on the street at a map point, facing ang (map frame, clockwise from north)
export async function standOut(g, x, y, ang = 0) {
  await g.page.evaluate(([px, py, a]) => { const L = window.LEDGER, t = L.G.tom; if (t.space !== 'street') L.leaveRoom(); t.space = 'street'; t.x = px; t.z = py; t.ang = a; t.v = 0; L.cam.yaw = a; }, [x, y, ang]);
  await g.door.tick({ steps: 2 });
}
// in: Mickey's rooms by his street door and the use key, then on to the room wanted (put there, as standOut puts him);
// the prototype's own rooms, while the build still has them, by the hook. True only when Frank is in that room.
const MICKEYS = data('rooms.json').rooms.filter((r) => r.plot === 'qs_mickeys');
export async function goIn(g, room) {
  const r = MICKEYS.find((x) => x.id === room);
  const space = () => g.page.evaluate(() => window.LEDGER.G.tom.space);
  if (r) {
    await standOut(g, 123.1, 9.78, Math.PI / 2);
    await g.door.tick({ steps: 30 });
    await g.door.press({ device: 'keyboard', control: 'KeyE', action: 'tap' });
    await g.door.tick({ steps: 6 });
    if ((await space()) !== 'mickeys_office') return false;
    if (room !== 'mickeys_office') {
      const o = r.outline, c = [o.reduce((a, p) => a + p[0], 0) / o.length, o.reduce((a, p) => a + p[1], 0) / o.length];
      await g.page.evaluate(([id, x, y]) => { const t = window.LEDGER.G.tom; t.space = id; t.x = x; t.z = y; }, [room, ...c]);
      await g.door.tick({ steps: 6 });
    }
  } else await g.page.evaluate((id) => { try { window.LEDGER.enterRoom(id, true); } catch { /* not a room of this build */ } }, room);
  return (await space()) === room;
}
export async function weather(g, w) {
  return g.page.evaluate((o) => { if (typeof window.LEDGER.setWeather !== 'function') return null; return window.LEDGER.setWeather(o); }, w);
}
export const DRY = { kind: 'dry', rain: 0, mist: 0, wet: 0.2 }, DRIZZLE = { kind: 'drizzle', rain: 0.3, mist: 0, wet: 0.6 }, RAIN = { kind: 'rain', rain: 0.7, mist: 0, wet: 1 };

export async function mix(g) { const m = await g.door.mix(); return m.sounds || []; }
export const NAMED_MS = 150; // a name counts as heard once it has sounded this long without a break (reads.js heardMs)
// Amended 22 Dec 2026: a row whose longest layer is shorter than SHORT_MS (the office clock's tick is 12 ms) can never sound
// 150 ms without a break, and the page's reader misses it between drawings: it is heard on the audio thread (wet-init.js).
export const SHORT_MS = 300;
export const longestMs = (r) => Math.max(0, ...((r && r.recipe && r.recipe.layers) || []).filter((l) => l.layer === 'osc' || l.layer === 'noise').map((l) => ((l.attack_s || 0) + (l.decay_s || 0)) * 1000));
export const isShort = (r) => { const m = longestMs(r); return m > 0 && m < SHORT_MS; };
// The share of s seconds of play a short sound stands above the floor: 0 is not heard, near 1 is a held tone.
export async function shortShare(g, id, s) {
  if (!(await g.page.evaluate((k) => window.__c2bEar(k), id))) return 0;
  for (let n = 0; n < s * 10; n++) { await g.door.tick({ steps: 6 }); await sleep(100); }
  await sleep(300); const h = await g.page.evaluate((k) => window.__c2bHeard(k), id);
  return h && h.blocks ? +(h.up / h.blocks).toFixed(3) : 0;
}
// How often a one-shot row is struck in s seconds of play: its sources started, over its layers.
export async function strikes(g, id, s) {
  const layers = ROW.get(id).recipe.layers.filter((l) => l.layer === 'osc' || l.layer === 'noise').length;
  await g.page.evaluate((k) => { window.__c2bStarts[k] = 0; }, id);
  await g.door.tick({ steps: s * 60 });
  return +((await g.page.evaluate((k) => window.__c2bStarts[k], id)) / layers).toFixed(1);
}
// The bed's level: the middle of n reads while the game runs on.
export async function bedLevel(g, n = 15) {
  const r = [];
  for (let i = 0; i < n; i++) { await g.door.tick({ steps: 6 }); await sleep(60); const x = (await mix(g)).filter((m) => m.name === 'bed_mixes'); if (x.length) r.push(power(x)); }
  return r.length ? +r.sort((a, b) => a - b)[r.length >> 1].toFixed(1) : null;
}
// What is heard under a name and what is heard with none, each the middle of n reads: { named, unnamed } in dB.
export async function namedShare(g, n = 15) {
  const a = [], b = [], mid = (r) => +r.sort((x, y) => x - y)[r.length >> 1].toFixed(1);
  for (let i = 0; i < n; i++) { await g.door.tick({ steps: 6 }); await sleep(60); const m = await mix(g); a.push(Math.max(-120, power(m.filter((x) => x.name !== 'unnamed')))); b.push(Math.max(-120, power(m.filter((x) => x.name === 'unnamed')))); }
  return { named: mid(a), unnamed: mid(b) };
}
// Listens while the game runs on: up to maxS seconds of play, 6 logic steps a read; answers each wanted id heard.
export async function listen(g, ids, maxS) {
  const left = new Set(ids), got = {};
  for (let n = 0; n < maxS * 10 && left.size; n++) {
    await g.door.tick({ steps: 6 }); await sleep(60);
    for (const s of await mix(g)) if (left.has(s.name) && s.heardMs >= NAMED_MS) { left.delete(s.name); got[s.name] = s.levelDb; }
  }
  return { heard: got, silent: [...left] };
}
const power = (list) => { const p = list.reduce((a, s) => a + 10 ** (s.levelDb / 10), 0); return p > 0 ? 10 * Math.log10(p) : -Infinity; };
export const isVoice = (n) => /^voice[._]/.test(n);
const BED_GROUPS = new Set(['beds', 'room_tones', 'docks', 'weather', 'crowd', 'daily']);
export const isBed = (n) => { const r = ROW.get(n); return /^amb_/.test(n) || !!(r && BED_GROUPS.has(r.group) && (r.loop || r.kind === 'bed' || r.kind === 'room_tone')); };
export const bedDb = (sounds) => power(sounds.filter((s) => isBed(s.name)));
export const voiceDb = (sounds) => power(sounds.filter((s) => isVoice(s.name)));

// A row is answered when it can be made (a recipe), when its file is in the build, or when it is marked owed
// (owed: true on the row; BUILD-METHOD 4.13): never a file named and simply not there.
export function rowAnswered(r, dist) {
  if (!r) return { ok: false, why: 'no row in data/sounds.json' };
  if (r.owed === true) return { ok: true, by: 'owed' };
  if (r.recipe && Array.isArray(r.recipe.layers) && r.recipe.layers.length) return { ok: true, by: 'recipe' };
  const files = SOUNDS.files.filter((f) => (r.file_ids || []).includes(f.id) || (r.id === 'bed_mixes' && f.kind === 'loop'));
  const there = files.filter((f) => [f.file, `sounds/${f.file}`, `audio/${f.file}`, f.served].filter(Boolean).some((p) => existsSync(join(dist, p)) || existsSync(join(dist, p.replace(/\.wav$/, '.ogg')))));
  if (files.length && there.length === files.length) return { ok: true, by: 'file' };
  if (r.kind === 'live_filter' && r.rules) return { ok: true, by: 'live filter' };
  return { ok: false, why: `${files.length - there.length} of its ${files.length} files are not in the build and it is not marked owed` };
}
export const plot = (id) => MAP.plots.find((p) => p.id === id);
export function wallPoint(id, off) { // a point off metres out from the middle of the plot's longest side
  const o = plot(id).outline, cx = o.reduce((a, p) => a + p[0], 0) / o.length, cy = o.reduce((a, p) => a + p[1], 0) / o.length;
  let best = null;
  for (let i = 0; i < o.length; i++) { const a = o[i], b = o[(i + 1) % o.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!best || l > best.l) best = { l, a, b }; }
  const mx = (best.a[0] + best.b[0]) / 2, my = (best.a[1] + best.b[1]) / 2, d = Math.hypot(mx - cx, my - cy) || 1;
  return [mx + ((mx - cx) / d) * off, my + ((my - cy) / d) * off];
}
