// C5b's shared plumbing (STAGE-1-PROMPT heading 4 "Opening"; heading 5 C5b). Written by the advisor opening the step's
// plan, 14 December 2026, for the verifier who opens C5b. Read-only to the builder from "C5b tests red" on
// (BUILD-METHOD 4.4).
// Reuses C5's plumbing (c5lib.mjs: play reached as A4a does, the fixed stands, the look read) and A4a's stands and
// map (a4alib.mjs). Adds: the two weathers at a stand, a whole picture with the rubric's blank-composite retry, the
// stand's camera as the harness places it (for the horizon and the landing's deck), and the picture measures, which
// run in the page so nothing outside the browser decodes an image. Every expected value is in the oracle's own text.
// What the game owes these oracles is in README.md.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { openInPlay, standAt, PLACES, REPO, lookRead, lookSet, RUBRIC } from '../C5/c5lib.mjs';
import { MAP } from '../A4a/a4alib.mjs';
export { distOf, SEEDS, guarded, report, REPO, openInPlay, standAt, PLACES, lookRead, lookSet, RUBRIC } from '../C5/c5lib.mjs';
export { MAP };

// The three stands of the step's Finish, as test/oracles/A4a/s01-places.json gives them (the F01 page's three).
export const STAND_IDS = ['landing', 'quay_street_from_quay', 'mickeys_front'];
export const STANDS = STAND_IDS.map((id) => {
  const s = PLACES.stands.find((x) => x.id === id);
  if (!s) throw new Error(`stand ${id} is not in test/oracles/A4a/s01-places.json`);
  return s;
});
export const W = 1280, H = 720; // A1's openGame viewport, the size the F01 frames were judged at (JUDGING.md)
export const SETTLE = 270; // steps after a weather or camera change before a picture: C5-O3's 4.5 s (three of
                           // adaptation's 1.5 s time constants), as C6-O3 and O4 wait
export const F01 = join(REPO, 'production', 'previews', 'look-F01');

// The bright spell as the step's opening names it (his pick of 14 Dec 13:39; data/light-weather.json bright_spell:
// after rain by day, low sun, wet ground drying): window.LEDGER.setWeather(BRIGHT with brightUntil the game minute now
// plus 120). The grey day is the weather S01's afternoon has when play is reached, read and never set.
export const BRIGHT = Object.freeze({ kind: 'dry', rain: 0, mist: 0.03, wet: 0.93, bright: true });
export const BRIGHT_MINUTES = 120;
// The five faults both judges named in F01 (JUDGING.md), as the judges' record names them (README).
export const FAULTS = ['cars', 'colour', 'far_haze', 'deck_planks', 'sun_glare'];
// The kinds view's key colours (README): each pixel of look({ view: 'kinds' }) drawn flat in its surface's key.
export const KINDS = Object.freeze({ brick: [255, 0, 0], render: [255, 128, 0], paving: [0, 255, 0], setts: [0, 128, 0], asphalt: [0, 0, 255], deck: [255, 255, 0], water: [0, 255, 255], car: [255, 0, 255], sky: [40, 40, 40], other: [128, 128, 128] });
export const KEY_TOL = 10;

export async function weatherRead(page) {
  return page.evaluate(() => {
    const L = window.LEDGER;
    if (!L || !L.G || !L.G.weather) return null;
    const w = L.G.weather;
    return { kind: w.kind, rain: w.rain, mist: w.mist, wet: w.wet, bright: w.bright === true, brightUntil: w.brightUntil ?? null, t: L.G.t, setWeather: typeof L.setWeather === 'function' };
  });
}
// The grey day: S01's afternoon as play is reached (README). ok false, with why, when it is not a grey day.
export async function greyDay(g) {
  const w = await weatherRead(g.page);
  if (!w) return { ok: false, why: 'no LEDGER.G.weather to read' };
  if (w.bright) return { ok: false, why: `a bright spell is lit at the start of play (${JSON.stringify(w)})`, w };
  if (!['drizzle', 'rain', 'dry', 'heavy'].includes(w.kind)) return { ok: false, why: `weather ${w.kind} is not a grey day's`, w };
  return { ok: true, w };
}
// The bright spell, set as the opening names it and read back: kind dry, bright true, brightUntil ahead.
export async function brightSpell(g) {
  const r = await g.page.evaluate(([b, mins]) => {
    const L = window.LEDGER;
    if (!L || typeof L.setWeather !== 'function') return { ok: false, why: 'the game has no window.LEDGER.setWeather, so the bright spell cannot be set as the step names it' };
    try { L.setWeather({ ...b, brightUntil: L.G.t + mins }); } catch (e) { return { ok: false, why: 'setWeather threw: ' + String(e && e.message || e).slice(0, 200) }; }
    return { ok: true };
  }, [BRIGHT, BRIGHT_MINUTES]);
  if (!r.ok) return r;
  await g.door.tick({ steps: 1 });
  const w = await weatherRead(g.page);
  if (!w || w.kind !== 'dry' || w.bright !== true || !(w.brightUntil > w.t)) return { ok: false, why: `setWeather did not light the spell: weather reads ${JSON.stringify(w)}` };
  return { ok: true, w };
}
export async function settle(g, steps = SETTLE) {
  await g.door.tick({ steps });
  await g.page.waitForTimeout(150);
}

// A whole picture as the browser composites it, with the rubric's retry over blank composites (count.rule): up to
// shots screenshots shot_gap_ms apart, the first neither flat nor 98% near black kept.
export async function grab(page) {
  const { black_level } = RUBRIC.thresholds, { shots, shot_gap_ms } = RUBRIC.count;
  let png = null, px = null, blank = 0;
  for (let i = 0; i < shots; i++) {
    png = await page.screenshot({ type: 'png' });
    px = await analyse(page, png, { kind: 'plain', blackLevel: black_level });
    if (px.lumaStd >= 0.5 && px.nearBlack < 0.98) break;
    blank++;
    if (i < shots - 1) await page.waitForTimeout(shot_gap_ms);
  }
  return { png, ...px, blankShots: blank };
}

// The stand's camera as harness/reads/reads.js view() places it: map frame (x east, y north, z up) to the drawn world
// (world x = map x, world y = map z, world z = minus map y), three.js lookAt with up (0, 1, 0), the vertical field of
// view fovDeg (50 when the stand gives none), the frame's aspect. point(p) gives a map point's pixel, or null behind.
export function projector(stand, w = W, h = H) {
  const fov = ((stand.fovDeg || 50) * Math.PI) / 180, asp = w / h, t = Math.tan(fov / 2);
  const wd = (p) => [p[0], p[2], -p[1]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => { const n = Math.hypot(...a); return a.map((v) => v / n); };
  const e = wd(stand.eye), f = norm(sub(wd(stand.look), e)), r = norm(cross(f, [0, 1, 0])), u = cross(r, f);
  const px = (d) => { const z = dot(d, f); if (z <= 1e-6) return null; return [((dot(d, r) / (z * t * asp)) + 1) / 2 * w, (1 - dot(d, u) / (z * t)) / 2 * h]; };
  return { point: (p) => px(sub(wd(p), e)), horizonRow: () => px(norm([f[0], 0, f[2]]))[1] };
}

// The interface's boxes as drawn (every visible element the game marks data-door), in pixels, so a measure of the world
// leaves the words out.
export async function interfaceBoxes(page) {
  return page.evaluate(() => Array.from(document.querySelectorAll('[data-door]')).map((el) => el.getBoundingClientRect())
    .filter((r) => r.width > 0 && r.height > 0).map((r) => [Math.floor(r.left), Math.floor(r.top), Math.ceil(r.right), Math.ceil(r.bottom)]));
}

export async function analyse(page, png, spec, png2 = null) {
  const b64 = Buffer.isBuffer(png) ? png.toString('base64') : png;
  const b64b = png2 ? (Buffer.isBuffer(png2) ? png2.toString('base64') : png2) : null;
  return page.evaluate(pageAnalyse, [b64, b64b, { W, H, ...spec }]);
}

// Runs in the page. Decodes the picture (and a second one for the kinds view or a difference), draws it at W by H, and
// measures by spec.kind. Display values are the picture's sRGB bytes; luma is Rec. 709 of those values (as c5lib's
// shot()); Lab is CIE 1976 L*a*b* from sRGB (D65), hue angles in degrees.
export async function pageAnalyse([b64, b64b, spec]) {
  const { W, H } = spec;
  const load = async (b, smooth) => {
    const bytes = Uint8Array.from(atob(b), (c) => c.charCodeAt(0));
    const bmp = await createImageBitmap(new Blob([bytes]));
    const cv = new OffscreenCanvas(W, H), cx = cv.getContext('2d', { willReadFrequently: true });
    cx.imageSmoothingEnabled = smooth; cx.drawImage(bmp, 0, 0, W, H);
    return cx.getImageData(0, 0, W, H).data;
  };
  const d = await load(b64, true);
  const N = W * H;
  const luma = new Float32Array(N);
  for (let i = 0, j = 0; j < N; i += 4, j++) luma[j] = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
  const lin = (c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  const fl = (q) => (q > 0.008856 ? Math.cbrt(q) : 7.787 * q + 16 / 116);
  const lab = (r8, g8, b8) => {
    const r = lin(r8 / 255), g = lin(g8 / 255), b = lin(b8 / 255);
    const X = (0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047, Y = 0.2126 * r + 0.7152 * g + 0.0722 * b, Z = (0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883;
    const fx = fl(X), fy = fl(Y), fz = fl(Z);
    const A = 500 * (fx - fy), B = 200 * (fy - fz);
    return { L: 116 * fy - 16, C: Math.hypot(A, B), h: (Math.atan2(B, A) * 180 / Math.PI + 360) % 360 };
  };
  const r4 = (v) => Math.round(v * 10000) / 10000;
  if (spec.kind === 'plain') {
    let sum = 0, sq = 0, dark = 0;
    for (let j = 0, i = 0; j < N; j++, i += 4) { sum += luma[j]; sq += luma[j] * luma[j]; if (Math.max(d[i], d[i + 1], d[i + 2]) <= spec.blackLevel) dark++; }
    const m = sum / N;
    return { mean: r4(m), nearBlack: r4(dark / N), lumaStd: Math.round(255 * Math.sqrt(Math.max(0, sq / N - m * m)) * 100) / 100 };
  }
  if (spec.kind === 'diff') {
    const e = await load(b64b, true);
    let s = 0;
    for (let i = 0; i < 4 * N; i += 4) s += Math.abs((0.2126 * (d[i] - e[i]) + 0.7152 * (d[i + 1] - e[i + 1]) + 0.0722 * (d[i + 2] - e[i + 2])) / 255);
    return { meanAbs: r4(s / N) };
  }
  if (spec.kind === 'colour') {
    // spec.keys {name: [r, g, b]}; the kinds view (b64b) drawn with no smoothing; a pixel counts as a kind when every
    // channel of its kinds-view colour is within spec.keyTol of that kind's key (blended edge pixels count as none).
    const k = await load(b64b, false);
    const names = Object.keys(spec.keys), acc = {};
    for (const n of names) acc[n] = { n: 0, C: 0, hues: [], pink: 0 };
    for (let j = 0, i = 0; j < N; j++, i += 4) {
      let hit = null;
      for (const n of names) { const c = spec.keys[n]; if (Math.abs(k[i] - c[0]) <= spec.keyTol && Math.abs(k[i + 1] - c[1]) <= spec.keyTol && Math.abs(k[i + 2] - c[2]) <= spec.keyTol) { hit = n; break; } }
      if (!hit) continue;
      const a = acc[hit], q = lab(d[i], d[i + 1], d[i + 2]);
      a.n++; a.C += q.C;
      if (q.C > 3 && (j % 3 === 0)) a.hues.push(q.h > 300 ? q.h - 360 : q.h);
      if (q.C > 4 && (q.h < 35 || q.h > 330)) a.pink++;
    }
    const out = {};
    for (const n of names) {
      const a = acc[n]; a.hues.sort((x, y) => x - y);
      out[n] = { share: r4(a.n / N), chroma: a.n ? Math.round((a.C / a.n) * 10) / 10 : null, hueMedian: a.hues.length ? Math.round(a.hues[a.hues.length >> 1] * 10) / 10 : null, pinkShare: a.n ? r4(a.pink / a.n) : null };
    }
    return out;
  }
  if (spec.kind === 'band') {
    // the middle distance: 8 by 8 pixel block means of luma inside rows spec.rows and columns spec.cols (fractions of
    // the frame); their spread (std), their structure (mean absolute 4-neighbour Laplacian of the block grid) and the
    // haze (the mean of the sky rows spec.sky over the same columns, less the band's mean)
    const bs = 8, gw = Math.floor(W / bs), gh = Math.floor(H / bs), grid = new Float32Array(gw * gh);
    for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) {
      let s = 0; for (let y = 0; y < bs; y++) for (let x = 0; x < bs; x++) s += luma[(gy * bs + y) * W + gx * bs + x];
      grid[gy * gw + gx] = s / (bs * bs);
    }
    const y0 = Math.floor(spec.rows[0] * gh), y1 = Math.ceil(spec.rows[1] * gh), x0 = Math.floor(spec.cols[0] * gw), x1 = Math.ceil(spec.cols[1] * gw);
    let n = 0, s = 0, sq = 0, lap = 0, nl = 0;
    for (let gy = y0; gy < y1; gy++) for (let gx = x0; gx < x1; gx++) {
      const v = grid[gy * gw + gx]; n++; s += v; sq += v * v;
      if (gy > 0 && gy < gh - 1 && gx > 0 && gx < gw - 1) { lap += Math.abs(4 * v - grid[(gy - 1) * gw + gx] - grid[(gy + 1) * gw + gx] - grid[gy * gw + gx - 1] - grid[gy * gw + gx + 1]); nl++; }
    }
    const m = s / n;
    let ss = 0, ns = 0;
    for (let gy = Math.floor(spec.sky[0] * gh); gy < Math.ceil(spec.sky[1] * gh); gy++) for (let gx = x0; gx < x1; gx++) { ss += grid[gy * gw + gx]; ns++; }
    return { mean: r4(m), spread: r4(Math.sqrt(Math.max(0, sq / n - m * m))), structure: r4(lap / nl), haze: r4(ss / ns - m), blocks: n };
  }
  if (spec.kind === 'deck') {
    // the landing's deck: the polygon spec.poly (pixels), each row's span; per row the luma profile across the span less
    // its 41-pixel moving average; regularity = the highest normalised autocorrelation past its first zero, lags up to
    // 48 pixels; stripes = the profile's RMS over the row's mean; the gloss's spread = the spread of the 41-pixel means
    // over the whole deck relative to its mean. Rows narrower than 120 pixels are left out.
    const P = spec.poly, rows = [];
    let allM = [], gloss = [];
    for (let y = Math.max(0, Math.floor(Math.min(...P.map((p) => p[1])))); y < Math.min(H, Math.ceil(Math.max(...P.map((p) => p[1])))); y++) {
      const xs = [];
      for (let i = 0; i < P.length; i++) {
        const [ax, ay] = P[i], [bx, by] = P[(i + 1) % P.length];
        if ((ay <= y && by > y) || (by <= y && ay > y)) xs.push(ax + ((y - ay) / (by - ay)) * (bx - ax));
      }
      if (xs.length < 2) continue;
      xs.sort((a, b) => a - b);
      const xa = Math.max(0, Math.ceil(xs[0])), xb = Math.min(W - 1, Math.floor(xs[xs.length - 1]));
      if (xb - xa < 120) continue;
      const prof = [];
      for (let x = xa; x <= xb; x++) prof.push(luma[y * W + x]);
      const n = prof.length, half = 20, ma = new Float32Array(n);
      for (let i = 0; i < n; i++) { let s = 0, c = 0; for (let q = Math.max(0, i - half); q <= Math.min(n - 1, i + half); q++) { s += prof[q]; c++; } ma[i] = s / c; }
      const res = prof.map((v, i) => v - ma[i]);
      const mean = prof.reduce((a, b) => a + b, 0) / n;
      const var0 = res.reduce((a, b) => a + b * b, 0) / n;
      if (var0 <= 1e-9 || mean <= 1e-4) continue;
      let past = false, best = 0;
      for (let k = 1; k <= 48 && k < n / 2; k++) {
        let s = 0; for (let i = 0; i + k < n; i++) s += res[i] * res[i + k];
        const r = s / (n - k) / var0;
        if (!past) { if (r <= 0) past = true; continue; }
        if (r > best) best = r;
      }
      rows.push({ reg: best, stripes: Math.sqrt(var0) / mean });
      for (let i = 0; i < n; i += 8) { allM.push(ma[i]); }
    }
    if (!rows.length) return { rows: 0 };
    const avg = (a) => a.reduce((p, q) => p + q, 0) / a.length;
    const gm = avg(allM), gsd = Math.sqrt(avg(allM.map((v) => (v - gm) * (v - gm))));
    return { rows: rows.length, regularity: r4(avg(rows.map((r) => r.reg))), stripes: r4(avg(rows.map((r) => r.stripes))), glossSpread: r4(gsd / gm) };
  }
  if (spec.kind === 'clip') {
    // highlights blown to white below the horizon (spec.belowRow, pixels): every channel at or over spec.level; the
    // share of the pixels below the row, and the largest 4-connected blob of them as a share of the frame; the boxes
    // spec.exclude ([x0, y0, x1, y1], the interface's words) are left out
    const y0 = Math.max(0, Math.ceil(spec.belowRow));
    const m = new Uint8Array(N);
    let n = 0, tot = 0;
    const ex = spec.exclude || [];
    for (let y = y0; y < H; y++) for (let x = 0; x < W; x++) {
      if (ex.length && ex.some((e) => x >= e[0] && x <= e[2] && y >= e[1] && y <= e[3])) continue;
      const j = y * W + x, i = 4 * j; tot++;
      if (d[i] >= spec.level && d[i + 1] >= spec.level && d[i + 2] >= spec.level) { m[j] = 1; n++; }
    }
    let biggest = 0;
    const stack = [];
    for (let j = 0; j < N; j++) {
      if (m[j] !== 1) continue;
      let size = 0; m[j] = 2; stack.push(j);
      while (stack.length) {
        const q = stack.pop(); size++;
        const x = q % W, y = (q - x) / W;
        if (x > 0 && m[q - 1] === 1) { m[q - 1] = 2; stack.push(q - 1); }
        if (x < W - 1 && m[q + 1] === 1) { m[q + 1] = 2; stack.push(q + 1); }
        if (y > 0 && m[q - W] === 1) { m[q - W] = 2; stack.push(q - W); }
        if (y < H - 1 && m[q + W] === 1) { m[q + W] = 2; stack.push(q + W); }
      }
      if (size > biggest) biggest = size;
    }
    return { share: r4(n / Math.max(1, tot)), blob: r4(biggest / N), count: n, belowRow: y0 };
  }
  if (spec.kind === 'stray') {
    // pixels of one key colour (the picture given is a kinds view, drawn unsmoothed) outside every box of spec.boxes
    // ([x0, y0, x1, y1] pixels): their share of the frame, and of the key's pixels in all
    const k = await load(b64, false), c = spec.key, t = spec.keyTol;
    let all = 0, out = 0;
    for (let j = 0, i = 0; j < N; j++, i += 4) {
      if (Math.abs(k[i] - c[0]) > t || Math.abs(k[i + 1] - c[1]) > t || Math.abs(k[i + 2] - c[2]) > t) continue;
      all++;
      const x = j % W, y = (j - x) / W;
      if (!spec.boxes.some((b) => x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3])) out++;
    }
    return { keyShare: r4(all / N), stray: r4(out / N) };
  }
  throw new Error('pageAnalyse: unknown kind ' + spec.kind);
}

// The look's switch for a picture view (README): look({view}) returns the look's state with view set to the view now
// drawn; null when there is no look() read, false when the view is not the one asked for.
export async function lookView(g, view) {
  const st = await lookSet(g.page, { view });
  if (st === null) return null;
  return st && st.view === view ? st : false;
}

// data/look.json read for its colour rows (the builder's data, read as what the game draws from, never for an
// expected value).
export function lookJson() {
  return JSON.parse(readFileSync(join(REPO, 'data', 'look.json'), 'utf8'));
}

// Lab of an sRGB triple 0 to 1 (data rows).
export function labOf([r8, g8, b8]) {
  const lin = (c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  const fl = (q) => (q > 0.008856 ? Math.cbrt(q) : 7.787 * q + 16 / 116);
  const r = lin(r8), g = lin(g8), b = lin(b8);
  const X = (0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047, Y = 0.2126 * r + 0.7152 * g + 0.0722 * b, Z = (0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883;
  const fx = fl(X), fy = fl(Y), fz = fl(Z), A = 500 * (fx - fy), B = 200 * (fy - fz);
  return { L: 116 * fy - 16, C: Math.hypot(A, B), h: (Math.atan2(B, A) * 180 / Math.PI + 360) % 360 };
}

// The kinds view's picture at the camera now: look({ view: 'kinds' }), one step, a whole picture, then the picture view
// back (look({ view: null })). { ok: false, why } when the game has no such view.
export async function kindsPicture(g) {
  const on = await lookView(g, 'kinds');
  if (on === null) return { ok: false, why: 'the game has no look() read' };
  if (on === false) return { ok: false, why: "the game has no kinds view (look({ view: 'kinds' }) did not report view 'kinds')" };
  await g.door.tick({ steps: 1 });
  await g.page.waitForTimeout(150);
  const p = await grab(g.page);
  await lookSet(g.page, { view: null });
  await g.door.tick({ steps: 1 });
  return { ok: true, png: p.png };
}

// The cars as the scene holds them (run in the page): every visible object marked userData.ledgerCar (its id), with its
// world bounds in map frame and the triangles of its visible meshes as the oracle counts them; and every visible object
// not under a marked car and not a door whose bounds are a car's size (CAR_SIZE), with its footprint centre, for the
// oracle to test against the carriageways. Map frame from the drawn world: x = world x, y = minus world z, z = world y.
export const CAR_SIZE = Object.freeze({ long: [3.0, 5.6], wide: [1.3, 2.3], high: [1.0, 2.7] });
export async function sceneCars(page) {
  return page.evaluate((SZ) => {
    const L = window.LEDGER;
    if (!L || !L.scene || !L.THREE) return null;
    const T = L.THREE, sc = L.scene, b = new T.Box3(), s = new T.Vector3();
    sc.updateMatrixWorld(true);
    const seen = (o) => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
    const tris = (o) => { let n = 0; o.traverse((m) => { if (m.isMesh && m.visible && m.geometry && m.geometry.attributes && m.geometry.attributes.position) n += (m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3; }); return Math.round(n); };
    // world bounds to map frame: x = world x, y = minus world z, z = world y
    const mapBox = () => ({ min: [b.min.x, -b.max.z, b.min.y], max: [b.max.x, -b.min.z, b.max.y] });
    const marked = [], loose = [];
    const walk = (o) => {
      if (!o.visible) return;
      if (o.userData && o.userData.ledgerCar != null) {
        if (seen(o)) { b.setFromObject(o); marked.push({ id: String(o.userData.ledgerCar), box: b.isEmpty() ? null : mapBox(), triangles: tris(o) }); }
        return;
      }
      if (o.userData && o.userData.ledgerDoor != null) return;
      if (o.isMesh || o.children.length) {
        b.setFromObject(o);
        if (!b.isEmpty()) {
          b.getSize(s);
          const d = [s.x, s.z].sort((p, q) => q - p);
          if (d[0] >= SZ.long[0] && d[0] <= SZ.long[1] && d[1] >= SZ.wide[0] && d[1] <= SZ.wide[1] && s.y >= SZ.high[0] && s.y <= SZ.high[1]) {
            const n = tris(o);
            if (n > 0) { const m = mapBox(); loose.push({ name: o.name || o.type, centre: [(m.min[0] + m.max[0]) / 2, (m.min[1] + m.max[1]) / 2], low: m.min[2], size: [s.x, s.z, s.y].map((v) => +v.toFixed(2)), triangles: n }); }
            return;
          }
        }
      }
      for (const k of o.children) walk(k);
    };
    for (const k of sc.children) walk(k);
    return { marked, loose };
  }, CAR_SIZE);
}

// A map point's distance to the carriageway of any road that carries traffic (data/map.json roads, foot_only false):
// the point is on a carriageway when within half its width (plus MARGIN) of the road's line.
export function onCarriageway(p, margin = 0.5) {
  for (const r of MAP.roads || []) {
    if (r.foot_only) continue;
    const half = (r.carriageway_m || 0) / 2 + margin, pts = r.pts || [];
    for (let i = 0; i + 1 < pts.length; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1], dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1;
      const t = Math.max(0, Math.min(1, ((p[0] - ax) * dx + (p[1] - ay) * dy) / l2));
      if (Math.hypot(p[0] - (ax + t * dx), p[1] - (ay + t * dy)) <= half) return r.id;
    }
  }
  return null;
}
