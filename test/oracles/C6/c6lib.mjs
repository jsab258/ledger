// C6's shared plumbing (STAGE-1-PROMPT heading 4 "Opening"; heading 5 C6). Written by the verifier
// hb-20261210-1514-verify, opening C6. Read-only to the builder from "C6 tests red" on (BUILD-METHOD 4.4).
// Reuses C5's plumbing (A4a's way into play and fixed stands, the composited picture, the routed door) and adds the
// game's wet read (README "What the game owes"), a projection through the harness's fixed camera, and pixel reads.
import { join } from 'node:path';
import { mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { LW, RUBRIC } from '../C5/c5lib.mjs';
export { distOf, SEEDS, guarded, report, REPO, openInPlay, standAt, PLACES, openGame, LW, RUBRIC, WALK, lookRead, shot, routedDoor, OUTDOOR_STANDS, STEPS_PER_S } from '../C5/c5lib.mjs';
export const LOGS = process.env.C6_LOG_DIR || join(tmpdir(), 'ledger-oracles-C6');
mkdirSync(LOGS, { recursive: true });
export const W = 1280, H = 720; // A1's window (lib.mjs openGame)
export const STEPS_PER_GAME_MINUTE = 120; // A1: 7,200 logic steps a game hour

// light-weather.json weather.wet_street_table, the rain row (wetness 1): albedo share of dry and wet roughness by surface
export const TABLE = LW.weather.wet_street_table;
export const RAIN_ROW = TABLE.find((r) => r.weather === 'rain' && r.wetness === 1);
export const SHELTER_SHARE = 0.12; // 5.12.1 "Inside the box, the patch's wetness is multiplied by 0.12"
export const SHELTER_EDGE_M = 0.3; // 5.12.1 "The box has a soft edge of 0.3 m"; Finish "nothing wet over 0.3 m under an awning"

// The game's wet read (README): window.LEDGER.wet() with no argument returns the wet state as plain data;
// window.LEDGER.wet(opts) is a look switch applied from the next drawn frame and returns the state. null when the game
// has no such read.
export async function wetRead(page) {
  return page.evaluate(() => (window.LEDGER && typeof window.LEDGER.wet === 'function' ? window.LEDGER.wet() : null));
}
export async function wetSet(page, opts) {
  return page.evaluate((o) => (window.LEDGER && typeof window.LEDGER.wet === 'function' ? window.LEDGER.wet(o) : null), opts);
}
export const OWED = 'the game has no LEDGER.wet() read (README "What the game owes")';

// A map point (x east, y north, z up) to the page's picture (0 to 1 across and down) through the harness's fixed camera
// view({eye, look, fovDeg}) (harness/reads/reads.js view: a perspective camera at eye looking at look, up along map z,
// vertical field fovDeg, the window's aspect). null behind the camera or outside the picture.
export function projectMap(v, p, aspect = W / H) {
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const f = norm(sub(v.look, v.eye)), r = norm(cross(f, [0, 0, 1])), u = cross(r, f);
  const d = sub(p, v.eye), z = dot(d, f);
  if (z <= 0.05) return null;
  const t = Math.tan(((v.fovDeg || 50) * Math.PI) / 360);
  const nx = dot(d, r) / (z * t * aspect), ny = dot(d, u) / (z * t);
  if (nx < -1 || nx > 1 || ny < -1 || ny > 1) return null;
  return { x: (nx + 1) / 2, y: (1 - ny) / 2 };
}
export async function view(g, spec) {
  const v = await g.page.evaluate((s) => window.__ledgerReads.view(s), spec);
  if (!v || v.ok !== true) throw new Error('view refused: ' + JSON.stringify(v).slice(0, 200));
  if (v.attached !== true) throw new Error('the game has not attached its renderer to the harness reads');
  return v;
}

// The page's picture as composited, decoded in the page and held there for pick() and magentaShare(). On the stepped
// clock the page can composite blank frames between ticks (keyframe-rubric count.rule; C5's shot), so up to its shots
// screenshots, shot_gap_ms apart, are taken and the first that is neither one flat colour nor 98% near black is kept
// (with flatOk, as for a view that may draw one grey, a flat picture that is not black is kept too).
export async function grab(page, { flatOk = false } = {}) {
  const { shots, shot_gap_ms } = RUBRIC.count;
  let r = null;
  for (let i = 0; i < shots; i++) {
    const png = await page.screenshot({ type: 'png' });
    r = await page.evaluate(async (b64) => {
      const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
      const bmp = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
      const c = new OffscreenCanvas(bmp.width, bmp.height), x = c.getContext('2d'); x.drawImage(bmp, 0, 0);
      const d = x.getImageData(0, 0, bmp.width, bmp.height).data;
      window.__c6img = { w: bmp.width, h: bmp.height, d };
      let dark = 0, sum = 0, sq = 0, n = 0;
      for (let i = 0; i < d.length; i += 4 * 97) { const l = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]); if (Math.max(d[i], d[i + 1], d[i + 2]) <= 24) dark++; sum += l; sq += l * l; n++; }
      const m = sum / n; return { w: bmp.width, h: bmp.height, nearBlack: dark / n, lumaStd: Math.sqrt(Math.max(0, sq / n - m * m)) };
    }, png.toString('base64'));
    if (r.nearBlack < 0.98 && (r.lumaStd >= 0.5 || flatOk)) break;
    if (i < shots - 1) await page.waitForTimeout(shot_gap_ms);
  }
  return r;
}
export async function pick(page, pts) {
  return page.evaluate((pts) => {
    const { w, h, d } = window.__c6img;
    return pts.map((p) => { const i = (Math.min(h - 1, Math.floor(p.y * h)) * w + Math.min(w - 1, Math.floor(p.x * w))) * 4; return [d[i], d[i + 1], d[i + 2]]; });
  }, pts);
}
// the share of the grabbed picture whose colour is the planted probe's magenta (red and blue each 100 over green)
export async function magentaShare(page) {
  return page.evaluate(() => {
    const { w, h, d } = window.__c6img; let n = 0;
    for (let i = 0; i < d.length; i += 4) if (d[i] - d[i + 1] > 100 && d[i + 2] - d[i + 1] > 100) n++;
    return n / (w * h);
  });
}
export const luma = (c) => (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255;
export const mean = (a) => (a.length ? a.reduce((s, v) => s + v, 0) / a.length : null);

// The oracles' own probe: a size by size m unlit magenta slab 0.2 m thick, its top at map height top over map point at,
// planted into window.LEDGER.scene (placed in world frame through the scene's own transform: this build's scene is
// moved and its town moved back, so a child of the scene is set by worldToLocal). Seen on screen only if LEDGER.scene
// is the scene drawn.
export async function plantProbe(page, at, top, size = 6) {
  return page.evaluate(([x, y, top, size]) => {
    const L = window.LEDGER, T = L.THREE;
    let m = L.scene.getObjectByName('__c6probe');
    if (!m) { m = new T.Mesh(new T.BoxGeometry(1, 0.2, 1), new T.MeshBasicMaterial({ color: 0xff00ff, fog: false, toneMapped: false })); m.name = '__c6probe'; m.frustumCulled = false; L.scene.add(m); }
    m.scale.set(size, 1, size);
    L.scene.updateMatrixWorld(true);
    m.position.copy(L.scene.worldToLocal(new T.Vector3(x, top - 0.1, -y))); // map to world: x east, y up, z minus map y
    m.updateMatrixWorld(true);
    return true;
  }, [at[0], at[1], top, size]);
}
export async function removeProbe(page) {
  return page.evaluate(() => { const m = window.LEDGER.scene.getObjectByName('__c6probe'); if (m) m.removeFromParent(); return true; });
}

// Where the ray through picture point (px, py) of the fixed camera view meets the map's ground plane z = z0 (null if it
// never does in front of the camera): the inverse of projectMap.
export function groundAt(v, px, py, z0 = 0, aspect = W / H) {
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const f = norm(sub(v.look, v.eye)), r = norm(cross(f, [0, 0, 1])), u = cross(r, f);
  const t = Math.tan(((v.fovDeg || 50) * Math.PI) / 360), nx = px * 2 - 1, ny = 1 - py * 2;
  const d = [0, 1, 2].map((k) => f[k] + r[k] * nx * t * aspect + u[k] * ny * t);
  if (Math.abs(d[2]) < 1e-6) return null;
  const k = (z0 - v.eye[2]) / d[2];
  if (k <= 0) return null;
  return [v.eye[0] + d[0] * k, v.eye[1] + d[1] * k, z0];
}

// A fresh picture: on the stepped clock a tick does not always draw (review 4's harness note: the drawn-frame count can
// stay put across ticks, and a shot can show the composite of an earlier frame), so after a change the oracle ticks,
// then waits at least 300 ms of real time and until the harness's drawn-frame count (window.__ledgerReads.screen().frame)
// has moved on by at least four, up to 3 s (calibration: two frames and no wait let a shot at a new stand show the last
// stand's picture).
export async function fresh(g, steps = 1) {
  const frame = () => g.page.evaluate(() => window.__ledgerReads.screen().frame);
  const f0 = await frame();
  await g.door.tick({ steps });
  await g.page.waitForTimeout(300);
  for (let i = 0; i < 27; i++) { if ((await frame()) >= f0 + 4) return true; await g.page.waitForTimeout(100); }
  return false;
}
