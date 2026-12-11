// J12a's own quick check (rehearsal only; the verifier writes C7's real oracles at its opening).
// Draws the night view on Quay Street and measures what C7's Finish names: the near-black share, the mean display
// luminance of the 5 m disc round Frank, and (at a stand) the under-lamp to midpoint ratio. Also logs benchmark()
// over a short run, and draw calls and triangles.
//   node lane/checks/c7_night_quick.mjs DIST [--out DIR]
// Uses puppeteer-core (the ready start's node_modules) with the local Chrome, because playwright is not in this
// copy. Pictures are taken the way harness/keyframes.mjs and A4a's picture() take them: up to eight shots, a drawn
// frame before each, and the first neither flat nor 98% near black kept. The harness reads are injected before the
// game loads; the door is the game's own.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import http from 'node:http';
import { dirname, join, resolve, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const REPO = resolve(here, '..', '..');
const require = createRequire(join(REPO, 'package.json'));
const puppeteer = require(join('/home/claude/ready-start/node_modules', 'puppeteer-core'));

const BLACK_LEVEL = 24; // C5's rubric level (harness/keyframe-rubric.json), used here for one definition
const SHOTS = 5, GAP_MS = 1200; // the stepped clock draws at most every 250 ms and a SwiftShader frame takes about 650 ms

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

// Run in the page: a 160 by 90 draw of the picture, C5's reads (near black at level 24, luma mean and spread).
async function px160(b64) {
  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  const bmp = await createImageBitmap(new Blob([bytes], { type: 'image/jpeg' }));
  const c = new OffscreenCanvas(160, 90), x = c.getContext('2d');
  x.drawImage(bmp, 0, 0, 160, 90);
  const d = x.getImageData(0, 0, 160, 90).data;
  let dark = 0, sum = 0, sq = 0; const n = d.length / 4;
  const levels = new Array(n);
  let sig = 2166136261;
  for (let i = 0, j = 0; i < d.length; i += 4, j++) {
    if (Math.max(d[i], d[i + 1], d[i + 2]) <= 24) dark++;
    const l = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
    levels[j] = l; sum += l; sq += l * l;
    sig = (Math.imul(sig ^ (l | 0), 16777619)) >>> 0;
  }
  const m = sum / n;
  return { nearBlack: +(dark / n).toFixed(4), lumaMean: +(m / 255).toFixed(4), lumaStd: +(Math.sqrt(Math.max(0, sq / n - m * m))).toFixed(2), sig, levels };
}

// Run in the page: the 5 m disc round Frank on the ground, for a fixed stand whose eye, look and vertical fov are
// known (map frame: x east, y north, z up). Each picture pixel is turned into a ground point and counted when it
// lies within 5 m of Frank's feet (G.tom.x, G.tom.z). Frank "round" here is Tom, the lead, as in the data row's
// wording. Returns the share visible, the pixels' mean luminance and their count. This is a rehearsal stand-in for
// the missing projection rule in the block (see REHEARSAL.md).
function discAt(spec, tom, levels) {
  const sub = 4; // sample each 160 by 90 cell at its centre in sub-steps along both axes
  const W = 160, H = 90, aspect = 1280 / 720;
  const [ex, ey, ez] = spec.eye, [lx, ly, lz] = spec.look;
  let fx = lx - ex, fy = ly - ey, fz = lz - ez;
  const fl = Math.hypot(fx, fy, fz); fx /= fl; fy /= fl; fz /= fl;
  // right = forward x up (up = z), screen up = right x forward
  let rx = fy * 1 - fz * 0, ry = fz * 0 - fx * 1, rz = fx * 0 - fy * 0;
  // cross(f, up=(0,0,1)) = (fy*1 - fz*0, fz*0 - fx*1, 0) = (fy, -fx, 0)
  rx = fy; ry = -fx; rz = 0;
  const rl = Math.hypot(rx, ry, rz) || 1; rx /= rl; ry /= rl; rz /= rl;
  const ux = ry * fz - rz * fy, uy = rz * fx - rx * fz, uz = rx * fy - ry * fx; // right x forward
  const tv = Math.tan((spec.fovDeg || 50) * Math.PI / 360), th = tv * aspect;
  // Frank is at (tom.x, tom.z, 0) in the map frame; the data has no height, so the disc is the ground plane.
  const tx = tom.x, ty = tom.z;
  let n = 0, sum = 0;
  for (let py = 0; py < H; py++) {
    for (let px = 0; px < W; px++) {
      const ndcx = ((px + 0.5) / W) * 2 - 1, ndcy = 1 - ((py + 0.5) / H) * 2;
      const dx = fx + rx * ndcx * th + ux * ndcy * tv, dy = fy + ry * ndcx * th + uy * ndcy * tv, dz = fz + rz * ndcx * th + uz * ndcy * tv;
      const t = Math.abs(dz) < 1e-6 ? -1 : -ez / dz;
      if (!(t > 0)) continue;
      const gx = ex + dx * t, gy = ey + dy * t;
      if (Math.hypot(gx - tx, gy - ty) <= 5) { n++; sum += levels[py * W + px]; }
    }
  }
  return { share: +(n / (W * H)).toFixed(4), mean: n ? +((sum / n) / 255).toFixed(4) : null, pixels: n };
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

  // A drawn frame, then up to SHOTS screenshots SHOT_GAP_MS apart; the first neither flat nor 98% near black is
  // kept. The drawn-frame count must move past the previous capture's, or the picture is not fresh.
  let prevFrame = -1, lastIn = null;
  async function picture(name) {
    let png = null, px = null, blankShots = 0, frame = prevFrame;
    for (let i = 0; i < SHOTS; i++) {
      await page.evaluate(() => window.LEDGER.door.tick({ steps: 1 }));
      await new Promise((r) => setTimeout(r, GAP_MS));
      png = await page.screenshot({ type: 'jpeg', quality: 88 });
      px = await page.evaluate(px160, png.toString('base64'));
      frame = await page.evaluate(() => window.__ledgerReads.screen().frame);
      // a stale compositor frame is plausible but identical to the last capture; give a new draw time and retake
      const fresh = px.lumaStd >= 0.5 && px.nearBlack < 0.98 && (lastIn === null || px.sig !== lastIn);
      lastIn = px.sig;
      if (fresh) break;
      blankShots++;
    }
    writeFileSync(join(out, `c7-night-${name}.jpg`), png);
    prevFrame = frame;
    return { pixels: px, blankShots, frame };
  }
  let lastSig = null;

  try {
    await page.evaluateOnNewDocument(readFileSync(join(REPO, 'harness', 'reads', 'reads.js'), 'utf8'));
    await page.goto(srv.url, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction('window.LEDGER && window.LEDGER.door', { timeout: 120000 });
    const launched = await page.evaluate(() => window.LEDGER.door.launch({ seed: 1990, clock: 'stepped', width: 1280, height: 720 }));
    if (!launched || launched.ok !== true) throw new Error('launch: ' + JSON.stringify(launched).slice(0, 300));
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
    // the first-save notice is page text over the picture; it is not a game fault and would dominate a black mean
    await page.evaluate(() => { const el = document.getElementById('firstsave'); if (el) el.remove(); });
    const state = await page.evaluate(() => window.LEDGER.look ? window.LEDGER.look() : null);
    const tom = await page.evaluate(() => ({ x: window.LEDGER.G.tom.x, z: window.LEDGER.G.tom.z, space: window.LEDGER.G.tom.space }));
    const quay = await picture('quay');
    lastSig = quay.pixels.sig;
    const cam = await page.evaluate(() => window.__ledgerReads.camera());
    // the yard, the dock and Quay Street from the quay, at A4a's stands
    const stands = JSON.parse(readFileSync(join(REPO, 'test', 'oracles', 'A4a', 's01-places.json'), 'utf8')).stands;
    const seen = {};
    for (const id of ['mickeys_yard', 'landing', 'quay_street_from_quay']) {
      const s = stands.find((x) => x.id === id);
      const v = await page.evaluate((spec) => window.__ledgerReads.view(spec), { eye: s.eye, look: s.look, fovDeg: s.fovDeg || 50 });
      if (!v || v.ok !== true) throw new Error('view refused at ' + id + ': ' + JSON.stringify(v).slice(0, 200));
      const shot = await picture(id);
      const disc = discAt({ ...s, fovDeg: s.fovDeg || 50 }, tom, shot.pixels.levels);
      const { levels, ...metrics } = shot.pixels;
      seen[id] = { ...shot, pixels: metrics, sameAsLast: shot.pixels.sig === lastSig, disc };
      lastSig = shot.pixels.sig;
    }
    await page.evaluate(() => window.__ledgerReads.view(null));
    const perf = await page.evaluate(async () => {
      const t0 = performance.now();
      await window.LEDGER.door.tick({ steps: 60 });
      return { ticks: 60, wallMs: Math.round(performance.now() - t0), bench: window.LEDGER.benchmark ? window.LEDGER.benchmark(12) : null };
    });
    const { levels: qLevels, ...qMetrics } = quay.pixels;
    console.log(JSON.stringify({ ok: true, before, state, tom, quay: { ...quay, pixels: qMetrics, camera: cam }, stands: seen, perf, errors }, null, 1));
  } catch (e) {
    console.log(JSON.stringify({ ok: false, error: String(e && e.message || e), errors }, null, 1));
    process.exitCode = 1;
  } finally {
    await browser.close();
    srv.close();
  }
})();
