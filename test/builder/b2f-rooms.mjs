// B2f builder's probe (not an oracle; B-221): the Tight rooms drill played by its frozen driver's own steps, printing
// each change of the drill's panel, the prompts on screen, Frank's space and place, so a drill that does not complete
// shows where it stops.
//   node test/builder/b2f-rooms.mjs DIST [outPng]
import { join } from 'node:path';
import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { openGame, REPO } from '../oracles/A1/lib.mjs';
const dist = process.argv[2], OUT = process.argv[3] || null;
const g = await openGame(dist, { seed: 1990, log: '/dev/null' });
const lib = await import(pathToFileURL(join(REPO, 'test', 'drivers', 'lab-walking', 'lib.mjs')).href);
const mod = await import(pathToFileURL(join(REPO, 'test', 'drivers', 'lab-walking', 'rooms.mjs')).href);
try {
  const watched = {}; for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') watched[c] = (a) => g.door[c](a);
  const door = Object.freeze(watched);
  await mod.start(door, { seed: 1990 });
  const K = lib.makeKeys(door);
  let wentIn = false, left = false, last = '';
  for (let n = 0; n < 400; n++) {
    const t = await lib.panelText(door);
    const sc = await door.screen();
    const prompts = (sc.prompts || []).map((p) => (typeof p === 'string' ? p : p.text));
    const s = await g.page.evaluate(() => { const L = window.LEDGER, t = L.G.tom; return { space: t.space, x: +t.x.toFixed(2), y: +t.z.toFixed(2), talk: !!(L.G.talk && L.G.talk.open) }; });
    const line = JSON.stringify({ t: t.slice(0, 90), prompts, s });
    if (line !== last) { console.log(n, line); last = line; }
    if (/\b(complete|completed|done|finished)\b/.test(t)) { console.log('COMPLETE'); break; }
    if (t.includes('at the door')) { await K.none(); if (prompts.length > 0 && !wentIn) { await K.tap('KeyE'); wentIn = true; } }
    else if (t.includes('walk inside')) await K.only('KeyW');
    else if (t.includes('turn left inside')) await K.only('KeyA');
    else if (t.includes('step back')) await K.only('KeyS');
    else if (t.includes('leave by the street door')) { await K.none(); if (!left && prompts.some((p) => /leave/i.test(p || ''))) { await K.tap('KeyE'); left = true; } }
    await door.tick({ steps: 3 });
  }
  await K.none();
  if (OUT) writeFileSync(OUT, await g.page.screenshot({ type: 'png' }));
} finally { await g.close(); }
