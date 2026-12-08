// A1-O11 The page starts the game by itself on load, with no door call.
// Added by the verifier hb-20261208-1443-verify (the A1 oracle hardening, harness_due before A2, advisor amendment
// of 8 Dec 12:26): a shadow build passed O1 to O8 while nothing launched on page load (every oracle calls
// door.launch first, so a page that only ever starts when a driver asks was never caught).
// Source: STAGE-1-PROMPT heading 5, A1 Builds (the start: a player opens the page and the game runs; 9.13.3: the
// door is a test door beside the game, not its way in); blueprint 8.11.1's budget row "page open to title 5 s"
// (judged on his PC; on the cloud machine the time is recorded, not judged, since software drawing there runs
// near one frame a second); the door module's own rule that a player's launch (no door) takes the machine's seed
// in the shell (src/door.js playersSeed, as built at A1 green).
// Expected, for each of two openings (no seed is given: the page is a player's), with no door call at all:
//   - within 120 real seconds of the page opening, the title is drawn: a visible button reading "New game";
//   - the frames step the game by themselves: frames.js counts at least 1 logic step and at least 3 frames after
//     the step function appears, and no door call was made before the first step (frames.js counts door calls);
//   - the picture is drawn: a screenshot of the page is not one flat colour (at least 2 % of its sample points
//     differ from the first by more than 24 levels);
//   - no page error.
// Planted faults it must fail (seen on scratch builds of the real game outside the repository at this commit):
// a page whose boot waits for door.launch; a frame loop that is never started on load.
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { distOf, openGame, guarded, report } from './lib.mjs';
import { LOGS } from './common-logs.mjs';
const here = dirname(fileURLToPath(import.meta.url));
const SOURCE = 'STAGE-1-PROMPT 5 A1 Builds (the start; 9.13.3 the door beside the game); blueprint 8.11.1 "page open to title 5 s" (recorded here, judged on his PC); A1 oracle hardening (advisor, 8 Dec)';
const TITLE_MS = 120000, OPENINGS = 2;
// the share of sample points that differ from the first by more than 24 levels, decoded in a blank page of its own
async function flat(context, png) {
  const p = await context.newPage();
  try {
    return await p.evaluate(async (b64) => {
      const img = new Image();
      await new Promise((ok, no) => { img.onload = ok; img.onerror = no; img.src = 'data:image/png;base64,' + b64; });
      const c = document.createElement('canvas'); c.width = 320; c.height = 180;
      const g = c.getContext('2d'); g.drawImage(img, 0, 0, 320, 180);
      const d = g.getImageData(0, 0, 320, 180).data;
      let differ = 0, seen = 0;
      for (let i = 0; i < d.length; i += 4 * 7) { seen++; if (Math.max(Math.abs(d[i] - d[0]), Math.abs(d[i + 1] - d[1]), Math.abs(d[i + 2] - d[2])) > 24) differ++; }
      return differ / seen;
    }, png.toString('base64'));
  } finally { await p.close(); }
}
await guarded('A1-O11 launch on load', SOURCE, async () => {
  const dist = distOf(process.argv);
  const per = [];
  for (let k = 1; k <= OPENINGS; k++) {
    const g = await openGame(dist, { launch: false, log: join(LOGS, `o11-${k}.jsonl`), extra: [join(here, 'frames.js')] });
    try {
      const r = { opening: k };
      const t0 = g.openedAt;
      const button = g.page.getByRole('button', { name: /^\s*New game\s*$/i }).first();
      let titleMs = null;
      while (Date.now() - t0 < TITLE_MS) {
        if (await button.isVisible().catch(() => false)) { titleMs = Date.now() - t0; break; }
        await g.page.waitForTimeout(250);
      }
      r.titleMs = titleMs;
      // give the frames a moment past the title so the count is of the page running, not of its first frame
      const s0 = Date.now();
      let F = null;
      while (Date.now() - s0 < 30000) {
        F = await g.page.evaluate(() => { const f = window.__a1Frames; return f ? { steps: f.steps, frames: f.counts.length, wrapped: f.wrapped, doorCalls: f.doorCalls, firstStepAt: f.firstStepAt, firstDoorAt: f.firstDoorAt } : null; });
        if (F && F.steps >= 1 && F.frames >= 3) break;
        await g.page.waitForTimeout(250);
      }
      r.frames = F;
      const shot = await g.page.screenshot({ type: 'png' });
      r.differShare = await flat(g.page.context(), shot);
      r.pageErrors = g.errors.length;
      r.pass = titleMs !== null && !!F && F.wrapped && F.steps >= 1 && F.frames >= 3 && F.doorCalls === 0 &&
        (F.firstDoorAt === null || (F.firstStepAt !== null && F.firstStepAt < F.firstDoorAt)) &&
        r.differShare !== null && r.differShare >= 0.02 && g.errors.length === 0;
      per.push(r);
    } finally { await g.close(); }
  }
  report('A1-O11 launch on load', SOURCE, per.every((r) => r.pass), per);
});
