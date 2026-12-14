// Steering in these tests goes through the hand-driving helper (keys and stick), as a player's input does.
import { mk, DT } from './lib.mjs';
import { MPH, RAD, G, clamp } from '../src/util.js';
const v = mk(0); v.auto = true; v.reset(0, 0, 0, 40 / MPH); let i = 0;
for (let k = 0; k < 22 / DT; k++) { const t = k * DT; i = clamp(i + (40 / MPH - v.speed) * DT * 0.25, 0, 1); v.ctl.throttle = clamp((40 / MPH - v.speed) * 0.6 + i, 0, 1); v.ctl.steer = v.handSteer(clamp((t - 2) / 16, 0, 1), false, DT); v.step(DT);
  if (k % 120 === 0) console.log(t.toFixed(0).padStart(3), 'mph', (v.speed * MPH).toFixed(1), 'steer', (v.steer * RAD).toFixed(1), 'ay(yaw)', (v.speed * v.yawRate / G).toFixed(2), 'accLat', (v.accLat / G).toFixed(2), 'roll', (Math.asin(v.R[1]) * RAD).toFixed(2), 'slipF', (v.wheels[0].slipAngle * RAD).toFixed(1), 'slipR', (v.wheels[2].slipAngle * RAD).toFixed(1), 'gear', v.gearSel, 'thr', v.ctl.throttle.toFixed(2)); }
