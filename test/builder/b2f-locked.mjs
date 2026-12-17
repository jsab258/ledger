// B2f builder's probe (not an oracle; B-221): from the walking lab's Pace drill start, Frank walked by keys to each
// door given (default the snooker hall's d_quay_2 and Regent House's d_quay_3) and E pressed there, as the playtester
// does; prints the prompts shown at the door, his space after the press, what the screen says and the picture's
// near-black share and mean luma (the harness's reading), so a door onto a plot with no built inside is seen to stay
// shut and say so.
//   node test/builder/b2f-locked.mjs DIST [x,y ...] [outPng]
import { join } from 'node:path';
import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { openGame, REPO } from '../oracles/A1/lib.mjs';
const dist = process.argv[2];
const pts = process.argv.slice(3).filter((a) => /^-?[\d.]+,-?[\d.]+$/.test(a)).map((a) => a.split(',').map(Number));
const OUT = process.argv.slice(3).find((a) => a.endsWith('.png')) || null;
const doors = pts.length ? pts : [[23.0, 6.625], [39.0, 6.625]];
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
const said = () => g.page.evaluate(() => { const e = document.getElementById('subs'); return e ? e.innerText.trim() : null; });
try {
  const mod = await import(pathToFileURL(join(REPO, 'test', 'drivers', 'lab-walking', 'pace.mjs')).href);
  const watched = {}; for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') watched[c] = (a) => g.door[c](a);
  await mod.start(Object.freeze(watched), { seed: 1990 });
  const held = new Set(); const hold = async (k, on) => { if (on && !held.has(k)) { held.add(k); await key(k, 'down'); } if (!on && held.has(k)) { held.delete(k); await key(k, 'up'); } };
  for (const [DX, DY] of doors) {
    let at = null;
    for (let i = 0; i < 200 && !at; i++) {
      const s = await g.page.evaluate(() => { const L = window.LEDGER, t = L.G.tom, d = new L.THREE.Vector3(); L.camera.getWorldDirection(d); return { x: t.x, y: t.z, space: t.space, cx: d.x, cy: -d.z }; });
      const dx = DX - s.x, dy = DY - s.y, dist = Math.hypot(dx, dy);
      const l = Math.hypot(s.cx, s.cy) || 1, fx = s.cx / l, fy = s.cy / l, f = (dx * fx + dy * fy) / (dist || 1), r = (dx * fy - dy * fx) / (dist || 1);
      if (dist < 1.3) { at = s; break; }
      await hold('KeyW', f > 0.3); await hold('KeyS', f < -0.3); await hold('KeyD', r > 0.3); await hold('KeyA', r < -0.3);
      await g.door.tick({ steps: 10 });
    }
    for (const k of [...held]) await hold(k, false);
    await g.door.tick({ steps: 6 });
    const sc = await g.door.screen();
    console.log('door', DX, DY, 'reached', !!at, 'prompts', JSON.stringify((sc.prompts || []).map((p) => (typeof p === 'string' ? p : p.text))));
    await pixels(g.page, OUT ? OUT.replace('.png', '-at.png') : null);
    await key('KeyE', 'tap');
    await g.door.tick({ steps: 10 });
    const s2 = await g.page.evaluate(() => ({ space: window.LEDGER.G.tom.space }));
    console.log('  after E: space', s2.space, 'said', JSON.stringify(await said()), JSON.stringify(await pixels(g.page, OUT)));
    await g.door.tick({ steps: 60 });
    const s3 = await g.page.evaluate(() => ({ space: window.LEDGER.G.tom.space }));
    console.log('  60 steps on: space', s3.space, JSON.stringify(await pixels(g.page, null)));
  }
} finally { await g.close(); }
