// C5b builder's probe (not an oracle): CAR.md's close-ups of every car the game draws, as the step's Finish has them
// shown to the judge: the front corner and the rear corner of each car, in the grey day and in the bright spell.
// The camera is CAR.md's own ("The camera for the close-ups", production/lane/blueprint/quay-run/CAR.md): 3.6 m along
// the car from its centre, 3.0 m out to the side, the eye 1.6 m above the car's lowest point, looking at 0.7 m above
// it, 50 degrees. Each car is taken on its own heading (its root's long axis, checked against its bounds), from the
// clearer of its two sides: the one whose kinds view shows more car (a wall, the shelter's glass or a post in the
// way shows less). Every picture is taken 270 steps after the camera or the weather moves, as the oracles take theirs.
// The pictures and their list (closeups.json: the build, each car's id, kind, model hash and plate, each view's eye
// and the car's share of it) go to OUT, a folder outside the repository; nothing is committed. c5b_cars.mjs keeps its
// four fixed views for a quick look; two of those look through a wall and the shelter's glass, so a judge is shown
// these instead.
//   node test/builder/c5b_car_closeups.mjs DIST OUT [seed] [grey|both]
// NOT YET RUN: written in attempt 3, slice 3, while C5's long oracles held the one browser for the whole slice. It
// passes node --check and calls the oracle library as C5b-O1, O3 and O4 do. Run it once and read closeups.json before
// a judge is shown its pictures; take this note out when it has run.
import { join, resolve } from 'node:path';
import { mkdirSync, writeFileSync } from 'node:fs';
import { openInPlay, standAt, REPO, settle, grab, lookSet, sceneCars, kindsPicture, brightSpell, greyDay, KINDS, KEY_TOL, SETTLE } from '../oracles/C5b/c5blib.mjs';
if (!process.argv[2] || !process.argv[3]) {
  console.log('usage: node test/builder/c5b_car_closeups.mjs DIST OUT [seed] [grey|both]   (OUT outside the repository)');
  process.exit(2);
}
const dist = resolve(process.argv[2]), out = resolve(process.argv[3]), seed = +(process.argv[4] || 1990), both = (process.argv[5] || 'both') !== 'grey';
if (out === REPO || out.startsWith(REPO + '/')) {
  console.log('OUT must be outside the repository');
  process.exit(2);
}
mkdirSync(out, { recursive: true });
// CAR.md, "The camera for the close-ups"
const CAM = Object.freeze({ along_m: 3.6, side_m: 3.0, eye_m: 1.6, aim_m: 0.7, fovDeg: 50 });
const g = await openInPlay(dist, seed, 'c5b-closeups');
const errs = [];
g.page.on('console', (m) => { if (m.type() === 'error' || /shader|WebGL|GLSL/i.test(m.text())) errs.push(m.text().slice(0, 900)); });
g.page.on('pageerror', (e) => errs.push('pageerror ' + String(e && e.message).slice(0, 600)));
// the share of a kinds picture drawn in the cars' key colour
const carShare = (png) => g.page.evaluate(async ([b64, key, tol]) => {
  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  const bmp = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
  const c = new OffscreenCanvas(bmp.width, bmp.height), x = c.getContext('2d');
  x.drawImage(bmp, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height).data;
  let n = 0;
  for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - key[0]) <= tol && Math.abs(d[i + 1] - key[1]) <= tol && Math.abs(d[i + 2] - key[2]) <= tol) n++;
  return n / (d.length / 4);
}, [png.toString('base64'), KINDS.car, KEY_TOL]);
// each marked car's long axis as its root holds it, in the map frame (x = world x, y = minus world z)
const headings = () => g.page.evaluate(() => {
  const L = window.LEDGER, o = {};
  L.scene.updateMatrixWorld(true);
  L.scene.traverse((n) => { if (n.userData && n.userData.ledgerCar != null) { const e = n.matrixWorld.elements; o[String(n.userData.ledgerCar)] = [e[8], -e[10]]; } });
  return o;
});
const eyeOf = (c, end, side) => [c.cx + end * CAM.along_m * c.f[0] + side * CAM.side_m * c.s[0], c.cy + end * CAM.along_m * c.f[1] + side * CAM.side_m * c.s[1], c.z0 + CAM.eye_m];
const stand = (c, end, side) => standAt(g, { eye: eyeOf(c, end, side), look: [c.cx, c.cy, c.z0 + CAM.aim_m], fovDeg: CAM.fovDeg });
const r3 = (v) => v.map((x) => +x.toFixed(3));
let code = 0;
try {
  const grey = await greyDay(g);
  const list = await lookSet(g.page, { cars: true });
  const listed = new Map(((list && list.cars) || []).map((c) => [String(c.id), c]));
  const sc = await sceneCars(g.page);
  if (!sc) throw new Error('no LEDGER.scene or LEDGER.THREE');
  const head = await headings();
  const cars = [];
  for (const m of sc.marked) {
    if (!m.box) continue;
    const dx = m.box.max[0] - m.box.min[0], dy = m.box.max[1] - m.box.min[1];
    let f = head[m.id] || null, from = "the root's long axis";
    const len = f ? Math.hypot(f[0], f[1]) : 0;
    f = len > 1e-6 ? [f[0] / len, f[1] / len] : null;
    // the bounds must agree: a car plainly longer one way has its heading that way
    const longX = dx > dy * 1.5, longY = dy > dx * 1.5;
    if (!f || (longX && Math.abs(f[0]) < 0.7) || (longY && Math.abs(f[1]) < 0.7)) { f = dx >= dy ? [1, 0] : [0, 1]; from = 'its bounds (front and rear not told apart)'; }
    const l = listed.get(m.id) || {};
    cars.push({ id: m.id, kind: l.kind || null, model: l.model || null, plate: l.plate || null, triangles: m.triangles, cx: (m.box.min[0] + m.box.max[0]) / 2, cy: (m.box.min[1] + m.box.max[1]) / 2, z0: m.box.min[2], f, s: [-f[1], f[0]], heading_from: from, views: [] });
  }
  // the clearer side for each corner, by the kinds view
  for (const c of cars) {
    for (const [name, end] of [['front', 1], ['rear', -1]]) {
      const shares = {};
      for (const side of [1, -1]) {
        await stand(c, end, side);
        await settle(g, 30); // as C5b-O3 does before its kinds picture
        const k = await kindsPicture(g);
        shares[side] = k.ok ? await carShare(k.png) : -1;
      }
      const side = shares[1] >= shares[-1] ? 1 : -1;
      c.views.push({ corner: name, end, side, side_name: side === 1 ? 'left of the heading' : 'right of the heading', eye: r3(eyeOf(c, end, side)), look: r3([c.cx, c.cy, c.z0 + CAM.aim_m]), car_share: +shares[side].toFixed(4), other_side_share: +shares[-side].toFixed(4), files: {} });
    }
  }
  const shoot = async (weather) => {
    for (const c of cars) {
      for (const v of c.views) {
        await stand(c, v.end, v.side);
        await settle(g, SETTLE);
        const p = await grab(g.page);
        const file = `${c.id}-${c.kind || 'car'}-${v.corner}-${weather}.png`;
        writeFileSync(join(out, file), p.png);
        v.files[weather] = file;
      }
    }
  };
  await shoot('grey');
  let spell = null;
  if (both) {
    spell = await brightSpell(g);
    if (spell.ok) { await settle(g, SETTLE); await shoot('bright'); }
  }
  const faults = await g.page.evaluate(() => (window.FAULTS || []).slice(0, 5));
  const record = { by: 'test/builder/c5b_car_closeups.mjs (a builder\'s probe, not an oracle)', build: g.launched && g.launched.build, seed, camera: CAM, grey_day: grey.ok ? grey.w : grey.why, bright_spell: spell ? (spell.ok ? spell.w : spell.why) : 'not asked', cars: cars.map((c) => ({ id: c.id, kind: c.kind, model: c.model, plate: c.plate, triangles: c.triangles, centre: r3([c.cx, c.cy, c.z0]), heading: r3(c.f), heading_from: c.heading_from, views: c.views.map(({ end, side, ...v }) => v) })), faults, console: errs.slice(0, 4) };
  writeFileSync(join(out, 'closeups.json'), JSON.stringify(record, null, 1));
  for (const c of record.cars) console.log(c.id, c.kind, c.plate, c.model, 'heading', JSON.stringify(c.heading), 'from', c.heading_from, '|', c.views.map((v) => `${v.corner} ${v.side_name} share ${v.car_share} (other side ${v.other_side_share})`).join('; '));
  console.log('build', record.build, 'cars', record.cars.length, 'pictures', record.cars.reduce((n, c) => n + c.views.reduce((k, v) => k + Object.keys(v.files).length, 0), 0), 'faults', JSON.stringify(faults), 'console', JSON.stringify(errs.slice(0, 4)));
  if (spell && !spell.ok) { console.log('the bright spell was not lit: ' + spell.why); code = 1; }
} catch (e) {
  console.log('FAILED: ' + String(e && e.stack || e).slice(0, 900));
  code = 1;
} finally { await g.close(); }
process.exit(code);
