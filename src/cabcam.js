// Builds: 1.2.2 car camera (B2). The cab's camera is the driving study's chase camera (src/qr/camera.js), the study's
// tuning from src/qr/params.js, made by the game's own code: no second chase camera. It works in the map frame
// (x east, z north, y up); the shim turns its pose into the scene-local place the game's camera stands in.
import { ChaseCam } from './qr/camera.js';
import { defaultParams } from './qr/params.js';
import { OLD } from './render/core.js';

const open = { base: () => 0, ground: () => 0, blocked: () => -1, over: () => 0, push: (x, z, out) => { out[0] = x; out[1] = z; return out; } };
export const CAB_CAM = new ChaseCam(defaultParams(), open);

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
export function cabCamReset(veh, camera) {
  CAB_CAM.mode = 0;
  CAB_CAM.footK = 0;
  CAB_CAM.reset(veh);
  CAB_CAM.apply(shim(camera), 1, 0, [veh.pos[0], 0, veh.pos[2]], veh);
}
export function cabCamStep(dt, veh, camera) {
  CAB_CAM.step(dt, veh, false, 0, 0);
  CAB_CAM.apply(shim(camera), 1, dt, [veh.pos[0], 0, veh.pos[2]], veh);
}
