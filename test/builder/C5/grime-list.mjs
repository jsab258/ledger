// C5 builder's check for 5.12.5's S line (not an oracle): "a script lists any building piece or prop without vertex
// grime or a macro row (pass: none)". In play, every mesh under the map town's root ('map town') is read: an opaque
// mesh whose material does not carry the grime and macro row (userData.grime, src/render/maptown.js grimed) or whose
// geometry has no piece base (aBase) is listed. See-through materials (glass) are left out by design and counted.
// Run: node test/builder/C5/grime-list.mjs DIST [SEED]
import { distOf, openInPlay } from '../../oracles/C5/c5lib.mjs';
const dist = distOf(process.argv), seed = Number(process.argv[3] || 1990);
const g = await openInPlay(dist, seed, 'grime-list');
let out;
try {
  out = await g.page.evaluate(() => {
    const scene = window.LEDGER.camera.parent;
    let root = null;
    scene.traverse((o) => { if (!root && o.name === 'map town') root = o; });
    if (!root) return { error: 'no map town root in the scene' };
    const missing = [], kinds = {};
    let pieces = 0, grimed = 0, clear = 0;
    root.traverse((o) => {
      if (!o.isMesh) return;
      const m = o.material;
      if (Array.isArray(m) || !m) { missing.push({ name: o.name, why: 'no single material' }); return; }
      if (m.transparent) { clear++; return; }
      if (!(m.isMeshLambertMaterial || m.isMeshStandardMaterial)) { kinds[m.type] = (kinds[m.type] || 0) + 1; return; }
      pieces++;
      if (m.userData && m.userData.grime && o.geometry.attributes.aBase) grimed++;
      else missing.push({ name: o.name || '(unnamed)', type: m.type, why: m.userData && m.userData.grime ? 'no piece base' : 'no grime or macro row' });
    });
    return { pieces, grimed, seeThrough: clear, otherKinds: kinds, missing: missing.slice(0, 40), missingCount: missing.length };
  });
} finally { await g.close(); }
console.log(JSON.stringify(out, null, 1));
process.exit(out && !out.error && out.missingCount === 0 ? 0 : 1);
