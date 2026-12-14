const sc = (name, body, frames = 6) => ({ name, run: new Function(`const q = window.QR; q.script = null; q.mode = 'drive'; q.S.wet = 0; q.env.wet = 0; q.S.tod = 0; q.core.apply(0, 0, 0, true); q.car.reset(40, 68, 0); q.sim.proxy.sync();` + body + `return q.sim.traffic.parked.slice(0, 6).map((b) => [b.x.toFixed(1), b.z.toFixed(1), b.style].join(',')).join(' | ');`), frames });
// Back Street row: cars at x = -36.3, -30.7, -25.1 on the north kerb (z about -62.3), facing east
export default [
  sc('pk1_rear', `q.orbit = { at: [-36.3, 0, -62.3], a: -Math.PI / 2 + 0.5, d: 5.5, h: 1.3, t: 0.7, fov: 38 };`),
  sc('pk2_front', `q.orbit = { at: [-25.1, 0, -62.3], a: Math.PI / 2 - 0.5, d: 5.5, h: 1.3, t: 0.7, fov: 38 };`),
  sc('pk3_row_night', `q.S.tod = 2; q.S.wet = 1; q.env.wet = 1; q.core.apply(2, 1, 0, true); q.orbit = { at: [-30.7, 0, -62.3], a: 0.2, d: 9, h: 1.6, t: 0.7, fov: 45 };`),
  sc('pk4_van', `q.orbit = { at: [q.sim.traffic.parked.find((b) => b.style === 3).x, 0, q.sim.traffic.parked.find((b) => b.style === 3).z], a: 2.4, d: 6.5, h: 1.6, t: 0.9, fov: 40 };`),
];
