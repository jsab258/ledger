// B2f builder's probe: reads a frozen-playtester run's faults.json (test/oracles/B2f/pt) by the B2f oracles' own
// fault kinds (copied from test/oracles/B2f/run.mjs PT_ORACLES, read-only there), so the halves a run made with
// --only leaves out (O9 and O11 on one lab, O4 and O5's playtester halves) are read the same way run.mjs reads them.
// Machine faults only, as b2flib.mjs playtest() keeps them. Prints one line per oracle: PASS/FAIL, kinds, counts.
//   node test/builder/b2f-faults.mjs FAULTS.json [walk|drive]
import { readFileSync } from 'node:fs';

const [file, labArg] = process.argv.slice(2);
if (!file) {
  console.error('usage: b2f-faults.mjs FAULTS.json [walk|drive]');
  process.exit(2);
}
const f = JSON.parse(readFileSync(file, 'utf8'));
const lab = labArg || (/drive/.test(file) ? 'drive' : 'walk');
const machine = (f.faults || []).filter((x) => x.source === 'machine');
const KINDS = [
  ['O1', 'drive', ['cab-under-ground', 'cab-floating', 'cab-off-ground']],
  ['O2', 'drive', ['placeholder-slab']],
  ['O3', 'drive', ['placeholder-boxes']],
  ['O4', 'drive', ['camera-ignores-stick', 'camera-ignores-mouse', 'camera-no-full-turn']],
  ['O5', 'drive', ['cannot-get-out']],
  ['O6', 'drive', ['camera-in-solid']],
  ['O8', 'walk', ['too-dark', 'black-frame']],
  ['O9', 'both', ['frank-in-solid', 'cab-in-solid']],
  ['O10', 'walk', ['camera-jump']],
  ['O11', 'both', ['frank-under-ground', 'frank-floating']],
  ['O12', 'drive', ['list-never-say'], /is (?:clipped|knocked down) by the cab/],
];
console.log(`${file}: verdict ${f.verdict}, ${machine.length} machine fault kinds, tester errors ${(f.faults || []).filter((x) => x.kind === 'tester-error').length}`);
for (const [id, l, kinds, re] of KINDS) {
  if (l !== 'both' && l !== lab) continue;
  const hit = machine.filter((x) => kinds.includes(x.kind) && (!re || re.test(String(x.detail || '') + ' ' + String(x.title || ''))));
  console.log(`${hit.length ? 'FAIL' : 'PASS'} ${id} (${lab}) ${hit.map((x) => `${x.kind} x${x.count}: ${String(x.detail || '').slice(0, 160)}`).join(' | ')}`);
}
const others = machine.filter((x) => !KINDS.some(([, , k]) => k.includes(x.kind)));
if (others.length) console.log('not read by B2f: ' + others.map((x) => `${x.kind} x${x.count}`).join(', '));
