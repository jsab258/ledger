// C5 builder's probe (not an oracle): AX-11 item 10b, the high-contrast switch. Seed 1990, by day, in play at the
// door of Mickey's after the frozen S01 walk (doors and people near): the game's own camera with the switch off (its default),
// then on. Pass: off by default, no page error, and with it on the picture gains the light edge (a larger share of
// near-white pixels) and the prompt's style turns black and white; then in by the use key, something is edged inside
// (the way out, and anyone in sight). Run: node test/builder/C5/contrast.mjs DIST [OUT]
import { distOf, openGame, WALK } from '../../oracles/C5/c5lib.mjs';
import { join } from 'node:path';
import { writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
const dist = distOf(process.argv);
const outDir = process.argv[3] || null;
const g = await openGame(dist, { seed: 1990, log: join(tmpdir(), 'ledger-c5-contrast.jsonl') });
const res = { misses: [] };
async function white(name) {
  await g.door.tick({ steps: 2 });
  await g.page.waitForTimeout(400);
  await g.door.tick({ steps: 1 });
  await g.page.waitForTimeout(200);
  const png = await g.page.screenshot({ type: 'png' });
  if (outDir) writeFileSync(join(outDir, name), png);
  return g.page.evaluate(async (b64) => {
    const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    const bmp = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
    const c = new OffscreenCanvas(bmp.width, bmp.height), x = c.getContext('2d');
    x.drawImage(bmp, 0, 0);
    const d = x.getImageData(0, 0, bmp.width, bmp.height).data;
    let w = 0;
    for (let i = 0; i < d.length; i += 4) if (d[i] >= 236 && d[i + 1] >= 236 && d[i + 2] >= 236) w++;
    return +(w / (d.length / 4)).toFixed(5);
  }, png.toString('base64'));
}
try {
  res.default = await g.page.evaluate(() => window.LEDGER.G.settings.highContrast);
  if (res.default !== false) res.misses.push(`high contrast is ${res.default} by default, not off`);
  const walk = (await import(WALK)).default;
  await walk(g.door, { seed: 1990 }); // to Mickey's door: his doors, the cab rank and people near
  res.whiteOff = await white('hc-off.png');
  await g.page.evaluate(() => { window.LEDGER.G.settings.highContrast = true; });
  res.whiteOn = await white('hc-on.png');
  res.edged = await g.page.evaluate(() => window.LEDGER.look().edged);
  if (!(res.edged > 0)) res.misses.push(`nothing edged at Mickey's door (${res.edged})`);
  res.promptStyle = await g.page.evaluate(() => {
    const d = document.createElement('div'); document.getElementById('prompt').appendChild(d);
    const s = getComputedStyle(d); const r = { bg: s.backgroundColor, border: s.borderTopWidth + ' ' + s.borderTopColor, bodyHc: document.body.classList.contains('hc') }; d.remove(); return r;
  });
  if (!(res.whiteOn > res.whiteOff + 0.0005)) res.misses.push(`no light edge drawn: near-white share ${res.whiteOff} off, ${res.whiteOn} on`);
  if (!res.promptStyle.bodyHc || res.promptStyle.bg !== 'rgb(0, 0, 0)') res.misses.push(`the prompt's contrast is not raised: ${JSON.stringify(res.promptStyle)}`);
  // C5 slice 4 (AX-11 10b, usable things indoors): in by the use key, as O3 goes; inside, the way out (the room's
  // street door) is edged as well as the people
  await g.door.press({ device: 'keyboard', control: 'KeyE', action: 'tap' });
  for (let n = 0; n < 240; n++) { await g.door.tick({ steps: 1 }); if ((await g.page.evaluate(() => window.LEDGER.look().indoor))) break; }
  for (let n = 0; n < 60; n++) await g.door.tick({ steps: 1 });
  res.indoor = await g.page.evaluate(() => window.LEDGER.look().indoor);
  res.whiteIndoor = await white('hc-indoor.png');
  res.edgedIndoor = await g.page.evaluate(() => window.LEDGER.look().edged);
  if (!res.indoor) res.misses.push('not indoors after the use key at Mickey\'s door');
  else if (!(res.edgedIndoor > 0)) res.misses.push(`nothing edged inside Mickey's (${res.edgedIndoor})`);
  res.errors = g.errors.slice(0, 5);
  if (g.errors.length) res.misses.push('page errors');
} finally {
  await g.close();
}
res.pass = res.misses.length === 0;
console.log(JSON.stringify(res));
