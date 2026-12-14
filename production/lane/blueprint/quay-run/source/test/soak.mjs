// Traffic left to itself for a long time: does anyone sit still for too long (a jam), and does anything go wrong?
import { Sim, STEP } from '../src/sim.js';
import { defaultParams } from '../src/params.js';
import { env } from '../src/world.js';
const SECS = Number(process.argv[2] || 1500);
for (const wet of [1, 0, 2]) {
  env.wet = wet; const sim = new Sim(defaultParams()), car = sim.car; car.reset(40, 70, 0); sim.proxy.sync();
  const still = sim.traffic.ai.map(() => 0); let worst = 0, worstWho = -1, worstAt = 0, dist = 0, jams = 0, crashed = 0; const none = { steer: 0, throttle: 0, brake: 1, handbrake: 1 };
  const t0 = Date.now();
  for (let i = 0; i < SECS / STEP; i++) {
    sim.drive(none, STEP); sim.step(STEP); sim.impacts.length = 0;
    sim.traffic.ai.forEach((a, k) => { dist += a.v * STEP; if (a.state !== 'drive') { crashed++; still[k] = 0; return; } if (a.v < 0.2) { still[k] += STEP; if (still[k] > worst) { worst = still[k]; worstWho = k; worstAt = i * STEP; } if (Math.abs(still[k] - 45) < STEP / 2) { jams++; console.log(`   wet ${wet} t=${(i * STEP).toFixed(0)} ai${k} has not moved for 45 s at ${a.b.x.toFixed(0)},${a.b.z.toFixed(0)} on ${a.seg.id} s=${a.s.toFixed(0)}/${a.seg.len.toFixed(0)} hold=${a.hold} wait=${a.wait.toFixed(0)} blockT=${a.blockT.toFixed(1)}`); } } else still[k] = 0; });
  }
  console.log(`wet ${wet}: ${SECS} s in ${Date.now() - t0} ms; traffic covered ${(dist / 1000).toFixed(1)} km (${(dist / SECS / sim.traffic.ai.length).toFixed(1)} m/s each on average); longest stop ${worst.toFixed(0)} s (ai${worstWho} at t=${worstAt.toFixed(0)}); 45 s stops: ${jams}; crashed-steps ${crashed}`);
}
