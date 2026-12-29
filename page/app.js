// app.js - the page: input, camera, three people, the walk round the quay, and the comparison with a recording.
import * as THREE from 'three';
import { makeBody, finish, NJ, J } from '../src/body.js'; import { Walker, wrap } from '../src/walker.js'; import { Figure } from '../src/scene.js'; import { PEOPLE } from '../src/people.js'; import { Rig, TABLE } from '../src/rig.js'; import { second } from '../src/second.js'; import { follow, pathOf } from '../src/follow.js'; import { Door } from '../src/door.js';
import { world, ground, avoid, mind, hold as foothold, WALLS, Round } from './world.js';

const $ = i => document.getElementById(i), DT = 1 / 60, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, t) => a + (b - a) * t, touch = matchMedia('(pointer:coarse)').matches;
// ---- the picture --------------------------------------------------------------------------------------------
const R = new THREE.WebGLRenderer({ canvas: $('c'), antialias: true }); R.setPixelRatio(Math.min(devicePixelRatio, touch ? 1.5 : 2)); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.12;
const sc = new THREE.Scene(); sc.background = new THREE.Color(0xb9c4c8); sc.fog = new THREE.Fog(0xb9c4c8, 14, 74); sc.add(new THREE.HemisphereLight(0xdfe9ee, 0x6b655c, 1.9)); const sun = new THREE.DirectionalLight(0xffe9cc, 2.3); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); { const c = sun.shadow.camera; c.left = c.bottom = -9; c.right = c.top = 9; c.near = 1; c.far = 40; } sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02; sc.add(sun, sun.target);
const W = world(sc), cam = new THREE.PerspectiveCamera(42, 1, 0.05, 220); const size = () => { R.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.fov = cam.userData.fov = cam.aspect < 0.8 ? 54 : 42; cam.updateProjectionMatrix(); }; addEventListener('resize', size); size();
// ---- who walks ----------------------------------------------------------------------------------------------
const CAST = [...Object.entries(PEOPLE).map(([k, p]) => ({ k, name: p.name, sub: String(p.age), p })), { k: 'second', name: 'Second skeleton', sub: 'long legs and arms', p: { sheet: { fist: 0.7, wrist: 0.5, headTilt: 0.5, turnDown: 3 }, seed: 5 } }];
function make(c) {                                              // figure and body of one of them, made once
  if (c.body) return c; if (c.k === 'second') { const root = second(), rig = new Rig(root, TABLE.mixamo); c.body = rig.body; c.root = root; c.set = (P, Q) => rig.apply({ P, Q }); } else { c.body = makeBody(c.p.body); const f = new Figure(c.body, c.p.build, 0x8f959b); c.root = f.root; c.set = (P, Q) => f.set(P, Q); } c.root.visible = false; sc.add(c.root); return c;
}
let me = null, w = null, mode = 'steer', auto = true, idle = 0, t = 0; const A = { P: new Float64Array(NJ * 3), Q: new Float64Array(NJ * 4) }, B = { P: new Float64Array(NJ * 3), Q: new Float64Array(NJ * 4) }, M = { P: new Float64Array(NJ * 3), Q: new Float64Array(NJ * 4) };
function become(k) {
  const c = make(CAST.find(x => x.k === k)), at = w ? [w.bx, w.bz, w.th] : [0.4, -7, 0]; if (me) me.root.visible = false; me = c; w = new Walker(c.body, c.p.sheet, { seed: c.p.seed, x: at[0], z: at[1], yaw: at[2], ground, mind, hold: foothold }); w.step(DT, { vx: 0, vz: 0 }); keep(A); keep(B); c.root.visible = mode === 'steer';
  for (const b of $('people').children) b.setAttribute('aria-pressed', b.dataset.k === k); 
}
const keep = o => { o.P.set(w.P); o.Q.set(w.Q); };
function blend(a, b, f) { for (let i = 0; i < NJ * 3; i++) M.P[i] = a.P[i] + (b.P[i] - a.P[i]) * f; for (let j = 0; j < NJ; j++) { const o = 4 * j; let d = 0; for (let k = 0; k < 4; k++) d += a.Q[o + k] * b.Q[o + k]; const s = d < 0 ? -1 : 1; let l = 0; for (let k = 0; k < 4; k++) { const v = a.Q[o + k] * (1 - f) * s + b.Q[o + k] * f; M.Q[o + k] = v; l += v * v; } l = 1 / Math.sqrt(l); for (let k = 0; k < 4; k++) M.Q[o + k] *= l; } return M; }
// ---- the hands of the player --------------------------------------------------------------------------------
const key = {}, view = { yaw: 0, pitch: 0.10, dist: 4.3, free: 0 }, stick = { x: 0, y: 0, m: 0, id: null, x0: 0, y0: 0 };
const GAME = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight', 'KeyC', 'KeyX'];
addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey) return; key[e.code] = true; if (GAME.includes(e.code)) { e.preventDefault(); if (mode === 'steer') wake(); } if (e.code === 'Space' && mode === 'compare' && e.target.tagName !== 'BUTTON') { e.preventDefault(); swap(); } const n = +e.key; if (n >= 1 && n <= 4) mode === 'steer' ? become(CAST[n - 1].k) : 0; }); addEventListener('keyup', e => { key[e.code] = false; }); addEventListener('blur', () => { for (const k in key) key[k] = false; });
const cv = $('c'); let drag = null;
cv.addEventListener('pointerdown', e => { cv.focus({ preventScroll: true }); if (e.pointerType !== 'mouse' && mode === 'steer' && e.clientX < innerWidth * 0.5 && stick.id == null) { stick.id = e.pointerId; stick.x0 = e.clientX; stick.y0 = e.clientY; stick.x = stick.y = 0; $('stick').hidden = false; $('stick').style.left = e.clientX + 'px'; $('stick').style.top = e.clientY + 'px'; $('stick').firstElementChild.style.transform = ''; wake(); } else if (!drag) drag = { id: e.pointerId, x: e.clientX, y: e.clientY }; try { cv.setPointerCapture(e.pointerId); } catch { /* fine without */ } });
cv.addEventListener('pointermove', e => { if (e.pointerId === stick.id) { let x = (e.clientX - stick.x0) / 56, y = (e.clientY - stick.y0) / 56; const l = Math.hypot(x, y); stick.far = l; if (l > 1) { x /= l; y /= l; } stick.x = x; stick.y = -y; $('stick').firstElementChild.style.transform = `translate(${x * 56}px,${y * 56}px)`; } else if (drag && e.pointerId === drag.id) { view.yaw -= (e.clientX - drag.x) * 0.0055; view.pitch = clamp(view.pitch + (e.clientY - drag.y) * 0.004, -0.35, 1.2); drag.x = e.clientX; drag.y = e.clientY; view.free = 2.5; } });
const up = e => { if (e.pointerId === stick.id) { stick.id = null; stick.x = stick.y = 0; stick.far = 0; $('stick').hidden = true; } if (drag && e.pointerId === drag.id) drag = null; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('wheel', e => { e.preventDefault(); view.dist = clamp(view.dist * Math.exp(e.deltaY * 0.001), 1.6, 9); }, { passive: false });
function wake() { auto = false; idle = 0; }
const padWas = {};
/** the wish of the player: a speed over the ground, in the direction of the camera */
function hands(dt, inp) {
  let x = (key.KeyD || key.ArrowRight ? 1 : 0) - (key.KeyA || key.ArrowLeft ? 1 : 0), y = (key.KeyW || key.ArrowUp ? 1 : 0) - (key.KeyS || key.ArrowDown ? 1 : 0), v = 0; const l = Math.hypot(x, y);
  if (l) { x /= l; y /= l; v = key.ShiftLeft || key.ShiftRight ? 5.5 : key.KeyC || key.KeyX ? 0.9 : 1.6; }
  if (stick.id != null) { const m = Math.hypot(stick.x, stick.y); if (m > 0.12) { x = stick.x / m; y = stick.y / m; v = stick.far > 1.55 ? 5.5 : mix(0.55, 1.6, clamp((m - 0.12) / 0.75, 0, 1)); } }
  let pads = []; try { pads = navigator.getGamepads?.() || []; } catch { }                       // a page inside a frame may be forbidden to ask
  for (const g of pads) { if (!g || !g.connected) continue; const gx = g.axes[0] || 0, gy = -(g.axes[1] || 0), m = Math.hypot(gx, gy); if (m > 0.16) { x = gx / m; y = gy / m; const q = clamp((m - 0.16) / 0.74, 0, 1), run = (g.buttons[7]?.value || 0) > 0.3 || g.buttons[0]?.pressed || g.buttons[5]?.pressed; v = run ? mix(2.6, 5.5, q) : mix(0.5, 1.6, q); wake(); }
    const rx = g.axes[2] || 0, ry = g.axes[3] || 0; if (Math.hypot(rx, ry) > 0.14) { view.yaw -= rx * Math.abs(rx) * 3.0 * dt; view.pitch = clamp(view.pitch + ry * Math.abs(ry) * 1.8 * dt, -0.35, 1.2); view.free = 2.5; }
    const press = (i, f) => { const p = !!g.buttons[i]?.pressed; if (p && !padWas[i]) f(); padWas[i] = p; }; press(3, () => mode === 'compare' ? swap() : setMode('compare')); press(14, () => step(-1)); press(15, () => step(1)); press(1, () => mode === 'compare' && setMode('steer')); }
  const s = Math.sin(view.yaw), c = Math.cos(view.yaw); inp.vx = v * (y * s - x * c); inp.vz = v * (y * c + x * s); return v;
}
const step = d => { if (mode === 'compare') return pick((clip + d + WALKS.length) % WALKS.length); become(CAST[(CAST.indexOf(me) + d + CAST.length) % CAST.length].k); };
// ---- he walks by himself until somebody takes over
const round = new Round();
// ---- the comparison: the same path, once walked by the code, once by the recorded person ---------------------
let WALKS = null, clip = 0, real = false, kt = 0, hold = 0; const cmp = { figs: {} };
async function load() { if (WALKS) return; const L = await (await fetch('page/walks.json')).json(); for (const o of L) { const s = atob(o.data), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); const q = new Int16Array(u.buffer), per = 3 + NJ * 7; o.F = []; for (let i = 0; i < o.n; i++) { const f = new Float32Array(NJ * 7), a = i * per; for (let j = 0; j < NJ * 3; j++) f[j] = q[a + 3 + j] / 10000 + q[a + j % 3] / 1000; for (let j = 0; j < NJ * 4; j++) f[NJ * 3 + j] = q[a + 3 + NJ * 3 + j] / 32767; o.F.push(f); } delete o.data; o.b = finish({ ...o.body, off: Float64Array.from(o.body.off) }); } WALKS = L; }
function ready(o) { if (o.code) return o; o.code = follow({ body: o.b, F: o.F }, { seed: o.seed, sheet: o.sheet, lead: undefined }).F; o.fig = new Figure(o.b, {}, 0x8f959b); o.fig.root.visible = false; sc.add(o.fig.root); let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const f of o.F) { x0 = Math.min(x0, f[0]); x1 = Math.max(x1, f[0]); z0 = Math.min(z0, f[2]); z1 = Math.max(z1, f[2]); } o.ox = 0.2 - (x0 + x1) / 2; o.oz = 8 - (z0 + z1) / 2; const n = o.F.length, a = o.F[0], b = o.F[n - 1]; o.yaw = Math.hypot(b[0] - a[0], b[2] - a[2]) > 0.8 ? Math.atan2(b[0] - a[0], b[2] - a[2]) : 0; return o; }
function pick(i) { if (WALKS[clip]?.fig) WALKS[clip].fig.root.visible = false; clip = i; const o = ready(WALKS[i]); o.fig.root.visible = true; kt = 0; hold = 0; [...$('walks').children].forEach((b, j) => b.setAttribute('aria-pressed', j === i)); if (!view.set) { view.yaw = o.yaw - 1.1; view.pitch = 0.08; } label(); }
function swap() { real = !real; label(); }
function label() { $('swap').innerHTML = ''; const b = document.createElement('small'); b.textContent = 'Now moved by'; $('swap').append(b, real ? 'a recording' : 'the code'); $('swap').setAttribute('aria-pressed', 'false'); $('who').textContent = mode === 'steer' ? 'Every joint comes from code. No recording is played.' : real ? 'This is a motion recording of a real person.' : 'This is the code, on the path of the recorded person.'; }
async function setMode(m) {
  if (m === 'compare') { $('mode').textContent = 'Loading the recordings…'; await load(); if (!$('walks').children.length) WALKS.forEach((o, i) => { const b = document.createElement('button'); b.textContent = o.name; b.onclick = () => pick(i); $('walks').append(b); }); }
  mode = m; const c = m === 'compare'; if (me) me.root.visible = !c; $('swap').hidden = !c; $('walks').hidden = !c; $('credit').hidden = !c; $('people').hidden = c; $('help').hidden = c; $('mode').textContent = c ? 'Back to steering him' : 'Compare with a recording'; if (c) { view.set = false; pick(clip); } else { if (WALKS?.[clip]?.fig) WALKS[clip].fig.root.visible = false; label(); view.yaw = w.th; }
}
// ---- camera ---------------------------------------------------------------------------------------------------
const eye = { x: 0, y: 1, z: 0, d: 4.3, first: true };
/** how far the camera may stand behind a point: walls, floor and the door are in the way (the doorway too, once he is through: the camera follows him in) */
function clear(x, y, z, dx, dy, dz) {
  const D = W.door, f0 = D.rel(x, z)[0]; let f1 = f0;
  for (let s = 0.4; s < view.dist; s += 0.1) {
    const px = x + dx * s, pz = z + dz * s, py = y + dy * s, [f, l] = D.rel(px, pz);
    if (f * f1 < 0 && Math.abs(l) < 0.6 && (Math.abs(f0) > 0.35 || Math.abs(D.a) < 0.2 && D.state === 'shut')) return Math.max(1.3, s - 0.25); f1 = f;
    if (Math.abs(D.a) > 0.03 && f0 * D.a > 0 && Math.abs(f0) > 1.15 && f * D.a > 0 && Math.abs(f) < 1 && Math.abs(l) < 0.75) return Math.max(1.3, s - 0.1);      // where the leaf swings shut nobody films
    if (WALLS.some((b, i) => i < 7 && px > b[0] - 0.15 && px < b[1] + 0.15 && pz > b[2] - 0.15 && pz < b[3] + 0.15)) return Math.max(0.95, s - 0.2);
    if (py + (eye.up || 0) * s / view.dist < ground(px, pz) + 0.15) return Math.max(0.95, s - 0.1);
  } return view.dist;
}
function look(x, y, z, dt) {
  const k = eye.first ? 1 : 1 - Math.exp(-dt * 9), ky = eye.first ? 1 : 1 - Math.exp(-dt * 4), ox = eye.x, oz = eye.z; if (eye.first) { eye.vx = eye.vz = 0; } eye.x += (x - eye.x) * k; eye.z += (z - eye.z) * k; eye.y += (y - eye.y) * ky;
  if (!eye.first && dt > 0) { const q = 1 - Math.exp(-dt * 5), yw = Math.atan2(Math.sin(view.yaw - eye.yaw), Math.cos(view.yaw - eye.yaw)); eye.vx += ((eye.x - ox) / dt - eye.vx) * q; eye.vz += ((eye.z - oz) / dt - eye.vz) * q; eye.yv += (yw / dt - eye.yv) * q; } else eye.yv = eye.dv = 0; eye.yaw = view.yaw;
  const cp = Math.cos(view.pitch), dx = -Math.sin(view.yaw) * cp, dz = -Math.cos(view.yaw) * cp, dy = Math.sin(view.pitch); let far = view.dist, now = far, pull = 0;
  if (mode === 'steer') { far = now = clear(eye.x, eye.y + 0.25, eye.z, dx, dy, dz); for (let t = 0.25; t < 1.1; t += 0.25) { const yw = view.yaw + clamp(eye.yv * t, -0.6, 0.6), c = clear(eye.x + eye.vx * t, eye.y + 0.25, eye.z + eye.vz * t, -Math.sin(yw) * cp, dy, -Math.cos(yw) * cp); far = Math.min(far, c); pull = Math.max(pull, (eye.d - c) / t); }
    const D = W.door, f = D.dir && D.state !== 'shut' ? D.rel(eye.x, eye.z)[0] * D.dir : 9; if (f > -1.7 && f < 1.2) { far = Math.min(far, 2.0); if (eye.d > 2) pull = Math.max(pull, Math.min(1.5, (eye.d - 1.9) / 1.1)); } }          // while his hand is at the door it closes in calmly, so as to go through with him
  // he sees a second ahead: in at an even pace before a wall comes between them; at once only when one already does; out again slowly
  if (eye.first) eye.d = far; else { const v = pull > 0 ? -pull : (far - eye.d) * 2; eye.dv += (v - eye.dv) * (1 - Math.exp(-dt * (pull > 0 ? 12 : 6))); eye.d = clamp(eye.d + eye.dv * dt, 0.95, view.dist); if (eye.d > now + 0.25) eye.d += (now + 0.25 - eye.d) * (1 - Math.exp(-dt * 9)); } eye.first = false;
  // down the steps he would vanish behind the edge of the platform: the camera rises until it sees his shins
  // going down steps the edge behind him would hide his feet: the camera comes closer, half a second ahead of him, and rises
  const need = (d, x, z, g) => { const cy = eye.y - eye.g + 0.25 + dy * d; let up = 0; for (let s = 0.4; s < d; s += 0.05) up = Math.max(up, 0.08 + (ground(x + dx * s, z + dz * s) - g) * d / s - cy); return up; };
  let up = 0, by = 0; const g0 = ground(eye.x, eye.z), x1 = eye.x + eye.vx * 0.5, z1 = eye.z + eye.vz * 0.5; eye.g = eye.g === undefined ? g0 : eye.g + (g0 - eye.g) * ky;
  if (mode === 'steer') { by = clamp(Math.max(need(far, eye.x, eye.z, eye.g), need(far, x1, z1, ground(x1, z1))) / 0.6, 0, 1); const d = eye.d * (1 - 0.36 * (eye.by || 0)); up = Math.min(Math.max(need(d, eye.x, eye.z, eye.g), 0.6 * need(d, x1, z1, ground(x1, z1))), 0.8); }
  eye.by = (eye.by || 0) + (by - (eye.by || 0)) * (1 - Math.exp(-dt * (by > (eye.by || 0) ? 3 : 1)));
  { const w = up > (eye.up || 0) ? 4.5 : 1.6; eye.uv = (eye.uv || 0) + ((up - (eye.up || 0)) * w * w - 2 * w * (eye.uv || 0)) * Math.min(dt, 0.05); eye.up = (eye.up || 0) + eye.uv * Math.min(dt, 0.05); }
  const cd = eye.d * (1 - 0.36 * eye.by), wq = clamp((2.6 - eye.d) / 1.3, 0, 1) * clamp((view.dist - eye.d) / 0.8, 0, 1), fov = mix(cam.userData.fov, Math.max(cam.userData.fov, 70), wq * wq * (3 - 2 * wq)); if (Math.abs(fov - cam.fov) > 0.02) { cam.fov = fov; cam.updateProjectionMatrix(); }          // very near (a doorway, a wall behind him) it sees wider, so that he stays in the picture from head to foot
  cam.position.set(eye.x + dx * cd, eye.y + 0.25 + dy * cd + eye.up, eye.z + dz * cd); cam.lookAt(eye.x, eye.y + (mode !== 'steer' && cam.aspect < 0.8 ? -0.30 : 0.12), eye.z); sun.position.set(eye.x - 7, eye.y + 13, eye.z - 6); sun.target.position.set(eye.x, eye.y - 1, eye.z);
}
// ---- a rehearsal nobody sees: the browser makes code fast only once it has run. Another man walks the whole round without a picture, a little at a time, so that the first door and the first steps cost no more than the tenth
const dry = { n: 60 * 74 };
function rehearse(most) {
  if (!dry.w) { const p = PEOPLE.frank; dry.w = new Walker(makeBody(p.body), p.sheet, { seed: 1, x: 0.4, z: -7, ground, mind, hold: foothold }); dry.d = new Door({ x: 7.55, z: 10, yaw: Math.PI / 2, y: 0.12, hinge: 1 }); dry.r = new Round(); dry.inp = { vx: 0, vz: 0, face: null, look: null }; }
  const a = performance.now(), { w, d, r, inp } = dry; while (dry.n > 0 && performance.now() - a < most) for (let i = 0; i < 5; i++) { dry.n--; inp.vx = inp.vz = 0; inp.face = null; inp.look = null; r.step(DT, w, inp); d.step(DT, w, inp); avoid(w, inp); w.step(DT, inp); } if (dry.n <= 0) dry.w = dry.d = dry.r = null;
}
// ---- every picture ----------------------------------------------------------------------------------------------
let last = 0, acc = 0; const inp = { vx: 0, vz: 0, face: null, hand: null, look: null };
function frame(ms) {
  requestAnimationFrame(frame); const dt = Math.min(0.1, (ms - last) / 1000 || 0); last = ms; acc += dt; view.free = Math.max(0, view.free - dt);
  if (mode === 'steer') {
    let n = 0; while (acc >= DT && n < 6) { acc -= DT; n++; t += DT; inp.face = null; inp.look = null; const v = hands(DT, inp); if (v > 0) idle = 0; else { idle += DT; if (idle > 25) auto = true; } if (auto) round.step(DT, w, inp); else if (v === 0 && Math.hypot(w.ux, w.uz) < 0.1) { const d = wrap(view.yaw - w.th); if (Math.abs(d) < 1.35 && view.free > 0) inp.look = { yaw: w.th + clamp(d, -1.1, 1.1), pitch: clamp(view.pitch * 0.5, -0.3, 0.4) }; } W.door.step(DT, w, inp); avoid(w, inp); A.P.set(B.P); A.Q.set(B.Q); w.step(DT, inp); keep(B); } if (acc > DT) acc = 0;
    const m = blend(A, B, clamp(acc / DT, 0, 1)); me.set(m.P, m.Q); W.leaf.set(W.door.a, W.door.press || 0);
    // the camera comes round behind him by itself, unless the player turns it
    const u = Math.hypot(w.ux, w.uz); const D = W.door, at = D.state !== 'shut' && D.dir && Math.abs(D.rel(w.bx, w.bz)[0]) < 1.6, go = view.free <= 0 && u > 0.4;      // at the door the camera looks through it and holds still
    if (view.free > 0) view.yv = 0; else { const d = wrap((at ? D.yaw + (Math.cos(view.yaw - D.yaw) < 0 ? Math.PI : 0) : Math.atan2(w.ux, w.uz)) - view.yaw), v = go || at ? d * (auto || at ? 1.5 : 0.9 * Math.max(0, Math.cos(d * 0.55))) : 0; view.yv = (view.yv || 0) + (v - (view.yv || 0)) * (1 - Math.exp(-dt * 4)); view.yaw += view.yv * dt; }          // it gets going softly and comes to rest softly
    if (go) { view.pitch += (0.10 - view.pitch) * (1 - Math.exp(-dt * 0.6)); }
    look(m.P[0], m.P[1] + 0.06, m.P[2], dt);
  } else {
    const o = WALKS[clip], n = o.n; acc = 0; if (hold > 0) { hold -= dt; if (hold <= 0) kt = 0; } else { kt += dt * 60; if (kt > n - 1) { kt = n - 1; hold = 0.6; } } const i = Math.min(n - 1, kt | 0), f = (real ? o.F : o.code), a = f[i], b = f[Math.min(n - 1, i + 1)], P = NJ * 3; A.P.set(a.subarray(0, P)); A.Q.set(a.subarray(P)); B.P.set(b.subarray(0, P)); B.Q.set(b.subarray(P)); const m = blend(A, B, kt - i); for (let j = 0; j < NJ; j++) { m.P[3 * j] += o.ox; m.P[3 * j + 2] += o.oz; } o.fig.set(m.P, m.Q); const s = o.F[i]; look(s[0] + o.ox, 1.0, s[2] + o.oz, dt);
  }
  R.render(sc, cam); if (dry.n > 0) rehearse(2.5);
}
// ---- begin ------------------------------------------------------------------------------------------------------
for (const c of CAST) { const b = document.createElement('button'), s = document.createElement('small'); b.textContent = c.name; s.textContent = c.sub; b.append(s); b.dataset.k = c.k; b.onclick = () => { become(c.k); b.blur(); }; $('people').append(b); }
$('help').innerHTML = touch ? '' : '<b>W A S D</b> or arrows walk, <b>Shift</b> runs, <b>C</b> strolls. Drag to look round.<br>Pad: left stick walks, right trigger runs.'; $('help').hidden = touch; $('swap').onclick = () => { swap(); $('swap').blur(); }; $('mode').onclick = () => { setMode(mode === 'steer' ? 'compare' : 'steer'); $('mode').blur(); };
become('frank'); rehearse(100); $('wait').remove(); label(); requestAnimationFrame(frame);
const later = [...CAST.slice(1)]; const more = () => { const c = later.shift(); if (c) { make(c); setTimeout(more, 300); } }; setTimeout(more, 1200);   // the others while he walks
window.app = { get w() { return w; }, dry, view, round, setMode, swap, pick, become, W, wake, get state() { return { mode, auto, way: round.way, real, clip, who: me?.k }; } };
