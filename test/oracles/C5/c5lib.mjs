// C5's shared plumbing (STAGE-1-PROMPT heading 4 "Opening"; heading 5 C5). Written by the verifier
// hb-20261210-0246-verify, opening C5. Read-only to the builder from "C5 tests red" on (BUILD-METHOD 4.4).
// Reuses A4a's way into play (New game, the ferry shot ended, control) and its fixed stands and composited picture,
// and A6's frozen S01 walk driver to Mickey's door. What the game owes these oracles is in README.md.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { openInPlay, standAt, PLACES, REPO } from '../A4a/a4alib.mjs';
import { openGame } from '../A1/lib.mjs';
export { distOf, SEEDS, guarded, report, REPO } from '../A1/lib.mjs';
export { openInPlay, standAt, PLACES, openGame };
export const LW = JSON.parse(readFileSync(join(REPO, 'data', 'light-weather.json'), 'utf8'));
export const RUBRIC = JSON.parse(readFileSync(join(REPO, 'harness', 'keyframe-rubric.json'), 'utf8'));
export const WALK = join(REPO, 'test', 'drivers', 'S01', 'walk.mjs');
export const LOGS = process.env.C5_LOG_DIR || join(tmpdir(), 'ledger-oracles-C5');
mkdirSync(LOGS, { recursive: true });
export const STEPS_PER_S = 60; // the stepped clock (A1): 60 logic steps a real second
export const OUTDOOR_STANDS = PLACES.stands.filter((s) => !/inside/.test(s.id));

// The game's look read (README "What the game owes"): window.LEDGER.look() with no argument returns the look's state;
// window.LEDGER.look({ adaptation: false | true }) switches eye adaptation off (the pin alone) or on, and returns the
// state. null when the game has no such read.
export async function lookRead(page) {
  return page.evaluate(() => (window.LEDGER && typeof window.LEDGER.look === 'function' ? window.LEDGER.look() : null));
}
export async function lookSet(page, opts) {
  return page.evaluate((o) => (window.LEDGER && typeof window.LEDGER.look === 'function' ? window.LEDGER.look(o) : null), opts);
}

// The exposure pin from light-weather.json elevation_keys.curves.exposure_pin: keys by the sun's centre elevation, interpolated in
// log space (its "log": true), held at the end keys (5.12.2 step 2; "held 4.0 above +6 degrees").
export function pinAt(elev) {
  const c = LW.elevation_keys.curves.exposure_pin, k = [...c.keys].sort((a, b) => a[0] - b[0]);
  if (elev <= k[0][0]) return k[0][1];
  if (elev >= k[k.length - 1][0]) return k[k.length - 1][1];
  for (let i = 0; i < k.length - 1; i++) {
    const [e0, v0] = k[i], [e1, v1] = k[i + 1];
    if (elev >= e0 && elev <= e1) {
      const f = (elev - e0) / (e1 - e0);
      return c.log ? Math.exp(Math.log(v0) + f * (Math.log(v1) - Math.log(v0))) : v0 + f * (v1 - v0);
    }
  }
  return null;
}

// The page's picture as the browser composites it: mean display luminance (Rec. 709 luma of the displayed sRGB
// values, 0 to 1), the near-black share at the rubric's black_level and the luma spread, on a 160 by 90 read, with
// A4a's blank-composite retry (keyframe-rubric count.rule). "Display luminance" is the picture as shown, after tone
// map, grade and the final pass (5.12.2 S line).
export async function shot(page, save) {
  const { black_level } = RUBRIC.thresholds, { shots, shot_gap_ms } = RUBRIC.count;
  let px = null, blank = 0, png = null;
  for (let i = 0; i < shots; i++) {
    png = await page.screenshot({ type: 'png' });
    px = await page.evaluate(async ([b64, lvl]) => {
      const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
      const bmp = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
      const c = new OffscreenCanvas(160, 90), x = c.getContext('2d'); x.drawImage(bmp, 0, 0, 160, 90);
      const d = x.getImageData(0, 0, 160, 90).data; let dark = 0, sum = 0, sq = 0; const n = d.length / 4;
      for (let i = 0; i < d.length; i += 4) {
        if (Math.max(d[i], d[i + 1], d[i + 2]) <= lvl) dark++;
        const l = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255; sum += l; sq += l * l;
      }
      const m = sum / n; return { mean: +m.toFixed(5), nearBlack: +(dark / n).toFixed(4), lumaStd: +(255 * Math.sqrt(Math.max(0, sq / n - m * m))).toFixed(2) };
    }, [png.toString('base64'), black_level]);
    if (px.lumaStd >= 0.5 && px.nearBlack < 0.98) break;
    blank++;
    if (i < shots - 1) await page.waitForTimeout(shot_gap_ms);
  }
  if (save) writeFileSync(save, png);
  return { ...px, blankShots: blank };
}

// A door whose tick also hands each batch to a watcher (for pictures taken while a frozen driver walks). The door
// itself is frozen, so this is a plain object carrying every call, with tick wrapped.
export function watchedDoor(door, every, onBatch) {
  let since = 0, total = 0;
  const d = {};
  for (const k of Object.keys(door)) d[k] = typeof door[k] === 'function' ? (...a) => door[k](...a) : door[k];
  d.tick = async (a) => {
    const r = await door.tick(a);
    const s = (a && a.steps) || 1; since += s; total += s;
    if (since >= every) { since = 0; await onBatch(total); }
    return r;
  };
  return d;
}

// The second route (BUILD-METHOD 4.5 point 3; C5's Routes H P), added 10 Dec 2026 by hb-20261210-1350-verify: with
// LEDGER_ROUTE set (H, P, or pick: H or P by seed through harness/perturb.mjs pickRoute), the frozen S01 walk is handed
// a door that harness/perturb.mjs drives, the driver untold; with it unset the door is the game's own. H's clock is
// the game minute by the monitor channel (LEDGER.G.t), its window S01's afternoon from the oracle's first read to the
// day's lamps on in drizzle (light-weather.json days day_1990-10-15 lamps_on drizzle 18:05, minute 1085), so the
// hour it adds stays by day. A RouteError names the route as not valid for the run and never counts against the game.
export const S01_DAY_END_MIN = 18 * 60 + 5;
export async function routedDoor(g, seed) {
  const route = process.env.LEDGER_ROUTE || null;
  if (!route) return { door: g.door, route: null, applied: () => null };
  const { perturb, pickRoute } = await import(join(REPO, 'harness', 'perturb.mjs'));
  const picked = route === 'pick' ? pickRoute(['H', 'P'], seed) : route;
  const clock = async () => g.page.evaluate(() => window.LEDGER.G.t);
  const plain = {};
  for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') plain[c] = (a) => g.door[c](a);
  const lo = picked === 'H' ? Math.min(await clock(), S01_DAY_END_MIN) : 0;
  const { door, applied } = perturb(plain, { route: picked, clock, window: [lo, S01_DAY_END_MIN] });
  return { door: Object.freeze({ ...door }), route: picked, applied };
}
