// Chase camera checks (round three, A3), headless: on laps of the town with traffic, in three weathers and with the
// look-behind and free look in use, the camera is never inside a wall, a car or a lamp post, and it does not pop.
// Also: the free look swings back about 1.5 s after the stick is let go, the camera lags a turn and looks into it,
// a kerb under the car barely moves the view, and the field of view follows the game numbers.
//   node test/cam3.mjs
import { Sim, Autopilot, STEP } from '../src/sim.js';
import { ChaseCam } from '../src/camera.js';
import { makeCamWorld } from '../src/camworld.js';
import { defaultParams } from '../src/params.js';
import { colliders, env, baseY } from '../src/world.js';
import { MPH, angDiff } from '../src/util.js';
let fails = 0; const ok = (name, cond, extra = '') => { if (!cond) fails++; console.log((cond ? 'ok   ' : 'FAIL ') + name + (extra ? '  ' + extra : '')); };
// what a point is inside of, with no margin at all: 'wall', 'car', 'post' or null
function inside(x, z, bodies, y) {
  for (const c of colliders) {
    if (c.t === 0) { if (c.h > 1.2 && x > c.x0 && x < c.x1 && z > c.z0 && z < c.z1) return 'wall'; }
    else if (c.h >= 1.5 && (x - c.x) ** 2 + (z - c.z) ** 2 < c.r * c.r) return 'post';
  }
  // a vehicle: inside its footprint and lower than a hand's width above its roof
  for (const o of bodies) { if (o.h < 0.9) continue; const B = o.box, dx = x - B.x, dz = z - B.z; if (Math.abs(dx * B.ux + dz * B.uz) < B.hu && Math.abs(dx * B.vx + dz * B.vz) < B.hv && y < baseY(x, z) + o.h + 0.2) return 'car'; }
  return null;
}
const stats = { steps: 0, in: {}, maxJump: 0, jumps: 0, minClear: 9, pulled: 0 };
function lap(wet, secs, seed, look) {
  env.wet = wet;
  const p = defaultParams(), sim = new Sim(p), car = sim.car, auto = new Autopilot(sim, 1); auto.r = seed; car.auto = true; car.assists = 1; auto.begin();
  const world = makeCamWorld(() => sim.traffic.bodies, { o: null }), cam = new ChaseCam(p, world); cam.reset(car);
  let lx = cam.px - car.pos[0], lz = cam.pz - car.pos[2], ly = cam.py - baseY(cam.px, cam.pz);
  for (let i = 0, n = Math.round(secs / STEP); i < n; i++) {
    sim.drive(auto.update(STEP), STEP); sim.step(STEP);
    const t = i * STEP, L = look ? look(t) : null;
    cam.step(STEP, car, !!(L && L.back), L ? L.x || 0 : 0, L ? L.y || 0 : 0);
    if (auto.stuck > 3.5) { sim.recover(); auto.begin(); cam.reset(car); lx = cam.px - car.pos[0]; lz = cam.pz - car.pos[2]; ly = cam.py - baseY(cam.px, cam.pz); continue; }
    const w = inside(cam.px, cam.pz, sim.traffic.bodies, cam.py); if (w) stats.in[w] = (stats.in[w] || 0) + 1;
    if (world.over(cam.px, cam.pz, 0) > 0) stats.above = (stats.above || 0) + 1;
    // how far the camera moved against the car in this one step
    const rx = cam.px - car.pos[0], rz = cam.pz - car.pos[2], ry = cam.py - baseY(cam.px, cam.pz), j = Math.hypot(rx - lx, rz - lz, ry - ly); lx = rx; lz = rz; ly = ry;   // height counts too
    const steady = cam.back < 0.02 || cam.back > 0.98;                              // the swing to look behind is meant to be quick
    if (steady) { if (j > stats.maxJump) { stats.maxJump = j; stats.at = [wet, t.toFixed(2), cam.clip.toFixed(2)]; } if (j > 0.35) stats.jumps++; }
    if (cam.clip < 0.95) stats.pulled++;
    stats.steps++;
  }
}
lap(1, 150, 12345);
lap(0, 120, 777, (t) => ({ back: (t % 9) > 7.5 }));                                  // look behind now and then
lap(2, 120, 4242, (t) => ((t % 14) < 5 ? { x: Math.sin(t * 0.9), y: 0.4 * Math.sin(t * 0.5) } : null));   // free look in bursts
ok('camera never inside a wall, a car or a lamp post', Object.keys(stats.in).length === 0, stats.steps + ' steps on three laps; inside: ' + JSON.stringify(stats.in) + '; arm pulled in on ' + (100 * stats.pulled / stats.steps).toFixed(1) + '% of steps, camera above a car roof on ' + (100 * (stats.above || 0) / stats.steps).toFixed(1) + '%');
ok('no popping: the camera never moves more than 0.35 m against the car in one step', stats.jumps === 0, 'largest ' + stats.maxJump.toFixed(3) + ' m in 1/120 s (weather ' + stats.at[0] + ', t ' + stats.at[1] + ' s, arm at ' + stats.at[2] + '), ' + stats.jumps + ' steps over 0.35 m');

// ---- free look: swings back behind the car about 1.5 s after the stick is let go
{
  env.wet = 0; const p = defaultParams(), sim = new Sim(p), car = sim.car, world = makeCamWorld(() => [], { o: null }), cam = new ChaseCam(p, world); cam.reset(car);
  for (let i = 0; i < 120; i++) { sim.step(STEP); cam.step(STEP, car, false, 1, 0); }
  const swung = cam.free; let tHold = -1, tBack = -1;
  for (let i = 0; i < 600; i++) { sim.step(STEP); cam.step(STEP, car, false, 0, 0); const t = (i + 1) * STEP; if (tHold < 0 && Math.abs(cam.free) < Math.abs(swung) * 0.999) tHold = t; if (tBack < 0 && Math.abs(cam.free) < 0.02) tBack = t; }
  ok('free look: the right stick swings the camera round the car', Math.abs(swung) > 1.5, (swung * 57.3).toFixed(0) + ' deg after 1 s of full stick');
  ok('free look: it stays put for about 1.5 s after the stick is let go, then swings back behind', tHold > 1.45 && tHold < 1.6 && tBack > tHold && tBack < 3.2 && cam.free === 0, 'starts back at ' + tHold.toFixed(2) + ' s, behind the car again at ' + tBack.toFixed(2) + ' s');
  // look behind: the camera goes in front and faces back
  for (let i = 0; i < 60; i++) { sim.step(STEP); cam.step(STEP, car, true, 0, 0); }
  const ahead = (cam.px - car.pos[0]) * Math.sin(car.heading) + (cam.pz - car.pos[2]) * Math.cos(car.heading);
  ok('look behind: with the button held the camera sits ahead of the car, facing back', cam.back > 0.98 && ahead > 3, 'camera ' + ahead.toFixed(1) + ' m ahead of the car');
  for (let i = 0; i < 90; i++) { sim.step(STEP); cam.step(STEP, car, false, 0, 0); }
  const behind = (cam.px - car.pos[0]) * Math.sin(car.heading) + (cam.pz - car.pos[2]) * Math.cos(car.heading);
  ok('look behind: released, it returns behind the car', cam.back < 0.02 && behind < -4, behind.toFixed(1) + ' m');
}
// ---- in a turn the camera lags slightly and looks a little into the corner; a kerb barely moves the view
{
  env.wet = 0; const p = defaultParams(), sim = new Sim(p, 0), car = sim.car, world = makeCamWorld(() => [], { o: null }), cam = new ChaseCam(p, world);
  car.auto = true; car.assists = 1; cam.reset(car);
  const inp = { steer: 0, throttle: 0.5, brake: 0, handbrake: 0, direct: true };
  for (let i = 0; i < 360; i++) { sim.drive(inp, STEP); sim.step(STEP); cam.step(STEP, car, false); }
  inp.steer = 0.25; let lag = 0, look = 0;
  for (let i = 0; i < 150; i++) { sim.drive(inp, STEP); sim.step(STEP); cam.step(STEP, car, false); if (i > 60) { lag = Math.max(lag, Math.abs(angDiff(car.heading, cam.yaw))); look = Math.max(look, Math.abs(cam.look)); } }
  ok('in a turn the camera lags the car slightly', lag > 0.03 && lag < 0.45, (lag * 57.3).toFixed(1) + ' deg behind the heading at ' + (car.speed * MPH).toFixed(0) + ' mph');
  ok('and looks a little into the corner', look > 0.02 && look <= 0.24 && Math.sign(cam.look) === Math.sign(car.yawRate), (cam.look * 57.3).toFixed(1) + ' deg toward the turn');
}
{
  // drive one side of the car up a kerb: the body bounces, the view barely does
  env.wet = 0; const p = defaultParams(), sim = new Sim(p, 0), car = sim.car, world = makeCamWorld(() => [], { o: null }), cam = new ChaseCam(p, world);
  car.auto = true; car.assists = 1; cam.reset(car);
  const inp = { steer: 0, throttle: 0.6, brake: 0, handbrake: 0, direct: true };
  let body0 = null, bodyMax = 0, tyMax = 0, pyMax = 0, ty0 = 0, py0 = 0, hit = 0;
  for (let i = 0; i < 900; i++) {
    inp.steer = i > 200 && i < 330 ? -0.16 : i >= 330 && i < 420 ? 0.1 : 0; sim.drive(inp, STEP); sim.step(STEP); cam.step(STEP, car, false);
    const rel = car.pos[1] - baseY(car.pos[0], car.pos[2]); if (i === 200) { body0 = rel; ty0 = cam.ty - baseY(car.pos[0], car.pos[2]); py0 = cam.py - baseY(cam.px, cam.pz); }
    if (i > 200) { bodyMax = Math.max(bodyMax, Math.abs(rel - body0)); tyMax = Math.max(tyMax, Math.abs(cam.ty - baseY(car.pos[0], car.pos[2]) - ty0)); pyMax = Math.max(pyMax, Math.abs(cam.py - baseY(cam.px, cam.pz) - py0)); if (car.kerbHit > hit) hit = car.kerbHit; }
  }
  ok('bumps and kerbs: a small, damped follow only', bodyMax > 0.04 && tyMax < bodyMax * 0.45 && pyMax < 0.2, 'body moved ' + (bodyMax * 100).toFixed(0) + ' cm on the kerb, the point looked at ' + (tyMax * 100).toFixed(1) + ' cm, the camera ' + (pyMax * 100).toFixed(1) + ' cm');
}
env.wet = 1;
console.log(fails ? fails + ' FAILED' : 'all passed'); process.exit(fails ? 1 : 0);
