// Quay Run: ties the simulation, picture, sound, camera and interface together.
import * as THREE from 'three';
import { initCore, buildLampGrid, U, pal } from './gfx/core.js';
import { makeTextures, makeFacadeAtlas, makeSignAtlas, makeBeamCookie } from './gfx/tex.js';
import { buildGround } from './gfx/ground.js';
import { buildTown } from './gfx/town.js';
import { buildPlayerCar, buildTrafficCars, buildPoliceCar, STYLES } from './gfx/carmodel.js';
import { buildWalkerFig } from './gfx/walkerfig.js';
import { buildSignals } from './gfx/signalfig.js';
import { buildPeople } from './gfx/people.js';
import { Glows, Streaks, Rain, Particles, staticGlows } from './gfx/fx.js';
import { buildTestGround } from './gfx/testground.js';
import { ChaseCam, fitFov } from './camera.js';
import { makeCamWorld } from './camworld.js';
import { makeBlur } from './gfx/post.js';
import { Input } from './input.js';
import { AudioSys } from './audio.js';
import { Sim, Autopilot, STEP } from './sim.js';
import { Walker } from './walker.js';
import { Police } from './police.js';
import { dentDepth, STAGE_NAME } from './damage.js';
import { defaultParams, affectsDrives, PARAM_DEFS } from './params.js';
import { buildHUD, buildMenu, buildTuning, telemetry, toast, driveReadout, resultsTable, buildNotes } from './ui.js';
import { env, lamps, beacons, groundY, hillSlope, blockedLine, buildPuddles, PUD, SURF, START } from './world.js';
import { clamp, clamp01, lerp, MPH, smoothstep, angDiff } from './util.js';
import { Rig } from './rig.js';
import { Session, DRIVES, DRIVE_IDS } from './drives.js';
import { Results, settingsJSON, readSettings, settingsAndResults } from './results.js';
import { TARGET_SETS, REFERENCE_SET } from './targets.js';
import { zip } from './zip.js';

const store = { get(k, d) { try { const v = localStorage.getItem('quayrun.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('quayrun.' + k, JSON.stringify(v)); } catch (e) { /* storage is optional */ } } };
const touchOnly = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches && !window.matchMedia('(any-pointer: fine)').matches);
// What the player has chosen, kept between visits. New keys this round, so everyone starts from the round three
// defaults: automatic gearbox and mild driver aids. tset: which target set the results are checked against (index
// into TARGET_SETS, 0 = game); dspeed: how fast scripted drives run; daids: the scripted drives use the mild aids
// (1) or the bare car (0); volE, volT, volW: engine, tyre and world volumes; side: getting in from the wrong side
// slides across (0) or walks round (1).
const calm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);     // a device set to reduce motion starts with shake and blur off
const S = Object.assign({ assists: 1, auto: 1, wet: 1, tod: 1, gfx: touchOnly ? 1 : 2, vol: 0.8, volE: 1, volT: 1, volW: 1, tset: 0, dspeed: 0, daids: 1, shake: calm ? 0 : 1, blur: calm ? 0 : 1, side: 0 }, store.get('settings3', {}));
if (!(S.tset >= 0 && S.tset < TARGET_SETS.length)) S.tset = 0;
const params = defaultParams();
{ const saved = store.get('tune3', {}); for (const d of PARAM_DEFS) { const v = saved[d.k]; if (typeof v === 'number' && isFinite(v)) params[d.k] = clamp(v, d.min, d.max); } }
const PUB = window.QR_PUBLISHED || null;      // results and digest of the published run, put in at build time
const QUAL = [{ dpr: 0.75, shadows: false, rain: 0.35 }, { dpr: 1, shadows: true, rain: 0.6 }, { dpr: 1.5, shadows: true, rain: 1 }];

// ---- world, picture
if (!PUD.data) buildPuddles();
const canvas = document.getElementById('c');
const core = initCore(canvas, { msaa: true, dpr: 1, shadows: true, shadowSize: 2048 });
const { renderer, scene, camera } = core;
const T = makeTextures(); U.uNoise.value = T.noise; buildLampGrid();
const X = { scene, T, atlas: makeFacadeAtlas(), signs: makeSignAtlas(), core };
buildGround(X);
const town = buildTown(X);
buildTestGround(X);
core.spot.map = makeBeamCookie();

// ---- simulation
env.wet = S.wet;
const sim = new Sim(params), car = sim.car;
car.auto = !!S.auto; car.assists = S.assists;
// part B: the player on foot and one town police car (same car, same settings as the player's)
const walker = new Walker(sim); sim.walker = walker;
const police = new Police(sim);
const auto = new Autopilot(sim, 1);
const pcar = buildPlayerCar(X), tcars = buildTrafficCars(X, sim.traffic.bodies.filter((b) => b.kind !== 'crate' && b.kind !== 'police')), people = buildPeople(X, sim.traffic.peds);
const pol = buildPoliceCar(X, tcars), wfig = buildWalkerFig(X), sigs = buildSignals(X);
// loose crates on the quay
const crateMesh = (() => { const g = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), m = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: 0x7a5a34, roughness: 0.9 }), sim.traffic.crates.length); m.castShadow = true; m.frustumCulled = false; scene.add(m); return m; })();
const glows = new Glows(scene), streaks = new Streaks(scene), rain = new Rain(scene), parts = new Particles(scene);
staticGlows(glows, town);
const beaconMesh = (() => { const m = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.17, 1), new THREE.MeshBasicMaterial({ color: 0xffa020 }), beacons.length); const m4 = new THREE.Matrix4(); beacons.forEach((b, i) => { m4.makeTranslation(b.x, b.y + 2.42, b.z); m.setMatrixAt(i, m4); }); scene.add(m); return m; })();

// the camera keeps out of walls, other cars and posts; camSkip.o is whatever it is following
// On foot the player's own car is one more thing to keep the camera out of.
const camBodies = sim.traffic.bodies.concat([{ box: sim.proxy.box, h: 1.42, kind: 'player' }]);
const camSkip = { o: null }, townCam = makeCamWorld(() => (walker.focus.k < 0.5 ? camBodies : sim.traffic.bodies), camSkip);
const cam = new ChaseCam(params, townCam), input = new Input(params), audio = new AudioSys(), hud = buildHUD();
cam.shake = !!S.shake; cam.reset(car);
const blur = makeBlur(renderer);
let mode = 'menu', started = false, acc = 0, last = performance.now(), time = 0, duskDrift = 0, pendUp = false, pendDown = false;
const wipe = [0, 1, 2].map(() => ({ ph: 0, rest: 0, since: 60, per: 1 })); let glassWet = 0;
let lightsMode = 0, wiperMode = 0, ind = 0, hazard = false, indArmed = false, lastKerb = 0, lastSplash = 0, resScale = 1, slowT = 0, fastT = 0, teleN = 0, hbWas = false;
const perf = { ms: 16.7, fps: 60, sim: 0, js: 0, gpu: 0, calls: 0, tris: 0, scale: 1 }, bench = { on: false, t: 0, samples: [], restore: null };
sim.visible = (x, z) => { const dx = x - camera.position.x, dz = z - camera.position.z, d = Math.hypot(dx, dz); if (d > 160) return false; if (d < 12) return true; if ((dx * cam.fwd.x + dz * cam.fwd.z) / d < 0.25) return false; return blockedLine(camera.position.x, camera.position.z, x, z) < 0; };

// ---- interface
const applySetting = (k, v) => {
  S[k] = v; store.set('settings3', S);
  if (k === 'auto') { car.auto = !!v; if (v && car.gearSel === 0) car.requestShift(1); toast(v ? 'Automatic gearbox' : 'Manual gearbox'); }
  if (k === 'assists') { car.assists = v; toast(v ? 'Driver aids: mild' : 'Driver aids: none'); }
  if (k === 'wet') { env.wet = v; toast(['Dry', 'Wet', 'Heavy rain'][v]); }
  if (k === 'tod') { duskDrift = 0; toast(['Day', 'Dusk', 'Night'][v]); }
  if (k === 'vol') audio.setVolume(v);
  if (k === 'volE' || k === 'volT' || k === 'volW') audio.setVolumes({ engine: S.volE, tyres: S.volT, world: S.volW });
  if (k === 'shake') { cam.shake = !!v; toast(v ? 'Camera shake on' : 'Camera shake off'); }
  if (k === 'blur') toast(v ? (blur ? 'Motion blur on' : 'Motion blur is not available on this graphics card') : 'Motion blur off');
  if (k === 'side') toast(v ? 'From the passenger side: walk round to the driver\'s door' : 'From the passenger side: slide across');
  if (k === 'daids') { rig.aids = v ? 1 : 0; if (results.any) results.stale = true; }
  if (k === 'gfx') { applyQuality(); toast(['Low', 'Medium', 'High'][v] + ' picture'); }
  if (k === 'dspeed') { tacc = 0; if (mode === 'test') audio.suspend(v !== 0); }
  if (k === 'tset') { if (!$('results').hidden) showResults(shown.ids, shown.title); }
  menu.sync(); drivesNote();
};
function applyQuality() { const q = QUAL[S.gfx]; core.sun.castShadow = core.spot.castShadow = q.shadows; renderer.shadowMap.enabled = q.shadows; resScale = 1; resize(); rain.quality = q.rain; scene.traverse((o) => { if (o.material && o.material.isMaterial) o.material.needsUpdate = true; }); }
const $ = (id) => document.getElementById(id);
const menu = buildMenu(S, {
  drive() { startAudio(); leaveTest(); mode = 'drive'; menu.open(false); input.down = {}; if (!started && !touchOnly) toast(S.auto ? 'W A S D or the arrow keys to drive. Esc for the menu.' : 'W A S D or the arrow keys to drive. E and Q change gear. Esc for the menu.', 6000); started = true; },
  demo() { startAudio(); leaveTest(); mode = 'demo'; started = true; car.auto = true; walker.seat(); auto.begin(); menu.open(false); toast('Watching a lap. Press a driving key to take over.'); },
  chase() { startAudio(); leaveTest(); if (mode !== 'demo') mode = 'drive'; started = true; menu.open(false); input.down = {}; startChase(); },
  set: applySetting,
  fullscreen() { const el = document.documentElement; try { if (document.fullscreenElement) document.exitFullscreen(); else el.requestFullscreen().catch(() => toast('Full screen is not available here')); } catch (e) { toast('Full screen is not available here'); } },
  bench() { leaveTest(); startBench(); },                     // silent unless sound is already running: it measures the picture
  tune() { tuning.open(true); },
  runDrives(ids) { startDrives(ids); },
  lastResults() { if (results.any) showResults(null, 'Latest results'); else toast('No drive has been run yet'); },
  sheet(name) { if (name === 'drives') drivesNote(); },
});

// ---- tuning panel: changes act at once
const results = new Results(), defaults = defaultParams();
const changedCount = () => PARAM_DEFS.reduce((n, d) => n + (params[d.k] !== defaults[d.k] ? 1 : 0), 0);
function paramsChanged(k) {
  for (const C of sim.cars) C.veh.derive(); for (const C of sim.pool) C.veh.derive(); store.set('tune3', params);      // the police car and any traffic on full physics share the settings
  if ((k === null || affectsDrives(k)) && results.any) results.stale = true;
  drivesNote();
}
const tuning = buildTuning(params, paramsChanged);
const tuneName = () => ($('tune-name').value || 'default').trim().slice(0, 40) || 'default';
const slug = () => tuneName().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'default';
$('b-closetune').addEventListener('click', () => tuning.open(false));
$('b-defaults').addEventListener('click', () => { Object.assign(params, defaults); tuning.refresh(); paramsChanged(null); tuning.msg('All settings are back at their defaults.'); });
$('b-savesettings').addEventListener('click', () => showText('Settings', 'Every setting of the car, the camera and the controls. Load it again with Load settings.', 'quay-run-settings-' + slug() + '.json', JSON.stringify(settingsJSON(params, tuneName(), TARGET_SETS[S.tset], S.daids), null, 2)));
$('b-exportall').addEventListener('click', () => showText('Settings and results', results.any ? (results.stale ? 'The settings have changed since these results were measured: run the drives again for a matching pair.' : 'The full settings and the latest results together, with the date and the name above.') : 'No drive has been run yet, so the results in this file are empty. Run the drives first for a full export.', 'quay-run-' + slug() + '-settings-and-results.json', JSON.stringify(settingsAndResults(params, tuneName(), TARGET_SETS[S.tset], results, S.daids), null, 2)));
$('b-loadsettings').addEventListener('click', () => { $('f-settings').value = ''; $('f-settings').click(); });
$('f-settings').addEventListener('change', async (e) => {
  const f = e.target.files && e.target.files[0]; if (!f) return;
  try { loadSettingsText(await f.text()); } catch (err) { tuning.msg(String(err && err.message ? err.message : err)); }
});
function loadSettingsText(text) {
  const r = readSettings(text);
  Object.assign(params, r.values); if (r.name) $('tune-name').value = r.name;
  if (r.target_set && TARGET_SETS.includes(r.target_set)) S.tset = TARGET_SETS.indexOf(r.target_set);
  if (r.aids != null) { S.daids = r.aids ? 1 : 0; rig.aids = S.daids; }
  store.set('settings3', S); menu.sync();
  tuning.refresh(); paramsChanged(null);
  tuning.msg('Loaded ' + r.taken + ' settings' + (r.skipped.length ? ', skipped ' + r.skipped.length + ' that were not numbers' : '') + '.');
  return r;
}
function startAudio() { audio.init().then(() => { audio.setVolume(S.vol); audio.setVolumes({ engine: S.volE, tyres: S.volT, world: S.volW }); }).catch(() => {}); }

// ---- saving files. In Claude the page is given a "downloads" capability; opened anywhere else it falls back
// to an ordinary browser download.
let dl = null;
if (window.claude && window.claude.use) window.claude.use('downloads').then((d) => { if (d) dl = d; }).catch(() => {});
async function saveFile(filename, data) {
  if (dl) {
    try { await dl.save({ filename, data }); return 'Saved ' + filename + '.'; }
    catch (e) { const c = e && e.code; return c === 'declined' ? 'Not saved: the download was declined.' : c === 'rate_limited' ? 'Another save is still open. Answer it, then try again.' : 'Could not save ' + filename + ' here' + (c ? ' (' + c + ')' : '') + '.'; }
  }
  try {
    const blob = data instanceof Blob ? data : new Blob([data], { type: /\.json$/.test(filename) ? 'application/json' : /\.csv$/.test(filename) ? 'text/csv' : /\.html$/.test(filename) ? 'text/html' : 'application/octet-stream' });
    const a = document.createElement('a'), url = URL.createObjectURL(blob); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 30000);
    return 'Sent ' + filename + ' to the browser as a download. If nothing arrives, this view does not allow downloads: open the page in Claude.';
  } catch (e) { return 'Could not save a file in this view.'; }
}
// A copy of the whole page as one file. The Claude view does not let a page see a game controller; the saved copy,
// opened in Chrome or Edge, does. The build keeps the page's own text inside the script (window.QR_TEMPLATE), so the
// saved file is the published page byte for byte.
const LOCAL = location.protocol === 'file:';
function pageText() { const tpl = window.QR_TEMPLATE, el = document.getElementById('qr-app'); return tpl && el ? tpl.replace('/*__APP__*/', () => el.textContent) : null; }
async function savePage() {
  const msg = $('save-msg'), html = pageText(); msg.hidden = false;
  if (!html) { msg.textContent = 'This build cannot save itself.'; return; }
  msg.textContent = 'Saving';
  const r = await saveFile('quay-run.html', new Blob([html], { type: 'text/html' }));
  msg.textContent = r + (/^(Saved|Sent)/.test(r) ? ' Open quay-run.html in Chrome or Edge, press Drive, then press any button on the controller.' : '');
}
$('b-savepage').addEventListener('click', () => savePage());
// text dialog: shows a text, copies it, saves it as a file. A very long text is shown in part but saved whole.
let exFull = '', exName = 'export.json';
function showText(title, note, filename, text) {
  const txt = $('ex-text'), long = text.length > 400000;
  $('ex-h').textContent = title; $('ex-note').textContent = note + (long ? ' Only the first part of this long file is shown; Copy and Save file take all of it.' : '') + ' File name: ' + filename;
  exFull = text; exName = filename; txt.value = long ? text.slice(0, 400000) + '\n... (' + (text.length - 400000) + ' more characters)' : text;
  $('ex-msg').textContent = ''; $('ex-save').hidden = false; $('export').hidden = false; txt.focus(); txt.setSelectionRange(0, 0); txt.scrollTop = 0;
}
$('ex-close').addEventListener('click', () => { $('export').hidden = true; });
$('ex-copy').addEventListener('click', async () => { const msg = $('ex-msg'); try { await navigator.clipboard.writeText(exFull); msg.textContent = 'Copied.'; } catch (e) { $('ex-text').focus(); $('ex-text').select(); msg.textContent = 'Copy was blocked here. The text is selected: press Ctrl+C.'; } });
$('ex-save').addEventListener('click', async () => { const msg = $('ex-msg'); msg.textContent = 'Saving'; msg.textContent = await saveFile(exName, exFull); });
$('bn-close').addEventListener('click', () => { $('bench').hidden = true; });

// ---- scripted test drives ---------------------------------------------------------------------------------
// The rig takes the car and camera over, runs the drives on the flat test ground and hands them back. Physics is
// stepped by the session, never by frame time: real time, 4x and Fastest give identical numbers.
const rig = new Rig(car, cam, S.daids ? 1 : 0), readout = driveReadout(), shown = { ids: null, title: '' };
let session = null, sessionIds = null, tacc = 0, world = 'town', testKeep = null, lastRow = null;
function enterTest() {
  if (world === 'test') return;
  world = 'test'; testKeep = { auto: car.auto, lights: lightsMode, wipers: wiperMode };
  walker.seat(); cam.footK = 0; pcar.repair(); sim.player.dmg.reset(); car.steerBias = 0; car.powerScale = 1; ind = 0; hazard = false; lightsMode = 2; wiperMode = 2;
  core.apply(0, 0, 0, true);                                     // dry daylight on the test ground, whatever the town is set to
}
function leaveTest() {
  if (world !== 'test') return;
  session = null; readout.show(false); $('results').hidden = true;
  rig.leave(); world = 'town'; lightsMode = testKeep.lights; wiperMode = testKeep.wipers; car.auto = !!S.auto; car.assists = S.assists;
  car.hardReset(START.x, START.z, START.heading); sim.proxy.sync(); walker.seat(); cam.footK = 0; cam.reset(car); duskDrift = 0; core.apply(S.tod, S.wet, 0, true); acc = 0;
}
function startDrives(ids) {
  startAudio(); enterTest();
  session = new Session(rig, ids); sessionIds = ids.slice(); tacc = 0; lastRow = null; started = true;
  mode = 'test'; menu.open(false); $('results').hidden = true; readout.show(true); audio.suspend(S.dspeed !== 0);
  session.advance(0);                                            // puts the car on the start line for the first frame
}
function stopDrives() { if (mode !== 'test') return; session = null; readout.show(false); mode = 'menu'; menu.open(true, 'drives'); audio.suspend(true); toast('Drive stopped. Nothing was kept from it.'); }
function stepDrives(dt) {
  if (!session || session.done) return 1;
  let alpha = 1;
  if (S.dspeed === 2) { const t0 = performance.now(); while (performance.now() - t0 < 11 && session.advance(240)) { /* as many steps as fit in the frame */ } }
  else { const k = S.dspeed === 1 ? 4 : 1; tacc += dt * k; let n = Math.floor(tacc / STEP); if (n > 14 * k) { n = 14 * k; tacc = 0; } else tacc -= n * STEP; session.advance(n); if (k === 1) alpha = tacc / STEP; }
  lastRow = session.s;
  if (car.shiftEvent) { if (S.dspeed === 0) audio.shift(); car.shiftEvent = 0; } car.limiterEvent = 0;
  if (session.done) finishDrives();
  return alpha;
}
function finishDrives() {
  results.take(session, sessionIds, rig.aids);
  const ids = sessionIds, all = ids.length === DRIVE_IDS.length; session = null; readout.show(false); mode = 'testdone'; audio.suspend(true);
  showResults(all ? null : ids, all ? 'Results of all drives' : 'Results: ' + ids.map((id) => DRIVES.find((d) => d.id === id).name).join(', '));
}
// Results beside the target ranges, with the downloads. ids: the drives to show, or null for everything run so far.
function showResults(ids, title) {
  shown.ids = ids; shown.title = title;
  const set = TARGET_SETS[S.tset], ref = set === REFERENCE_SET ? null : REFERENCE_SET, m = results.metrics(), ran = DRIVE_IDS.filter((id) => results.runsOf([id]).length), list = ids || ran, T = resultsTable(m, set, list, ref);
  $('res-h').textContent = title;
  const sub = $('res-sub'); sub.textContent = '';
  const c = document.createElement('span'); c.className = 'count ' + (T.outside ? 'out' : T.inside ? 'in' : ''); c.textContent = T.inside + T.outside ? T.inside + ' inside, ' + T.outside + ' outside the ' + set + ' set.' : 'Nothing here has a target yet.'; sub.appendChild(c);
  if (ref && T.refInside + T.refOutside) sub.appendChild(document.createTextNode(' For reference, against the ' + ref + ' set: ' + T.refInside + ' inside, ' + T.refOutside + ' outside.'));
  sub.appendChild(document.createTextNode(' Driver aids in these drives: ' + (results.aids ? 'mild' : 'none') + '.'));
  const n = changedCount(), names = results.runsOf(ids);
  sub.appendChild(document.createTextNode(' ' + names.length + ' run' + (names.length === 1 ? '' : 's') + ', telemetry digest ' + results.digest(ids) + '. ' + (results.stale ? 'The settings have changed since this was measured. ' : '') + (n ? n + ' setting' + (n === 1 ? ' differs' : 's differ') + ' from the defaults.' : 'Default settings.') + (PUB && !n && !results.stale && !ids && ran.length === DRIVE_IDS.length ? (results.digest(null) === PUB.digest ? ' Identical to the published run.' : ' The published run has digest ' + PUB.digest + '.') : '')));
  const box = $('res-table'); box.textContent = ''; box.appendChild(T.node); box.scrollTop = 0;
  const sel = $('res-file'); sel.textContent = ''; for (const nm of names) { const o = document.createElement('option'); o.value = nm; o.textContent = nm + '.csv'; sel.appendChild(o); }
  $('res-again').hidden = !ids && ran.length !== DRIVE_IDS.length; $('res-msg').textContent = '';
  $('results').hidden = false;
}
$('res-close').addEventListener('click', () => { $('results').hidden = true; mode = 'menu'; menu.open(true, 'drives'); });
$('res-again').addEventListener('click', () => startDrives(shown.ids || DRIVE_IDS));
$('res-json').addEventListener('click', async () => { $('res-msg').textContent = 'Saving'; $('res-msg').textContent = await saveFile('browser-round3-results.json', JSON.stringify(results.resultsJSON(TARGET_SETS[S.tset]), null, 1) + '\n'); });
$('res-tel').addEventListener('click', async () => { const nm = $('res-file').value, T = results.runs[nm]; if (!T) return; $('res-msg').textContent = 'Saving'; $('res-msg').textContent = await saveFile(nm + '.csv', T.toCSV()); });
$('res-zip').addEventListener('click', async () => {
  const msg = $('res-msg'); msg.textContent = 'Packing the files';
  try {
    const set = TARGET_SETS[S.tset], files = [{ name: 'round3/results.json', text: JSON.stringify(results.resultsJSON(set), null, 1) + '\n' }, { name: 'round3/settings.json', text: JSON.stringify(settingsJSON(params, tuneName(), set, results.aids), null, 1) + '\n' }].concat(results.csvFiles(shown.ids, 'round3/telemetry/'));
    const z = await zip(files); msg.textContent = await saveFile('browser-round3-' + (shown.ids ? shown.ids.join('-') : 'all-drives') + '.zip', new Blob([z], { type: 'application/zip' }));
  } catch (e) { msg.textContent = 'Could not build the zip here. Use the single files instead.'; }
});
$('drv-stop').addEventListener('click', () => stopDrives());
function drivesNote() {
  const n = changedCount(), total = 560;                              // seconds of driving in a full run with the default car
  $('runall-note').textContent = S.dspeed === 0 ? 'about ' + Math.round(total / 60) + ' minutes in real time' : S.dspeed === 1 ? 'about ' + Math.round(total / 240) + ' minutes at 4x' : 'a few seconds at Fastest';
  $('drives-note').textContent = (n ? n + ' setting' + (n === 1 ? ' differs' : 's differ') + ' from the defaults, so the numbers will differ from the published run. ' : S.daids ? 'Default settings: a full run should reproduce the published numbers exactly. ' : 'Default settings, but with the driver aids off in the drives: the published run uses the mild aids, so the numbers will differ. ') + (results.any ? (results.stale ? 'The latest results were measured before the last change of settings.' : 'Latest results are kept until the page is closed.') : '');
  $('b-lastres').hidden = !results.any;
}

function resize() {
  const w = window.innerWidth, h = window.innerHeight, pr = Math.min(window.devicePixelRatio || 1, QUAL[S.gfx].dpr) * resScale;
  renderer.setPixelRatio(pr); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); perf.scale = pr;
}
window.addEventListener('resize', resize);
document.addEventListener('visibilitychange', () => { last = performance.now(); if (document.hidden) audio.suspend(true); else if (mode !== 'menu') audio.suspend(false); });

// ---- helpers shared by the frame
const v3 = new THREE.Vector3(), v3b = new THREE.Vector3(), qI = new THREE.Quaternion(), qA = new THREE.Quaternion(), qB = new THREE.Quaternion(), org = [0, 0, 0], m4 = new THREE.Matrix4(), eul = new THREE.Euler();
const fwdV = new THREE.Vector3(), leftV = new THREE.Vector3(), upV = new THREE.Vector3();
const local = (x, y, z, out) => out.set(org[0] + leftV.x * x + upV.x * y + fwdV.x * z, org[1] + leftV.y * x + upV.y * y + fwdV.y * z, org[2] + leftV.z * x + upV.z * y + fwdV.z * z);
const LAMP_RGB = [1, 0.5, 0.1];

function handle(ev) {
  for (const a of ev) {
    if (a === 'menu') {
      if (!$('export').hidden) { $('export').hidden = true; continue; }
      if (mode === 'test') { stopDrives(); continue; }
      if (mode === 'testdone') { $('results').hidden = true; mode = 'menu'; menu.open(true, 'drives'); continue; }
      if (menu.isOpen) { if (started && world === 'town') { menu.open(false); mode = lastMode; audio.suspend(false); } }
      else { lastMode = mode === 'menu' ? 'drive' : mode; mode = 'menu'; menu.open(true); audio.suspend(true); }
      continue;
    }
    if (a === 'tune') { tuning.open(!tuning.isOpen); continue; }
    if (mode === 'menu' || mode === 'test' || mode === 'testdone') continue;   // a scripted drive takes no player input
    if (a === 'up') pendUp = true; else if (a === 'down') pendDown = true;
    else if (a === 'cam') cam.toggle();
    else if (a === 'repair') { pcar.repair(); sim.player.dmg.reset(); toast('Repaired'); audio.click(true); }
    else if (a === 'reset') { sim.recover(); if (walker.state === 'foot') walker.placeBeside(-1, 0.9); else walker.seat(); stepFocus(); cam.reset(subject()); if (mode === 'demo') auto.begin(); toast('Back on the road'); }
    else if (a === 'enter') { if (mode !== 'drive') toast('Take the wheel first: press a driving key'); else { const why = walker.press({ round: S.side === 1 }); if (why && why !== 'busy') toast(why); } }
    else if (a === 'police') startChase();
    else if (a === 'weather') applySetting('wet', (S.wet + 1) % 3);
    else if (a === 'tod') applySetting('tod', (S.tod + 1) % 3);
    else if (a === 'gearbox') applySetting('auto', S.auto ? 0 : 1);
    else if (a === 'assist') applySetting('assists', S.assists ? 0 : 1);
    else if (a === 'lights') { lightsMode = (lightsMode + 1) % 3; toast(['Headlamps: automatic', 'Headlamps: on', 'Headlamps: off'][lightsMode]); audio.click(false); }
    else if (a === 'wipers') { wiperMode = (wiperMode + 1) % 3; toast(['Wipers: automatic', 'Wipers: on', 'Wipers: off'][wiperMode]); audio.click(false); }
    else if (a === 'indL') { ind = ind === 1 ? 0 : 1; hazard = false; indArmed = false; audio.click(true); }
    else if (a === 'indR') { ind = ind === -1 ? 0 : -1; hazard = false; indArmed = false; audio.click(true); }
    else if (a === 'hazard') { hazard = !hazard; ind = 0; audio.click(true); }
  }
}
let lastMode = 'drive', renderMs = 0;
// the demo driver has wedged itself somewhere: mend the car and set it back on the road
function rescue() { sim.recover(); pcar.repair(); sim.player.dmg.reset(); auto.begin(); cam.reset(car); }
// The test button for the police chase (key Y, or the button on the menu).
function startChase() { if (police.test()) toast('Police chase started (test). Lose its line of sight for 20 seconds to get away.', 4200); else toast(police.state === 'chase' ? 'A chase is already on' : 'The police car is not ready yet: try again in a few seconds'); }
// what the camera follows: the car, or the person once they are out of it (a blend while getting in and out)
const subject = () => (walker.state === 'drive' ? car : walker.focus);
function stepFocus() { walker.step(0, null, 0); wPrev[0] = walker.x; wPrev[1] = walker.y; wPrev[2] = walker.z; wPrev[3] = walker.heading; }
const wPrev = [0, 0, 0, 0], doorWas = [0, 0]; let stepN = 0, chaseResult = null;
// One physics step of everything, in the order the tests use: the police car decides, the player drives or walks,
// the world moves, the camera follows. di: driving input; lookBack, lookX, lookY: the camera's buttons and stick.
function stepWorld(di, lookBack = false, lookX = 0, lookY = 0) {
  police.update(STEP);
  const driving = walker.state === 'drive';
  if (driving && di) sim.drive(di, STEP); else sim.park();
  wPrev[0] = walker.x; wPrev[1] = walker.y; wPrev[2] = walker.z; wPrev[3] = walker.heading;
  walker.step(STEP, driving || mode !== 'drive' ? null : input.stepWalk(), cam.yaw + cam.free);
  sim.step(STEP);
  cam.footK = 1 - walker.focus.k;
  cam.step(STEP, walker.state === 'drive' ? car : walker.focus, lookBack, lookX, lookY);
  afterStep();
}
// how loud and on which side something at x, z is for the camera: [0..1, -1 left .. 1 right]
const HEAR = [0, 0];
function hear(x, z, range) { const dx = x - camera.position.x, dz = z - camera.position.z, d = Math.hypot(dx, dz), k = clamp01(1 - d / range); HEAR[0] = k * k; HEAR[1] = d > 1 ? clamp((-dx * cam.fwd.z + dz * cam.fwd.x) / d, -1, 1) : 0; return HEAR; }

// things that follow from one physics step: damage, impact sound, horns, doors, footsteps, splashes
function afterStep() {
  for (const im of sim.impacts) {
    // the first touch of an impact carries its stage; the dent it leaves is sized by the closing speed
    if (im.kind !== 'crate' && im.st >= 1) { const d = pcar.impact(im.lx, im.ly, im.lz, im.dx, im.dz, dentDepth(im.mph), im.st); if (d > 0.004) for (let i = 0; i < 4 + im.st * 3; i++) parts.spawn(im.wx, im.wy, im.wz, (Math.random() - 0.5) * 4 + im.dx * 0, 1 + Math.random() * 2.5, (Math.random() - 0.5) * 4, 0.5 + Math.random() * 0.5, 0.05, 0.03, 0.75, 0.75, 0.7, 0.9, 9, 0.6, 0); }
    if (im.v > 0.5) { audio.impact(im.v, im.kind); cam.impact(im.v); }
  }
  sim.impacts.length = 0;
  for (const e of sim.events) {
    if (e.type === 'horn') { const h = hear(e.x, e.z, 75); if (h[0] > 0.01) audio.honk(0.25 + 0.75 * h[0], h[1], e.dur); }
    else if (e.type === 'hit') {
      if (e.car === sim.player) { if (e.st >= 3) toast('The car will not drive on. R repairs it.', 3200); }
      else if (e.other !== sim.player && e.mph > 1.5) { const h = hear(e.x, e.z, 70); if (h[0] > 0.02) audio.impact(e.mph / MPH, e.kind, h[0]); }      // someone else's crash, heard from a distance
    }
  }
  // the end of a chase is the one thing said in words (the police car decides it before the world's step, so it is read from the car, not from the events)
  if (police.result !== chaseResult) { chaseResult = police.result; if (chaseResult) toast(chaseResult.result === 'caught' ? 'Caught' : 'You got away', 2600); }
  const d = pcar.dmg;
  if (d.justBroke) { audio.glass(); const p = pcar.L[d.justBroke].getWorldPosition(v3); for (let i = 0; i < 14; i++) parts.spawn(p.x, p.y, p.z, (Math.random() - 0.5) * 5, Math.random() * 3, (Math.random() - 0.5) * 5, 0.5 + Math.random() * 0.6, 0.035, 0.02, 1, 0.95, 0.85, 1, 9, 0.4, 1); d.justBroke = null; }
  if (d.crack) { audio.glass(); const k = d.crack === 'front' ? 'glassFront' : d.crack === 'rear' ? 'glassRear' : 'glassSide', m = pcar.parts[k].material; m.opacity = 0.78; m.roughness = 0.55; m.color.setHex(0x9aa4a6); d.crack = null; }
  // doors and footsteps
  for (let i = 0; i < 2; i++) { const o = walker.door[i]; if (o > 0 && doorWas[i] === 0) audio.door(false); else if (o === 0 && doorWas[i] > 0) audio.door(true); doorWas[i] = o; }
  if (walker.moving) { const n = Math.floor(walker.gait / Math.PI); if (n !== stepN) { stepN = n; audio.step(env.wet > 0); } }
  if (car.kerbHit > 1.3 && time - lastKerb > 0.12) { audio.kerb(car.kerbHit); cam.kick = Math.min(0.03, cam.kick + car.kerbHit * 0.0025); lastKerb = time; }
  if (car.shiftEvent) { audio.shift(); car.shiftEvent = 0; }
  if (car.limiterEvent) car.limiterEvent = 0;
  const hb = car.ctl.handbrake > 0.5; if (hb && !hbWas) audio.ratchet(); hbWas = hb;
  for (const W of car.wheels) { const p = W.puddle > 0.45 && Math.abs(car.speed) > 3.5; if (p && !W.inPud && time - lastSplash > 0.08) { audio.splash(0.12 + Math.abs(car.speed) * 0.012); lastSplash = time; const side = W.left ? 1 : -1; for (let i = 0; i < 16; i++) { const out = 1.5 + Math.random() * 3.5, up = 1 + Math.random() * 2.6; parts.spawn(W.cx, W.cy - 0.2, W.cz, leftV.x * side * out + car.vel[0] * 0.35, up, leftV.z * side * out + car.vel[2] * 0.35, 0.45 + Math.random() * 0.4, 0.12, 0.7, sprayCol.r, sprayCol.g, sprayCol.b, 0.2, 6, 1.2, 0); } } W.inPud = p; }
  if (mode === 'drive') { pendUp = pendDown = false; }
}
const sprayCol = new THREE.Color();
// scratch for the police car's pose, the camera's subject, the siren, the light at the edge of the screen
const qP = new THREE.Quaternion(), pL = new THREE.Vector3(), pU = new THREE.Vector3(), pF = new THREE.Vector3(), pO = [0, 0, 0], camO = [0, 0, 0], SIREN = { near: 0, pan: 0 };
const heatEl = document.getElementById('heat'); let heatEdge = '';

// Frame-time measurement. Frames of a demo lap are drawn back to back, first as the game starts (dusk, wet)
// and then at its heaviest (night, heavy rain). Each frame is followed by a one-pixel read that waits for the
// graphics card to finish it, so the number is the real cost of a frame and does not depend on the screen's
// refresh rate or on the tab being in front.
const BENCH_FRAMES = 450, BENCH_WARM = 40, benchPx = new Uint8Array(4), benchCh = new MessageChannel();
const BENCH_LEGS = [{ name: 'dusk, wet road (how it starts)', wet: 1, tod: 1 }, { name: 'night, heavy rain, the police car chasing with its lights on (the heaviest)', wet: 2, tod: 2, chase: true }];
benchCh.port1.onmessage = () => benchFrame();
function benchLeg(i) { const L = BENCH_LEGS[i]; bench.leg = i; bench.n = 0; env.wet = S.wet = L.wet; S.tod = L.tod; duskDrift = 0; core.apply(L.tod, L.wet, 0, true); bench.legs[i] = { samples: [], cpu: 0, sim: 0 }; if (L.chase) police.test(); }
function startBench() {
  if (bench.on) return;
  bench.on = true; bench.t0 = performance.now(); bench.legs = []; bench.restore = { wet: S.wet, tod: S.tod, auto: S.auto, mode: started ? (mode === 'menu' ? lastMode : mode) : 'menu', scale: resScale, lights: lightsMode };
  resScale = 1; resize(); lightsMode = 1; car.auto = true; mode = 'demo'; started = true; walker.seat(); sim.recover(); pcar.repair(); sim.player.dmg.reset(); auto.begin(); cam.footK = 0; cam.reset(car); menu.open(false);
  benchLeg(0); toast('Measuring frame time'); benchCh.port2.postMessage(0);
}
function benchFrame() {
  if (!bench.on) return;
  const gl = renderer.getContext(), t0 = performance.now(), L = bench.legs[bench.leg];
  for (let k = 0; k < 2; k++) stepWorld(auto.update(STEP));   // one 60 Hz frame of game time
  if (auto.stuck > 3.5) rescue();
  const t1 = performance.now(); time += 1 / 60; U.uTime.value = time;
  draw(1 / 60, 1);
  const t2 = performance.now();
  gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, benchPx);                                            // blocks until the frame is really drawn
  const t3 = performance.now();
  if (bench.n >= BENCH_WARM) { L.samples.push(t3 - t0); L.cpu += t2 - t0; L.sim += t1 - t0; }
  bench.n++;
  const over = t3 - bench.t0 > 60000;
  if (bench.n >= BENCH_FRAMES + BENCH_WARM || over) { if (bench.leg + 1 < BENCH_LEGS.length && !over) benchLeg(bench.leg + 1); else { endBench(); return; } }
  benchCh.port2.postMessage(0);
}
function endBench() {
  bench.on = false;
  let gpu = 'graphics card not reported'; try { const gl = renderer.getContext(), e = gl.getExtension('WEBGL_debug_renderer_info'); if (e) gpu = gl.getParameter(e.UNMASKED_RENDERER_WEBGL); } catch (e) { /* not exposed */ }
  const sz = renderer.getDrawingBufferSize(new THREE.Vector2()), f = (v) => v.toFixed(1).padStart(5);
  let text = 'Laps drawn back to back, ' + sz.x + ' x ' + sz.y + ', picture ' + ['Low', 'Medium', 'High'][S.gfx] + '\n';
  bench.legs.forEach((L, i) => { const s = L.samples.slice().sort((a, b) => a - b), n = s.length || 1, avg = s.reduce((a, b) => a + b, 0) / n, p99 = s[Math.min(n - 1, Math.floor(n * 0.99))] || 0;
    text += `\n${BENCH_LEGS[i].name}, ${s.length} frames\n  average  ${f(avg)} ms  (room for ${(1000 / avg).toFixed(0)} frames a second)\n  99th pct ${f(p99)} ms, slowest ${f(s[n - 1] || 0)} ms\n  script ${(L.cpu / n).toFixed(2)} ms (physics ${(L.sim / n).toFixed(2)}), graphics card ${(avg - L.cpu / n).toFixed(2)} ms\n`; });
  text += `\n${perf.calls} draw calls, ${(perf.tris / 1000).toFixed(0)}k triangles\n${gpu}\nThis is what each frame costs with nothing held back. In play the browser paces frames to the screen, so 60 a second needs 16.7 ms or less here.`;
  document.getElementById('bn-text').textContent = text; document.getElementById('bench').hidden = false; window.QR.benchResult = text;
  const r = bench.restore; env.wet = S.wet = r.wet; S.tod = r.tod; duskDrift = 0; car.auto = !!r.auto; lightsMode = r.lights; resScale = r.scale; resize(); core.apply(S.tod, S.wet, 0, true); if (r.mode === 'menu') { mode = 'menu'; menu.open(true); } else mode = r.mode; menu.sync(); last = performance.now(); acc = 0;
}

// Where a frame's time goes: one still frame at night in heavy rain, drawn many times over with one thing
// switched off at a time. Useful when a machine falls short, to see what to turn down.
async function profile() {
  if (bench.on) return; bench.on = true;
  const gl = renderer.getContext(), keep = { wet: S.wet, tod: S.tod, scale: resScale, lights: lightsMode, mode, started }, pause = () => new Promise((r) => setTimeout(r, 40));
  document.getElementById('bn-text').textContent = 'Measuring: about fifteen seconds'; await pause();
  resScale = 1; resize(); env.wet = S.wet = 2; S.tod = 2; duskDrift = 0; lightsMode = 1; core.apply(2, 2, 0, true);
  walker.seat(); cam.footK = 0; car.reset(-22, -1.65, Math.PI / 2); sim.proxy.sync(); cam.reset(car); mode = 'demo';
  for (let i = 0; i < 14; i++) draw(1 / 60, 1);
  const measure = (n) => { for (let i = 0; i < 8; i++) renderer.render(scene, camera); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, benchPx); const t0 = performance.now(); for (let i = 0; i < n; i++) { renderer.render(scene, camera); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, benchPx); } return (performance.now() - t0) / n; };
  // a graphics card speeds up over the first second or two of work, so warm it first and measure every
  // change against a fresh reading of the full frame taken just before it
  measure(140); await pause();
  const rows = [], add = async (label, on, off) => { const base = measure(50); on(); await pause(); const v = measure(50); off(); await pause(); rows.push([label, base, v]); };
  await add('a quarter of the pixels', () => { resScale = 0.5; resize(); }, () => { resScale = 1; resize(); });
  const fx = [rain.lines, parts.pts, streaks.mesh, glows.mesh];
  await add('rain, spray, glows, road reflections', () => fx.forEach((o) => { o.visible = false; }), () => fx.forEach((o) => { o.visible = true; }));
  const lampOn = U.uLampOn.value, wet = U.uWet.value, rn = U.uRain.value;
  await add('street lamps', () => { U.uLampOn.value = 0; }, () => { U.uLampOn.value = lampOn; });
  await add('wet surfaces and puddles', () => { U.uWet.value = 0; U.uRain.value = 0; }, () => { U.uWet.value = wet; U.uRain.value = rn; });
  const remat = () => scene.traverse((o) => { if (o.material && o.material.isMaterial) o.material.needsUpdate = true; });
  await add('shadows', () => { renderer.shadowMap.enabled = false; core.sun.castShadow = core.spot.castShadow = false; remat(); measure(6); }, () => { applyQuality(); measure(6); });
  const full = rows.reduce((a, r) => a + r[1], 0) / rows.length, sz = renderer.getDrawingBufferSize(new THREE.Vector2());
  const text = 'One still frame at night in heavy rain, ' + sz.x + ' x ' + sz.y + '\nthe whole frame' + full.toFixed(2).padStart(31) + ' ms\n' + rows.map((r) => (r === rows[0] ? 'with ' : 'without ') .concat(r[0]).padEnd(46) + r[2].toFixed(2).padStart(6) + ' ms  (saves ' + Math.max(0, r[1] - r[2]).toFixed(2) + ')').join('\n') + '\nEach line is measured against the whole frame drawn just before it. Drawn back to back with nothing shown on screen, so it is lower than the lap figure, which also pays for putting each frame on the screen.';
  env.wet = S.wet = keep.wet; S.tod = keep.tod; lightsMode = keep.lights; resScale = keep.scale; resize(); core.apply(S.tod, S.wet, 0, true); sim.recover(); cam.reset(car); mode = keep.mode; menu.sync();
  document.getElementById('bn-text').textContent = text; window.QR.profileResult = text; bench.on = false; last = performance.now(); acc = 0;
}
document.getElementById('bn-prof').addEventListener('click', () => { profile(); });

// Physics runs at a fixed 120 steps a second, apart from drawing. Each frame runs as many 1/120 s steps as the
// time owed, carries the remainder over, and stops at MAX_STEPS so a slow frame cannot spiral. Keys are ramped and
// the camera is moved inside the same steps, so nothing the car or camera does depends on the frame time.
const MAX_STEPS = 14;
// what a test's scripted driver fills in (see window.QR.script): hand input, so it gets the steering help a player gets
const hookInp = { steer: 0, throttle: 0, brake: 0, handbrake: 0, up: false, down: false, back: false, horn: false, direct: false, analog: true };
function frame(now) {
  requestAnimationFrame(frame); if (bench.on) { last = now; return; }                    // the measurement drives its own frames
  const f0 = performance.now(); renderMs = 0;
  const raw = (now - last) / 1000; last = now; const dt = Math.min(0.1, Math.max(0, raw));
  if (raw > 0 && raw < 1) { perf.ms += (raw * 1000 - perf.ms) * 0.08; perf.fps = 1000 / perf.ms; }
  time += dt; U.uTime.value = time;
  const running = mode === 'drive' || mode === 'demo';
  input.poll(); handle(input.take());
  if (window.QR.script) window.QR.script(hookInp, dt);                                  // test hook: a scripted driver in place of keys and controller (town only)
  if (mode === 'demo' && input.wants()) { mode = 'drive'; car.auto = !!S.auto; toast('You have the wheel'); }
  if (walker.state !== 'drive' && mode === 'demo') walker.seat();
  let alpha = 1;
  if (mode === 'test') { const t0 = performance.now(); alpha = stepDrives(dt); perf.sim += (performance.now() - t0 - perf.sim) * 0.1; }
  else if (running && !window.QR.hold) {                                                 // QR.hold: a test freezes the world to take a picture
    acc += dt; let steps = 0; const t0 = performance.now();
    while (acc >= STEP && steps < MAX_STEPS) {
      let di;
      if (mode === 'demo') di = auto.update(STEP);
      else if (window.QR.script) di = hookInp;
      else if (walker.state !== 'drive') di = null;                                       // on foot: the walker reads the keys or the stick itself
      else { input.spin = Math.max(car.wheels[0].slipRatio, car.wheels[1].slipRatio); input.foot = !car.assists; di = input.step(STEP); di.up = pendUp; di.down = pendDown; }
      stepWorld(di, mode === 'drive' && input.lookBack, mode === 'drive' ? input.lookX : 0, mode === 'drive' ? input.lookY : 0); steps++; acc -= STEP;
    }
    if (steps >= MAX_STEPS) acc = 0;
    if (mode === 'demo' && auto.stuck > 3.5) rescue();
    perf.sim += (performance.now() - t0 - perf.sim) * 0.1;
    alpha = acc / STEP;
  }
  draw(dt, alpha);
  perf.js += (performance.now() - f0 - renderMs - perf.js) * 0.1; perf.gpu += (renderMs - perf.gpu) * 0.1;   // script time without the draw submission, and the submission itself
  // hold 60 fps: shave the render scale if frames run long, give it back when there is room
  if (running || mode === 'test') { if (perf.ms > 19) { slowT += dt; fastT = 0; if (slowT > 2 && resScale > 0.6) { resScale = Math.max(0.6, resScale - 0.1); resize(); slowT = 0; } } else if (perf.ms < 13) { fastT += dt; slowT = 0; if (fastT > 6 && resScale < 1) { resScale = Math.min(1, resScale + 0.05); resize(); fastT = 0; } } else { slowT = 0; fastT = 0; } }
  screenNotes();
}
// what is on screen besides the instruments: which input is active, the controller note, the live readout
let noteKey = '', padBlocked = false;
// The four cases a controller can be in, as a short line for the driving screen and a full one for Controls.
function padState() {
  if (input.pad) return { short: '', long: 'Controller in use: ' + String(input.padId || 'unnamed').replace(/\s*\(.*$/, '').slice(0, 40) + '.' };
  if (input.padOdd) return { short: 'A controller is connected, but not in the standard layout, so it is not used', long: 'A controller is connected, but not in the standard layout, so it is not used. The keyboard works.' };
  if (padBlocked) return { short: 'No controller in this view: see Controls', long: 'This view does not let the page see a controller. On the menu, press "Save this page to play with a controller" and open the saved copy in Chrome or Edge. The keyboard works here.' };
  return { short: 'Controller not detected yet: press any button on it', long: (LOCAL ? 'This is a saved copy of the page, so a controller can be used. ' : '') + 'Controller not detected yet: plug it in and press any button on it.' };
}
function screenNotes() {
  const scripted = mode === 'test', show = mode === 'drive' || mode === 'demo' || scripted;
  const dev = scripted ? 'Script' : mode === 'demo' ? 'Demo driver' : input.device;
  const P = padState(), key = show + '|' + dev + '|' + P.long;
  if (key !== noteKey) { noteKey = key; $('inputnote').hidden = !show; $('in-dev').textContent = dev; $('in-pad').textContent = P.short; $('padnote').textContent = P.long; }
  if (scripted && session && lastRow) readout.set(session, lastRow, sessionIds.length > 1 ? 'drive ' + (session.di + 1) + ' of ' + sessionIds.length : '');
}

function draw(dt, alpha) {
  const p = car.p, d = car.d, P = car.prev;
  // ---- time of day and weather
  if (world === 'test') core.apply(0, 0, dt, false);                           // the test ground is always dry daylight
  else { if (S.tod === 1 && mode !== 'menu') duskDrift = Math.min(1, duskDrift + dt / 330); core.apply(S.tod === 1 ? 1 + duskDrift * 0.85 : S.tod, S.wet, dt, false); }
  const night = pal.night, wetF = core.wetF, rainF = core.rainF;
  // ---- the car: interpolate between the last two physics states
  qA.set(P.q[0], P.q[1], P.q[2], P.q[3]); qB.set(car.q[0], car.q[1], car.q[2], car.q[3]); qI.copy(qA).slerp(qB, alpha);
  v3.set(lerp(P.pos[0], car.pos[0], alpha), lerp(P.pos[1], car.pos[1], alpha), lerp(P.pos[2], car.pos[2], alpha));
  leftV.set(1, 0, 0).applyQuaternion(qI); upV.set(0, 1, 0).applyQuaternion(qI); fwdV.set(0, 0, 1).applyQuaternion(qI);
  org[0] = v3.x - upV.x * p.cgHeight - fwdV.x * d.zcg; org[1] = v3.y - upV.y * p.cgHeight - fwdV.y * d.zcg; org[2] = v3.z - upV.z * p.cgHeight - fwdV.z * d.zcg;
  pcar.group.position.set(org[0], org[1], org[2]); pcar.group.quaternion.copy(qI);
  for (let i = 0; i < 4; i++) { const W = car.wheels[i], w = pcar.wheels[i]; w.piv.position.set(W.lx, W.ly0 + lerp(P.s[i], W.s, alpha) + p.cgHeight, W.lz + d.zcg); w.piv.rotation.y = lerp(P.steer[i], W.steer, alpha); w.sp.rotation.x = lerp(P.ang[i], W.ang, alpha); }
  pcar.steerWheel.rotation.z = -car.steer * p.steerRatio;
  const heading = Math.atan2(fwdV.x, fwdV.z);
  // doors, and whoever is or is not in the driving seat
  pcar.setDoor(0, walker.door[0]); pcar.setDoor(1, walker.door[1]);
  { const seated = walker.state === 'drive' || walker.sit >= 0.97; pcar.parts.driver.visible = seated; pcar.parts.driver.position.x = walker.seatX + 0.36; }
  // the player on foot, blended between physics steps like the car
  const wx = lerp(wPrev[0], walker.x, alpha), wy = lerp(wPrev[1], walker.y, alpha), wz = lerp(wPrev[2], walker.z, alpha), fk = walker.state === 'drive' ? 1 : walker.focus.k;
  wfig.update(wx, wy, wz, wPrev[3] + angDiff(walker.heading, wPrev[3]) * alpha, walker, dt);
  // where the camera's subject is drawn: the car, the walker, or between the two while getting in or out
  camO[0] = lerp(wx, org[0], fk); camO[1] = lerp(wy, org[1], fk); camO[2] = lerp(wz, org[2], fk);
  // ---- the police car: the same pose maths as the player's car
  let polLit = 0;
  { const v = police.F.veh, Q = v.prev, pp = v.p, pd = v.d;
    qA.set(Q.q[0], Q.q[1], Q.q[2], Q.q[3]); qB.set(v.q[0], v.q[1], v.q[2], v.q[3]); qP.copy(qA).slerp(qB, alpha);
    pL.set(1, 0, 0).applyQuaternion(qP); pU.set(0, 1, 0).applyQuaternion(qP); pF.set(0, 0, 1).applyQuaternion(qP);
    const cx = lerp(Q.pos[0], v.pos[0], alpha), cy = lerp(Q.pos[1], v.pos[1], alpha), cz = lerp(Q.pos[2], v.pos[2], alpha);
    pO[0] = cx - pU.x * pp.cgHeight - pF.x * pd.zcg; pO[1] = cy - pU.y * pp.cgHeight - pF.y * pd.zcg; pO[2] = cz - pU.z * pp.cgHeight - pF.z * pd.zcg;
    pol.group.position.set(pO[0], pO[1], pO[2]); pol.group.quaternion.copy(qP);
    for (let i = 0; i < 4; i++) { const W = v.wheels[i], w = pol.wheels[i]; w.piv.position.set(W.lx, W.ly0 + lerp(Q.s[i], W.s, alpha) + pp.cgHeight, W.lz + pd.zcg); w.piv.rotation.y = lerp(Q.steer[i], W.steer, alpha); w.sp.rotation.x = lerp(Q.ang[i], W.ang, alpha); }
    polLit = pol.flash(police.lights, time);
  }
  sigs.update(sim.time);
  // damaged bumpers hang from one end and swing with the car
  { const dm = pcar.dmg; dm.wobV += (-dm.wob * 90 - dm.wobV * 5 + car.accLong * 0.5 + (car.kerbHit > 1 ? car.kerbHit : 0)) * dt; dm.wob += dm.wobV * dt; dm.wob = clamp(dm.wob, -1, 1);
    if (dm.hangF) { pcar.parts.bumperF.rotation.z = dm.hangF * (0.11 + dm.wob * 0.03); pcar.parts.bumperF.rotation.y = -dm.hangF * 0.05; pcar.parts.bumperF.position.y = -0.03; }
    if (dm.hangR) { pcar.parts.bumperR.rotation.z = dm.hangR * (0.1 + dm.wob * 0.03); pcar.parts.bumperR.position.y = -0.03; } }

  // ---- lamps, indicators, wipers
  const lampsOn = lightsMode === 1 || (lightsMode === 0 && night > 0.2), braking = car.ctl.brake > 0.03, rev = car.gearSel === -1, blink = (time * 1.45) % 1 < 0.5;
  if (ind !== 0 && !hazard) { if (Math.abs(car.steer) > 0.2) indArmed = true; else if (indArmed && Math.abs(car.steer) < 0.04) { ind = 0; indArmed = false; } }
  const il = (ind === 1 || hazard) && blink, ir = (ind === -1 || hazard) && blink;
  if ((ind !== 0 || hazard) && blink !== draw.blink) audio.click(blink); draw.blink = blink;
  const L = pcar.L, br = pcar.dmg.broken, setL = (k, r, g, b) => { if (br[k]) L[k].material.color.setRGB(0.02, 0.02, 0.02); else L[k].material.color.setRGB(r, g, b); };
  // unlit lenses still catch the daylight: they are not emitters then, so their colour follows the sky
  const dayK = 0.12 + 0.88 * (1 - night) * (1 - night), hl = lampsOn ? 3.4 : 0.6 * dayK; setL('headL', hl, hl * 0.97, hl * (lampsOn ? 0.8 : 0.95)); setL('headR', hl, hl * 0.97, hl * (lampsOn ? 0.8 : 0.95));
  const tl = braking ? 3.6 : lampsOn ? 0.75 : 0.42 * dayK; setL('tailL', tl, tl * 0.03, tl * 0.02); setL('tailR', tl, tl * 0.03, tl * 0.02);
  const io = 0.62 * dayK; setL('indFL', il ? 3 : io, il ? 1.5 : io * 0.42, 0.01); setL('indRL', il ? 3 : io, il ? 1.5 : io * 0.42, 0.01); setL('indFR', ir ? 3 : io, ir ? 1.5 : io * 0.42, 0.01); setL('indRR', ir ? 3 : io, ir ? 1.5 : io * 0.42, 0.01);
  const ro = 0.6 * dayK; setL('revL', rev ? 3 : ro, rev ? 3 : ro, rev ? 2.8 : ro); setL('fogR', lampsOn ? 0.3 : 0.3 * dayK, 0.01, 0.01);
  const headN = lampsOn ? (br.headL ? 0 : 1) + (br.headR ? 0 : 1) : 0;
  local(0, 0.66, 2.05, core.spot.position); local(0, 0.1, 24, core.spot.target.position); core.spot.target.updateMatrixWorld();
  core.spot.intensity = headN * 190 * (0.25 + 0.75 * smoothstep(0.0, 0.5, night + 0.15));
  U.uBeamPos.value.copy(core.spot.position); U.uBeamDir.value.copy(fwdV); U.uBeamOn.value = headN * 0.5;
  // Wipers: each has its own phase. The front pair run together; the rear one rests between sweeps in light rain.
  const wipeOn = wiperMode === 1 || (wiperMode === 0 && rainF > 0.1);
  for (let i = 0; i < 3; i++) {
    const w = wipe[i], rear = i === 2, per = rear ? (rainF > 0.8 ? 1.5 : 1.9) : (rainF > 0.8 ? 0.85 : 1.35);
    if (w.ph > 0 || (wipeOn && w.rest <= 0)) { const before = w.ph; w.ph += dt / per; w.since = 0; if (w.ph >= 1) { w.ph = 0; w.rest = rear ? (rainF > 0.8 ? 0.6 : 2.6) : 0; } if (i === 0 && ((before < 0.5 && w.ph >= 0.5) || w.ph < before)) audio.hit(0.035, 380, 1.2, 0.05, 'lowpass', 0.02, 90); }
    else { w.rest -= dt; w.since += dt; }
    w.per = per; const pw = pcar.wipers[i]; pw.sw.rotation.z = pw.a0 + (pw.a1 - pw.a0) * (0.5 - 0.5 * Math.cos(w.ph * Math.PI * 2));
  }
  glassWet += ((rainF > 0.05 ? 1 : 0) - glassWet) * Math.min(1, dt * (rainF > 0.05 ? 0.5 : 0.07));       // the glass beads up in rain and dries slowly after it
  { const fr = pcar.rainGlass[0].material.uniforms, rr = pcar.rainGlass[1].material.uniforms, rate = 0.35 + 1.5 * rainF;
    fr.uPh.value[0] = wipe[0].ph; fr.uPh.value[1] = wipe[1].ph; fr.uSince.value[0] = wipe[0].since; fr.uSince.value[1] = wipe[1].since; fr.uPer.value[0] = wipe[0].per; fr.uPer.value[1] = wipe[1].per; rr.uPh.value[0] = wipe[2].ph; rr.uSince.value[0] = wipe[2].since; rr.uPer.value[0] = wipe[2].per;
    for (const u of [fr, rr]) { u.uWet.value = glassWet; u.uRate.value = rate; u.uTint.value.copy(pal.fog).lerp(pal.hemiSky, 0.5).multiplyScalar(1.15).addScalar(0.03 + 0.22 * pal.lamp); }
    pcar.rainGlass[0].visible = pcar.parts.glassFront.visible && glassWet > 0.01; pcar.rainGlass[1].visible = pcar.parts.glassRear.visible && glassWet > 0.01; }

  // ---- everything else that moves
  tcars.mLamps.color.setScalar(dayK); tcars.update(groundY, hillSlope, sim.traffic.ai); tcars.setPlayerBlob(org[0], groundY(org[0], org[2]), org[2], qI); tcars.setPlayerBlob(pO[0], groundY(pO[0], pO[2]), pO[2], qP, 1);
  people.update(dt, rainF > 0.1);
  sim.traffic.crates.forEach((b, i) => { eul.set(0, b.yaw, 0); qA.setFromEuler(eul); v3b.set(b.x, groundY(b.x, b.z), b.z); m4.compose(v3b, qA, v3.set(b.hw * 2, b.h, b.hl * 2)); crateMesh.setMatrixAt(i, m4); }); crateMesh.instanceMatrix.needsUpdate = true;
  for (const b of town.boats) { b.m.position.y = -2.32 + Math.sin(time * 0.9 + b.ph) * 0.07; b.m.rotation.z = Math.sin(time * 0.7 + b.ph) * 0.035; b.m.rotation.x = Math.sin(time * 0.5 + b.ph * 2) * 0.02; }
  const beaconOn = (time % 1.1) < 0.55; beaconMesh.material.color.setRGB(beaconOn ? 3.2 : 0.25, beaconOn ? 1.7 : 0.12, 0.05);
  town.mLens.color.setRGB(LAMP_RGB[0] * pal.lamp * 4.5 + 0.05, LAMP_RGB[1] * pal.lamp * 4.5 + 0.04, LAMP_RGB[2] * pal.lamp * 4.5 + 0.03); town.mSign.emissiveIntensity = 0.06 + 0.3 * night;

  // ---- camera
  const subj = subject();
  if (mode === 'menu' && !started) { const a = time * 0.07 + 2.4; camera.position.set(org[0] + Math.sin(a) * 6.4, org[1] + 1.7, org[2] + Math.cos(a) * 6.4); camera.lookAt(org[0], org[1] + 0.8, org[2]); cam.fwd.x = -Math.sin(a); cam.fwd.z = -Math.cos(a); const f = fitFov(50, camera.aspect); if (camera.fov !== f) { camera.fov = f; camera.updateProjectionMatrix(); } }
  else if (mode !== 'menu') cam.apply(camera, alpha, dt, camO, subj);
  if (window.QR.orbit) { const o = window.QR.orbit, c = o.at || org, a = (o.at ? 0 : heading) + o.a; camera.position.set(c[0] + Math.sin(a) * o.d, c[1] + o.h, c[2] + Math.cos(a) * o.d); camera.lookAt(c[0], c[1] + (o.t || 0.7), c[2]); camera.fov = o.fov || 40; camera.updateProjectionMatrix(); }   // test hook: a fixed look at the car or at a point
  core.aimSun(camO[0], camO[1], camO[2]);

  // ---- lights the eye sees: glow sprites and their streaks in the wet road
  glows.begin(); streaks.begin(camera);
  const lampK = pal.lamp, cx = camera.position.x, cz = camera.position.z;
  if (lampK > 0.03) for (const l of lamps) { if (blockedLine(cx, cz, l.hx, l.hz) >= 0) continue; streaks.add(l.hx, l.hy, l.hz, LAMP_RGB[0] * lampK * 1.5, LAMP_RGB[1] * lampK * 1.5, LAMP_RGB[2] * lampK * 1.5, 0.46, 0.85); }
  // static lamp glows are scaled by the lamp level through their colour
  { const c = glows.col, k = lampK * 2.2; for (let i = 0; i < lamps.length; i++) { c[i * 4] = k; c[i * 4 + 1] = k * 0.5; c[i * 4 + 2] = k * 0.1; } }
  // a lamp's reflection in the road is only there for an eye on the side the lamp faces
  const carLight = (x, y, z, r, g, b, size, dirSign, sw, gain) => { local(x, y, z, v3b); glows.add(v3b.x, v3b.y, v3b.z, r, g, b, size, fwdV.x * dirSign, fwdV.y * dirSign, fwdV.z * dirSign, 2.2); if (sw > 0 && ((cx - v3b.x) * fwdV.x + (cz - v3b.z) * fwdV.z) * dirSign > 0.3) streaks.add(v3b.x, v3b.y, v3b.z, r * gain, g * gain, b * gain, sw, 1); };
  if (lampsOn) { if (!br.headL) carLight(0.5, 0.62, 2.03, 2.4, 2.2, 1.7, 0.44, 1, 0.28, 0.42); if (!br.headR) carLight(-0.5, 0.62, 2.03, 2.4, 2.2, 1.7, 0.44, 1, 0.28, 0.42); }
  const tg = braking ? 2.6 : lampsOn ? 0.55 : 0; if (tg > 0) { if (!br.tailL) carLight(0.6, 0.74, -1.93, tg, tg * 0.05, tg * 0.03, braking ? 0.4 : 0.25, -1, 0.1, 0.38); if (!br.tailR) carLight(-0.6, 0.74, -1.93, tg, tg * 0.05, tg * 0.03, braking ? 0.4 : 0.25, -1, 0.1, 0.38); }
  if (il) { carLight(0.73, 0.74, -1.9, 2.2, 1.0, 0.05, 0.3, -1, 0.13, 0.4); carLight(0.72, 0.62, 1.98, 2.2, 1.0, 0.05, 0.3, 1, 0.13, 0.35); }
  if (ir) { carLight(-0.73, 0.74, -1.9, 2.2, 1.0, 0.05, 0.3, -1, 0.13, 0.4); carLight(-0.72, 0.62, 1.98, 2.2, 1.0, 0.05, 0.3, 1, 0.13, 0.35); }
  if (rev) carLight(0.475, 0.74, -1.93, 1.6, 1.6, 1.5, 0.3, -1, 0.13, 0.4);
  // traffic, and the police car's ordinary lamps
  const on = night > 0.2 || rainF > 0.3;
  const carLamps = (b, St, brake, il2, ir2) => {
    const s = Math.sin(b.yaw), c = Math.cos(b.yaw), y = groundY(b.x, b.z), facing = (cx - b.x) * s + (cz - b.z) * c;      // metres the eye is ahead of this car
    const at = (lx, ly, lz) => v3b.set(b.x + c * lx + s * lz, y + ly, b.z - s * lx + c * lz);
    for (const sx of [-1, 1]) {
      if (on) { at(sx * 0.55, 0.62, St.zF); glows.add(v3b.x, v3b.y, v3b.z, 1.8, 1.65, 1.2, 0.38, s, 0, c, 2.2); if (facing > 0.3) streaks.add(v3b.x, v3b.y, v3b.z, 0.85, 0.78, 0.58, 0.26, 1); }
      const tg2 = brake ? 2.3 : on ? 0.5 : 0; if (tg2 > 0) { at(sx * 0.62, 0.74, St.zR); glows.add(v3b.x, v3b.y, v3b.z, tg2, tg2 * 0.05, tg2 * 0.03, brake ? 0.38 : 0.24, -s, 0, -c, 2.2); if (facing < -0.3) streaks.add(v3b.x, v3b.y, v3b.z, tg2, tg2 * 0.05, tg2 * 0.03, 0.11, 0.5); }
      if ((sx > 0 && il2) || (sx < 0 && ir2)) { at(sx * 0.74, 0.7, St.zR + 0.05); glows.add(v3b.x, v3b.y, v3b.z, 2, 0.9, 0.05, 0.3); at(sx * 0.74, 0.62, St.zF - 0.05); glows.add(v3b.x, v3b.y, v3b.z, 2, 0.9, 0.05, 0.3); }
    }
  };
  for (const a of sim.traffic.ai) {
    const b = a.b, dx = b.x - cx, dz = b.z - cz; if (dx * dx + dz * dz > 150 * 150) continue;
    const hz = a.hazard && blink;
    carLamps(b, STYLES[['hatch', 'saloon', 'estate', 'van'][b.style]], a.brake, (a.ind === 1 && blink) || hz, (a.ind === -1 && blink) || hz);
    // a car that has been hit hard smokes from under the bonnet
    if (a.smoke > 0 && mode !== 'menu' && Math.random() < dt * 22 * a.smoke) { const s2 = Math.sin(b.yaw), c2 = Math.cos(b.yaw), g = 0.75 - 0.5 * a.smoke; parts.spawn(b.x + s2 * 1.45, groundY(b.x, b.z) + 0.9, b.z + c2 * 1.45, b.vx * 0.6, 1 + Math.random(), b.vz * 0.6, 1.5, 0.25, 1.8, g, g, g + 0.02, 0.14, -0.8, 0.8, 0); }
  }
  { const b = police.F.body, dx = b.x - cx, dz = b.z - cz;
    if (dx * dx + dz * dz < 170 * 170) {
      carLamps(b, pol.S, police.F.veh.ctl.brake > 0.03, false, false);
      // the roof lamps: one blue flash at a time, seen from all round, with its streak in a wet road
      if (polLit) { v3b.set(pO[0] + pL.x * 0.33 * polLit + pU.x * pol.barY - pF.x * 0.25, pO[1] + pL.y * 0.33 * polLit + pU.y * pol.barY - pF.y * 0.25, pO[2] + pL.z * 0.33 * polLit + pU.z * pol.barY - pF.z * 0.25); glows.add(v3b.x, v3b.y, v3b.z, 0.5, 1.4, 6, 1.25); streaks.add(v3b.x, v3b.y, v3b.z, 0.25, 0.7, 3, 0.5, 1); }
      const sm = police.F.dmg.smoke; if (sm > 0 && mode !== 'menu' && Math.random() < dt * 22 * sm) { const g = 0.75 - 0.5 * sm; parts.spawn(pO[0] + pF.x * 1.45, pO[1] + 0.9, pO[2] + pF.z * 1.45, b.vx * 0.6, 1 + Math.random(), b.vz * 0.6, 1.5, 0.25, 1.8, g, g, g + 0.02, 0.14, -0.8, 0.8, 0); }
    } }
  // the traffic lights: each lit lamp glows toward the drivers it faces
  for (const q of sigs.points) { if (!sigs.lit[q.k][q.g]) continue; const dx = q.x - cx, dz = q.z - cz; if (dx * dx + dz * dz > 140 * 140) continue; const c = sigs.ON[q.k]; glows.add(q.x, q.y, q.z, c[0] * 0.75, c[1] * 0.75, c[2] * 0.75, 0.42, q.nx, 0, q.nz, 2.2); if ((cx - q.x) * q.nx + (cz - q.z) * q.nz > 0.5) streaks.add(q.x, q.y, q.z, c[0] * 0.3, c[1] * 0.3, c[2] * 0.3, 0.16, 0.6); }
  if (beaconOn) for (const b of beacons) { glows.add(b.x, b.y + 2.42, b.z, 1.6, 0.8, 0.05, 0.7); streaks.add(b.x, b.y + 2.42, b.z, 1.2, 0.6, 0.04, 0.3, 1); }
  if ((time % 5) < 0.35) glows.add(30, 8.2, 210, 3, 3, 2.6, 3.5);                                   // the breakwater light
  if (night > 0.15) for (const sl of town.shopLights) { const dx = cx - sl.x, dz = cz - sl.z, dd = dx * dx + dz * dz; if (dd > 70 * 70 || dx * sl.nx + dz * sl.nz < 0.5) continue; const k = night * sl.glow; streaks.add(sl.x, sl.y, sl.z, 0.4 * k, 0.33 * k, 0.22 * k, sl.w * 0.3, 0.36); }
  glows.end(); streaks.end();

  // ---- rain and particles
  rain.update(camera, mode === 'menu' ? { x: 0, y: 0, z: 0 } : cam.vel, rainF * (rain.quality || 1), cam.fwd);
  sprayCol.copy(pal.fog).lerp(pal.hemiSky, 0.5).multiplyScalar(1.6).addScalar(0.02);
  const spd = Math.abs(car.speed);
  if (mode !== 'menu') {
    if (wetF > 0.2 && spd > 4) for (const W of car.wheels) { if (!W.onGround) continue; const n = spd * wetF * dt * (0.7 + W.puddle * 2.5); if (Math.random() < n) parts.spawn(W.cx - fwdV.x * 0.25, W.cy - 0.18, W.cz - fwdV.z * 0.25, car.vel[0] * 0.45 + (Math.random() - 0.5) * 1.2, 0.5 + Math.random() * 1.5, car.vel[2] * 0.45 + (Math.random() - 0.5) * 1.2, 0.5 + Math.random() * 0.5, 0.18, 0.9 + spd * 0.03, sprayCol.r, sprayCol.g, sprayCol.b, 0.1 + 0.08 * wetF, 1.5, 1.4, 0); }
    if (Math.random() < dt * (5 + car.eng.load * 14)) { local(0.42, 0.24, -1.97, v3b); parts.spawn(v3b.x, v3b.y, v3b.z, car.vel[0] - fwdV.x * 1.5, 0.25, car.vel[2] - fwdV.z * 1.5, 0.9, 0.08, 0.6, sprayCol.r, sprayCol.g, sprayCol.b, 0.07, -0.3, 1.2, 0); }
    { const sm = sim.player.dmg.smoke; if (sm > 0 && Math.random() < dt * (14 + 30 * sm)) { const g = 0.86 - 0.62 * sm; local((Math.random() - 0.5) * 0.9, 0.9, 1.45, v3b); parts.spawn(v3b.x, v3b.y, v3b.z, car.vel[0] * 0.7, 1 + Math.random(), car.vel[2] * 0.7, 1.4 + sm, 0.25, 1.7 + sm, g, g, g + 0.02, 0.13 + 0.12 * sm, -0.8, 0.8, 0); } }
    if (sim.scrape > 0.15 && Math.random() < dt * 90 * sim.scrape) parts.spawn(sim.scrapeAt[0], sim.scrapeAt[1], sim.scrapeAt[2], car.vel[0] * 0.3 + (Math.random() - 0.5) * 4, Math.random() * 2.5, car.vel[2] * 0.3 + (Math.random() - 0.5) * 4, 0.25 + Math.random() * 0.3, 0.035, 0.012, 1, 0.6, 0.2, 1, 9, 0.5, 1);
  }
  parts.update(dt, window.innerHeight);

  // ---- render, instruments, sound
  renderer.info.reset(); const r0 = performance.now();
  if (blur && S.blur && S.gfx > 0 && !window.QR.orbit) {
    // a little motion blur at speed: none in the middle of the view, a short smear at its edges, along lines through
    // the point the car is heading for. It stays in the chain at every speed so nothing changes hands as it fades in.
    const k = mode === 'menu' ? 0 : 0.05 * smoothstep(10, 70, spd * MPH);
    let bx = 0.5, by = 0.5;
    if (k > 0) { v3b.set(org[0] + car.vel[0] * 4, org[1] + 0.6, org[2] + car.vel[2] * 4).project(camera); if (v3b.z < 1) { bx = clamp(0.5 + 0.5 * v3b.x, 0.25, 0.75); by = clamp(0.5 + 0.5 * v3b.y, 0.3, 0.7); } }
    blur.render(scene, camera, k, bx, by);
  } else renderer.render(scene, camera);
  renderMs = performance.now() - r0;
  perf.calls = renderer.info.render.calls; perf.tris = renderer.info.render.triangles;
  hud.set(car.speed * MPH, car.rpm, car.gearSel); hud.show(fk > 0.5 || mode === 'menu');
  // The one thing a chase puts on screen: a blue light at the edge of the view, on the side the police car is,
  // while it can see the player. Nothing when it cannot.
  { let edge = ''; if (police.state === 'chase' && police.sees && (mode === 'drive' || mode === 'demo')) { const dx = pO[0] - camO[0], dz = pO[2] - camO[2], a = Math.atan2(-dx * cam.fwd.z + dz * cam.fwd.x, dx * cam.fwd.x + dz * cam.fwd.z); edge = Math.abs(a) < 0.7 ? 't' : Math.abs(a) > 2.2 ? 'b' : a > 0 ? 'r' : 'l'; }
    if (edge !== heatEdge) { heatEdge = edge; heatEl.className = edge; } if (edge) heatEl.style.opacity = polLit ? '1' : '0.45'; }
  if (tuning.isOpen && ++teleN % 6 === 0) telemetry(car, perf);
  // the squeal listens to the tyre working hardest: the share of its grip in use, and how far past the limit it slides
  let use = 0, slip = 0, cob = 0, pud = 0;
  for (const W of car.wheels) {
    if (!W.onGround) continue;
    if (W.surf === SURF.COBBLE) cob += 0.25; pud = Math.max(pud, W.puddle);
    if (Math.hypot(W.vlong, W.vlat) < 1.2 && Math.abs(W.omega) * p.tyreRadius < 2) continue;      // a tyre that is barely moving makes no noise
    const ld = clamp01(W.Fz / 1800); use = Math.max(use, W.use * ld); slip = Math.max(slip, clamp01((W.rho - 1) / 1.6) * ld);
  }
  let siren = null; if (police.lights && mode !== 'menu') { const h = hear(pO[0], pO[2], 170); SIREN.near = 0.1 + 0.9 * h[0]; SIREN.pan = h[1]; siren = SIREN; }
  const carD = Math.hypot(camO[0] - org[0], camO[2] - org[2]);
  audio.update(dt, { rpm: car.rpm, load: car.eng.cut > 0 ? 0 : car.eng.load, cut: car.eng.cut > 0, speed: car.speed, use, slip, wet: wetF, rain: rainF, cobble: cob, puddle: pud, scrape: sim.scrape, steam: sim.player.dmg.smoke, horn: mode === 'drive' && walker.state === 'drive' && input.enabled && (!!input.down.horn || input.raw.horn), siren, carNear: 1 / (1 + (carD / 7) * (carD / 7)) });
  sim.scrape *= Math.exp(-dt * 9);
}

applyQuality(); resize(); core.apply(S.tod, S.wet, 0, true); sim.proxy.sync(); stepFocus(); cam.reset(car);
window.QR = { sim, car, cam, core, S, pcar, params, perf, input, audio, THREE, U, pal, env, applySetting, startBench, rig, results, startDrives, loadSettingsText, pageText, padState, blur, walker, police, pol, wfig, sigs, stepWorld, handle, STAGE_NAME, get world() { return world; }, get session() { return session; },
  get mode() { return mode; }, set mode(m) { if (m !== 'test' && m !== 'testdone') leaveTest(); mode = m; started = true; menu.open(m === 'menu'); },
  // test hook: run n physics steps with a scripted input, then draw one frame
  run(n, fn) { for (let i = 0; i < n; i++) stepWorld(fn ? fn(i, sim) : auto.update(STEP)); }, auto, frames: 0 };
requestAnimationFrame(function tick() { window.QR.frames++; requestAnimationFrame(tick); });
requestAnimationFrame(frame);
document.getElementById('home').classList.remove('wait'); document.getElementById('loading').hidden = true;
// controllers can connect and disconnect while the game runs
input.onPad = (on, gp) => { if (on) { if (gp && gp.mapping === 'standard') toast('Controller connected'); else toast('Controller connected, but not in the standard layout'); } else toast('Controller disconnected'); };
try { if (!navigator.getGamepads) padBlocked = true; else navigator.getGamepads(); if (document.featurePolicy && document.featurePolicy.allowsFeature && !document.featurePolicy.allowsFeature('gamepad')) padBlocked = true; } catch (e) { padBlocked = true; }
if (LOCAL) { $('save-line').textContent = 'this is already a saved copy: a controller works here'; }
screenNotes();
// notes: the published run's numbers and the files stored beside the page
buildNotes(PUB, async (path) => {
  try { const r = await fetch(path); if (!r.ok) throw new Error('missing'); showText(path, 'Stored beside this page.', path.split('/').pop(), await r.text()); }
  catch (e) { toast('That file could not be read in this view'); }
});
drivesNote();
// a phone has no Esc key: give it a way back to the menu
const menuBtn = document.getElementById('b-menu'); menuBtn.addEventListener('click', () => handle(['menu'])); setInterval(() => { const want = !(touchOnly && (mode === 'drive' || mode === 'demo')); if (menuBtn.hidden !== want) menuBtn.hidden = want; }, 250);
if (touchOnly) { document.getElementById('b-drive').classList.remove('go'); document.getElementById('b-demo').classList.add('go'); }   // on a phone the lap is the thing to press
if (location.hash === '#bench') setTimeout(startBench, 1500);
