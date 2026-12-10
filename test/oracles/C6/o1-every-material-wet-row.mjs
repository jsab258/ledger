// C6-O1 Every lit outdoor material has a wet row.
// Source: STAGE-1-PROMPT 5 C6 Finish "every lit outdoor material has a wet row"; 5.12.1 ("Each material carries four
// numbers, its wet row: darkening, roughness multiplier when wet, wetness on vertical faces, and rain bead amount";
// Standard "every lit outdoor material carries a wet row"; S line "a material audit lists any lit outdoor material
// without a wet row (pass: none)"); 5.12.1's LEDGER materials (asphalt road, paving flags and kerbstone from
// wet_street_table; glass the glass row 0, 1, 0, 0).
// Expected, each seed, in play by day, at each of A4a's four outdoor stands and the game's own camera: the oracle walks
// the drawn scene itself (window.LEDGER.scene, every shown mesh; first shown to be the scene drawn by a magenta probe
// the oracle lays on the road at the landing stand, seen in at least 0.5% of the picture) and takes every lit material (a three.js standard,
// physical, Lambert or Phong material; unlit basic, sprite, line, point and shader materials are not lit). A material
// is outdoor when its mesh's world box centre lies inside the town's footprint (data/map.json footprint, 20 m margin;
// this build's rooms are drawn far off the map). Every lit material drawn must be listed in LEDGER.wet().materials by
// its uuid, with outdoor agreeing with the oracle's; every outdoor one carries wetRow, four finite numbers, darkening,
// vertical wetness and beads in 0 to 1 and the roughness multiplier in (0, 1]; kinds asphalt, paving and kerbstone are
// among the outdoor materials drawn, and every glass material's row is 0, 1, 0, 0.
// Planted faults (calibration): one outdoor material dropped from the list; one row null; one row with three numbers.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { distOf, SEEDS, guarded, report, REPO, openInPlay, standAt, OUTDOOR_STANDS, wetRead, OWED, plantProbe, removeProbe, groundAt, grab, magentaShare, fresh } from './c6lib.mjs';
const NAME = 'C6-O1 every lit outdoor material has a wet row';
const SOURCE = 'STAGE-1-PROMPT 5 C6 Finish (every lit outdoor material has a wet row); 5.12.1 (the wet row; Standard; S line material audit; LEDGER materials)';
const MAP = JSON.parse(readFileSync(join(REPO, 'data', 'map.json'), 'utf8'));
function footprint() {
  const pts = [];
  const walk = (v) => { if (Array.isArray(v)) { if (v.length >= 2 && v.every((n) => typeof n === 'number')) pts.push(v); else v.forEach(walk); } else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
  walk(MAP.footprint);
  for (const p of MAP.plots || []) walk(p.outline || p.polygon || []);
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  return { x0: Math.min(...xs) - 20, x1: Math.max(...xs) + 20, y0: Math.min(...ys) - 20, y1: Math.max(...ys) + 20 };
}
const FP = footprint();
await guarded(NAME, SOURCE, async () => {
  const dist = distOf(process.argv);
  const misses = [], measured = {};
  for (const seed of SEEDS) {
    const g = await openInPlay(dist, seed, 'o1');
    try {
      const seen = new Map();
      const audit = async (where) => {
        const drawn = await g.page.evaluate((fp) => {
          const out = [], scene = window.LEDGER && window.LEDGER.scene;
          if (!scene) return null;
          scene.updateMatrixWorld(true);
          const lit = (m) => !!(m && (m.isMeshStandardMaterial || m.isMeshPhysicalMaterial || m.isMeshLambertMaterial || m.isMeshPhongMaterial));
          scene.traverse((o) => {
            if (!o.isMesh) return;
            for (let e = o; e; e = e.parent) if (e.visible === false) return;
            const g = o.geometry; if (!g) return; if (!g.boundingBox) g.computeBoundingBox();
            const c = g.boundingBox.getCenter(new o.position.constructor()).applyMatrix4(o.matrixWorld);
            const mx = c.x, my = -c.z; // world to map frame (A4a: map y is minus world z)
            const outdoor = mx >= fp.x0 && mx <= fp.x1 && my >= fp.y0 && my <= fp.y1;
            for (const m of Array.isArray(o.material) ? o.material : [o.material]) if (lit(m)) out.push({ uuid: m.uuid, name: m.name || o.name || (o.parent && o.parent.name) || '', outdoor });
          });
          return out;
        }, FP);
        if (drawn === null) { misses.push(`${seed} ${where}: no LEDGER.scene to walk`); return; }
        for (const d of drawn) { const s = seen.get(d.uuid); if (!s) seen.set(d.uuid, { ...d, where }); else if (d.outdoor) s.outdoor = true; }
      };
      // the scene walked is the scene drawn: the oracle's probe laid on the road at the first stand shows on screen
      const st0 = OUTDOOR_STANDS[0];
      await standAt(g, st0);
      await plantProbe(g.page, groundAt({ eye: st0.eye, look: st0.look, fovDeg: st0.fovDeg || 50 }, 0.5, 0.85, 0), 0.1);
      await fresh(g, 6); await grab(g.page); const seenShare = await magentaShare(g.page);
      await removeProbe(g.page);
      if (seenShare < 0.005) misses.push(`${seed}: a probe planted in LEDGER.scene on the road at ${st0.id} shows in ${(seenShare * 100).toFixed(2)}% of the picture, so LEDGER.scene is not the scene drawn`);
      for (const st of OUTDOOR_STANDS) { await standAt(g, st); await audit(st.id); }
      await g.page.evaluate(() => window.__ledgerReads.view(null)); await g.door.tick({ steps: 2 }); await audit('own camera');
      const w = await wetRead(g.page);
      if (w === null) { misses.push(`${seed}: ${OWED}`); measured[seed] = { drawnLit: seen.size, outdoor: [...seen.values()].filter((d) => d.outdoor).length }; continue; }
      const listed = new Map((w.materials || []).map((m) => [m.uuid, m]));
      let unlisted = [], disagree = [], rowless = [], badRow = [], glassBad = [];
      const kinds = new Set();
      for (const d of seen.values()) {
        const m = listed.get(d.uuid);
        if (!m) { unlisted.push(`${d.name || d.uuid} (${d.where})`); continue; }
        if (!!m.outdoor !== d.outdoor) disagree.push(`${d.name || d.uuid}: listed outdoor ${!!m.outdoor}, drawn ${d.outdoor ? 'inside' : 'outside'} the footprint`);
        if (!d.outdoor) continue;
        kinds.add(m.kind);
        const r = m.wetRow;
        if (r == null) { rowless.push(d.name || d.uuid); continue; }
        const ok = Array.isArray(r) && r.length === 4 && r.every(Number.isFinite) && r[0] >= 0 && r[0] <= 1 && r[1] > 0 && r[1] <= 1 && r[2] >= 0 && r[2] <= 1 && r[3] >= 0 && r[3] <= 1;
        if (!ok) badRow.push(`${d.name || d.uuid}: ${JSON.stringify(r)}`);
        else if (m.kind === 'glass' && !(r[0] === 0 && r[1] === 1 && r[2] === 0 && r[3] === 0)) glassBad.push(`${d.name || d.uuid}: ${JSON.stringify(r)}`);
      }
      for (const k of ['asphalt', 'paving', 'kerbstone']) if (!kinds.has(k)) misses.push(`${seed}: no outdoor material of kind ${k} drawn`);
      for (const [label, list] of [['drawn but not listed', unlisted], ['outdoor disagrees', disagree], ['outdoor with no wet row', rowless], ['row not four numbers in range', badRow], ['glass row not 0, 1, 0, 0', glassBad]])
        if (list.length) misses.push(`${seed} ${label}: ${list.length} (${list.slice(0, 6).join('; ')})`);
      measured[seed] = { drawnLit: seen.size, outdoor: [...seen.values()].filter((d) => d.outdoor).length, listed: listed.size, kinds: [...kinds] };
    } finally { await g.close(); }
  }
  report(NAME, SOURCE, misses.length === 0, { misses: misses.slice(0, 40), measured, footprint: FP });
});
