// Runs every drive headless with the default settings and writes the files that are published beside the page:
//   round3/results.json            the results file from "Run all" (format ledger-driving-result-1, target_set "game")
//   round3/telemetry/<run>.csv     one telemetry file per run
//   round3/settings.json           the settings the run used (the defaults, automatic gearbox, mild driver aids)
//   round3/CHANGELOG.md            the dated note, written from the numbers just measured
//   round3/published.json          what the build puts into the page for its notes (results, digest, file list)
// Part B's measured lines (enter and exit times, traffic counts, the chase) come from round3/partb.json, written
// by test/partb.mjs; without that file the note covers part A only.
// Run it again after any change to the car, then rebuild:  node test/publish.mjs && node build.mjs
import fs from 'fs';
import { mkRig } from './drives.mjs';
import { runAll, DRIVE_IDS } from '../src/drives.js';
import { Results, settingsJSON } from '../src/results.js';
import { defaultParams } from '../src/params.js';
import { METRICS, checkTarget, FIRST_TARGETS, DEFAULT_SET, REFERENCE_SET } from '../src/targets.js';
import { robust } from './robust.mjs';
import { character, characterFaults } from './character.mjs';
import { SLALOM } from '../src/testground.js';
import { MPH } from '../src/util.js';

const set = DEFAULT_SET, ref = REFERENCE_SET, date = process.argv[2] || new Date().toISOString().slice(0, 10);
const S = runAll(mkRig(), DRIVE_IDS), R = new Results(); R.take(S, DRIVE_IDS, 1);
fs.rmSync('round3/telemetry', { recursive: true, force: true }); fs.mkdirSync('round3/telemetry', { recursive: true });
const results = R.resultsJSON(set), files = R.csvFiles(null, 'round3/telemetry/'); let bytes = 0;
for (const f of files) { fs.writeFileSync(f.name, f.text); bytes += f.text.length; }
fs.writeFileSync('round3/results.json', JSON.stringify(results, null, 1) + '\n');
const settings = settingsJSON(defaultParams(), 'default', set, 1); settings.date = date + 'T00:00:00.000Z';
fs.writeFileSync('round3/settings.json', JSON.stringify(settings, null, 1) + '\n');
const digest = R.digest(null);
const partb = fs.existsSync('round3/partb.json') ? JSON.parse(fs.readFileSync('round3/partb.json', 'utf8')) : null;
const list = ['round3/CHANGELOG.md', 'round3/results.json', 'round3/settings.json'].concat(files.map((f) => f.name), partb ? ['round3/partb.json'] : [], ['source/README.md']);
const mm = results.metrics, lab = (k) => METRICS.find((M) => M.key === k).label.toLowerCase();
const fmtM = (M, v) => (v == null ? 'no result' : typeof v === 'boolean' ? (v ? 'yes' : 'no') : v.toFixed(M.dec) + (M.unit ? ' ' + M.unit : ''));
const count = (m, st, which) => METRICS.filter((M) => checkTarget(st, M.key, m[M.key]) === which);
// the same telemetry against the reference set
const refOut = count(mm, ref, 'out'), refIn = count(mm, ref, 'in');
// the bare car: the same drives with the driver aids off
const bare = runAll(mkRig({}, 0), DRIVE_IDS).metrics(), bareOut = count(bare, set, 'out'), bareIn = count(bare, set, 'in');
const noaids = `With the driver aids switched off in the drives (the bare car), ${bareIn.length} of ${bareIn.length + bareOut.length} game targets are met` + (bareOut.length ? '. Outside: ' + bareOut.map((M) => `${lab(M.key)} ${fmtM(M, bare[M.key])} against ${FIRST_TARGETS[set][M.key][0]} to ${FIRST_TARGETS[set][M.key][1]}`).join('; ') + '. Without anti-lock the brakes use more of the tyres\' grip (on a wet road the wheels lock), which shortens the dry stops by about a tenth and the wet ones by a little less, so the wet to dry ratio falls.' : '.');
// which numbers sit close to an edge of their range, and how easily a small change of the settings tips one out
const rb = robust(40, 3, undefined, set);
const tipped = Object.keys(rb.by).sort((x, y) => rb.by[y] - rb.by[x]).map((k) => lab(k) + ' in ' + rb.by[k]);
const T0 = FIRST_TARGETS[set], edgeOf = (k) => { const v = Math.abs(mm[k]), [lo, hi] = T0[k]; return Math.min(v - lo, hi - v) / (hi - lo); };
const near = Object.keys(T0).filter((k) => mm[k] != null && !/^M10/.test(k)).sort((x, y) => edgeOf(x) - edgeOf(y)).slice(0, 4);
const edges = `Closest to an edge of its range: ` + near.map((k) => `${lab(k)} (${Math.abs(mm[k]).toFixed(METRICS.find((M) => M.key === k).dec)} in ${T0[k][0]} to ${T0[k][1]})`).join(', ') + `. `
  + `A check that nudges all ${rb.settings} handling settings at random by up to ${rb.percent} percent at once (test/robust.mjs) put a number outside its range in ${rb.fails} of ${rb.trials} trials` + (tipped.length ? ': ' + tipped.join(', ') + '. These are the numbers to watch when the settings are changed.' : '.');
// the character the brief asks to keep, measured
const ch = character({}, 1), chFaults = characterFaults(ch);
const charLine = `Character, measured (test/character.mjs): at the limit the front tyres slip ${ch.usLimit.toFixed(1)} degrees more than the rear at ${ch.limitG.toFixed(2)} g, so the front lets go first; lifting off mid-corner tightens the path by ${(ch.tuck * 100).toFixed(0)} percent (${(ch.wetTuck * 100).toFixed(0)} in the wet) with the tail moving ${ch.liftSlip.toFixed(1)} degrees; power mid-corner opens the path by ${(ch.powerPush * 100).toFixed(0)} percent; a 60 mph lane change on the keys swings the tail ${ch.lcSlip.toFixed(0)} degrees dry and ${ch.lcWetSlip.toFixed(0)} wet and settles in about ${ch.lcSettle.toFixed(1)} s. ` + (chFaults.length ? 'Not as wanted: ' + chFaults.join('; ') + '.' : 'Nothing snaps or spins in these checks.');
// the slalom has no target, but its result is a narrow pass or fail, so say how narrow
let slalom = '';
{
  const T = S.runs['D4-30'];
  if (T) {
    const c = T.c; let pk = 0, lo = 1e9, hi = 0;
    for (let i = 0; i < T.n; i++) if (T.phaseAt(i) === 'cones' && Math.abs(c.lat_g[i]) > pk) pk = Math.abs(c.lat_g[i]);
    for (let k = 0; k < SLALOM.n; k++) { const yc = SLALOM.y0 + k * SLALOM.gap; let best = 1e9; for (let i = 0; i < T.n; i++) { const d = Math.hypot(c.x[i], c.y[i] - yc); if (d < best) best = d; } if (best < lo) lo = best; if (best > hi) hi = best; }
    const less = runAll(mkRig({ muLat: defaultParams().muLat * 0.98 }), ['D4']).metrics()['M5.slalom_max_clean_mph'], top = mm['M5.slalom_max_clean_mph'];
    slalom = `In the slalom at 30 mph the car pulls a peak of ${pk.toFixed(2)} g between the cones, and the script's pure pursuit steering passes ${lo.toFixed(1)} to ${hi.toFixed(1)} m wide of them where the path asks for 1.2 m. `
      + (top == null ? 'No speed is clean.' : `Highest clean speed ${top} mph` + (less === top ? ', and the same with 2 percent less sideways tyre grip.' : `; with 2 percent less sideways tyre grip it is ${less == null ? 'no longer clean at any speed' : less + ' mph'}, so read it as a narrow pass.`));
  }
}
// the speed each braking run really starts from: the steady rule allows 0.25 m/s either side of the set speed
let entry = '';
{
  const at = (n) => { const T = S.runs[n], k = T ? T.firstOf('brake') : -1; return k < 0 ? null : (T.c.speed[k] * MPH).toFixed(2); };
  const dry = ['D2-30', 'D2-50', 'D2-70'].map(at), wetS = ['D2-wet-30', 'D2-wet-50', 'D2-wet-70'].map(at);
  if (dry.every((v) => v != null) && wetS.every((v) => v != null)) entry = `Braking starts on the row where the car has been steady for 2 s, and steady allows 0.25 m/s either side of the set speed: the dry runs start from ${dry.join(', ')} mph and the wet runs from ${wetS.join(', ')} mph, each still easing down toward its set speed.`;
}
const pbLines = partb ? partb.lines : [];
fs.writeFileSync('round3/published.json', JSON.stringify({ date, digest, results, reference_set: ref, noaids, edges: edges + ' ' + charLine, slalom, entry, partb: pbLines, files: list }) + '\n');
// ---- the changelog note, written from the numbers just measured
{
  const m = results.metrics, T = FIRST_TARGETS[set], TR = FIRST_TARGETS[ref];
  const met = count(m, set, 'in'), miss = count(m, set, 'out'), free = count(m, set, 'none');
  const rng = (t) => (t ? t[0] + ' to ' + t[1] : 'no target');
  const row = (M) => `| \`${M.key}\` | ${M.label} | ${fmtM(M, m[M.key])} | ${rng(T[M.key])} | ${TR[M.key] ? rng(TR[M.key]) + (checkTarget(ref, M.key, m[M.key]) === 'in' ? ', inside' : ', outside') : 'no target'} | ${bare[M.key] == null ? 'no result' : fmtM(M, bare[M.key])} |`;
  const d = new Date(date + 'T12:00:00Z'), nice = d.getUTCDate() + ' ' + ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][d.getUTCMonth()] + ' ' + d.getUTCFullYear();
  const text = fs.readFileSync('test/changelog3.md', 'utf8');
  const fill = { DATE: nice, SET: set, REF: ref, MET_N: String(met.length), ALL_N: String(met.length + miss.length),
    MET_ROWS: met.map(row).join('\n'), MISS: miss.length ? '| Key | Measured | Result | Game target | Ordinary set, for reference | Aids off |\n| --- | --- | --- | --- | --- | --- |\n' + miss.map(row).join('\n') : 'None. Every targeted number is inside its range.', MISS_N: miss.length ? String(miss.length) : 'none',
    FREE_ROWS: free.map(row).join('\n'), REF_LINE: `Against the ${ref} set, for reference only: ${refIn.length} inside, ${refOut.length} outside. That is expected: the game set asks for a quicker, grippier car than the ordinary set describes.`,
    NOAIDS: noaids, EDGES: edges, CHARACTER: charLine, SLALOM: slalom, ENTRY: entry, FILES_N: String(files.length), STEPS: String(S.steps), DIGEST: digest,
    PARTB: partb ? partb.markdown : 'Part B (on foot, traffic that reacts, damage stages and the police chase) is not in this version yet. It follows in the next publish of this round.' };
  fs.writeFileSync('round3/CHANGELOG.md', text.replace(/\{\{(\w+)\}\}/g, (all, k) => { if (!(k in fill)) throw new Error('changelog3.md asks for an unknown value: ' + k); return fill[k]; }));
}
let inside = 0, out = [];
for (const M of METRICS) { const st = checkTarget(set, M.key, results.metrics[M.key]); if (st === 'in') inside++; else if (st === 'out') out.push(M.key + '=' + results.metrics[M.key]); }
console.log(`${files.length} telemetry files, ${(bytes / 1e6).toFixed(1)} MB, ${S.steps} steps, digest ${digest}`);
console.log(`${inside} targets inside, ${out.length} outside the ${set} set` + (out.length ? ': ' + out.join(', ') : ''));
