// Builds: B2 the cab's camera in the Driving yard (B2 Reads src/qr/camera.js: "the cab's camera is it, never a
// second one") and the yard's own starting place. The camera is the study's ChaseCam, stepped at its 1/120 s
// physics step twice inside each 1/60 s logic step; the vehicle it follows is the study's own car, mirrored into
// the scene's frame (map north is scene minus z, so the harness's camera reading matches the cab's place).
import { G } from './state.js';
import { ChaseCam } from './qr/camera.js';
import { defaultParams } from './qr/params.js';
import { CAB } from './qr/cab.js';
import { OLD } from './render/core.js';

// The Driving yard: open level ground away from the town's walls and map edge (probe: no town box within 120 m),
// at least 80 m clear ahead and 40 m each side for the oracles' drives.
export const YARD = { x: -800, z: -800, ang: 0, hour: 10, kind: 'dry' };
const WORLD = { base: () => 0, ground: () => 0, blocked: () => -1 };
let chase = null;
const pv = { pos: new Float64Array(3), vel: new Float64Array(3), heading: 0, speed: 0, bodySlip: 0, yawRate: 0, steer: 0, accLat: 0, wheels: [], rideH: 0 };
function sync() {
  const v = CAB.veh;
  pv.pos[0] = v.pos[0]; pv.pos[1] = v.pos[1]; pv.pos[2] = -v.pos[2] - OLD.z; // the scene's local frame (player camZ)
  pv.vel[0] = v.vel[0]; pv.vel[1] = v.vel[1]; pv.vel[2] = -v.vel[2];
  pv.heading = Math.PI - v.heading;
  pv.speed = v.speed; pv.bodySlip = -v.bodySlip; pv.yawRate = -v.yawRate; pv.steer = -v.steer; pv.accLat = -v.accLat;
}
export function yardReset() {
  if (!chase) chase = new ChaseCam(defaultParams(), WORLD);
  sync();
  chase.reset(pv);
}
export function yardStep(camera, dt) {
  if (!chase) yardReset();
  sync();
  for (let i = 0; i < 2; i++) chase.step(1 / 120, pv);
  chase.apply(camera, 1, dt, [pv.pos[0], 0, pv.pos[2]], pv);
}
