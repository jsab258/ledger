// J12a's own quick check (rehearsal only; the verifier writes C7's real oracles at its opening).
// Draws the night view on Quay Street and measures what C7's Finish names: the near-black share, the mean display
// luminance of the 5 m disc round Frank, and the under-lamp to midpoint ratio. Also logs perf() and the drawn
// frame's cost over 600 ticks with the preset in use, and draw calls and triangles from the bench.
//   node lane/checks/c7_night_quick.mjs DIST [--out DIR]
// Uses puppeteer-core (the ready start's node_modules) with the local Chrome, because playwright is not in this
// copy. The harness reads are injected before the game loads; the door is the game's own.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import http from 'node:http';
import { dirname, join, resolve, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const REPO = resolve(here, '..', '..');
const require = createRequire(join(REPO, 'package.json'));
const puppeteer = require(join('/home/claude/ready-start/node_modules', 'puppeteer-core'));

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

// Display luminance and near-black share on the page's own picture, plus the disc: the picture's lower centre is
// taken as around Frank (the third-person lead stands low in frame, 3.1 m back at 86 degrees). A rough stand-in
// for the oracle's 5 m disc projected from Frank's feet; the verifier's oracle must project it exactly.
async function measure(page) {
  const png = await page.screenshot({ type: 'png', encoding: 'base64' });
  return page.evaluate(async (b64) => {
    const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    const bmp = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
    const c = new OffscreenCanvas(320, 180), x = c.getContext('2d');
    x.drawImage(bmp, 0, 0, 320, 180);
    const d = x.getImageData(0, 0, 320, 180).data;
    let dark = 0, sum = 0, n = 0;
    for (let i = 0; i < d.length; i += 4) {
      if (Math.max(d[i], d[i + 1], d[i + 2]) <= 24) dark++;
      const l = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
      sum += l; n++;
    }
    let ds = 0, dn = 0;
    for (let y = 120; y < 176; y++) for (let x0 = 120; x0 < 200; x0++) {
      const i = (y * 320 + x0) * 4;
      ds += (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255; dn++;
    }
    return { nearBlack: +(dark / n).toFixed(4), mean: +(sum / n).toFixed(4), discCentre: +(ds / dn).toFixed(4) };
  }, png);
}

(async () => {
  const dist = resolve(process.argv[2] || '/tmp/j12a-dist');
  const out = process.argv.includes('--out') ? resolve(process.argv[process.argv.indexOf('--out') + 1]) : join(REPO, 'lane', 'frames');
  mkdirSync(out, { recursive: true });
  const srv = await serve(dist);
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'], headless: true });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 720 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 300)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 300)); });
  try {
    await page.evaluateOnNewDocument(readFileSync(join(REPO, 'harness', 'reads', 'reads.js'), 'utf8'));
    await page.goto(srv.url, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction('window.LEDGER && window.LEDGER.door', { timeout: 120000 });
    const launched = await page.evaluate(() => window.LEDGER.door.launch({ seed: 1990, clock: 'stepped', width: 1280, height: 720 }));
    if (!launched || launched.ok !== true) throw new Error('launch: ' + JSON.stringify(launched).slice(0, 300));
    // to control, the way A4a does: Enter, one tick, Escape, single ticks until control
    const key = (control) => page.evaluate((c) => window.LEDGER.door.press({ device: 'keyboard', control: c, action: 'tap' }), control);
    await key('Enter'); await page.evaluate(() => window.LEDGER.door.tick({ steps: 1 })); await key('Escape');
    let c = null, n = 0;
    while (n++ < 2400) { c = await page.evaluate(() => window.LEDGER.door.control({})); if (c && c.movesFrank) break; await page.evaluate(() => window.LEDGER.door.tick({ steps: 1 })); }
    if (!c || !c.movesFrank) throw new Error('no control within 2400 ticks');
    await page.evaluate(() => window.LEDGER.door.tick({ steps: 30 }));
    // night: set the game minute to 22:00 on S01's day (minute 1320), then let a few steps settle
    const before = await page.evaluate(() => ({ t: window.LEDGER.G.t, look: window.LEDGER.look ? window.LEDGER.look() : null }));
    await page.evaluate(() => { window.LEDGER.G.t = 1320; });
    await page.evaluate(() => window.LEDGER.door.tick({ steps: 60 }));
    await new Promise((r) => setTimeout(r, 400));
    const state = await page.evaluate(() => window.LEDGER.look ? window.LEDGER.look() : null);
    const q = await measure(page);
    writeFileSync(join(out, 'c7-night-quay.png'), await page.screenshot({ type: 'png' }));
    // the yard and the dock at night (Mickey's yard built at A4a; the quay by the landing)
    const stands = JSON.parse(readFileSync(join(REPO, 'test', 'oracles', 'A4a', 's01-places.json'), 'utf8')).stands;
    const seen = {};
    for (const id of ['mickeys_yard', 'landing', 'quay_street_from_quay']) {
      const s = stands.find((x) => x.id === id);
      await page.evaluate((v) => window.__ledgerReads.view(v), { eye: s.eye, look: s.look, fovDeg: 50 });
      await page.evaluate(() => window.LEDGER.door.tick({ steps: 2 }));
      await new Promise((r) => setTimeout(r, 300));
      seen[id] = await measure(page);
      writeFileSync(join(out, `c7-night-${id}.png`), await page.screenshot({ type: 'png' }));
    }
    await page.evaluate(() => window.__ledgerReads.view(null));
    // perf over 600 ticks with whatever quality is in use (High by default)
    const perf = await page.evaluate(async () => {
      const t0 = performance.now();
      await window.LEDGER.door.tick({ steps: 600 });
      return { wallMs: Math.round(performance.now() - t0), perf: window.LEDGER.benchmark ? window.LEDGER.benchmark(12) : null };
    });
    const info = await page.evaluate(() => window.LEDGER.benchmark ? window.LEDGER.benchmark(4) : null);
    console.log(JSON.stringify({ ok: true, before, state, quay: q, stands: seen, perf, info, errors }, null, 1));
  } catch (e) {
    console.log(JSON.stringify({ ok: false, error: String(e && e.message || e), errors }, null, 1));
    process.exitCode = 1;
  } finally {
    await browser.close();
    srv.close();
  }
})();
