// Builds: 6.11.1 6.11.2 LAB-WALK-PACE LAB-WALK-TURNS LAB-WALK-ROOMS 5.5.1 5.5.2 (the labs menu, the walking lab's
// drills and their notes page, and the footstep and door sound names). The data is data/labs.json; the ground under
// a foot is data/map.json's roads and sides; every drill runs the game's own step, camera, prompts and sounds.
import LAB_TEXT from '../data/labs.json' with { type: 'text' };
import MAP_TEXT from '../data/map.json' with { type: 'text' };
import { esc, angDiff } from './util.js';
import { labSurfaceAt, inZone, zoneNamed } from './stealth.js';

export const LAB = JSON.parse(LAB_TEXT);
const MAP = JSON.parse(MAP_TEXT);
const ROADS = MAP.roads;

const feelRow = (id) => LAB.feel_rows.find((r) => r.id === id);
const drillRows = (drill) => (drill.feel_rows || []).map(feelRow).filter(Boolean);

// ---------- the ground under the foot and the pace (5.5.1, SND-05) ----------
function nearestOn(r, x, y) {
  let best = { d: Infinity, seg: 0 };
  for (let s = 0; s < r.pts.length - 1; s++) {
    const [ax, ay] = r.pts[s], [bx, by] = r.pts[s + 1];
    const l2 = (bx - ax) ** 2 + (by - ay) ** 2 || 1;
    const f = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / l2));
    const d = Math.hypot(x - ax - (bx - ax) * f, y - ay - (by - ay) * f);
    if (d < best.d) best = { d, seg: s };
  }
  return best;
}
// A surface id from data/sounds.json footsteps.surfaces, by where the foot is: carriageway tarmac; a foot-only way
// or a quay edge setts; a pavement flagstone; indoors boards and lino; wetness at the wettest rule's floor or a
// puddle under the foot is surf_wet.
export function surfaceAt(x, y, wetZones, wetness, indoor, drill) {
  if (indoor) return 'surf_boards_lino';
  if (drill) {
    const zs = labSurfaceAt(drill, x, y);
    if (zs) return zs;
  }
  let best = null;
  for (const r of ROADS) {
    const at = nearestOn(r, x, y);
    if (!best || at.d < best.d) best = { d: at.d, r, seg: at.seg };
  }
  let surf = 'surf_setts';
  if (best) {
    const r = best.r, half = r.carriageway_m / 2;
    if (best.d <= half) surf = r.foot_only ? 'surf_setts' : 'surf_tarmac';
    else {
      const [ax, ay] = r.pts[best.seg], [bx, by] = r.pts[best.seg + 1];
      const cross = (bx - ax) * (y - ay) - (by - ay) * (x - ax);
      const side = cross >= 0 ? r.left : r.right;
      const w = side && side.width_m ? side.width_m : 0;
      if (best.d <= half + w) surf = side && side.kind === 'quay' ? 'surf_setts' : side && side.kind === 'pavement' ? 'surf_flagstone' : surf;
    }
  }
  let wet = wetness >= LAB.settings.wetness_surface_at;
  if (!wet && wetZones)
    for (const z of wetZones) if (x >= z.x0 && x <= z.x1 && y >= z.y0 && y <= z.y1) { wet = true; break; }
  if (wet && surf !== 'surf_wood' && surf !== 'surf_iron' && surf !== 'surf_boards_lino') surf = 'surf_wet';
  return surf;
}
export function gaitAt(t) {
  if (t.run || t.v > LAB.settings.run_above_mps) return 'gait_run';
  if (t.slow || t.v <= LAB.settings.slow_below_mps) return 'gait_slow_walk';
  return 'gait_walk';
}
export const footstepName = (t, wetZones, wetness, drill) => 'step.' + surfaceAt(t.x, t.z, wetZones, wetness, t.space !== 'street', drill) + '.' + gaitAt(t);
export const doorSoundId = () => LAB.door_sounds.house_open;

// ---------- the pages (6.11.1) ----------
export function labsMenuHTML() {
  const rows = LAB.labs.map((l) =>
    l.id === 'LAB-WALK'
      ? `<button class="btn" data-act="labwalk" data-focus>${esc(l.name)}</button>`
      : l.id === 'LAB-STEALTH'
        ? `<button class="btn" data-act="labstealth">${esc(l.name)}</button>`
        : `<div class="labrow">${esc(l.name)} <span style="opacity:.7">(not built yet)</span></div>`).join('');
  return `<div data-door="panel"><h1 data-door="title">Labs</h1><p>Five labs, each a drill of the game's own rules and tuning data. Nothing done here is a deed, and the town holds none of it.</p>${rows}<div class="row" style="margin-top:8px"><button class="btn alt" data-act="back">Back</button></div></div>`;
}
export function stealthLabHTML() {
  const rows = LAB.drills
    .filter((d) => d.lab === 'LAB-STEALTH')
    .map((d, i) => `<button class="btn" data-act="labstart" data-arg="${esc(d.id)}"${i === 0 ? ' data-focus' : ''}>${esc(d.name)}</button>`)
    .join('');
  return `<div data-door="panel"><h1 data-door="title">Stealth yard</h1><p>Stealth yard: the game's own sight and sound rules. Each drill fixes a repeatable start: Reset (R, or pad Y) puts him back there at once.</p><h2>Drills</h2><div class="drillrows">${rows}</div><div class="row" style="margin-top:8px"><button class="btn alt" data-act="labwalkback">Back</button></div></div>`;
}
// 6.11.2 opening: the walking lab opens with the pad's button check. Each button pressed on the pad lights its
// PlayStation glyph (6.6: the PS5 pad read through the browser's standard gamepad layout). The buttons are plain
// spans, never menu controls, so the check cannot take key focus; the page's own buttons stay under the D-pad.
export function padCheckHTML() {
  const pc = LAB.pad_check;
  const buttons = pc.buttons
    .map(
      (b) =>
        `<span class="padbtn" data-pad-button="${b.index}" data-glyph="${esc(b.glyph)}" data-name="${esc(b.name)}" aria-label="${esc(b.name)}" aria-pressed="false">${esc(b.glyph)}</span>`,
    )
    .join('');
  return `<section class="padcheck" data-door="padcheck" aria-label="${esc(pc.title)}"><div class="padmain"><h2>${esc(pc.title)}</h2><p class="padhint">${esc(pc.hint)}</p><div class="padgrid">${buttons}</div></div><div class="padside"><p class="padstat" data-pad-status>Press a button on the pad.</p></div></section>`;
}
export function walkingLabHTML() {
  const rows = LAB.drills.filter((d) => d.lab === 'LAB-WALK').map((d) => `<button class="btn" data-act="labstart" data-arg="${esc(d.id)}">${esc(d.name)}</button>`).join('');
  return `<div data-door="panel"><h1 data-door="title">Walking and camera</h1>${padCheckHTML()}<p>Each drill fixes a repeatable start: Reset (R, or pad Y) puts him back there at once.</p><h2>Drills</h2><div class="drillrows">${rows}</div><div class="row" style="margin-top:8px"><button class="btn alt" data-act="labwalkback">Back</button></div></div>`;
}
export function drillPauseHTML(drill, noteText) {
  const rows = drillRows(drill)
    .map((r) => `<tr><td>${esc(r.label)}</td><td>${esc(String(r.value))} ${esc(r.unit || '')}</td><td>${esc(r.source)}</td></tr>`)
    .join('');
  return `<div data-door="panel"><h1 data-door="title">${esc(drill.name)} paused</h1><p>${esc(drill.name)}: its feel rows, each with its source label.</p><table class="feelrows"><tbody><tr><th>Row</th><th>Value</th><th>Source</th></tr>${rows}</tbody></table><p>Notes: what did you feel? (kept for this drill under ${esc(LAB.notes_key_prefix + drill.id)})</p><textarea data-door="notes" rows="4" style="width:100%;box-sizing:border-box;font:inherit">${esc(noteText || '')}</textarea><div class="row" style="margin-top:8px"><button class="btn" data-act="labresume" data-focus>Back to the drill</button><button class="btn alt" data-act="labquit">Leave the lab</button></div></div>`;
}
export const labBarHTML = (drill, text, done) =>
  `<span data-door="title">${esc(drill.name)}</span><span> ${done ? esc(text || drill.done || 'complete') : esc(text) + ' — Reset [R] / pad Y'}</span>`;

// ---------- a drill run and its goals ----------
export function newLabRun(drill) {
  return { drill, wetZones: drill.wet_zones || [], surfaceZones: drill.surface_zones || [], lightZones: drill.light_zones || [], goals: (drill.goals || []).map((g) => ({ ...g, t: 0 })), goalIndex: 0, done: false, prevAng: drill.start.ang, runs: 0 };
}
// One logic step for the running drill. wetness comes from G.weather.wet.
export function labStep(run, t, cam, dt, wetness) {
  if (run.done) return run;
  const g = run.goals[run.goalIndex];
  let ok = false;
  if (!g) { run.done = true; return run; }
  if (g.kind === 'walk') {
    if (t.v > 0.2) { g.t += dt; if (g.t >= g.seconds) ok = true; }
  } else if (g.kind === 'step') {
    if (t.v > 0.25 && footstepName(t, run.wetZones, wetness, run.drill) === 'step.' + g.surface + '.' + g.gait) { g.t += dt; if (g.t >= g.seconds) ok = true; }
  } else if (g.kind === 'turn') {
    const d = angDiff(run.prevAng, t.ang);
    if (t.v > 0.2 && d * g.dir > 0) { g.t += Math.abs(d); if (g.t >= g.radians) ok = true; }
  } else if (g.kind === 'enter') ok = t.space !== 'street';
  else if (g.kind === 'in_room') ok = t.space === g.room;
  else if (g.kind === 'leave') ok = t.space === 'street';
  else if (g.kind === 'inside_walk') {
    if (t.space !== 'street' && t.v > 0.2) { g.t += dt; if (g.t >= g.seconds) ok = true; }
  } else if (g.kind === 'inside_turn') {
    if (t.space !== 'street') {
      const d = angDiff(run.prevAng, t.ang);
      g.t += Math.abs(d);
      if (g.t >= g.radians) ok = true;
    }
  } else if (g.kind === 'camera_away') ok = Math.abs(angDiff(cam.yaw, t.ang)) > g.radians;
  else if (g.kind === 'recentred') ok = Math.abs(angDiff(cam.yaw, t.ang)) <= g.radians;
  else if (g.kind === 'light_hold') {
    if (inZone(zoneNamed(run.drill, g.zone), t.x, t.z)) { g.t += dt; if (g.t >= g.seconds) ok = true; }
  } else if (g.kind === 'surface_walk_hold') {
    if (t.v > 0.2 && surfaceAt(t.x, t.z, run.wetZones, wetness, t.space !== 'street', run.drill) === g.surface && gaitAt(t) === g.gait) { g.t += dt; if (g.t >= g.seconds) ok = true; }
  } else if (g.kind === 'stand_hold') {
    if (t.v < 0.2 && (!g.surface || surfaceAt(t.x, t.z, run.wetZones, wetness, t.space !== 'street', run.drill) === g.surface)) { g.t += dt; if (g.t >= g.seconds) ok = true; }
  }
  run.prevAng = t.ang;
  if (ok) {
    run.goalIndex++;
    if (run.goalIndex >= run.goals.length) run.done = true;
  }
  return run;
}
export function labCue(run, t, wetness) {
  if (run.done) return run.drill.done || 'complete';
  const g = run.goals[run.goalIndex];
  if (!g) return '';
  if (g.cue_alt) {
    const s = surfaceAt(t.x, t.z, run.wetZones, wetness, t.space !== 'street', run.drill);
    if (s === g.alt_surface) return g.cue_alt;
  }
  if (g.kind === 'light_hold' && g.cue_in && inZone(zoneNamed(run.drill, g.zone), t.x, t.z)) return g.cue_in;
  return g.cue || '';
}
