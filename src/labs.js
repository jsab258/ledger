// Builds: 6.11.1 6.11.2 5.5.1 5.5.2 LAB-WALK-PACE LAB-WALK-TURNS LAB-WALK-ROOMS (B1, the walking lab: the Labs menu,
// its drills, Reset, notes, and the walking and camera drills). Rehearsal build (J12b), 11 Dec 2026: the real B1
// builder owns this file afterwards and should check every choice against the block.
//
// The labs are outside the story: nothing done in one is a deed in a save, no one in the town holds it, and leaving
// returns to the Labs menu (6.11.1). The game's own walking, camera and sound code runs the drills; the drill only
// fixes the start (place, weather, wetness, hour and seed), as 6.11.1 says.
import LABS from '../data/labs.json' with { type: 'json' };
import { G, setPaused } from './state.js';
import { panel, closePanel, show, sub, ui, titleMenu, $ } from './ui.js';
import { esc } from './util.js';
import { clock, seedNow, tickOfMinute } from './game/time.js';
import { installClock } from './door.js';
import { roomCentre, roomName, groundAt } from './game/mapwalk.js';
import { setInside } from './render/effects.js';
import { OLD } from './render/core.js';
import { cam, snapCam, enterMapRoom, leaveMapRoom } from './player.js';
import { newWeek } from './scenes.js';
import { gameLoaded } from './game/index.js';
import { freshTraffic } from './drive.js';
import { sfx, initAudio } from './audio.js';

const KEY = LABS.notes_key;
const DOOR_ID = 'd_qs_1'; // Mickey's front door, the tight room's own door (data/map.json, data/rooms.json)
const REACH_M = 2.2; // how near the door E is taken (a builder's first value)
let ctx = { returnToTitle: null, buildId: '000000' };
const state = { drill: null, face: null, seed: 0, t: 0 };
const DRILLS = new Map(LABS.drills.map((d) => [d.id, d]));
const LABS_BY_ID = new Map(LABS.labs.map((l) => [l.id, l]));

export function initLabs(c) {
  ctx = Object.assign(ctx, c || {});
  G.hooks.labKey = labKey;
}

// The Labs entry is in his builds and on the labs page only (6.11.1). This rehearsal shows it everywhere; the real
// build reads its build flag here.
export const labsVisible = () => true;

export function openLabs() {
  if (state.drill) leaveDrill();
  panel(labsHTML(), 'labs');
}

function labsHTML() {
  const built = (l) => (l.drills.length ? '' : ' <span class="dim">(not built yet)</span>');
  return `<div data-door="panel"><h1 data-door="title">Labs</h1>
  <p class="small">Small places that run the game's own code and tuning data. Nothing done here is part of a week or a save.</p>
  ${LABS.labs
    .map(
      (l) => `<h2>${esc(l.name)}${built(l)}</h2>
      <div class="row">${
        l.drills.length
          ? l.drills
              .map((id) => {
                const d = DRILLS.get(id);
                return d ? `<button class="btn" data-act="labdrill" data-arg="${esc(d.id)}">${esc(d.name)}</button>` : '';
              })
              .join('')
          : '<span class="small">Built at ' + esc(l.built) + '.</span>'
      }</div>`,
    )
    .join('')}
  <div class="row"><button class="btn alt" data-act="back" data-focus="1">Back to the title</button></div></div>`;
}

// ---------- starting and resetting a drill ----------
export function startDrill(id) {
  const d = DRILLS.get(id);
  if (!d) return;
  state.drill = d;
  state.face = d.faces.find((f) => f.id === d.face) || d.faces[0];
  // The drill's seed is the seed the page was launched with; Reset puts it back, so the same launch gives the same
  // drill twice. A twin launched with another seed gets that other seed's drill (COVERAGE-1's lab twins).
  state.seed = seedNow();
  state.t = 0;
  titleMenu([], false);
  closePanel();
  initAudio();
  runDrill(true);
}

function runDrill(fresh) {
  const d = state.drill,
    f = state.face;
  if (!d) return;
  installClock(state.seed);
  G.played = 0;
  freshTraffic();
  newWeek(); // the week's own state, so the drill starts from the same world every time
  gameLoaded();
  G.story.phase = 'lab';
  G.t = d.hour * 60;
  clock().set(tickOfMinute(G.t));
  G.weather.kind = f.rain > 0 ? 'rain' : 'dry_overcast';
  G.weather.rain = f.rain;
  G.weather.mist = f.rain > 0 ? 0.3 : 0.15;
  G.weather.wet = f.wet;
  G.weather.next = 1e9;
  G.tom.inCar = false;
  G.tom.v = 0;
  G.tom.carry = null;
  G.tom.hurt = 0;
  if (d.room) {
    const c = roomCentre(d.room);
    G.tom.space = d.room;
    G.tom.y = 0;
    setInside({ k: (c && c.k) || 'office', ox: c ? c.x : f.x, oz: c ? -c.y - OLD.z : -f.y - OLD.z });
    ui.roomName = roomName(d.room) || '';
    cam.pitch = 0.62;
    cam.dist = 6.4;
  } else {
    G.tom.space = 'street';
    G.tom.y = groundAt(f.x, f.y);
    setInside(null);
    ui.roomName = null;
    cam.pitch = 0.24;
    cam.dist = 5.4;
  }
  G.tom.x = f.x;
  G.tom.z = f.y;
  G.tom.ang = d.start.ang;
  cam.yaw = d.start.ang;
  snapCam();
  state.t = 0;
  setPaused(false, 'a lab drill is running');
  show('hud', true);
  show('touch', !!G.settings.touch);
  bar();
  if (fresh) {
    sub(`${d.name}. ${d.what}`, '', 'over', 4);
  } else {
    sfx('door', 0.2);
    sub('Reset. The same start, the same seed.', '', 'over', 2);
  }
}

function bar() {
  const el = $('labbar');
  if (!el || !state.drill) return;
  const d = state.drill,
    f = state.face;
  // the harness reads words only where the game marks them (data-door); a driver finds the drill by these
  el.innerHTML = `<b data-door="key">LAB</b> <span>${esc(d.name)} · ${esc(f.name)}</span><br><span class="k">${esc(d.keys)}</span>`;
  el.setAttribute('data-door', 'prompt');
  el.classList.remove('hidden');
}

function leaveDrill() {
  state.drill = null;
  state.face = null;
  const el = $('labbar');
  if (el) el.classList.add('hidden');
  if (ctx.returnToTitle) ctx.returnToTitle();
  openLabs();
}

// One key of the drill, before the game's own keys (player.js asks through G.hooks.labKey).
function labKey(code) {
  if (G.story.phase !== 'lab' || !state.drill) return false;
  if (ui.modal) return false; // a page over the drill takes its own keys (ui.key)
  if (code === 'Escape') {
    leaveDrill();
    return true;
  }
  if (code === 'KeyR') {
    runDrill(false);
    return true;
  }
  if (code === 'KeyN') {
    openNotes();
    return true;
  }
  if (code === 'KeyT') {
    const faces = state.drill.faces;
    if (faces.length > 1) {
      const at = faces.indexOf(state.face);
      state.face = faces[(at + 1) % faces.length];
      runDrill(false);
      sub(state.face.name + '.', '', 'over', 1.6);
    }
    return true;
  }
  if (code === 'KeyE' && state.drill.room) {
    // the tight room's own door: in and out, with the game's door (5.5.2, 1.1.3)
    const door = { x: 125.125, y: 9.15 };
    const inRoom = G.tom.space === state.drill.room;
    const far = Math.hypot(G.tom.x - door.x, G.tom.z - door.y);
    if (far > REACH_M) return sub('The door is not in reach.', '', 'over', 1.4), true;
    if (inRoom) {
      if (leaveMapRoom()) sub('Out on the street. The tight room is behind the door.', '', 'over', 2);
    } else if (enterMapRoom(DOOR_ID, true)) {
      sub("Mickey's office. The camera has the room row now.", '', 'over', 2);
    }
    bar();
    return true;
  }
  return false;
}

// ---------- notes ----------
function notesOf(id) {
  try {
    const all = JSON.parse(localStorage.getItem(KEY) || '{}');
    return Array.isArray(all[id]) ? all[id] : [];
  } catch (e) {
    return [];
  }
}

function saveNote() {
  const d = state.drill;
  if (!d) return false;
  const box = $('labnote');
  const text = box ? box.value.trim() : '';
  if (!text) return false;
  let all = {};
  try {
    all = JSON.parse(localStorage.getItem(KEY) || '{}');
  } catch (e) {
    all = {};
  }
  if (!Array.isArray(all[d.id])) all[d.id] = [];
  all[d.id].push({
    drill: d.id,
    face: state.face ? state.face.id : '',
    build: ctx.buildId,
    date: new Date().toISOString().slice(0, 10),
    feel: LABS.feel_rows.map((r) => ({ id: r.id, source: r.source })),
    text: text.slice(0, 4000),
  });
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
    return true;
  } catch (e) {
    return false;
  }
}

function openNotes() {
  const d = state.drill;
  if (!d) return;
  const rows = notesOf(d.id)
    .slice(-12)
    .reverse()
    .map((n) => `<li><span class="small">${esc(n.date)} · build ${esc(n.build)} · ${esc(n.face)}</span><br>${esc(n.text)}</li>`)
    .join('');
  panel(
    `<div data-door="panel"><h1 data-door="title">Notes: ${esc(d.name)}</h1>
    <p class="small">Kept with the drill, this build, the date and the feel rows in force. A note survives a reload.</p>
    <textarea id="labnote" rows="4" style="width:100%" placeholder="What did it feel like?"></textarea>
    <p class="small">The feel rows in force:</p>
    <ul class="small">${LABS.feel_rows.map((r) => `<li>${esc(r.label)}: ${esc(r.value)} <em>(${esc(r.source)})</em></li>`).join('')}</ul>
    <div class="row"><button class="btn" data-act="labnotesave" data-focus="1">Save the note</button><button class="btn alt" data-act="labnoteclose">Back to the drill</button></div>
    ${rows ? `<h2>Kept notes</h2><ul>${rows}</ul>` : '<p class="small">No notes kept for this drill yet.</p>'}</div>`,
    'labnotes',
  );
}

function closeNotes() {
  closePanel();
  if (state.drill) bar();
}

export { saveNote, closeNotes, openNotes };
export const labNow = () => ({ drill: state.drill && state.drill.id, face: state.face && state.face.id, seed: state.seed });
