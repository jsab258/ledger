// Steering in these tests goes through the hand-driving helper (keys and stick), as a player's input does.
import { mk, run, f, cruise, DT } from './lib.mjs';
import { MPH, DEG, RAD, G } from '../src/util.js';
// tyre curve
{
  const v = mk(); const d = v.d, p = v.p;
  const mf = (rho, B, C) => { const x = B * rho; return Math.sin(C * Math.atan(x - p.shapeE * (x - Math.atan(x)))); };
  console.log('MF dry B', f(d.Bdry, 3), [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 5, 9].map(r => r + ':' + f(mf(r, d.Bdry, p.shapeC), 3)).join(' '));
  console.log('MF wet B', f(d.Bwet, 3), [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 5, 9].map(r => r + ':' + f(mf(r, d.Bwet, p.wetShapeC), 3)).join(' '));
  console.log('cornering stiffness per deg / Fz', f(p.muLat * d.Bdry * p.shapeC / d.tanAp * DEG, 3));
}
// A. ramp steer at constant speed
for (const [wet, mph] of [[0, 30], [0, 50], [0, 70], [1, 50]]) {
  const v = mk(wet); v.auto = true; v.reset(0, 0, 0, mph / MPH); const st = {};
  let maxAy = 0, rows = [], rollAtHalf = 0;
  run(v, 26, (t) => {
    cruise(v, mph / MPH, st);
    v.ctl.steer = v.handSteer(Math.min(1, Math.max(0, (t - 2) / 20)), false, DT);
    const ay = v.speed * v.yawRate / G;
    if (t > 2) maxAy = Math.max(maxAy, ay);
    if (Math.abs(t % 2.5) < DT / 2 && t > 2) rows.push(f(v.steer * RAD, 1) + 'deg:' + f(ay, 2) + 'g b' + f(v.bodySlip * RAD, 1) + ' r' + f(Math.asin(v.R[1]) * RAD, 1) + ' aF' + f((v.wheels[0].slipAngle + v.wheels[1].slipAngle) * 0.5 * RAD, 1) + ' aR' + f((v.wheels[2].slipAngle + v.wheels[3].slipAngle) * 0.5 * RAD, 1));
  });
  console.log('RAMP wet', wet, mph, 'mph  maxAy', f(maxAy, 2), 'g |', rows.join(' | '));
}
// B. lift-off in a steady corner
for (const [wet, mph, steer, hold] of [[0, 50, 0.55, true], [0, 50, 0.55, false], [0, 60, 0.6, true], [1, 45, 0.5, true], [1, 45, 0.5, false]]) {
  const v = mk(wet); v.auto = false; v.reset(0, 0, 0, mph / MPH); v.requestShift(3); const st = {};
  let ay0 = 0, yr0 = 0, maxB = 0, maxYr = 0, b3 = 0, sp3 = 0, spin = false;
  run(v, 12, (t) => {
    if (t < 7) { cruise(v, mph / MPH, st); v.ctl.steer = v.handSteer(Math.min(steer, t / 2 * steer), false, DT); ay0 = v.speed * v.yawRate / G; yr0 = v.yawRate; }
    else { v.ctl.throttle = 0; v.ctl.steer = v.handSteer(hold ? steer : 0, false, DT); maxB = Math.max(maxB, Math.abs(v.bodySlip)); maxYr = Math.max(maxYr, v.yawRate); if (Math.abs(v.bodySlip) > 45 * DEG) spin = true; }
    if (Math.abs(t - 8.5) < DT / 2) { b3 = v.bodySlip; sp3 = v.speed; }
  });
  console.log('LIFT wet', wet, mph, 'mph steer', steer, hold ? 'held' : 'released', '| before ay', f(ay0, 2), 'g yaw', f(yr0 * RAD, 1), '| after: peak yaw', f(maxYr * RAD, 1), 'deg/s peak slip', f(maxB * RAD, 1), 'deg; at +1.5s slip', f(b3 * RAD, 1), 'speed', f(sp3 * MPH, 0), spin ? 'SPIN' : 'ok');
}
// C. handbrake turn
for (const [wet, mph] of [[0, 30], [1, 30], [0, 45]]) {
  const v = mk(wet); v.reset(0, 0, 0, mph / MPH); v.requestShift(2);
  let h1 = 0, maxB = 0;
  run(v, 4, (t) => { v.ctl.throttle = t < 0.5 ? 0.3 : 0; v.ctl.steer = v.handSteer(t > 0.5 && t < 2.0 ? 1 : 0, false, DT); v.ctl.handbrake = t > 0.7 && t < 1.6 ? 1 : 0; maxB = Math.max(maxB, Math.abs(v.bodySlip)); if (Math.abs(t - 2.5) < DT / 2) h1 = v.heading; });
  console.log('HANDBRAKE wet', wet, mph, 'mph: heading change at 2.5s', f(h1 * RAD, 0), 'deg, max body slip', f(maxB * RAD, 0), 'final speed', f(v.speed * MPH, 0), 'heading end', f(v.heading * RAD, 0));
}
// D. keyboard lane change (digital steering)
for (const [wet, mph] of [[0, 30], [0, 50], [0, 70], [1, 30], [1, 50], [1, 70], [2, 60]]) {
  const v = mk(wet); v.auto = true; v.reset(0, 0, 0, mph / MPH); const st = {};
  let maxAy = 0, maxB = 0, maxSteer = 0, xMax = 0;
  run(v, 8, (t) => { cruise(v, mph / MPH, st); const tt = t - 1; v.ctl.steer = v.handSteer(tt > 0 && tt < 0.4 ? 1 : tt > 0.5 && tt < 0.9 ? -1 : 0, false, DT); maxAy = Math.max(maxAy, Math.abs(v.speed * v.yawRate / G)); maxB = Math.max(maxB, Math.abs(v.bodySlip)); maxSteer = Math.max(maxSteer, Math.abs(v.steer)); xMax = Math.max(xMax, Math.abs(v.pos[0])); });
  console.log('LANECHANGE wet', wet, mph, 'mph: lateral move', f(v.pos[0], 2), 'm (max', f(xMax, 2), ') peak ay', f(maxAy, 2), 'g peak slip', f(maxB * RAD, 1), 'deg peak steer', f(maxSteer * RAD, 1), 'end heading', f(v.heading * RAD, 1), 'end yawrate', f(v.yawRate * RAD, 2));
}
// E. power-on in a corner, 2nd gear
for (const wet of [0, 1]) {
  const v = mk(wet); v.auto = false; v.reset(0, 0, 0, 28 / MPH); v.requestShift(2); const st = {};
  let ayA = 0, ayB = 0, kap = 0, aF = 0;
  run(v, 9, (t) => { if (t < 6) { cruise(v, 28 / MPH, st); ayA = v.speed * v.yawRate / G; } else { v.ctl.throttle = 1; kap = Math.max(kap, v.wheels[0].kap, v.wheels[1].kap); } v.ctl.steer = v.handSteer(Math.min(0.7, t / 2 * 0.7), false, DT); if (Math.abs(t - 7) < DT / 2) { ayB = v.speed * v.yawRate / G; aF = (v.wheels[0].slipAngle + v.wheels[1].slipAngle) / 2; } });
  console.log('POWER-ON wet', wet, ': ay steady', f(ayA, 2), 'g -> 1 s after flooring it', f(ayB, 2), 'g, max wheel slip', f(kap, 2), 'front slip angle', f(aF * RAD, 1));
}
