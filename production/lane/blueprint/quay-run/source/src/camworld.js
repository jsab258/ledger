// What the chase camera needs to know about the town: the height of the road, and whether something solid lies
// between what it follows and where it wants to be. Walls, cars and posts all count, each with a margin, so a
// clear line means the camera has room around it and its lens does not cut into anything.
import { baseY, groundY, blocks, colliders, queryColliders } from './world.js';

const PAD = 0.32;        // room kept between the camera and anything solid, metres
// How far along the line from a to b the box x0..x1, z0..z1 (grown by pad) begins: 0..1, or -1 if the line misses it.
function segAABB(ax, az, bx, bz, x0, x1, z0, z1, pad) {
  const dx = bx - ax, dz = bz - az; let t0 = 0, t1 = 1;
  x0 -= pad; x1 += pad; z0 -= pad; z1 += pad;
  if (Math.abs(dx) < 1e-9) { if (ax < x0 || ax > x1) return -1; } else { let a = (x0 - ax) / dx, b = (x1 - ax) / dx; if (a > b) { const t = a; a = b; b = t; } if (a > t0) t0 = a; if (b < t1) t1 = b; if (t0 > t1) return -1; }
  if (Math.abs(dz) < 1e-9) { if (az < z0 || az > z1) return -1; } else { let a = (z0 - az) / dz, b = (z1 - az) / dz; if (a > b) { const t = a; a = b; b = t; } if (a > t0) t0 = a; if (b < t1) t1 = b; if (t0 > t1) return -1; }
  return t0;
}
// The same for a turned box {x, z, ux, uz, hu, vx, vz, hv} (a car's footprint).
export function segBox(ax, az, bx, bz, B, pad) {
  const rx = ax - B.x, rz = az - B.z, sx = bx - B.x, sz = bz - B.z;
  const au = rx * B.ux + rz * B.uz, av = rx * B.vx + rz * B.vz, bu = sx * B.ux + sz * B.uz, bv = sx * B.vx + sz * B.vz;
  return segAABB(au, av, bu, bv, -B.hu, B.hu, -B.hv, B.hv, pad);
}
// And for a circle (a post): the first crossing of its edge, or 0 if a is already inside it.
export function segCircle(ax, az, bx, bz, cx, cz, r) {
  const dx = bx - ax, dz = bz - az, fx = ax - cx, fz = az - cz, a = dx * dx + dz * dz, c = fx * fx + fz * fz - r * r;
  if (c <= 0) return 0; if (a < 1e-12) return -1;
  const b = fx * dx + fz * dz, disc = b * b - a * c; if (disc < 0) return -1;
  const t = (-b - Math.sqrt(disc)) / a; return t >= 0 && t <= 1 ? t : -1;
}

// Line of sight past buildings only (cars and posts do not hide anything): 0..1 where a wall begins, or -1.
export function wallBetween(ax, az, bx, bz, pad = 0) {
  let best = -1;
  for (let i = 0; i < blocks.length; i++) { const c = colliders[i], t = segAABB(ax, az, bx, bz, c.x0, c.x1, c.z0, c.z1, pad); if (t >= 0 && (best < 0 || t < best)) best = t; }
  return best;
}

// The camera's view of the town. bodies(): the vehicle footprints around (each {box, h: roof height}); skip: the
// footprint of whatever the camera is following.
//   blocked(ax, az, bx, bz): how far along the line from a to b a wall or a tall vehicle (a van) begins, 0..1, or -1.
//   over(x, z, pad): roof height of an ordinary car under the point or within pad of it, or 0. The camera's own
//     height clears a car roof, so it rides over cars instead of being pushed in by them: in a chase the car on
//     your tail stays in view below the camera.
//   push(x, z, out): a place for the camera near x, z that is clear of lamp posts and of the side of a van. A thin
//     post between the camera and the car is just something in view, so posts never shorten the arm; the camera
//     only steps round them. A van beside the camera is slid along, not jumped away from.
const TALL = 1.6;        // metres: anything with a roof this high is treated like a wall
export function makeCamWorld(bodies, skip) {
  let qx = 0, qz = 0;
  const post = (c) => {
    if (c.t !== 1 || c.h < 1.5) return;                                     // only tall posts: lamp posts, beacon poles, sign posts
    const R = c.r + PAD, dx = qx - c.x, dz = qz - c.z, d2 = dx * dx + dz * dz; if (d2 >= R * R) return;
    const d = Math.sqrt(d2); if (d > 1e-6) { qx = c.x + dx / d * R; qz = c.z + dz / d * R; } else qx = c.x + R;
  };
  return {
    base: baseY, ground: groundY,
    blocked(ax, az, bx, bz) {
      let best = wallBetween(ax, az, bx, bz, PAD);
      const len = Math.hypot(bx - ax, bz - az);
      for (const o of bodies()) {
        if (o === skip.o || o.h < TALL) continue;
        const B = o.box, dx = B.x - bx, dz = B.z - bz; if (dx * dx + dz * dz > (len + 4) * (len + 4)) continue;
        const t = segBox(ax, az, bx, bz, B, PAD); if (t >= 0 && (best < 0 || t < best)) best = t;
      }
      return best;
    },
    over(x, z, pad) {
      let h = 0;
      for (const o of bodies()) {
        if (o === skip.o || o.h < 0.9 || o.h >= TALL) continue;
        const B = o.box, dx = x - B.x, dz = z - B.z; if (dx * dx + dz * dz > 20) continue;
        if (Math.abs(dx * B.ux + dz * B.uz) < B.hu + pad && Math.abs(dx * B.vx + dz * B.vz) < B.hv + pad && o.h > h) h = o.h;
      }
      return h;
    },
    push(x, z, out) {
      qx = x; qz = z;
      // a van alongside: out of its margin by the shortest way, so the camera slides along its side instead of
      // jumping to wherever the line of sight first meets it
      for (const o of bodies()) {
        if (o === skip.o || o.h < TALL) continue;
        const B = o.box, dx = qx - B.x, dz = qz - B.z; if (dx * dx + dz * dz > 36) continue;
        const lu = dx * B.ux + dz * B.uz, lv = dx * B.vx + dz * B.vz, pu = B.hu + PAD + 0.01 - Math.abs(lu), pv = B.hv + PAD + 0.01 - Math.abs(lv); if (pu <= 0 || pv <= 0) continue;
        if (pu < pv) { const sg = lu >= 0 ? 1 : -1; qx += B.ux * pu * sg; qz += B.uz * pu * sg; } else { const sg = lv >= 0 ? 1 : -1; qx += B.vx * pv * sg; qz += B.vz * pv * sg; }
      }
      queryColliders(qx - 1, qx + 1, qz - 1, qz + 1, post); out[0] = qx; out[1] = qz; return out;
    },
  };
}
