// Runs A6's oracles: four runs a seed (a6lib.mjs), judged as O1 to O5, one JSON line each (RESULT.json with --out).
//   node test/oracles/A6/run.mjs DIST [--out RESULT.json] [--route P|R|pick] [--seed N] [--only O1,O3]
// --route sets LEDGER_ROUTE for the walk driver of O2's runs (harness/perturb.mjs applies it, untold; the
// verifier's second route at check 3). Written by the verifier hb-20261209-1743-verify, opening A6. Read-only to the builder.
import { writeFileSync } from 'node:fs';
import { distOf } from '../A1/lib.mjs';
import { SAVE_VERSION } from '../../../src/save_convert.js'; // the game's own version (amended 22 Dec 2026, B-253)
import { SEEDS, oldSave, first, core, ANSWER, TEN_MINUTES, READ_EVERY, MAX_SAVE_CHARS } from './a6lib.mjs';
const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
if (argOf('--route')) process.env.LEDGER_ROUTE = argOf('--route');
const only = argOf('--only') ? argOf('--only').split(',') : null;
const want = (id) => !only || only.includes(id);
const dist = distOf(process.argv);
const SOURCES = {
  O1: 'A6 Finish "a version 4 save converts"; Records "converter from 4"; 8.11.3 (a converter; older refused); R23',
  O2: 'A6 Finish "S01\'s core saved mid-way, quit and Continued gives the same next ten minutes as an unbroken run"; 8.11.3 ("the same next 10 minutes"); R18; AX-07 (quitting saves)',
  O3: 'A6 Finish "the first save says once that the game saves itself"; data/ui-text.json permanence.autosave (AX-07, 7.8); 8.11.3 (autosave every 75 s)',
  O4: 'A6 Finish "Esc pauses, Resume is one press"; data/ui-text.json menu.pause.resume (default focus); AX-06; 1.1.1 ER-INPUT-01 (6 steps)',
  O5: 'A6 Records "the save at version 5 (content versions, district keys, the seed)"; 8.11.3 depth audit (each data file\'s version, the districts present), standard (under 200,000 characters); R18 (the run\'s one seed held in the save)',
};
const seeds = argOf('--seed') ? [Number(argOf('--seed'))] : SEEDS;
const recs = [];
for (const seed of seeds) {
  const r = { seed };
  if (want('O1')) { r.v4 = await oldSave(dist, seed, 4); r.v3 = await oldSave(dist, seed, 3); }
  if (want('O3') || want('O4') || want('O5')) r.first = await first(dist, seed);
  if (want('O2')) { r.unbroken = await core(dist, seed, false); r.continued = await core(dist, seed, true); }
  recs.push(r);
}
const clean = (x) => x && !x.error && x.pageErrors === 0 && (x.faults === undefined || x.faults === 0);
const judge = {
  O1: (r) => clean(r.v4) && r.v4.titleOffersContinue && r.v4.chose && r.v4.chose.ok && r.v4.toControl !== null && r.v4.atSave !== null && r.v4.atSave <= 0.5
    && r.v4.after && SAVE_VERSION >= 5 && r.v4.after.v === SAVE_VERSION && r.v4.after.t >= r.v4.after.fixtureT && r.v3 && !r.v3.error && r.v3.pageErrors === 0 && !r.v3.titleOffersContinue,
  O2: (r) => clean(r.unbroken) && clean(r.continued) && r.continued.toControl !== null && r.unbroken.readings === TEN_MINUTES / READ_EVERY
    && r.continued.readings === r.unbroken.readings && r.continued.record === r.unbroken.record,
  O3: (r) => clean(r.first) && r.first.saveSeconds.length >= 2 && r.first.noticeRuns === 1 && r.first.noticeSeconds[0] >= r.first.saveSeconds[0]
    && r.first.noticeSeconds[r.first.noticeSeconds.length - 1] < r.first.saveSeconds[1],
  O4: (r) => clean(r.first) && r.first.pausedAt !== null && /^\s*resume\s*$/i.test(r.first.pauseFocus || '') && r.first.resumedAt !== null && r.first.resumedAt <= ANSWER && r.first.walkAfter > 0.005,
  O5: (r) => clean(r.first) && r.first.save && SAVE_VERSION >= 5 && r.first.save.v === SAVE_VERSION && r.first.save.content > 0 && r.first.save.contentBad && r.first.save.contentBad.length === 0
    && r.first.save.districts > 0 && r.first.save.seed === r.seed && r.first.save.chars < MAX_SAVE_CHARS,
};
const out = [];
for (const id of ['O1', 'O2', 'O3', 'O4', 'O5']) {
  if (!want(id)) continue;
  const v = recs.map((r) => !!judge[id](r));
  const line = { oracle: `A6-${id}`, pass: v.every(Boolean), source: SOURCES[id], detail: recs.map((r, i) => ({ seed: r.seed, pass: v[i] })) };
  console.log(JSON.stringify(line)); out.push(line);
}
const brief = recs.map((r) => ({ ...r, unbroken: r.unbroken && { ...r.unbroken, record: r.unbroken.record ? r.unbroken.record.length : null },
  continued: r.continued && { ...r.continued, record: r.continued.record ? r.continued.record.length : null,
    firstDifferenceAt: r.unbroken && r.unbroken.record && r.continued.record && r.continued.record !== r.unbroken.record ? [...r.continued.record].findIndex((c, i) => c !== r.unbroken.record[i]) : null } }));
console.log(JSON.stringify({ records: brief }));
if (argOf('--out')) writeFileSync(argOf('--out'), JSON.stringify({ verdicts: out, records: brief }, null, 1));
process.exit(out.every((o) => o.pass) ? 0 : 1);
