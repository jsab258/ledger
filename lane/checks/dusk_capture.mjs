// L02's own capture check: the same corner at dusk, wet, lamps coming on.
// Serves a built dist, starts Chrome (SwiftShader) through the ready start's puppeteer-core, injects the harness's
// reads, launches a seeded game through the door, reaches control the way A4a does, sets the clock to 16:50 on an
// October day (30 Oct 1990, the story's window) with the ground wet after rain, and takes the six dusk frames at
// C5 O6's five stands plus the game's own camera. Frames land in lane/frames/dusk-01..06.jpg.
//   node lane/checks/dusk_capture.mjs DIST [--out DIR]
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import http from 'node:http';
import { dirname, join, resolve, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const REPO = resolve(here, '..', '..');
const require = createRequire(join(REPO, 'package.json'));
const READY = process.env.LEDGER_READY_START || '/home/claude/ready-start';
const puppeteer = require(existsSync(join(READY, 'node_modules', 'puppeteer-core', 'package.json'))
  ? join(READY, 'node_modules', 'puppeteer-core')
  : join(REPO, 'node_modules', 'puppeteer-core'));

const BLACK_LEVEL = 24; // C5's rubric level
const SHOTS = 5, GAP_MS = 1200; // the stepped clock draws at most every 250 ms and a SwiftShader frame takes about 650 ms
const W = 1600, H = 900;
// 30 Oct 1990, 16:50: sunset about 16:37, sun about -3 degrees (dusk), lamps struck and warming
const DUSK_T = 15 * 1440 + 16 * 60 + 50;

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.txt': 'text/plain', '.json': 'application/json', '.wasm': 'application/wasm' };
function serve(dist) {
  const srv = http.createServer((q, r) => {
    try {
      const p = join(dist, decodeURIComponent(q.url.split('?')[0]).replace(/^\/+/, '') || 'index.html');
      const body = readFileSync(p);
      r.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' });
      r.end(body);
    } catch { if (!r.headersSent) r.writeHead(404); r.end(); }
  });
  return new Promise((ok) => srv.listen(0, '127.0.0.1', () => ok({ url: `http://127.0.0.1:${srv.address().port}/index.html`, close: () => srv.close() })));
}

async function px160(b64) {
  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  const bmp = await createImageBitmap(new Blob([bytes], { type: 'image/jpeg' }));
  const c = new OffscreenCanvas(160, 90), x = c.getContext('2d');
  x.drawImage(bmp, 0, 0, 160, 90);
  const d = x.getImageData(0, 0, 160, 90).data;
  let dark = 0, sum = 0, sq = 0; const n = d.length / 4;
  let sig = 2166136261;
  for (let i = 0, j = 0; i < d.length; i += 4, j++) {
    if (Math.max(d[i], d[i + 1], d[i + 2]) <= 24) dark++;
    const l = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
    sum += l; sq += l * l;
    sig = (Math.imul(sig ^ (l | 0), 16777619)) >>> 0;
  }
  const m = sum / n;
  return { nearBlack: +(dark / n).toFixed(4), lumaMean: +(m / 255).toFixed(4), lumaStd: +(Math.sqrt(Math.max(0, sq / n - m * m))).toFixed(2), sig };
}

(async () => {
  const dist = resolve(process.argv[2] || '/tmp/l02-dist');
  const out = process.argv.includes('--out') ? resolve(process.argv[process.argv.indexOf('--out') + 1]) : join(REPO, 'lane', 'frames');
  mkdirSync(out, { recursive: true });
  const srv = await serve(dist);
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'], headless: true });
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 300)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 300)); });

  let lastIn = null, prevFrame = -1;
  async function picture(name) {
    let png = null, px = null, frame = prevFrame;
    for (let i = 0; i < SHOTS; i++) {
      await page.evaluate(() => window.LEDGER.door.tick({ steps: 1 }));
      await new Promise((r) => setTimeout(r, GAP_MS));
      png = await page.screenshot({ type: 'jpeg', quality: 90 });
      px = await page.evaluate(px160, png.toString('base64'));
      frame = await page.evaluate(() => window.__ledgerReads.screen().frame);
      const fresh = px.lumaStd >= 0.5 && px.nearBlack < 0.98 && (lastIn === null || px.sig !== lastIn);
      lastIn = px.sig;
      if (fresh) break;
    }
    writeFileSync(join(out, `dusk-${name}.jpg`), png);
    prevFrame = frame;
    return px;
  }

  try {
    await page.evaluateOnNewDocument(readFileSync(join(REPO, 'harness', 'reads', 'reads.js'), 'utf8'));
    await page.goto(srv.url, { waitUntil: 'load', timeout: 180000 });
    await page.waitForFunction('window.LEDGER && window.LEDGER.door', { timeout: 180000 });
    const launched = await page.evaluate((w, h) => window.LEDGER.door.launch({ seed: 1990, clock: 'stepped', width: w, height: h }), W, H);
    if (!launched || launched.ok !== true) throw new Error('launch: ' + JSON.stringify(launched).slice(0, 300));
    const key = (control) => page.evaluate((c) => window.LEDGER.door.press({ device: 'keyboard', control: c, action: 'tap' }), control);
    await key('Enter'); await page.evaluate(() => window.LEDGER.door.tick({ steps: 1 })); await key('Escape');
    let c = null, n = 0;
    while (n++ < 3000) { c = await page.evaluate(() => window.LEDGER.door.control({})); if (c && c.movesFrank) break; await page.evaluate(() => window.LEDGER.door.tick({ steps: 1 })); }
    if (!c || !c.movesFrank) throw new Error('no control within 3000 ticks');
    await page.evaluate(() => window.LEDGER.door.tick({ steps: 30 }));
    // dusk, 30 Oct 1990 16:50, wet after rain
    await page.evaluate((t) => {
      window.LEDGER.G.t = t;
      // the story's Act I deadline passes any day after the week's own; this is a picture check, not a playthrough
      window.LEDGER.G.story.flags.act1Done = 1;
      const w = window.LEDGER.G.weather;
      w.kind = 'drizzle'; w.rain = 0.22; w.mist = 0.26; w.wet = 1; w.next = window.LEDGER.G.t + 1440;
    }, DUSK_T);
    await page.evaluate(() => window.LEDGER.door.tick({ steps: 90 }));
    await new Promise((r) => setTimeout(r, 500));
    await page.evaluate(() => { const el = document.getElementById('firstsave'); if (el) el.remove(); });
    // the Act I opening's stale line sits over every view; these are look frames, so subtitles are hidden
    await page.addStyleTag({ content: '#subs{display:none !important}' });
    const state = await page.evaluate(() => ({ look: window.LEDGER.look(), read: window.LEDGER.read(), weather: { ...window.LEDGER.G.weather } }));
    console.log(JSON.stringify({ clock: state.read.clock, date: state.read.date, look: state.look, weather: state.weather }));
    const stands = JSON.parse(readFileSync(join(REPO, 'test', 'oracles', 'A4a', 's01-places.json'), 'utf8')).stands;
    const order = ['landing', 'quay_street_from_quay', 'mickeys_front', 'mickeys_yard', 'mickeys_office_inside'];
    const measured = {};
    let i = 0;
    for (const id of order) {
      const s = stands.find((x) => x.id === id);
      const v = await page.evaluate((spec) => window.__ledgerReads.view(spec), { eye: s.eye, look: s.look, fovDeg: s.fovDeg || 50 });
      if (!v || v.ok !== true) throw new Error('view refused at ' + id + ': ' + JSON.stringify(v).slice(0, 200));
      measured[id] = await picture(String(++i).padStart(2, '0'));
    }
    await page.evaluate(() => window.__ledgerReads.view(null));
    await page.evaluate(() => window.LEDGER.door.tick({ steps: 2 }));
    measured.game = await picture('06');
    console.log(JSON.stringify({ measured, errors: errors.slice(0, 8) }));
  } finally {
    await browser.close();
    srv.close();
  }
})();
