// A longer look at the chase camera than test/cam3.mjs takes: more laps, other traffic, and the police car on the
// player's tail. Counts steps where the camera is inside something and steps where it jumps.
//   node test/camsoak.mjs [seeds] [seconds]
import { Sim, Autopilot, STEP } from '../src/sim.js';
import { Police } from '../src/police.js';
import { Walker } from '../src/walker.js';
import { ChaseCam } from '../src/camera.js';
import { makeCamWorld } from '../src/camworld.js';
import { defaultParams } from '../src/params.js';
import { colliders, env, baseY } from '../src/world.js';
const seeds = Number(process.argv[2] || 4), secs = Number(process.argv[3] || 100);
function inside(x, z, bodies, y) {
  for (const c of colliders) { if (c.t === 0) { if (c.h > 1.2 && x > c.x0 && x < c.x1 && z > c.z0 && z < c.z1) return 'wall'; } else if (c.h >= 1.5 && (x - c.x) ** 2 + (z - c.z) ** 2 < c.r * c.r) return 'post'; }
  for (const o of bodies) { if (o.h < 0.9) continue; const B = o.box, dx = x - B.x, dz = z - B.z; if (Math.abs(dx * B.ux + dz * B.uz) < B.hu && Math.abs(dx * B.vx + dz * B.vz) < B.hv && y < baseY(x, z) + o.h + 0.2) return o.kind === 'police' ? 'police car' : 'car'; }
  return null;
}
const tot = { steps: 0, in: {}, jumps: 0, max: 0, at: '', chase: 0 };
for (let wet = 0; wet < 3; wet++) for (let sd = 1; sd <= seeds; sd++) for (const chase of [false, true]) {
  env.wet = wet; const p = defaultParams(), sim = new Sim(p), car = sim.car, W = new Walker(sim); sim.walker = W; const P = new Police(sim);
  const auto = new Autopilot(sim, chase ? 1.4 : 1); auto.r = sd * 1013 + wet; auto.urgent = chase; auto.cornerPace = chase ? 1.3 : 0; car.auto = true; car.assists = 1; auto.begin();
  const world = makeCamWorld(() => sim.traffic.bodies, { o: null }), cam = new ChaseCam(p, world); cam.reset(car);
  let lx = cam.px - car.pos[0], lz = cam.pz - car.pos[2], ly = cam.py - baseY(cam.px, cam.pz);
  for (let i = 0, n = Math.round(secs / STEP); i < n; i++) {
    const t = i * STEP; if (chase && P.state === 'patrol' && P.cool <= 0 && t > 6) P.test();
    P.update(STEP); sim.drive(auto.update(STEP), STEP); W.step(STEP, null, 0); sim.step(STEP);
    const back = chase && (t % 11) > 9;                                         // a look behind at the police car now and then
    cam.step(STEP, car, back, 0, 0);
    if (auto.stuck > 3.5) { sim.recover(); auto.begin(); cam.reset(car); lx = cam.px - car.pos[0]; lz = cam.pz - car.pos[2]; ly = cam.py - baseY(cam.px, cam.pz); continue; }
    const w = inside(cam.px, cam.pz, sim.traffic.bodies, cam.py); if (w) tot.in[w] = (tot.in[w] || 0) + 1;
    const rx = cam.px - car.pos[0], rz = cam.pz - car.pos[2], ry = cam.py - baseY(cam.px, cam.pz), j = Math.hypot(rx - lx, rz - lz, ry - ly); lx = rx; lz = rz; ly = ry;
    if (cam.back < 0.02 || cam.back > 0.98) { if (j > tot.max) { tot.max = j; tot.at = `weather ${wet}, seed ${sd}${chase ? ', chase' : ''}, t ${t.toFixed(2)} s, arm ${cam.clip.toFixed(2)}`; } if (j > 0.35) { tot.jumps++; if (tot.jumps <= 12) console.log(`  jump ${j.toFixed(2)} m: weather ${wet}, seed ${sd}${chase ? ', chase' : ''}, t ${t.toFixed(2)}, arm ${cam.clip.toFixed(2)}, speed ${(car.speed * 2.237).toFixed(0)} mph`); } }
    if (P.state === 'chase') tot.chase++;
    tot.steps++;
  }
}
console.log(`${tot.steps} steps (${(tot.steps * STEP / 60).toFixed(0)} minutes of driving, ${(tot.chase * STEP / 60).toFixed(0)} of them in a chase); inside: ${JSON.stringify(tot.in)}; jumps over 0.35 m: ${tot.jumps}; largest move in one step ${tot.max.toFixed(3)} m (${tot.at})`);
process.exit(tot.jumps || Object.keys(tot.in).length ? 1 : 0);
