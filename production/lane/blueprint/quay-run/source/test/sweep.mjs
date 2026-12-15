// Steering in these tests goes through the hand-driving helper (keys and stick), as a player's input does.
import { mk, run, f, cruise, DT } from './lib.mjs';
import { MPH, DEG, RAD, G } from '../src/util.js';
function evalSetup(over, label) {
  const out = [label];
  // steady state at 50 mph: ramp
  {
    const v = mk(0, over); v.auto = true; v.reset(0, 0, 0, 50 / MPH); const st = {}; let us = 0, lim = 0, rr = 1e9, roll = 0, innerMin = 1e9;
    run(v, 26, (t) => { cruise(v, 50 / MPH, st); v.ctl.steer = v.handSteer(Math.min(1, Math.max(0, (t - 2) / 20)), false, DT); const ay = v.speed * v.yawRate / G; const aF = (v.wheels[0].slipAngle + v.wheels[1].slipAngle) / 2, aR = (v.wheels[2].slipAngle + v.wheels[3].slipAngle) / 2; if (Math.abs(ay - 0.6) < 0.01) { us = (aF - aR) * RAD; roll = Math.asin(v.R[1]) * RAD; } if (t > 22) { lim = ay; innerMin = Math.min(innerMin, v.wheels[2].Fz); } });
    out.push('US@0.6g ' + f(us, 2) + 'deg roll ' + f(roll, 1) + ' limit ' + f(lim, 2) + 'g innerRearFz ' + f(innerMin, 0));
  }
  for (const [wet, mph, steer] of [[0, 50, 0.6], [1, 45, 0.55], [2, 40, 0.55]]) {
    const v = mk(wet, over); v.auto = false; v.reset(0, 0, 0, mph / MPH); v.requestShift(mph > 47 ? 3 : 2); const st = {};
    let maxB = 0, spin = false, ay0 = 0, tb = 0;
    run(v, 12, (t) => { if (t < 7) { cruise(v, mph / MPH, st); v.ctl.steer = v.handSteer(Math.min(steer, t / 2 * steer), false, DT); ay0 = v.speed * v.yawRate / G; } else { v.ctl.throttle = 0; v.ctl.steer = v.handSteer(steer, false, DT); if (Math.abs(v.bodySlip) > maxB) { maxB = Math.abs(v.bodySlip); tb = t - 7; } if (Math.abs(v.bodySlip) > 50 * DEG) spin = true; } });
    out.push('LIFT w' + wet + ' ay' + f(ay0, 2) + ' slip ' + f(maxB * RAD, 1) + '@' + f(tb, 1) + 's' + (spin ? ' SPIN' : ''));
  }
  // lift then release steering at +0.5 s (keyboard driver reaction)
  for (const [wet, mph, steer] of [[0, 50, 0.6], [1, 45, 0.55]]) {
    const v = mk(wet, over); v.auto = false; v.reset(0, 0, 0, mph / MPH); v.requestShift(mph > 47 ? 3 : 2); const st = {};
    let maxB = 0, spin = false;
    run(v, 13, (t) => { if (t < 7) { cruise(v, mph / MPH, st); v.ctl.steer = v.handSteer(Math.min(steer, t / 2 * steer), false, DT); } else { v.ctl.throttle = 0; v.ctl.steer = v.handSteer(t < 7.6 ? steer : 0, false, DT); maxB = Math.max(maxB, Math.abs(v.bodySlip)); if (Math.abs(v.bodySlip) > 50 * DEG) spin = true; } });
    out.push('LIFT+release w' + wet + ' slip ' + f(maxB * RAD, 1) + (spin ? ' SPIN' : '') + ' endYaw ' + f(v.yawRate * RAD, 1));
  }
  // lane change 70 wet
  {
    const v = mk(1, over); v.auto = true; v.reset(0, 0, 0, 70 / MPH); const st = {}; let maxB = 0;
    run(v, 8, (t) => { cruise(v, 70 / MPH, st); const tt = t - 1; v.ctl.steer = v.handSteer(tt > 0 && tt < 0.4 ? 1 : tt > 0.5 && tt < 0.9 ? -1 : 0, false, DT); maxB = Math.max(maxB, Math.abs(v.bodySlip)); });
    out.push('LC70wet slip ' + f(maxB * RAD, 1));
  }
  console.log(out.join(' | '));
}
evalSetup({}, 'base 5500/2800');
evalSetup({ arbF: 4500, arbR: 4500 }, '4500/4500');
evalSetup({ arbF: 3500, arbR: 6000 }, '3500/6000');
evalSetup({ arbF: 3000, arbR: 8000 }, '3000/8000');
evalSetup({ arbF: 3000, arbR: 8000, springR: 19000 }, '3000/8000 sR19k');
evalSetup({ arbF: 2500, arbR: 10000, springR: 19000 }, '2500/10000 sR19k');
evalSetup({ arbF: 3000, arbR: 8000, loadSens: 0.2 }, '3000/8000 ls0.2');
