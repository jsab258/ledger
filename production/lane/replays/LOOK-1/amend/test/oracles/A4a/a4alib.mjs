// A4a's shared plumbing (STAGE-1-PROMPT heading 4 "Opening"; BUILD-METHOD 4.1 row A4a and 4.12). Written by the
// verifier hb-20261208-2343-verify, opening A4a. Read-only to the builder from "A4a tests red" on.
// Reuses A1's page opener (test/oracles/A1/lib.mjs) and reaches play the way A1-O9 does: New game by Enter, one tick,
// the ferry shot ended by Escape, single ticks until control() says movesFrank. Places and doors are then read by
// the harness's own reads (harness/reads/reads.js view, drawn, doors; amended 9 Dec for A4a), never asked of the door.
import { readFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openGame, REPO } from '../A1/lib.mjs';
export { distOf, SEEDS, guarded, report, REPO } from '../A1/lib.mjs';
const here = dirname(fileURLToPath(import.meta.url));
export const PLACES = JSON.parse(readFileSync(join(here, 's01-places.json'), 'utf8'));
export const MAP = JSON.parse(readFileSync(join(REPO, 'data', 'map.json'), 'utf8'));
export const WHITELIST = JSON.parse(readFileSync(join(REPO, 'harness', 'whitelist.json'), 'utf8'));
export const TO_CONTROL_MAX = 2400;
// Door logs (harness/door_check.py reads them at verification, 4.5 point 5).
export const LOGS = process.env.A4A_LOG_DIR || join(tmpdir(), 'ledger-oracles-A4a');
mkdirSync(LOGS, { recursive: true });

export async function openInPlay(dist, seed, name) {
  const g = await openGame(dist, { seed, log: join(LOGS, `${name}-${seed}.jsonl`) });
  if (!g.launched || g.launched.ok !== true) { await g.close(); throw new Error('launch failed: ' + JSON.stringify(g.launched).slice(0, 300)); }
  const key = (control) => g.door.press({ device: 'keyboard', control, action: 'tap' });
  await key('Enter');
  await g.door.tick({ steps: 1 });
  await key('Escape');
  let n = 0, c = await g.door.control();
  while (!(c && c.movesFrank) && n < TO_CONTROL_MAX) { await g.door.tick({ steps: 1 }); n++; c = await g.door.control(); }
  if (!(c && c.movesFrank)) { await g.close(); throw new Error(`no control within ${TO_CONTROL_MAX} ticks of the ferry shot`); }
  await g.door.tick({ steps: 30 });
  return { ...g, toControl: n };
}

// The fixed camera at a stand, then a few steps so the next drawn frame comes from it.
export async function standAt(g, stand) {
  const v = await g.page.evaluate((s) => window.__ledgerReads.view(s), { eye: stand.eye, look: stand.look, fovDeg: stand.fovDeg || 50 });
  if (!v || v.ok !== true) throw new Error('view refused: ' + JSON.stringify(v).slice(0, 200));
  if (v.attached !== true) throw new Error('the game has not attached its renderer to the harness reads (window.__ledgerReads.attach), so no fixed camera can be placed');
  await g.door.tick({ steps: 2 });
  await g.page.waitForTimeout(150);
  // Amended (proposed) 16 Dec 2026 by the verifier checking LOOK-1 (production/lane/replays/LOOK-1/CHECK.md, ruling 6):
  // on the stepped clock a drawn frame is followed by a rest (data/tune.json tech.stepped_clock_draw_gap_ms 250, idle
  // 800), so on a slow renderer the 150 ms wait can end before any frame is drawn from the stand, and the picture taken
  // is the last one drawn from the game's camera. Seen at C5-O6's and C6-O6's first stand on this cloud's software
  // renderer, on stage-1-build's head (5f6a5d317194) and on LOOK-1 alike. Now the harness's own count of drawn frames
  // (harness/reads/reads.js screen().frame) must move after the view is set, waiting up to STAND_DRAW_MS.
  const STAND_DRAW_MS = 10000;
  const f0 = await g.page.evaluate(() => window.__ledgerReads.screen().frame);
  for (let t = 0; t < STAND_DRAW_MS; t += 100) {
    if ((await g.page.evaluate(() => window.__ledgerReads.screen().frame)) > f0) break;
    await g.page.waitForTimeout(100);
  }
  await g.page.waitForTimeout(150);
  return v;
}
// The page's picture as the browser composites it, measured as harness/keyframes.mjs does (160 by 90, near-black share
// at black_level, luma spread). On the stepped clock the page can composite blank frames between ticks (keyframe-rubric
// count.rule), so up to SHOTS shots SHOT_GAP_MS apart are taken and the first neither flat nor 98% near black kept;
// a picture that stays so through all of them is what the game shows.
export async function picture(page, rubric) {
  const { black_level } = rubric.thresholds, { shots, shot_gap_ms } = rubric.count;
  let px = null, blank = 0;
  for (let i = 0; i < shots; i++) {
    const png = await page.screenshot({ type: 'png' });
    px = await page.evaluate(async ([b64, lvl]) => {
      const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
      const bmp = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
      const c = new OffscreenCanvas(160, 90), x = c.getContext('2d'); x.drawImage(bmp, 0, 0, 160, 90);
      const d = x.getImageData(0, 0, 160, 90).data; let dark = 0, sum = 0, sq = 0; const n = d.length / 4;
      for (let i = 0; i < d.length; i += 4) { if (Math.max(d[i], d[i + 1], d[i + 2]) <= lvl) dark++; const l = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; sum += l; sq += l * l; }
      const m = sum / n; return { nearBlack: +(dark / n).toFixed(4), lumaStd: +Math.sqrt(Math.max(0, sq / n - m * m)).toFixed(2) };
    }, [png.toString('base64'), black_level]);
    if (px.lumaStd >= 0.5 && px.nearBlack < 0.98) break;
    blank++;
    if (i < shots - 1) await page.waitForTimeout(shot_gap_ms);
  }
  return { ...px, blankShots: blank };
}
export const plotById = (id) => MAP.plots.find((p) => p.id === id);
