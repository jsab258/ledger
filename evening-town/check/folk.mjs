// One set of rules in three languages. The golden table (ue-probe/perception-golden, written by the C# Core, answered by
// the C++ in core-port-test) holds a grid of plain values for every rule both have; here the living town's own
// src/game/pieces/folk.js answers the same rows. Then data/tune.json against the numbers the C# keeps as names.
//   node evening-town/check/folk.mjs
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { PIECE } from '../../src/game/pieces/folk.js';
import { TUNE as N } from '../../src/game/tune/folk.js';
const ROOT = path.resolve(import.meta.dirname, '..', '..'), F = PIECE.fns, yes = (x) => x === '1', n = Number;
const dir = path.join(ROOT, 'ue-probe', 'perception-golden');
const rows = readdirSync(dir).filter((f) => f.startsWith('part-')).sort().map((f) => readFileSync(path.join(dir, f), 'utf8')).join('').split('\n').filter((l) => l.startsWith('Folk|')).map((l) => l.replace('\r', '').split('|'));
const ASK = {
  caughtFace: (a) => F.caught({ metres: n(a[0]), light: n(a[1]), knows: yes(a[2]), faceTimes: n(a[3]) }),
  caught: (a) => F.caught({ metres: n(a[0]), light: n(a[1]), knows: yes(a[2]), view: yes(a[3]), turned: yes(a[4]), still: yes(a[5]), plain: yes(a[6]) }),
  sureOf: (a) => (n(a[0]) > 5 ? F.sureOf(5) : F.sureOf(n(a[0]))),
  passes: (a) => F.passes({ sure: n(a[0]), tie: n(a[1]), mouth: n(a[2]) }),
  wouldReport: (a) => F.wouldReport({ law: n(a[0]), nerve: n(a[1]), regard: n(a[2]), serious: n(a[3]), ownStreet: yes(a[4]), victim: yes(a[5]), menace: n(a[6]), threatened: a[7] === 'threatened', afraid: a[7] === 'afraid' }),
  yields: (a) => F.yields(n(a[0]), n(a[1])),
  takesMoney: (a) => F.takesMoney({ greed: n(a[0]), law: n(a[1]), weeks: n(a[2]), serious: n(a[3]) }),
  cause: (a) => F.cause({ victim: yes(a[0]), named: yes(a[1]), described: yes(a[2]), foundOnly: yes(a[3]), cut: yes(a[4]) }),
  officer: (a) => F.officer({ cause: a[0], act: a[1], watchOn: yes(a[2]), cut: yes(a[3]), warned: yes(a[4]), asked: yes(a[5]) }).does,
  runDown: (a) => F.officer({ cause: a[0], act: 'run', watchOn: yes(a[1]), caught: true }).does,
  roll: (a) => F.roll(n(a[0]), a[1]),
};
const count = {}, bad = [];
for (const r of rows) {
  const [, fn, ...rest] = r, want = rest.pop();
  if (!ASK[fn]) { bad.push('no answer for ' + fn); continue; }
  const got = ASK[fn](rest), ok = typeof got === 'boolean' ? got === yes(want) : typeof got === 'number' ? Math.abs(got - n(want)) < 1e-9 : got === want;
  count[fn] = (count[fn] || 0) + 1;
  if (!ok) bad.push(`${fn}(${rest.join(', ')}): the Core says ${want}, folk.js ${got}`);
}
// the Core keeps its numbers as names: they must be the data's
const cs = readFileSync(path.join(ROOT, 'ledger', 'Assets', 'Scripts', 'Core', 'Folk.cs'), 'utf8'), NAMES = { ShapeAt: N.sight.shapeAt, MarkAt: N.sight.markAt, FaceAt: N.sight.faceAt, KnownAt: N.sight.knownAt, StillShapeOnlyBeyond: N.sight.stillShapeOnlyBeyond, HopTimes: N.tell.hopTimes, Floor: N.tell.floor, MouthBase: N.tell.mouthBase, MouthShare: N.tell.mouthShare, TellsStrangersFromMouth: N.tell.tellsStrangersFromMouth, StrangerTie: N.tell.strangerTie, ClosedMouth: N.tell.closedMouth, ClosedNeedsTie: N.tell.closedNeedsTie, Bar: N.report.bar, Base: N.report.base, SeriousTimes: N.report.seriousTimes, SeriousMiddle: N.report.seriousMiddle, OwnStreet: N.report.ownStreet, VictimAdds: N.report.victimAdds, FearTimes: N.report.fearTimes, RegardFrom: N.report.regardFrom, Menace: N.report.menace };
for (const k in NAMES) {
  const m = new RegExp('\\b' + k + ' = ([0-9.]+)').exec(cs);
  if (!m || Math.abs(+m[1] - NAMES[k]) > 1e-12) bad.push(`the number ${k}: the Core has ${m && m[1]}, data/tune.json ${NAMES[k]}`);
}
for (const b of bad.slice(0, 12)) console.log('  ' + b);
console.log(`${rows.length} rows of ${Object.keys(count).length} rules (${Object.entries(count).map(([k, v]) => k + ' ' + v).join(', ')}) and ${Object.keys(NAMES).length} numbers: ${bad.length} differ between the C# Core and the living town`);
process.exitCode = bad.length || !rows.length ? 1 : 0;
