// SC6 slice 6 probe: ground rows' heights (deck, setts, paving) from the scene's own boxes.
import { resolve } from 'node:path';
import { openInPlay, standAt, PLACES, wetSet, fresh } from '../../oracles/C6/c6lib.mjs';
const dist = resolve(process.argv[2]);
const g = await openInPlay(dist, 1990, 'sc6-probe3');
try {
  await g.door.tick({ steps: 1700 }); await fresh(g, 1);
  await standAt(g, PLACES.stands.find((s) => s.id === 'landing'));
  await wetSet(g.page, { weather: 'drizzle', brightSpell: false, view: null, puddles: null });
  await fresh(g, 30);
  const rows = await g.page.evaluate(() => {
    const S = window.LEDGER.scene, out = {}; S.updateMatrixWorld(true);
    S.traverse((o) => {
      if (!o.isMesh || !o.geometry) return;
      const m = Array.isArray(o.material) ? o.material[0] : o.material;
      const row = m && m.userData && (m.userData.row || m.userData.wetKind);
      if (!row || !['deck', 'setts', 'paving', 'asphalt', 'kerbstone'].includes(row)) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      const bb = o.geometry.boundingBox, e = o.matrixWorld.elements;
      const ys = [];
      for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) ys.push(e[1] * x + e[5] * y + e[9] * z + e[13]);
      const cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2;
      const wx = e[0] * cx + e[4] * (bb.min.y + bb.max.y) / 2 + e[8] * cz + e[12], wz = e[2] * cx + e[6] * (bb.min.y + bb.max.y) / 2 + e[10] * cz + e[14];
      const k = row; if (!out[k]) out[k] = [];
      if (out[k].length < 12) out[k].push({ y0: +Math.min(...ys).toFixed(2), y1: +Math.max(...ys).toFixed(2), x: +wx.toFixed(1), z: +wz.toFixed(1), n: o.geometry.attributes.position.count });
    });
    return out;
  });
  console.log(JSON.stringify(rows, null, 0));
} finally { await g.close(); }
