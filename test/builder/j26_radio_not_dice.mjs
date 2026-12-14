// J26 builder's check (not an oracle): Mickey's office radio sets must be radio models, never near-cube dice.
//   node test/builder/j26_radio_not_dice.mjs DIST
// Opens the built game (as the A1/A4a oracles do), waits for the map town to be built, then reads the meshes in the
// radio corner of Mickey's office from window.LEDGER.scene. It guards:
//   - no radio mesh carries a texture with round bright pips (the old faceTex('radio') drew four cream circles);
//   - the taxi base set has a cabinet wider than tall (at least 1.8 times as wide as high);
//   - its speaker grille, channel dial, knobs, switches, meter/lit strip, desk microphone and coiled lead are drawn;
//   - the same set's switch box is drawn as a matching cabinet, not a second die.
// Prints one JSON line {test, pass, checks, detail}; exits 0 on pass, 1 on fail.
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { openGame } from '../oracles/A1/lib.mjs';

const dist = resolve(process.argv[2] || '');
if (!process.argv[2]) {
  console.log('usage: node test/builder/j26_radio_not_dice.mjs DIST (the built game folder)');
  process.exit(3);
}
const LOGS = process.env.J26_LOG_DIR || join(tmpdir(), 'ledger-builder-J26');
const g = await openGame(dist, { seed: 1990, log: join(LOGS, 'radio-1990.jsonl') });
try {
  if (!g.launched || g.launched.ok !== true) throw new Error('launch failed: ' + JSON.stringify(g.launched).slice(0, 300));
  await g.page.waitForFunction(
    () => {
      let ok = false;
      if (window.LEDGER && window.LEDGER.scene) window.LEDGER.scene.traverse((o) => { if (o.name === 'map town') ok = true; });
      return ok;
    },
    null,
    { timeout: 120000 },
  );
  await g.page.waitForTimeout(250);
  const r = await g.page.evaluate(() => {
    const T = window.LEDGER.THREE;
    const scene = window.LEDGER.scene;
    scene.updateMatrixWorld(true);
    const box = new T.Box3();
    const corners = [new T.Vector3(), new T.Vector3(), new T.Vector3(), new T.Vector3(), new T.Vector3(), new T.Vector3(), new T.Vector3(), new T.Vector3()];
    const worldBox = (m) => {
      const geo = m.geometry;
      if (!geo) return null;
      if (!geo.boundingBox) geo.computeBoundingBox();
      const b = geo.boundingBox;
      let k = 0;
      for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) corners[k++].set(x, y, z).applyMatrix4(m.matrixWorld);
      const mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity];
      for (const c of corners) { mn[0] = Math.min(mn[0], c.x); mn[1] = Math.min(mn[1], c.y); mn[2] = Math.min(mn[2], c.z); mx[0] = Math.max(mx[0], c.x); mx[1] = Math.max(mx[1], c.y); mx[2] = Math.max(mx[2], c.z); }
      return { min: mn, max: mx };
    };
    // bright cream round components in a canvas texture (the old radio face drew four cream circles on dark)
    const pipCount = (canvas) => {
      if (!canvas || !canvas.width || !canvas.getContext) return 0;
      let data;
      try { data = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data; } catch { return 0; }
      const w = canvas.width, h = canvas.height, mask = new Uint8Array(w * h);
      for (let i = 0; i < w * h; i++) {
        const r = data[i * 4], gg = data[i * 4 + 1], b = data[i * 4 + 2];
        if (r > 170 && gg > 165 && b > 140 && r - b > 15 && r - b < 75) mask[i] = 1;
      }
      const seen = new Uint8Array(w * h);
      let blobs = 0;
      for (let i = 0; i < w * h; i++) {
        if (!mask[i] || seen[i]) continue;
        const stack = [i];
        seen[i] = 1;
        let area = 0, x0 = w, x1 = 0, y0 = h, y1 = 0;
        while (stack.length) {
          const p = stack.pop();
          area++;
          const px = p % w, py = Math.floor(p / w);
          if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py;
          for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const nx = px + dx, ny = py + dy;
            if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
            const q = ny * w + nx;
            if (mask[q] && !seen[q]) { seen[q] = 1; stack.push(q); }
          }
        }
        const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
        if (area >= 80 && area / (bw * bh) > 0.55 && Math.abs(bw - bh) <= Math.max(bw, bh) * 0.35) blobs++;
      }
      return blobs;
    };
    const parts = [];
    scene.traverse((o) => {
      if (!o.isMesh || !o.visible) return;
      const wb = worldBox(o);
      if (!wb) return;
      const cx = (wb.min[0] + wb.max[0]) / 2, cy = (wb.min[1] + wb.max[1]) / 2, cz = (wb.min[2] + wb.max[2]) / 2;
      // Mickey's office radio corner: beside the counter, on the dispatcher's desk (map x 128.825, map y 11.0 to 11.5)
      if (cx < 128.15 || cx > 129.45 || cz > -10.5 || cz < -11.95 || cy < 0.84 || cy > 1.32) return;
      const sx = wb.max[0] - wb.min[0], sy = wb.max[1] - wb.min[1], sz = wb.max[2] - wb.min[2];
      const maxSpan = Math.max(sx, sy, sz);
      if (maxSpan > 1.0) return; // the desk, counter and other room-wide furniture are not radio parts
      const mat = Array.isArray(o.material) ? o.material[0] : o.material;
      const img = mat && mat.map && mat.map.image;
      parts.push({
        name: o.name || '', min: wb.min.map((v) => +v.toFixed(3)), max: wb.max.map((v) => +v.toFixed(3)),
        dims: [+sx.toFixed(3), +sy.toFixed(3), +sz.toFixed(3)], material: mat ? mat.type : null,
        vertices: o.geometry.attributes.position ? o.geometry.attributes.position.count : 0,
        pipBlobs: img ? pipCount(img) : 0, hasMap: !!img,
      });
    });
    const byName = (re) => parts.filter((p) => re.test(p.name));
    const pips = parts.filter((p) => p.pipBlobs >= 3);
    const checks = {};
    checks.no_pip_texture = pips.length === 0;
    const cabinet = byName(/^radio base cabinet$/)[0];
    checks.cabinet_wider_than_tall = !!cabinet && Math.max(cabinet.dims[0], cabinet.dims[2]) >= 1.8 * cabinet.dims[1] && cabinet.dims[1] >= 0.1 && cabinet.dims[1] <= 0.35;
    checks.speaker_grille = byName(/^radio base (speaker grille|grille cloth)$/).length > 0 && byName(/^radio base speaker grille$/).length > 0;
    checks.channel_dial = byName(/^radio base dial (knob|ring|pointer|scale)$/).length >= 2;
    checks.knobs = byName(/^radio base knobs$/).length > 0;
    checks.switches = byName(/^radio base switches$/).length > 0;
    checks.meter_or_lit_strip = byName(/^radio base meter$/).length > 0;
    const mic = byName(/^radio base microphone head$/)[0];
    checks.microphone = !!mic && !!cabinet && mic.min[0] < cabinet.min[0] - 0.01 && mic.dims[1] >= 0.04;
    const lead = byName(/^radio base coiled lead$/)[0];
    checks.coiled_lead = !!lead && Math.max(lead.dims[0], lead.dims[2]) >= 0.15 && lead.vertices >= 50;
    const sw = byName(/^radio switch cabinet$/)[0];
    checks.switch_box = !!sw && Math.max(sw.dims[0], sw.dims[2]) >= 1.5 * sw.dims[1] && sw.dims[1] >= 0.04;
    checks.parts_found = parts.length;
    return { checks, partNames: [...new Set(parts.map((p) => p.name))], pips: pips.map((p) => ({ name: p.name, blobs: p.pipBlobs })) };
  });
  const failed = Object.entries(r.checks).filter(([k, v]) => k !== 'parts_found' && v !== true).map(([k]) => k);
  const pass = failed.length === 0 && r.checks.parts_found > 0;
  console.log(JSON.stringify({ test: 'J26 radio not dice', pass, checks: r.checks, failed, pips: r.pips, parts: r.checks.parts_found }));
  if (!pass) console.log('failed checks: ' + (failed.join(', ') || 'no radio parts found') + '; names: ' + (r.partNames.join(' | ') || 'none'));
  process.exitCode = pass ? 0 : 1;
} catch (e) {
  console.log(JSON.stringify({ test: 'J26 radio not dice', pass: false, failed: ['error'], detail: String((e && e.message) || e).slice(0, 500) }));
  process.exitCode = 1;
} finally {
  await g.close();
}
