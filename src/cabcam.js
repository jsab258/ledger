// Builds: 1.2.2 car camera (B2). The cab's camera is the driving study's chase camera (src/qr/camera.js), the study's
// tuning from src/qr/params.js, made by the game's own code: no second chase camera. It works in the map frame
// (x east, z north, y up); the shim turns its pose into the scene-local place the game's camera stands in.
//
// PC2 fixes 4 and 6 (17 Dec): the study's camera already has a free look round the car that eases back behind it
// after a pause, and an arm that shortens in front of anything solid; the game handed it neither. Its world is now
// the yard's own: the drawn ground (qr/world.js) for its height, and the map's buildings and tall street things
// (game/mapwalk.js cameraBlocked, the same walls the on-foot camera keeps out of) for its arm. The look: the right
// stick and the mouse already turn the game's own look (player.js cam.yaw and cam.pitch, the same rates as on foot);
// what they turned since the last step swings the chase camera's free look by the same angle, so the camera goes all
// the way round the car and up and down, and the study's own hold and ease bring it back behind the car.
import { ChaseCam } from './qr/camera.js';
import { defaultParams } from './qr/params.js';
import { OLD } from './render/core.js';
import { drawnGroundAt } from './qr/world.js';
import { cameraBlocked } from './game/mapwalk.js';
import { num } from './game/data.js';

const MARGIN = 0.35; // metres the camera keeps from a wall or post
const SAMPLE = 0.12; // metres between the arm's tests
const gy = (x, z) => {
  const g = drawnGroundAt(x, z, Infinity);
  return g === null ? 0 : g;
};
const yard = {
  base: gy,
  ground: gy,
  // how far along the line from a to b something solid starts, 0..1, or -1 when the line is clear
  blocked(ax, az, bx, bz) {
    const len = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(len / SAMPLE));
    for (let i = 1; i <= n; i++) {
      const t = i / n;
      if (cameraBlocked(ax + (bx - ax) * t, az + (bz - az) * t, MARGIN)) return Math.max(0, (i - 1) / n);
    }
    return -1;
  },
  over: () => 0,
  push: (x, z, out) => {
    out[0] = x;
    out[1] = z;
    return out;
  },
};
export const CAB_CAM = new ChaseCam(defaultParams(), yard);
const LOOK = { yaw: null, pitch: null };
// B2f (1.2.2, B-214): the hand's turn not yet given to the camera's place round the car, and the fastest it is given
const SWING = { left: 0 };
const HAND_SWING_MOST = num('cam.cab.hand_swing_most_radians_per_second');
const TAU = Math.PI * 2;
const wrap = (a) => a - TAU * Math.floor((a + Math.PI) / TAU);

function shim(cam) {
  return {
    get aspect() { return cam.aspect; },
    get fov() { return cam.fov; },
    set fov(v) { cam.fov = v; },
    position: { set(x, y, z) { cam.position.set(x, y, -z - OLD.z); } },
    up: { set(x, y, z) { cam.up.set(x, y, z); } },
    lookAt(x, y, z) { cam.lookAt(x, y, -z - OLD.z); },
    rotateZ(a) { cam.rotateZ(-a); }, // B-195: the map's frame mirrors the study's, so its lean into a corner turns over too
    updateProjectionMatrix() { cam.updateProjectionMatrix(); },
  };
}
// look: the game's own look (player.js cam), read for what the stick and mouse turned
export function cabCamReset(veh, camera, look) {
  CAB_CAM.mode = 0;
  CAB_CAM.footK = 0;
  CAB_CAM.reset(veh);
  SWING.left = 0;
  LOOK.yaw = look ? look.yaw : null;
  LOOK.pitch = look ? look.pitch : null;
  CAB_CAM.apply(shim(camera), 1, 0, [veh.pos[0], 0, veh.pos[2]], veh);
}
export function cabCamStep(dt, veh, camera, look) {
  if (look) {
    const dYaw = LOOK.yaw == null ? 0 : wrap(look.yaw - LOOK.yaw), dPitch = LOOK.pitch == null ? 0 : look.pitch - LOOK.pitch;
    LOOK.yaw = look.yaw;
    LOOK.pitch = look.pitch;
    if (dYaw !== 0 || dPitch !== 0) {
      const was = CAB_CAM.free;
      CAB_CAM.free = wrap(CAB_CAM.free + dYaw); // all the way round: the free look is an angle, kept in -pi..pi
      // B2f (1.2.2, B-214): the hand's own turn moves the camera round the car by the same angle, not through the
      // arm's lag (which is for the car's moves: it trails a turn), at up to HAND_SWING_MOST a second
      SWING.left = wrap(SWING.left + wrap(CAB_CAM.free - was));
      CAB_CAM.freeP = Math.min(0.5, Math.max(-0.35, CAB_CAM.freeP + dPitch));
      CAB_CAM.idle = 0; // the study's hold before it swings back behind the car starts again
    }
  }
  if (SWING.left !== 0) {
    // the camera's place turned about the car; the step below still pulls the arm in front of anything solid
    const most = HAND_SWING_MOST * dt, d = Math.max(-most, Math.min(most, SWING.left));
    SWING.left = Math.abs(SWING.left - d) < 1e-9 ? 0 : SWING.left - d;
    const ox = CAB_CAM.px - veh.pos[0], oz = CAB_CAM.pz - veh.pos[2], cs = Math.cos(d), sn = Math.sin(d);
    CAB_CAM.px = veh.pos[0] + ox * cs + oz * sn;
    CAB_CAM.pz = veh.pos[2] + oz * cs - ox * sn;
  }
  CAB_CAM.step(dt, veh, false, 0, 0);
  CAB_CAM.apply(shim(camera), 1, dt, [veh.pos[0], 0, veh.pos[2]], veh);
}
