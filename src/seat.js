// Builds: 1.2.3 6.11.3 verb:getin (B4f Finish 4: "out of the cab in one frame with no movement of getting out"; review
// 16 on B3: "getting into the cab is a wait, not a get-in"). His way between a car's seat and the ground by its door in
// the Driving yard, as a movement: this file says where along it he is, a logic step at a time, and the drawing puts his
// body there (render/sync.js, render/rig.js 'climb'). The times stay player.js's and data/labs.json's (drive_yard.getin):
// 1.2.3's 1.5 to 2.5 s in and under 2 s out. No clip of a car's door is in the ready-made start and no door of the car
// is a part of its own yet (both owed), so he is seen to turn, duck, step out and straighten, the door itself still shut.
import { G } from './state.js';
import { LAB } from './labs.js';
import { hyp, clamp, angDiff } from './util.js';

const K = LAB.drive_yard.getin.climb;
// u: 0 seated, 1 standing at the door. side: 1 the car's right (his own door), -1 its left. to: where he stands then,
// metres ahead of the car's middle and to its right
export const SEAT = { car: null, u: 0, out: false, side: 1, to: [0, 0] };
export const seatFree = () => {
  SEAT.car = null;
  SEAT.u = 0;
};
export const alongCar = (c, a, r) => [c.x + Math.sin(c.ang) * a + Math.cos(c.ang) * r, c.z + Math.cos(c.ang) * a - Math.sin(c.ang) * r];
const fromCar = (c, x, z) => {
  const dx = x - c.x, dz = z - c.z, s = Math.sin(c.ang), o = Math.cos(c.ang);
  return [dx * s + dz * o, dx * o - dz * s];
};
// Where he gets out: his own door if a man can stand there and nothing (a wall) is between it and the car, else the
// other, else a little back along either side. free(x, z): could he stand there. Null: no door has room (player.js
// then takes the nearest clear ground, as before).
export function doorOut(c, free, open) {
  for (const back of K.out_backs_m)
    for (const side of [1, -1]) {
      const r = side * K.out_beside_m,
        at = alongCar(c, K.door_ahead_m - back, r);
      if (!free(at[0], at[1])) continue;
      let clear = true;
      for (let q = K.stands_in_m; q < K.out_beside_m && clear; q += K.looks_every_m) clear = open(...alongCar(c, K.door_ahead_m - back, side * q));
      if (clear) return { x: at[0], z: at[1], side, to: [K.door_ahead_m - back, r] };
    }
  return null;
}
export function beginOut(c, spot) {
  const to = spot.to || fromCar(c, spot.x, spot.z);
  Object.assign(SEAT, { car: c, u: 0, out: true, side: spot.side || Math.sign(to[1]) || 1, to });
}
// His way to a door: the nearer side's, round the car's corner if he stands before or behind it. Answers how many steps
// it takes him, at a walk, or quicker if it is far (the door is his in the time 1.2.3 gives, from either side).
const WALK = { car: null, pts: [], left: 0, v: 0 };
export function beginIn(c, enterSteps) {
  const t = G.tom,
    [a, r] = fromCar(c, t.x, t.z),
    side = r >= 0 ? 1 : -1,
    door = [K.door_ahead_m, side * K.stands_in_m],
    pts = [];
  if (Math.abs(a) > K.half_long_m && Math.abs(r) < K.stands_in_m) pts.push([Math.sign(a) * (K.half_long_m + K.corner_m), side * K.stands_in_m]);
  pts.push(door);
  let far = 0, p = [a, r];
  for (const q of pts) {
    far += hyp(p[0], p[1], q[0], q[1]);
    p = q;
  }
  const v = clamp((far * 60) / K.walk_at_most_steps, K.walks_mps, K.hurries_mps);
  Object.assign(WALK, { car: c, pts: pts.map((q) => alongCar(c, q[0], q[1])), v });
  Object.assign(SEAT, { car: null, u: 1, out: false, side, to: door });
  return { walk: Math.ceil((far * 60) / v), climb: Math.max(K.climb_at_least_steps, enterSteps - Math.ceil((far * 60) / v)) };
}
// One step of the walk to the door. Answers his pace while he is still on his way, 0 once he is there.
export function walkToDoor(dt) {
  const t = G.tom, to = WALK.pts[0];
  if (!to) {
    // turned to face the way the car does, his side to the seat
    t.ang += clamp(angDiff(t.ang, WALK.car.ang), -K.turns_radians_per_s * dt, K.turns_radians_per_s * dt);
    return 0;
  }
  const d = hyp(t.x, t.z, to[0], to[1]), step = WALK.v * dt;
  if (d > 1e-6) {
    const last = WALK.pts.length === 1 && d < K.squares_up_m;
    t.ang += clamp(angDiff(t.ang, last ? WALK.car.ang : Math.atan2(to[0] - t.x, to[1] - t.z)), -K.turns_radians_per_s * dt, K.turns_radians_per_s * dt);
  }
  if (d <= step) {
    t.x = to[0];
    t.z = to[1];
    WALK.pts.shift();
  } else {
    t.x += ((to[0] - t.x) / d) * step;
    t.z += ((to[1] - t.z) / d) * step;
  }
  return WALK.v;
}
export function climbTo(c, u) {
  SEAT.car = c;
  SEAT.u = clamp(u, 0, 1);
}
const smooth = (x) => {
  const v = clamp(x, 0, 1);
  return v * v * (3 - 2 * v);
};
// Where his body is now, for the drawing: metres ahead and to the right of the car's middle, how far the ground has him
// instead of the car (0 to 1), and how far he is turned from the car's heading, radians to the right
export function seatPlace(seat) {
  const u = SEAT.u, to = SEAT.to,
    r = smooth((u - K.shifts_from) / (1 - K.shifts_from));
  return {
    ahead: seat[0] + (to[0] - seat[0]) * smooth(u),
    right: seat[1] + (to[1] - seat[1]) * r,
    ground: smooth((u - K.feet_from) / K.feet_over),
    turn: SEAT.side * (SEAT.out ? (Math.PI / 2) * smooth(u / K.turns_by) : K.turns_in_radians * Math.sin(Math.PI * u)),
  };
}
