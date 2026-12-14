// Can someone with only keys lap the town? The demo driver's intentions are turned into key presses
// (left/right, throttle and brake each simply down or up), ramped exactly as input.js ramps them, and then
// given the hand-driving steering help, as a player's keys are. A rough stand-in for a person: it taps about
// six times a second and brushes the parked cars on the hill now and then, as it did in round one.
//   node test/keylap.mjs [seconds] [routes] [pace] [traffic cars]
import { Sim, Autopilot, STEP } from '../src/sim.js';
import { defaultParams } from '../src/params.js';
import { env, sdBlocks } from '../src/world.js';
import { clamp, MPH, RAD } from '../src/util.js';
const approach = (a, b, d) => (a < b ? Math.min(b, a + d) : Math.max(b, a - d));
const SECS = Number(process.argv[2] || 300), SEEDS = Number(process.argv[3] || 4), PACE = Number(process.argv[4] || 1), NAI = Number(process.argv[5] ?? 8);
let total = 0, hits = 0;
for (const wet of [0, 1, 2]) for (let sd = 1; sd <= SEEDS; sd++) {
  env.wet = wet; const P = defaultParams(), sim = new Sim(P, NAI), car = sim.car, ap = new Autopilot(sim, PACE); car.auto = true; ap.r = sd * 104729; ap.begin();
  const K = { steer: 0, thr: 0, brk: 0, ease: 0, l: false, r: false, out: { steer: 0, throttle: 0, brake: 0, handbrake: 0, analog: false } };
  let dist = 0, pave = 0, lastHit = -9, maxAy = 0, maxBody = 0, lock = 0, spin = 0, taps = 0, prev = 0; const log = [];
  for (let i = 0; i < SECS / STEP; i++) {
    const w = ap.update(STEP);
    // intentions to keys, with a little hysteresis so a key is not hammered every step
    // intentions to keys the way a practised player does it: taps about six times a second, longer taps for more
    const tt = i * STEP, phS = (tt % 0.16) / 0.16, phT = (tt % 0.24) / 0.24, dS = Math.abs(w.steer) < 0.05 ? 0 : clamp(Math.abs(w.steer) / 0.7, 0.12, 1), dT = w.throttle > 0.8 ? 1 : w.throttle < 0.06 ? 0 : clamp(w.throttle * 1.15, 0.15, 1), dB = w.brake < 0.04 ? 0 : clamp(w.brake / 0.5, 0.2, 1);
    K.l = w.steer > 0 && phS < dS; K.r = w.steer < 0 && phS < dS; const kw = phT < dT, ks = phT < dB;
    const st = (K.l ? 1 : 0) - (K.r ? 1 : 0); if (st !== prev) { taps++; prev = st; }
    let thrT = kw ? 1 : 0; const sp = Math.max(car.wheels[0].slipRatio, car.wheels[1].slipRatio);
    if (thrT > 0) { const e = clamp((sp - 0.3) / 0.6, 0, 1); K.ease += (e - K.ease) * Math.min(1, STEP * (e > K.ease ? 4 : 6)); thrT *= 1 - P.keyThrottleEase * K.ease; } else K.ease = 0;
    K.thr = approach(K.thr, thrT, STEP * (thrT > K.thr ? P.keyThrottleIn : P.keyThrottleOut)); K.brk = approach(K.brk, ks ? P.keyBrakeMax : 0, STEP * (ks ? P.keyBrakeIn : P.keyBrakeOut));
    if (st !== 0 && K.steer * st >= 0) K.steer = approach(K.steer, st, P.keySteerIn * STEP); else K.steer = approach(K.steer, 0, P.keySteerOut * STEP);
    K.out.steer = K.steer; K.out.throttle = K.thr; K.out.brake = K.brk; K.out.direct = false;
    sim.drive(K.out, STEP); sim.step(STEP); dist += Math.abs(car.speed) * STEP;
    for (const im of sim.impacts) { if (i * STEP - lastHit > 1) { log.push(`t=${(i * STEP).toFixed(0)} ${im.kind} v=${im.v.toFixed(1)} at ${car.pos[0].toFixed(0)},${car.pos[2].toFixed(0)} seg ${ap.seg.id} ${(car.speed * MPH).toFixed(0)} mph`); hits++; } lastHit = i * STEP; } sim.impacts.length = 0;
    if (sdBlocks(sim.proxy.o[0], sim.proxy.o[2]) < 0.75) pave += STEP; maxAy = Math.max(maxAy, Math.abs(car.accLat) / 9.81); maxBody = Math.max(maxBody, Math.abs(car.bodySlip) * RAD);
    if (car.speed > 2 && Math.abs(car.wheels[0].omega) < 0.5) lock += STEP; if (sp > 0.3) spin += STEP;
  }
  total += SECS;
  console.log(`${['dry', 'wet', 'heavy'][wet]} route ${sd}: ${dist.toFixed(0)} m at ${(dist / SECS * MPH).toFixed(1)} mph average, peak ${maxAy.toFixed(2)} g, body slip ${maxBody.toFixed(0)} deg, wheels on pavement ${pave.toFixed(1)} s, fronts locked ${lock.toFixed(1)} s, wheelspin ${spin.toFixed(1)} s, steer key changes ${(taps / SECS).toFixed(1)}/s${log.length ? '\n   ' + log.slice(0, 5).join('\n   ') : ''}`);
}
console.log('total', total, 's,', hits, 'contacts');
