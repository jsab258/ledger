// C5b builder's probe (not an oracle): what the picture shows at given pixels of a stand. It reaches play as the
// oracles do, places the harness's fixed view at the stand, and casts a ray from the stand's own camera through each
// pixel into LEDGER.scene; it prints the first few meshes met (name, its parent's name, the kind mark, the distance
// and the map point). For finding what a patch of a keyframe really is before changing anything.
//   node test/builder/c5b_what_is_there.mjs DIST STAND x,y [x,y ...]     (pixels at 1280 by 720)
import { resolve } from 'node:path';
import { openInPlay, standAt, STANDS, settle } from '../oracles/C5b/c5blib.mjs';
if (!process.argv[2] || !process.argv[3] || !process.argv[4]) {
  console.log('usage: node test/builder/c5b_what_is_there.mjs DIST STAND x,y [x,y ...]');
  process.exit(2);
}
const dist = resolve(process.argv[2]), s = STANDS.find((x) => x.id === process.argv[3]);
if (!s) {
  console.log('no such stand; the stands are ' + STANDS.map((x) => x.id).join(', '));
  process.exit(2);
}
const pts = process.argv.slice(4).map((a) => a.split(',').map(Number));
const g = await openInPlay(dist, 1990, 'c5b-what');
try {
  await standAt(g, s);
  await settle(g, 30);
  const out = await g.page.evaluate(([stand, pts]) => {
    const T = window.LEDGER.THREE, scene = window.LEDGER.scene;
    if (!T || !scene) return null;
    const cam = new T.PerspectiveCamera(stand.fovDeg || 50, 1280 / 720, 0.1, 2000);
    cam.position.set(stand.eye[0], stand.eye[2], -stand.eye[1]);
    cam.lookAt(stand.look[0], stand.look[2], -stand.look[1]);
    cam.updateMatrixWorld(true);
    cam.updateProjectionMatrix();
    scene.updateMatrixWorld(true);
    const rc = new T.Raycaster();
    return pts.map(([x, y]) => {
      rc.setFromCamera(new T.Vector2((x / 1280) * 2 - 1, 1 - (y / 720) * 2), cam);
      const hits = rc.intersectObjects(scene.children, true).filter((h) => h.object.isMesh && h.object.visible).slice(0, 4);
      return { px: [x, y], hits: hits.map((h) => ({ mesh: h.object.name, parent: h.object.parent ? h.object.parent.name : null, kind: h.object.userData.kind || (h.object.material && h.object.material.userData && h.object.material.userData.kind) || null, m: Math.round(h.distance), at: [Math.round(h.point.x * 10) / 10, Math.round(-h.point.z * 10) / 10, Math.round(h.point.y * 10) / 10] })) };
    });
  }, [s, pts]);
  for (const o of out || []) console.log(JSON.stringify(o));
  if (!out) console.log('no LEDGER.scene or LEDGER.THREE');
} finally { await g.close(); }
