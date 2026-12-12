// L04m's own frame capture: the same three C5 stands as O6, plus the close view of Mickey's from the pavement.
// The game's hint and subtitle layer is hidden here, in this script only, so the pictures show the street.
// Usage: node lane/checks/frames.mjs DIST OUTDIR
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { openInPlay, standAt, PLACES } from '../../test/oracles/A4a/a4alib.mjs';

const dist = process.argv[2];
const out = process.argv[3] || '/tmp/l04m-frames';
if (!dist) throw new Error('frames: give the built folder');
mkdirSync(out, { recursive: true });

// the overlays the brief says to hide: the one-shot save notice, subtitles, the Noted line and the key hint
const HIDE = '#firstsave,#subs,#noted,#thint,[data-door="subtitle"],[data-door="hint"],[data-door="prompt"]{display:none!important}';

const g = await openInPlay(dist, 1990, 'l04m-frames');
console.log('control reached after', g.toControl, 'ticks; errors:', g.errors.slice(0, 4));
try {
  await g.page.addStyleTag({ content: HIDE });
  const shotAt = async (name) => {
    let png = null;
    for (let i = 0; i < 8; i++) {
      png = await g.page.screenshot({ type: 'png' });
      const st = await g.page.evaluate(async (b64) => {
        const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
        const bmp = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
        const c = new OffscreenCanvas(160, 90), x = c.getContext('2d'); x.drawImage(bmp, 0, 0, 160, 90);
        const d = x.getImageData(0, 0, 160, 90).data; let sum = 0, sq = 0, dark = 0;
        for (let j = 0; j < d.length; j += 4) { if (Math.max(d[j], d[j + 1], d[j + 2]) <= 4) dark++; const l = 0.299 * d[j] + 0.587 * d[j + 1] + 0.114 * d[j + 2]; sum += l; sq += l * l; }
        const m = sum / (d.length / 4);
        return { lumaStd: Math.sqrt(Math.max(0, sq / (d.length / 4) - m * m)), dark: dark / (d.length / 4) };
      }, png.toString('base64'));
      if (st.lumaStd >= 1 && st.dark < 0.95) break;
      await g.page.waitForTimeout(500);
    }
    const path = join(out, name + '.png');
    writeFileSync(path, png);
    console.log('saved', path, png.length, 'bytes');
  };
  for (let i = 0; i < 3; i++) {
    await standAt(g, PLACES.stands[i]);
    await g.door.tick({ steps: 3 });
    await g.page.waitForTimeout(300);
    await shotAt('o6-1990-0' + (i + 1));
  }
  // Quay Street runs north to south here and Mickey's front faces west, so the close view stands in the road
  // west of the front, looking east at the glass and the door
  const v = await g.page.evaluate(() => window.__ledgerReads.view({ eye: [118.0, 7.8, 1.65], look: [125.15, 11.4, 2.35], fovDeg: 45 }));
  if (!v || v.ok !== true) throw new Error('close view refused: ' + JSON.stringify(v));
  await g.door.tick({ steps: 3 });
  await g.page.waitForTimeout(300);
  await shotAt('street-to-shop-1990-03');

  // L04m brief: the same four views a second time in stage 1's bright spell after rain. The wet road stays wet;
  // the dry spell holds one low warm sun for the pictures (light-weather.json bright_spell, key light three times
  // the overcast's). Forced through the game's own test hook, never its code.
  const w = await g.page.evaluate(() =>
    window.LEDGER.setWeather({
      kind: 'dry', rain: 0, mist: 0.03, wet: 0.93, bright: true, brightUntil: window.LEDGER.G.t + 120,
    }),
  );
  console.log('bright spell:', JSON.stringify(w));
  for (let i = 0; i < 3; i++) {
    await standAt(g, PLACES.stands[i]);
    await g.door.tick({ steps: 3 });
    await g.page.waitForTimeout(300);
    await shotAt('o6-bright-0' + (i + 1));
  }
  const vb = await g.page.evaluate(() => window.__ledgerReads.view({ eye: [118.0, 7.8, 1.65], look: [125.15, 11.4, 2.35], fovDeg: 45 }));
  if (!vb || vb.ok !== true) throw new Error('close view refused: ' + JSON.stringify(vb));
  await g.door.tick({ steps: 3 });
  await g.page.waitForTimeout(300);
  await shotAt('street-to-shop-bright-03');
  console.log('errors:', g.errors.slice(0, 8));
} finally {
  await g.close();
}
