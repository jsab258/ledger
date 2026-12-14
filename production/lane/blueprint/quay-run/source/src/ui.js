// Instruments, menu, settings, the Drives sheet with its live readout and results screen, the tuning panel
// with live telemetry, and the notes.
import { PARAM_DEFS, GROUPS, defaultParams } from './params.js';
import { MPH, RAD, G, clamp } from './util.js';
import { DRIVES } from './drives.js';
import { METRICS, TARGET_SETS, checkTarget, targetRange } from './targets.js';

const $ = (s) => document.querySelector(s);
const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (text != null) e.textContent = text; return e; };
const h = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

// ---- twin dials in miles per hour and thousands of revs, with the gear between them
export function buildHUD() {
  const svg = $('#hud');
  const dial = (cx, cy, r, max, step, label, unit, red) => {
    const g = el('g'); svg.appendChild(g);
    const A0 = -225, A1 = 45, ang = (v) => (A0 + (A1 - A0) * v / max) * Math.PI / 180;
    g.appendChild(el('circle', { cx, cy, r: r + 5, fill: 'rgba(8,9,11,0.78)', stroke: '#2b3038', 'stroke-width': 1 }));
    if (red) { const a = ang(red), b = ang(max); g.appendChild(el('path', { d: `M ${cx + Math.cos(a) * (r - 2)} ${cy + Math.sin(a) * (r - 2)} A ${r - 2} ${r - 2} 0 0 1 ${cx + Math.cos(b) * (r - 2)} ${cy + Math.sin(b) * (r - 2)}`, stroke: '#e5392d', 'stroke-width': 3.5, fill: 'none' })); }
    for (let v = 0; v <= max + 1e-6; v += step / 2) { const a = ang(v), major = Math.abs(v / step - Math.round(v / step)) < 1e-6, r0 = r - (major ? 9 : 5); g.appendChild(el('line', { x1: cx + Math.cos(a) * r0, y1: cy + Math.sin(a) * r0, x2: cx + Math.cos(a) * r, y2: cy + Math.sin(a) * r, stroke: major ? '#ece7da' : '#8d897e', 'stroke-width': major ? 1.6 : 1 })); if (major) g.appendChild(el('text', { x: cx + Math.cos(a) * (r - 18), y: cy + Math.sin(a) * (r - 18) + 0.5, class: 'num' }, label(v))); }
    g.appendChild(el('text', { x: cx, y: cy - r * 0.34, class: 'unit' }, unit));
    const needle = el('g'); needle.appendChild(el('path', { d: `M ${-r * 0.16} 0 L ${r - 6} -1 L ${r - 6} 1 Z`, fill: '#ffb000' })); needle.appendChild(el('circle', { r: 5.5, fill: '#17191d', stroke: '#3a3f47' })); g.appendChild(needle);
    return (v) => needle.setAttribute('transform', `translate(${cx} ${cy}) rotate(${A0 + (A1 - A0) * clamp(v, 0, max * 1.02) / max})`);
  };
  const speed = dial(72, 80, 58, 120, 20, (v) => v, 'MPH'), revs = dial(246, 80, 58, 7, 1, (v) => v, 'RPM x1000', 6.2);
  svg.appendChild(el('rect', { x: 139, y: 58, width: 40, height: 44, rx: 3, fill: 'rgba(8,9,11,0.78)', stroke: '#2b3038' }));
  const gear = el('text', { x: 159, y: 91, class: 'gear' }, 'N'); svg.appendChild(gear);
  let lastGear = '';
  return {
    // speed, revs and gear: indicators, lamps and the handbrake are seen and heard on the car itself
    set(mph, rpm, g) {
      speed(Math.abs(mph)); revs(rpm / 1000);
      const gs = g === -1 ? 'R' : g === 0 ? 'N' : String(g); if (gs !== lastGear) { gear.textContent = gs; lastGear = gs; }
    },
    show(on) { svg.style.display = on ? '' : 'none'; },
  };
}

let toastT = 0;
export function toast(msg, ms = 1700) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms); }

// Segmented controls anywhere on the page: <div class="seg" data-set="key"> with <button data-v="n">.
export function wireSegs(state, set) {
  const sync = () => document.querySelectorAll('.seg[data-set]').forEach((seg) => seg.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.v) === Number(state[seg.dataset.set])))));
  document.querySelectorAll('.seg[data-set] button').forEach((b) => b.addEventListener('click', () => { set(b.parentElement.dataset.set, Number(b.dataset.v)); sync(); }));
  sync(); return sync;
}

// ---- menu and settings. cb: { drive, demo, set(key, value), fullscreen, bench, tune, runDrives(ids), lastResults }
export function buildMenu(state, cb) {
  const menu = $('#menu'), sheets = ['drives', 'settings', 'controls', 'how'];
  const show = (name) => { $('#home').hidden = !!name; for (const s of sheets) $('#sheet-' + s).hidden = s !== name; if (name && cb.sheet) cb.sheet(name); };
  menu.querySelectorAll('[data-sheet]').forEach((b) => b.addEventListener('click', () => show(b.dataset.sheet)));
  menu.querySelectorAll('[data-home]').forEach((b) => b.addEventListener('click', () => show(null)));
  $('#b-drive').addEventListener('click', () => cb.drive()); $('#b-demo').addEventListener('click', () => cb.demo());
  $('#b-full').addEventListener('click', () => cb.fullscreen()); $('#b-bench').addEventListener('click', () => cb.bench());
  $('#b-tune').addEventListener('click', () => cb.tune()); $('#b-chase').addEventListener('click', () => cb.chase());
  // the drives, one button each
  const list = $('#drive-list');
  for (const d of DRIVES) {
    const b = h('button', 'btn drvbtn'); b.id = 'b-' + d.id; b.appendChild(h('b', null, d.id + '  ' + d.name)); b.appendChild(h('small', null, d.what));
    b.addEventListener('click', () => cb.runDrives([d.id])); list.appendChild(b);
  }
  $('#b-runall').addEventListener('click', () => cb.runDrives(DRIVES.map((d) => d.id)));
  $('#b-lastres').addEventListener('click', () => cb.lastResults());
  const sync = wireSegs(state, cb.set);
  for (const k of ['vol', 'volE', 'volT', 'volW']) { const e = $('#' + k); e.addEventListener('input', () => cb.set(k, Number(e.value) / 100)); e.value = Math.round(state[k] * 100); }
  if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches && !window.matchMedia('(any-pointer: fine)').matches) $('#touchnote').hidden = false;
  return { open(on, sheet) { menu.hidden = !on; if (on) { show(sheet || null); sync(); } }, show, sync, get isOpen() { return !menu.hidden; } };
}

// ---- tuning panel: every setting as a slider and a number box, grouped, with telemetry alongside.
// onChange(key or null) is called after any change; values act at once.
export function buildTuning(params, onChange) {
  const body = $('#tune-body'), defs = defaultParams(), rows = {};
  const fmt = (p, v) => { const d = Math.max(0, Math.ceil(-Math.log10(p.st) - 1e-9)); return String(Number(v.toFixed(Math.min(6, d + 1)))); };
  for (const gname of GROUPS) {
    const d = document.createElement('details'); if (gname === 'Chassis' || gname === 'Tyres' || gname === 'Steering' || gname === 'Camera') d.open = true;
    const s = document.createElement('summary'); s.textContent = gname === 'Engine torque' ? 'Engine torque curve (full throttle)' : gname; d.appendChild(s);
    for (const p of PARAM_DEFS.filter((q) => q.g === gname)) {
      const row = h('div', 'prm'); row.title = 'Nearest in Unreal: ' + p.ue;
      const lab = h('label', null, p.l); lab.htmlFor = 'p-' + p.k;
      const rng = document.createElement('input'); rng.type = 'range'; rng.id = 'r-' + p.k; rng.min = p.min; rng.max = p.max; rng.step = p.st; rng.setAttribute('aria-label', p.l);
      const num = document.createElement('input'); num.type = 'number'; num.id = 'p-' + p.k; num.min = p.min; num.max = p.max; num.step = p.st;
      const unit = h('span', null, p.u);
      const show = () => { const v = params[p.k]; rng.value = v; if (document.activeElement !== num) num.value = fmt(p, v); num.classList.toggle('changed', v !== defs[p.k]); };
      const put = (v, from) => { if (!isFinite(v)) return; v = clamp(v, p.min, p.max); if (v === params[p.k]) { if (from !== num) show(); return; } params[p.k] = v; rng.value = v; if (from !== num) num.value = fmt(p, v); num.classList.toggle('changed', v !== defs[p.k]); onChange(p.k); };
      rng.addEventListener('input', () => put(Number(rng.value), rng));
      rng.addEventListener('pointerup', () => rng.blur());                    // hand the keys back to the car after a drag
      num.addEventListener('input', () => { if (num.value !== '' && num.value !== '-') put(Number(num.value), num); });
      num.addEventListener('change', () => show());
      num.addEventListener('keydown', (e) => { if (e.key === 'Enter') num.blur(); });   // Enter hands the keys back to the car
      row.append(lab, rng, num, unit); d.appendChild(row); rows[p.k] = show; show();
    }
    body.appendChild(d);
  }
  const refresh = () => { for (const k in rows) rows[k](); };
  return { open(on) { $('#tune').hidden = !on; $('#tele').hidden = !on; document.body.classList.toggle('tuning', on); }, get isOpen() { return !$('#tune').hidden; }, refresh, msg(t) { $('#tune-msg').textContent = t; } };
}

const WN = ['FL', 'FR', 'RL', 'RR'];
export function telemetry(car, perf) {
  const f = (v, n = 1) => (v >= 0 ? ' ' : '') + v.toFixed(n);
  let t = '<table><tr><th></th><th>slip angle</th><th>slip ratio</th><th>load N</th><th>grip</th><th></th></tr>';
  for (let i = 0; i < 4; i++) { const W = car.wheels[i], use = clamp(W.rho, 0, 2); t += `<tr><td>${WN[i]}</td><td class="${Math.abs(W.slipAngle * RAD) > car.p.peakSlipAngle ? 'hot' : ''}">${f(W.slipAngle * RAD)}°</td><td class="${Math.abs(W.slipRatio) > car.p.peakSlipRatio ? 'hot' : ''}">${f(W.slipRatio, 2)}</td><td>${W.Fz.toFixed(0)}</td><td>${W.onGround ? W.grip.toFixed(2) : 'air'}</td><td><span class="bar" style="width:${Math.round(use * 22)}px;${use > 1 ? 'background:#e5392d' : ''}"></span></td></tr>`; }
  t += '</table><table style="margin-top:6px">';
  const rows = [['speed', (car.speed * MPH).toFixed(1) + ' mph'], ['engine', car.rpm.toFixed(0) + ' rpm, gear ' + (car.gearSel === -1 ? 'R' : car.gearSel === 0 ? 'N' : car.gearSel)], ['steer (road wheels)', f(car.steer * RAD) + '°'], ['lateral / long', f(car.accLat / G, 2) + ' g /' + f(car.accLong / G, 2) + ' g'], ['yaw rate', f(car.yawRate * RAD) + ' °/s'], ['body slip', f(car.bodySlip * RAD) + '°'], ['frame', perf.ms.toFixed(1) + ' ms (' + perf.fps.toFixed(0) + ' fps)'], ['of which', 'script ' + perf.js.toFixed(1) + ' ms (physics ' + perf.sim.toFixed(2) + '), draw ' + perf.gpu.toFixed(1) + ' ms'], ['draw', perf.calls + ' calls, ' + (perf.tris / 1000).toFixed(0) + 'k tris, scale ' + perf.scale.toFixed(2)]];
  for (const r of rows) t += `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`;
  $('#tele').innerHTML = t + '</table>';
}

// ---- live readout while a scripted drive runs: its name, its stage and the live numbers
export function driveReadout() {
  const box = $('#drv'), name = $('#drv-name'), stage = $('#drv-stage'), live = $('#drv-live');
  const f = (v, n, w) => ((v >= 0 ? '+' : '') + v.toFixed(n)).padStart(w);
  let lastName = '', lastStage = '';
  return {
    show(on) { box.hidden = !on; },
    // S: the Session; s: the latest state row; pos: "drive 3 of 8" text or ''
    set(S, s, pos) {
      const nm = S.label + (S.runName && S.runName !== (S.drive && S.drive.id) ? '   run ' + S.runName : '') + (pos ? '   (' + pos + ')' : '');
      if (nm !== lastName) { name.textContent = nm; lastName = nm; }
      const st = 'Stage: ' + (s.phase || ''); if (st !== lastStage) { stage.textContent = st; lastStage = st; }
      live.textContent =
        `t ${s.t.toFixed(2).padStart(7)} s    speed ${(s.speed * MPH).toFixed(1).padStart(5)} mph\n` +
        `x ${s.x.toFixed(1).padStart(7)} m    y ${s.y.toFixed(1).padStart(7)} m    heading ${f(s.heading * RAD, 1, 7)}°\n` +
        `steer ${f(s.steer, 3, 6)}   throttle ${s.throttle.toFixed(2)}   brake ${s.brake.toFixed(2)}\n` +
        `handbrake ${s.handbrake ? 'on ' : 'off'}    yaw rate ${f(s.yaw_rate, 3, 6)} rad/s\n` +
        `lateral ${f(s.lat_g, 2, 5)} g    forward ${f(s.long_g, 2, 5)} g\n` +
        `roll ${f(s.roll_deg, 1, 5)}°    pitch ${f(s.pitch_deg, 1, 5)}°    front load ${(s.front_load_share * 100).toFixed(0).padStart(2)} %\n` +
        `camera ${s.cam_dist.toFixed(1).padStart(4)} m back, ${s.cam_height.toFixed(1)} m up, ${s.cam_fov.toFixed(1)}° wide`;
    },
  };
}

// ---- results beside the target ranges: green inside, red outside
const fmtVal = (M, v) => (v == null ? 'no result' : typeof v === 'boolean' ? (v ? 'yes' : 'no') : v.toFixed(M.dec) + (M.unit ? ' ' + M.unit : ''));
const fmtRange = (M, t) => (t ? t[0] + ' to ' + t[1] + (M.unit ? ' ' + M.unit : '') : 'no target yet');
// Table of the metrics that belong to the given drives, checked against one target set. ref: a second set shown
// beside it for reference only. Returns { node, inside, outside, refInside, refOutside }.
export function resultsTable(metrics, set, ids, ref) {
  const tb = h('table', 'res'), head = h('tr'); for (const t of ['Measured', 'Result', 'Target (' + set + ')', ''].concat(ref ? ['For reference: ' + ref + ' set'] : [])) head.appendChild(h('th', null, t)); tb.appendChild(head);
  let inside = 0, outside = 0, refInside = 0, refOutside = 0;
  for (const d of DRIVES) {
    if (ids && !ids.includes(d.id)) continue;
    const g = h('tr', 'grp'), gc = h('td', null, d.id + '  ' + d.name); gc.colSpan = ref ? 5 : 4; g.appendChild(gc); tb.appendChild(g);
    for (const M of METRICS) {
      if (M.drive !== d.id) continue;
      const v = metrics[M.key], st = checkTarget(set, M.key, v), tr = h('tr', st);
      if (st === 'in') inside++; else if (st === 'out') outside++;
      tr.appendChild(h('td', null, M.label)); tr.appendChild(h('td', 'v', fmtVal(M, v))); tr.appendChild(h('td', 't', fmtRange(M, targetRange(set, M.key))));
      tr.appendChild(h('td', 's', st === 'in' ? 'inside' : st === 'out' ? 'outside' : ''));
      if (ref) { const rs = checkTarget(ref, M.key, v), rt = targetRange(ref, M.key); if (rs === 'in') refInside++; else if (rs === 'out') refOutside++; tr.appendChild(h('td', 'r ' + rs, rt ? fmtRange(M, rt) + (rs === 'in' ? ', inside' : rs === 'out' ? ', outside' : '') : '')); }
      tb.appendChild(tr);
    }
  }
  return { node: tb, inside, outside, refInside, refOutside };
}

// ---- notes: the dated round three note's numbers and the list of files stored beside the page.
// pub: what the build put into the page from round3/published.json (results, digest, files and the measured lines).
export function buildNotes(pub, openFile) {
  const box = $('#r3-targets'); box.textContent = '';
  if (pub && pub.results) {
    const m = pub.results.metrics, set = pub.results.target_set, ref = pub.reference_set && pub.reference_set !== set ? pub.reference_set : null, T = resultsTable(m, set, null, ref);
    const p = h('p');
    p.appendChild(h('span', 'count ' + (T.outside ? 'out' : 'in'), T.outside ? `${T.inside} of ${T.inside + T.outside} targets of the ${set} set are met.` : `All ${T.inside} targets of the ${set} set are met.`));
    p.appendChild(document.createTextNode((T.outside ? ' Not met, with the numbers: ' + METRICS.filter((M) => checkTarget(set, M.key, m[M.key]) === 'out').map((M) => M.label + ' ' + fmtVal(M, m[M.key]) + ' against ' + fmtRange(M, targetRange(set, M.key))).join('; ') + '.' : ' None is outside its range.') + (ref ? ` The same car against the ${ref} set, for reference only: ${T.refInside} inside, ${T.refOutside} outside.` : '') + ' The numbers of the published run, with the default settings and the mild driver aids:'));
    box.appendChild(p);
    const wrap = h('div', 'scrolly'); wrap.appendChild(T.node); box.appendChild(wrap);
    for (const k of ['noaids', 'edges', 'slalom', 'entry']) if (pub[k]) box.appendChild(h('p', 'note', pub[k]));
    box.appendChild(h('p', 'note', 'Slalom, slide onset, wet distances in metres and the widening of the field of view have no target: they are measured and exported, and nothing is tuned toward them. Telemetry digest of the published run: ' + pub.digest + '. A run with the default settings should show the same digest.'));
  } else box.appendChild(h('p', 'note', 'This build carries no published run. Open Test drives and press Run all.'));
  // measured lines of part B (enter and exit times, traffic counts, the chase), where the build has them
  const pb = $('#r3-partb'); if (pb) { pb.textContent = ''; for (const line of (pub && pub.partb) || []) pb.appendChild(h('li', null, line)); pb.hidden = !pb.childNodes.length; const hd = $('#r3-partb-h'); if (hd) hd.hidden = pb.hidden; }
  const files = $('#r3-files'); files.textContent = '';
  for (const f of (pub && pub.files) || []) { const b = h('button', null, f); b.addEventListener('click', () => openFile(f)); files.appendChild(b); }
  if (!pub || !pub.files || !pub.files.length) files.appendChild(h('p', 'note', 'No files are listed in this build.'));
}
export { TARGET_SETS };
