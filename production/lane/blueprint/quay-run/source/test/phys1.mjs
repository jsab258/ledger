// Headless handling tests on flat ground.
import { Vehicle } from '../src/vehicle.js';
import { defaultParams } from '../src/params.js';
import { MPH, DEG, RAD, G } from '../src/util.js';
const DT = 1 / 120;
const flat = (wet = 0) => ({ y: () => 0, base: () => 0, slopeZ: () => 0, type: () => 0, puddle: () => 0, wet: () => wet });
const mk = (wet = 0, over = {}) => { const p = { ...defaultParams(), ...over }; const v = new Vehicle(p, flat(wet)); return v; };
const run = (v, secs, fn) => { const n = Math.round(secs / DT); for (let i = 0; i < n; i++) { if (fn && fn(i * DT, v) === false) return i * DT; v.step(DT); } return secs; };
const f = (x, n = 2) => Number(x).toFixed(n);

// 1. settle
{
  const v = mk(); v.reset(0, 0, 0); v.ctl.handbrake = 1;
  run(v, 3);
  console.log('SETTLE y', f(v.pos[1], 4), 'vel', f(Math.hypot(...v.vel), 5), 'angvel', f(Math.hypot(...v.w), 5), 'Fz', v.wheels.map(w => f(w.Fz, 0)).join(' '), 's', v.wheels.map(w => f(w.s * 1000, 1)).join(' '), 'rpm', f(v.rpm, 0), 'xz drift', f(v.pos[0], 4), f(v.pos[2], 4));
}
// 2. acceleration, automatic and manual
for (const auto of [true, false]) {
  const v = mk(); v.reset(0, 0, 0); v.auto = auto; v.ctl.handbrake = 0;
  let t30 = 0, t60 = 0, t100 = 0, tq = 0, maxKap = 0; const shifts = [];
  let lastGear = 1;
  run(v, 60, (t) => {
    v.ctl.throttle = 1;
    if (!auto && v.rpm > 6050 && v.gearSel < 5 && v.shiftT <= 0) v.ctl.shiftUp = true;
    if (v.gearSel !== lastGear) { shifts.push(f(t, 1) + 's>' + v.gearSel + '@' + f(v.speed * MPH, 0)); lastGear = v.gearSel; }
    const mph = v.speed * MPH;
    if (!t30 && mph >= 30) t30 = t; if (!t60 && mph >= 60) t60 = t; if (!t100 && mph >= 100) t100 = t;
    if (!tq && v.pos[2] >= 402.3) tq = t;
    if (t < 3) maxKap = Math.max(maxKap, v.wheels[0].kap, v.wheels[1].kap);
  });
  console.log('ACCEL', auto ? 'auto' : 'manual', '0-30', f(t30), '0-60', f(t60), '0-100', f(t100), '1/4mi', f(tq), 'vmax', f(v.speed * MPH, 1), 'mph @', f(v.rpm, 0), 'rpm gear', v.gearSel, 'launch kap', f(maxKap, 2), 'shifts', shifts.join(' '));
}
// top speed in 4th
{
  const v = mk(); v.reset(0, 0, 0, 40); v.requestShift(4); 
  run(v, 90, () => { v.ctl.throttle = 1; });
  console.log('VMAX 4th', f(v.speed * MPH, 1), 'mph @', f(v.rpm, 0));
}
// 3. braking from 60 mph
for (const [wet, pedal] of [[0, 1], [0, 0.82], [1, 0.82], [1, 0.5], [2, 0.82]]) {
  const v = mk(wet); v.reset(0, 0, 0, 60 / MPH);
  run(v, 0.5, () => { v.ctl.throttle = 0.3; });
  const z0 = v.pos[2]; let t = 0, lockF = 0, lockR = 0, n = 0, maxYaw = 0, pitch = 0;
  const T = run(v, 12, (tt) => { v.ctl.throttle = 0; v.ctl.brake = Math.min(pedal, tt / 0.25 * pedal); if (v.speed < 0.3) return false; n++; if (Math.abs(v.wheels[0].omega) < 1 && v.speed > 2) lockF++; if (Math.abs(v.wheels[2].omega) < 1 && v.speed > 2) lockR++; maxYaw = Math.max(maxYaw, Math.abs(v.heading)); pitch = Math.max(pitch, Math.asin(-v.R[7]) * RAD * -1); });
  const dist = v.pos[2] - z0, v0 = 60 / MPH;
  console.log('BRAKE wet', wet, 'pedal', pedal, 'dist', f(dist, 1), 'm time', f(T), 'avg g', f(v0 * v0 / (2 * dist) / G), 'frontLock%', f(100 * lockF / n, 0), 'rearLock%', f(100 * lockR / n, 0), 'yaw', f(maxYaw * RAD, 1), 'dive', f(pitch, 2));
}
