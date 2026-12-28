// rigtest.mjs : does the second skeleton do exactly what the walker says? Largest distance between a bone and the walker's joint, over 40 s of steering about.
import { register } from 'module'; import { pathToFileURL } from 'url'; import path from 'path'; const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
register('data:text/javascript,' + encodeURIComponent(`export async function resolve(s, c, n) { return s === 'three' ? { url: ${JSON.stringify(pathToFileURL(root + '/ref/three.module.min.js').href)}, shortCircuit: true } : n(s, c); }`));
const THREE = await import('three'), { second, tPose } = await import('../src/second.js'), { Rig, TABLE } = await import('../src/rig.js'), { Walker } = await import('../src/walker.js'), { J, NAMES, makeBody, PARENT } = await import('../src/body.js');
const other = { height: 1.93, legs: 1.09, arms: 1.10, shoulderWidth: 0.097, hipWidth: 0.044 };
for (const [name, o] of [['arms half out', { skin: false }], ['as a T', { skin: false, pose: tPose(makeBody(other)) }]]) {
  const s = second(o), r = new Rig(s, TABLE.mixamo), w = new Walker(r.body, {}, { seed: 5 }), v = new THREE.Vector3(), q = new THREE.Quaternion(), worst = {}; let t0 = 0;
  console.log(name, 'height', r.body.height.toFixed(3), 'leg', r.body.leg.toFixed(3), 'arm', (r.body.uarm + r.body.farm).toFixed(3), 'ankle', r.body.ankle.toFixed(3), 'ball', r.body.ball.toFixed(3));
  for (let i = 0; i < 2400; i++) { const a = Math.sin(i / 200) * 3, sp = i % 700 < 100 ? 0 : i % 700 > 500 ? 5 : 1.4; w.step(1 / 60, { vx: Math.sin(a) * sp, vz: Math.cos(a) * sp }); const h = process.hrtime.bigint(); r.apply(w); t0 += Number(process.hrtime.bigint() - h); s.updateMatrixWorld(true); NAMES.forEach((n, j) => { const b = r.bone[j]; if (!b) return; b.getWorldPosition(v); const d = Math.hypot(v.x - w.P[3 * j], v.y - w.P[3 * j + 1], v.z - w.P[3 * j + 2]); worst[n] = Math.max(worst[n] || 0, d); }); }
  console.log('  worst distance bone to joint, mm:', Object.entries(worst).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([n, d]) => n + ' ' + (d * 1000).toFixed(3)).join(', '), ' time to set the bones', (t0 / 2400 / 1e6).toFixed(4), 'ms');
}
