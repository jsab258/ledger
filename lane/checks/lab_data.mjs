// B1 rehearsal data check: the labs' home, its schema, its drill rows and the coverage rows.
//   node lane/checks/lab_data.mjs
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = join(HERE, '..', '..');
let failures = 0;
const ok = (cond, what, extra) => {
  console.log((cond ? 'PASS ' : 'FAIL ') + what + (extra === undefined ? '' : ' ' + JSON.stringify(extra)));
  if (!cond) failures++;
};
const L = JSON.parse(readFileSync(join(REPO, 'data', 'labs.json'), 'utf8'));
const S = JSON.parse(readFileSync(join(REPO, 'data', 'schemas.json'), 'utf8'));
const C = readFileSync(join(REPO, 'production', 'lane', 'build-plan', 'COVERAGE-1.csv'), 'utf8');

ok(S.files && !!S.files['labs.json'], 'data/schemas.json names data/labs.json');
ok(L.clock && L.clock.realSecondsPerGameHour === 120, 'the file is on the game hour (120 real seconds)');
ok(Array.isArray(L.labs) && L.labs.length === 5, 'the menu has the five labs of 6.11.1', L.labs.map((l) => l.name));
const drills = new Map(L.drills.map((d) => [d.id, d]));
for (const l of L.labs) for (const id of l.drills) ok(drills.has(id), `${l.name}'s drill ${id} exists`);
for (const d of L.drills) {
  ok(L.labs.some((l) => l.id === d.lab), `${d.id} belongs to a lab`);
  ok(d.faces.some((f) => f.id === d.face), `${d.id}'s chosen face exists`);
  const row = C.split('\n').find((line) => line.startsWith(d.row + ','));
  ok(!!row && row.includes(',B1,'), `${d.row} is a B1 coverage row`);
}
ok(['LAB-WALK-PACE', 'LAB-WALK-TURNS', 'LAB-WALK-ROOMS'].every((r) => drills.values() && [...drills.values()].some((d) => d.row === r)), 'the three LAB rows of the B1 block are built');
ok(L.feel_rows.every((r) => ['simulator first value', 'design value', 'measured'].includes(r.source)), 'every feel row carries one of the three source labels');
ok(L.drills.every((d) => d.start && Number.isFinite(d.start.x) && Number.isFinite(d.start.y) && Number.isFinite(d.start.ang)), 'every drill has a numeric fixed start');
try {
  execFileSync('python3', [join(REPO, 'harness', 'data_validator.py'), '--data', join(REPO, 'data')], { stdio: 'pipe' });
  ok(true, 'the frozen data validator passes');
} catch (e) {
  ok(false, 'the frozen data validator passes', String(e.stdout || e.message).slice(0, 300));
}
console.log(failures ? 'DATA CHECK: ' + failures + ' failed' : 'DATA CHECK: all passed');
process.exit(failures ? 1 : 0);
