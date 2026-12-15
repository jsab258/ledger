// Many autopilot laps on different routes and in each weather: every contact is reported with where it happened.
import { Sim, Autopilot, STEP } from '../src/sim.js';
import { defaultParams } from '../src/params.js';
import { env } from '../src/world.js';
const SECS = Number(process.argv[2] || 300), SEEDS = Number(process.argv[3] || 8), BIAS = Number(process.argv[4] || 0), SD0 = Number(process.argv[5] || 1);
let total = 0, hits = 0;
for (const wet of [1, 2, 0]) for (let sd = SD0; sd < SD0 + SEEDS; sd++) {
  env.wet = wet;
  const sim = new Sim(defaultParams()), car = sim.car, ap = new Autopilot(sim, 1); car.auto = true; ap.r = sd * 7919; car.steerBias = BIAS;
  ap.begin(); let stuck = 0, dist = 0, lastHit = -9; const N = Math.round(SECS / STEP), log = [];
  for (let i = 0; i < N; i++) {
    const di = ap.update(STEP); sim.drive(di, STEP); sim.step(STEP); dist += Math.abs(car.speed) * STEP;
    for (const im of sim.impacts) { if (i * STEP - lastHit > 1) { log.push(`t=${(i * STEP).toFixed(0)} ${im.kind} v=${im.v.toFixed(1)} at ${car.pos[0].toFixed(0)},${car.pos[2].toFixed(0)} seg ${ap.seg.id || ap.seg.node + ':' + ap.seg.from + '>' + ap.seg.to} mph ${(car.speed * 2.237).toFixed(0)}`); hits++; } lastHit = i * STEP; }
    sim.impacts.length = 0;
    if (Math.abs(car.speed) < 0.3 && di.throttle > 0.3) stuck += STEP;
    if (!isFinite(car.pos[0])) { log.push('NAN'); break; }
  }
  total += SECS;
  console.log(`wet ${wet} seed ${sd}: ${dist.toFixed(0)} m, pushing while stopped ${stuck.toFixed(0)} s${log.length ? '\n   ' + log.slice(0, 6).join('\n   ') : ''}`);
}
console.log('total', total, 's simulated,', hits, 'contacts');
