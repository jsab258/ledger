// C5's sixteen blind-comparison frames (job J06a). O6's six views a seed (the five A4a stands and the game's own
// camera) and two street-to-shop frames a seed (at Mickey's door, the prompt to go in; inside the office once the
// eye has settled). One full-size PNG each, 1600 by 900, as the page draws it; Pillow turns them into the lane's
// JPEGs. The way in is A4a's (New game, the ferry shot ended, control); the walk is A6's frozen S01 driver.
//   node test/builder/c5_frames.mjs DIST OUTDIR [--seeds 1990,20261207]
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { openGame, REPO } from '../oracles/A1/lib.mjs';
import { standAt, PLACES, TO_CONTROL_MAX } from '../oracles/A4a/a4alib.mjs';

const args = process.argv.slice(2);
const dist = resolve(args[0]);
const out = resolve(args[1]);
const seeds = args.includes('--seeds')
  ? args[args.indexOf('--seeds') + 1].split(',').map(Number)
  : [1990, 20261207];
const WALK = join(REPO, 'test', 'drivers', 'S01', 'walk.mjs');
const LOGS = join(out, 'logs');
mkdirSync(out, { recursive: true });
mkdirSync(LOGS, { recursive: true });

// The page's picture, full size: steps and waits until the drawn frame is neither flat nor near black (the
// rubric's screens: luma spread 6 in 0 to 255, near black under 0.9), up to fourteen tries; the last PNG is
// written to FILE either way.
async function picture(page, door, file) {
  let png = null, px = null;
  for (let i = 0; i < 14; i++) {
    await door.tick({ steps: 2 });
    await page.waitForTimeout(200);
    png = await page.screenshot({ type: 'png' });
    px = await page.evaluate(async (b64) => {
      const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
      const bmp = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
      const c = new OffscreenCanvas(160, 90), x = c.getContext('2d');
      x.drawImage(bmp, 0, 0, 160, 90);
      const d = x.getImageData(0, 0, 160, 90).data;
      let dark = 0, sum = 0, sq = 0;
      const n = d.length / 4;
      for (let k = 0; k < d.length; k += 4) {
        if (Math.max(d[k], d[k + 1], d[k + 2]) <= 24) dark++;
        const l = (0.2126 * d[k] + 0.7152 * d[k + 1] + 0.0722 * d[k + 2]) / 255;
        sum += l;
        sq += l * l;
      }
      const m = sum / n;
      return { nearBlack: dark / n, std255: 255 * Math.sqrt(Math.max(0, sq / n - m * m)) };
    }, png.toString('base64'));
    if (px.std255 >= 6 && px.nearBlack < 0.9) break;
    if (i < 13) await page.waitForTimeout(250);
  }
  writeFileSync(file, png);
  return px;
}

const walk = (await import(WALK)).default;

// A4a's way into play, at the blind set's 1600 by 900.
async function openInPlayBig(d, seed, name) {
  const g = await openGame(d, { seed, width: 1600, height: 900, log: join(LOGS, `${name}-${seed}.jsonl`) });
  if (!g.launched || g.launched.ok !== true) throw new Error('launch failed: ' + JSON.stringify(g.launched).slice(0, 300));
  const key = (control) => g.door.press({ device: 'keyboard', control, action: 'tap' });
  await key('Enter');
  await g.door.tick({ steps: 1 });
  await key('Escape');
  let n = 0, c = await g.door.control();
  while (!(c && c.movesFrank) && n < TO_CONTROL_MAX) {
    await g.door.tick({ steps: 1 });
    n++;
    c = await g.door.control();
  }
  if (!(c && c.movesFrank)) throw new Error('no control within ' + TO_CONTROL_MAX + ' ticks of the ferry shot');
  await g.door.tick({ steps: 60 });
  return g;
}

for (const seed of seeds) {
  // O6's six views: the five stands of A4a, then the game's own camera with control back.
  const g = await openInPlayBig(dist, seed, 'c5f');
  try {
    const [first, ...rest] = PLACES.stands;
    await standAt(g, first);
    await picture(g.page, g.door, join(out, `o6-${seed}-01.png`));
    let n = 2;
    for (const s of rest) {
      await standAt(g, s);
      await picture(g.page, g.door, join(out, `o6-${seed}-${String(n).padStart(2, '0')}.png`));
      n++;
    }
    await g.page.evaluate(() => window.__ledgerReads.view(null));
    await g.door.tick({ steps: 2 });
    await picture(g.page, g.door, join(out, `o6-${seed}-06.png`));
  } finally {
    await g.close();
  }
  // Street to shop: the frozen walk to Mickey's door, the frame with the prompt to go in, then inside the office.
  const h = await openGame(dist, { seed, width: 1600, height: 900, log: join(LOGS, `walk-${seed}.jsonl`) });
  try {
    if (!h.launched || h.launched.ok !== true) throw new Error('launch failed');
    await walk(h.door, { seed });
    await picture(h.page, h.door, join(out, `street-to-shop-${seed}-02.png`));
    await h.door.press({ device: 'keyboard', control: 'KeyE', action: 'tap' });
    let flip = -1;
    for (let i = 0; i < 240; i++) {
      await h.door.tick({ steps: 1 });
      const st = await h.page.evaluate(() => (window.LEDGER && window.LEDGER.look ? window.LEDGER.look() : null));
      if (st && st.indoor) {
        flip = i;
        break;
      }
    }
    if (flip < 0) throw new Error(`${seed}: never indoors after the use key`);
    // ten seconds of step time: the eye has settled (three time constants is 4.5 s)
    await h.door.tick({ steps: 600 });
    await picture(h.page, h.door, join(out, `street-to-shop-${seed}-03.png`));
  } finally {
    await h.close();
  }
}
console.log('frames written to ' + out);
