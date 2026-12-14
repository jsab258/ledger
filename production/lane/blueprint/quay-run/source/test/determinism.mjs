// Repeatability: the same drive must give exactly the same numbers on every run, whatever ran before it and
// however the physics steps are split across frames.   node test/determinism.mjs
import { mkRig } from './drives.mjs';
import { runAll, Session, DRIVE_IDS } from '../src/drives.js';
import { utf8, crc32, hex8 } from '../src/zip.js';
let fails = 0; const ok = (name, cond, extra = '') => { if (!cond) fails++; console.log((cond ? 'ok   ' : 'FAIL ') + name + (extra ? '  ' + extra : '')); };
const sig = (S) => { const o = {}; for (const n of S.order) o[n] = hex8(crc32(utf8(S.runs[n].toCSV()))); return o; };
const same = (a, b) => Object.keys(a).filter((k) => a[k] !== b[k]);
// 1. two fresh cars
const A = sig(runAll(mkRig())), B = sig(runAll(mkRig()));
ok('all drives twice on fresh cars: identical files', Object.keys(A).length > 10 && same(A, B).length === 0, Object.keys(A).length + ' files ' + same(A, B).join(','));
// 2. the same car again, drives in reverse order, each drive after the others
const rig = mkRig(), C = sig(runAll(rig, DRIVE_IDS.slice().reverse())), D = sig(runAll(rig, DRIVE_IDS));
ok('same car, reverse order: identical files', same(A, C).length === 0, same(A, C).join(','));
ok('same car, third time: identical files', same(A, D).length === 0, same(A, D).join(','));
// 3. steps split across "frames" in awkward sizes, as a slow or fast frame rate would
{ const S = new Session(mkRig(), ['D5', 'D7', 'D3']); let i = 0; const sizes = [1, 2, 7, 13, 0, 3, 240, 5, 1, 1, 60]; while (S.advance(sizes[i++ % sizes.length])) { /* next frame */ } const E = sig(S);
  ok('steps split unevenly across frames: identical files', ['D5', 'D7', 'D3'].every((n) => E[n] === A[n]), JSON.stringify(E)); }
// 4. a car that has been thrown about first: driven hard, left in fourth gear with aids on, steering wound on, "damaged"
{ const r = mkRig(), car = r.car; r.reset(0); car.assists = 1; car.auto = false;
  for (let k = 0; k < 2400; k++) { const c = car.ctl; c.throttle = 1; c.steer = Math.sin(k / 50); c.brake = k % 500 > 450 ? 1 : 0; c.handbrake = k % 700 > 650 ? 1 : 0; if (k % 300 === 299) c.shiftUp = true; car.step(1 / 120); }
  car.steerBias = 0.03; car.powerScale = 0.88; r.cam.mode = 1; r.cam.kick = 0.04;
  const F = sig(runAll(r, ['D1', 'D6', 'D7', 'D8']));
  ok('after the car was thrown about and "damaged": identical files', ['D1', 'D6', 'D7', 'D8'].every((n) => F[n] === A[n]), JSON.stringify(F)); }
console.log(fails ? fails + ' FAILED' : 'all passed');
process.exit(fails ? 1 : 0);
