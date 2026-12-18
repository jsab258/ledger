// B2f builder's probe (not an oracle): from the walking lab's Pace drill start, Frank walked by keys to a door
// (default d_quay_2, the snooker hall's) and in with E; the picture 30, 90 and 150 steps inside, read as the
// harness reads one (near-black share, mean luma), with a PNG kept for looking at (O8's entry halls).
//   node test/builder/b2f-hall.mjs DIST [doorX doorY] [outPng]
import { join } from 'node:path';
import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { openGame, REPO } from '../oracles/A1/lib.mjs';
const dist = process.argv[2], DX = Number(process.argv[3] || 23.0), DY = Number(process.argv[4] || 6.625), OUT = process.argv[5] || null;
const { THRESHOLDS } = await import(pathToFileURL(join(REPO, 'harness', 'keyframes.mjs')).href);
const g = await openGame(dist, { seed: 1990, log: '/dev/null' });
const key = (control, action) => g.door.press({ device: 'keyboard', control, action });
async function pixels(page, file) {
  const png = await page.screenshot({ type: 'png' });
  if (file) writeFileSync(file, png);
  return page.evaluate(async ([b64, black]) => {
    const img = await createImageBitmap(await (await fetch('data:image/png;base64,' + b64)).blob());
    const c = new OffscreenCanvas(img.width, img.height), x = c.getContext('2d'); x.drawImage(img, 0, 0);
    const d = x.getImageData(0, 0, img.width, img.height).data; let dark = 0, sum = 0; const n = d.length / 4;
    for (let i = 0; i < d.length; i += 4) { sum += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; if (Math.max(d[i], d[i + 1], d[i + 2]) <= black) dark++; }
    return { nearBlack: +(dark / n).toFixed(3), lumaMean: +(sum / n).toFixed(1) };
  }, [png.toString('base64'), THRESHOLDS.black_level]);
}
try {
  const mod = await import(pathToFileURL(join(REPO, 'test', 'drivers', 'lab-walking', 'pace.mjs')).href);
  const watched = {}; for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') watched[c] = (a) => g.door[c](a);
  await mod.start(Object.freeze(watched), { seed: 1990 });
  const held = new Set(); const hold = async (k, on) => { if (on && !held.has(k)) { held.add(k); await key(k, 'down'); } if (!on && held.has(k)) { held.delete(k); await key(k, 'up'); } };
  let inside = false;
  for (let i = 0; i < 160 && !inside; i++) {
    const s = await g.page.evaluate(() => { const L = window.LEDGER, t = L.G.tom, d = new L.THREE.Vector3(); L.camera.getWorldDirection(d); return { x: t.x, y: t.z, space: t.space, cx: d.x, cy: -d.z }; });
    if (s.space !== 'street') { inside = s.space; break; }
    const dx = DX - s.x, dy = DY - s.y, dist = Math.hypot(dx, dy);
    // the target in the camera's frame: forward (cx, cy), right (cy, -cx)
    const l = Math.hypot(s.cx, s.cy) || 1, fx = s.cx / l, fy = s.cy / l, f = (dx * fx + dy * fy) / (dist || 1), r = (dx * fy - dy * fx) / (dist || 1);
    await hold('KeyW', f > 0.3); await hold('KeyS', f < -0.3); await hold('KeyD', r > 0.3); await hold('KeyA', r < -0.3);
    if (dist < 1.6) { for (const k of [...held]) await hold(k, false); await key('KeyE', 'tap'); }
    await g.door.tick({ steps: 15 });
  }
  for (const k of [...held]) await hold(k, false);
  console.log('inside', inside);
  for (const n of [30, 60, 60]) { await g.door.tick({ steps: n }); console.log('steps', n, JSON.stringify(await pixels(g.page, OUT && n === 30 ? OUT : null))); }
  await hold('KeyW', true); await g.door.tick({ steps: 60 }); await hold('KeyW', false); await g.door.tick({ steps: 30 });
  console.log('walked in', JSON.stringify(await pixels(g.page, OUT ? OUT.replace('.png', '-in.png') : null)));
} finally { await g.close(); }
