// B4 slice 2, the builder's own probe for O1 (not an oracle): the one on one from a fresh launch, played as O1 plays it,
// either read step by step with the mix (the oracle's run 1) or in batches up to the next press or snapshot (run 2),
// recording Frank's place and heading, the camera's turn and idle time and the fight's state at every snapshot step and
// every press step, so the first hidden difference between the two ways of stepping can be named.
//   node test/builder/b4_o1_probe.mjs DIST SEED fine|batch UNTIL OUT.json
import { writeFileSync } from 'node:fs';
import { openGame } from '../oracles/A1/lib.mjs';
import { oneScript } from '../oracles/B4/b4lib.mjs';
import * as one from '../drivers/lab-fight/one.mjs';
const [dist, seedS, mode, untilS, outPath] = process.argv.slice(2);
const seed = Number(seedS), until = Number(untilS);
const g = await openGame(dist, { seed, log: outPath + '.door.jsonl' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rows = [];
try {
  await one.start(g.door, { seed });
  const script = oneScript().filter((p) => p.at < until);
  const byStep = new Map();
  for (const p of script) { if (!byStep.has(p.at)) byStep.set(p.at, []); byStep.get(p.at).push(p); }
  const pressSteps = [...byStep.keys()].sort((a, b) => a - b);
  const probe = (n) => g.page.evaluate((n) => {
    const L = window.LEDGER, t = L.G.tom, c = L.cam, F = L.F;
    const r6 = (v) => (typeof v === 'number' ? +v.toFixed(6) : v);
    return { n, x: r6(t.x), z: r6(t.z), ang: r6(t.ang), v: r6(t.v), yaw: r6(c.yaw), idle: r6(c.idle), recentre: !!c.recentre, st: F.st, on: !!F.on, rung: F.rung, tele: (F.tele || []).length, played: r6(L.G.played) };
  }, n);
  rows.push(await probe(0));
  let n = 0;
  while (n < until) {
    for (const p of byStep.get(n) || []) await g.door.press({ device: p.device, control: p.control, action: p.action });
    const fine = mode === 'fine';
    const nextPress = pressSteps.find((x) => x > n);
    const k = fine ? 1 : Math.max(1, Math.min(until - n, 30 - (n % 30), nextPress === undefined ? Infinity : nextPress - n));
    await g.door.tick({ steps: k });
    n += k;
    if (fine) { await sleep(30); await g.door.mix(); }
    if (n % 30 === 0 || byStep.has(n)) rows.push(await probe(n));
    if (n % 30 === 0) await g.page.evaluate(() => window.__mon.snapshot());
  }
} finally {
  writeFileSync(outPath, JSON.stringify(rows, null, 0));
  await g.close();
}
console.log(JSON.stringify({ mode, rows: rows.length, last: rows[rows.length - 1] }));
