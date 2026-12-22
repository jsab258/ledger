// One play session: a fresh browser page on the built game, the harness's reads and the playtester's probe installed
// before the game loads, the game's test door (harness/door-record.mjs) as the only way input goes in, and every
// press recorded with the logic step it was applied at, so any moment can be replayed exactly.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync, statSync, existsSync } from 'node:fs';
import http from 'node:http';
import { dirname, join, extname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.txt': 'text/plain', '.json': 'application/json', '.wasm': 'application/wasm', '.glb': 'model/gltf-binary', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.ttf': 'font/ttf' };

export function serve(dist) {
  const root = resolve(dist);
  const srv = http.createServer((q, r) => {
    try {
      const p = join(root, decodeURIComponent(q.url.split('?')[0]).replace(/^\/+/, '') || 'index.html');
      if (!p.startsWith(root)) throw new Error('outside');
      const body = readFileSync(p);
      r.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' });
      r.end(body);
    } catch { if (!r.headersSent) r.writeHead(404); r.end(); }
  });
  return new Promise((ok) => srv.listen(0, '127.0.0.1', () => ok({ url: `http://127.0.0.1:${srv.address().port}/index.html`, close: () => new Promise((d) => srv.close(() => d())) })));
}

export async function openBrowser() {
  const { chromium } = require('playwright');
  return chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// A session: page, door, recorder. opts: { browser, server, src (the game's source root, for harness/), seed, logDir, name }
export class Session {
  static async open(opts) {
    const s = new Session();
    s.opts = opts;
    s.name = opts.name;
    s.seed = opts.seed;
    const { openDoor, installReads } = await import(pathToFileURL(join(opts.src, 'harness', 'door-record.mjs')).href);
    s.context = await opts.browser.newContext({ viewport: { width: 1280, height: 720 } });
    if (opts.harnessReads) await installReads(s.context); // off by default: see README
    await s.context.addInitScript({ path: join(here, 'probe.js') });
    s.page = await s.context.newPage();
    s.consoleErrors = [];
    s.page.on('pageerror', (e) => s.consoleErrors.push({ step: s.step, text: String(e).slice(0, 300) }));
    s.page.on('console', (m) => { if (m.type() === 'error') s.consoleErrors.push({ step: s.step, text: m.text().slice(0, 300) }); });
    await s.page.goto(opts.server.url);
    await s.page.waitForFunction('window.LEDGER && window.LEDGER.door', null, { timeout: 180000 });
    mkdirSync(opts.logDir, { recursive: true });
    s.door = openDoor(s.page, join(opts.logDir, `door-${opts.name}.jsonl`));
    s.step = 0;
    s.events = []; // the recording: { step, call, args }
    s.trips = [];
    s.shots = [];
    s.keyframes = [];
    s.notes = [];
    s.looks = [];
    s.cameraResults = [];
    s.keyDir = opts.keyDir || null;
    s.held = { keys: new Set(), pad: new Map() };
    s.device = 'keyboard';
    s.cutControls = opts.cutControls || null;
    const r = await s.door.launch({ seed: opts.seed, clock: 'stepped', width: 1280, height: 720 });
    if (!r || r.ok !== true) throw new Error('launch failed: ' + JSON.stringify(r));
    s.build = r.build || null;
    await s.page.evaluate(() => window.__pt.install());
    // The picture is drawn only when a check or a picture needs it (about once a game second, and for every picture):
    // a software renderer takes seconds a frame on the town, and the logic never waits on a drawn frame.
    s.renderEvery = opts.renderEvery || 60;
    s.nextDraw = 0;
    await s.page.evaluate(() => { window.LEDGER_NORENDER = true; });
    if (opts.solids) await s.page.evaluate((x) => window.__pt.setSolids(x), opts.solids);
    return s;
  }
  async close() { try { await this.context.close(); } catch {} }

  // ---------- input, only through the door, every call recorded ----------
  async press(args) {
    this.events.push({ step: this.step, call: 'press', args });
    if (args.device === 'pad' || args.device === 'keyboard') await this.setDevice(args.device);
    // a Reset is a cut by design (the drill's start, the camera put behind): the camera's jump check rests for it
    if (this.cutControls && this.cutControls.has(args.control) && args.action !== 'up') await this.page.evaluate(() => { window.__pt.cutUntil = window.__pt.steps + 8; });
    const r = await this.door.press(args);
    if (!r || r.ok !== true) this.notes.push(`the door refused a press ${JSON.stringify(args)}: ${JSON.stringify(r)}`);
    return r;
  }
  async setDevice(d) { if (this.device !== d) { this.device = d; await this.page.evaluate((x) => { window.__pt.device = x; }, d); } }
  key(control, action) { if (action === 'down') this.held.keys.add(control); if (action === 'up') this.held.keys.delete(control); return this.press({ device: 'keyboard', control, action }); }
  tap(control) { return this.press({ device: 'keyboard', control, action: 'tap' }); }
  padTap(control) { return this.press({ device: 'pad', control, action: 'tap' }); }
  padDown(control) { this.held.pad.set(control, true); return this.press({ device: 'pad', control, action: 'down' }); }
  // a button pressed part of its travel (the triggers' analog pull, 0 to 1): the game's door takes it as value
  padValue(control, value) { this.held.pad.set(control, true); return this.press({ device: 'pad', control, action: 'down', value }); }
  padUp(control) { this.held.pad.delete(control); return this.press({ device: 'pad', control, action: 'up' }); }
  stick(which, x, y) {
    const control = which === 'R' ? 'PadStickR' : 'PadStickL';
    if (x === 0 && y === 0) { this.held.pad.delete(control); return this.press({ device: 'pad', control, action: 'up' }); }
    this.held.pad.set(control, [x, y]);
    return this.press({ device: 'pad', control, action: 'down', stick: { x, y } });
  }
  async releaseAll() {
    for (const k of [...this.held.keys]) await this.key(k, 'up');
    for (const [c, v] of [...this.held.pad]) { if (Array.isArray(v)) await this.stick(c === 'PadStickR' ? 'R' : 'L', 0, 0); else await this.padUp(c); }
  }
  // The mouse is not wired to the door (src/door.js: "only the keyboard and the pad"). The mouse check uses the
  // browser's own mouse, as a player's hand would, and records it with its step so a replay repeats it.
  async mouseDrag(dx, dy, { parts = 10 } = {}) {
    this.events.push({ step: this.step, call: 'mouse', args: { dx, dy, parts } });
    await this.setDevice('keyboard');
    const m = this.page.mouse;
    await m.move(640, 400);
    await m.down({ button: 'left' });
    for (let i = 1; i <= parts; i++) await m.move(640 + (dx * i) / parts, 400 + (dy * i) / parts);
    await m.up({ button: 'left' });
  }
  async save(name) { this.events.push({ step: this.step, call: 'save', args: { name } }); return this.door.save({ name }); }
  async restore(name) { this.events.push({ step: this.step, call: 'restore', args: { name } }); return this.door.restore({ name }); }

  // ---------- time: whole logic steps in small batches, the probe's trips gathered after each ----------
  async ticks(n, { batch = 15, onBatch = null } = {}) {
    let left = n;
    while (left > 0) {
      const k = Math.min(batch, left);
      const due = this.step + k >= this.nextDraw;
      if (due) await this.page.evaluate(() => { window.LEDGER_NORENDER = false; }); // the steps' own present measures the eye and draws
      const r = await this.door.tick({ steps: k });
      if (!r || r.ok !== true) throw new Error('door.tick failed: ' + JSON.stringify(r).slice(0, 200));
      this.step += k;
      left -= k;
      if (this.step >= this.nextDraw) { this.nextDraw = this.step + this.renderEvery; await this.drawNow(); }
      await this.gather();
      if (this.keyEvery && this.keyAll && this.step >= (this.nextKey || 0)) { this.nextKey = this.step + this.keyEvery; await this.keyframe('every 3 s of game time'); }
      if (onBatch && (await onBatch(this)) === 'stop') break;
    }
  }
  seconds(s, o) { return this.ticks(Math.round(s * 60), o); }
  // ---------- film at true speed (probe.js PT.pump): the game's frames run 20 a second of game time, three logic steps
  // each, and only the frames photographed are drawn ----------
  async filmOn() { const n = await this.page.evaluate(() => window.__pt.filmOn()); this.film = true; return n; }
  // n logic steps; a frame of the game every third one (steps short of three are owed to the next call). The last frame is
  // drawn if draw, so filmShot photographs that moment: ask for a picture only where the count comes to a whole three
  async filmTicks(n, draw = true) {
    for (let left = n; left > 0;) {
      const k = Math.min(3 - (this.filmOwed || 0), left);
      const r = await this.door.tick({ steps: k }); if (!r || r.ok !== true) throw new Error('door.tick failed: ' + JSON.stringify(r).slice(0, 200));
      this.step += k; left -= k; this.filmOwed = (this.filmOwed || 0) + k;
      if (this.filmOwed < 3) { if (draw && !left) throw new Error('no film frame falls on step ' + this.step); continue; }
      this.filmOwed = 0;
      const last = draw && left === 0, drew = await this.page.evaluate((d) => window.__pt.pump(d), last);
      if (last && drew < 20) throw new Error('the film frame at step ' + this.step + ' was not drawn');
    }
    await this.gather();
  }
  filmShot(quality = 82) { return this.page.screenshot({ type: 'jpeg', quality, timeout: 180000 }); }
  async gather() {
    const t = await this.page.evaluate(() => window.__pt.afterTick());
    for (const x of t) { x.script = this.name; x.label = this.label || ''; this.trips.push(x); if (!x.perf && this.onTrip) await this.onTrip(x); }
  }
  async state() { return this.page.evaluate(() => { const L = window.LEDGER, G = L.G; return { car: { x: G.car.x, y: G.car.z, ang: G.car.ang, v: G.car.v }, tom: { x: G.tom.x, y: G.tom.z, ang: G.tom.ang, v: G.tom.v, inCar: !!G.tom.inCar, space: G.tom.space }, orbit: window.__pt.orbit, control: L.door.control(), lab: G.lab ? { drill: G.lab.drill && G.lab.drill.id, done: !!G.lab.done, goal: G.lab.goalIndex } : null }; }); }
  readout() { return this.page.evaluate(() => window.__pt.readout()); }
  expectMoves(on, label = '') { return this.page.evaluate(([o, l]) => { window.__pt.expect = { moves: o, since: 0, from: null, label: l }; }, [on, label]); }

  // one drawn frame of the world now (the drawn checks run on it); keep: leave the picture on afterwards
  async drawNow(keep = false) {
    const f0 = await this.page.evaluate(() => { window.LEDGER_NORENDER = false; return window.__pt.peekFrame(); });
    let drawn = false;
    for (let i = 0; i < 400; i++) { await sleep(20); const f = await this.page.evaluate(() => window.__pt.peekFrame()); if (f - f0 > 20) { drawn = true; await sleep(30); break; } }
    if (!keep) await this.page.evaluate(() => { window.LEDGER_NORENDER = true; });
    if (!drawn) this.notes.push(`no frame was drawn within 8 s at step ${this.step}`);
    return drawn;
  }
  // a picture of the page as the player sees it (the canvas and the words over it), after a fresh drawn frame
  async picture(path, quality = 72) {
    await this.drawNow(true);
    await this.door.tick({ steps: 1 }); this.step += 1; // present once with the picture on (the eye's measure, the words)
    await this.drawNow(true);
    let buf;
    try { buf = await this.page.screenshot({ type: 'jpeg', quality }); } finally { await this.page.evaluate(() => { window.LEDGER_NORENDER = true; }); }
    for (let q = quality - 12; buf.length > 290000 && q > 20; q -= 12) { await this.page.evaluate(() => { window.LEDGER_NORENDER = false; }); buf = await this.page.screenshot({ type: 'jpeg', quality: q }); await this.page.evaluate(() => { window.LEDGER_NORENDER = true; }); }
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, buf);
    return { path, bytes: buf.length };
  }
  async keyframe(why, { force = false } = {}) {
    if (!this.keyDir || (!force && !this.keyAll)) return null;
    const i = this.keyframes.length;
    const path = join(this.keyDir, `${this.name}-${String(i).padStart(3, '0')}.jpg`);
    await this.picture(path, 70);
    const readout = await this.readout();
    const k = { path, step: this.step, script: this.name, label: this.label || '', why, readout };
    this.keyframes.push(k);
    return k;
  }
  // the recording up to now, as a replay file
  recording(extra = {}) {
    return Object.assign({ lab: this.opts.lab, seed: this.seed, script: this.name, events: this.events.slice(), stopStep: this.step }, extra);
  }
}

// Replays a recording on a fresh page: every press at the step it was made, then up to stopStep; a picture there.
export async function replay(rec, { browser, server, src, logDir, out, solids = null, cutControls = null }) {
  const s = await Session.open({ browser, server, src, seed: rec.seed, logDir, name: 'replay-' + rec.script, lab: rec.lab, solids, renderEvery: 15, cutControls });
  try {
    // a replay draws after every batch of steps (the run itself drew about once a game second), so a fault that
    // depends on the picture (a black frame, the eye's exposure) is seen again as a player would see it
    for (const e of rec.events) {
      if (e.step > s.step) await s.ticks(e.step - s.step);
      if (e.call === 'press') await s.press(e.args);
      else if (e.call === 'mouse') await s.mouseDrag(e.args.dx, e.args.dy, e.args);
      else if (e.call === 'save') await s.save(e.args.name);
      else if (e.call === 'restore') await s.restore(e.args.name);
    }
    if (rec.stopStep > s.step) await s.ticks(rec.stopStep - s.step);
    const pic = out ? await s.picture(out) : null;
    return { trips: s.trips, picture: pic, readout: await s.readout(), state: await s.state() };
  } finally { await s.close(); }
}
