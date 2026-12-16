// Runs B9's oracles (b9lib.mjs) on two seeds, one JSON line each (and RESULT.json when --out is given).
//   node test/oracles/B9/run.mjs DIST [--out RESULT.json] [--seed N] [--only O1,O3] [--pics DIR] [--drills ID,ID] [--route P]
// DIST is his build (build.mjs with no flag), as every other oracle is given. The labs page, the friends' build and
// the release are built here from this tree with build.mjs --edition labs|friends|release and the ready-made start.
// --route P is the verifier's second route at check 3 (the block's Routes: P), applied under the driver, untold.
// --pics keeps O4's pictures for the verifier; --drills runs a part of the drill list (calibration only: a verdict
// on a part is not a verdict on the step).
// Written by a verifier opening B9 ahead of the build (16 December 2026). Read-only to the builder.
import { writeFileSync, mkdirSync } from 'node:fs';
import { distOf } from '../A1/lib.mjs';
import { SEEDS, EDITIONS, drills, buildEdition, labIdsIn, openRun, judgeOpen, startDrill, judgeStart, judgeBlack, judgeGrime, judgeWet, titleRun, judgeHis, judgeHidden, labNotes, needsYou, judgeRow } from './b9lib.mjs';
const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const his = distOf(process.argv);
const seeds = argOf('--seed') ? [Number(argOf('--seed'))] : SEEDS;
// One seed or a part of the drill list is a part run: its lines are kept, its verdicts are not the step's.
const partRun = !!(argOf('--seed') || argOf('--drills'));
const only = argOf('--only') ? new Set(argOf('--only').split(',')) : null;
const want = (id) => !only || only.has(id);
const pics = argOf('--pics');
if (pics) mkdirSync(pics, { recursive: true });
const SOURCES = {
  O1: 'B9 Finish "the published page opens to Labs"; 6.11.1 ("The Labs menu lists five labs"; "The labs are published as a playable page when the five labs are built, at B9"); FINISH-1 section 5 ("Published at B9 as a playable page, with a Labs menu"); A1-O11 (launch on load)',
  O2: 'B9 Finish "every drill starts"; FINISH-1 section 5 (the drills; "a Reset button and a notes box"); COVERAGE-1.csv kind "lab drill"; 6.11.2 (Doors and prompts, Camera re-centre); 6.11.1 (Reset; the notes box data-door="notes" on the drill\'s pause); heading 2 (keys alone)',
  O3: '6.11.1 "Who sees the labs" and its Test S ("the friends\' build and the release have no Labs entry on the title screen and no route into a lab; his builds and the labs page do"; "A build flag sets it"); B1\'s README ("it is B9\'s, when the labs page is published")',
  O4: 'B9 Finish "no lab frame is black: at each lab\'s drill start and every 30 ticks of its first 300, a screenshot decoded at 160 by 90 has a near-black share at or under 0.9 at black_level 24 (C5-O4\'s bar)"; keyframe-rubric.json thresholds',
  O5: 'B9 Finish "the row asking for about 20 minutes on his pad and his notes is open in production/approvals/needs-you/items.json (BUILD-METHOD 4.5), its text naming the labs page link"; verify.md ("with lab_notes.page_up set")',
  O6: 'B9 Finish "From C5 and C6 (LOOK-FIRST-1): a read-only sweep re-runs each lab\'s grime and wet-row check at every lab\'s first drill start, with no fixes at B9"; 6.11.1 "Lab grime and wet-row measure"; 5.12.5; 5.12.1; C6-O1',
};
const out = [];
const records = {};
const emit = (id, pass, detail) => { const line = { oracle: `B9-${id}`, pass: !!pass, source: SOURCES[id], detail }; console.log(JSON.stringify(line)); out.push(line); };

// The editions, built once from this tree.
const ed = {};
if (want('O1') || want('O2') || want('O3') || want('O4') || want('O6')) for (const e of EDITIONS) ed[e] = buildEdition(e);
records.editions = Object.values(ed);
const labs = ed.labs;

if (want('O1')) {
  const rs = [];
  for (const seed of seeds) rs.push(labs && labs.ok ? await openRun(labs.dir, seed) : { seed, why: `the labs edition did not build: ${labs && labs.line}` });
  records.open = rs;
  if (want('O1')) emit('O1', !partRun && rs.every(judgeOpen), rs.map((r) => ({ seed: r.seed, pass: judgeOpen(r), why: r.why || r.error || null, onLoad: r.onLoad ? r.onLoad.panels.map((p) => p.slice(0, 160)) : null, afterLaunch: r.afterLaunch ? r.afterLaunch.panels.map((p) => p.slice(0, 160)) : null, pageErrors: r.pageErrors })));
}

if (want('O2') || want('O4') || want('O6')) {
  const list = argOf('--drills') ? drills().filter((d) => argOf('--drills').split(',').includes(d.id || d.name)) : drills();
  const rs = [];
  for (const seed of seeds) for (const d of list) {
    const r = labs && labs.ok ? await startDrill(labs.dir, seed, d, pics, argOf('--route') === 'P' ? 'P' : null) : { seed, drill: d.id || d.name, why: `the labs edition did not build: ${labs && labs.line}`, devices: {} };
    r.want = d;
    rs.push(r);
  }
  records.drills = rs;
  const part = partRun ? { part: true, note: 'one seed or a part of the drill list: no verdict on the step' } : null;
  if (want('O2')) emit('O2', !part && rs.every((r) => judgeStart(r, r.want)), { part, runs: rs.map((r) => ({ seed: r.seed, drill: r.drill, pass: judgeStart(r, r.want), why: r.why || r.startError || r.error || null, control: r.control || null, reset: r.resetShown, running: (r.marks || []).filter((m) => m.running).map((m) => m.id), devices: r.devices, faults: r.faults })) });
  if (want('O4')) emit('O4', !part && rs.every(judgeBlack), { part, runs: rs.map((r) => ({ seed: r.seed, drill: r.drill, pass: judgeBlack(r), worst: r.looks ? Math.max(...r.looks.map((l) => l.nearBlack ?? 1)) : null, looks: r.looks || null, why: r.why || r.startError || r.error || null })) });
  // O6: each lab's first drill (the walking lab's first, the driving yard's first, ...: the first of each LAB-<lab>-
  // prefix in COVERAGE-1.csv's order). The sweep passes when it read every lab's first drill; what each read found is
  // listed as findings on that lab's step, with no fix at B9.
  if (want('O6')) {
    const firstOf = new Map();
    for (const r of rs) { const lab = (r.want.id || 'LAB-WALK-').split('-').slice(0, 2).join('-'); const k = `${r.seed} ${lab}`; if (!firstOf.has(k)) firstOf.set(k, { lab, r }); }
    const sweep = [...firstOf.values()].map(({ lab, r }) => { const sf = r.scene && r.scene.look && r.scene.look.surfaces; const w = judgeWet(r); return { seed: r.seed, lab, drill: r.drill, read: !!(r.scene && r.scene.look && !r.why && !r.startError && !r.error), grime: judgeGrime(r), pieces: sf ? sf.pieces : null, withoutGrime: sf ? (sf.without_grime || []).length : null, elsewhere: sf ? sf.elsewhere : null, wet: w.pass, wetBad: w.bad }; });
    const findings = sweep.filter((x) => !x.grime || !x.wet).map((x) => `${x.lab} (seed ${x.seed}): ${!x.grime ? 'grime check fails' : ''}${!x.grime && !x.wet ? '; ' : ''}${!x.wet ? 'wet-row check fails: ' + x.wetBad.join('; ') : ''}`);
    emit('O6', !part && sweep.length === 5 * seeds.length && sweep.every((x) => x.read), { part, sweep, findings });
  }
}

if (want('O3')) {
  const rs = [];
  for (const seed of seeds) {
    rs.push({ ...(await titleRun(his, seed, 'his')), ids: null });
    for (const e of ['friends', 'release']) {
      const b = ed[e];
      if (!b || !b.ok) { rs.push({ seed, edition: e, why: `the ${e} edition did not build: ${b && b.line}`, ids: null }); continue; }
      rs.push({ ...(await titleRun(b.dir, seed, e)), ids: labIdsIn(b.dir) });
    }
  }
  records.title = rs;
  const judge = (r) => (r.why ? false : r.edition === 'his' ? judgeHis(r) : judgeHidden(r, r.ids || []));
  emit('O3', !partRun && rs.every(judge), rs.map((r) => ({ seed: r.seed, edition: r.edition, pass: judge(r), why: r.why || r.error || null, labsWord: /\blabs\b/i.test(r.body || ''), marks: (r.marks || []).length, labIds: r.ids })));
}

if (want('O5')) {
  const n = labNotes(), items = needsYou();
  records.labNotes = n;
  const v = judgeRow(items, n);
  emit('O5', v.pass, { labNotes: n, item: v.item, openItems: Array.isArray(items) ? items.filter((it) => it.state === 'open').map((it) => it.id) : items });
}
if (argOf('--out')) writeFileSync(argOf('--out'), JSON.stringify({ verdicts: out, records }, null, 1));
process.exit(out.length && out.every((o) => o.pass) ? 0 : 1);
