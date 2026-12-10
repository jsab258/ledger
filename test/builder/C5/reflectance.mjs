// C5 builder's check (not an oracle) for 5.12.5's baker against 5.3.2's measured reflectances: the mean albedo of each
// baked ground texture as the game draws it (the map's sRGB texels decoded to linear, times the material's colour),
// dry. 5.3.2 measures the wet street: wet asphalt 0.07 to 0.08, wet flags 0.13 to 0.22; the S line reads them at
// wetness 1, which C6 builds (test/oracles/C5/README.md "Not checked here"), so this prints the dry values and the
// share a wet layer must keep of each to land in 5.3.2's band. Run: node test/builder/C5/reflectance.mjs DIST [SEED]
import { distOf, openInPlay } from '../../oracles/C5/c5lib.mjs';
const dist = distOf(process.argv), seed = Number(process.argv[3] || 1990);
const g = await openInPlay(dist, seed, 'reflectance');
let out;
try {
  out = await g.page.evaluate(() => {
    const scene = window.LEDGER.camera.parent;
    const lin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    const seen = new Map();
    scene.traverse((o) => {
      if (!o.isMesh || !o.material || Array.isArray(o.material)) return;
      const kind = (o.name || '').split(' ')[0];
      if (!['asphalt', 'flags', 'kerb', 'setts'].includes(kind) || seen.has(kind)) return;
      const m = o.material, img = m.map && m.map.image;
      if (!img || !img.getContext) return;
      const d = img.getContext('2d').getImageData(0, 0, img.width, img.height).data;
      let sum = 0;
      for (let i = 0; i < d.length; i += 4) sum += 0.2126 * lin(d[i] / 255) + 0.7152 * lin(d[i + 1] / 255) + 0.0722 * lin(d[i + 2] / 255);
      const c = m.color, cl = 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
      seen.set(kind, +((sum / (d.length / 4)) * cl).toFixed(4));
    });
    return Object.fromEntries(seen);
  });
} finally { await g.close(); }
const wet = { asphalt: [0.07, 0.08], flags: [0.13, 0.22] };
const rows = Object.entries(out).map(([k, dry]) => ({ kind: k, dryAlbedo: dry, wetBand: wet[k] || null, wetShareToBand: wet[k] ? [+(wet[k][0] / dry).toFixed(2), +(wet[k][1] / dry).toFixed(2)] : null }));
console.log(JSON.stringify(rows));
