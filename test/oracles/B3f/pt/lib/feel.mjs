// Feel in numbers inside the tester (his brief of 17 Dec, part 1 (1) and (2)). The measures are
// tools/lane/gate/feel_numbers.py's, ported line for line (speeds from positions step to step, never from a speed
// variable; the same start, stop, turn, camera, cab and fist measures), run here through the game's test door on the
// stage 1 build, where feel_numbers.py's prototype hooks no longer fit (its page reads gave the camera 3,245 m away).
// Each number is put beside its band and the band's standing:
//   measured         our own measurement of the reference games from footage (--refs FILE): outside is a fault;
//   estimate         the driving and melee sheets' bands (feel_numbers.py REFS, read from that file, one home): listed;
//   no reference yet no band anywhere: listed.
// The probe (probe.js feelSample) records one sample a logic step while a drill records.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

export const DT = 1 / 60;
const TOL = DT / 2; // feel_numbers.py: within half a frame of a band's edge counts as inside (bands in seconds)
const PI = Math.PI;
const wrap = (a) => ((((a + PI) % (2 * PI)) + 2 * PI) % (2 * PI)) - PI;
const hyp = Math.hypot;

// ---------- the bands ----------
// feel_numbers.py's REFS, read from its own text (one home for the sheets' bands): "id": (lo, hi, "unit", "source", "sure"),
export function sheetBands(src) {
  const f = join(src, 'tools', 'lane', 'gate', 'feel_numbers.py');
  const out = {};
  if (!existsSync(f)) return out;
  const txt = readFileSync(f, 'utf8');
  const a = txt.indexOf('REFS = {'), b = txt.indexOf('\n}', a);
  if (a < 0 || b < 0) return out;
  const re = /"([A-Za-z0-9_]+)":\s*\(\s*([-0-9.]+)\s*,\s*([-0-9.]+)\s*,\s*"([^"]*)"\s*,\s*"([^"]*)"\s*,\s*"([^"]*)"\s*\)/g;
  for (const m of txt.slice(a, b).matchAll(re)) out[m[1]] = { lo: +m[2], hi: +m[3], unit: m[4], source: m[5], note: m[6], standing: 'estimate' };
  return out;
}
// our own bands (feel_numbers.py's --refs format: {"id": [lo, hi] | [lo, hi, unit] | [lo, hi, unit, source, sure]});
// a band whose sure field says estimate stays an estimate, every other is a measured band
export function refsBands(file) {
  const out = {};
  if (!file || !existsSync(file)) return out;
  const j = JSON.parse(readFileSync(file, 'utf8'));
  for (const [k, v] of Object.entries(j)) {
    if (!Array.isArray(v) || v.length < 2) continue;
    const sure = v.length > 4 ? String(v[4]) : 'our measurement';
    out[k] = { lo: +v[0], hi: +v[1], unit: v[2] || (k.endsWith('_s') ? 's' : ''), source: v[3] || 'our measurement of the reference games', note: sure, standing: /estimate|guess|unverified/i.test(sure) ? 'estimate' : 'measured' };
  }
  return out;
}
// the tester's own estimate bands, for what no sheet gives (each says where it comes from)
const OWN = {
  // proportional pedals as in GTA (his brief of 17 Dec: "half R2 is about half throttle, as in GTA"): the share of
  // full throttle's pull at a part-pressed trigger, a band round the press itself
  A_thr_share_25: { lo: 0.1, hi: 0.4, unit: 'share', source: 'his brief of 17 Dec: R2 proportional, as in GTA (a quarter press about a quarter of the pull)', note: 'estimate from the brief', standing: 'estimate' },
  A_thr_share_50: { lo: 0.35, hi: 0.65, unit: 'share', source: 'his brief of 17 Dec: half R2 about half throttle, as in GTA', note: 'estimate from the brief', standing: 'estimate' },
  A_thr_share_75: { lo: 0.6, hi: 0.9, unit: 'share', source: 'his brief of 17 Dec: R2 proportional, as in GTA', note: 'estimate from the brief', standing: 'estimate' },
  A_brk_share_25: { lo: 0.1, hi: 0.4, unit: 'share', source: 'his brief of 17 Dec: L2 proportional, as in GTA', note: 'estimate from the brief', standing: 'estimate' },
  A_brk_share_50: { lo: 0.35, hi: 0.65, unit: 'share', source: 'his brief of 17 Dec: half L2 about half braking, as in GTA', note: 'estimate from the brief', standing: 'estimate' },
  A_brk_share_75: { lo: 0.6, hi: 0.9, unit: 'share', source: 'his brief of 17 Dec: L2 proportional, as in GTA', note: 'estimate from the brief', standing: 'estimate' },
};
export function allBands(src, refsFile) { return Object.assign({}, OWN, sheetBands(src), refsBands(refsFile)); }

export function judge(id, value, bands) {
  const b = bands[id];
  const row = { id, value: value == null || !Number.isFinite(value) ? null : Math.round(value * 1000) / 1000 };
  if (row.value == null) return Object.assign(row, { verdict: 'not measured', standing: b ? b.standing : 'no reference yet' });
  if (!b) return Object.assign(row, { verdict: 'no reference yet', standing: 'no reference yet' });
  const tol = b.unit === 's' ? TOL : 1e-9;
  const inside = b.lo - tol <= row.value && row.value <= b.hi + tol;
  return Object.assign(row, { band: [b.lo, b.hi], unit: b.unit, source: b.source, note: b.note, standing: b.standing, verdict: inside ? 'inside' : 'outside' });
}

// ---------- the pure measures (feel_numbers.py, ported) ----------
export function speeds(xs, zs, dt = DT) { const v = []; for (let i = 1; i < xs.length; i++) v.push(hyp(xs[i] - xs[i - 1], zs[i] - zs[i - 1]) / dt); return [v.length ? v[0] : 0, ...v]; }
export function steady(vals, frac = 0.25) { const t = vals.slice(-Math.max(1, Math.floor(vals.length * frac))).filter((x) => x != null && Number.isFinite(x)).sort((a, b) => a - b); return t.length ? t[Math.floor(t.length / 2)] : null; }
export function timeToReach(vals, start, target, frac = 0.9, dt = DT) { for (let i = start; i < vals.length; i++) if (vals[i] >= frac * target) return (i - start + 1) * dt; return null; }
export function timeToFall(vals, start, below, dt = DT) { for (let i = start; i < vals.length; i++) if (Math.abs(vals[i]) <= below) return (i - start + 1) * dt; return null; }
const heading = (xs, zs, i) => Math.atan2(xs[i] - xs[i - 1], zs[i] - zs[i - 1]);
export function turnTime(xs, zs, start, top, dir0, withinDeg = 20, frac = 0.9, dt = DT) {
  const v = speeds(xs, zs, dt), want = wrap(dir0 + PI);
  for (let i = Math.max(1, start); i < xs.length; i++) if (v[i] >= frac * top && Math.abs(wrap(heading(xs, zs, i) - want)) <= (withinDeg * PI) / 180) return (i - start + 1) * dt;
  return null;
}
export function lagSeconds(dMoving, dRest, speed) { if (!speed || speed < 0.2 || dMoving == null || dRest == null) return null; return Math.max(0, (dMoving - dRest) / speed); }
export function hfov(vfovDeg, aspect) { return (2 * Math.atan(Math.tan((vfovDeg * PI) / 360) * aspect) * 180) / PI; }
export function runsOf(flags, start = 0) { let i = -1; for (let k = start; k < flags.length; k++) if (flags[k]) { i = k; break; } if (i < 0) return [null, 0]; let n = 0; while (i + n < flags.length && flags[i + n]) n++; return [i, n]; }
export function strikeFromFrames(fr, press) {
  const st = fr.map((f) => f.st), hurt = fr.map((f) => f.foeHurt || 0);
  let start = null, contact = null;
  for (let i = press; i < fr.length; i++) if (st[i] !== 'idle' && st[i] !== 'block' && st[i] != null) { start = i; break; }
  for (let i = press + 1; i < fr.length; i++) if (hurt[i] > hurt[i - 1] + 1e-9) { contact = i; break; }
  const out = { pressToStart: start == null ? null : (start - press + 1) * DT, startToContact: null, hitstop: null, recover: null, react: null };
  if (start == null || contact == null) return out;
  out.startToContact = (contact - start) * DT;
  const [, nstop] = runsOf(fr.map((f) => f.stop > 1e-9), contact);
  out.hitstop = nstop * DT;
  let back = null; for (let i = contact + 1; i < fr.length; i++) if (st[i] === 'idle' || st[i] === 'block') { back = i; break; }
  if (back != null) out.recover = (back - contact) * DT - nstop * DT;
  const [i0, nre] = runsOf(fr.map((f) => f.foeSt === 'stagger'), contact);
  if (i0 != null && i0 - contact <= 2) out.react = nre * DT;
  return out;
}

// ---------- recording through the probe ----------
const rec = {
  start: (s) => s.page.evaluate(() => window.__pt.feelStart()),
  take: (s) => s.page.evaluate(() => window.__pt.feelTake()),
  stop: (s) => s.page.evaluate(() => window.__pt.feelStop()),
};
const yawRates = (fr, key) => fr.map((f, i) => (i ? wrap(f[key] - fr[i - 1][key]) / DT : 0));

// ---------- the drills ----------
// What every lab's feel scripts share: s.feel = { rows, notes, drills } is filled; add() judges a number.
function sheet(s, bands) {
  if (!s.feel) s.feel = { rows: [], notes: [], drills: [] };
  return {
    add(id, value, drill, extra = {}) { const r = Object.assign(judge(id, value, bands), { drill }, extra); s.feel.rows.push(r); return r; },
    note(t) { s.feel.notes.push(t); },
    drill(name, steps, frames, rec = null) { s.feel.drills.push({ drill: name, steps, frames: Array.isArray(frames) ? frames.length : frames }); if (rec) (s.feel.recs = s.feel.recs || {})[name] = rec; },
  };
}

// on foot: walk, run, stop, the 180-degree turn, the camera (W1 to W8), as feel_numbers.py's on_foot, by the keys
async function onFoot(s, F, { reset }) {
  const go = async (fn) => { await s.releaseAll(); if (reset) await reset(); await s.ticks(30); return fn(); };
  // walk: still 0.5 s, hold W 3 s, let go 1.5 s
  let fr = await go(async () => { await rec.start(s); await s.ticks(30); await s.key('KeyW', 'down'); await s.ticks(180); await s.key('KeyW', 'up'); await s.ticks(90); return rec.stop(s); });
  F.drill('walk', 'still 0.5 s, hold W 3 s, let go 1.5 s', fr.length, fr);
  let xs = fr.map((f) => f.tx), zs = fr.map((f) => f.tz), v = speeds(xs, zs);
  const p0 = 30, r0 = 210;
  const vw = steady(v.slice(p0, r0));
  F.add('W4_walk_mps', vw, 'walk');
  F.add('W1_walk_s', vw ? timeToReach(v, p0, vw) : null, 'walk');
  F.add('W2_walk_stop_s', vw ? timeToFall(v, r0, 0.05) : null, 'walk');
  const rest = fr.slice(0, p0), walk = fr.slice(p0, r0);
  const dRest = steady(rest.map((f) => hyp(f.camx - f.tx, f.camz - f.tz)));
  const dWalk = steady(walk.map((f) => hyp(f.camx - f.tx, f.camz - f.tz)));
  F.add('W5_cam_flat_m', dRest, 'walk');
  F.add('W5_cam_straight_m', steady(rest.map((f) => hyp(f.camx - f.lookx, f.camy - (f.foot || 0) - (f.looky || 0), f.camz - f.lookz))), 'walk');
  F.add('W6_cam_up_m', steady(rest.map((f) => (f.camy != null && f.foot != null ? f.camy - f.foot : null))), 'walk');
  F.add('W7_cam_follow_tau_walk_s', lagSeconds(dWalk, dRest, vw), 'walk');
  F.add('W8_hfov_walk_deg', fr.length ? hfov(fr[fr.length - 1].vfov, fr[fr.length - 1].aspect) : null, 'walk');
  // run: still 0.5 s, hold Shift and W 4 s, let go of W 1.5 s
  fr = await go(async () => { await rec.start(s); await s.ticks(30); await s.key('ShiftLeft', 'down'); await s.key('KeyW', 'down'); await s.ticks(240); await s.key('KeyW', 'up'); await s.ticks(90); await s.key('ShiftLeft', 'up'); return rec.stop(s); });
  F.drill('run', 'still 0.5 s, hold Shift and W 4 s, let go of W 1.5 s', fr.length, fr);
  xs = fr.map((f) => f.tx); zs = fr.map((f) => f.tz); v = speeds(xs, zs);
  const q0 = 30, q1 = 270;
  let vr = steady(v.slice(q0, q1));
  if (!fr.slice(q0, q1).some((f) => f.run)) { F.note('run: Shift and W held 4 s and he never ran'); vr = null; }
  F.add('W4_run_mps', vr, 'run');
  F.add('W1_run_s', vr ? timeToReach(v, q0, vr) : null, 'run');
  F.add('W2_run_stop_s', vr ? timeToFall(v, q1, 0.05) : null, 'run');
  const dRun = steady(fr.slice(q0, q1).map((f) => hyp(f.camx - f.tx, f.camz - f.tz)));
  F.add('W7_cam_follow_tau_run_s', lagSeconds(dRun, dRest, vr), 'run');
  F.add('W8_hfov_run_deg', fr[q1 - 1] ? hfov(fr[q1 - 1].vfov, fr[q1 - 1].aspect) : null, 'run');
  // the 180-degree turn while running: Shift and W 1.5 s, then S instead of W 2.5 s
  fr = await go(async () => { await rec.start(s); await s.key('ShiftLeft', 'down'); await s.key('KeyW', 'down'); await s.ticks(90); await s.key('KeyW', 'up'); await s.key('KeyS', 'down'); await s.ticks(150); await s.releaseAll(); return rec.stop(s); });
  F.drill('turn', 'hold Shift and W 1.5 s, then S instead of W (between the same two steps) 2.5 s', fr.length, fr);
  xs = fr.map((f) => f.tx); zs = fr.map((f) => f.tz);
  const top = vr || steady(speeds(xs, zs).slice(0, 90));
  const dir0 = heading(xs, zs, 89);
  F.add('W3_turn180_s', top ? turnTime(xs, zs, 90, top, dir0) : null, 'turn');
  const want = wrap(dir0 + PI);
  let face = null; for (let i = 90; i < fr.length; i++) if (Math.abs(wrap(fr[i].tang - want)) <= (20 * PI) / 180) { face = i; break; }
  F.add('W3_face180_s', face == null ? null : (face - 90 + 1) * DT, 'turn');
  await s.releaseAll();
}

// the pad's analog: walking speed at stick tilts, the camera's turn rate at right-stick tilts (on foot)
async function footAnalog(s, F, { reset }) {
  const all = {}; const keep = (k, a, fr) => { (all[k] = all[k] || []).push(...fr.map((f) => Object.assign({ at: a }, f))); };
  const tilts = [0.25, 0.5, 0.75, 1];
  const walk = {};
  for (const a of tilts) {
    await s.releaseAll(); if (reset) await reset(); await s.ticks(20);
    await rec.start(s); await s.stick('L', 0, a); await s.ticks(150); await s.stick('L', 0, 0); const fr = await rec.stop(s); keep('walk', a, fr);
    walk[a] = steady(speeds(fr.map((f) => f.tx), fr.map((f) => f.tz)).slice(60));
    F.add(`A_walk_${a * 100}_mps`, walk[a], 'walk by stick', { input: `left stick pushed ${a * 100}% forward 2.5 s` });
  }
  for (const a of tilts.slice(0, 3)) F.add(`A_walk_share_${a * 100}`, walk[1] ? walk[a] / walk[1] : null, 'walk by stick', { input: `speed at ${a * 100}% stick over speed at full stick` });
  F.drill('walk by stick', 'left stick forward at 25, 50, 75 and 100% of its travel, 2.5 s each (speed over the last 1.5 s)', 600, all.walk);
  const turn = {};
  for (const a of tilts) {
    await s.releaseAll(); await s.ticks(20);
    await rec.start(s); await s.stick('R', a, 0); await s.ticks(60); await s.stick('R', 0, 0); const fr = await rec.stop(s); keep('turn', a, fr);
    turn[a] = Math.abs(steady(yawRates(fr, 'yaw').slice(20)) * 180 / PI);
    F.add(`A_camturn_${a * 100}_dps`, turn[a], 'camera by stick', { input: `right stick ${a * 100}% to the right 1 s` });
  }
  for (const a of tilts.slice(0, 3)) F.add(`A_camturn_share_${a * 100}`, turn[1] ? turn[a] / turn[1] : null, 'camera by stick', { input: `turn rate at ${a * 100}% over full stick` });
  F.drill('camera by stick', 'right stick at 25, 50, 75 and 100% to the right, 1 s each (rate over the last two thirds)', 240, all.turn);
  await s.releaseAll();
}

// fists: one still man 1.0 m in front; J a jab, U a heavy blow (feel_numbers.py's fists)
async function fists(s, F, { reset }) {
  for (const [kind, key] of [['jab', 'KeyJ'], ['heavy', 'KeyU']]) {
    await s.releaseAll(); if (reset) await reset(); await s.ticks(30);
    const set = await s.page.evaluate(() => {
      const L = window.LEDGER, G = L.G, t = G.tom, F = L.F;
      if (!L.fight || !L.fight.setOn) return { error: 'the game exposes no fight' };
      const men = (G.crowd || []).filter((p) => !p.gone && !p.dead && !p.inCar && p.def && p.def.sex !== 'f' && (p.def.age || 30) < 60);
      if (!men.length) return { error: 'no man in the crowd' };
      const P = men[0]; P.space = 'street'; P.x = t.x + Math.sin(t.ang); P.z = t.z + Math.cos(t.ang); P.hurt = 0; P.down = false; P.def.nerve = 0.95;
      L.fight.setOn([P]); F.rung = Math.max(F.rung, (L.rules.ladder && L.rules.ladder.strikeRung) || 5); F.tele = []; F.stam = 1; for (const f of F.foes || []) f.st = 'still';
      window.__pt.keepStill = true;
      return { man: P.def.name || P.id };
    });
    if (set.error) { F.note(`fists ${kind}: ${set.error}: not measured`); for (const id of [`C1_${kind}_s`, `C2_${kind}_contact_s`, `C2_${kind}_recover_s`, `C3_${kind}_stop_s`, `C4_${kind}_react_s`]) F.add(id, null, 'fists-' + kind); continue; }
    await rec.start(s); await s.ticks(60); await s.tap(key); await s.ticks(150); const fr = await rec.stop(s);
    await s.page.evaluate(() => { window.__pt.keepStill = false; const L = window.LEDGER; L.F.tele = null; if (L.F.on) L.fight.end(); });
    F.drill('fists-' + kind, `test setup: a new week's street (Frank as it starts him, carrying what it gives him); one man of the crowd put 1.0 m in front of him, made to stand still, the fight set on at the striking rung; 1 s still, tap ${key.slice(3)}, 2.5 s`, fr.length);
    let m = strikeFromFrames(fr, 60);
    // the game steps its fight only outside the labs (main.js returns before fightStep in a lab): a blow that
    // starts and never moves on is not measured, never read as a time
    const moved = new Set(fr.slice(60).map((f) => f.st)).size > 1 || fr.slice(60).some((f) => (f.foeHurt || 0) > 0);
    if (!moved) { m = { pressToStart: null, startToContact: null, hitstop: null, recover: null, react: null }; F.note(`fists ${kind}: the blow started (${fr[fr.length - 1].st}) and never moved on in 2.5 s: the fight is not stepped in a lab (B4 brings the fight's own lab), so C1 to C4 are not measured`); }
    F.add(`C1_${kind}_s`, m.pressToStart, 'fists-' + kind);
    F.add(`C2_${kind}_contact_s`, m.startToContact, 'fists-' + kind);
    F.add(`C2_${kind}_recover_s`, m.recover, 'fists-' + kind);
    F.add(`C3_${kind}_stop_s`, m.hitstop, 'fists-' + kind);
    F.add(`C4_${kind}_react_s`, m.react, 'fists-' + kind);
    if (kind === 'heavy') {
      const inside = fr.filter((f) => f.fight);
      F.add('C10_cam_m', inside.length ? steady(inside.map((f) => hyp(f.camx - f.tx, f.camz - f.tz))) : null, 'fists-heavy');
      F.add('C10_foe_in_frame', inside.length ? inside.filter((f) => f.inFrame).length / inside.length : null, 'fists-heavy');
      F.add('C10_feet_in_frame', inside.length ? inside.filter((f) => f.feetInFrame).length / inside.length : null, 'fists-heavy');
    }
  }
}

// the cab: steering response and self-centring (M5), the camera (M10), as feel_numbers.py's cab but driven: the
// speed is reached on the throttle and the turn made coasting (the stage 1 cab is the driving study's car; its speed
// cannot be held by writing it, as the prototype's could)
async function untilSpeed(s, v, { device = 'keyboard', maxS = 9, yMax = 112 } = {}) {
  if (device === 'pad') await s.padDown('PadRT'); else await s.key('KeyW', 'down');
  for (let t = 0; t < maxS * 10; t++) { await s.ticks(6); const st = await s.state(); if (Math.abs(st.car.v) >= v || st.car.y > yMax) break; }
  if (device === 'pad') await s.padUp('PadRT'); else await s.key('KeyW', 'up');
}
async function cab(s, F, { reset }) {
  // M5 by the keys (the sheet's test: D held 1 s at about 9 m/s, then let go)
  for (const how of ['keys', 'stick']) {
    await s.releaseAll(); await reset(); await s.ticks(30);
    await untilSpeed(s, 9.3);
    await rec.start(s); await s.ticks(30);
    if (how === 'keys') await s.key('KeyD', 'down'); else await s.stick('L', 1, 0);
    await s.ticks(60);
    if (how === 'keys') await s.key('KeyD', 'up'); else await s.stick('L', 0, 0);
    await s.ticks(90);
    const fr = await rec.stop(s);
    const sp = steady(speeds(fr.map((f) => f.cx), fr.map((f) => f.cz)).slice(0, 30), 1);
    F.drill(`cab-steer-${how}`, `test setup: Reset to the yard's start, the throttle held to about 9 m/s, then let go (coasting): 0.5 s straight, ${how === 'keys' ? 'hold D' : 'left stick full right'} 1 s, let go 1.5 s (speed at the turn ${sp == null ? '?' : sp.toFixed(1)} m/s)`, fr.length, fr);
    const yaw = yawRates(fr, 'cang');
    const peak = steady(yaw.slice(30, 90), 0.2);
    const id = how === 'keys' ? '' : '_stick';
    if (peak && Math.abs(peak) > 0.05) {
      const sg = peak > 0 ? 1 : -1;
      F.add(`M5_yaw63${id}_s`, timeToReach(yaw.map((y) => sg * y), 30, Math.abs(peak), 0.63), `cab-steer-${how}`);
      F.add(`M5_centre${id}_s`, timeToFall(yaw, 90, 0.05 * Math.abs(peak)), `cab-steer-${how}`);
    } else { F.add(`M5_yaw63${id}_s`, null, `cab-steer-${how}`); F.note(`cab: ${how === 'keys' ? 'holding D' : 'the stick full right'} at 9 m/s did not turn the cab`); }
  }
  // M10: still 2 s, then the throttle held to 30 mph (13.4 m/s) and on, straight
  await s.releaseAll(); await reset(); await s.ticks(30);
  const V = 13.41;
  await rec.start(s); await s.ticks(120);
  await s.key('KeyW', 'down');
  for (let t = 0; t < 120; t++) { await s.ticks(6); const st = await s.state(); if (st.car.y > 114) break; }
  await s.key('KeyW', 'up'); await s.key('KeyS', 'down'); await s.ticks(90); await s.key('KeyS', 'up');
  const fr = await rec.stop(s);
  const rest = fr.slice(0, 120), v = speeds(fr.map((f) => f.cx), fr.map((f) => f.cz));
  const fast = fr.filter((f, i) => i > 120 && v[i] >= 0.9 * V && v[i] <= 1.25 * V);
  F.drill('cab-camera', `Reset to the yard's start, still 2 s, then W held straight up the yard (80 m) and braked at its end; at speed means ${(0.9 * V).toFixed(1)} to ${(1.25 * V).toFixed(1)} m/s (${fast.length} steps there)`, fr.length);
  const d0 = steady(rest.map((f) => hyp(f.camx - f.cx, f.camz - f.cz)));
  const d9 = fast.length > 10 ? steady(fast.map((f) => hyp(f.camx - f.cx, f.camz - f.cz)), 1) : null;
  const vSeen = fast.length > 10 ? steady(fast.map((f) => fr.indexOf(f)).map((i) => v[i]), 1) : null;
  F.add('M10_behind_m', d0, 'cab-camera');
  F.add('M10_height_m', steady(rest.map((f) => f.camy)), 'cab-camera', { input: 'camera height over the yard (level at 0.01 m)' });
  F.add('M10_lag_s', lagSeconds(d9, d0, vSeen), 'cab-camera');
  F.add('M10_hfov0_deg', rest.length ? hfov(rest[rest.length - 1].vfov, rest[rest.length - 1].aspect) : null, 'cab-camera');
  F.add('M10_hfov30_deg', fast.length > 10 ? hfov(fast[fast.length - 1].vfov, fast[fast.length - 1].aspect) : null, 'cab-camera');
  if (fast.length <= 10) F.note('cab camera: the cab never held 30 mph long enough in the yard\'s 80 m: its numbers at speed not measured');
}

// the pad's analog in the cab: steering at stick tilts, throttle and brake at trigger travels
async function cabAnalog(s, F, { reset }) {
  const all = {}; const keep = (k, a, fr) => { (all[k] = all[k] || []).push(...fr.map((f) => Object.assign({ at: a }, f))); };
  const tilts = [0.25, 0.5, 0.75, 1];
  // steering: coasting from about 8 m/s, left stick right at the tilt 1 s
  const yaw = {};
  for (const a of tilts) {
    await s.releaseAll(); await reset(); await s.ticks(20);
    await untilSpeed(s, 8, { device: 'pad' });
    await rec.start(s); await s.stick('L', a, 0); await s.ticks(60); await s.stick('L', 0, 0); const fr = await rec.stop(s); keep('steer', a, fr);
    const yr = yawRates(fr, 'cang').slice(20);
    const sp = steady(speeds(fr.map((f) => f.cx), fr.map((f) => f.cz)).slice(20), 1);
    yaw[a] = Math.abs(steady(yr, 1)) * 180 / PI;
    F.add(`A_steer_${a * 100}_dps`, yaw[a], 'steer by stick', { input: `left stick ${a * 100}% right 1 s, coasting at about ${sp ? sp.toFixed(1) : '?'} m/s` });
  }
  for (const a of tilts.slice(0, 3)) F.add(`A_steer_share_${a * 100}`, yaw[1] ? yaw[a] / yaw[1] : null, 'steer by stick', { input: `turn rate at ${a * 100}% stick over full stick` });
  F.drill('steer by stick', 'Reset, R2 held to about 8 m/s, let go, then the left stick right at 25, 50, 75 and 100% for 1 s (rate over its last two thirds)', 240, all.steer);
  // throttle: from rest, R2 at the travel 2 s
  const pull = {};
  for (const a of tilts) {
    await s.releaseAll(); await reset(); await s.ticks(20);
    await rec.start(s); await s.padValue('PadRT', a); await s.ticks(120); await s.padUp('PadRT'); const fr = await rec.stop(s); keep('thr', a, fr);
    const xs = fr.map((f) => f.cx), zs = fr.map((f) => f.cz);
    const n = xs.length - 1;
    const v2 = n > 10 ? hyp(xs[n] - xs[n - 6], zs[n] - zs[n - 6]) / (6 * DT) : null;
    pull[a] = v2;
    F.add(`A_thr_${a * 100}_mps`, v2, 'throttle by R2', { input: `R2 pressed ${a * 100}% of its travel 2 s from rest: speed reached` });
  }
  for (const a of tilts.slice(0, 3)) F.add(`A_thr_share_${a * 100}`, pull[1] ? pull[a] / pull[1] : null, 'throttle by R2', { input: `speed after 2 s at ${a * 100}% R2 over full R2` });
  F.drill('throttle by R2', 'Reset, then R2 at 25, 50, 75 and 100% of its travel for 2 s from rest (the speed reached)', 480, all.thr);
  // brake: R2 full to about 12 m/s, let go, L2 at the travel 1 s
  const dec = {};
  for (const a of tilts) {
    await s.releaseAll(); await reset(); await s.ticks(20);
    await untilSpeed(s, 12, { device: 'pad' });
    await rec.start(s); await s.ticks(6); await s.padValue('PadLT', a); await s.ticks(60); await s.padUp('PadLT'); const fr = await rec.stop(s); keep('brk', a, fr);
    const v = speeds(fr.map((f) => f.cx), fr.map((f) => f.cz));
    const v0 = steady(v.slice(0, 6), 1), v1 = steady(v.slice(54, 66), 1);
    dec[a] = v0 != null && v1 != null ? (v0 - v1) / 1.0 : null;
    F.add(`A_brk_${a * 100}_mps2`, dec[a], 'brake by L2', { input: `L2 pressed ${a * 100}% 1 s from about ${v0 ? v0.toFixed(1) : '?'} m/s: speed lost a second` });
  }
  for (const a of tilts.slice(0, 3)) F.add(`A_brk_share_${a * 100}`, dec[1] ? dec[a] / dec[1] : null, 'brake by L2', { input: `braking at ${a * 100}% L2 over full L2` });
  F.drill('brake by L2', 'Reset, R2 full to about 12 m/s, let go, then L2 at 25, 50, 75 and 100% for 1 s (speed lost)', 480, all.brk);
  await s.releaseAll();
}

// ---------- the scripts each lab runs ----------
// Every lab measures in the Driving yard: 80 m of open hardstanding, so a run or the camera meets no wall (the
// walking lab's streets have none 45 m clear: from the Pace drill's start Frank runs into the quay's things after
// 14.5 m). The same numbers then stand in every lab's report. Each returns s.feel filled.
export function feelScripts({ lab, LABS, bands, enterYard, getOut, walkTo, walkDir, resetFn }) {
  const yardReset = (s) => async () => { await resetFn(s, 'pad', 'drive'); await s.ticks(20); };
  // on foot in the yard: out of the cab at its start, beside it, facing up the yard (80 m clear); no Reset (Reset
  // puts Frank back at the wheel), each drill goes on from where the last one stopped, turned up the yard again
  const yardFoot = async (s) => {
    await enterYard(s, 'pad');
    const r = await getOut(s, 'pad');
    if (!r.out) throw new Error('could not get out of the cab for the on-foot feel drills');
    await s.ticks(60);
    // before each drill: back to the lower yard if he is near its top, turned to face up it, the camera re-centred
    // behind him (R3, the game's re-centre), then still
    return async () => {
      const st = await s.state();
      if (st.tom.y > 75 || Math.abs(st.tom.x - 26) > 12) await walkTo(s, { x: 26, y: 48 }, { maxS: 25, within: 1.5 });
      await walkDir(s, 0, 0.6); await s.ticks(40); await s.stick('L', 0, 0);
      await s.padTap('PadRS'); await s.ticks(60);
    };
  };
  const foot = async (s, fn, name) => {
    const F = sheet(s, bands);
    s.label = `feel: ${name}`;
    const back = await yardFoot(s);
    await fn(s, F, { reset: back });
  };
  const inCab = async (s, fn, name) => {
    const F = sheet(s, bands);
    s.label = `feel: ${name}`;
    await enterYard(s, 'pad');
    await fn(s, F, { reset: yardReset(s) });
  };
  return [
    { name: 'feel-foot', device: 'keyboard', feel: true, run: (s) => foot(s, onFoot, 'on foot (walk, run, stop, turn, camera)') },
    { name: 'feel-foot-analog', device: 'pad', feel: true, run: (s) => foot(s, footAnalog, 'on foot by the stick') },
    // fists in the town of a new week: the labs do not step the fight (main.js returns before fightStep in a lab)
    { name: 'feel-fists', device: 'keyboard', feel: true, run: async (s) => {
      const F = sheet(s, bands);
      s.label = 'feel: fists, in the town of a new week';
      await s.tap('Enter'); // New game, the title's first line
      let ok = false;
      for (let i = 0; i < 90 && !ok; i++) { await s.ticks(30); ok = (await s.state()).control.movesFrank; }
      if (!ok) { F.note('fists: a new week never gave Frank to the player within 45 s: not measured'); return; }
      await s.page.evaluate(() => window.__pt.install());
      await s.ticks(30);
      await fists(s, F, { reset: null });
    } },
    { name: 'feel-cab', device: 'keyboard', feel: true, run: (s) => inCab(s, cab, 'the cab (steering, camera)') },
    { name: 'feel-cab-analog', device: 'pad', feel: true, run: (s) => inCab(s, cabAnalog, 'the cab by stick and triggers') },
  ];
}

// the table for the report, and the faults: a number outside a measured band is a fault, outside an estimate listed
export function feelReport(feel) {
  const rows = feel.rows || [];
  const faults = rows.filter((r) => r.verdict === 'outside' && r.standing === 'measured');
  const listed = rows.filter((r) => r.verdict === 'outside' && r.standing !== 'measured');
  const L = ['## Feel in numbers', '',
    "Measured from the game's own logic steps (60 a second) through the test door: speeds from positions step to step, the camera from where it is drawn. The measures are feel_numbers.py's. Each band says how it stands: measured (our own reading of the reference games' footage; outside it is a fault), estimate (the driving and melee sheets' bands and the brief's; outside it is listed, not failed) or no reference yet.", '',
    '| Number | Value | Band | Standing | Verdict | Drill |', '|---|---|---|---|---|---|'];
  for (const r of rows) L.push(`| ${r.id} | ${r.value == null ? '' : r.value} | ${r.band ? `${r.band[0]} to ${r.band[1]} ${r.unit || ''}` : ''} | ${r.standing} | ${r.verdict} | ${r.drill}${r.input ? ` (${r.input})` : ''} |`);
  L.push('');
  if (faults.length) L.push(`Outside a measured band (faults): ${faults.map((r) => `${r.id} ${r.value} against ${r.band[0]} to ${r.band[1]}`).join('; ')}.`, '');
  if (listed.length) L.push(`Outside an estimate (listed, not failed): ${listed.map((r) => `${r.id} ${r.value} against ${r.band[0]} to ${r.band[1]}`).join('; ')}.`, '');
  if ((feel.notes || []).length) L.push('Notes: ' + feel.notes.join('; ') + '.', '');
  if ((feel.drills || []).length) { L.push('How each was played:', ''); for (const d of feel.drills) L.push(`- ${d.drill}: ${d.steps} (${d.frames} steps recorded).`); L.push(''); }
  return { lines: L, faults, listed };
}
