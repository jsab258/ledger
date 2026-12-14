// J14's oracle plumbing: the A1 oracles' own open and report, with what a screen-fit check needs (rects read
// from the drawn page, the title opened without a launch). Written for job J14; read-only to the builder.
// Source: lane/FINDINGS-DRAFT.md on origin/flash-lane/J10, faults F1, F2, F3 and F5 (build 24b1aa03c480).
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { openGame as a1Open, distOf, report, guarded } from '../A1/lib.mjs';
export { distOf, report, guarded };
export const HERE = new URL('.', import.meta.url).pathname;

// Opens DIST at a given window. launch false leaves the title up (F1, F3's title, F5); true launches the seed.
export async function openGame(dist, { seed = 1990, width = 1280, height = 720, launch = true, tag = 'j14' } = {}) {
  return a1Open(dist, { seed, width, height, launch, log: join(tmpdir(), `${tag}-${seed}-${width}x${height}.jsonl`) });
}

// J16b: records, for each page-key press, whether the game called preventDefault on it. The listener is added
// after the game's own (both on window, bubble), so it runs after it and reads what the game did. Used to tell
// "the control kept the key" from "the panel took it and the control happened to look unchanged".
export async function installKeyProbe(page) {
  await page.evaluate(() => {
    window.__j16bKeys = [];
    addEventListener('keydown', (e) => {
      if (!['PageUp', 'PageDown', 'Home', 'End'].includes(e.code)) return;
      setTimeout(() => window.__j16bKeys.push({ code: e.code, prevented: !!e.defaultPrevented }), 0);
    });
  });
}
export const lastKey = (page) =>
  page.evaluate(() => (window.__j16bKeys && window.__j16bKeys.length ? window.__j16bKeys[window.__j16bKeys.length - 1] : null));

// The rectangle of an element in the window, or null.
export const rect = (page, selector) =>
  page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const b = el.getBoundingClientRect();
    return { top: +b.top.toFixed(1), bottom: +b.bottom.toFixed(1), left: +b.left.toFixed(1), right: +b.right.toFixed(1), width: +b.width.toFixed(1), height: +b.height.toFixed(1) };
  }, selector);

export const insideWindow = (r, w, h) => !!r && r.top >= -0.5 && r.left >= -0.5 && r.bottom <= h + 0.5 && r.right <= w + 0.5;
export const overlaps = (a, b) => !!a && !!b && a.bottom > b.top && a.top < b.bottom;
