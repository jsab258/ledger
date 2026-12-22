#!/usr/bin/env node
// The proof that the film runs at true speed (PLAYER-1 point 1). The same walk three ways, Frank's two foot bones read
// from the drawn figure every 12th logic step over two seconds:
//   drawn  every third step's frame drawn, as a player at 20 pictures a second would see it (the reference)
//   film   the same frames run, only every 12th step's drawn (what player.mjs and film.mjs do)
//   old    a frame only at every 12th step (what they did before): the planted fault, which must fail
//   node harness/playtest/truespeed.test.mjs DIST SRC     exit 0: film within 1 cm of drawn, old more than 10 cm off
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Session, serve, openBrowser } from './lib/session.mjs';
import { loadData, solids } from './lib/edges.mjs';
import { enterDrill } from './lib/checklist.mjs';
const [dist, src] = process.argv.slice(2), N = 120;
const { MAP } = loadData(src), sv = await serve(dist), logs = mkdtempSync(join(tmpdir(), 'ledger-truespeed-'));
const feet = (s) => s.page.evaluate(() => {
  const L = window.LEDGER, G = L.G, v = new L.THREE.Vector3(), all = []; L.scene.updateMatrixWorld(true);
  L.scene.traverse((o) => { if (o.isBone && /foot/i.test(o.name || '')) { v.setFromMatrixPosition(o.matrixWorld); all.push([o.name, v.x, v.y, v.z]); } });
  // Frank's are the two nearest the camera's own look: the walking lab draws him alone in front of it
  const c = L.camera ? L.camera.position : null; if (c) all.sort((a, b) => Math.hypot(a[1] - c.x, a[3] - c.z) - Math.hypot(b[1] - c.x, b[3] - c.z));
  return { frank: [G.tom.x, G.tom.z], feet: all.slice(0, 2).sort((a, b) => (a[0] < b[0] ? -1 : 1)) };
});
async function walk(mode) {
  const b = await openBrowser();
  const s = await Session.open({ browser: b, server: sv, src, seed: 1990, logDir: logs, name: mode, lab: 'walk', solids: solids(MAP), renderEvery: 1e9 });
  try {
    await enterDrill(s, 0, 'pad'); await s.drawNow(true); if (mode !== 'old') await s.filmOn();
    await s.stick('L', 0, 1); const rows = [];
    for (let i = 3; i <= N; i += 3) {
      const at = i % 12 === 0;
      if (mode === 'old') { await s.ticks(3); if (at) await s.drawNow(); } else await s.filmTicks(3, mode === 'drawn' || at);
      if (at) rows.push(await feet(s));
    }
    return rows;
  } finally { await s.close(); await b.close(); }
}
const [drawn, film, old] = await Promise.all(['drawn', 'film', 'old'].map(walk)); await sv.close();
const far = (a, b) => Math.max(...a.flatMap((r, i) => r.feet.map((f, k) => Math.hypot(...[1, 2, 3].map((q) => f[q] - b[i].feet[k][q])))));
const stride = Math.max(...drawn.map((r) => Math.abs(r.feet[0][2] - r.feet[1][2]))), a = far(drawn, film), o = far(drawn, old);
const ok = drawn.every((r) => r.feet.length === 2) && a < 0.01 && o > 0.1;
console.log(JSON.stringify({ ok, filmFromDrawnM: +a.toFixed(4), oldFromDrawnM: +o.toFixed(3), footLiftM: +stride.toFixed(3) }));
process.exit(ok ? 0 : 1);
