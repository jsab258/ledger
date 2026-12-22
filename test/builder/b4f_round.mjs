// B4f Finish 3, how he goes round a small thing (a builder's check, no oracle): node test/builder/b4f_round.mjs DIST [SEED]
// 1 He is set down (state set, not played) 1.6 m from each post, bollard, bin, box and bench of the story's street, on four
//   sides, and W alone is held for five seconds: he may be stopped (by the water, a wall, a cluster three metres wide) but
//   never trembles on the spot, his body turning to and fro.
// 2 Saved half-way round (the crates by the bollard at 137.5, -7) and put back, he walks the same steps again: the hand he
//   keeps to is in the save.
// No picture is drawn: it takes about a minute.
import { readFileSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { openGame, REPO } from '../oracles/A1/lib.mjs';

const [, , dist, seed = '1990'] = process.argv, SHAKES = 20, TURN = 0.05;
const tmp = mkdtempSync(join(tmpdir(), 'b4f-round-')), blank = join(tmp, 'nodraw.js');
writeFileSync(blank, `for (const C of [window.WebGLRenderingContext, window.WebGL2RenderingContext]) if (C) for (const m of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced', 'drawRangeElements', 'clear', 'blitFramebuffer', 'generateMipmap']) if (typeof C.prototype[m] === 'function') C.prototype[m] = function () {};`);
const g = await openGame(dist, { seed: Number(seed), log: join(tmp, 'round.jsonl'), extra: [blank] }), d = g.door;
const W = (action) => d.press({ device: 'keyboard', control: 'KeyW', action });
await d.press({ device: 'keyboard', control: 'Enter', action: 'tap' });
for (let n = 0; n < 1500; n++) {
  const c = await d.control();
  if (c && c.movesFrank) break;
  await d.tick({ steps: 20 });
}
await g.page.evaluate(() => {
  const L = window.LEDGER, s = L.step;
  window.__track = [];
  L.step = function () { const r = s.apply(this, arguments), t = L.G.tom; window.__track.push([t.x, t.z, t.ang]); return r; };
});
const put = (x, y, a) => g.page.evaluate(([x, y, a]) => {
  const L = window.LEDGER, t = L.G.tom, sn = Math.sin(a), cs = Math.cos(a);
  for (let k = 0; k < 4; k++) if (!L.standable(x + sn * 0.1 * k, y + cs * 0.1 * k)) return false;
  t.x = x; t.z = y; t.ang = a; L.cam.yaw = a; L.cam.idle = 0; window.__track = [];
  return true;
}, [x, y, a]);
const track = () => g.page.evaluate(() => window.__track);
const wrap = (v) => ((v + 5 * Math.PI) % (2 * Math.PI)) - Math.PI;
const M = JSON.parse(readFileSync(join(REPO, 'data/map.json'), 'utf8')), on = (q) => q.x > -18 && q.x < 186 && q.y > -28 && q.y < 80;
const things = [...M.bollards.map((q) => ({ ...q, r: 0.2, kind: 'bollard' })), ...M.lamp_columns.map((q) => ({ ...q, r: 0.11, kind: 'lamp' })), ...M.phone_boxes.map((q) => ({ ...q, r: 0.49, kind: 'phone box' })), ...M.street_furniture.map((q) => ({ ...q, r: q.kind === 'bench' ? 0.8 : 0.27 }))].filter(on);
let tried = 0, past = 0;
const trembles = [];
for (const q of things) for (const a of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) {
  const sn = Math.sin(a), cs = Math.cos(a), back = q.r + 1.6;
  if (!(await put(q.x - sn * back + cs * 0.07, q.y - cs * back + sn * 0.07, a))) continue;
  await W('down');
  await d.tick({ steps: 300 });
  await W('up');
  const t = await track();
  await d.tick({ steps: 12 });
  let turns = 0;
  for (let i = 2; i < t.length; i++) { const u = wrap(t[i - 1][2] - t[i - 2][2]), v = wrap(t[i][2] - t[i - 1][2]); if (u * v < 0 && Math.min(Math.abs(u), Math.abs(v)) > TURN) turns++; }
  tried++;
  if ((t[299][0] - t[0][0]) * sn + (t[299][1] - t[0][1]) * cs > back + q.r) past++;
  if (turns > SHAKES) trembles.push({ kind: q.kind, at: [q.x, q.y], heading: +a.toFixed(2), turns });
}
// 2 the reload, half-way round
await put(139.3, -7.095, -Math.PI / 2);
await W('down');
await d.tick({ steps: 27 });
const hand = await g.page.evaluate(() => { const v = window.LEDGER.G.hooks.viewState && window.LEDGER.G.hooks.viewState(); return (v && v.feel.side) || 0; });
await d.save({ name: 'round-mid' });
await g.page.evaluate(() => { window.__track = []; });
await d.tick({ steps: 120 });
const one = await track();
const back = await d.restore({ name: 'round-mid' });
await g.page.evaluate(() => { window.__track = []; });
await d.tick({ steps: 120 });
const two = await track();
await W('up');
const apart = Math.max(...one.map((p, i) => (two[i] ? Math.hypot(p[0] - two[i][0], p[1] - two[i][1], p[2] - two[i][2]) : 9)));
const pass = trembles.length === 0 && back && back.ok === true && hand !== 0 && apart < 1e-9 && g.errors.length === 0;
console.log(JSON.stringify({ check: 'b4f round', pass, seed: Number(seed), tried, past, trembles, reload: { handKept: hand, ok: !!(back && back.ok), steps: one.length, furthestApart: apart }, errors: g.errors.slice(0, 3) }, null, 1));
await g.close();
process.exit(pass ? 0 : 1);
