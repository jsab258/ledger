// Scripted drives through the real frame loop (camera, sound state and effects all live), with pictures.
// In software rendering each frame advances 0.1 s of game time.
const setup = (wet, tod) => `const q = window.QR; q.orbit = null; q.script = null; q.S.wet = ${wet}; q.env.wet = ${wet}; q.S.tod = ${tod}; q.core.apply(${tod}, ${wet}, 0, true);`;
const info = `const c = q.car; return { mph: (c.speed * 2.237).toFixed(1), gear: c.gearSel, rpm: c.rpm.toFixed(0), pos: [c.pos[0].toFixed(1), c.pos[2].toFixed(1)], slip: (c.bodySlip * 57.3).toFixed(1), calls: q.perf.calls, tris: q.perf.tris, dmg: q.pcar.dmg.total.toFixed(2) };`;
const sc = (name, body, frames, after) => ({ name, run: new Function(body + info), frames, after: after ? new Function(after) : undefined });
const key = (expr) => `q.script = (inp) => { const t = (q.T = (q.T || 0) + 0.1); ${expr} };`;
export default [
  sc('v01_demo_dusk', setup(1, 1) + `q.car.reset(-1.65, 38, Math.PI); q.sim.proxy.sync(); q.car.auto = true; q.mode = 'demo'; q.auto.begin(); q.cam.reset(q.car);`, 90),
  sc('v02_demo_dusk_b', `const q = window.QR;`, 110),
  sc('v03_demo_close', `const q = window.QR; q.cam.toggle();`, 80),
  sc('v04_demo_night_heavy', setup(2, 2) + `q.cam.toggle(); q.mode = 'demo';`, 120),
  sc('v05_demo_day_dry', setup(0, 0) + `q.mode = 'demo';`, 120),
  // manual legs: full throttle up the hill in second
  sc('v06_hill', setup(1, 1) + `q.mode = 'drive'; q.car.auto = false; q.car.reset(-1.65, -66, Math.PI, 9); q.sim.proxy.sync(); q.cam.reset(q.car); q.T = 0;` + key(`inp.throttle = 1; inp.steer = 0;`), 45),
  sc('v07_brake_wet', setup(1, 1) + `q.mode = 'drive'; q.car.reset(-40, 1.65, Math.PI / 2, 17); q.sim.proxy.sync(); q.cam.reset(q.car); q.T = 0;` + key(`inp.throttle = t < 0.6 ? 0.6 : 0; inp.brake = t >= 0.6 ? 0.84 : 0; inp.steer = t > 1.2 ? 1 : 0;`), 16),
  sc('v08_corner_dry', setup(0, 0) + `q.mode = 'drive'; q.car.reset(-1.65, 40, Math.PI, 12); q.sim.proxy.sync(); q.cam.reset(q.car); q.T = 0;` + key(`inp.throttle = t < 2.2 ? 0.5 : 0.9; inp.brake = 0; inp.steer = t > 2.2 ? -1 : 0;`), 30),
  sc('v09_handbrake_wet', setup(1, 2) + `q.mode = 'drive'; q.car.reset(-50, 61.65, Math.PI / 2, 13); q.sim.proxy.sync(); q.cam.reset(q.car); q.T = 0;` + key(`inp.throttle = t < 1 ? 0.5 : 0; inp.steer = t > 1 ? 1 : 0; inp.handbrake = t > 1.25 && t < 2.6 ? 1 : 0;`), 24),
  sc('v10_quay_cobbles', setup(1, 1) + `q.mode = 'drive'; q.car.reset(20, 68, -Math.PI / 2, 9); q.sim.proxy.sync(); q.cam.reset(q.car); q.T = 0;` + key(`inp.throttle = 0.45; inp.steer = 0;`), 22),
  sc('v11_lookback', `const q = window.QR; ` + key(`inp.throttle = 0.3; inp.back = true;`), 10),
];
