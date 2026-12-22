// B4 builder's test for O6 on a page that is held (5.5.6; B4 Finish "every blow, block, slip and fall heard by mix()"):
// the one on one as O6 reads it, step by step with a mix() read after each, but after every step in which the fight's
// record gained an event the page's thread is held HOLD ms (a slow drawing on a loaded machine: single holds of up to
// 4.8 s were measured under six busy loops), before the harness's 20 ms sampler can measure the new sound twice. Each layer must still be
// heard inside O6's own window, which is counted in the game's steps.
//   node test/builder/b4_held_page.mjs DIST SEED [UNTIL 480] [HOLD 3500]        exit 0 when nothing goes unheard
import { openGame } from '../oracles/A1/lib.mjs';
import { oneScript, clockTie, judgeSound, soundRows, HEAR_WAIT_MS } from '../oracles/B4/b4lib.mjs';
import * as one from '../drivers/lab-fight/one.mjs';
const [dist, seedS, untilS = '480', holdS = '3500'] = process.argv.slice(2);
const seed = Number(seedS), until = Number(untilS), hold = Number(holdS);
const g = await openGame(dist, { seed, log: `/tmp/b4_held_page-${seed}.jsonl` });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rec = { seed, scene: 'one', launched: true, driver: true, presses: [], onsets: [], fineEnd: until, pageErrors: 0 };
let holds = 0;
try {
  await one.start(g.door, { seed });
  const script = oneScript().filter((p) => p.at < until);
  let last = new Map(), events = 0;
  for (let n = 0; n < until; ) {
    for (const p of script.filter((q) => q.at === n)) {
      const a = await g.door.press({ device: p.device, control: p.control, action: p.action });
      rec.presses.push({ step: n, what: p.what || null, ok: !!(a && a.ok !== false) });
    }
    await g.door.tick({ steps: 1 });
    n++;
    const now = await g.page.evaluate(() => window.LEDGER.F.tele.length);
    if (now > events) {
      holds++;
      await g.page.evaluate((ms) => { const t = performance.now(); while (performance.now() - t < ms); }, hold);
    }
    events = now;
    await sleep(HEAR_WAIT_MS);
    const m = await g.door.mix(), heard = new Map();
    for (const x of m.sounds || []) if (x.heardMs > 0 && x.name) { // the oracle's onset rule (b4lib playScript)
      heard.set(x.name, Math.max(heard.get(x.name) || 0, x.heardMs));
      const was = last.get(x.name);
      if (was === undefined || x.heardMs < was) rec.onsets.push({ step: n, name: x.name });
    }
    last = heard;
  }
  rec.log = await g.page.evaluate(() => JSON.parse(JSON.stringify(window.LEDGER.F.tele)));
  rec.pageErrors = g.errors.length;
} finally { await g.close(); }
const v = judgeSound([rec], soundRows()).runs[0];
console.log(JSON.stringify({ seed, until, holds, holdMs: hold, tie: clockTie(rec).ok, pass: v.pass, counts: v.counts, unheard: v.unheard, music: v.music }));
process.exit(v.pass ? 0 : 1);
