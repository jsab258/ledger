// SC6 slice 6 probe: shadow map state and sun/mask at one stand.
import { resolve } from 'node:path';
import { writeFileSync } from 'node:fs';
import { openInPlay, standAt, PLACES, wetSet, grab, fresh } from '../../oracles/C6/c6lib.mjs';
const dist = resolve(process.argv[2]), out = resolve(process.argv[3]), id = process.argv[4] || 'landing', seed = +(process.argv[5] || 1990);
const g = await openInPlay(dist, seed, 'sc6-probe2');
try {
  await g.door.tick({ steps: 1700 }); await fresh(g, 1);
  await standAt(g, PLACES.stands.find((s) => s.id === id));
  await wetSet(g.page, { weather: 'dry_overcast', wetness: 1, puddles: 1, brightSpell: true, view: null });
  await fresh(g, 270);
  await grab(g.page);
  const info = await g.page.evaluate(() => {
    const S = window.LEDGER.scene; const o = {};
    S.traverse((x) => { if (x.isDirectionalLight) o.sun = { i: x.intensity, cast: x.castShadow, pos: x.position.toArray().map((v) => +v.toFixed(1)), tgt: x.target.position.toArray().map((v) => +v.toFixed(1)), sh: x.shadow && { int: x.shadow.intensity, map: !!x.shadow.map, sz: x.shadow.mapSize.toArray(), cam: [x.shadow.camera.left, x.shadow.camera.right, x.shadow.camera.top, x.shadow.camera.bottom, x.shadow.camera.near, x.shadow.camera.far] } }; });
    let cast = 0, recv = 0, meshes = 0; S.traverse((x) => { if (x.isMesh) { meshes++; if (x.castShadow) cast++; if (x.receiveShadow) recv++; } });
    o.meshes = meshes; o.cast = cast; o.recv = recv;
    const l = window.LEDGER.look(); o.look = { adapt: l.adaptation, exp: +l.exposure.toFixed(3), spell: l.spell };
    o.cam = { p: S.children.length };
    return o;
  });
  console.log(JSON.stringify(info));
  writeFileSync(out + '/' + id + '-p2spell.png', await g.page.screenshot({ type: 'png' }));
  await wetSet(g.page, { view: 'sunlit' }); await fresh(g, 1); await g.door.tick({ steps: 1 }); await fresh(g, 1);
  await grab(g.page, { flatOk: true }); writeFileSync(out + '/' + id + '-p2mask.png', await g.page.screenshot({ type: 'png' }));
} finally { await g.close(); }
