// C5 builder's probe (5.12.5; not an oracle): close pictures from fixed cameras, for the builder's own eye on worn
// paint, bevels, relief and the foot band. It reaches play as the oracles do (New game, the ferry shot ended,
// control), places the harness's fixed view at each camera in turn and writes the picture as c5lib's shot() does.
// Views are [{ id, eye: [x, y, z], look: [x, y, z] }] in the map's frame (z up); with none given it takes the ones
// this step was looked at from: Mickey's front, a house wall on Quay Street, the kerb by the pillar box, Mickey's
// upper windows from below and the landing's rails. Pictures go to OUT, a folder outside the repository; nothing is
// committed.
//   node test/builder/c5_close_views.mjs DIST OUT ['[{"id":"x","eye":[..],"look":[..]}]']
import { join, resolve } from 'node:path';
import { mkdirSync } from 'node:fs';
import { openInPlay, standAt, shot, REPO } from '../oracles/C5/c5lib.mjs';
if (!process.argv[2] || !process.argv[3]) {
  console.log('usage: node test/builder/c5_close_views.mjs DIST OUT [views as JSON]   (OUT outside the repository)');
  process.exit(2);
}
const dist = resolve(process.argv[2]), out = resolve(process.argv[3]);
if (out === REPO || out.startsWith(REPO + '/')) {
  console.log('OUT must be outside the repository');
  process.exit(2);
}
mkdirSync(out, { recursive: true });
const views = JSON.parse(process.argv[4] || 'null') || [
  { id: 'front-west', eye: [121.0, 8.5, 1.6], look: [125.2, 10.5, 1.4] },
  { id: 'brick-close', eye: [110, 6.5, 1.7], look: [118, 10.5, 1.4] },
  { id: 'kerb', eye: [121.0, 27.0, 3.0], look: [124.0, 31.5, 1.3] },
  { id: 'sills-up', eye: [120.0, 6.5, 3.0], look: [125.2, 10.5, 5.2] },
  { id: 'landing-rails', eye: [13, -4.5, 1.5], look: [16, -8.5, 0.7] },
];
const g = await openInPlay(dist, 1990, 'c5-close');
try {
  const errs = [];
  g.page.on('console', (m) => { if (m.type() === 'error' || /shader|WebGL|GLSL/i.test(m.text())) errs.push(m.text().slice(0, 600)); });
  for (const v of views) {
    await standAt(g, v);
    await g.door.tick({ steps: 4 });
    const r = await shot(g.page, join(out, v.id + '.png'));
    console.log(v.id, JSON.stringify(r));
  }
  const faults = await g.page.evaluate(() => (window.FAULTS || []).length);
  console.log('faults', faults, 'console', JSON.stringify(errs.slice(0, 4)));
} finally { await g.close(); }
