// A1 builder's probe (L5; B-025): a load made while something runs on the page drops it.
// A hand-over save is taken at the title. A new game is started by keys; at each stage on the way to play
// (the ferry shot, any box, any written line) the page's state is printed. With "at=N" the save is restored
// at stage N (while that thing is still up), the page is read (no box, no scene, no shot, no pause), the
// world is stepped on, and its record is compared with a twin launch that restored the same save with
// nothing running. Not a driver and not an oracle: it reads the page's own records.
//   node test/builder/a1_probe_scene_load.mjs DIST LOGDIR [seed] [at=N] [steps]
import { createHash } from 'node:crypto';
import { openGame } from '../oracles/A1/lib.mjs';
const [dist, logDir, seedArg, atArg, stepsArg] = process.argv.slice(2);
const seed = Number(seedArg || 1990), at = atArg && atArg.startsWith('at=') ? Number(atArg.slice(3)) : -1, STEPS = Number(stepsArg || 3600);
const page = (g) => g.page.evaluate(() => {
  const L = window.LEDGER, G = L.G, vis = (id) => { const e = document.getElementById(id); return !!e && !e.classList.contains('hidden'); };
  return { phase: G.story.phase, paused: !!G.paused, why: G.pauseWhy || null, control: L.door.control(), dialogShown: vis('dialog'), talkShown: vis('talk'), panelShown: vis('panel'), fade: document.getElementById('fade').style.opacity || '0', cam: !!window.LEDGER_CAM, tick: window.__ledgerClock.clock.tick, written: L.written ? L.written.read() : null };
});
const record = (g) => g.page.evaluate(() => {
  const G = window.LEDGER.G, out = { people: {}, g: {} };
  const SKIP = new Set(['anim', 'keeper', 'win']);
  for (const P of [...G.named, ...G.crowd]) { const r = {}; for (const k of Object.keys(P)) if (!SKIP.has(k)) r[k] = k === 'mind' ? Object.assign({}, P.mind, { by: Object.keys(P.mind.by || {}).length }) : P[k]; out.people[P.id] = r; }
  for (const k of ['t', 'weather', 'tom', 'car', 'events', 'sightIdx', 'transfers', 'nextE', 'ledger', 'log', 'money', 'debts', 'story', 'x', 'paused', 'fast', 'played']) out.g[k] = G[k];
  out.clock = { tick: window.__ledgerClock.clock.tick };
  try { const sv = JSON.parse(window.LEDGER.saveText()); out.save = { clock: sv.clock, traffic: sv.traffic, timers: sv.timers, view: sv.view }; } catch (e) { out.save = 'saveText failed: ' + e; }
  return JSON.stringify(out, (k, v) => (typeof v === 'number' && !Number.isFinite(v) ? 'NONFINITE:' + v : v));
});
const digest = (s) => createHash('sha256').update(s).digest('hex').slice(0, 16);
async function run(restoreAt) {
  const g = await openGame(dist, { seed, log: `${logDir}/scene-load-${restoreAt}.jsonl` });
  try {
    await g.door.tick({ steps: 600 });
    const saved = await g.door.save({ name: 'title-mid' });
    const stages = [];
    if (restoreAt >= 0) {
      let w = await page(g);
      for (let i = 0; i < 40 && !(w.phase === 'play' && w.control.movesFrank); i++) {
        if (i === restoreAt) break;
        await g.door.press({ device: 'keyboard', control: i % 5 === 4 ? 'Space' : 'Enter', action: 'tap' });
        await g.door.tick({ steps: 240 });
        w = await page(g);
        stages.push({ i, phase: w.phase, paused: w.paused, control: w.control, dialogShown: w.dialogShown, panelShown: w.panelShown, cam: w.cam, written: w.written && w.written.open ? (w.written.text || '').slice(0, 60) : null });
      }
    }
    const before = await page(g);
    const r = await g.door.restore({ name: 'title-mid' });
    const after = await page(g);
    await g.door.tick({ steps: STEPS });
    const later = await page(g);
    const rec = await record(g);
    const faults = await g.page.evaluate(() => window.LEDGER.game.faults.slice(0, 5));
    return { restoreAt, saved, stages, before, restored: r, after, later, digest: digest(rec), rec, faults, pageErrors: g.errors.slice(0, 5) };
  } finally { await g.close(); }
}
const twin = await run(-1);
const out = { seed, twin: { digest: twin.digest, after: twin.after, faults: twin.faults, pageErrors: twin.pageErrors } };
if (at >= 0) {
  const a = await run(at);
  let diff = null;
  if (a.rec !== twin.rec) { diff = 0; while (diff < a.rec.length && a.rec[diff] === twin.rec[diff]) diff++; }
  const clean = a.after.phase === twin.after.phase && !a.after.dialogShown && !a.after.talkShown && !a.after.panelShown && !a.after.control.cutScene && !a.after.control.picksLine && !a.after.paused && !a.after.cam;
  Object.assign(out, { at, stages: a.stages, before: a.before, after: a.after, later: { phase: a.later.phase, paused: a.later.paused, control: a.later.control, dialogShown: a.later.dialogShown }, cleanAfterTheLoad: clean, sameAsTwin: a.rec === twin.rec, firstDifferenceAt: diff, near: diff === null ? null : [a.rec.slice(Math.max(0, diff - 120), diff + 80), twin.rec.slice(Math.max(0, diff - 120), diff + 80)], digest: a.digest, faults: a.faults, pageErrors: a.pageErrors });
} else {
  const a = await run(99);
  Object.assign(out, { stages: a.stages });
}
console.log(JSON.stringify(out, null, 1));
