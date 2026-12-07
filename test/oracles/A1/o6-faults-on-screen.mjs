// A1-O6 FAULTS on screen.
// Source: STAGE-1-PROMPT heading 5, A1 Finish: "FAULTS on screen"; blueprint 8.11.2 Prep (TECH-PLAN 2: "FAULTS
// empty at each story's end"); TP-08.4 "Hidden-check hook: faults ... perf"; FINISH-1.md section 3 item 1
// ("A break is any of: FAULTS not empty").
// Expected, for each of the two seeds, after launch on the stepped clock:
//   - before anything is planted, FAULTS (monitor path faults) is an empty list;
//   - a scratch run (as the second-copy probe, harness/monitor-paths.json) puts one fault text into that list;
//     within 60 logic steps the drawn page shows it: some subtitle, prompt or panel text read by the harness's
//     own screen() contains the planted text.
import { join } from 'node:path';
import { readFileSync } from 'node:fs';
import { distOf, openGame, SEEDS, HARNESS, guarded, report } from './lib.mjs';
import { LOGS } from './common-logs.mjs';
const SOURCE = 'STAGE-1-PROMPT 5 A1 Finish ("FAULTS on screen"); TECH-PLAN 2 via blueprint 8.11.2; TP-08.4; FINISH-1 section 3';
const PLANT = 'A1-oracle-planted-fault-0451';
await guarded('A1-O6 faults on screen', SOURCE, async () => {
  const dist = distOf(process.argv);
  const faultsPath = JSON.parse(readFileSync(join(HARNESS, 'monitor-paths.json'), 'utf8')).faults;
  const per = [];
  for (const seed of SEEDS) {
    const g = await openGame(dist, { seed, log: join(LOGS, `o6-${seed}.jsonl`) });
    try {
      await g.door.tick({ steps: 60 });
      const before = await g.page.evaluate(() => window.__mon.snapshot().faults);
      const planted = await g.page.evaluate(([p, text]) => {
        let o = window; for (const k of p.split('.')) { if (o == null) return false; o = o[k]; }
        if (!Array.isArray(o)) return false; o.push(text); return true;
      }, [faultsPath, PLANT]);
      let shown = false;
      for (let i = 0; i < 6 && planted && !shown; i++) {
        await g.door.tick({ steps: 10 });
        const s = await g.door.screen();
        const words = [...(s.subtitles || []).map((x) => x.text), ...(s.prompts || []).map((x) => x.text), ...(s.panels || []).flatMap((x) => [x.title || '', x.text])];
        shown = words.some((w) => String(w).includes(PLANT));
      }
      const r = { seed, emptyBefore: Array.isArray(before) && before.length === 0, planted, shown };
      r.pass = r.emptyBefore && planted && shown;
      per.push(r);
    } finally { await g.close(); }
  }
  report('A1-O6 faults on screen', SOURCE, per.every((r) => r.pass), per);
});
