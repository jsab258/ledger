// Crash and obstacle tests in the real town.
import { Sim, STEP } from '../src/sim.js';
import { defaultParams } from '../src/params.js';
import { env, groundY, hillY, QUAY_EDGE } from '../src/world.js';
import { MPH, RAD, DEG, G } from '../src/util.js';
const f = (x, n = 2) => Number(x).toFixed(n);
function scenario(name, wet, setup, ctl, secs = 6) {
  env.wet = wet;
  const sim = new Sim(defaultParams(), 0); const c = sim.car;
  setup(sim);
  sim.proxy.sync();
  let maxJ = 0, kinds = {}, first = null, maxDec = 0, maxKerb = 0, minY = 1e9, maxY = -1e9, maxRoll = 0, maxPitch = 0, maxYawRate = 0, scr = 0, v0 = c.speed, air = 0;
  const N = Math.round(secs / STEP);
  for (let i = 0; i < N; i++) {
    const t = i * STEP; ctl(t, sim);
    const vb = Math.hypot(c.vel[0], c.vel[2]);
    sim.step(STEP);
    const va = Math.hypot(c.vel[0], c.vel[2]); maxDec = Math.max(maxDec, (vb - va) / STEP / G);
    for (const im of sim.impacts) { kinds[im.kind] = (kinds[im.kind] || 0) + 1; if (im.j > maxJ) maxJ = im.j; if (!first) first = { t, ...im, speed: vb }; }
    sim.impacts.length = 0; scr = Math.max(scr, sim.scrape); sim.scrape = 0;
    maxKerb = Math.max(maxKerb, c.kerbHit); const gy = groundY(sim.proxy.o[0], sim.proxy.o[2]); minY = Math.min(minY, sim.proxy.o[1] - gy); maxY = Math.max(maxY, sim.proxy.o[1] - gy);
    maxRoll = Math.max(maxRoll, Math.abs(Math.asin(clamp(c.R[1])))); maxPitch = Math.max(maxPitch, Math.abs(Math.asin(clamp(c.R[7])))); maxYawRate = Math.max(maxYawRate, Math.abs(c.yawRate));
    if (!c.wheels.some(w => w.onGround)) air += STEP;
    if (!isFinite(c.pos[0] + c.pos[1] + c.pos[2] + c.q[0])) { console.log(name, 'NAN at', t); return; }
  }
  const o = sim.proxy.o;
  console.log(name.padEnd(34), 'wet', wet, '| first hit', first ? `${first.kind} t=${f(first.t, 2)} at ${f(first.speed * MPH, 0)}mph j=${f(first.j, 0)}Ns local(${f(first.lx, 1)},${f(first.ly, 1)},${f(first.lz, 1)})` : 'none', '| maxJ', f(maxJ, 0), 'peak decel', f(maxDec, 1), 'g | hits', JSON.stringify(kinds), '| end', f(o[0], 1), f(o[2], 1), 'h', f(o[1] - groundY(o[0], o[2]), 2), 'speed', f(c.speed * MPH, 1), 'hdg', f(c.heading * RAD, 0), '| roll', f(maxRoll * RAD, 0), 'pitch', f(maxPitch * RAD, 0), 'yawRate', f(maxYawRate * RAD, 0), 'kerb', f(maxKerb, 1), 'air', f(air, 2), 'scrape', f(scr, 2), 'ride h min/max', f(minY, 2), f(maxY, 2));
  return sim;
}
function clamp(x) { return Math.max(-1, Math.min(1, x)); }
const coast = (t, s) => { s.car.ctl.throttle = 0; s.car.ctl.brake = 0; s.car.ctl.steer = 0; };
const at = (x, z, hdg, mph) => (s) => { s.car.reset(x, z, hdg * DEG, mph / MPH); };
// 1. Head-on into the quay chain and bollards
scenario('chain head-on 20mph', 0, at(3.6, 62, 0, 20), coast);
scenario('chain head-on 40mph', 0, at(3.6, 62, 0, 40), coast);
scenario('quay bollard 30mph', 0, at(0, 62, 0, 30), coast);
// 2. Kerb then wall, straight on at the end of Fore Street
scenario('kerb+wall 20mph', 0, at(-60, 1.65, -90, 20), coast);
scenario('kerb+wall 40mph', 0, at(-60, 1.65, -90, 40), coast);
scenario('kerb+wall 60mph', 0, at(-55, 1.65, -90, 60), coast);
// 3. Glancing blow along a wall: on the pavement, 12 degrees into the houses
scenario('wall scrape 30mph 12deg', 0, at(-40, 4.6, -90 - 12, 30), coast);
scenario('wall scrape 30mph 35deg', 0, at(-40, 3.9, -90 - 35, 30), coast);
// 4. Lamp post (Fore Street, north kerb at x=-51) and roundabout corner bollard
scenario('lamp post 25mph', 0, at(-40, -3.75, -90, 25), coast);
scenario('lamp post offset 25mph', 0, at(-40, -4.35, -90, 25), coast);
scenario('corner bollard 20mph', 0, at(-9, -5.15, 90, 20), coast);
// 5. Parked car, square from behind and offset (Back Street north kerb, first car at x=-48)
scenario('parked car rear 20mph', 0, at(-60, -62.28, 90, 20), coast);
scenario('parked car rear 40mph', 0, at(-62, -62.28, 90, 40), coast);
scenario('parked car offset 30mph', 0, at(-60, -61.3, 90, 30), coast);
// 6. Crates on the quay
scenario('crates 30mph', 0, at(-55, 71.2, 90, 30), coast);
// 7. Kerbs: 45 degrees at 30 mph, and square on at 15 and 45 mph
scenario('kerb 45deg 30mph', 0, at(-40, 0, -90 - 45, 30), coast, 1.2);
scenario('kerb square 15mph', 0, at(-40, 0, 180, 15), coast, 1.0);
scenario('kerb square 45mph', 0, at(-40, 0, 180, 45), coast, 0.6);
scenario('kerb shallow 12deg 30mph', 0, at(-30, 0.5, -90 + 12, 30), (t, s) => { s.car.ctl.throttle = 0; s.car.ctl.steer = 0; }, 1.55);
scenario('kerb shallow 12deg 30mph wet', 2, at(-30, 0.5, -90 + 12, 30), (t, s) => { s.car.ctl.throttle = 0; s.car.ctl.steer = 0; }, 1.55);
scenario('kerb shallow 6deg 40mph', 0, at(-12, 1.9, -90 + 6, 40), (t, s) => { s.car.ctl.throttle = 0; s.car.ctl.steer = 0; }, 1.2);
// 8. The hill: flat out up it in 2nd and 3rd, and down it at speed
{ let top = 0; scenario('hill climb 2nd', 0, (s) => { s.car.reset(-1.65, -62, Math.PI, 30 / MPH); s.car.requestShift(2); }, (t, s) => { s.car.ctl.throttle = 1; top = Math.max(top, s.car.speed); }, 12); }
scenario('hill climb 3rd', 0, (s) => { s.car.reset(-1.65, -62, Math.PI, 30 / MPH); s.car.requestShift(3); }, (t, s) => { s.car.ctl.throttle = 1; }, 12);
scenario('hill climb 2nd wet', 2, (s) => { s.car.reset(-1.65, -62, Math.PI, 20 / MPH); s.car.requestShift(2); }, (t, s) => { s.car.ctl.throttle = 1; }, 12);
scenario('hill start 1st wet', 2, (s) => { s.car.reset(-1.65, -120, Math.PI, 0); }, (t, s) => { s.car.ctl.throttle = t > 0.5 ? 1 : 0; s.car.ctl.handbrake = t < 0.9 ? 1 : 0; }, 8);
scenario('hill descent 55mph + brake', 1, (s) => { s.car.reset(1.65, -172, 0, 30 / MPH); s.car.requestShift(3); }, (t, s) => { s.car.ctl.throttle = t < 5 ? 1 : 0; s.car.ctl.brake = t > 5 ? 0.6 : 0; }, 10);
scenario('hill crest fast (jump?)', 0, (s) => { s.car.reset(-1.65, -100, Math.PI, 45 / MPH); s.car.requestShift(2); }, (t, s) => { s.car.ctl.throttle = 1; }, 6);
scenario('parked on hill, handbrake', 1, (s) => { s.car.reset(-1.65, -120, Math.PI, 0); }, (t, s) => { s.car.ctl.handbrake = 1; }, 6);
scenario('parked on hill in gear only', 1, (s) => { s.car.reset(-1.65, -120, Math.PI, 0); }, coast, 6);
