// J26 builder's picture probe (not an oracle): fixed views of Mickey's office counter and its radio sets.
//   node test/builder/j26_look.mjs DIST OUT [--seed N]
// Reaches play as the A4a oracles do, places the harness's fixed camera (window.__ledgerReads.view), and writes
// JPEG pictures into OUT (a folder outside the source tree; lane/frames for the committed before and after).
// On the stepped clock the page can composite blank frames between ticks (keyframe-rubric count.rule), so each
// shot is retried as the A4a oracles' picture() does before the JPEG is written.
import { mkdirSync, statSync, writeFileSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { openInPlay, standAt, picture } from '../oracles/A4a/a4alib.mjs';

const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const dist = resolve(args[0] || ''), out = resolve(args[1] || '');
const seed = Number(argOf('--seed') || 1990);
const RUBRIC = JSON.parse(readFileSync(join(resolve('.'), 'harness', 'keyframe-rubric.json'), 'utf8'));
mkdirSync(out, { recursive: true });
const VIEWS = [
  { id: 'office-counter', note: 'the review frame 6 view: behind the counter looking at the dispatcher desk', eye: [126.45, 10.25, 1.72], look: [128.85, 11.05, 1.04], fovDeg: 50 },
  { id: 'office-radio-close', note: 'the radio sets on the desk close up', eye: [127.05, 10.5, 1.72], look: [128.82, 11.02, 0.98], fovDeg: 46 },
];
const g = await openInPlay(dist, seed, 'j26-look');
try {
  for (const v of VIEWS) {
    await standAt(g, v);
    let m = null;
    for (let n = 0; n < 4; n++) {
      await g.door.tick({ steps: 6 });
      m = await picture(g.page, RUBRIC);
      if (m.lumaStd >= 0.5 && m.nearBlack < 0.98) break;
      await g.page.waitForTimeout(150);
    }
    const file = join(out, `${v.id}.jpg`);
    let buf = null;
    for (let n = 0; n < 40; n++) {
      await g.door.tick({ steps: 6 });
      await g.page.waitForTimeout(60);
      buf = await g.page.screenshot({ type: 'jpeg', quality: 82 });
      if (buf.length > 30000) break; // a blank composite is about 15 KB in these views
    }
    writeFileSync(file, buf);
    const kb = statSync(file).size / 1024;
    console.log(`${v.id}: ${kb.toFixed(0)} KB, near black ${m.nearBlack}, luma spread ${m.lumaStd}, blank shots ${m.blankShots}`);
  }
  console.log('page errors:', g.errors.length ? g.errors.slice(0, 5).join(' | ') : 'none');
} finally {
  await g.close();
}
