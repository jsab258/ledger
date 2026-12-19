// Runs B2's oracles on two seeds, one JSON line each (and RESULT.json when --out is given).
//   node test/oracles/B2/run.mjs DIST [--out RESULT.json] [--route P|R|pick] [--seed N] [--only O1,O3]
// --route sets the verifier's second route (4.5 point 3; B2 Routes "P R"): P carries the driver's start by the stubbed
// pad in O2's runs (O1's pad half is route P already); R adds O2's reload twin (a save at a seeded mark inside the
// drive, the input played on, the save restored and the drive played again from the mark: the same end state). pick
// chooses P or R by each seed (harness/perturb.mjs pickRoute).
// Written by the verifier opening B2 ahead of the build (15 Dec 2026). Read-only to the builder.
import { writeFileSync, readFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { distOf, openGame } from '../A1/lib.mjs';
import { pickRoute, pickMark } from '../../../harness/perturb.mjs';
import { SEEDS, REPO, HARNESS, LOGS, RUN_STEPS, FPS, MPH, INPUT, has, errText, cabAt, saveState, openCab, started, startWhy, steps, playInput, dist2, r3 } from './b2lib.mjs';

const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const dist = distOf(process.argv);
const seeds = argOf('--seed') ? [Number(argOf('--seed'))] : SEEDS;
const only = argOf('--only') ? new Set(argOf('--only').split(',')) : null;
const want = (id) => !only || only.has(id);
const route = argOf('--route');
const routeFor = (seed) => (route === 'pick' ? pickRoute(['P', 'R'], seed) : route || null);

const SOURCES = {
  O1: 'verb:drive (VERB-BOOK: keys "W A S D, Space handbrake"; pad "left stick steers, RT drives, LT brakes"; COVERAGE-1 "reachable by pad and keys"); B2 Proves lab-driving; 6.11.1 (the Labs menu lists the Driving yard); 1.2.1 ("the pad is analogue"); INV-26 (cars: 1, the S02 cab)',
  O2: 'B2 Finish "one seed and one recorded input, applied at the same logic step, end in the same saved state (the game\'s save text) when the step counter reaches 600 logic steps played as 10 real seconds at 30, 60 and 144 frames a second (the door\'s frames call, feeding the game\'s own accumulator and stopping at 600 steps)"; 8.11.2 Standard ("identical outcomes at 30, 60 and 144 frames a second on the same seed"; Test "seeded run at three frame rates, state compared")',
  O3: 'B2 Finish "Door check: a 144 fps frames call with a true step accumulator, a frames call when untilSteps is already met, and a frames call that also carries steps"; harness/door-contract.schema.json tickArgs (one of steps or frames) and tickAnswer; 8.11.2 ("a fixed 1/60 s step with an accumulator, at most 5 steps a frame")',
  O4: '1.2.2 Standard M10 ("5 to 6.5 m back, 1.6 to 2.0 m high ... field of view 60 to 65 deg at rest widening to 70 to 78 at 60 mph"; How it works "64 to 70 at 30 mph ... It never enters a wall, a car or a post"), its field of view amended by B3f\'s Why (his pick of 18 Dec 15:10: "75 to 83 degrees, about 78 ... the widening with speed kept in proportion"): 75 to 83 at rest, the speed bands times 78/62; B2 Reads "src/qr/camera.js (the study\'s chase camera ...: the cab\'s camera is it, never a second one)"',
  O5: 'B2 Reads "production/lane/blueprint/quay-run/CAR.md (the cab\'s look starts from the study\'s own car, as its physics already did in src/qr/)"; EARLIER-WORK.json QR-CAR (serves B2; its floor pictures); 4.6.1 (no real make; the roof sign and plate make a cab the firm\'s); STAGE-1-PROMPT heading 4 check 8 (never worse than before)',
  O6: 'B2 Finish "From C5 (LOOK-FIRST-1): the cab distinct by shape and light through AX-11\'s three colour-blind simulations, a fresh reviewer naming it"; AX-11 Standard and Test (simulated protanopia, deuteranopia and tritanopia; "a fresh reviewer names each cue\'s meaning")',
  O7: 'B2 Finish "the driving study\'s car is the cab, at the game\'s 60 logic steps a second (the cab\'s own physics at 120 substeps a second inside it)"; B2 Reads "src/qr/camera.js ... the cab\'s camera is it, never a second one"; production/lane/blueprint/quay-run/README.md (which study file serves which step)',
};
const out = [];
const records = {};
const emit = (id, pass, detail) => { const line = { oracle: `B2-${id}`, pass: !!pass, source: SOURCES[id], detail }; console.log(JSON.stringify(line)); out.push(line); };
const cleanRun = (g) => g.errors.length === 0;

// ---------- O1: verb:drive by keys and by the pad, in the Driving yard ----------
// The oracle's own fixed input: 240 steps of throttle from rest, the last 60 of them turning right, then off the
// throttle and on the brake for 300 steps. Samples every 10 steps from the monitor channel.
const O1_INPUT = [[0, 'KeyW', 'down'], [180, 'KeyD', 'down'], [240, 'KeyD', 'up'], [240, 'KeyW', 'up'], [240, 'KeyS', 'down'], [539, 'KeyS', 'up']];
export const O1_MOVED_M = 10; // the verifier's first value, below the source's band: in 3 s from rest; 1.2.1 game set 0 to 30 mph in 3.0 to 4.5 s covers about 20 to 25 m
export const O1_TURN_DEG = 15; // the verifier's first value: one second of right lock at speed: the track's heading between steps 150-180 and 230-240
export const O1_FAST_MPS = 6; // the verifier's first value: the cab moving when the brake goes on (about 13 mph)
export const O1_STOP_MPS = 0.5; // the verifier's first value: the brake brings it to a stop inside 300 steps (1.2.1: from 30 mph in 8 to 11 m)
const heading = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);
const angDeg = (u, v) => { let d = Math.abs(u - v) % (2 * Math.PI); if (d > Math.PI) d = 2 * Math.PI - d; return (d * 180) / Math.PI; };
async function o1Run(seed, device) {
  const g = await openCab(dist, seed, `o1-${device}`, device === 'pad' ? 'P' : null);
  const rec = { seed, device };
  try {
    rec.start = { started: started(g), why: startWhy(g), devices: g.rec.seen.devices, applied: g.rec.applied };
    rec.yardSeen = g.rec.seen.panels.some((t) => has(t, 'Labs') && has(t, 'Driving yard'));
    if (!started(g)) return rec;
    const c0 = (await cabAt(g)).car;
    rec.car0 = c0;
    if (!c0) { rec.why = 'the monitor channel reads no cab (LEDGER.G.car)'; return rec; }
    const p = await playInput(g, { device, input: O1_INPUT, every: 10, until: 540 });
    const at = (n) => (n === 0 ? c0 : (p.samples.find((s) => s.n === n) || {}).car);
    const speed = (n) => { const a = at(n - 10), b = at(n); return a && b ? (dist2(a, b) * 60) / 10 : null; };
    rec.moved180 = r3(dist2(c0, at(180)));
    rec.turnDeg = at(150) && at(180) && at(230) && at(240) ? r3(angDeg(heading(at(150), at(180)), heading(at(230), at(240)))) : null;
    rec.fastBeforeBrake = r3(speed(240));
    const after = []; for (let n = 250; n <= 540; n += 10) after.push(speed(n));
    rec.slowestAfterBrake = after.every((v) => v !== null) ? r3(Math.min(...after)) : null;
    rec.pressDevices = g.rec.seen.devices;
    const f = await cabAt(g);
    rec.faults = f.faults; rec.faultList = f.faultList;
  } catch (e) { rec.error = errText(e); } finally { rec.pageErrors = g.errors.length; rec.pageErrorFirst = g.errors[0] || null; await g.close(); }
  rec.pass = !!(rec.start.started && !rec.error && rec.pageErrors === 0 && rec.faults === 0 && rec.yardSeen
    && (device === 'pad' ? !(rec.start.devices.keyboard > 0) && rec.start.applied && rec.start.applied.complete !== false : !(rec.start.devices.pad > 0))
    && rec.moved180 > O1_MOVED_M && rec.turnDeg > O1_TURN_DEG && rec.fastBeforeBrake > O1_FAST_MPS && rec.slowestAfterBrake !== null && rec.slowestAfterBrake < O1_STOP_MPS);
  return rec;
}

// ---------- O2: the same saved state at 30, 60 and 144 frames a second ----------
const FRAMES_SLACK = 2; // frames: 600 steps at f fps is 10 real seconds, 10 f frames; a float's bank may differ by one
async function o2Run(seed, fps, { still = false, startRoute = null } = {}) {
  const g = await openCab(dist, seed, `o2-${fps || 'steps'}${still ? '-still' : ''}`, startRoute);
  const rec = { seed, fps, still, startRoute };
  try {
    rec.start = { started: started(g), why: startWhy(g), steps: g.rec.startSteps };
    if (!started(g)) return rec;
    const c0 = (await cabAt(g)).car;
    const p = await playInput(g, { fps, still });
    rec.s0 = p.s0; rec.frames = p.frames; rec.endCounter = g.counter;
    const c1 = (await cabAt(g)).car;
    rec.car0 = c0; rec.car1 = c1; rec.moved = r3(dist2(c0, c1));
    const s = await saveState(g);
    rec.sha = s.sha; rec.saveWhy = s.why || null; rec.bytes = s.bytes; rec.savedCar = s.car;
    if (s.text) writeFileSync(join(LOGS, `o2-save-${seed}-${fps}${still ? '-still' : ''}-${s.sha.slice(0, 12)}.json`), s.text);
    rec.faults = (await cabAt(g)).faults;
  } catch (e) { rec.error = errText(e); } finally { rec.pageErrors = g.errors.length; rec.pageErrorFirst = g.errors[0] || null; await g.close(); }
  return rec;
}
// Route R's mark: inside INPUT's quiet stretch (every key up from step 390 to 419), after the brake has held 90 steps.
export const R_MARK = [395, 415];
// Route R's twin (stepped by frames at 60 fps): the input played to a mark, a save, 60 more steps of the input, the save
// restored, every key let go and the keys held at the mark pressed again, the rest of the input played from the mark.
async function o2Reload(seed, mark) {
  const g = await openCab(dist, seed, 'o2-reload');
  const rec = { seed, mark };
  try {
    rec.start = { started: started(g), why: startWhy(g) };
    if (!started(g)) return rec;
    await playInput(g, { fps: 60, until: mark });
    // keys held at the mark (playInput lets go of every key at its end)
    const held = new Set(); for (const [at, k, a] of INPUT) if (at < mark) { if (a === 'down') held.add(k); else held.delete(k); }
    if (held.size) throw new Error(`route R's mark ${mark} falls where keys are held: ${[...held].join(' ')}`);
    const sv = await g.door.save({ name: 'b2-route-r' });
    rec.saved = sv;
    const back = INPUT.filter(([at]) => at >= mark).map(([at, k, a]) => [at - mark, k, a]);
    const lead = [...held].map((k) => [0, k, 'down']);
    await playInput(g, { fps: 60, input: [...lead, ...back], until: 60 });
    const rs = await g.door.restore({ name: 'b2-route-r' });
    rec.restored = rs;
    await playInput(g, { input: [...lead, ...back], until: RUN_STEPS - mark });
    const s = await saveState(g);
    rec.sha = s.sha; rec.saveWhy = s.why || null;
  } catch (e) { rec.error = errText(e); } finally { rec.pageErrors = g.errors.length; await g.close(); }
  return rec;
}

// ---------- O3: the door check ----------
const contractOk = (a, framesCall) => {
  if (!a || typeof a !== 'object') return false;
  const k = Object.keys(a).sort().join(',');
  if (a.ok === false) return k === 'error,ok' && typeof a.error === 'string';
  if (a.ok !== true) return false;
  if (framesCall) return k === 'frames,ok,steps' && Number.isInteger(a.frames) && a.frames >= 1 && Number.isInteger(a.steps) && a.steps >= 0;
  return k === 'ok,steps' && Number.isInteger(a.steps) && a.steps >= 1;
};
export const O3_PER_SECOND = 60; // 144 frames at 144 fps bank one real second: 60 steps
export const O3_SLACK = 1; // a float's bank may hold one step back for a frame
async function o3Seed(seed) {
  const g = await openGame(dist, { seed, log: join(LOGS, `o3-${seed}.jsonl`) });
  const rec = { seed };
  const relaunch = async () => { const r = await g.door.launch({ seed, clock: 'stepped', width: 1280, height: 720 }); if (!r || r.ok !== true) throw new Error('relaunch failed'); };
  try {
    if (!g.launched || g.launched.ok !== true) throw new Error('launch failed');
    // (a) 144 fps with a true step accumulator: ten calls of 144 frames each answer the counter one second on (60
    // steps, within a step), 1,440 frames 600 steps; then 144 calls of one frame each run 0 or 1 step (never 2 or more
    // at 144 fps) and 60 in all.
    const a = { calls: [], ok: true };
    for (let i = 1; i <= 10; i++) {
      const r = await g.door.tick({ frames: 144, fps: 144 });
      a.calls.push(r && r.steps);
      if (!contractOk(r, true) || r.ok !== true || r.frames !== 144 || Math.abs(r.steps - i * O3_PER_SECOND) > O3_SLACK) a.ok = false;
    }
    let last = a.calls[a.calls.length - 1], per = [], first = last;
    for (let i = 0; i < 144; i++) { const r = await g.door.tick({ frames: 1, fps: 144 }); if (!r || r.ok !== true) { a.ok = false; break; } per.push(r.steps - last); last = r.steps; }
    a.oneFrameSteps = [...new Set(per)].sort();
    a.oneSecond = last - first;
    if (!per.every((n) => n === 0 || n === 1) || Math.abs(a.oneSecond - O3_PER_SECOND) > O3_SLACK) a.ok = false;
    rec.a = a;
    // the control: a fresh launch, 100 frames at 144 fps twice; the counter the second call answers
    await relaunch();
    const c1 = await g.door.tick({ frames: 100, fps: 144 });
    const c2 = await g.door.tick({ frames: 100, fps: 144 });
    rec.control = { first: c1 && c1.steps, second: c2 && c2.steps };
    // (b) untilSteps already met: equal to the counter, then below it. No logic step runs and nothing is banked (the
    // next 100 frames answer the control's counter), and each answer keeps the contract (a refusal, or a frames
    // answer with the counter unchanged).
    await relaunch();
    const b1 = await g.door.tick({ frames: 100, fps: 144 });
    const met = b1.steps;
    const bEq = await g.door.tick({ frames: 10, fps: 60, untilSteps: met });
    const bLow = await g.door.tick({ frames: 10, fps: 60, untilSteps: 1 });
    const b2 = await g.door.tick({ frames: 100, fps: 144 });
    const noStep = (r) => r && (r.ok === false || r.steps === met);
    rec.b = { met, equal: bEq, below: bLow, after: b2 && b2.steps, contract: [contractOk(bEq, true), contractOk(bLow, true)] };
    rec.b.ok = contractOk(bEq, true) && contractOk(bLow, true) && noStep(bEq) && noStep(bLow) && b2 && b2.steps === rec.control.second;
    // (c) a frames call that also carries steps: refused (the contract's tickArgs allow one branch or the other), no
    // step run, nothing banked.
    await relaunch();
    const c0 = await g.door.tick({ frames: 100, fps: 144 });
    const both = await g.door.tick({ frames: 10, fps: 60, steps: 5 });
    const cA = await g.door.tick({ frames: 100, fps: 144 });
    rec.c = { before: c0 && c0.steps, both, after: cA && cA.steps };
    rec.c.ok = !!(both && both.ok === false && contractOk(both, true) && cA && cA.steps === rec.control.second);
  } catch (e) { rec.error = errText(e); } finally { rec.pageErrors = g.errors.length; rec.pageErrorFirst = g.errors[0] || null; await g.close(); }
  rec.pass = !!(!rec.error && rec.pageErrors === 0 && rec.a && rec.a.ok && rec.b && rec.b.ok && rec.c && rec.c.ok);
  return rec;
}

// ---------- O4: the cab's camera is the study's chase camera, inside M10 ----------
export const M10 = { backLo: 5, backHi: 6.5, highLo: 1.6, highHi: 2.0, restLo: 75, restHi: 83 };
// the field-of-view band at a speed (mph). Amended 19 Dec 2026 by hb-20261219-0310-verify (B3f Why, his pick of
// 18 Dec 15:10: "the car's field of view at rest from the footage band (75 to 83 degrees, about 78; the driving
// sheet's M10 row ... and its test changed together, the widening with speed kept in proportion)"): 75 to 83 at rest;
// M10's 64 to 70 at 30 mph and 70 to 78 at 60 times FOV_K (his about 78 over M10's 62), straight between.
export const FOV_K = 78 / 62;
export function fovBand(mph) {
  const s = Math.max(0, mph), K = FOV_K;
  if (s <= 30) return [75 + ((64 * K - 75) * s) / 30, 83 + ((70 * K - 83) * s) / 30];
  if (s <= 60) return [K * (64 + (6 * (s - 30)) / 30), K * (70 + (8 * (s - 30)) / 30)];
  return [70 * K, 78 * K];
}
const ASPECT = 1280 / 720; // the oracles' viewport (A1's openGame)
export const hfov = (vfovDeg) => (2 * Math.atan(Math.tan((vfovDeg * Math.PI) / 360) * ASPECT) * 180) / Math.PI;
export const O4_REST_STEPS = 120; // two seconds still at the start before the rest pose is read
export const O4_BEHIND_DEG = 25; // the verifier's first value (the source says only "behind"): the camera behind the direction of travel, on the straight under throttle
const MARGIN = 0.05, GROUND_SPAN = 60, SURFACE = 0.2; // A4-O4's solid-box reading
const camRead = (g) => g.page.evaluate(([M, GS, SF]) => {
  const R = window.__ledgerReads, c = R.camera();
  if (!c || !c.ok) return { camera: c || null };
  const bx = R.boxes();
  const solids = (bx && bx.ok ? bx.boxes : []).filter((b) => b.span <= GS && b.top - b.z0 >= SF);
  const hit = solids.find((b) => c.x > b.x0 + M && c.x < b.x1 - M && c.y > b.y0 + M && c.y < b.y1 - M && c.z > b.z0 + M && c.z < b.top - M) || null;
  return { camera: { ok: true, x: c.x, y: c.y, z: c.z, fovDeg: c.fovDeg }, hit };
}, [MARGIN, GROUND_SPAN, SURFACE]);
async function o4Run(seed) {
  const g = await openCab(dist, seed, 'o4');
  const rec = { seed };
  try {
    rec.start = { started: started(g), why: startWhy(g) };
    if (!started(g)) return rec;
    await steps(g, O4_REST_STEPS);
    const car = (await cabAt(g)).car, cam = await camRead(g);
    if (!car || !cam.camera || !cam.camera.ok) { rec.why = !car ? 'the monitor channel reads no cab' : 'camera() unread: ' + JSON.stringify(cam.camera).slice(0, 120); return rec; }
    rec.rest = { back: r3(Math.hypot(cam.camera.x - car.x, cam.camera.y - car.y)), high: r3(cam.camera.z), hfov: r3(hfov(cam.camera.fovDeg)), inside: cam.hit };
    const restCam = cam.camera, restCar = car;
    const p = await playInput(g, { every: 10, extra: camRead });
    const ss = [{ n: 0, car: restCar, extra: { camera: restCam } }, ...p.samples];
    const fovMiss = [], inside = [], behind = [];
    let unread = 0, fastest = 0;
    for (let i = 1; i < ss.length; i++) {
      const a = ss[i - 1], b = ss[i], c = b.extra && b.extra.camera;
      if (!c || !c.ok || !a.car || !b.car) { unread++; continue; }
      const mps = (dist2(a.car, b.car) * 60) / (b.n - a.n), mph = mps / MPH;
      fastest = Math.max(fastest, mph);
      const [lo, hi] = fovBand(mph), h = hfov(c.fovDeg);
      if (h < lo - 0.01 || h > hi + 0.01) fovMiss.push({ n: b.n, mph: r3(mph), hfov: r3(h), band: [r3(lo), r3(hi)] });
      if (b.extra.hit) inside.push({ n: b.n, cam: c, box: b.extra.hit });
      // on the first straight under throttle (steps 60 to 150, before the turn), moving faster than 5 m/s
      if (b.n >= 60 && b.n <= 150 && mps > 5) behind.push(r3(angDeg(heading(a.car, b.car), heading(c, b.car))));
    }
    rec.drive = { samples: ss.length - 1, unread, fastestMph: r3(fastest), fovMiss: fovMiss.slice(0, 5), fovMissCount: fovMiss.length, inside: inside.slice(0, 3), insideCount: inside.length, behindDeg: behind };
    rec.faults = (await cabAt(g)).faults;
  } catch (e) { rec.error = errText(e); } finally { rec.pageErrors = g.errors.length; rec.pageErrorFirst = g.errors[0] || null; await g.close(); }
  const r = rec.rest, d = rec.drive;
  rec.pass = !!(!rec.error && rec.pageErrors === 0 && rec.faults === 0 && r && d
    && r.back >= M10.backLo && r.back <= M10.backHi && r.high >= M10.highLo && r.high <= M10.highHi && r.hfov >= M10.restLo && r.hfov <= M10.restHi && !r.inside
    && d.unread === 0 && d.fovMissCount === 0 && d.insideCount === 0 && d.behindDeg.length >= 3 && d.behindDeg.every((x) => x <= O4_BEHIND_DEG));
  return rec;
}

// ---------- O5 and O6: the judged halves (keyframes of the cab; its look and the colour-blind simulations) ----------
const KF_DIR = process.env.B2_KEYFRAMES || join(REPO, 'build', 'artifacts', 'keyframes', 'B2');
const LOOK_VERDICTS = process.env.B2_LOOK_VERDICTS || null;
const AX_DIR = process.env.B2_AX11 || join(REPO, 'build', 'artifacts', 'ax11', 'B2');
const AX_VERDICTS = process.env.B2_AX11_VERDICTS || null;
export const CAB_NEAR_M = 1.5, CAB_SPAN = [3.3, 5.5], CAB_TOP = [1.2, 2.1], CAB_WIDTH_MIN = 1.4; // a world-axis box: its long side at least a car's length, its short side at least a car's width at any heading
export const FLOOR = join(REPO, 'production', 'previews', 'look-quay-run-car');
// the cab at rest at the yard's start: its heading from the camera behind it (O4's rest pose), fixed views round it
async function cabPose(g) {
  await steps(g, O4_REST_STEPS);
  const car = (await cabAt(g)).car, cam = await camRead(g);
  if (!car || !cam.camera || !cam.camera.ok) return null;
  return { car, h: Math.atan2(car.y - cam.camera.y, car.x - cam.camera.x) };
}
function viewsRound(p, list) {
  return list.map(([deg, d, eyeZ, note]) => {
    const a = p.h + (deg * Math.PI) / 180;
    return { eye: [p.car.x + Math.cos(a) * d, p.car.y + Math.sin(a) * d, eyeZ], look: [p.car.x, p.car.y, 0.8], fovDeg: 50, note };
  });
}
// the four corners of QR-CAR's floor (front and rear, both sides), 6 m out at eye height
const LOOK_VIEWS = [[35, 6, 1.5, 'the cab at rest, front corner (right)'], [-35, 6, 1.5, 'the cab at rest, front corner (left)'], [145, 6, 1.5, 'the cab at rest, rear corner (right)'], [-145, 6, 1.5, 'the cab at rest, rear corner (left)']];
async function o5Seed(seed) {
  const { openKeyframes } = await import(join(HARNESS, 'keyframes.mjs'));
  const g = await openCab(dist, seed, 'o5');
  const rec = { seed, misses: [] };
  try {
    if (!started(g)) { rec.misses.push(`${seed}: ${startWhy(g)}`); return rec; }
    const p = await cabPose(g);
    if (!p) { rec.misses.push(`${seed}: the cab's place or the camera unread`); return rec; }
    // the machine half: the cab drawn where the monitor channel says it stands (a shown mesh box centred within
    // 1.5 m of its place, a car's length, width and height: CAR.md's lofted bodies, hatch to estate, plus the roof sign; the
    // street's parked cars read 4.3 by 1.7 m, 1.39 m high, through the same boxes() at the opening)
    const bx = await g.page.evaluate(() => window.__ledgerReads.boxes());
    const body = (bx && bx.ok ? bx.boxes : []).filter((b) => Math.hypot((b.x0 + b.x1) / 2 - p.car.x, (b.y0 + b.y1) / 2 - p.car.y) <= CAB_NEAR_M && b.span >= CAB_SPAN[0] && b.span <= CAB_SPAN[1] && b.top >= CAB_TOP[0] && b.top <= CAB_TOP[1] && Math.min(b.x1 - b.x0, b.y1 - b.y0) >= CAB_WIDTH_MIN);
    rec.cabDrawn = body.slice(0, 2);
    if (!body.length) rec.misses.push(`${seed}: no shown mesh of a car's size drawn at the cab's place (${p.car.x.toFixed(1)}, ${p.car.y.toFixed(1)})`);
    const kf = openKeyframes(g.page, g.door, { dir: KF_DIR, set: `B2-look-${seed}`, seed });
    const vs = viewsRound(p, LOOK_VIEWS);
    // amended 16 Dec 2026 by hb-20261216-2024-verify: a set's first capture shows the game's own camera whatever
    // fixed view is in place (seen on two builds and with the views reordered), so the start is the game's camera
    // and the four corners follow as checkpoints (six frames, inside the rubric's five to eight)
    await steps(g, 2);
    await kf.capture('start', { note: "the game's own camera behind the cab at rest, Frank at the wheel", expect: { control: { movesFrank: true } } });
    for (let i = 0; i < vs.length; i++) {
      await g.page.evaluate((v) => window.__ledgerReads.view({ eye: v.eye, look: v.look, fovDeg: v.fovDeg }), vs[i]);
      await steps(g, 2);
      await kf.capture('checkpoint', { note: `fixed camera: ${vs[i].note}` });
    }
    await g.page.evaluate(() => window.__ledgerReads.view(null));
    await steps(g, 2);
    await kf.capture('end', { note: "the game's own camera behind the cab, Frank at the wheel, control his", expect: { control: { movesFrank: true } } });
    const m = kf.finish();
    if (!m.ok) rec.misses.push(`${seed} set: ${m.problems.join('; ')}`);
    for (const f of m.machineFails) rec.misses.push(`${seed} keyframe ${f.n} ${f.criterion}: ${f.why.join('; ').slice(0, 200)}`);
  } catch (e) { rec.misses.push(`${seed}: ${errText(e)}`); } finally { await g.close(); }
  return rec;
}
// AX-11 (C5-O8's simulations, Machado, Oliveira and Fernandes 2009, severity 1, in linear RGB)
const SIMS = {
  protanopia: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deuteranopia: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  tritanopia: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]],
};
async function simulate(page, png, black) {
  return page.evaluate(async ([b64, sims, lvl]) => {
    const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    const bmp = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
    const out = {};
    const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    const enc = (v) => { v = Math.min(1, Math.max(0, v)); return 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055); };
    for (const [name, m] of Object.entries(sims)) {
      const c = new OffscreenCanvas(bmp.width, bmp.height), x = c.getContext('2d'); x.drawImage(bmp, 0, 0);
      const im = x.getImageData(0, 0, c.width, c.height), d = im.data; let dark = 0, sum = 0, sq = 0; const n = d.length / 4;
      for (let i = 0; i < d.length; i += 4) {
        const r = lin(d[i]), g = lin(d[i + 1]), b = lin(d[i + 2]);
        d[i] = enc(m[0][0] * r + m[0][1] * g + m[0][2] * b); d[i + 1] = enc(m[1][0] * r + m[1][1] * g + m[1][2] * b); d[i + 2] = enc(m[2][0] * r + m[2][1] * g + m[2][2] * b);
        if (Math.max(d[i], d[i + 1], d[i + 2]) <= lvl) dark++; const l = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; sum += l; sq += l * l;
      }
      x.putImageData(im, 0, 0);
      const blob = await c.convertToBlob({ type: 'image/jpeg', quality: 0.85 });
      const buf = new Uint8Array(await blob.arrayBuffer()); let s = ''; for (let i = 0; i < buf.length; i += 32768) s += String.fromCharCode(...buf.subarray(i, i + 32768));
      const mean = sum / n;
      out[name] = { jpeg: btoa(s), nearBlack: dark / n, lumaStd: Math.sqrt(Math.max(0, sq / n - mean * mean)) };
    }
    return out;
  }, [png.toString('base64'), SIMS, black]);
}
// three fixed views of the cab among the street (side at 12 m, front corner at 10 m, behind and above at 14 m) and three of
// the game's own camera during the recorded drive (steps 120, 270, 480)
const AX_VIEWS = [[90, 12, 2.0, 'the cab side on from 12 m'], [30, 10, 2.5, 'the cab front corner from 10 m'], [180, 14, 9, 'the cab from behind and above, 14 m']];
async function o6Seed(seed) {
  const { RUBRIC } = await import(join(HARNESS, 'keyframes.mjs')).then((m) => ({ RUBRIC: { thresholds: m.THRESHOLDS } }));
  const g = await openCab(dist, seed, 'o6');
  const rec = { seed, misses: [], frames: [] };
  const take = async (id, note) => {
    const png = await g.page.screenshot({ type: 'png' });
    writeFileSync(join(AX_DIR, `${id}-normal.png`), png);
    const sims = await simulate(g.page, png, RUBRIC.thresholds.black_level);
    for (const [s, r] of Object.entries(sims)) {
      writeFileSync(join(AX_DIR, `${id}-${s}.jpg`), Buffer.from(r.jpeg, 'base64'));
      if (r.nearBlack > RUBRIC.thresholds.near_black_max || r.lumaStd < 0.5) rec.misses.push(`${id} ${s}: picture flat or near black (near black ${r.nearBlack.toFixed(3)}, spread ${r.lumaStd.toFixed(2)})`);
    }
    rec.frames.push({ frame: id, note });
  };
  try {
    if (!started(g)) { rec.misses.push(`${seed}: ${startWhy(g)}`); return rec; }
    const p = await cabPose(g);
    if (!p) { rec.misses.push(`${seed}: the cab's place or the camera unread`); return rec; }
    const vs = viewsRound(p, AX_VIEWS);
    for (let i = 0; i < vs.length; i++) {
      await g.page.evaluate((v) => window.__ledgerReads.view({ eye: v.eye, look: v.look, fovDeg: v.fovDeg }), vs[i]);
      await steps(g, 2);
      await take(`${seed}-${i + 1}`, `fixed camera: ${vs[i].note}`);
    }
    await g.page.evaluate(() => window.__ledgerReads.view(null));
    let k = vs.length;
    await playInput(g, { onStep: { at: [120, 270, 480], fn: async () => { k++; await take(`${seed}-${k}`, "the game's own camera behind the cab while it drives"); } } });
  } catch (e) { rec.misses.push(`${seed}: ${errText(e)}`); } finally { await g.close(); }
  return rec;
}

// ---------- O7: the study's car is the cab (the code read, beside O2's run) ----------
const STUDY = join(REPO, 'production', 'lane', 'blueprint', 'quay-run', 'source', 'src');
function srcFiles(dir, acc = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) srcFiles(p, acc); else if (/\.(m?js)$/.test(e.name)) acc.push(p);
  }
  return acc;
}
function o7() {
  const rec = {};
  const read = (p) => (existsSync(p) ? readFileSync(p, 'utf8') : null);
  // the study's vehicle and settings, unchanged but for the one marked line that points its world at the Hook
  const strip = (t) => t && t.split('\n').map((l) => l.replace(/\s*\/\/ LEDGER:.*$/, '')).join('\n');
  rec.vehicle = strip(read(join(REPO, 'src', 'qr', 'vehicle.js'))) === strip(read(join(STUDY, 'vehicle.js')));
  rec.params = read(join(REPO, 'src', 'qr', 'params.js')) === read(join(STUDY, 'params.js'));
  rec.camera = read(join(REPO, 'src', 'qr', 'camera.js')) === read(join(STUDY, 'camera.js'));
  const files = srcFiles(join(REPO, 'src'));
  const texts = files.map((f) => [f.slice(REPO.length + 1), readFileSync(f, 'utf8')]);
  // the cab's physics stepped at 1/120 s: a file that makes the study's Vehicle and steps it by a 1/120 s step
  rec.substeps = texts.filter(([, t]) => /new Vehicle\(/.test(t) && /1\s*\/\s*120\b|\b120\b/.test(t)).map(([f]) => f);
  // the study's chase camera used, and no second chase camera class beside it
  rec.chaseCamUsed = texts.filter(([f, t]) => f !== 'src/qr/camera.js' && /new ChaseCam\(/.test(t)).map(([f]) => f);
  rec.otherChaseCams = texts.filter(([f, t]) => f !== 'src/qr/camera.js' && /class\s+\w*Chase\w*/.test(t)).map(([f]) => f);
  rec.pass = !!(rec.vehicle && rec.params && rec.camera && rec.substeps.length > 0 && rec.chaseCamUsed.length > 0 && rec.otherChaseCams.length === 0);
  return rec;
}

// ---------- run ----------
mkdirSync(LOGS, { recursive: true });
if (want('O1')) {
  const rs = [];
  for (const seed of seeds) for (const device of ['keyboard', 'pad']) rs.push(await o1Run(seed, device));
  records.O1 = rs;
  emit('O1', rs.every((r) => r.pass), rs);
}
if (want('O2')) {
  const v = [];
  for (const seed of seeds) {
    const r = routeFor(seed);
    const runs = [];
    for (const fps of FPS) runs.push(await o2Run(seed, fps, { startRoute: r === 'P' ? 'P' : null }));
    const still = await o2Run(seed, 60, { still: true });
    const shas = runs.map((x) => x.sha);
    const x = {
      seed, route: r,
      runs: runs.map((q) => ({ fps: q.fps, started: q.start && q.start.started, why: (q.start && q.start.why) || q.error || q.saveWhy || null, s0: q.s0, frames: q.frames, moved: q.moved, sha: q.sha && q.sha.slice(0, 16), faults: q.faults, pageErrors: q.pageErrors, pageErrorFirst: q.pageErrorFirst })),
      still: { sha: still.sha && still.sha.slice(0, 16), moved: still.moved, why: (still.start && still.start.why) || still.error || null },
    };
    x.sameState = shas.every((s) => s && s === shas[0]);
    x.sameStart = runs.every((q) => q.s0 === runs[0].s0);
    x.framesRight = runs.every((q) => Number.isInteger(q.frames) && Math.abs(q.frames - (RUN_STEPS * q.fps) / 60) <= FRAMES_SLACK);
    x.cabMoved = runs.every((q) => q.moved !== null && q.moved > 20);
    x.inputInSave = !!(still.sha && shas[0] && still.sha !== shas[0]);
    x.clean = runs.every((q) => !q.error && q.pageErrors === 0 && q.faults === 0);
    if (r === 'R') {
      const rr = await o2Reload(seed, pickMark(seed, R_MARK[0], R_MARK[1]));
      x.reload = { mark: rr.mark, sha: rr.sha && rr.sha.slice(0, 16), saved: rr.saved, restored: rr.restored, why: (rr.start && rr.start.why) || rr.error || rr.saveWhy || null };
      x.reloadSame = !!(rr.sha && rr.sha === shas[0]);
    }
    x.pass = !!(x.sameState && x.sameStart && x.framesRight && x.cabMoved && x.inputInSave && x.clean && (r !== 'R' || x.reloadSame));
    v.push(x);
  }
  records.O2 = v;
  emit('O2', v.every((x) => x.pass), v);
}
if (want('O3')) {
  const rs = [];
  for (const seed of seeds) rs.push(await o3Seed(seed));
  records.O3 = rs;
  emit('O3', rs.every((r) => r.pass), rs);
}
if (want('O4')) {
  const rs = [];
  for (const seed of seeds) rs.push(await o4Run(seed));
  records.O4 = rs;
  emit('O4', rs.every((r) => r.pass), rs);
}
if (want('O5')) {
  mkdirSync(KF_DIR, { recursive: true });
  const rs = [];
  for (const seed of seeds) rs.push(await o5Seed(seed));
  const misses = rs.flatMap((r) => r.misses);
  let judge = 'judge owed: no verdicts record (B2_LOOK_VERDICTS)';
  if (LOOK_VERDICTS) {
    if (!existsSync(LOOK_VERDICTS)) judge = `no verdicts record at ${LOOK_VERDICTS}`;
    else {
      const r = spawnSync('python3', [join(HARNESS, 'keyframe_rubric.py'), 'check', KF_DIR, LOOK_VERDICTS], { encoding: 'utf8' });
      const v = JSON.parse(readFileSync(LOOK_VERDICTS, 'utf8'));
      const floor = v && v.floor && typeof v.floor.pass === 'boolean' ? v.floor : null;
      judge = r.status !== 0 ? `judged: refused (${(r.stdout + r.stderr).trim().slice(-400)})` : !floor ? 'judged: no floor comparison in the record (blind_judge.py --floor)' : !floor.pass ? `judged: worse than QR-CAR's floor (${String(floor.why).slice(0, 300)})` : 'judged: passed';
    }
  }
  if (judge !== 'judged: passed') misses.push(judge);
  emit('O5', misses.length === 0, { misses: misses.slice(0, 40), keyframes: KF_DIR, floor: FLOOR });
}
if (want('O6')) {
  mkdirSync(AX_DIR, { recursive: true });
  const rs = [];
  for (const seed of seeds) rs.push(await o6Seed(seed));
  const frames = rs.flatMap((r) => r.frames), misses = rs.flatMap((r) => r.misses);
  writeFileSync(join(AX_DIR, 'frames.json'), JSON.stringify(frames, null, 1));
  if (frames.length < 6 * seeds.length) misses.push(`${frames.length} frames, ${6 * seeds.length} owed`);
  let judge = 'judge owed: no fresh reviewer record (B2_AX11_VERDICTS)';
  if (AX_VERDICTS) {
    if (!existsSync(AX_VERDICTS)) judge = `no record at ${AX_VERDICTS}`;
    else {
      // the record: a JSON list, one entry per frame and simulation {frame, sim, cab: {named: true, where, how}}: the
      // reviewer, told only that a cab is in the picture, points to it and says how it reads apart (shape and light)
      const v = JSON.parse(readFileSync(AX_VERDICTS, 'utf8')), bad = [];
      for (const f of frames) for (const s of Object.keys(SIMS)) {
        const e = Array.isArray(v) && v.find((x) => x.frame === f.frame && x.sim === s);
        if (!e) { bad.push(`${f.frame} ${s}: no verdict`); continue; }
        if (!e.cab || e.cab.named !== true || !e.cab.where || !e.cab.how) bad.push(`${f.frame} ${s}: the cab not named`);
      }
      judge = bad.length ? `judged: refused (${bad.slice(0, 6).join('; ')})` : 'judged: passed';
    }
  }
  if (judge !== 'judged: passed') misses.push(judge);
  emit('O6', misses.length === 0, { misses: misses.slice(0, 40), frames: frames.length, dir: AX_DIR });
}
if (want('O7')) {
  const r = o7();
  records.O7 = r;
  emit('O7', r.pass, r);
}
if (argOf('--out')) writeFileSync(argOf('--out'), JSON.stringify({ verdicts: out, records }, null, 1));
process.exit(out.length && out.every((o) => o.pass) ? 0 : 1);
