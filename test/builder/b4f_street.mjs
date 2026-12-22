// B4f Finish 3 on the story's own streets (a builder's check, no oracle): node test/builder/b4f_street.mjs DIST [SEED]
// From New game's landing: the tester's own sweep (harness/playtest/lib/probe.js walkThrough) over all the ground the
// story's walk reaches, each thing it finds measured again from the highest ground drawn under it, which is what a player
// sees (the sweep takes the highest ground under each point of the thing, so a part sunk in the road counts from hidden
// ground below), and how many of the street's doors he can still walk up to. No picture is drawn: it takes a minute.
import { readFileSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { openGame, REPO } from '../oracles/A1/lib.mjs';

const [, , dist, seed = '1990'] = process.argv;
const tmp = mkdtempSync(join(tmpdir(), 'b4f-street-')), blank = join(tmp, 'nodraw.js');
writeFileSync(blank, `for (const C of [window.WebGLRenderingContext, window.WebGL2RenderingContext]) if (C) for (const m of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced', 'drawRangeElements', 'clear', 'blitFramebuffer', 'generateMipmap']) if (typeof C.prototype[m] === 'function') C.prototype[m] = function () {};`);
const g = await openGame(dist, { seed: Number(seed), log: join(tmp, 'street.jsonl'), extra: [blank, join(REPO, 'harness/playtest/lib/probe.js')] }), d = g.door;
await d.press({ device: 'keyboard', control: 'Enter', action: 'tap' });
for (let n = 0; n < 1500; n++) {
  const c = await d.control();
  if (c && c.movesFrank) break;
  await d.tick({ steps: 20 });
}
const doors = JSON.parse(readFileSync(join(REPO, 'harness/whitelist.json'), 'utf8')).doors.map((o) => [o.id, o.x, o.y]);
const r = await g.page.evaluate((doors) => {
  const L = window.LEDGER, P = window.__pt, T = L.THREE, t = L.G.tom, B = { x0: -20, y0: -28, x1: 188, y1: 82 };
  // the ground he can walk to, a fifth of a metre at a time
  const st = 0.2, W = Math.round((B.x1 - B.x0) / st) + 1, H = Math.round((B.y1 - B.y0) / st) + 1, seen = new Uint8Array(W * H), q = [[Math.round((t.x - B.x0) / st), Math.round((t.z - B.y0) / st)]];
  let n = 0;
  seen[q[0][1] * W + q[0][0]] = 1;
  while (q.length) {
    const [i, j] = q.pop();
    n++;
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const I = i + a, J = j + b;
      if (I < 0 || J < 0 || I >= W || J >= H || seen[J * W + I] || !L.standable(B.x0 + I * st, B.y0 + J * st)) continue;
      seen[J * W + I] = 1;
      q.push([I, J]);
    }
  }
  const near = (x, y) => { for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) { const I = Math.round((x - B.x0) / st) + i, J = Math.round((y - B.y0) / st) + j; if (I >= 0 && J >= 0 && I < W && J < H && seen[J * W + I] && Math.hypot(i, j) * st <= 1.2) return true; } return false; };
  const here = doors.filter(([, x, y]) => x > B.x0 && x < B.x1 && y > B.y0 && y < B.y1), v = new T.Vector3();
  // each hole's own height over the ground a player sees: its faces' corners and middles inside the hole's box
  const holes = P.walkThrough(B.x0, B.y0, B.x1, B.y1).map((h) => {
    let over = -9;
    L.scene.traverse((o) => {
      if (!o.isMesh || (o.name || '') !== h.name || !o.geometry.attributes.position) return;
      const p = o.geometry.attributes.position;
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld);
        const x = v.x, y = -v.z;
        if (Math.abs(x - h.x) > h.w / 2 + 0.1 || Math.abs(y - h.y) > h.d / 2 + 0.1 || !L.standable(x, y)) continue;
        const u = P.groundUnder(x, y);
        if (u !== null && v.y - u < 2.5) over = Math.max(over, v.y - u);
      }
    });
    return { at: [+h.x.toFixed(1), +h.y.toFixed(1)], what: h.name, sweepSaysM: +h.h.toFixed(2), overTheGroundSeenM: +over.toFixed(2) };
  });
  return { squareMetresReached: Math.round(n * st * st), doors: here.length, doorsReached: here.filter(([, x, y]) => near(x, y)).length, holes };
}, doors);
// 0.35 m or taller by the Finish; a thing wholly over a man's head (data/labs.json standing.to_m) is walked under
const R = JSON.parse(readFileSync(join(REPO, 'data/labs.json'), 'utf8')).settings.standing, bad = r.holes.filter((h) => h.overTheGroundSeenM >= 0.35 && h.overTheGroundSeenM <= R.to_m);
console.log(JSON.stringify({ check: 'b4f street', pass: bad.length === 0 && r.doorsReached > 0 && g.errors.length === 0, seed: Number(seed), ...r, errors: g.errors.slice(0, 3) }, null, 1));
await g.close();
process.exit(bad.length ? 1 : 0);
