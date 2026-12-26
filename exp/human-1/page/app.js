// The page: camera, the three lights, his voice, and how long a picture takes.
import * as THREE from './three.module.min.js';
import { Man } from './man.js';
import { Life } from './life.js';
import { LIGHTS } from './lights.js';
const $ = i => document.getElementById(i), clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, t) => a + (b - a) * t;
const TOTAL = window.HIS_SIZE || 26.4e6, NAMES = ['Low sun', 'Grey shade', 'Street lamp'], DOTS = ['#ffb35c', '#c9d2d8', '#ff8a2a'], calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fail = t => { $('say').textContent = t; $('bar').hidden = true; $('got').textContent = ''; };

async function start() {
  const canvas = $('view'); let r;
  try { r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' }); } catch (e) { return fail('This browser cannot draw him: it has no WebGL 2.'); }
  const gl = r.getContext(); if (!gl.getExtension('EXT_color_buffer_float')) return fail('This graphics card cannot draw him: it lacks float colour buffers.'); gl.getExtension('OES_texture_float_linear');
  r.outputColorSpace = THREE.LinearSRGBColorSpace; r.setPixelRatio(1);
  let got = 0; const tick = n => { got += n; $('got').textContent = `${(got / 1e6).toFixed(0)} of ${(TOTAL / 1e6).toFixed(0)} MB`; $('bar').style.setProperty('--p', Math.min(1, got / TOTAL)); };
  const man = window.man = new Man(r); man.live = true; await man.load('./', tick); $('say').textContent = 'Waking him'; for (const L of LIGHTS) await man.light(L, './'); 
  const life = window.life = new Life(58); life.step(calm ? .5 : 1.3);

  // ---- where one stands: turned round him by dragging, nearer and farther by the slider
  const cam = new THREE.PerspectiveCamera(28, 1, .03, 100), at = { yaw: .24, pitch: .02, d: 1 }, to = { yaw: .24, pitch: .02, d: 1 };
  const metres = v => 3 * Math.pow(.5 / 3, v / 1000), slide = d => Math.round(1000 * Math.log(d / 3) / Math.log(.5 / 3));
  const word = d => (d >= .995 ? d.toFixed(1).replace(/\.0$/, '') : d.toFixed(2)) + ' m';
  const near = $('near'); near.value = slide(to.d); const say = () => { $('far').textContent = word(to.d); near.setAttribute('aria-valuetext', word(to.d)); }; near.addEventListener('input', () => { to.d = metres(+near.value); say(); }); say();
  const hold = new Map(); let pinch = 0;
  canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); hold.set(e.pointerId, [e.clientX, e.clientY]); canvas.classList.add('held'); pinch = 0; });
  canvas.addEventListener('pointermove', e => { const h = hold.get(e.pointerId); if (!h) return; const dx = e.clientX - h[0], dy = e.clientY - h[1]; hold.set(e.pointerId, [e.clientX, e.clientY]); if (hold.size > 1) { const [a, b] = [...hold.values()], s = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) { to.d = clamp(to.d * pinch / s, .5, 3); near.value = slide(to.d); say(); } pinch = s; return; } to.yaw -= dx * .0052; to.pitch = clamp(to.pitch + dy * .0035, -.32, .55); });
  const drop = e => { hold.delete(e.pointerId); pinch = 0; if (!hold.size) canvas.classList.remove('held'); }; for (const k of ['pointerup', 'pointercancel']) canvas.addEventListener(k, drop);
  canvas.addEventListener('wheel', e => { e.preventDefault(); to.d = clamp(to.d * Math.exp(e.deltaY * .0011), .5, 3); near.value = slide(to.d); say(); }, { passive: false });
  addEventListener('keydown', e => { if (e.target.tagName === 'INPUT') return; const k = { ArrowLeft: [-.12, 0], ArrowRight: [.12, 0], ArrowUp: [0, .06], ArrowDown: [0, -.06] }[e.key]; if (k) { to.yaw += k[0]; to.pitch = clamp(to.pitch + k[1], -.32, .55); e.preventDefault(); } });
  function place(dt) {
    const k = 1 - Math.exp(-dt * 9); at.yaw += (to.yaw - at.yaw) * k; at.pitch += (to.pitch - at.pitch) * k; at.d *= Math.pow(to.d / at.d, k);
    const a = man.main.width / man.main.height, t = Math.pow((at.d - .5) / 2.5, .8); let H = Math.max(mix(.300, .62, t), mix(.27, .60, t) / a); const y = Math.max(mix(.268, .125, t), H / 2 - .325);
    // from low down or high up he is looked at round the middle of his head
    const c = Math.cos(at.pitch); cam.fov = 2 * Math.atan(H / 2 / at.d) * 180 / Math.PI; cam.position.set(at.d * Math.sin(at.yaw) * c, y + at.d * Math.sin(at.pitch), at.d * Math.cos(at.yaw) * c + .02); cam.lookAt(0, y, .02); cam.updateMatrixWorld();
  }

  // ---- light
  let li = 0; const lamp = async i => { li = i; $('light').textContent = NAMES[i]; $('light').style.setProperty('--lamp', DOTS[i]); await man.light(LIGHTS[i], './'); man.cut(); }; await lamp(0); $('light').addEventListener('click', () => lamp((li + 1) % 3));

  // ---- voice: a stand-in
  let sound = null, ctx = null, begun = 0; const file = fetch('./line.wav').then(x => x.ok ? x.arrayBuffer() : null).catch(() => null);
  $('speak').addEventListener('click', async () => { if (life.t - life.said < 6.4) return; $('speak').disabled = true; try { ctx ??= new (window.AudioContext || window.webkitAudioContext)(); await ctx.resume(); const f = sound ??= await file.then(b => b && ctx.decodeAudioData(b.slice(0))); life.speak(); if (f) { const s = ctx.createBufferSource(); s.buffer = f; s.connect(ctx.destination); begun = ctx.currentTime + .62; s.start(begun); } } catch (e) { life.speak(); begun = 0; } });

  // ---- how long a picture takes: asked of the graphics card where it answers, else counted between pictures
  const tq = gl.getExtension('EXT_disjoint_timer_query_webgl2'), asked = []; let ms = 0, own = false, every = 0; const heard = v => { ms = ms ? ms * .9 + v * .1 : v; };
  const ask = () => { if (!tq || asked.length > 4) return null; const q = gl.createQuery(); gl.beginQuery(tq.TIME_ELAPSED_EXT, q); return q; };
  const answer = () => { while (asked.length && gl.getQueryParameter(asked[0], gl.QUERY_RESULT_AVAILABLE)) { const q = asked.shift(); if (!gl.getParameter(tq.GPU_DISJOINT_EXT)) { const v = gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6; if (v > .05) { heard(v); own = true; } } gl.deleteQuery(q); } };

  // ---- the size of the picture and how many layers it gets follow from what the card can do
  let scale = 1, n = 2, load = 0, since = 0; const fit = () => { const p = Math.min(devicePixelRatio || 1, 2) * scale, w = Math.max(160, Math.round(innerWidth * p)), h = Math.max(120, Math.round(innerHeight * p)); r.setSize(w, h, false); man.size(w, h); }; const cap = () => { const px = innerWidth * innerHeight * Math.min(devicePixelRatio || 1, 2) ** 2; return Math.min(1, Math.sqrt(2.6e6 / px)); }; scale = cap(); fit(); addEventListener('resize', () => { scale = Math.min(scale, cap()); fit(); });
  const tune = dt => { if (window.STEADY) return; load = load ? load * .85 + dt * .15 : dt; since += dt; if (since < 700 || document.hidden) return; const cost = own ? ms : load; if (own ? cost > 15 : cost > 24) { if (n > 1) n--; else if (scale > .3) { scale = Math.max(.3, scale * (cost > 60 ? .6 : .82)); fit(); } since = 0; } else if (own && cost < 8.5) { if (scale < cap() * .99) { scale = Math.min(cap(), scale * 1.15); fit(); } else if (n < 6) n++; since = 0; } else since = 300; };

  let last = performance.now(), shown = 0;
  function draw(now) {
    requestAnimationFrame(draw); let dt = clamp((now - last) / 1000, 0, .25); const gap = now - last; last = now; if (gap <= 0) return; every = every ? every * .9 + gap * .1 : gap; tune(gap);
    if (begun && ctx) { const e = (ctx.currentTime - (ctx.outputLatency || .02) - begun) - (life.t + dt - life.said); if (life.t - life.said > 6.2) begun = 0; else dt = Math.max(0, dt + clamp(e, -.5 * dt, .5 * dt + (Math.abs(e) > .25 ? .3 : 0))); }
    if (life.t - life.said > 6.4) $('speak').disabled = false;
    place(Math.min(gap / 1000, .1)); const yaw = Math.atan2(Math.sin(at.yaw), Math.cos(at.yaw)), seen = Math.abs(yaw) < 1.35 ? 1 : 0; life.meet(yaw * seen, Math.asin(clamp((cam.position.y - .307) / at.d, -.9, .9)) * seen); life.step(dt * (calm && !begun ? .6 : 1)); life.drive(man);
    if (tq) answer(); const q = ask(), eye = Math.max(.2, at.d - .10 * Math.cos(yaw)), lens = { focus: eye, radius: .0022 * clamp(at.d, .5, 1.4), back: .0125 }; man.mix = n > 3 ? .22 : .15;
    for (let i = 0; i < n; i++) man.sample(cam, lens); man.settle(cam); man.show(null); if (q) { gl.endQuery(tq.TIME_ELAPSED_EXT); asked.push(q); }
    if (now - shown > 400) { shown = now; const v = own ? ms : every; $('num').textContent = v < 10 ? v.toFixed(1) : v.toFixed(0); $('how').textContent = own ? `a picture, ${n} layer${n > 1 ? 's' : ''}` : 'from picture to picture'; }
  }
  $('wait').hidden = true; $('foot').hidden = false; $('ms').hidden = false; canvas.classList.add('on'); window.started = true; requestAnimationFrame(draw);
}
start().catch(e => { console.error(e); fail('He could not be drawn: ' + e.message); });
