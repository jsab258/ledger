// C5 builder's probe (not an oracle): what 5.12.5's 0.02 m bevel on boxes (bevel.box_m) costs. In play, from New
// game: the map town's triangles and vertices (every mesh under 'map town'), and the wall time of 300 logic steps
// with the picture drawn after each, as the stepped clock draws it. Run on a build with the bevel and on one built
// with bevel.box_m at 0, and compare. Run: node test/builder/C5/bevel-cost.mjs DIST [SEED]
import { distOf, openInPlay } from '../../oracles/C5/c5lib.mjs';
const dist = distOf(process.argv), seed = Number(process.argv[3] || 1990);
const g = await openInPlay(dist, seed, 'bevel-cost');
let out;
try {
  out = await g.page.evaluate(() => {
    const scene = window.LEDGER.camera.parent;
    let root = null;
    scene.traverse((o) => { if (!root && o.name === 'map town') root = o; });
    if (!root) return { error: 'no map town root' };
    let tris = 0, verts = 0, meshes = 0;
    root.traverse((o) => {
      if (!o.isMesh || !o.geometry) return;
      meshes++;
      const gg = o.geometry, n = gg.index ? gg.index.count : gg.attributes.position.count;
      tris += n / 3;
      verts += gg.attributes.position.count;
    });
    return { meshes, tris: Math.round(tris), verts };
  });
  const t0 = Date.now();
  for (let i = 0; i < 300; i++) await g.door.tick({ steps: 1 });
  out.wallMsFor300Steps = Date.now() - t0;
} finally { await g.close(); }
console.log(JSON.stringify(out));
