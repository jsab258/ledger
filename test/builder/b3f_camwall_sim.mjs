// B3f builder check (B-235): the study's chase camera (src/qr/camera.js) behind a car driven straight into a wall
// at z = WALL, which stops dead at its bumper; prints the camera's largest move in one step. No browser: the world is
// a plane wall with the yard camera's margin and sample (src/cabcam.js). Tuning as data/tune.json's car rows.
//   node test/builder/b3f_camwall_sim.mjs [CAMERA_JS]   (CAMERA_JS: another copy of camera.js to compare)
import { pathToFileURL, fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
const SRC = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'src');
const which = process.argv[2] || join(SRC, 'qr', 'camera.js');
const { ChaseCam } = await import(pathToFileURL(which).href);
const { defaultParams } = await import(pathToFileURL(join(SRC, 'qr', 'params.js')).href);
const WALL = 40, MARGIN = 0.35, SAMPLE = 0.12;
const inWall = (x, z) => z > WALL - MARGIN && Math.abs(x) < 30;
const world = {
  base: () => 0, ground: () => 0, over: () => 0, push: (x, z, o) => { o[0] = x; o[1] = z; return o; },
  blocked(ax, az, bx, bz) { const len = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(len / SAMPLE)); for (let i = 1; i <= n; i++) { const t = i / n; if (inWall(ax + (bx - ax) * t, az + (bz - az) * t)) return Math.max(0, (i - 1) / n); } return -1; },
};
const p = Object.assign(defaultParams(), { camDist: 6.3, camHeight: 1.9, camLag: 0.17, camFovRest: 78, camFovSpeed: 101.9 });
for (const [v, steer] of [[15, 0], [12, 0.05], [9, 0.1], [6, 0]]) {
  const cam = new ChaseCam(p, world);
  const veh = { pos: [0, 0.4, 0], vel: [0, 0, v], heading: 0, speed: v, bodySlip: 0, yawRate: 0, steer: 0 };
  cam.reset(veh);
  const dt = 1 / 60; let worst = 0, at = 0, stopped = -1;
  for (let i = 0; i < 400; i++) {
    const bump = WALL - 2.1;
    if (veh.pos[2] < bump) { veh.pos[2] = Math.min(bump, veh.pos[2] + veh.speed * dt); veh.heading += steer * dt; veh.pos[0] += Math.sin(veh.heading) * veh.speed * dt; }
    if (veh.pos[2] >= bump && stopped < 0) { stopped = i; veh.speed = 0; veh.vel = [0, 0, 0]; }
    const ox = cam.px, oy = cam.py, oz = cam.pz;
    cam.step(dt, veh, false, 0, 0);
    if (i > 5) { const d = Math.hypot(cam.px - ox, cam.py - oy, cam.pz - oz); if (d > worst) { worst = d; at = i; } }
  }
  console.log(which, 'v', v, 'steer', steer, 'worst step move', worst.toFixed(2), 'm at step', at, 'stopped at', stopped);
}
