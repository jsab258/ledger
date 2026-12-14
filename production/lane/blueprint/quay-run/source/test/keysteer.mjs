// What a hand on the steering keys gets: hold a key, let go, and see how the car answers and settles.
//   node test/keysteer.mjs            this code
//   node test/keysteer.mjs /tmp/r1    the round one sources unpacked there, for comparison
import path from 'path';
const root = process.argv[2] ? path.resolve(process.argv[2]) : path.resolve('.');
const { Vehicle } = await import(root + '/src/vehicle.js'), { defaultParams } = await import(root + '/src/params.js'), { MPH, RAD, G } = await import(root + '/src/util.js');
const DT = 1 / 120, flat = (wet) => ({ y: () => 0, base: () => 0, slopeZ: () => 0, type: () => 0, puddle: () => 0, wet: () => wet });
const old = !Vehicle.prototype.handSteer, p0 = defaultParams();
for (const a of process.argv.slice(3)) { const [k, v] = a.split('='); p0[k] = Number(v); }
const only = process.env.ONLY;
console.log(old ? 'round one code' : 'round two code');
function run(mph, wet, hold, pat) {
  const v = new Vehicle({ ...p0 }, flat(wet)); v.auto = true; v.reset(0, 0, 0, mph / MPH);
  let key = 0, s = 0, ti = 0, peakAy = 0, peakSlip = 0, peakYaw = 0, t10 = null, t63 = null, settle = 0, steerPk = 0;
  const vt = mph / MPH; let I = 0;
  for (let k = 0; k < 120 * 8; k++) {
    const t = k * DT; key = 0; for (const [a, b, d] of pat) if (t >= a && t < b) key = d;
    I = Math.max(0, Math.min(1, I + (vt - v.speed) * DT * 0.25)); v.ctl.throttle = Math.max(0, Math.min(1, (vt - v.speed) * 0.6 + I)); v.ctl.brake = 0;
    if (old) { v.ctl.steer = key; v.ctl.analog = false; }
    else { if (key !== 0 && s * key >= 0) s = Math.min(1, Math.max(-1, s + key * p0.keySteerIn * DT)); else { const d = p0.keySteerOut * DT; s = Math.abs(s) <= d ? 0 : s - Math.sign(s) * d; } v.ctl.steer = v.handSteer(s, false, DT); }
    v.step(DT);
    const ay = v.speed * v.yawRate / G; peakAy = Math.max(peakAy, Math.abs(ay)); peakSlip = Math.max(peakSlip, Math.abs(v.bodySlip * RAD)); peakYaw = Math.max(peakYaw, Math.abs(v.yawRate * RAD)); steerPk = Math.max(steerPk, Math.abs(v.steer * RAD));
    if (t10 === null && Math.abs(ay) > 0.1) t10 = t; if (t63 === null && Math.abs(ay) > 0.3) t63 = t;
    if (t > hold && (Math.abs(v.yawRate) > 0.05 || Math.abs(v.bodySlip) > 0.02)) settle = t;
  }
  if (process.env.SHORT) return `${String(mph).padStart(3)} ${wet ? 'wet' : 'dry'} slip ${peakSlip.toFixed(0).padStart(3)} settle ${(settle - hold).toFixed(1)} end ${(v.speed * MPH).toFixed(0)}`;
  return `${String(mph).padStart(3)} mph ${wet ? 'wet' : 'dry'}: to 0.1 g in ${t10 === null ? ' -- ' : t10.toFixed(2)} s, to 0.3 g in ${t63 === null ? ' -- ' : t63.toFixed(2)} s, peak ${peakAy.toFixed(2)} g, wheels ${steerPk.toFixed(1)} deg, yaw ${peakYaw.toFixed(0)} deg/s, body slip ${peakSlip.toFixed(1)} deg, settled ${(settle - hold).toFixed(2)} s after release, end speed ${(v.speed * MPH).toFixed(0)} mph`;
}
if (!only) {
console.log('-- hold left for 1 s, then let go');
for (const wet of [0, 1]) for (const mph of [30, 50, 70]) console.log(run(mph, wet, 1, [[0.5, 1.5, 1]]));
console.log('-- tap left for 0.25 s (a small correction)');
for (const mph of [30, 60]) console.log(run(mph, 0, 0.25, [[0.5, 0.75, 1]]));
}
console.log('-- lane change: left 0.6 s, right 0.9 s, left 0.4 s');
for (const wet of [0, 1]) for (const mph of [40, 60]) console.log(run(mph, wet, 1.9, [[0.5, 1.1, 1], [1.1, 2.0, -1], [2.0, 2.4, 1]]));
