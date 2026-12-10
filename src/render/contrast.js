// Builds: AX-11's follow-up (item 10b, 1 Dec 2026), the high-contrast switch (G24, presentation), off by default:
// a plain light edge round every person in Frank's sight and every usable thing the prompt rule covers (6.1.1: a
// door, a car door) within 15 m, at least 7 to 1 against what is behind it, with a dark rim where the background is
// light; and the prompt's own contrast raised (index.html body.hc). A person is edged only when the game's own sight
// test passes (G12: core.js inView, the same space, the line of sight, within the shape rung's reach scaled by the
// light, eyes.js), so no figure Frank could not see is ever edged; the mask is drawn with the scene's depth, so a
// part hidden behind a wall or a car is not edged either. It says nothing of who anyone is or what he knows.
// Render code only: it reads the people, Frank and the doors, and changes no state of the game.
import { THREE } from './core.js';
import { G } from '../state.js';
import { num } from '../game/data.js';
import { inView } from '../game/core.js';
import { TUNE as T } from '../game/tune/foot.js';
import { S } from './sync.js';
import { mapTown } from './maptown.js';
import { hyp } from '../util.js';
import { roomExists, doorOfRoom } from '../game/mapwalk.js';

export const HC = {
  edgePx: num('look.hc_edge_px'),
  rimPx: num('look.hc_rim_px'),
  light: num('look.hc_light'),
  minContrast: num('look.hc_min_contrast'),
  thingM: num('look.hc_thing_range_m'),
};
const LAYER = 7; // the three.js layer the edged things are drawn on for the mask, and on no other pass
export const contrastMask = { rt: null, count: 0, on: false };
let blackMat = null,
  whiteMat = null;
const tmpV = new THREE.Vector3(),
  frankV = new THREE.Vector3();

// The people and the usable things to edge this frame.
function picked() {
  const out = [],
    t = G.tom;
  if (!t || !G.story || G.story.phase !== 'play') return out;
  for (const P of G.named.concat(G.crowd)) {
    const c = S.chars[P.id];
    if (!c || !c.mesh || !c.mesh.visible || P.dead) continue;
    const light = Math.max(0, Math.min(1, typeof P.light === 'number' ? P.light : typeof t.light === 'number' ? t.light : 1));
    if (inView(P, T.shapeAtMetres * light)) out.push(c.mesh);
  }
  if (t.inCar) return out;
  // usable things within reach, measured in the scene from where Frank is drawn (the map's town stands in its own
  // frame, sync.js placeTom)
  const fm = S.tom && S.tom.mesh && S.tom.mesh.visible ? S.tom.mesh : S.tomCoat && S.tomCoat.mesh;
  if (!fm) return out;
  fm.getWorldPosition(frankV);
  const near = (m) => (m.getWorldPosition(tmpV), hyp(tmpV.x, tmpV.z, frankV.x, frankV.z) <= HC.thingM);
  if (t.space !== 'street') {
    // C5 slice 4 (AX-11 10b, usable things indoors): in one of the map's rooms the prompt rule offers the way out,
    // the room's street door seen from inside (player.js buildPrompts), and the people, edged above; the door's
    // leaf is drawn both sides, so it is edged from within
    const d = roomExists(t.space) ? doorOfRoom(t.space) : null,
      m = d && mapTown.doors.get(d.id);
    if (m && m.visible !== false && near(m)) out.push(m);
    return out;
  }
  // on the street: the map's doors (each a way in) and the firm's cab (its doors)
  for (const m of mapTown.doors.values()) {
    m.getWorldPosition(tmpV);
    if (hyp(tmpV.x, tmpV.z, frankV.x, frankV.z) <= HC.thingM) out.push(m);
  }
  const cab = S.cab && S.cab.g;
  if (cab && cab.visible) {
    cab.getWorldPosition(tmpV);
    if (hyp(tmpV.x, tmpV.z, frankV.x, frankV.z) <= HC.thingM) out.push(cab);
  }
  return out;
}

// The mask: the scene drawn black for its depth, then the edged things drawn white where they show.
export function renderContrastMask(renderer, scene, camera, w, h) {
  const on = !!G.settings.highContrast;
  contrastMask.on = on;
  if (typeof document !== 'undefined' && document.body) document.body.classList.toggle('hc', on);
  if (!on) return;
  if (!contrastMask.rt) {
    contrastMask.rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.UnsignedByteType, depthBuffer: true });
    blackMat = new THREE.MeshBasicMaterial({ color: 0x000000, fog: false });
    whiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false, depthFunc: THREE.LessEqualDepth });
  }
  if (contrastMask.rt.width !== w || contrastMask.rt.height !== h) contrastMask.rt.setSize(w, h);
  const list = picked();
  contrastMask.count = list.length;
  const keep = { bg: scene.background, ov: scene.overrideMaterial, mask: camera.layers.mask, target: renderer.getRenderTarget(), auto: renderer.autoClear, col: renderer.getClearColor(new THREE.Color()), alpha: renderer.getClearAlpha(), sh: renderer.shadowMap.autoUpdate };
  renderer.shadowMap.autoUpdate = false; // the mask draws no shadows and must not redraw the shadow map
  renderer.setRenderTarget(contrastMask.rt);
  renderer.setClearColor(0x000000, 1);
  renderer.clear(true, true, true);
  if (list.length) {
    renderer.autoClear = false;
    scene.background = null;
    scene.overrideMaterial = blackMat;
    renderer.render(scene, camera);
    for (const o of list) o.traverse((m) => m.layers.enable(LAYER));
    camera.layers.set(LAYER);
    scene.overrideMaterial = whiteMat;
    renderer.render(scene, camera);
    for (const o of list) o.traverse((m) => m.layers.disable(LAYER));
  }
  camera.layers.mask = keep.mask;
  scene.overrideMaterial = keep.ov;
  scene.background = keep.bg;
  renderer.autoClear = keep.auto;
  renderer.setClearColor(keep.col, keep.alpha);
  renderer.shadowMap.autoUpdate = keep.sh;
  renderer.setRenderTarget(keep.target);
}
