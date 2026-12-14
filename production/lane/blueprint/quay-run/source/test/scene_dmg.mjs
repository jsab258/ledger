// Controlled crashes, then a walk round the car to look at the damage.
const pre = `const q = window.QR; q.script = null; q.mode = 'drive'; q.S.tod = 0; q.S.wet = 0; q.env.wet = 0; q.core.apply(0, 0, 0, true);`;
const info = `const d = q.pcar.dmg; return { front: d.front.toFixed(2), rear: d.rear.toFixed(2), left: d.left.toFixed(2), right: d.right.toFixed(2), broken: Object.keys(d.broken).join(' '), glass: JSON.stringify(d.glass), hangF: d.hangF, hangR: d.hangR, steam: d.steam, pull: d.pull.toFixed(3), mph: (q.car.speed * 2.237).toFixed(1) };`;
const crash = (name, x, z, hd, v, steps, a, d = 5, h = 1.5, inp = '{ steer: 0, throttle: 0.2, brake: 0, handbrake: 0 }') => ({ name, run: new Function(pre + `q.pcar.repair(); q.car.steerBias = 0; q.car.reset(${x}, ${z}, ${hd}, ${v}); q.sim.proxy.sync(); q.run(${steps}, () => (${inp})); q.orbit = { a: ${a}, d: ${d}, h: ${h}, t: 0.7, fov: 34 };` + info), frames: 5 });
const look = (name, a, d = 5, h = 1.5) => ({ name, run: new Function(`const q = window.QR; q.orbit = { a: ${a}, d: ${d}, h: ${h}, t: 0.7, fov: 34 };` + info), frames: 4 });
export default [
  crash('k1_wall_20', -50, 1.65, -Math.PI / 2, 9, 420, 0.6), look('k1b', -0.5),
  crash('k2_wall_45', -40, 1.65, -Math.PI / 2, 20, 360, 0.6), look('k2b', -0.6, 5, 1.2), look('k2c', Math.PI + 0.5),
  crash('k3_scrape', -40, -1.2, Math.PI / 2 + 0.18, 13, 300, 1.3), look('k3b', 0.9),
  crash('k4_reverse_bollard', 0, 66, Math.PI, 0, 420, Math.PI - 0.5, 5, 1.5, '{ steer: 0, throttle: 0, brake: 0, handbrake: 0 }'),
  crash('k5_parked_30', -52, -61.9, Math.PI / 2, 13.4, 300, 0.7), look('k5b', -0.7),
];
