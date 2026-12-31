// runs.mjs - a run written down: every step's hands, so that the same run can be played again, filmed, or read.
import zlib from 'node:zlib'; import fs from 'node:fs'; import { Game } from '../guns/sim/game.js'; import { Bot } from './gunbots.mjs';
const BIT = ['run', 'aim', 'fire', 'crouch', 'use', 'draw', 'swap', 'load', 'loadHeld', 'help'], r5 = v => Math.round((v || 0) * 1e5) / 1e5;
/** the hands of one step, rounded as they will be written */
export const tidy = h => { const o = { f: Math.round((h.f || 0) * 100) / 100, r: Math.round((h.r || 0) * 100) / 100, dyaw: r5(h.dyaw), dpitch: r5(h.dpitch) }; for (const k of BIT) if (h[k]) o[k] = true; if (h.say) o.say = h.say; return o; };
export const pack = h => [h.f, h.r, h.dyaw, h.dpitch, BIT.reduce((s, k, i) => s | (h[k] ? 1 << i : 0), 0), h.say || 0];
export const unpack = a => { const h = { f: a[0], r: a[1], dyaw: a[2], dpitch: a[3] }; BIT.forEach((k, i) => { if (a[4] & (1 << i)) h[k] = true; }); if (a[5]) h.say = a[5]; return h; };
export class Log { constructor(opts) { this.opts = opts; this.steps = []; } add(h) { const a = pack(h), l = this.steps[this.steps.length - 1]; if (l && l[1].every((v, i) => v === a[i])) l[0]++; else this.steps.push([1, a]); } save(f) { fs.writeFileSync(f, zlib.gzipSync(JSON.stringify({ opts: this.opts, steps: this.steps }))); } }
export const load = f => JSON.parse(zlib.gunzipSync(fs.readFileSync(f)));
/** a bot plays; its run comes back as a log and the finished game */
export function botRun(kind, seed, o = {}) { const opts = { seed, scene: 'fight', ...o }, g = new Game(opts), b = new Bot(kind, seed), log = new Log(opts); while (!g.done && g.t < 240) { const h = tidy(b.hands(g)); log.add(h); g.step(h); } return { g, log }; }
/** a run from a list: [[seconds, held keys, keys tapped at its beginning], ...] */
export function script(opts, list) { const g = new Game(opts), log = new Log(opts); for (const [s, held, once] of list) for (let i = 0, n = Math.round(s * 60); i < n; i++) { const h = tidy({ ...held, ...(i === 0 ? once : {}) }); log.add(h); g.step(h); } return { g, log }; }
if (process.argv[1] === new URL(import.meta.url).pathname && process.argv[2] === 'script') { const { log } = script(JSON.parse(process.argv[3]), JSON.parse(process.argv[4])); log.save(process.argv[5]); }
else if (process.argv[1] === new URL(import.meta.url).pathname) { const [kind, seed, out] = process.argv.slice(2), { g, log } = botRun(kind, +seed); log.save(out); console.log(out, g.over?.how, g.t.toFixed(1)); }
