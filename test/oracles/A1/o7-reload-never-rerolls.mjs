// A1-O7 A reload never rerolls: saves as hand-overs give the same world.
// Source: law 5 (STAGE-1-PROMPT heading 2): "every change of state is saved; the same save and acts give the same
// world; a reload never rerolls"; TP-08.3 "Hidden-check hook: determinism and saves as handovers"; blueprint
// 9.13.3 ("saves as hand-overs").
// Expected, for each of the two seeds: launch on the stepped clock, tick two game hours (14,400 steps), save as
// "a1-mid", tick one game hour taking the monitors' read every 600 steps (record A); restore "a1-mid", tick the
// same hour the same way (record B). A fresh monitor collector starts each record. A and B are identical, and
// the harness clock reads the same tick after each.
import { join } from 'node:path';
import { readFileSync } from 'node:fs';
import { distOf, openGame, tickAndWatch, worldRecord, SEEDS, STEPS_PER_HOUR, HARNESS, guarded, report } from './lib.mjs';
import { LOGS } from './common-logs.mjs';
const SOURCE = 'law 5 ("the same save and acts give the same world; a reload never rerolls"); TP-08.3; blueprint 9.13.3';
await guarded('A1-O7 reload never rerolls', SOURCE, async () => {
  const dist = distOf(process.argv);
  const paths = JSON.parse(readFileSync(join(HARNESS, 'monitor-paths.json'), 'utf8'));
  const per = [];
  for (const seed of SEEDS) {
    const g = await openGame(dist, { seed, log: join(LOGS, `o7-${seed}.jsonl`) });
    try {
      const fresh = () => g.page.evaluate((p) => { window.__mon = window.__ledgerMonitor.create(p); }, paths);
      const tickNow = () => g.page.evaluate(() => window.__ledgerClock && window.__ledgerClock.clock ? window.__ledgerClock.clock.tick : null);
      const t = await g.door.tick({ steps: 2 * STEPS_PER_HOUR });
      if (!t || t.ok !== true) throw new Error('door.tick failed: ' + JSON.stringify(t).slice(0, 300));
      const saved = await g.door.save({ name: 'a1-mid' });
      if (!saved || saved.ok !== true) throw new Error('door.save failed: ' + JSON.stringify(saved).slice(0, 300));
      const rec = async () => { await fresh(); const out = []; await tickAndWatch(g.page, g.door, STEPS_PER_HOUR, 600, (s) => out.push(worldRecord(s))); return { text: JSON.stringify(out), tick: await tickNow() }; };
      const a = await rec();
      const restored = await g.door.restore({ name: 'a1-mid' });
      if (!restored || restored.ok !== true) throw new Error('door.restore failed: ' + JSON.stringify(restored).slice(0, 300));
      const b = await rec();
      let at = null;
      if (a.text !== b.text) { at = 0; while (at < a.text.length && a.text[at] === b.text[at]) at++; }
      const r = { seed, same: a.text === b.text, firstDifferenceAt: at, ticks: [a.tick, b.tick], readings: JSON.parse(a.text).length };
      r.pass = r.same && a.tick !== null && a.tick === b.tick && r.readings === STEPS_PER_HOUR / 600;
      per.push(r);
    } finally { await g.close(); }
  }
  report('A1-O7 reload never rerolls', SOURCE, per.every((r) => r.pass), per);
});
