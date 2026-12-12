// C7's shared plumbing (STAGE-1-PROMPT heading 4 "Opening"; heading 5 C7). Written for the J15 plan mend,
// 12 December 2026, carrying the checked mend of job R11's review of J13's FIXES.md into the oracle J13 names.
// Reuses A4a's way into play, its fixed stands and its picture retry; the window.LEDGER reads are the ones the
// C6 oracles already use (wet(), scene, G.t), never a door call the contract does not name.
//
// The luminance space: 5.12.2 and 5.12.8 mean linear luminance, the light the scene carries before the display
// tone. A browser screenshot holds display sRGB values, so every channel is decoded to linear (the sRGB transfer
// function) before the Rec. 709 luminance is taken. Display values would misread the 10 to 1 lamp ratio.
import { readFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { openInPlay, standAt, PLACES, REPO } from '../A4a/a4alib.mjs';
import { openGame, distOf, SEEDS, guarded, report } from '../A1/lib.mjs';
export { distOf, SEEDS, guarded, report, REPO, openInPlay, standAt, PLACES, openGame };

export const MAP = JSON.parse(readFileSync(join(REPO, 'data', 'map.json'), 'utf8'));
export const TUNE = JSON.parse(readFileSync(join(REPO, 'data', 'tune.json'), 'utf8'));
export const LOGS = process.env.C7_LOG_DIR || join(tmpdir(), 'ledger-oracles-C7');
mkdirSync(LOGS, { recursive: true });

// 5.4.2's floor, the one home (tune.json light.night_floor); 5.12.7's draw-call and triangle caps (8.11.1).
export const NIGHT_FLOOR = TUNE.numbers.find((r) => r.key === 'light.night_floor').value;
export const DRAW_CALLS_MAX = 1000;
export const TRIANGLES_MAX = 1.5e6;

// The stand's own eye and look, at the game camera's fov (86 degrees, 5.12.2's third-person view). J13's mend
// names fov 86; the A4a stand's default 50 would put the lamps' midpoint outside the frame.
export function nightStand() {
  const st = PLACES.stands.find((s) => s.id === 'quay_street_from_quay');
  if (!st) throw new Error('A4a has no quay_street_from_quay stand');
  return { ...st, fovDeg: 86 };
}

// The nearest two lamp columns on one Quay Street road, as map points (x east, y north).
export function lampPair(eye) {
  const lamps = MAP.lamp_columns.filter((l) => l.road === 'quay_street');
  if (lamps.length < 2) throw new Error('map.json has fewer than two quay_street lamp columns');
  const d2 = (l) => (l.x - eye[0]) ** 2 + (l.y - eye[1]) ** 2;
  const first = [...lamps].sort((a, b) => d2(a) - d2(b))[0];
  const next = [...lamps].filter((l) => l !== first).sort((a, b) => d2(a) - d2(b))[0];
  const mid = { x: (first.x + next.x) / 2, y: (first.y + next.y) / 2 };
  return { lamp: { x: first.x, y: first.y }, mid, ids: [first.id, next.id] };
}

// One screenshot, decoded at 320 by 180 and read in linear luminance: the near-black share (display values at
// the rubric's black_level), the mean inside the projected 5 m circle round Frank, and the 9 by 9 patch means at
// the nearest lamp's foot and at the midpoint to the next lamp. Projection is the stand's own perspective camera;
// the canvas rect maps it onto the page screenshot.
export async function nightPicture(page, { stand, frank, lamp, mid, blackLevel = 24 }) {
  let last = null;
  for (let i = 0; i < 3; i++) {
    const png = await page.screenshot({ type: 'png' });
    last = await page.evaluate(async ([b64, cam, f, lp, md, lvl]) => {
      const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
      const bmp = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
      const W = 320, H = 180;
      const c = new OffscreenCanvas(W, H), g = c.getContext('2d');
      g.drawImage(bmp, 0, 0, W, H);
      const d = g.getImageData(0, 0, W, H).data;
      const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
      const L = new Float32Array(W * H);
      let dark = 0;
      for (let i = 0, j = 0; i < d.length; i += 4, j++) {
        if (Math.max(d[i], d[i + 1], d[i + 2]) <= lvl) dark++;
        L[j] = 0.2126 * lin(d[i]) + 0.7152 * lin(d[i + 1]) + 0.0722 * lin(d[i + 2]);
      }
      const nearBlack = dark / (W * H);
      // the canvas the harness's fixed camera drew into, mapped onto the page screenshot
      const cvs = [...document.querySelectorAll('canvas')].sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * a.clientHeight)[0];
      if (!cvs) throw new Error('no canvas to project onto');
      const r = cvs.getBoundingClientRect(), vw = window.innerWidth || 1, vh = window.innerHeight || 1;
      const aspect = r.width / Math.max(1, r.height), tanV = Math.tan((cam.fovDeg * Math.PI) / 360);
      const toWorld = (x, y, z) => [x, z, -y]; // reads.js: world x = map x, world y = map z, world z = -map y
      const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
      const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
      const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
      const norm = (a) => { const n = Math.hypot(...a); return [a[0] / n, a[1] / n, a[2] / n]; };
      const eye = toWorld(cam.eye[0], cam.eye[1], cam.eye[2]);
      const look = toWorld(cam.look[0], cam.look[1], cam.look[2]);
      const fwd = norm(sub(look, eye)), right = norm(cross(fwd, [0, 1, 0])), up = cross(right, fwd);
      const project = (x, y, z = 0) => {
        const p = toWorld(x, y, z), v = sub(p, eye), zc = dot(v, fwd);
        if (zc <= 0.1) return null;
        const ndcX = dot(v, right) / (zc * tanV * aspect), ndcY = dot(v, up) / (zc * tanV);
        const cssX = r.left + ((ndcX + 1) / 2) * r.width, cssY = r.top + ((1 - ndcY) / 2) * r.height;
        return { x: (cssX * W) / vw, y: (cssY * H) / vh, inside: ndcX >= -1 && ndcX <= 1 && ndcY >= -1 && ndcY <= 1 };
      };
      // the 5 m circle round Frank, as a projected polygon, and its mean linear luminance
      const poly = [];
      for (let k = 0; k < 36; k++) {
        const a = (k / 36) * Math.PI * 2, q = project(f.x + 5 * Math.cos(a), f.z + 5 * Math.sin(a), 0);
        if (!q) return { error: 'Frank\'s 5 m disc is behind the stand' };
        poly.push(q);
      }
      const inPoly = (px, py) => {
        let yes = false;
        for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
          const a = poly[i], b = poly[j];
          if ((a.y > py) !== (b.y > py) && px < ((b.x - a.x) * (py - a.y)) / (b.y - a.y) + a.x) yes = !yes;
        }
        return yes;
      };
      const xs = poly.map((p) => p.x), ys = poly.map((p) => p.y);
      const x0 = Math.max(0, Math.floor(Math.min(...xs))), x1 = Math.min(W - 1, Math.ceil(Math.max(...xs)));
      const y0 = Math.max(0, Math.floor(Math.min(...ys))), y1 = Math.min(H - 1, Math.ceil(Math.max(...ys)));
      let sum = 0, n = 0;
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (inPoly(x + 0.5, y + 0.5)) { sum += L[y * W + x]; n++; }
      const disc = n ? sum / n : null;
      const patch = (p, name) => {
        if (!p || !p.inside || p.x < 5 || p.x > W - 6 || p.y < 5 || p.y > H - 6) return { name, error: 'the patch is outside the frame' };
        let s = 0, k = 0;
        for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { s += L[(Math.round(p.y) + dy) * W + (Math.round(p.x) + dx)]; k++; }
        return { name, at: { x: +p.x.toFixed(1), y: +p.y.toFixed(1) }, mean: s / k };
      };
      const atLamp = patch(project(lp.x, lp.y, 0), 'lamp foot');
      const atMid = patch(project(md.x, md.y, 0), 'midpoint');
      const ratio = atLamp.mean != null && atMid.mean != null && atMid.mean > 0 ? atLamp.mean / atMid.mean : null;
      return { nearBlack: +nearBlack.toFixed(4), disc: disc == null ? null : +disc.toFixed(5), discPixels: n, lamp: atLamp, mid: atMid, ratio: ratio == null ? null : +ratio.toFixed(2), w: bmp.width, h: bmp.height };
    }, [png.toString('base64'), { eye: stand.eye, look: stand.look, fovDeg: stand.fovDeg }, frank, lamp, mid, blackLevel]);
    if (last && !last.error && last.disc != null) break;
    await page.waitForTimeout(120);
  }
  return last;
}

// Reaches 22:00 on the seeded day through the game's own clock (passTime, the test hook A1 uses), places Frank
// on Quay Street in the stand's view, then puts the fixed camera up.
export async function nightAt(g, stand, frank) {
  await g.page.evaluate(() => window.LEDGER.passTime(22 * 60, 'C7 night view'));
  await g.page.evaluate((f) => window.LEDGER.goTo({ xMetres: f.x, zMetres: f.z }), frank);
  await standAt(g, stand);
  return g.page.evaluate(() => ({ t: window.LEDGER.G.t, tom: window.LEDGER.read().tom }));
}
