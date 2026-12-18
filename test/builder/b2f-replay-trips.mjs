// B2f builder's probe: replays a playtester recording with the frozen playtester (test/oracles/B2f/pt) and prints
// every trip with its step, place and words, not only the counts its own --replay prints; a picture of the first
// trip of each kind named in --shoot goes to --pics.
//   node test/builder/b2f-replay-trips.mjs REC.json DIST [--src GAME] [--pics DIR] [--shoot too-dark,frank-under-ground]
import { readFileSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { Session, serve, openBrowser } from '../oracles/B2f/pt/lib/session.mjs';
import { loadData, solids } from '../oracles/B2f/pt/lib/edges.mjs';

const args = process.argv.slice(2);
const arg = (n, d = null) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const rec = JSON.parse(readFileSync(resolve(args[0]), 'utf8'));
const dist = resolve(args[1]);
const src = resolve(arg('--src', '.'));
const pics = arg('--pics');
const shoot = new Set((arg('--shoot', '') || '').split(',').filter(Boolean));
if (pics) mkdirSync(pics, { recursive: true });
const browser = await openBrowser(), server = await serve(dist);
const shot = new Set();
try {
  const { MAP } = loadData(src);
  const s = await Session.open({ browser, server, src, seed: rec.seed, logDir: pics || undefined, name: 'probe-' + rec.script, lab: rec.lab, solids: solids(MAP), renderEvery: Number(arg('--every', '15')) });
  s.onTrip = async (x) => {
    if (pics && shoot.has(x.kind) && !shot.has(x.kind)) {
      shot.add(x.kind);
      await s.picture(join(pics, `${x.kind}-step${x.step}.jpg`));
    }
  };
  try {
    for (const e of rec.events) {
      if (e.step > s.step) await s.ticks(e.step - s.step);
      if (e.call === 'press') await s.press(e.args);
      else if (e.call === 'mouse') await s.mouseDrag(e.args.dx, e.args.dy, e.args);
      else if (e.call === 'save') await s.save(e.args.name);
      else if (e.call === 'restore') await s.restore(e.args.name);
    }
    if (rec.stopStep > s.step) await s.ticks(rec.stopStep - s.step);
    for (const t of s.trips) if (!t.perf && t.kind !== 'prompt-wrong-buttons') console.log(JSON.stringify({ kind: t.kind, step: t.step, draw: t.draw, x: t.x, y: t.y, value: t.value, meanLum: t.meanLum, detail: t.detail }));
    console.log(JSON.stringify({ end: await s.readout() }));
  } finally {
    await s.close();
  }
} finally {
  await browser.close();
  await server.close();
}
