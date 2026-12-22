#!/usr/bin/env node
// How far Frank's planted foot slides, measured on the drawn figure at true speed (B4f Finish (4): "his planted foot's
// slip is measured first on the harness clock ... and only what the measure shows is mended").
//   node harness/playtest/footslip.mjs DIST SRC [OUT.json]
// The walking lab, straight ahead by the pad, at a light touch, a walk and a run, three seconds each. The game moves its
// people once a frame, a frame every third logic step here, so the feet are read there. A foot is planted while its bone is
// within 3 cm of the lowest it goes in that gait; its slip is how far it travels along the ground in one unbroken plant.
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Session, serve, openBrowser } from './lib/session.mjs';
import { loadData, solids } from './lib/edges.mjs';
import { enterDrill } from './lib/checklist.mjs';
const [dist, src, out] = process.argv.slice(2), { MAP } = loadData(src), sv = await serve(dist), b = await openBrowser();
const s = await Session.open({ browser: b, server: sv, src, seed: 1990, logDir: mkdtempSync(join(tmpdir(), 'ledger-footslip-')), name: 'slip', lab: 'walk', solids: solids(MAP), renderEvery: 1e9 });
await enterDrill(s, 0, 'pad'); await s.drawNow(true); await s.filmOn();
const read = () => s.page.evaluate(() => {
  const L = window.LEDGER, t = L.G.tom, v = new L.THREE.Vector3(), c = L.camera.position, all = []; L.scene.updateMatrixWorld(true);
  L.scene.traverse((o) => { if (o.isBone && /foot/i.test(o.name || '')) { v.setFromMatrixPosition(o.matrixWorld); all.push([o.name, v.x, v.y, v.z]); } });
  all.sort((a, d) => Math.hypot(a[1] - c.x, a[3] - c.z) - Math.hypot(d[1] - c.x, d[3] - c.z));
  return { v: t.v, feet: all.slice(0, 2).sort((a, d) => (a[0] < d[0] ? -1 : 1)) };
});
const rows = [];
for (const [gait, mag, run] of [['slow walk', 0.35, 0], ['walk', 1, 0], ['run', 1, 1]]) {
  await s.stick('L', 0, 0); await s.filmTicks(60, false); if (run) await s.padDown('PadLS'); await s.stick('L', 0, mag); await s.filmTicks(60, false);
  const fr = []; for (let i = 0; i < 60; i++) { await s.filmTicks(3, false); fr.push(await read()); }
  if (run) await s.padUp('PadLS');
  const slips = [];
  for (const k of [0, 1]) {
    const low = Math.min(...fr.map((f) => f.feet[k][2])); let from = null, last = null, n = 0;
    for (const f of [...fr, null]) {
      const p = f && f.feet[k], down = p && p[2] - low < 0.03;
      if (down) { if (!from) { from = p; n = 0; } last = p; n++; }
      else if (from) { if (n >= 2) slips.push({ m: Math.hypot(last[1] - from[1], last[3] - from[3]), s: (n - 1) / 20 }); from = null; }
    }
  }
  const sp = fr.reduce((a, f) => a + f.v, 0) / fr.length, m = slips.map((q) => q.m).sort((a, c) => a - c);
  rows.push({ gait, metresASecond: +sp.toFixed(2), plants: m.length, slipMedianM: m.length ? +m[m.length >> 1].toFixed(3) : null, slipWorstM: m.length ? +m[m.length - 1].toFixed(3) : null, plantedShareOfSpeed: slips.length ? +(slips.reduce((a, q) => a + q.m, 0) / Math.max(1e-6, slips.reduce((a, q) => a + q.s, 0)) / Math.max(0.1, sp)).toFixed(2) : null });
}
console.log(JSON.stringify(rows, null, 1)); if (out) writeFileSync(out, JSON.stringify(rows, null, 1));
await s.close(); await b.close(); await sv.close();
