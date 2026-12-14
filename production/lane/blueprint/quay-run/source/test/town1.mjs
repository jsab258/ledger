import { Sim, Autopilot, STEP } from '../src/sim.js';
import { defaultParams } from '../src/params.js';
import { env, groundY, lamps, colliders } from '../src/world.js';
import { lanes, connectors } from '../src/traffic.js';
import { MPH, RAD } from '../src/util.js';
const f = (x, n = 2) => Number(x).toFixed(n);
console.log('lanes', Object.keys(lanes).length, 'connectors', Object.keys(connectors).length, 'lamps', lamps.length, 'colliders', colliders.length);
for (const wet of [1, 0, 2]) {
  env.wet = wet;
  const t0 = Date.now();
  const sim = new Sim(defaultParams()); sim.car.auto = true;
  const ap = new Autopilot(sim, 1); ap.begin();
  let maxSp = 0, hits = 0, maxJ = 0, kinds = {}, maxRoll = 0, maxSlip = 0, minY = 1e9, maxKerb = 0, dist = 0, stuck = 0, aiCrash = 0, nan = false;
  const N = Math.round(240 / STEP);
  for (let i = 0; i < N; i++) {
    sim.drive(ap.update(STEP), STEP); sim.step(STEP);
    const c = sim.car; maxSp = Math.max(maxSp, c.speed); dist += Math.abs(c.speed) * STEP;
    for (const im of sim.impacts) { hits++; maxJ = Math.max(maxJ, im.j); kinds[im.kind] = (kinds[im.kind] || 0) + 1; }
    sim.impacts.length = 0;
    maxRoll = Math.max(maxRoll, Math.abs(Math.asin(c.R[1]))); maxSlip = Math.max(maxSlip, Math.abs(c.bodySlip)); maxKerb = Math.max(maxKerb, c.kerbHit);
    if (c.speed < 0.3) stuck += STEP;
    if (!isFinite(c.pos[0] + c.pos[1] + c.pos[2])) { nan = true; break; }
  }
  for (const a of sim.traffic.ai) if (a.state === 'crashed') aiCrash++;
  const c = sim.car;
  console.log('AUTOPILOT wet', wet, ': 240 s sim in', Date.now() - t0, 'ms; dist', f(dist, 0), 'm; max', f(maxSp * MPH, 0), 'mph; impacts', hits, JSON.stringify(kinds), 'maxJ', f(maxJ, 0), '; max roll', f(maxRoll * RAD, 1), 'max slip', f(maxSlip * RAD, 1), 'kerbHit', f(maxKerb, 2), 'stopped', f(stuck, 0), 's; ai crashed', aiCrash, 'ai speeds', sim.traffic.ai.map(a => f(a.v, 0)).join(','), nan ? 'NAN!' : '', 'pos', f(c.pos[0], 0), f(c.pos[2], 0), 'y', f(c.pos[1], 2));
}
