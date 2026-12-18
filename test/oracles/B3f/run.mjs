// B3f oracles: node test/oracles/B3f/run.mjs DIST [--out RESULT.json] [--seed N] [--only O1,O7] [--quick] [--from DIR]
// Each oracle names its source line (STAGE-1-PROMPT heading 5 B3f, its Finish). README.md has the table.
// Opened by hb-20261218-1743-verify (18 Dec 2026), made red by hb-20261218-1956-verify; O16 to O19 (own.mjs) and O15's
// amendment by hb-20261218-1854-verify. Read-only to the builder once red.
// The frozen AI playtester (pt/, production/lane/playtest from origin/pc2/playtest-feel at c2b7ccbf2: the tester the
// Finish names, with the feel table) runs with no model on all three labs (drive, walk, b3) and each seed, at its feel
// bands (feel-refs.json, production/research/lane/FEEL-REFS-2026-12-17.json from the same commit), with B3f's lists
// (checks/). Its faults.json is read by fault kind and its feel rows by id ("The tester's machine run on all three
// labs, at its feel bands, finds none of these"). --from DIR reads runs already made (DIR/pt-LAB-SEED/faults.json).
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = join(HERE, '..', '..', '..');
const SEEDS = [1990, 20261207];
const args = process.argv.slice(2);
const arg = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const dist = args[0];
if (!dist) { console.error('usage: run.mjs DIST [--out R.json] [--seed N] [--only O1,O7] [--quick] [--from DIR]'); process.exit(2); }
const seeds = arg('--seed') ? [Number(arg('--seed'))] : SEEDS;
const only = arg('--only') ? new Set(arg('--only').split(',')) : null;
const quick = args.includes('--quick');
const from = arg('--from');
const LOGS = from || process.env.B3F_LOG_DIR || join(tmpdir(), 'ledger-oracles-B3f');
const want = (id) => !only || only.has(id);

// his picks of 18 Dec 15:10 (B3f Why): the car's field of view at rest from the footage band 75 to 83, about 78;
// the walking field of view 79 in place of 86. WALK_FOV_TOL: the verifier's first value (the measure reads the drawn
// camera's own vertical field of view and aspect, so it carries no run-to-run noise; calibrated in README.md).
export const CAR_FOV = [75, 83], WALK_FOV = 79, WALK_FOV_TOL = 1.0;

function playtest(lab, seed) {
  const out = join(LOGS, `pt-${lab}-${seed}${quick ? '-quick' : ''}`);
  const fj = join(out, 'faults.json');
  if (!from) {
    mkdirSync(out, { recursive: true });
    const list = join(HERE, 'checks', `${lab === 'walk' ? 'walk' : 'drive'}.txt`);
    const a = [join(HERE, 'pt', 'playtest.mjs'), '--dist', dist, '--src', REPO, '--lab', lab, '--out', out, '--seed', String(seed), '--no-model', '--refs', join(HERE, 'feel-refs.json'), '--list', list];
    if (quick) a.push('--quick');
    const env = { ...process.env }; for (const k of ['LEDGER_CLAUDE_KEY', 'ANTHROPIC_API_KEY', 'ANTHROPIC_AUTH_TOKEN', 'CLAUDE_CODE_OAUTH_TOKEN']) delete env[k];
    const r = spawnSync(process.execPath, a, { cwd: REPO, env, encoding: 'utf8', timeout: 75 * 60 * 1000, maxBuffer: 64 << 20 });
    if (!existsSync(fj)) return { lab, seed, ran: false, why: `no faults.json (exit ${r.status}): ${String(r.stderr || r.stdout || '').slice(-300)}` };
  } else if (!existsSync(fj)) return { lab, seed, ran: false, why: `no ${fj}` };
  const f = JSON.parse(readFileSync(fj, 'utf8'));
  const faults = f.faults || [];
  return { lab, seed, ran: true, out, verdict: f.verdict, faults: faults.filter((x) => x.source === 'machine'), feel: (f.feel && f.feel.rows) || [], testerErrors: faults.filter((x) => x.kind === 'tester-error').length };
}
const faultsOf = (run, kinds) => (!run || !run.ran ? null : run.faults.filter((x) => kinds.includes(x.kind)).map((x) => ({ kind: x.kind, count: x.count, detail: String(x.detail || '').slice(0, 200), where: x.where || null, scripts: x.scripts })));
const feelOf = (run, id) => (!run || !run.ran ? undefined : run.feel.find((r) => r.id === id));
// a feel row from the first lab run of this seed that measured it (every lab's run measures the whole table)
const feelAny = (seed, id, order = ['drive', 'walk', 'b3']) => { for (const l of order) { const r = feelOf(runs[`${l}-${seed}`], id); if (r && r.value != null) return r; } return undefined; };

const ALL = ['drive', 'walk', 'b3'], CAB = ['drive', 'b3'];
// The kinds, by the Finish's clauses. Each clause the tester measures is read across every lab it can happen in.
const PT_ORACLES = [
  { id: 'O1', labs: CAB, kinds: ['camera-jump'], src: "B3f Finish: 'the camera easing on getting in and out'; 'no camera jump ... against the south edge's brick'" },
  { id: 'O2', labs: CAB, kinds: ['cab-in-solid'], src: "B3f Finish: 'parked cars solid to the cab'; 'the yard's east edge walled'" },
  { id: 'O3', labs: ['b3'], kinds: ['chase-car-hits', 'chase-car-missing'], src: "B3f Finish: 'the chase car keeping its distance'" },
  { id: 'O4', labs: ALL, kinds: ['too-dark', 'black-frame'], src: "B3f Finish: 'halls and shops lit where built'; 'no ... dark picture against the south edge's brick'" },
  { id: 'O5', labs: CAB, kinds: ['cab-under-ground', 'cab-floating', 'cab-off-ground'], src: "B3f Finish: 'tyres seen from behind' (the drawn wheels on the drawn ground, B2f O1's reading); 1.2.1" },
  { id: 'O6', labs: ALL, kinds: ['frank-in-solid'], src: "B3f Finish: 'no prop in a doorway'" },
  { id: 'O7', labs: ['walk', 'b3'], kinds: ['camera-jump', 'camera-in-solid'], src: "B3f Finish: 'the on-foot camera over the shoulder against things, behind him in rooms, no jump at shop fronts'" },
  { id: 'O8', labs: ['walk', 'b3'], kinds: ['drill-not-done'], src: "B3f Finish: 'the Tight rooms drill finishable'" },
  { id: 'O9', labs: CAB, kinds: ['cannot-get-in', 'cannot-get-out'], src: "B3f Finish: 'getting back into the cab on the slope'" },
  { id: 'O10', labs: ALL, kinds: ['frank-under-ground', 'frank-floating'], src: "B3f Finish: 'Frank's feet on the ground at the caff corner'" },
  { id: 'O11', labs: CAB, kinds: ['height-jump'], src: "B3f Finish: 'no height jump at the yard's north edge'" },
  { id: 'O12', labs: ALL, kinds: ['feel-outside'], src: "B3f Finish: 'The tester's machine run on all three labs, at its feel bands, finds none of these' (a number outside a measured band of FEEL-REFS-2026-12-17)" },
];

const results = [];
const report = (id, source, pass, detail) => { results.push({ id, source, pass, detail }); console.log(`${pass ? 'PASS' : 'FAIL'} ${id} ${JSON.stringify(detail).slice(0, 600)}`); };
const runs = {};
const needLabs = new Set();
for (const o of PT_ORACLES) if (want(o.id)) o.labs.forEach((l) => needLabs.add(l));
if (want('O13') || want('O14') || want('O15')) ALL.forEach((l) => needLabs.add(l));
for (const seed of seeds) for (const lab of ALL) if (needLabs.has(lab)) runs[`${lab}-${seed}`] = playtest(lab, seed);

for (const o of PT_ORACLES) {
  if (!want(o.id)) continue;
  const per = [];
  for (const seed of seeds) for (const lab of o.labs) {
    const r = runs[`${lab}-${seed}`];
    per.push({ seed, lab, ran: !!(r && r.ran), why: r && !r.ran ? r.why : undefined, testerErrors: r && r.testerErrors, faults: faultsOf(r, o.kinds) });
  }
  report(o.id, o.src, per.every((p) => p.ran && p.faults && p.faults.length === 0), per);
}
// O13: the two fields of view as picked (his picks of 18 Dec 15:10)
if (want('O13')) {
  const per = seeds.map((seed) => {
    const car = feelAny(seed, 'M10_hfov0_deg'), walk = feelAny(seed, 'W8_hfov_walk_deg', ['walk', 'drive', 'b3']);
    const carOk = !!car && car.value != null && car.value >= CAR_FOV[0] && car.value <= CAR_FOV[1];
    const walkOk = !!walk && walk.value != null && Math.abs(walk.value - WALK_FOV) <= WALK_FOV_TOL;
    return { seed, car: car ? car.value : null, walk: walk ? walk.value : null, carOk, walkOk };
  });
  report('O13', "B3f Why and Finish: 'the two fields of view as picked': the car's at rest 75 to 83, about 78; walking 79 in place of 86 (his picks of 18 Dec 15:10)", per.every((p) => p.carOk && p.walkOk), per);
}
// O14: R2 and L2 proportional (the tester's own bands from his brief of 17 Dec, pt/lib/feel.mjs OWN)
if (want('O14')) {
  const ids = ['A_thr_share_25', 'A_thr_share_50', 'A_thr_share_75', 'A_brk_share_25', 'A_brk_share_50', 'A_brk_share_75'];
  const per = seeds.map((seed) => ({ seed, rows: ids.map((id) => { const r = feelAny(seed, id); return { id, value: r ? r.value : null, band: r ? r.band : null, inside: !!r && r.verdict === 'inside' }; }) }));
  report('O14', "B3f Finish: 'R2 and L2 proportional to how far they are pressed' (the tester's bands: a quarter, half and three-quarter press give about that share)", per.every((p) => p.rows.every((r) => r.inside)), per);
}
// O15: walking speed with the stick's tilt: faster at each larger tilt, and moving at a quarter tilt
if (want('O15')) {
  const per = seeds.map((seed) => {
    const v = [25, 50, 75, 100].map((a) => { const r = feelAny(seed, `A_walk_${a}_mps`, ['walk', 'drive', 'b3']); return r ? r.value : null; });
    const ok = v.every((x) => x != null) && v[0] > 0.1 && v[0] <= v[1] && v[1] < v[2] && v[2] < v[3]; // amended at calibration (README): a quarter may walk as slowly as a half
    return { seed, mps: v, ok };
  });
  report('O15', "B3f Finish: 'walking speed with the stick's tilt' (A_walk at 25, 50, 75 and 100% of the left stick: moving at a quarter, faster at each larger tilt)", per.every((p) => p.ok), per);
}
// O16 to O19: the Finish clauses the tester does not measure, by B3f's own plays (own.mjs; README)
const OWN = [
  ['O16', 'o16', "B3f Finish: 'brick fronts with their doors on the four opened buildings'; 'Mickey's stair not leading into an unbuilt dark flat (locked like B2f's doors)'"],
  ['O17', 'o17', "B3f Finish: 'no sentence ending in a gap on a notice'"],
  ['O18', 'o18', "B3f Finish: 'the camera with his back to a building at its door not looking down onto the road'"],
  ['O19', 'o19', "B3f Finish: 'B1's door sound (O6) heard again'"],
];
if (OWN.some(([id]) => want(id))) {
  const own = await import('./own.mjs');
  for (const [id, fn, src] of OWN) {
    if (!want(id)) continue;
    const per = [];
    for (const seed of seeds) { try { per.push({ seed, ...(await own[fn](dist, seed)) }); } catch (e) { per.push({ seed, pass: false, why: String(e && e.message || e).slice(0, 200) }); } }
    report(id, src, per.every((p) => p.pass), per);
  }
}
const out = arg('--out');
if (out) writeFileSync(out, JSON.stringify({ step: 'B3f', dist, seeds, quick, results }, null, 1));
process.exit(results.every((r) => r.pass) ? 0 : 1);
