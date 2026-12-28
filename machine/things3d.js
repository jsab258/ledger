// Plain grey things and furniture.
import * as THREE from 'three';
const mat = v => new THREE.MeshLambertMaterial({ color: new THREE.Color(v, v, v * 1.005) });
export function makeThing(t) {
  const g = new THREE.Group(), put = (geo, x, y, z, v) => { const m = new THREE.Mesh(geo, mat(v)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
  const box = (w, h, d, x, y, z, v) => put(new THREE.BoxGeometry(w, h, d), x, y, z, v), cyl = (r, h, x, y, z, v, r2 = r) => put(new THREE.CylinderGeometry(r2, r, h, 20), x, y, z, v), torus = (r, a, x, y, z, v, arc = Math.PI) => { const m = put(new THREE.TorusGeometry(r, a, 8, 18, arc), x, y, z, v); return m; };
  const s = t.size || [.4, .3, .3], v = t.tone ?? .62, k = t.kind, name = t.name || k;
  if (k === 'thing') {
    if (name === 'money' || t.like === 'money') { box(s[0], s[1], s[2], 0, 0, 0, v); box(.045, s[1] + .0008, s[2] + .0008, 0, 0, 0, v + .5); }
    else if (t.grip === 'handle') { if (t.round) { cyl(s[0] * .36, s[1], 0, 0, 0, v, s[0] / 2); const h = torus(s[0] * .46, .004, 0, s[1] / 2, 0, v * .7); h.scale.y = .55; } else { box(s[0], s[1], s[2], 0, 0, 0, v); box(s[0] + .004, .012, s[2] + .004, 0, s[1] * .22, 0, v * .72); const h = torus(.055, .009, 0, s[1] / 2 + .002, 0, v * .55); h.scale.y = .75; } }
    else if (name === 'pole') { cyl(.013, s[1], 0, 0, 0, v); const y = -s[1] / 2; if (t.head === 'spade') box(.2, .3, .012, 0, y + .12, 0, .4); else if (t.head === 'mop') box(.32, .035, .13, 0, y + .015, 0, .75); else if (t.head === 'broom') { box(.36, .05, .07, 0, y + .06, 0, .45); box(.36, .07, .055, 0, y + .01, 0, .6); } else if (t.head === 'axe') box(.18, .09, .03, .06, y + .04, 0, .35); }
    else if (name === 'ball') put(new THREE.SphereGeometry(s[0] / 2, 18, 14), 0, 0, 0, v);
    else if (name === 'keys' || name === 'key') { torus(.014, .002, -.028, 0, 0, .35, Math.PI * 2).rotation.x = Math.PI / 2; box(.055, .003, .012, .012, 0, .004, v); box(.05, .003, .011, .01, .004, -.006, v * .8); }
    else if (name === 'gun' || name === 'pistol') { box(.028, .034, .19, 0, .035, .03, v); box(.026, .11, .042, 0, -.02, -.03, v * 1.3); }
    else if (name === 'hammer') { cyl(.012, .3, 0, 0, 0, v * 1.4).rotation.x = Math.PI / 2; box(.1, .03, .03, 0, 0, .14, v); }
    else if (name === 'phone') { box(.03, .025, .2, 0, 0, 0, v); box(.045, .04, .05, 0, -.018, .085, v); box(.045, .04, .05, 0, -.018, -.085, v); }
    else if (name === 'knife') { box(.012, .026, .11, 0, 0, -.055, .2); box(.003, .022, .13, 0, 0, .065, .82); }
    else if (name === 'stool') { cyl(.17, .035, 0, s[1] / 2, 0, v); for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) cyl(.013, s[1], x * .12, 0, z * .12, v * .8); }
    else if (name === 'sack') { /* full, lying flat below, slack above, the end twisted shut */ const G = new THREE.SphereGeometry(1, 44, 26), P = G.attributes.position, e = (x, n) => Math.sign(x) * Math.abs(x) ** n; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = Math.atan2(z, x), Y = e(y, .5), up = Math.max(0, Y), n = Y > .5 ? 1 - .72 * ((Y - .5) / .5) ** 1.3 : 1, w = 1 - .05 * up * (1 + Math.sin(9 * a + 2)) - .03 * (1 + Math.sin(4 * a + 4 * y)); P.setXYZ(i, e(x, .5) * n * w * s[0] / 2, Y * s[1] / 2 * (1 - .04 * Math.sin(3 * a)), e(z, .5) * n * w * s[2] / 2); } G.computeVertexNormals(); put(G, 0, 0, 0, v * .85); const t1 = box(.13, .07, .035, .01, s[1] / 2 + .02, 0, v * .8); t1.rotation.set(.1, .5, .35); }
    else if (name === 'basket') { box(s[0], s[1], s[2], 0, 0, 0, v); box(s[0] + .012, .025, s[2] + .012, 0, s[1] / 2 - .02, 0, v * .8); }
    else if (t.round) { cyl(s[0] / 2, s[1], 0, 0, 0, v); if (name === 'cup' || name === 'mug') { const h = torus(.026, .005, s[0] / 2, 0, 0, v, Math.PI); h.rotation.z = -Math.PI / 2; } else cyl(s[0] / 2 + .001, .008, 0, s[1] * .42, 0, v * .75); }
    else if (t.grip === 'bar') cyl(s[0] / 2, s[2], 0, 0, 0, v).rotation.x = Math.PI / 2;
    else { box(s[0], s[1], s[2], 0, 0, 0, v); if (s[1] > .1) { box(s[0] + .002, s[1] + .002, .045, 0, 0, 0, v * .85); } else if (s[1] > .015) box(s[0] - .006, s[1] * .7, s[2] + .001, .004, 0, 0, Math.min(.95, v + .4)); }
  }
  // furniture: origin on the floor, front towards -z (towards the person), h: height of its top
  const h = t.h;
  if (k === 'table' || k === 'counter') { const w = t.w || (k === 'counter' ? 1.5 : 1.15), d = t.d || (k === 'counter' ? .5 : .65); box(w, .035, d, 0, h - .0175, d / 2, .52); if (k === 'counter') box(w - .06, h - .035, d - .1, 0, (h - .035) / 2, d / 2 + .05, .43); else for (const [x, z] of [[1, 0], [1, 1], [-1, 0], [-1, 1]]) box(.045, h - .035, .045, x * (w / 2 - .05), (h - .035) / 2, z ? d - .05 : .05, .42); }
  if (k === 'shelf') { const w = t.w || .95, d = t.d || .3; box(w, .025, d, 0, h - .0125, d / 2, .5); if (h > .9) { /* one board on two rails */ for (const x of [-1, 1]) box(.03, h + .3, .03, x * (w / 2 + .015), (h + .3) / 2, d - .02, .4); for (const x of [-1, 1]) box(.02, .02, d, x * (w / 2 + .015), h - .03, d / 2, .4); } else { box(w, .02, d, 0, .05, d / 2, .48); for (const x of [-1, 1]) box(.02, h, d, x * (w / 2 + .01), h / 2, d / 2, .42); box(w, h, .01, 0, h / 2, d - .005, .4); } }
  if (k === 'drawer') { const w = .9, d = .45; box(w, .03, d, 0, .93, d / 2, .52); box(w - .02, .92, d - .02, 0, .46, d / 2 + .012, .42); for (const y of [.25, .48]) box(w - .08, .2, .02, 0, y, 0, .47); }
  if (k === 'front') { box(.8, .2, .02, 0, 0, 0, .56); box(.14, .02, .03, 0, 0, -.022, .3); box(.76, .16, .3, 0, -.01, .16, .5); }
  if (k === 'wall') { box(t.w || 2.2, t.h2 || 2.2, .06, 0, (t.h2 || 2.2) / 2, .03, .86); box(t.w || 2.2, .09, .075, 0, .045, .03, .7); }
  if (k === 'doorframe') { box(.1, 2.12, .12, -.5, 1.06, .06, .5); box(.1, 2.12, .12, .5, 1.06, .06, .5); box(1.1, .1, .12, 0, 2.1, .06, .5); }
  if (k === 'window') { box(2.2, .95, .1, 0, .475, .05, .86); box(2.2, .35, .1, 0, 2.225, .05, .86); for (const x of [-1, 1]) box(.55, 1.1, .1, x * .825, 1.5, .05, .86); box(1.1, 1.1, .012, 0, 1.5, .006, .5); for (const x of [-1, 0, 1]) box(.05, 1.1, .05, x * .53, 1.5, .03, .45); box(1.1, .05, .05, 0, .97, .03, .45); box(1.1, .05, .05, 0, 2.03, .03, .45); }
  if (k === 'sofa') { box(1.5, h - .08, .8, 0, (h - .08) / 2 + .06, .3, .45); box(1.5, .5, .2, 0, h + .2, .62, .42); for (const x of [-1, 1]) box(.16, h + .16, .8, x * .75, (h + .16) / 2, .3, .4); }
  if (k === 'door' && t.wall) { for (const x of [-.045, .925]) box(.09, 2.1, .13, x, 1.05, 0, .46); box(1.06, .1, .13, .44, 2.1, 0, .46); for (const x of [-.5, 1.38]) box(.82, 2.4, .08, x, 1.2, 0, .86); }
  if (k === 'door') { box(.88, 2.02, .04, .44, 1.01, 0, .72); for (const z of [-.021, .021]) for (const y of [.55, 1.5]) box(.6, .7, .003, .44, y, z, .66); cyl(.012, .05, .8, 1.02, -.04, .3).rotation.x = Math.PI / 2; box(.12, .018, .018, .755, 1.02, -.065, .3); box(.12, .018, .018, .755, 1.02, .065, .3); }
  if (k === 'seat') { const w = .42, d = .42; box(w, .04, d, 0, h - .02, d / 2 - .03, .5); for (const [x, z] of [[1, 0], [1, 1], [-1, 0], [-1, 1]]) box(.035, h - .04, .035, x * (w / 2 - .02), (h - .04) / 2, z ? d - .05 : -.01, .42); if (t.back !== false) { for (const x of [-1, 1]) box(.03, .44, .03, x * (w / 2 - .02), h + .22, d - .045, .42); box(w - .04, .16, .02, 0, h + .36, d - .045, .5); } }
  if (k === 'stoolseat') { cyl(.17, .04, 0, h - .02, 0, .5); for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) cyl(.014, h - .04, x * .12, (h - .04) / 2, z * .12, .42); }
  if (k === 'bench') { box(t.w || 1.5, .045, .38, 0, h - .022, .16, .5); for (const x of [-1, 1]) box(.05, h - .045, .34, x * .62, (h - .045) / 2, .16, .42); }
  if (k === 'big') { box(s[0], s[1], s[2], 0, s[1] / 2, 0, v); for (const y of [.12, .5, .88]) box(s[0] + .012, .05, s[2] + .012, 0, s[1] * y, 0, v * .85); }
  if (t.at) { g.position.set(...t.at); if (t.yaw) g.rotation.y = t.yaw; }
  return g;
}
