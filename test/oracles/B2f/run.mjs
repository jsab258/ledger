// B2f oracles: node test/oracles/B2f/run.mjs DIST [--out RESULT.json] [--seed N] [--only O1,O7] [--quick] [--own]
// Each oracle names its source line (STAGE-1-PROMPT heading 5 B2f, its Finish). README.md has the table.
import { writeFileSync } from 'node:fs';
import { SEEDS, playtest, faultsOf, walkDrills, bannerSeparated, brakeLamps, resetClash, cabCamera, yardReset } from './b2flib.mjs';
const args = process.argv.slice(2);
const arg = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const dist = args[0];
if (!dist) { console.error('usage: run.mjs DIST [--out R.json] [--seed N] [--only O1,O7] [--quick]'); process.exit(2); }
const seeds = arg('--seed') ? [Number(arg('--seed'))] : SEEDS;
const only = arg('--only') ? new Set(arg('--only').split(',')) : null;
const quick = args.includes('--quick') || process.env.B2F_QUICK === '1';
const want = (id) => !only || only.has(id);
const ownOnly = args.includes('--own'); // the oracle's own plays alone (O4b, O5's Reset row, O7, O8b, O13): scratch and calibration runs

// verifier's first values (calibrated in README.md)
export const DARK_SHARE_MAX = 0.55, MEAN_LUM_MIN = 40; // the playtester's own too-dark thresholds (pt/lib/probe.js cfg)
export const BRAKE_RED_GAIN = 150;
export const LOOK_DZ_MIN = 0.3, TURNED_MIN_DEG = 45, EASED_MAX_DEG = 25; // O4b: the verifier's first values (the source says up and down, and 'easing back behind after a pause') // lit lamps add at least this many saturated red pixels at 1280 by 720 behind the cab

const PT_ORACLES = [
  { id: 'O1', lab: 'drive', kinds: ['cab-under-ground', 'cab-floating', 'cab-off-ground'], src: "B2f Finish: 'the cab's wheels within 0.15 m of the drawn ground on every slope and rise of the yard ... never floating' (1.2.1)" },
  { id: 'O2', lab: 'drive', kinds: ['placeholder-slab'], src: "B2f Finish: 'no flat near-black face low at the cab's ends'" },
  { id: 'O3', lab: 'drive', kinds: ['placeholder-boxes'], src: "B2f Finish: 'no plain eight-corner box seen through the cab's glass'" },
  { id: 'O4', lab: 'drive', kinds: ['camera-ignores-stick', 'camera-ignores-mouse', 'camera-no-full-turn'], src: "B2f Finish: 'the right stick and the mouse turn the camera all the way round the cab' (1.2.2)" },
  { id: 'O5', lab: 'drive', kinds: ['cannot-get-out'], src: "B2f Finish: 'getting out by pad and by keys on flat ground, a slope and against a wall, Reset on a button that clashes with nothing' (6.11.1)" },
  { id: 'O6', lab: 'drive', kinds: ['camera-in-solid'], src: "B2f Finish: 'the camera never inside a solid when the cab reverses into a wall' (1.2.2)" },
  { id: 'O8', lab: 'walk', kinds: ['too-dark', 'black-frame'], src: "B2f Finish: 'every street drill readable (the playtester's too-dark check passes)'; B1 finding 1 (review 12)" },
  { id: 'O9', lab: 'both', kinds: ['frank-in-solid', 'cab-in-solid'], src: "B2f Finish: 'no drill start inside a solid'" },
  { id: 'O10', lab: 'walk', kinds: ['camera-jump'], src: "B2f Finish: 'the re-centre drill without a camera jump' (6.11.2)" },
  { id: 'O11', lab: 'both', kinds: ['frank-under-ground', 'frank-floating'], src: "B2f Finish: 'Frank's feet on the drawn ground'" },
  { id: 'O12', lab: 'drive', kinds: ['list-never-say'], re: /is (?:clipped|knocked down) by the cab/, src: "B2f Finish: 'no crash line about people out of sight in the yard'" },
];
const results = [];
const report = (id, source, pass, detail) => { results.push({ id, source, pass, detail }); console.log(`${pass ? 'PASS' : 'FAIL'} ${id} ${JSON.stringify(detail).slice(0, 600)}`); };

const runs = {};
const needDrive = !ownOnly && PT_ORACLES.some((o) => want(o.id) && o.lab !== 'walk'), needWalk = !ownOnly && PT_ORACLES.some((o) => want(o.id) && o.lab !== 'drive');
for (const seed of seeds) {
  if (needDrive) runs[`drive-${seed}`] = playtest(dist, 'drive', seed, { quick });
  if (needWalk) runs[`walk-${seed}`] = playtest(dist, 'walk', seed, { quick });
}
for (const o of PT_ORACLES) {
  if (!want(o.id)) continue;
  if (o.id === 'O5') { const x = resetClash(); report('O5b', o.src, x.padKnown && x.clashes.length === 0, x); const y = []; for (const seed of seeds) y.push(await yardReset(dist, seed)); report('O5c', o.src, y.every((r) => r.pass), y); }
  if (ownOnly) continue;
  const per = [];
  for (const seed of seeds) for (const lab of o.lab === 'both' ? ['drive', 'walk'] : [o.lab]) {
    const r = runs[`${lab}-${seed}`];
    const f = faultsOf(r, o.kinds, o.re || null);
    per.push({ seed, lab, ran: !!(r && r.ran), why: r && !r.ran ? r.why : undefined, testerErrors: r && r.testerErrors, faults: f });
  }
  let extra = null, extraOk = true;
  if (o.id === 'O4') { extra = per.map((p) => runs[`drive-${p.seed}`] && runs[`drive-${p.seed}`].camera); }
  report(o.id, o.src, per.every((p) => p.ran && p.faults && p.faults.length === 0) && extraOk, { per, extra });
}
if (want('O4')) {
  const per = [];
  for (const seed of seeds) per.push(await cabCamera(dist, seed));
  report('O4b', "B2f Finish: 'the right stick ... turn the camera all the way round the cab, up and down too, easing back behind after a pause' (1.2.2)", per.every((r) => !r.error && r.pageErrors === 0 && r.upDz !== null && r.downDz !== null && Math.abs(r.upDz) >= LOOK_DZ_MIN && Math.abs(r.downDz) >= LOOK_DZ_MIN && Math.sign(r.upDz) !== Math.sign(r.downDz) && r.turnedDeg >= TURNED_MIN_DEG && r.afterDeg <= EASED_MAX_DEG), per);
}
if (want('O7')) {
  const per = [];
  for (const seed of seeds) {
    const r = await brakeLamps(dist, seed);
    r.gain = r.rest && r.braking ? r.braking.red - r.rest.red : null;
    per.push(r);
  }
  report('O7', "B2f Finish: 'the brake lamps lit while braking'; B2 finding 2 (review 13)", per.every((r) => r.gain !== null && r.gain >= BRAKE_RED_GAIN && !r.error && r.pageErrors === 0), per);
}
if (want('O8') || want('O13')) {
  const per = [];
  for (const seed of seeds) per.push({ seed, drills: await walkDrills(dist, seed) });
  if (want('O8')) report('O8b', "B2f Finish: 'every street drill readable'; B1 finding 1 (review 12): each drill's picture 120 steps after its start", per.every((p) => p.drills.every((d) => !d.error && d.pixels && d.pixels.nearBlack <= DARK_SHARE_MAX && d.pixels.lumaMean >= MEAN_LUM_MIN)), per.map((p) => ({ seed: p.seed, drills: p.drills.map((d) => ({ drill: d.drill, pixels: d.pixels, error: d.error })) })));
  if (want('O13')) report('O13', "B2f Finish: 'the drill banner's name and cue separated'", per.every((p) => p.drills.every((d) => !d.error && bannerSeparated(d, d.name))), per.map((p) => ({ seed: p.seed, banners: p.drills.map((d) => ({ drill: d.drill, banner: d.banner, error: d.error })) })));
}
const out = arg('--out');
if (out) writeFileSync(out, JSON.stringify({ step: 'B2f', dist, seeds, quick, results }, null, 1));
process.exit(results.every((r) => r.pass) ? 0 : 1);
