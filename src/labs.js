// Builds: 6.11.1 6.11.2 LAB-WALK-PACE LAB-WALK-TURNS LAB-WALK-ROOMS 5.5.1 5.5.2 (the labs menu, the walking lab's
// drills and their notes page, and the footstep and door sound names). The data is data/labs.json; the ground under
// a foot is data/map.json's roads and sides; every drill runs the game's own step, camera, prompts and sounds.
import { addBinding, bindingChip, fillHTML, onPad } from './controls.js';
import LAB_TEXT from '../data/labs.json' with { type: 'text' };
import MAP_TEXT from '../data/map.json' with { type: 'text' };
import { esc, angDiff } from './util.js';
import { lastTriedLocked, triedLocked } from './game/mapwalk.js';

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
export function surfaceAt(x, y, wetZones, wetness, indoor) {
  if (indoor) return 'surf_boards_lino';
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
export const footstepName = (t, wetZones, wetness) => 'step.' + surfaceAt(t.x, t.z, wetZones, wetness, t.space !== 'street') + '.' + gaitAt(t);
export const doorSoundId = () => LAB.door_sounds.house_open;

// ---------- the pages (6.11.1) ----------
export function labsMenuHTML() {
  // PC2-2 (17 Dec): one font, buttons of one width, and beside each a line saying what it is for (labs.json purpose)
  const why = (x) => `<span class="why">${esc(x.purpose || '')}</span>`;
  const rows = LAB.labs.map((l, i) => l.id === 'LAB-WALK'
    ? `<div class="labopt"><button class="btn" data-act="labwalk" data-focus>${esc(l.name)}</button>${why(l)}</div>`
    : l.id === 'LAB-DRIVE' && l.built
      ? `<div class="labopt"><button class="btn" data-act="labdrive">${esc(l.name)}</button>${why(l)}</div><div class="labopt"><button class="btn alt" data-act="drivedrills">${esc(l.name)}: the six drills</button><span class="why">Six set drills on the yard, each from the same start.</span></div>`
      : l.id === 'LAB-FIGHT' && l.built
        ? `<div class="labopt"><button class="btn" data-act="labfight">${esc(l.name)}</button>${why(l)}</div>`
        : `<div class="labopt labrow"><span class="btn off">${esc(l.name)}</span><span class="why">Not built yet.</span></div>`).join('');
  return `<div data-door="panel" class="labmenu"><h1 data-door="title">Labs</h1><p>Each lab tries one part of the game on its own. Nothing done here counts in the town.</p>${rows}<div class="row" style="margin-top:8px"><button class="btn alt" data-act="back">Back</button></div></div>`;
}
// B4 (6.11.1 LAB-FIGHT): the Fight ring's scenes, one panel (the Labs menu opens it from its Fight ring entry)
export const FIGHT_RING = LAB.fight_ring || { scenes: [] };
export function fightRingHTML() {
  const rows = FIGHT_RING.scenes
    .map((d, i) => `<div class="labopt"><button class="btn" data-act="fightstart" data-arg="${esc(d.id)}"${i === 0 ? ' data-focus' : ''}>${esc(d.name)}</button><span class="why">${esc(d.purpose || '')}</span></div>`)
    .join('');
  return `<div data-door="panel" class="labmenu"><h1 data-door="title">${esc(FIGHT_RING.name)}</h1><p>${esc(FIGHT_RING.about || '')} Reset (${bindingChip('lab.reset.fight')}) starts the scene again.</p><div class="drillrows">${rows}</div><div class="row" style="margin-top:8px"><button class="btn alt" data-act="fightback">Back</button></div></div>`;
}
// 6.11.3 (B3): the Driving yard's six drills, named in one panel (the Labs menu opens it from its Driving yard entry)
export function drivingYardHTML() {
  const rows = (LAB.drive_drills || [])
    .map((d, i) => `<div class="labopt"><button class="btn" data-act="drivestart" data-arg="${esc(d.id)}"${i === 0 ? ' data-focus' : ''}>${esc(d.name)}</button><span class="why">${esc(d.purpose || '')}</span></div>`)
    .join('');
  return `<div data-door="panel" class="labmenu"><h1 data-door="title">Driving yard</h1><p>Six drills in the cab on the yard. Each starts from the same place: Reset (${bindingChip('lab.reset.drive')}) puts the cab back there at once. Nothing here counts in the town.</p><div class="drillrows">${rows}</div><div class="row" style="margin-top:8px"><button class="btn alt" data-act="yardback">Back</button></div></div>`;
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
  const rows = LAB.drills.map((d) => `<div class="labopt"><button class="btn" data-act="labstart" data-arg="${esc(d.id)}">${esc(d.name)}</button><span class="why">${esc(d.purpose || '')}</span></div>`).join('');
  return `<div data-door="panel" class="labmenu"><h1 data-door="title">Walking and camera</h1>${padCheckHTML()}<p>Each drill fixes a repeatable start: Reset (${bindingChip('lab.reset.walk')}) puts him back there at once.</p><h2>Drills</h2><div class="drillrows">${rows}</div><div class="row" style="margin-top:8px"><button class="btn alt" data-act="labwalkback">Back</button></div></div>`;
}
export function drillPauseHTML(drill, noteText) {
  const rows = drillRows(drill)
    .map((r) => `<tr><td>${esc(r.label)}</td><td>${esc(String(r.value))} ${esc(r.unit || '')}</td><td>${esc(r.source)}</td></tr>`)
    .join('');
  return `<div data-door="panel"><h1 data-door="title">${esc(drill.name)} paused</h1><p>What ${esc(drill.name)} is tuned to, and where each number comes from.</p><table class="feelrows"><tbody><tr><th>Row</th><th>Value</th><th>Source</th></tr>${rows}</tbody></table><p>Notes: what did you feel? (kept with this drill; typed on the keyboard)</p><textarea data-door="notes" rows="4" style="width:100%;box-sizing:border-box;font:inherit">${esc(noteText || '')}</textarea><div class="row" style="margin-top:8px"><button class="btn" data-act="labresume" data-focus>Back to the drill</button><button class="btn alt" data-act="labquit">Leave the lab</button></div></div>`;
}
// B3b (6.6): the lab's Reset is the lab's own binding (data/labs.json reset, drive_yard.reset), named per device by
// the one control table; a drill's cue carries the acts as tokens ({key.car_accelerate}), with a pad's own wording
// where the pad does it another way (cue_pad: a light touch of the stick in place of a held key)
addBinding('lab.reset.walk', LAB.reset);
addBinding('lab.reset.drive', LAB.drive_yard.reset);
addBinding('lab.reset.fight', LAB.fight_ring.reset); // B-249: the Fight ring's own (Y is the grab there)
// with no cue the Reset line stands apart by a space, not a full stop: the reader takes the title off the front and a
// line opening on ". " reads as a sentence with a gap (B3f O17)
export const labBarHTML = (drill, text, done, reset = LAB.reset) =>
  `<span data-door="title">${esc(drill.name)}</span>${done || text ? '<span>: ' : ' <span style="margin-left:.6em">'}${
    done ? fillHTML(text || drill.done || 'complete') : (text ? fillHTML(String(text).replace(/[.\s]+$/, '')) + '. ' : '') + 'Reset: ' + bindingChip(reset === LAB.drive_yard.reset ? 'lab.reset.drive' : reset === LAB.fight_ring.reset ? 'lab.reset.fight' : 'lab.reset.walk')
  }</span>`;
const cueOf = (g, alt) => (alt ? (onPad() && g.cue_alt_pad) || g.cue_alt : (onPad() && g.cue_pad) || g.cue) || '';

// ---------- a drill run and its goals ----------
export function newLabRun(drill) {
  triedLocked(null);
  return { drill, wetZones: drill.wet_zones || [], goals: (drill.goals || []).map((g) => ({ ...g, t: 0 })), goalIndex: 0, done: false, prevAng: drill.start.ang, runs: 0 };
}
// One logic step for the running drill. wetness comes from G.weather.wet.
export function labStep(run, t, cam, dt, wetness) {
  if (run.done) return run;
  const g = run.goals[run.goalIndex];
  let ok = false;
  if (!g) { if (run.goals.length) run.done = true; return run; }
  if (g.kind === 'walk') {
    if (t.v > 0.2) { g.t += dt; if (g.t >= g.seconds) ok = true; }
  } else if (g.kind === 'step') {
    if (t.v > 0.25 && footstepName(t, run.wetZones, wetness) === 'step.' + g.surface + '.' + g.gait) { g.t += dt; if (g.t >= g.seconds) ok = true; }
  } else if (g.kind === 'turn') {
    const d = angDiff(run.prevAng, t.ang);
    if (t.v > 0.2 && d * g.dir > 0) { g.t += Math.abs(d); if (g.t >= g.radians) ok = true; }
  } else if (g.kind === 'enter') ok = t.space !== 'street';
  // B3f (B-229): an in_room goal naming a locked way (tried) is met in that room once he has tried the way there
  else if (g.kind === 'in_room') ok = t.space === g.room && (!g.tried || lastTriedLocked() === g.tried);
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
  // B-227: the way into a room the town does not draw was tried and answered locked
  else if (g.kind === 'tried_locked') ok = lastTriedLocked() === g.room;
  run.prevAng = t.ang;
  if (ok) {
    triedLocked(null);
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
    const s = surfaceAt(t.x, t.z, run.wetZones, wetness, t.space !== 'street');
    if (s === g.alt_surface) return cueOf(g, true);
  }
  return cueOf(g);
}

// ---------- B3: the driving yard's drills (6.11.3) ----------
// The drills reuse the driving study's controllers and gains (tools/lane/driving_drives.py D1 to D8): each goal is a
// short stage with a cue, played with the cab's own keys and pad and the game's own physics.
export function newDriveRun(drill) {
  return { drill, drive: true, goals: (drill.goals || []).map((g) => ({ ...g, t: 0 })), goalIndex: 0, done: false, prevAng: drill.start.ang, pendingWet: null, chase: null };
}
// One logic step of a driving drill. ctx: { tom, car, hb } (hb: keys.Space or the pad's B held). G.weather.wet is
// switched by the run's pendingWet at the start of the step (main.js) so the drive log and the trace agree.
export function stepDriveRun(run, ctx, dt) {
  if (run.done || run.missed) return run;
  // B4f (Finish 7): a drill won only by a clean drive (data: won_clean) is missed the moment the cab hits anything, is
  // wrecked or puts its nose over the edge; nothing after that completes it, and its banner says why until the Reset
  const w = run.drill.won_clean;
  if (w) {
    const c = ctx.car,
      nose = c.z + Math.cos(c.ang) * w.nose_m;
    run.missed = ctx.hit ? 'hit' : Math.max(c.z, nose) > w.edge_y || c.x < w.x0 || c.x > w.x1 ? 'over' : null;
    if (run.missed) return run;
  }
  const g = run.goals[run.goalIndex];
  if (!g) {
    if (run.goals.length) run.done = true;
    return run;
  }
  const car = ctx.car,
    tom = ctx.tom,
    mph = Math.abs(car.v) * 2.2369362920544,
    d = angDiff(run.prevAng, car.ang);
  let ok = false;
  if (g.kind === 'drive') {
    if (mph >= g.mph_min) {
      g.t += dt;
      if (g.t >= g.seconds) ok = true;
    }
  } else if (g.kind === 'wet_drive') {
    if (mph >= g.mph_min) {
      g.t += dt;
      if (g.t >= g.seconds) ok = true;
    }
  } else if (g.kind === 'turn') {
    if (mph >= (g.mph_min || 0) && d * g.dir > 0) {
      g.t += Math.abs(d);
      if (g.t >= g.radians) ok = true;
    }
  } else if (g.kind === 'handbrake') {
    if (ctx.hb && mph >= (g.mph_min || 0)) {
      g.t += Math.abs(d);
      if (g.t >= g.radians) ok = true;
    }
  } else if (g.kind === 'stop') {
    if (mph <= g.mph_max) {
      g.t += dt;
      if (g.t >= g.seconds) ok = true;
    }
  } else if (g.kind === 'seated') ok = !!tom.inCar;
  else if (g.kind === 'out') ok = !tom.inCar;
  run.prevAng = car.ang;
  if (ok) {
    run.goalIndex++;
    if (run.goalIndex >= run.goals.length) run.done = true;
    else if (run.goals[run.goalIndex].wet != null) run.pendingWet = run.goals[run.goalIndex].wet;
  }
  return run;
}
export function driveCue(run) {
  if (run.done) return run.drill.done || 'complete';
  if (run.missed) return run.drill.won_clean['missed_' + run.missed];
  const g = run.goals[run.goalIndex];
  return g ? cueOf(g) : '';
}
