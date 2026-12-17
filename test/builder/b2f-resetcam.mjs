// B2f builder's probe (not an oracle; B-222, O10): each walking drill by its frozen driver's start; the right stick held
// round (the camera spun) and the left stick back for a while, then the drill's Reset on pad Y, as the playtester's
// "done badly" scripts do. After every logic step it reads the drawn camera's place (window.LEDGER.camera, its world
// matrix) and Frank's, and counts a jump as the playtester does (pt/lib/probe.js: the camera over 1.5 m in one step
// while Frank moved under a metre). Prints, per drill and spin length, the worst camera step at the Reset and in all.
//   node test/builder/b2f-resetcam.mjs DIST [drill,drill] [spinSteps,spinSteps] [still]  (still: the camera spun, Frank not walked)
import { join } from 'node:path';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { openGame, REPO } from '../oracles/A1/lib.mjs';
const dist = process.argv[2];
const only = process.argv[3] ? process.argv[3].split(',') : ['pace', 'rooms', 'turns', 'recentre', 'doors'];
const spins = process.argv[4] ? process.argv[4].split(',').map(Number) : [60, 100, 150];
const still = process.argv[5] === 'still';
const labs = JSON.parse(readFileSync(join(REPO, 'data', 'labs.json'), 'utf8'));
const read = (g) => g.page.evaluate(() => {
  const L = window.LEDGER, c = L.camera;
  c.updateMatrixWorld(true);
  const e = c.matrixWorld.elements, t = L.G.tom;
  return { cx: e[12], cy: e[13], cz: e[14], fx: t.x, fy: t.z, space: t.space };
});
const out = [];
for (const d of labs.drills.filter((x) => only.includes(x.file))) {
  for (const spin of spins) {
    const g = await openGame(dist, { seed: 1990, log: '/dev/null' });
    const rec = { drill: d.file, spin, still };
    try {
      const mod = await import(pathToFileURL(join(REPO, 'test', 'drivers', 'lab-walking', `${d.file}.mjs`)).href);
      await mod.start(g.door, { seed: 1990 });
      await g.door.tick({ steps: 60 });
      let last = await read(g), worst = 0, worstAtReset = 0, jumps = 0;
      const step = async (atReset) => {
        await g.door.tick({ steps: 1 });
        const n = await read(g);
        const cm = Math.hypot(n.cx - last.cx, n.cy - last.cy, n.cz - last.cz), fm = Math.hypot(n.fx - last.fx, n.fy - last.fy);
        if (fm < 1) { worst = Math.max(worst, cm); if (atReset) worstAtReset = Math.max(worstAtReset, cm); if (cm > 1.5) jumps++; }
        last = n;
        return n;
      };
      if (!still) await g.door.press({ device: 'pad', control: 'PadStickL', action: 'down', stick: { x: 0, y: -1 } });
      await g.door.press({ device: 'pad', control: 'PadStickR', action: 'down', stick: { x: 1, y: 0 } });
      for (let i = 0; i < spin; i++) await step(false);
      const before = last;
      await g.door.press({ device: 'pad', control: 'PadStickL', action: 'up' });
      await g.door.press({ device: 'pad', control: 'PadStickR', action: 'up' });
      await g.door.press({ device: 'pad', control: 'PadY', action: 'down' });
      for (let i = 0; i < 3; i++) await step(true);
      await g.door.press({ device: 'pad', control: 'PadY', action: 'up' });
      for (let i = 0; i < 57; i++) await step(true);
      const after = last;
      Object.assign(rec, { movedByReset: +Math.hypot(after.fx - before.fx, after.fy - before.fy).toFixed(2), space: after.space, worstAtReset: +worstAtReset.toFixed(2), worst: +worst.toFixed(2), jumps, pageErrors: g.errors.length });
    } catch (e) { rec.error = String(e && e.message || e).slice(0, 200); } finally { await g.close(); }
    console.log(JSON.stringify(rec));
    out.push(rec);
  }
}
process.exit(out.some((r) => r.error || r.jumps) ? 1 : 0);
