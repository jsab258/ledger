// The page: he starts walking by himself; drag turns the view, the slider brings it closer, buttons change the light and what he does.
import * as THREE from './three.module.min.js'; import { Docker } from './man.js';
const $ = i => document.getElementById(i), canvas = $('c'), say = t => { $('say').textContent = t; };
// standing, reaching and sitting go there and back without a break: from the first good moment to the last, slowing at both ends
const SPAN = { wait: [.1, 5.25], reach: [.1, 3.0], sit: [.05, 5.5] }, clip = d => d === 'stand' ? 'wait' : d;      // standing means waiting: he shifts his weight, shades his eyes, leans out and looks round
function swing(t, [a, b], e = .55) { const L = b - a, T = L + e; let u = t % (2 * T); if (u > T) u = 2 * T - u; return a + (u < e ? u * u / (2 * e) : u > T - e ? L - (T - u) ** 2 / (2 * e) : u - e / 2); }
const hot = self.claude?.hot, start = d => run(d || {}).catch(e => { console.error(e); say('This device could not show him: ' + (e.message || e)); $('wait').classList.remove('gone'); });
hot?.ready ? hot.ready(start) : start(hot?.data);
async function run(old) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); if (!r.capabilities.isWebGL2 || !r.getContext().getExtension('EXT_color_buffer_float')) throw new Error('it needs a newer graphics chip or browser'); r.setPixelRatio(1);
  const V = { does: old.does || 'walk', light: old.light || 'low-sun', dist: old.dist || 3.2, yaw: old.yaw ?? 205, pitch: old.pitch ?? 5 }; hot?.snapshot(() => ({ ...V }));
  for (const n of ['does', 'light']) for (const e of $('f').elements[n]) e.checked = e.value === V[n]; $('dist').value = V.dist; const far = () => { $('far').textContent = V.dist.toFixed(1) + ' m'; }; far();
  // what has to come first, with real progress
  let sizes = {}; try { sizes = await (await fetch('sizes.json')).json(); } catch { } const first = Object.entries(sizes).filter(([n]) => /^(limbs|distance|seat|boot|knit|detail|wool|yoke|drill|jacket-[cs]|trousers-[cs]|head\/)/.test(n) || n.includes('-' + clip(V.does) + '.') || n.startsWith(V.light)).reduce((s, [, b]) => s + b, 0) || 4e7; let got = 0; const tick = n => { got += n; document.querySelector('#bar i').style.width = Math.min(100, 100 * got / first) + '%'; };
  const man = new Docker(r, { shadow: 2048 }); await man.start(tick); await Promise.all([man.light(V.light), man.wear(clip(V.does), undefined, tick), man.wearHead({ tick })]); say('Dressing him'); await new Promise(q => setTimeout(q, 30));
  let now = clip(V.does), t = now === 'walk' ? 5.3 : 0, life = 0, dark = 1, goal = null, head = null, lit = V.light, busy = false; man.far = V.dist; await man.pose(now, t, 0);
  // the rest while he already walks
  (async () => { for (const c of ['stand', 'sit', 'reach', 'walk']) { const l = $('d-' + c).parentNode; l.dataset.wait = 1; await man.wear(clip(c)).catch(() => { }); delete l.dataset.wait; } })();
  // hands on
  let hold = null; canvas.addEventListener('pointerdown', e => { hold = [e.clientX, e.clientY]; canvas.setPointerCapture(e.pointerId); }); canvas.addEventListener('pointermove', e => { if (!hold) return; V.yaw -= (e.clientX - hold[0]) * .35; V.pitch = Math.min(38, Math.max(-6, V.pitch + (e.clientY - hold[1]) * .22)); hold = [e.clientX, e.clientY]; }); for (const x of ['pointerup', 'pointercancel']) canvas.addEventListener(x, () => { hold = null; });
  const near = d => { V.dist = Math.min(4, Math.max(1, d)); $('dist').value = V.dist; far(); }; canvas.addEventListener('wheel', e => { e.preventDefault(); near(V.dist * Math.exp(e.deltaY * .001)); }, { passive: false }); canvas.addEventListener('keydown', e => { const k = { ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, 3], ArrowDown: [0, -3] }[e.key]; if (k) { V.yaw += k[0]; V.pitch = Math.min(38, Math.max(-6, V.pitch + k[1])); e.preventDefault(); } }); $('dist').addEventListener('input', e => near(+e.target.value)); $('f').addEventListener('submit', e => e.preventDefault());
  $('f').addEventListener('change', e => { if (e.target.name === 'does') { V.does = e.target.value; goal = goal || {}; goal.does = V.does; } if (e.target.name === 'light') { V.light = e.target.value; goal = goal || {}; goal.light = V.light; } });
  // time: what the graphics chip says if it tells, else from picture to picture
  const g = r.getContext(), Q = g.getExtension('EXT_disjoint_timer_query_webgl2'); const asked = []; let chip = 0, beat = 16, cpu = 0, n = 2, scale = 1, wait = 0, shown = 0; const size = () => { const k = Math.min(devicePixelRatio || 1, 2) * scale, w = Math.max(2, Math.round(canvas.clientWidth * k)), h = Math.max(2, Math.round(canvas.clientHeight * k)); if (canvas.width !== w || canvas.height !== h) { r.setSize(w, h, false); man.st.size(w, h); } return [w, h]; };
  const step = async (dt) => {
    if (goal && !busy) { dark = Math.max(0, dark - dt / .22); if (dark === 0) { busy = true; const q = goal; goal = null; if (q.light && q.light !== lit) { await man.light(q.light); lit = q.light; } if (q.does && clip(q.does) !== now) { await man.wear(clip(q.does)); now = clip(q.does); t = 0; head = null; } busy = false; } } else if (!busy) dark = Math.min(1, dark + dt / .3);
    t += dt; life += dt;
  };
  let last = performance.now(); const loop = async () => {
    const a = performance.now(), dt = Math.min((a - last) / 1000, .1); beat += (Math.min(a - last, 2000) - beat) * .08; last = a; await step(dt); const [w, h] = size(); const c0 = performance.now(); man.far = V.dist; await man.pose(now, SPAN[now] ? swing(t, SPAN[now]) : t, life); const pl = man.at; let d = head === null ? 0 : ((pl.h - head + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; head = head === null ? pl.h : head + d * Math.min(1, dt * 1.8);
    const k = (4 - V.dist) / 3, cam = man.camera({ yaw: V.yaw + (head - pl.h) * 180 / Math.PI, pitch: V.pitch, dist: V.dist, fov: 36 * Math.min(1.5, Math.max(1, .8 * h / w + .45)), look: (now === 'sit' ? .80 : .91) + k * (now === 'sit' ? .2 : .30) }, w, h); const ask = Q && asked.length < 4 ? g.createQuery() : null; if (ask) g.beginQuery(Q.TIME_ELAPSED_EXT, ask);
    man.st.begin(); for (let i = 0; i < n; i++) man.st.sample(cam); const E = man.st.L.exposure; man.st.L.exposure = E * dark * dark; man.st.show(null); man.st.L.exposure = E; if (ask) { g.endQuery(Q.TIME_ELAPSED_EXT); asked.push(ask); } cpu += (performance.now() - c0 - cpu) * .08;
    while (asked.length && g.getQueryParameter(asked[0], g.QUERY_RESULT_AVAILABLE)) { const q = asked.shift(); if (!g.getParameter(Q.GPU_DISJOINT_EXT)) { const ms = g.getQueryParameter(q, g.QUERY_RESULT) / 1e6; chip += (ms - chip) * (chip ? .1 : 1); } g.deleteQuery(q); }
    // as many looks a picture as the chip has time for
    if (++wait > 24) { wait = 0; const cost = chip || beat; if (cost < 9 && beat < 21) n = Math.min(10, n + 1); else if (cost > 15 || beat > 30) { if (n > 2) n--; else if (scale > .55 && beat > 40) scale *= .85; } }
    if (a - shown > 400) { shown = a; const ms = chip || beat; $('time').innerHTML = `<b>${ms < 100 ? ms.toFixed(1) : Math.round(ms)} ms</b> a picture, ${Math.round(1000 / beat)} a second`; $('time').title = `${n} looks a picture, ${w} by ${h}; ${cpu.toFixed(1)} ms of it on the processor; ${man.triangles.toLocaleString('en-GB')} triangles of clothes`; }
    requestAnimationFrame(loop);
  }; window.man = man; window.V = V; requestAnimationFrame(() => { $('wait').classList.add('gone'); last = performance.now(); loop(); });
}
