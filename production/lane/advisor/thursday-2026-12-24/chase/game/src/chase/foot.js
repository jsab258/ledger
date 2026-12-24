// A constable on his feet: out of the car, to the window, or after a man who runs. Bodies are drawn by the game; here he is a round thing that walks, runs, stands and jumps clear.
import { findPath } from '../path.js';
import { hyp, clamp, wrap } from './small.js';
const { atan2, sin, cos, min, max, abs } = Math;

export const man = (id, n, x, z, yaw) => ({ id, n, x, z, yaw, v: 0, mode: 'stand', ran: 0, way: null, wayT: 0, gx: x, gz: z, downT: 0, r: .28 });
/** W: collide.js. goal { x, z } or null; pace m/s; F: the numbers of RULES.foot; cars = things he keeps out of the way of */
export function walk(m, dt, W, goal, pace, F, skip = null) {
  if (m.downT > 0) { m.downT -= dt; m.v = 0; m.mode = 'down'; if (m.downT <= 0) { m.mode = 'stand'; m.ran = 9; } return; }
  if (!goal) { m.v = max(0, m.v - 8 * dt); m.mode = 'stand'; return; }
  if (pace > 2.5) { m.ran += dt; if (m.ran > F.blown) pace = min(pace, F.blownPace); } else m.ran = max(0, m.ran - dt * .5);
  const d = hyp(goal.x - m.x, goal.z - m.z); m.wayT -= dt; if (!m.way || m.wayT <= 0 || hyp(goal.x - m.gx, goal.z - m.gz) > 1.2) { m.wayT = .5; m.gx = goal.x; m.gz = goal.z; m.way = d > 45 ? [[goal.x, goal.z]] : findPath((x, z) => clear(W, x, z, .27, skip), m.x, m.z, goal.x, goal.z, { near: .5, most: 900 }) || [[goal.x, goal.z]]; }
  while (m.way.length > 1 && hyp(m.way[0][0] - m.x, m.way[0][1] - m.z) < .35) m.way.shift(); const t = m.way[0] || [goal.x, goal.z], dx = t[0] - m.x, dz = t[1] - m.z, l = hyp(dx, dz), stop = d < .25; const want = stop ? 0 : min(pace, l * 4 + .3); m.v += clamp(want - m.v, -9 * dt, 5 * dt);
  const ox = m.x, oz = m.z; if (l > .05 && !stop) { m.yaw += clamp(wrap(atan2(dx, dz) - m.yaw), -9 * dt, 9 * dt); m.x += dx / l * m.v * dt; m.z += dz / l * m.v * dt; } const p = { x: m.x, z: m.z }; W.pushCircle(p, m.r, skip); m.x = p.x; m.z = p.z; m.got = (m.got ?? m.v) + (hyp(m.x - ox, m.z - oz) / max(dt, 1e-4) - (m.got ?? m.v)) * min(1, dt * 5); /* how fast he really gets on */ if (m.v > .9 && m.got < .3) m.v = .5; /* something stands in his way: he does not run on the spot */ const w = min(m.v, m.got + .6); m.mode = w > 2.5 ? 'run' : w > .5 ? 'walk' : 'stand';
}
/** can somebody of radius r stand there */
export function clear(W, x, z, r, skip) { for (const s of W.near(x, z, r + .05)) if ((s.h ?? 9) > .3 && W.outOf(s, x, z, r)) return false; if (W.car && W.car !== skip && W.circle(W.car.shell, x, z, r)) return false; for (const c of W.parked) if (!c.gone && c !== skip && abs(c.x - x) < 4 && abs(c.z - z) < 4 && W.circle(c.shell, x, z, r)) return false; return true; }
/** a car comes at him: he gets out of its way. cars = [{ x, z, vx, vz, yaw, half, front, rear }]. True while he jumps */
export function dodge(m, dt, W, cars) {
  if (m.downT > 0) return false; for (const c of cars) { const v = hyp(c.vx, c.vz); if (v < 2) continue; const dx = m.x - c.x, dz = m.z - c.z, on = (dx * c.vx + dz * c.vz) / v, side = (dx * c.vz - dz * c.vx) / v; if (on < 0 || on > v * 1.1 + 3 || abs(side) > c.half + .75) continue; const g = side >= 0 ? 1 : -1, p = { x: m.x + c.vz / v * g * 4.6 * dt, z: m.z - c.vx / v * g * 4.6 * dt }; W.pushCircle(p, m.r, null); m.x = p.x; m.z = p.z; m.v = 4; m.mode = 'jump'; m.yaw = atan2(-dx, -dz); m.way = null; return true; } return false;
}
