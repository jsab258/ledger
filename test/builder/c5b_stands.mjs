// C5b builder's probe (not an oracle): the three stands in the grey day and the bright spell on one seed, with the
// oracles' own measures printed beside each picture, so a slice can see where it stands without running the set.
// It reaches play as the oracles do, places the harness's fixed view at each stand, waits SETTLE steps and takes the
// picture as c5blib's grab() does. Printed: mean luma, the change grey to bright (O1), the far band at Quay Street
// from the quay (O5), blown pixels under the horizon (O6), brick and paving colour by the kinds view (O4), the car
// list and the scene's cars (O3). Pictures go to OUT, a folder outside the repository; nothing is committed.
//   node test/builder/c5b_stands.mjs DIST OUT [seed] [grey|bright|both] [settle steps]
import { join, resolve } from 'node:path';
import { mkdirSync, writeFileSync } from 'node:fs';
import { openInPlay, standAt, STANDS, REPO, greyDay, brightSpell, settle, grab, analyse, projector, kindsPicture, interfaceBoxes, lookSet, sceneCars, onCarriageway, KINDS, KEY_TOL, H } from '../oracles/C5b/c5blib.mjs';
if (!process.argv[2] || !process.argv[3]) {
  console.log('usage: node test/builder/c5b_stands.mjs DIST OUT [seed] [grey|bright|both] [settle steps]   (OUT outside the repository)');
  process.exit(2);
}
const dist = resolve(process.argv[2]), out = resolve(process.argv[3]), seed = +(process.argv[4] || 1990), which = process.argv[5] || 'both', steps = +(process.argv[6] || 270);
if (out === REPO || out.startsWith(REPO + '/')) {
  console.log('OUT must be outside the repository');
  process.exit(2);
}
mkdirSync(out, { recursive: true });
const g = await openInPlay(dist, seed, 'c5b-stands');
const errs = [];
g.page.on('console', (m) => { if (m.type() === 'error' || /shader|WebGL|GLSL/i.test(m.text())) errs.push(m.text().slice(0, 900)); });
g.page.on('pageerror', (e) => errs.push('pageerror ' + String(e && e.message).slice(0, 600)));
const pics = {};
try {
  const gd = await greyDay(g);
  console.log('grey day', JSON.stringify(gd));
  const at = async (weather) => {
    for (const s of STANDS) {
      await standAt(g, s);
      await settle(g, steps);
      const p = await grab(g.page);
      writeFileSync(join(out, `${s.id}-${weather}.png`), p.png);
      const row = { mean: p.mean, nearBlack: p.nearBlack, lumaStd: p.lumaStd };
      row.eye = await g.page.evaluate(() => { const l = window.LEDGER.look(); return l ? +(+l.adaptation).toFixed(4) : null; }); // where eye adaptation stands (1: held at the pin)
      const hq = projector(s).horizonRow();
      if (s.id === 'quay_street_from_quay') row.band = await analyse(g.page, p.png, { kind: 'band', rows: [hq / H - 0.07, hq / H + 0.06], cols: [0.53, 0.74], sky: [hq / H - 0.20, hq / H - 0.12] });
      if (weather === 'bright') {
        const c = await analyse(g.page, p.png, { kind: 'clip', belowRow: hq + 2, level: 235, exclude: await interfaceBoxes(g.page) });
        row.blown = { share: c.share, blob: c.blob, count: c.count };
        if (pics[s.id]) row.changeFromGrey = (await analyse(g.page, p.png, { kind: 'diff' }, pics[s.id])).meanAbs;
      } else pics[s.id] = p.png;
      if (weather === 'grey' && s.id !== 'landing') {
        const kp = await kindsPicture(g);
        if (kp.ok) {
          writeFileSync(join(out, `${s.id}-kinds.png`), kp.png);
          row.colour = await analyse(g.page, p.png, { kind: 'colour', keys: { brick: KINDS.brick, paving: KINDS.paving }, keyTol: KEY_TOL }, kp.png);
        } else row.colour = kp.why;
      }
      console.log(weather, s.id, JSON.stringify(row));
    }
  };
  if (which !== 'bright') await at('grey');
  if (which !== 'grey') {
    const b = await brightSpell(g);
    console.log('bright spell', JSON.stringify(b));
    if (b.ok) await at('bright');
  }
  const cars = await lookSet(g.page, { cars: true });
  console.log('car list', JSON.stringify(cars && cars.cars ? cars.cars : null));
  const sc = await sceneCars(g.page);
  console.log('scene cars', sc ? JSON.stringify({ marked: sc.marked.map((c) => [c.id, c.triangles]), looseInRoad: sc.loose.filter((o) => onCarriageway(o.centre) && o.low < 1.0) }) : 'no LEDGER.scene or LEDGER.THREE');
  const sf = await lookSet(g.page, { surfaces: true });
  console.log('surfaces', JSON.stringify(sf && sf.surfaces ? { pieces: sf.surfaces.pieces, without_grime: sf.surfaces.without_grime.length, without_macro_row: sf.surfaces.without_macro_row.length } : null));
  const faults = await g.page.evaluate(() => (window.FAULTS || []).slice(0, 5));
  console.log('faults', JSON.stringify(faults), 'console', JSON.stringify(errs.slice(0, 4)));
} finally { await g.close(); }
