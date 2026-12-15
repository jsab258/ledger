// C5b finding 1 (review 9, hb-20261215-1512-review): the picture is drawn anew when control comes back after New game.
// Source: build/REVIEWS/review-9.json finding 1 ("On the stepped clock the picture is not redrawn when control comes
// back after New game ... the start frame, taken two steps after control() first says movesFrank, still shows the
// title's backdrop street ... neither Frank nor the landing is drawn ... Rubric fail: action matching state");
// harness/keyframe-rubric.json action_matches_state; S01 Must happen (Tom under control on the landing).
// Written by the verifier checking LOOK-1, 15 Dec 2026, as verify.md's "A finding" asks: red on stage-1-build's head.
// Expected, each seed, on the stepped clock, reached as A4a's openInPlay reaches play (New game by Enter, one tick, the
// ferry shot ended by Escape, single ticks until control() says movesFrank), read at two moments: at once (no step and
// no wait after control() first says movesFrank) and two steps after it (review 9's start frame):
//   - the renderer has drawn the world at least once since control was handed back (the harness's camera() frame
//     count for the world scene, read just before Enter, has moved on), so the picture on the screen was drawn in
//     play, not left from the title;
//   - no page error.
// Enter is pressed just after a frame of the title is drawn (below). Each read waits two of the page's animation
// frames first (the game presents its steps on the next one), and no
// more: the stepped clock otherwise draws by the machine's clock after a rest (data/tune.json
// tech.stepped_clock_draw_gap_ms 250, idle 800), so a longer wait could let a resting frame hide the fault. Because
// that rest makes the fault depend on when the last frame ended, each seed is played TRIALS times and every trial
// must pass. The title's picture and both reads are kept as PNGs when C5B_F1_PICS names a folder, with each read's
// luma difference from the title's picture logged (not judged).
// The camera is the harness's own read (harness/reads/reads.js camera()); Frank is the monitor
// channel's (test/oracles/A4/a4lib.mjs frankOf).
import { openGame } from '../A1/lib.mjs';
import { distOf, SEEDS, guarded, report } from '../A4a/a4alib.mjs';
import { frankOf } from '../A4/a4lib.mjs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const NAME = 'C5b-F1 the picture is drawn anew at control after New game';
const SOURCE = 'build/REVIEWS/review-9.json finding 1 (C5b); keyframe rubric action_matches_state; S01 Must happen';
const TO_CONTROL_MAX = 2400, TRIALS = 3;
const LOGS = process.env.C5B_LOG_DIR || join(tmpdir(), 'ledger-oracles-C5b');

async function shot(g) {
  const png = await g.page.screenshot({ type: 'png' });
  return png.toString('base64');
}
async function lumaDiff(page, a, b) {
  return page.evaluate(async ([a, b]) => {
    const load = async (s) => {
      const bytes = Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
      const bmp = await createImageBitmap(new Blob([bytes]));
      const cv = new OffscreenCanvas(320, 180), cx = cv.getContext('2d'); cx.drawImage(bmp, 0, 0, 320, 180);
      return cx.getImageData(0, 0, 320, 180).data;
    };
    const p = await load(a), q = await load(b);
    let s = 0; const n = p.length / 4;
    for (let i = 0; i < p.length; i += 4) {
      const la = 0.2126 * p[i] + 0.7152 * p[i + 1] + 0.0722 * p[i + 2], lb = 0.2126 * q[i] + 0.7152 * q[i + 1] + 0.0722 * q[i + 2];
      s += Math.abs(la - lb);
    }
    return +(s / n / 255).toFixed(4);
  }, [a, b]);
}
const twoFrames = (page) => page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(true)))));
async function readAt(g, title, frame0) {
  await twoFrames(g.page);
  const cam = await g.page.evaluate(() => window.__ledgerReads.camera());
  const f = await frankOf(g);
  const pic = await shot(g);
  const diff = await lumaDiff(g.page, title, pic);
  const dist = cam && cam.ok ? Math.hypot(cam.x - f.x, cam.y - f.y) : null;
  return { camera: cam && cam.ok ? { x: cam.x, y: cam.y, z: cam.z, frame: cam.frame } : cam, frank: { x: +f.x.toFixed(2), y: +f.y.toFixed(2) }, cameraToFrankM: dist === null ? null : +dist.toFixed(2), worldFrameBeforeEnter: frame0, drawnSinceControl: !!(cam && cam.ok && cam.frame > frame0), diffFromTitle: diff, pass: !!(cam && cam.ok && cam.frame > frame0), pic };
}

await guarded(NAME, SOURCE, async () => {
  const dist = distOf(process.argv);
  const per = [];
  for (const seed of SEEDS) for (let trial = 1; trial <= TRIALS; trial++) {
    const g = await openGame(dist, { seed, log: join(LOGS, `f1-${seed}-${trial}.jsonl`) });
    try {
      if (!g.launched || g.launched.ok !== true) throw new Error('launch failed');
      await g.door.tick({ steps: 2 });
      await g.page.waitForTimeout(300);
      const title = await shot(g);
      const key = (control) => g.door.press({ device: 'keyboard', control, action: 'tap' });
      // Enter, one tick and Escape are pressed the moment a frame of the title has been drawn (the world scene's frame
      // count moves), as a player who skips the ferry shot at once does, so control comes inside the rest that follows
      // a drawn frame on every machine, fast or slow: the fault, the title's picture left on the screen at control,
      // then shows whatever the machine's clock (review 9 saw it so).
      const fr = async () => { const c = await g.page.evaluate(() => window.__ledgerReads.camera()); return c && c.ok ? c.frame : -1; };
      const fStart = await fr(); let synced = false;
      for (let w = 0; w < 200 && !synced; w++) { await g.page.waitForTimeout(50); synced = (await fr()) !== fStart; }
      const frame0 = await fr(); // the title's last drawn frame before the keys that hand control over
      await key('Enter');
      await g.door.tick({ steps: 1 });
      await key('Escape');
      let n = 0, c = await g.door.control();
      while (!(c && c.movesFrank) && n < TO_CONTROL_MAX) { await g.door.tick({ steps: 1 }); n++; c = await g.door.control(); }
      if (!(c && c.movesFrank)) { per.push({ seed, trial, pass: false, why: `no control within ${TO_CONTROL_MAX} ticks` }); continue; }
      const atOnce = await readAt(g, title, frame0);
      await g.door.tick({ steps: 2 });
      const twoSteps = await readAt(g, title, frame0);
      if (process.env.C5B_F1_PICS) {
        const { writeFileSync, mkdirSync } = await import('node:fs');
        mkdirSync(process.env.C5B_F1_PICS, { recursive: true });
        writeFileSync(join(process.env.C5B_F1_PICS, `f1-${seed}-${trial}-title.png`), Buffer.from(title, 'base64'));
        writeFileSync(join(process.env.C5B_F1_PICS, `f1-${seed}-${trial}-at-once.png`), Buffer.from(atOnce.pic, 'base64'));
        writeFileSync(join(process.env.C5B_F1_PICS, `f1-${seed}-${trial}-two-steps.png`), Buffer.from(twoSteps.pic, 'base64'));
      }
      delete atOnce.pic; delete twoSteps.pic;
      per.push({ seed, trial, synced, toControl: n, atOnce, twoSteps, pageErrors: g.errors.length, pass: atOnce.pass && twoSteps.pass && g.errors.length === 0 });
    } finally { await g.close(); }
  }
  report(NAME, SOURCE, per.every((r) => r.pass), { trials: TRIALS, per });
});
