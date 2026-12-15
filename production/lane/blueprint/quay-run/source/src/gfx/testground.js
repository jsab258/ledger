// The flat test ground for the scripted drives: tarmac, a centre line with distance marks, marker posts, the
// slalom cones and the 40 m circle. Everything is laid out in the drives' own frame (x right, y forward)
// and converted to the game world here. It sits well clear of the town, so nothing of the town shows.
import * as THREE from 'three';
import { Geo, lit } from './core.js';
import { groundMaterial } from './ground.js';
import { canvas, canvasTex } from './tex.js';
import { toWorldX, toWorldZ, SLALOM, CIRCLE } from '../testground.js';

const LEN = 4400, HALF = 150, BACK = -160;          // metres of tarmac ahead, to each side and behind the start
export function buildTestGround(X) {
  const { scene, T } = X, group = new THREE.Group(); scene.add(group);
  const P = (x, y, h = 0) => [toWorldX(x), h, toWorldZ(y)];
  // a flat quad facing up from four corners given in the drives' frame
  const quad = (G, a, b, c, d, col, uv) => {
    const k = G.count, pts = [a, b, c, d];
    pts.forEach((p, i) => G.vert(p[0], p[1], p[2], 0, 1, 0, uv ? uv[i][0] : p[0] / 3, uv ? uv[i][1] : p[2] / 3, col[0], col[1], col[2]));
    const ux = b[0] - a[0], uz = b[2] - a[2], vx = c[0] - a[0], vz = c[2] - a[2];
    if (uz * vx - ux * vz > 0) { G.tri(k, k + 1, k + 2); G.tri(k, k + 2, k + 3); } else { G.tri(k, k + 2, k + 1); G.tri(k, k + 3, k + 2); }
  };
  // ---- tarmac in 50 m cells
  const g = new Geo();
  for (let y = BACK; y < LEN; y += 50) for (let x = -HALF; x < HALF; x += 50) quad(g, P(x, y), P(x + 50, y), P(x + 50, y + 50), P(x, y + 50), [1, 1, 1]);
  const ground = new THREE.Mesh(g.build(), groundMaterial(T.tarmac, { key: 'tar', rough: 0.93, wetRough: 0.3, pud: 1, ns: 0.45 }));
  ground.receiveShadow = true; group.add(ground);

  // ---- paint
  const m = new Geo(), WHITE = [0.82, 0.82, 0.78], YELLOW = [0.78, 0.6, 0.08], H = 0.012;
  const strip = (ax, ay, bx, by, w, col) => { const L = Math.hypot(bx - ax, by - ay) || 1, px = -(by - ay) / L * w / 2, py = (bx - ax) / L * w / 2; quad(m, P(ax + px, ay + py, H), P(bx + px, by + py, H), P(bx - px, by - py, H), P(ax - px, ay - py, H), col); };
  strip(-3.5, 0, 3.5, 0, 0.3, WHITE);                                        // start line
  for (let y = 4; y < LEN - 10; y += 12) strip(0, y, 0, y + 3, 0.1, WHITE);   // centre line: 3 m marks, 9 m gaps
  for (let y = 100; y < LEN; y += 100) strip(-4, y, 4, y, 0.15, WHITE);       // every 100 m
  strip(-2, SLALOM.yIn, 2, SLALOM.yIn, 0.12, YELLOW); strip(-2, SLALOM.yOut, 2, SLALOM.yOut, 0.12, YELLOW);   // where "cones" starts and ends
  // the 40 m circle, and in yellow the line 2 m outside it where the slide is called
  const ring = (r, w, col, n, duty) => { for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2, a1 = (i + duty) / n * Math.PI * 2; strip(CIRCLE.x + Math.cos(a0) * r, CIRCLE.y + Math.sin(a0) * r, CIRCLE.x + Math.cos(a1) * r, CIRCLE.y + Math.sin(a1) * r, w, col); } };
  ring(CIRCLE.r, 0.12, WHITE, 90, 0.6); ring(CIRCLE.r + CIRCLE.band, 0.08, YELLOW, 90, 0.35);
  const paint = new THREE.Mesh(m.build(), groundMaterial(null, { key: 'mark', rough: 0.62, wetRough: 0.3, pud: 1, offset: true }));
  paint.receiveShadow = true; group.add(paint);

  // ---- distance figures painted beside each 100 m line, drawn into one small atlas
  const labels = []; for (let y = 100; y < LEN; y += 100) labels.push(String(y));
  const cols = 4, cw = 256, ch = 64, rows = Math.ceil(labels.length / cols), [cv, ctx] = canvas(cols * cw, rows * ch);
  ctx.clearRect(0, 0, cv.width, cv.height); ctx.fillStyle = '#d6d6cc'; ctx.font = 'bold 52px Arial, Helvetica, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  labels.forEach((t, i) => ctx.fillText(t + ' m', (i % cols + 0.5) * cw, (Math.floor(i / cols) + 0.5) * ch + 2));
  const lg = new Geo();
  labels.forEach((t, i) => {
    const y = Number(t), u0 = (i % cols) / cols, u1 = u0 + 1 / cols, v1 = 1 - Math.floor(i / cols) / rows, v0 = v1 - 1 / rows;
    // read from behind the car: text baseline toward the driver, left edge on the car's left
    quad(lg, P(5, y - 1.6, H), P(11.4, y - 1.6, H), P(11.4, y, H), P(5, y, H), [1, 1, 1], [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]);
  });
  const lm = lit(new THREE.MeshStandardMaterial({ map: canvasTex(cv), alphaTest: 0.5, roughness: 0.62, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }), { key: 'tglabel' });
  const lmesh = new THREE.Mesh(lg.build(), lm); lmesh.receiveShadow = true; group.add(lmesh);

  // ---- marker posts every 50 m either side (they give the eye something to judge speed by) and the slalom cones
  const s = new Geo(), POST = [0.86, 0.86, 0.84], RED = [0.7, 0.07, 0.05], CONE = [0.9, 0.3, 0.04], BAND = [0.92, 0.92, 0.9], BASE = [0.07, 0.07, 0.07];
  for (let y = 100; y < LEN; y += 50) for (const x of [-7.5, 7.5]) { const [wx, , wz] = P(x, y); s.box(wx, 0.45, wz, 0.1, 0.9, 0.04, POST); s.box(wx, 0.78, wz + 0.021, 0.06, 0.16, 0.004, RED); }
  for (let k = 0; k < SLALOM.n; k++) {
    const [wx, , wz] = P(0, SLALOM.y0 + k * SLALOM.gap);
    s.box(wx, 0.015, wz, 0.36, 0.03, 0.36, BASE); s.cyl(wx, 0.03, wz, 0.13, 0.22, 0.09, 10, CONE, false); s.cyl(wx, 0.22, wz, 0.09, 0.36, 0.06, 10, BAND, false); s.cyl(wx, 0.36, wz, 0.06, 0.5, 0.025, 10, CONE, true);
  }
  const solids = new THREE.Mesh(s.build(), lit(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, metalness: 0 }), { key: 'tgsolid' }));
  solids.castShadow = true; solids.receiveShadow = true; group.add(solids);
  return group;
}
