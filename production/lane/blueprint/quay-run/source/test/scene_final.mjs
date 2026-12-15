const setup = (wet, tod) => `const q = window.QR; q.orbit = null; q.script = null; q.S.wet = ${wet}; q.env.wet = ${wet}; q.S.tod = ${tod}; q.core.apply(${tod}, ${wet}, 0, true);`;
const sc = (name, body, frames) => ({ name, run: new Function(body + `return 'ok';`), frames });
export default [
  sc('f1_dusk', setup(1, 1) + `q.car.reset(-1.65, 38, Math.PI); q.sim.proxy.sync(); q.car.auto = true; q.mode = 'demo'; q.auto.begin(); q.cam.reset(q.car);`, 60),
  sc('f2_night_fore', setup(1, 2) + `q.mode = 'demo';`, 150),
  sc('f3_night_close', setup(2, 2) + `q.cam.toggle(); q.mode = 'demo';`, 90),
  sc('f4_parked_front', setup(0, 0) + `q.cam.toggle(); q.mode = 'drive'; q.car.reset(-20, -58.35, -Math.PI / 2, 0); q.sim.proxy.sync(); q.orbit = { a: 0.5, d: 7.5, h: 1.4, t: 0.6, fov: 40 };`, 6),
  sc('f5_parked_rear', `const q = window.QR; q.car.reset(-42, -58.35, Math.PI / 2, 0); q.sim.proxy.sync(); q.orbit = { a: 0.45, d: 7.5, h: 1.4, t: 0.6, fov: 40 };`, 6),
  sc('f6_menu', `const q = window.QR; q.orbit = null; q.mode = 'menu';`, 6),
];
