// B4 slice 3, the builder's own look probe for the Fight ring (not an oracle): a scene from a fresh launch by its
// driver, then the picture as drawn at the scene's start and in the wind-up of a heavy, saved as JPEG for the look
// pass into OUTDIR (a scratch folder outside the copy: no image in the repository), with the words on screen beside
// each (the prompts the ring offers).
//   node test/builder/b4_ring_look.mjs DIST SEED one|behind OUTDIR
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { openGame } from '../oracles/A1/lib.mjs';
const [dist, seedS, scene, outDir] = process.argv.slice(2);
const seed = Number(seedS);
mkdirSync(outDir, { recursive: true });
const drv = await import(`../drivers/lab-fight/${scene}.mjs`);
const g = await openGame(dist, { seed, log: join(outDir, `b4-ring-${scene}-${seed}.door.jsonl`) });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = [];
async function shot(tag) {
  await sleep(2600); // the stepped clock's picture is drawn once the steps rest; a held fight row rests it up to 1.5 s more (B-250)
  const s = await g.door.screen();
  const file = join(outDir, `b4-ring-${scene}-${seed}-${tag}.jpg`);
  writeFileSync(file, await g.page.screenshot({ type: 'jpeg', quality: 78 }));
  out.push({ tag, file, prompts: s.prompts, panels: (s.panels || []).map((p) => (p.title || '') + ': ' + String(p.text || '').slice(0, 160)), people: (s.people || []).length, nearBlackShare: s.nearBlackShare });
}
try {
  await drv.start(g.door, { seed });
  await g.door.tick({ steps: 30 });
  await shot('start');
  if (scene === 'one') {
    await g.door.press({ device: 'mouse', control: 'MouseMiddle', action: 'tap' });
    await g.door.tick({ steps: 24 });
    await shot('heavy');
  }
} finally {
  await g.close();
}
console.log(JSON.stringify(out, null, 1));
