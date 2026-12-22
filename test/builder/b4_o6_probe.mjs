// B4 slice 3, the builder's own probe for O6 (not an oracle): the one on one from a fresh launch, played as O1's run 1
// plays it (the oracle's script, read step by step with the mix to UNTIL), keeping every mix() read whole, the real
// time of each read, and the fight's record (LEDGER.F.tele) at the end; then each event judged by O6's own rules
// (b4lib's windows and onset rule), so the layers that go unheard are named one by one with the reads around them.
//   node test/builder/b4_o6_probe.mjs DIST SEED UNTIL OUT.json
import { writeFileSync } from 'node:fs';
import { openGame } from '../oracles/A1/lib.mjs';
import { oneScript, clockTie, soundRows, STD, STEP_S, TOL, SHOUT_WINDOW_S, FALL_HEARD_S, HEAR_WAIT_MS } from '../oracles/B4/b4lib.mjs';
import * as one from '../drivers/lab-fight/one.mjs';
const [dist, seedS, untilS, outPath] = process.argv.slice(2);
const seed = Number(seedS), until = Number(untilS);
const g = await openGame(dist, { seed, log: outPath + '.door.jsonl' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const reads = [], presses = [];
let log = null;
const t0 = Date.now();
try {
  await one.start(g.door, { seed });
  const script = oneScript().filter((p) => p.at < until);
  const byStep = new Map();
  for (const p of script) { if (!byStep.has(p.at)) byStep.set(p.at, []); byStep.get(p.at).push(p); }
  let n = 0;
  while (n < until) {
    for (const p of byStep.get(n) || []) {
      const a = await g.door.press({ device: p.device, control: p.control, action: p.action });
      presses.push({ step: n, what: p.what || null, device: p.device, control: p.control, action: p.action, ok: !!(a && a.ok !== false) });
    }
    const a = Date.now();
    await g.door.tick({ steps: 1 });
    const b = Date.now();
    n += 1;
    if (HEAR_WAIT_MS > 0) await sleep(HEAR_WAIT_MS);
    const m = await g.door.mix();
    reads.push({ step: n, tickMs: b - a, realMs: Date.now() - t0, sounds: (m.sounds || []).map((x) => [x.name, x.heardMs, x.levelDb]) });
  }
  log = await g.page.evaluate(() => JSON.parse(JSON.stringify(window.LEDGER.F.tele || [])));
} finally {
  await g.close();
}
// the oracle's onset rule (b4lib playScript)
const onsets = [];
let last = new Map();
for (const r of reads) {
  const now = new Map();
  for (const [name, heardMs] of r.sounds) if (heardMs > 0 && name) {
    now.set(name, Math.max(now.get(name) || 0, heardMs));
    const was = last.get(name);
    if (was === undefined || heardMs < was) onsets.push({ step: r.step, name });
  }
  last = now;
}
const rec = { seed, scene: 'one', presses, log, onsets, fineEnd: until };
const tie = clockTie(rec);
const rows = soundRows();
const on = (names) => onsets.filter((o) => names.includes(o.name)).map((o) => o.step * STEP_S - tie.off);
const W = on(rows.whoosh), I = on(rows.impact), Pn = on(rows.pain), Sh = on(rows.shout), Fa = on(rows.fall), Any = on(rows.fight);
const near = (list, t, lo, hi) => list.some((x) => x - t >= lo - TOL && x - t <= hi + TOL);
const fineT = until * STEP_S - tie.off - 0.5;
const L = (log || []).filter((e) => e.t <= fineT);
const stepOf = (t) => Math.round((t + tie.off) / STEP_S);
const missed = [];
const judge = (layer, list, ok) => { for (const e of list) if (!ok(e)) missed.push({ layer, ev: e.ev, actor: e.actor, action: e.action, t: e.t, step: stepOf(e.t) }); };
judge('whoosh', L.filter((e) => e.ev === 'hit_start'), (e) => near(W, e.t, STD.whoosh[0], STD.whoosh[1]));
judge('impact', L.filter((e) => e.ev === 'hit_contact'), (e) => near(I, e.t, 0, STD.impactWithin));
judge('pain', L.filter((e) => e.ev === 'hit_contact'), (e) => near(Pn, e.t, STD.pain[0], STD.pain[1]));
judge('shout', L.filter((e) => (e.ev === 'hit_contact' || e.ev === 'block') && e.actor !== 'player' && e.target === 'player'), (e) => near(Sh, e.t, -SHOUT_WINDOW_S, -STD.shoutLead));
judge('block', L.filter((e) => e.ev === 'block'), (e) => near(Any, e.t, 0, STD.impactWithin));
judge('slip', L.filter((e) => e.ev === 'dodge_start'), (e) => near(Any, e.t, -STD.whoosh[1], STD.whoosh[1]));
judge('fall', L.filter((e) => e.ev === 'knockdown' || e.ev === 'ko'), (e) => near(Fa, e.t, 0, FALL_HEARD_S));
const around = (s) => reads.filter((r) => r.step >= s - 3 && r.step <= s + 12).map((r) => ({ step: r.step, tickMs: r.tickMs, sounds: r.sounds.filter(([nm]) => rows.fight.includes(nm)) }));
const out = { seed, until, tie, counts: { reads: reads.length, events: L.length, onsets: onsets.length }, missed: missed.map((m) => ({ ...m, reads: around(m.step) })), onsets, log, presses, reads };
writeFileSync(outPath, JSON.stringify(out));
console.log(JSON.stringify({ seed, tie, missed: missed.map((m) => `${m.layer} ${m.ev} ${m.actor} ${m.action || ''} step ${m.step}`) }));
