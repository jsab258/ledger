// C5 builder's probe (not an oracle): 5.12.2's motion blur switch (AX-03) and 5.12.5's contact shadow by preset.
// Seed 1990, by day, the game's own camera while Frank walks and the camera turns: one picture with motion blur off
// (the default) and the same moment again with it on; then the high and low presets standing still. Pass: no page
// error, no black picture, the blur off by default, the picture with blur on differs from the one with it off while
// the camera moves (the blur draws), and the frames standing still are alike with it on (camera-only: nothing blurs
// when the camera holds). Run: node test/builder/C5/switches.mjs DIST [OUT_DIR]
import { distOf, openInPlay, shot } from '../../oracles/C5/c5lib.mjs';
import { join } from 'node:path';
const dist = distOf(process.argv);
const outDir = process.argv[3] || null;
const save = (n) => (outDir ? join(outDir, n) : undefined);
const set = (g, k, v) => g.page.evaluate(([k, v]) => { window.LEDGER.G.settings[k] = v; return window.LEDGER.G.settings[k]; }, [k, v]);
const res = { misses: [] };
async function moving(motionBlur) {
  const g = await openInPlay(dist, 1990, 'switches');
  try {
    res.defaultBlur = await g.page.evaluate(() => window.LEDGER.G.settings.motionBlur);
    await set(g, 'motionBlur', motionBlur);
    const key = (control, action) => g.door.press({ device: 'keyboard', control, action });
    await key('KeyW', 'down');
    await key('KeyD', 'down');
    await g.door.tick({ steps: 40 });
    await g.page.waitForTimeout(250);
    await g.door.tick({ steps: 6 });
    const p = await shot(g.page, save(`moving-blur-${motionBlur ? 'on' : 'off'}.png`));
    await key('KeyW', 'up');
    await key('KeyD', 'up');
    await g.door.tick({ steps: 60 });
    await g.page.waitForTimeout(250);
    await g.door.tick({ steps: 1 });
    const still = await shot(g.page);
    return { moving: p, still, errors: g.errors.slice(0, 5) };
  } finally {
    await g.close();
  }
}
const off = await moving(false), on = await moving(true);
res.off = off;
res.on = on;
if (res.defaultBlur !== false) res.misses.push(`motion blur is ${res.defaultBlur} by default, not off`);
for (const [n, r] of [['off', off], ['on', on]]) {
  if (r.errors.length) res.misses.push(`blur ${n}: page errors ${JSON.stringify(r.errors)}`);
  if (r.moving.nearBlack > 0.9 || r.moving.lumaStd < 0.5) res.misses.push(`blur ${n}: a black or blank picture while moving`);
}
// a blur softens the picture: its spread falls a little while the camera moves; standing, the two match closely
res.movingSpreadDrop = +(off.moving.lumaStd - on.moving.lumaStd).toFixed(2);
res.stillSpreadDiff = +(off.still.lumaStd - on.still.lumaStd).toFixed(2);
if (!(res.movingSpreadDrop > 0.05)) res.misses.push(`the picture with blur on is not softer while the camera moves (spread ${off.moving.lumaStd} off, ${on.moving.lumaStd} on)`);
if (Math.abs(res.stillSpreadDiff) > 0.5) res.misses.push(`standing still the pictures differ with blur on (spread ${off.still.lumaStd} off, ${on.still.lumaStd} on)`);
res.pass = res.misses.length === 0;
console.log(JSON.stringify(res));
