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
import { lookNum } from './render/look.js';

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
// PC2-2 (17 Dec, the feel references): the camera's distance, height, lag and field of view come from their one home,
// data/tune.json (car.camera_*), measured from GTA V's chase camera (production/research/lane/FEEL-REFS-2026-12-17.md);
// the study's own table (qr/params.js) stays as the study left it, as B2 asks.
const CAM_P = Object.assign(defaultParams(), {
  camDist: num('car.camera_back_m'),
  camHeight: num('car.camera_up_m'),
  camLag: num('car.camera_lag_s'),
  camFovRest: num('car.camera_fov_rest_deg'),
  camFovSpeed: num('car.camera_fov_90mph_deg'),
  // B3f (B-229): straight between the sheet's rows at rest, 30, 60 and 90 mph (his pick of 18 Dec, in proportion)
  camFovAt: [
    [0, num('car.camera_fov_rest_deg')],
    [30, num('car.camera_fov_30mph_deg')],
    [60, num('car.camera_fov_60mph_deg')],
    [90, num('car.camera_fov_90mph_deg')],
  ],
  // B-214's swing round the car after the hand's look, moved from qr/params.js to its row (B3f, B-229)
  camHandSwing: num('car.camera_hand_swing_rad_s'),
});
export const CAB_CAM = new ChaseCam(CAM_P, yard);
const LOOK = { yaw: null, pitch: null };
// B2f (1.2.2, B-214): the hand's turn not yet given to the camera's place round the car, and the fastest it is given
const SWING = { left: 0 };
const HAND_SWING_MOST = CAB_CAM.p.camHandSwing;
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
// PC2-2 (17 Dec): getting into a car, the view glides from where his own camera stood to behind the car over a
// moment, as GTA's does, instead of cutting there in one frame (an 8.7 m jump at the parked saloon's door). A drill's
// start, a Reset and a load are cuts and keep the cut.
const ENTER_BLEND_S = lookNum('look.cab_camera_enter_blend_s'); // B-225: data/look.json (data/tune.json is guarded to the builder)
const BLEND = { t: -1, pos: null, quat: null, fov: 0 };
function blendFrom(camera, dt) {
  if (BLEND.t < 0) return;
  BLEND.t += dt;
  const u = Math.min(1, BLEND.t / ENTER_BLEND_S), k = u * u * (3 - 2 * u);
  if (u >= 1) { BLEND.t = -1; return; }
  camera.position.lerpVectors(BLEND.pos, camera.position.clone(), k);
  camera.quaternion.copy(BLEND.quat.clone().slerp(camera.quaternion, k));
  camera.fov = BLEND.fov + (camera.fov - BLEND.fov) * k;
  camera.updateProjectionMatrix();
}
export function cabCamReset(veh, camera, look, glide = false) {
  if (glide && camera.position && camera.quaternion) {
    BLEND.t = 0;
    BLEND.pos = camera.position.clone();
    BLEND.quat = camera.quaternion.clone();
    BLEND.fov = camera.fov;
  } else BLEND.t = -1;
  CAB_CAM.mode = 0;
  CAB_CAM.footK = 0;
  CAB_CAM.reset(veh);
  SWING.left = 0;
  LOOK.yaw = look ? look.yaw : null;
  LOOK.pitch = look ? look.pitch : null;
  CAB_CAM.apply(shim(camera), 1, 0, [veh.pos[0], 0, veh.pos[2]], veh);
  blendFrom(camera, 0);
}
export function cabCamStep(dt, veh, camera, look) {
  if (look) {
    const dYaw = LOOK.yaw == null ? 0 : wrap(look.yaw - LOOK.yaw), dPitch = LOOK.pitch == null ? 0 : look.pitch - LOOK.pitch;
    LOOK.yaw = look.yaw;
    LOOK.pitch = look.pitch;
    if (dYaw !== 0 || dPitch !== 0) {
      // B2f (1.2.2, B-214): the hand's own turn moves the camera round the car by the same angle, not through the
      // arm's lag (which is for the car's moves: it trails a turn), at up to HAND_SWING_MOST a second.
      // B3f (B-237): the free look itself turns at that pace too (below), with the camera's place: taken whole at
      // once, the arm's end ran ahead of a camera held to the swing's pace and the lag's pull then added to the
      // swing (1.6 m in one step as the right stick let go, drive lab seed 1990, 'camera: the mouse in the cab')
      SWING.left = wrap(SWING.left + dYaw);
      CAB_CAM.freeP = Math.min(0.5, Math.max(-0.35, CAB_CAM.freeP + dPitch));
      CAB_CAM.idle = 0; // the study's hold before it swings back behind the car starts again
    }
  }
  if (SWING.left !== 0) {
    // the camera's place turned about the car; the step below still pulls the arm in front of anything solid
    const most = HAND_SWING_MOST * dt, d = Math.max(-most, Math.min(most, SWING.left));
    SWING.left = Math.abs(SWING.left - d) < 1e-9 ? 0 : SWING.left - d;
    CAB_CAM.free = wrap(CAB_CAM.free + d); // all the way round: the free look is an angle, kept in -pi..pi
    const ox = CAB_CAM.px - veh.pos[0], oz = CAB_CAM.pz - veh.pos[2], cs = Math.cos(d), sn = Math.sin(d);
    CAB_CAM.px = veh.pos[0] + ox * cs + oz * sn;
    CAB_CAM.pz = veh.pos[2] + oz * cs - ox * sn;
  }
  CAB_CAM.step(dt, veh, false, 0, 0);
  CAB_CAM.apply(shim(camera), 1, dt, [veh.pos[0], 0, veh.pos[2]], veh);
  blendFrom(camera, dt);
}
