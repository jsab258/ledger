// The written player's checklist, as input scripts. Each script starts on a fresh page from the title, plays through
// the door like a player (the pad as a PS5 DualSense, or the keyboard), and checks what a player would expect to
// happen; anything that does not is a trip, with the step it happened at, so it can be replayed exactly.
import { driveTargets, walkTargets, blockers, route, clearLine, surfaceAt, nearestSurface } from './edges.mjs';

const PI = Math.PI;
const angDiff = (a, b) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return d; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const deg = (r) => Math.round((r * 180) / PI);
// what a glyph on the screen means on a DualSense, as the door names the pad's controls
const GLYPH = { '\u2715': 'PadA', '\u25cb': 'PadB', '\u25a1': 'PadX', '\u25b3': 'PadY', L1: 'PadLB', R1: 'PadRB', L2: 'PadLT', R2: 'PadRT', L3: 'PadLS', R3: 'PadRS', OPTIONS: 'PadStart', CREATE: 'PadBack' };
const PAD_NAME = { PadA: 'Cross', PadB: 'Circle', PadX: 'Square', PadY: 'Triangle', PadLB: 'L1', PadRB: 'R1', PadLT: 'L2', PadRT: 'R2', PadLS: 'L3', PadRS: 'R3', PadStart: 'Options', PadBack: 'Create', PadUp: 'D-pad up', PadDown: 'D-pad down', PadLeft: 'D-pad left', PadRight: 'D-pad right' };

// a trip the script itself finds (an action that did not do what the screen or the controls say)
async function fail(s, kind, detail, extra = {}) {
  const st = await s.state();
  const x = Object.assign({ kind, detail, step: s.step, script: s.name, label: s.label || '', x: st.tom.inCar ? st.car.x : st.tom.x, y: st.tom.inCar ? st.car.y : st.tom.y }, extra);
  s.trips.push(x);
  if (s.onTrip) await s.onTrip(x);
}
const rng = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// ---------- getting there, as a player does: the menus by the pad's D-pad and Cross, or the arrows and Enter ----------
async function menu(s, device, moves) {
  for (const m of moves) {
    if (m === 'tick') { await s.ticks(12); continue; }
    if (device === 'pad') await s.padTap(m === 'down' ? 'PadDown' : m === 'up' ? 'PadUp' : 'PadA');
    else await s.tap(m === 'down' ? 'ArrowDown' : m === 'up' ? 'ArrowUp' : 'Enter');
    if (device === 'pad') await s.ticks(2);
  }
}
async function waitControl(s, what) {
  for (let n = 0; n < 60; n++) { const st = await s.state(); if (st.control && st.control.movesFrank) return true; await s.ticks(5); }
  await fail(s, 'no-control', `${what} never gave the player control`);
  return false;
}
export async function enterYard(s, device = 'pad') {
  s.label = 'getting to the Driving yard';
  await menu(s, device, ['down', 'down', 'ok', 'tick', 'down', 'ok', 'tick']);
  const ok = await waitControl(s, 'the Driving yard');
  await s.drawNow();
  await s.page.evaluate(() => window.__pt.install());
  return ok;
}
export async function enterWalkLab(s, device = 'pad') {
  s.label = 'getting to the walking lab';
  await menu(s, device, ['down', 'down', 'ok', 'tick', 'ok', 'tick']);
}
export async function enterDrill(s, index, device = 'pad') {
  await enterWalkLab(s, device);
  await menu(s, device, ['down', ...Array(index).fill('down'), 'ok', 'tick']);
  const ok = await waitControl(s, `drill ${index + 1}`);
  await s.drawNow();
  await s.page.evaluate(() => window.__pt.install());
  return ok;
}

// ---------- the hands: steering, throttle, walking ----------
async function steer(s, v, device) {
  if (device === 'pad') return s.stick('L', Math.abs(v) < 0.05 ? 0 : clamp(v, -1, 1), 0);
  if (v > 0.15) { await s.key('KeyA', 'up'); return s.key('KeyD', 'down'); }
  if (v < -0.15) { await s.key('KeyD', 'up'); return s.key('KeyA', 'down'); }
  await s.key('KeyA', 'up'); return s.key('KeyD', 'up');
}
async function gas(s, on, device) { if (device === 'pad') return on ? s.padDown('PadRT') : s.padUp('PadRT'); return s.key('KeyW', on ? 'down' : 'up'); }
async function brake(s, on, device) { if (device === 'pad') return on ? s.padDown('PadLT') : s.padUp('PadLT'); return s.key('KeyS', on ? 'down' : 'up'); }
// brakes until the cab stands (at most secs), then lets go: the brake held on at a standstill is the automatic's reverse
async function stopCab(s, device, secs = 1.5) {
  await gas(s, false, device); await steer(s, 0, device); await brake(s, true, device);
  for (let n = 0; n < secs * 20 && Math.abs((await s.state()).car.v) > 0.3; n++) await s.ticks(3);
  await brake(s, false, device);
}
// Drives toward a point: speed in m/s (Infinity: the throttle held), reverse: the cab's tail first. Stops on arrival,
// on contact (the speed falls away while the throttle is held) or after maxS seconds.
async function driveTo(s, tgt, { speed = 8, device = 'pad', maxS = 14, within = 3, reverse = false, through = 0 } = {}) {
  const t0 = s.step; let contact = false, best = Infinity, lastV = 0;
  const aim = { x: tgt.x + (tgt.dx || 0) * through, y: tgt.y + (tgt.dy || 0) * through };
  while (s.step - t0 < maxS * 60) {
    const st = await s.state(); const c = st.car;
    const d = Math.hypot(aim.x - c.x, aim.y - c.y);
    best = Math.min(best, d);
    if (d < within) break;
    const b = Math.atan2(aim.x - c.x, aim.y - c.y);
    const err = reverse ? angDiff(c.ang, b + PI) : angDiff(c.ang, b);
    await steer(s, reverse ? -err * 2.5 : err * 2.5, device);
    const v = Math.abs(c.v);
    if (reverse) { await gas(s, false, device); await brake(s, true, device); }
    else { await brake(s, false, device); await gas(s, v < speed, device); }
    if (lastV > 3 && v < 0.6 * lastV && v < 2) { contact = true; }
    lastV = v;
    if (contact && s.step - t0 > 60) { await s.seconds(0.5); break; }
    await s.ticks(15);
  }
  return { contact, best, seconds: (s.step - t0) / 60 };
}

// ---------- the camera: the right stick and the mouse must turn it, in every state ----------
async function cameraCheck(s, where, { device = 'pad', seconds: secs = 2, full = false, driving = false } = {}) {
  let seconds = secs;
  const lookRate = await s.page.evaluate(() => (window.LEDGER.rules.pad && window.LEDGER.rules.pad.lookRadiansPerSecond) || 2.6);
  if (full && device === 'pad') seconds = Math.max(seconds, (1.25 * 2 * PI) / lookRate); // long enough to go round at the game's own rate
  await s.page.evaluate(() => window.__pt.orbitReset());
  if (device === 'pad') {
    await s.stick('R', 1, 0);
    await s.seconds(seconds);
    await s.stick('R', 0, 0);
  } else {
    await s.mouseDrag(700, 0);
    await s.ticks(6);
  }
  const o = (await s.state()).orbit;
  const turned = Math.abs(o.total || 0);
  const expected = device === 'pad' ? lookRate * seconds : null;
  const res = { where, device, turnedDeg: deg(turned), expectedDeg: expected ? deg(expected) : 'any clear turn' };
  s.cameraResults.push(res);
  if (device === 'pad' && turned < 0.5 * expected) await fail(s, 'camera-ignores-stick', `${where}: the right stick held ${seconds} s turned the camera ${deg(turned)} degrees round ${driving ? 'the cab' : 'Frank'} (the game's own look rate gives about ${deg(expected)})`, { measured: deg(turned), expected: deg(expected), words: where.replace(/ \(list line \d+\)/, '') + ', the right stick' });
  else if (device === 'mouse' && turned < (20 * PI) / 180) await fail(s, 'camera-ignores-mouse', `${where}: dragging the mouse 700 pixels turned the camera ${deg(turned)} degrees`, { measured: deg(turned), words: where.replace(/ \(list line \d+\)/, '') + ', the mouse' });
  if (full && turned < 2 * PI * 0.97) await fail(s, 'camera-no-full-turn', `${where}: holding the right stick for ${seconds} s never took the camera all the way round (${deg(turned)} of 360 degrees)`, { measured: deg(turned), words: where.replace(/ \(list line \d+\)/, '') + ', all the way round' });
  return turned;
}

// ---------- the Driving yard ----------
const XBOX = { A: 'PadA', B: 'PadB', X: 'PadX', Y: 'PadY', LB: 'PadLB', RB: 'PadRB', LT: 'PadLT', RT: 'PadRT' };
async function getOut(s, device) {
  // a player stops the cab before getting out (the prompt shows only once it stands): brake until it stands, up to 4 s
  // (the brake is let go the moment it stands: held on at a standstill it is the automatic's reverse)
  const dv = device === 'pad' ? 'pad' : 'keyboard';
  if (Math.abs((await s.state()).car.v) > 0.3) {
    await gas(s, false, dv); await steer(s, 0, dv); await brake(s, true, dv);
    for (let n = 0; n < 80 && Math.abs((await s.state()).car.v) > 0.3; n++) await s.ticks(3);
    await brake(s, false, dv); await s.ticks(6);
  }
  const rd = await s.readout();
  const p = (rd.prompts || []).find((x) => /get out|leave|exit/i.test(x));
  const g = p && p.match(/^\[(.+?)\]/), shown = g ? g[1] : null;
  if (device !== 'pad') {
    // the key the prompt shows, then the keys a player tries next (E, then F)
    const keys = [];
    if (shown && /^[A-Z]$/.test(shown)) keys.push(['Key' + shown, `${shown}, the key the prompt shows`]);
    for (const k of ['E', 'F']) if (!keys.some((x) => x[0] === 'Key' + k)) keys.push(['Key' + k, k]);
    const tried = [];
    for (const [c, words] of keys) {
      await s.tap(c); await s.seconds(1.2); tried.push(words);
      if (!(await s.state()).tom.inCar) return { out: true, how: words, prompt: p || null, tried, notShown: tried.length > 1 };
    }
    return { out: false, how: tried.join('; then '), prompt: p || null, tried };
  }
  // on the pad: the DualSense button the prompt names; else what an Xbox name on it would mean; else Triangle
  const tries = [];
  if (shown && (GLYPH[shown.toUpperCase()] || GLYPH[shown])) tries.push([GLYPH[shown.toUpperCase()] || GLYPH[shown], `${shown}, the button the prompt shows`]);
  if (shown && XBOX[shown.toUpperCase()]) tries.push([XBOX[shown.toUpperCase()], `${PAD_NAME[XBOX[shown.toUpperCase()]]}, where the prompt's Xbox "${shown}" sits on a DualSense`]);
  for (const [c, w] of [['PadY', 'Triangle, the DualSense\'s usual get-out button'], ['PadA', 'Cross'], ['PadX', 'Square'], ['PadB', 'Circle']]) if (!tries.some((t) => t[0] === c)) tries.push([c, w]);
  const tried = [];
  for (const [c, words] of tries) {
    const before = await s.state();
    await s.padDown(c); await s.ticks(4); await s.padUp(c); await s.seconds(1.2);
    const after = await s.state();
    tried.push(words + (Math.hypot(after.car.x - before.car.x, after.car.y - before.car.y) > 1 ? ' (it moved the cab instead: a Reset?)' : ''));
    if (!after.tom.inCar) return { out: true, how: words, prompt: p || null, tried, notShown: tried.length > 1 };
    if (Math.hypot(after.car.x - before.car.x, after.car.y - before.car.y) > 1) { /* a Reset moved the cab back: carry on from there */ }
  }
  return { out: false, how: tried.join('; then '), prompt: p || null, tried };
}
async function getIn(s, device) {
  const rd = await s.readout();
  const p = (rd.prompts || []).find((x) => /get in|drive|cab/i.test(x));
  if (device === 'pad') { const g = p && p.match(/^\[(.+?)\]/); const c = (g && (GLYPH[g[1].toUpperCase()] || GLYPH[g[1]])) || 'PadY'; await s.padDown(c); await s.ticks(4); await s.padUp(c); }
  else { const g = p && p.match(/^\[([A-Z])\]/); await s.tap(g ? 'Key' + g[1] : 'KeyE'); }
  // getting in walks him to the door and seats him (about 2 s): wait up to 3 s, as a player would
  for (let t = 0; t < 3; t += 0.25) { await s.seconds(0.25); if ((await s.state()).tom.inCar) return { in: true, prompt: p || null }; }
  return { in: false, prompt: p || null };
}
async function outAndIn(s, device, where) {
  const r = await getOut(s, device);
  if (!r.out) { await fail(s, 'cannot-get-out', `${where}: on the ${device === 'pad' ? 'pad' : 'keyboard'} (the prompt shows "${r.prompt || 'nothing'}"), pressing ${r.how} did not get Frank out of the cab`); return; }
  if (r.notShown) await fail(s, 'prompt-wrong-buttons', `${where}: on the ${device}, the prompt showed "${r.prompt || 'nothing'}" but that did not get Frank out; ${r.how} did (tried first: ${r.tried.slice(0, -1).join(', ')})`, { words: `${r.prompt || 'no prompt'} (${device})` });
  s.label = `${where}: on foot beside the cab`;
  await s.keyframe('out of the cab');
  if (device === 'pad') await cameraCheck(s, `${where}, on foot beside the cab`, { device: 'pad', seconds: 1.5 });
  const b = await getIn(s, device);
  if (!b.in) await fail(s, 'cannot-get-in', `${where}: on the ${device}, Frank could not get back into the cab (prompt: ${b.prompt || 'none'})`);
}
// Reset as the lab's own data names it (data/labs.json: the walking lab's reset, the yard's drive_yard.reset); the
// yard's moved off Triangle on 17 Dec, so a Reset is never assumed to be one button
let RESET = { walk: { key: 'KeyR', pad: 'PadY' }, drive: { key: 'KeyR', pad: 'PadY' } };
export function setResets(LABS) { RESET = { walk: LABS.reset || RESET.walk, drive: (LABS.drive_yard && LABS.drive_yard.reset) || LABS.reset || RESET.drive }; }
const resetName = (lab) => `${PAD_NAME[RESET[lab].pad] || RESET[lab].pad} or ${String(RESET[lab].key).replace(/^Key/, '')}`;
async function reset(s, device, lab = 'walk') { const r = RESET[lab]; if (device === 'pad') { await s.padDown(r.pad); await s.ticks(3); await s.padUp(r.pad); } else await s.tap(r.key); await s.seconds(1); }

export function driveScripts({ MAP, LABS, quick = false }) {
  setResets(LABS);
  const yard = LABS.drive_yard;
  const S = [];
  S.push({ name: 'drive-basics-pad', device: 'pad', run: async (s) => {
    await enterYard(s, 'pad');
    s.label = 'pad: throttle, steer, brake, reverse, handbrake';
    await s.keyframe('at the start');
    await s.expectMoves(true, 'R2 (throttle)');
    await gas(s, true, 'pad'); await s.seconds(3); await s.stick('L', 1, 0); await s.seconds(1.5); await s.stick('L', 0, 0);
    await s.expectMoves(false); await stopCab(s, 'pad', 2.5);
    s.label = 'pad: reverse on a held L2';
    await s.expectMoves(true, 'L2 at a standstill (reverse)'); await brake(s, true, 'pad'); await s.seconds(3); await brake(s, false, 'pad'); await s.expectMoves(false);
    s.label = 'pad: handbrake turn';
    await gas(s, true, 'pad'); await s.seconds(2.5); await s.stick('L', -1, 0); await s.padDown('PadB'); await s.seconds(1.2); await s.padUp('PadB'); /* verb:drive: Circle is the handbrake at the wheel */ await s.stick('L', 0, 0); await gas(s, false, 'pad'); await s.seconds(1.5);
    await s.keyframe('after a handbrake turn');
    s.label = 'pad: reset';
    await reset(s, 'pad', 'drive');
    const st = await s.state();
    if (Math.hypot(st.car.x - yard.start.x, st.car.y - yard.start.y) > 1) await fail(s, 'reset-wrong', `Reset (${resetName('drive')}) left the cab ${Math.hypot(st.car.x - yard.start.x, st.car.y - yard.start.y).toFixed(1)} m from the yard's start`);
  } });
  S.push({ name: 'drive-basics-keys', device: 'keyboard', run: async (s) => {
    await enterYard(s, 'keyboard');
    s.label = 'keys: W A S D, Space';
    await s.expectMoves(true, 'W'); await s.key('KeyW', 'down'); await s.seconds(3); await s.key('KeyA', 'down'); await s.seconds(1.2); await s.key('KeyA', 'up'); await s.expectMoves(false);
    await s.key('KeyW', 'up'); await s.key('KeyS', 'down'); await s.seconds(2.5);
    await s.expectMoves(true, 'S at a standstill (reverse)'); await s.seconds(2.5); await s.key('KeyS', 'up'); await s.expectMoves(false);
    await s.key('KeyW', 'down'); await s.seconds(2); await s.key('KeyD', 'down'); await s.key('Space', 'down'); await s.seconds(1); await s.releaseAll(); await s.seconds(1.5);
    await s.keyframe('after a handbrake turn on the keys');
  } });
  S.push({ name: 'drive-camera', device: 'pad', run: async (s) => {
    await enterYard(s, 'pad');
    s.label = 'camera: right stick at rest in the cab';
    await cameraCheck(s, 'in the cab at rest', { device: 'pad', seconds: 2, driving: true });
    s.label = 'camera: right stick while driving, all the way round';
    await gas(s, true, 'pad'); await s.seconds(1.5); await s.stick('L', 0.4, 0);
    await cameraCheck(s, 'in the cab while driving', { device: 'pad', seconds: 3, full: true, driving: true });
    await s.keyframe('right stick held while driving');
    await s.stick('L', 0, 0); await stopCab(s, 'pad');
    s.label = 'camera: right stick up and down';
    const h0 = (await s.state()).orbit.camUp; await s.stick('R', 0, 1); await s.seconds(1); await s.stick('R', 0, 0); const h1 = (await s.state()).orbit.camUp;
    await s.stick('R', 0, -1); await s.seconds(1); await s.stick('R', 0, 0); const h2 = (await s.state()).orbit.camUp;
    s.cameraResults.push({ where: 'in the cab, right stick up then down', device: 'pad', heights: [h0, h1, h2].map((v) => +(+v).toFixed(2)) });
    if (Math.abs(h1 - h0) < 0.05 && Math.abs(h2 - h1) < 0.05) await fail(s, 'camera-ignores-stick', 'in the cab: the right stick up and down did not raise or lower the camera at all');
    s.label = 'camera: the mouse in the cab';
    await cameraCheck(s, 'in the cab at rest', { device: 'mouse', driving: true });
    await s.key('KeyW', 'down'); await s.seconds(1);
    await cameraCheck(s, 'in the cab while driving', { device: 'mouse', driving: true });
    await s.releaseAll();
  } });
  S.push({ name: 'drive-out-and-in', device: 'pad', run: async (s, ctx) => {
    await enterYard(s, 'pad');
    s.label = 'get out on flat ground (pad)';
    await outAndIn(s, 'pad', 'on flat ground');
    s.label = 'get out on flat ground (keys)';
    await outAndIn(s, 'keyboard', 'on flat ground');
    const slope = ctx.targets.find((t) => t.kind === 'slope' || t.kind === 'rise');
    if (slope) {
      s.label = `get out on ${slope.name}`;
      await s.setDevice('keyboard');
      await driveTo(s, slope, { device: 'keyboard', speed: 7, within: 2.5, maxS: 25 }); await stopCab(s, 'keyboard');
      await s.keyframe('stopped on the slope');
      await outAndIn(s, 'keyboard', `on ${slope.name}`);
    }
    const wall = ctx.targets.find((t) => t.kind === 'building');
    if (wall) {
      s.label = `get out against ${wall.name}`;
      await driveTo(s, wall, { device: 'keyboard', speed: 4, within: 1, maxS: 30 }); await stopCab(s, 'keyboard');
      await s.keyframe('stopped against a wall');
      await outAndIn(s, 'keyboard', `against ${wall.name}`);
    }
  } });
  S.push({ name: 'drive-pause-save-mash', device: 'pad', run: async (s) => {
    await enterYard(s, 'pad');
    s.label = 'pause and resume mid-drive (Options)';
    await gas(s, true, 'pad'); await s.seconds(2); await gas(s, false, 'pad');
    await s.padTap('PadStart'); await s.ticks(4);
    const a = await s.state(); await s.seconds(1); const b = await s.state();
    if (!a.control.paused && !(await s.readout()).panels.length) await fail(s, 'pause-missing', 'Options mid-drive did not pause the game (no pause page and the game not paused)');
    else if (Math.hypot(a.car.x - b.car.x, a.car.y - b.car.y) > 0.05) await fail(s, 'pause-leaks', `the cab moved ${Math.hypot(a.car.x - b.car.x, a.car.y - b.car.y).toFixed(2)} m while the game was paused`);
    await s.keyframe('paused mid-drive');
    await s.padTap('PadStart'); await s.ticks(6);
    let c = await s.state();
    if (!c.control.movesFrank || c.control.paused) { await s.padTap('PadB'); await s.ticks(6); c = await s.state(); }
    if (!c.control.movesFrank || c.control.paused) { await fail(s, 'pause-stuck', 'after Options again (and Circle) the game did not give the cab back'); await s.tap('Escape'); await s.ticks(6); }
    s.label = 'save and reload mid-drive';
    await gas(s, true, 'pad'); await s.seconds(1.5);
    await s.save('pt-mid'); const sv = await s.state();
    await s.seconds(1.5); await s.restore('pt-mid'); await s.ticks(1);
    const rs = await s.state();
    const off = Math.hypot(rs.car.x - sv.car.x, rs.car.y - sv.car.y);
    if (off > 0.3 || Math.abs(angDiff(rs.car.ang, sv.car.ang)) > 0.05) await fail(s, 'reload-wrong', `a reload mid-drive put the cab ${off.toFixed(2)} m and ${deg(Math.abs(angDiff(rs.car.ang, sv.car.ang)))} degrees from where it was saved`);
    if (!rs.tom.inCar) await fail(s, 'reload-wrong', 'after a reload mid-drive Frank is no longer at the wheel');
    await s.expectMoves(true, 'R2 after a reload'); await s.seconds(2); await s.expectMoves(false); await s.releaseAll(); await stopCab(s, 'pad');
    s.label = 'mash every button';
    const R = rng(s.seed ^ 0x5eed);
    const buttons = Object.keys(PAD_NAME), keys = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'KeyE', 'KeyF', 'KeyR', 'KeyH', 'KeyQ', 'KeyT', 'Tab', 'KeyL'];
    for (let i = 0; i < 60; i++) {
      if (R() < 0.6) await s.padTap(buttons[Math.floor(R() * buttons.length)]); else await s.tap(keys[Math.floor(R() * keys.length)]);
      if (R() < 0.3) await s.stick(R() < 0.5 ? 'L' : 'R', R() * 2 - 1, R() * 2 - 1);
      await s.ticks(6);
    }
    await s.releaseAll(); await s.seconds(1);
    await s.keyframe('after mashing every button');
    // back to play, as a player would: close whatever is open
    for (let i = 0; i < 4; i++) { const c2 = await s.state(); if (c2.control.movesFrank && !c2.control.paused) break; await s.padTap('PadB'); await s.ticks(6); await s.tap('Escape'); await s.ticks(6); }
    s.label = 'hold everything at once';
    for (const k of ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'ShiftLeft']) await s.key(k, 'down');
    for (const b of ['PadRT', 'PadLT', 'PadA', 'PadLB', 'PadRB']) await s.padDown(b);
    await s.stick('L', 1, -1); await s.stick('R', -1, 1);
    await s.seconds(4); await s.keyframe('holding everything at once');
    await s.releaseAll(); await s.seconds(1);
    const f = await s.state();
    if (f.tom.inCar) { await s.expectMoves(true, 'R2 after holding everything'); await gas(s, true, 'pad'); await s.seconds(2.5); await s.expectMoves(false); await s.releaseAll(); }
  } });
  // the edges: each target approached head-on at full throttle, and the slopes, rises, kerbs and yard edges also at a
  // low speed from 45 degrees, the walls and things also tail first; after each, back away (this must move)
  S.push({ name: 'drive-edges', device: 'pad', edges: true, run: async (s, ctx) => {
    await enterYard(s, 'pad');
    for (const t of ctx.targets) {
      const passes = [{ how: 'head-on at full throttle', ang: 0, speed: Infinity }];
      if (!quick && ['slope', 'rise', 'kerb', 'yard edge'].includes(t.kind)) passes.push({ how: 'at low speed from 45 degrees', ang: PI / 4, speed: 4 });
      if (!quick && ['building', 'thing', 'water edge'].includes(t.kind)) passes.push({ how: 'tail first at low speed', ang: 0, speed: 3, reverse: true });
      for (const p of passes) {
        s.label = `${t.name} (${t.kind}), ${p.how}`;
        await reset(s, 'pad', 'drive');
        const st = await s.state();
        const base = Math.atan2(t.x - st.car.x, t.y - st.car.y) + p.ang;
        const dx = Math.sin(base), dy = Math.cos(base);
        // the run-up: 22 m out from the edge, from the first direction (straight from the start, then round) with
        // a clear straight run in; then a way there round the buildings and the water
        const B = ctx.blockers || (ctx.blockers = blockers(MAP)), Bt = ctx.blockersTight || (ctx.blockersTight = blockers(MAP, 0.3));
        let entry = null, ux = dx, uy = dy;
        for (const turn of [0, 0.5, -0.5, 1, -1, 1.6, -1.6, 2.3, -2.3, PI]) {
          const a = base + turn, ex = { x: t.x - Math.sin(a) * 22, y: t.y - Math.cos(a) * 22 };
          if (clearLine(Bt, ex, { x: t.x - Math.sin(a) * 2, y: t.y - Math.cos(a) * 2 }) && clearLine(B, ex, ex)) { entry = ex; ux = Math.sin(a); uy = Math.cos(a); break; }
        }
        if (!entry) { s.notes.push(`no clear straight run-up to ${t.name} from any side`); continue; }
        const way = route(B, { x: st.car.x, y: st.car.y }, entry) || [entry];
        let go = null;
        for (const w of way) { go = await driveTo(s, w, { device: 'pad', speed: 9, within: 4, maxS: 25 }); if (go.best > 10) break; }
        if (!go || go.best > 10) { s.notes.push(`could not reach the run-up to ${t.name} (best ${go ? go.best.toFixed(0) : '?'} m away from a way point)`); continue; }
        if (p.reverse) { await stopCab(s, 'pad', 1); await driveTo(s, { x: t.x, y: t.y }, { device: 'pad', reverse: true, within: 1, maxS: 12 }); }
        else await driveTo(s, { x: t.x, y: t.y, dx: ux, dy: uy }, { device: 'pad', speed: p.speed, within: 1.5, maxS: 10, through: t.through || 0 });
        await s.keyframe(`at ${t.name}`);
        await stopCab(s, 'pad', 1);
        s.label = `${t.name}: backing away`;
        await s.expectMoves(true, p.reverse ? 'R2 to drive away' : 'L2 to back away');
        if (p.reverse) { await gas(s, true, 'pad'); await s.seconds(2.5); } else { await brake(s, true, 'pad'); await s.seconds(3.5); }
        await s.expectMoves(false); await s.releaseAll();
      }
    }
  } });
  return S;
}

// ---------- the walking lab ----------
async function walkDir(s, bearing, mag = 1) {
  const o = (await s.state()).orbit;
  const look = (o.bearing || 0) + PI; // the camera looks at Frank from where it stands
  const rel = angDiff(look, bearing);
  return s.stick('L', +(Math.sin(rel) * mag).toFixed(3), +(Math.cos(rel) * mag).toFixed(3)); // the door's stick y is up (forward)
}
async function walkTo(s, tgt, { maxS = 12, within = 0.6, run = false } = {}) {
  const t0 = s.step; let best = Infinity;
  if (run) await s.key('ShiftLeft', 'down');
  while (s.step - t0 < maxS * 60) {
    const st = await s.state(); const d = Math.hypot(tgt.x - st.tom.x, tgt.y - st.tom.y);
    best = Math.min(best, d);
    if (d < within) break;
    await walkDir(s, Math.atan2(tgt.x - st.tom.x, tgt.y - st.tom.y));
    await s.ticks(15);
  }
  await s.stick('L', 0, 0); if (run) await s.key('ShiftLeft', 'up');
  return best;
}
// the pick, as a player reads it: the combined prompt's lines (split at " / "), the one sharing most words with the
// cue's "choose the ..." phrase; the pick opened by the pad button the cue names in brackets (pad LB), else L1
async function pickAsCue(s, cue) {
  const want = (cue.match(/choose (?:the )?(.+)$/) || [])[1] || '';
  const words = want.split(/[^a-z']+/).filter((w) => w.length > 2 && w !== 'the');
  const rd = await s.readout();
  const combined = (rd.prompts || []).find((p) => p.includes(' / '));
  if (!combined || !words.length) return;
  const lines = combined.replace(/^\[[^\]]*\]\s*/, '').split(' / ').map((x) => x.toLowerCase());
  let best = -1, score = 0;
  lines.forEach((l, i) => { const n = words.filter((w) => l.includes(w)).length; if (n > score) { score = n; best = i; } });
  if (best < 0) return;
  const named = (cue.match(/\(pad (\w+)\)/) || [])[1];
  const open = named && GLYPH[named.toUpperCase()] ? GLYPH[named.toUpperCase()] : named && XBOX[named.toUpperCase()] ? XBOX[named.toUpperCase()] : 'PadLB';
  await s.padTap(open);
  let up = false;
  for (let n = 0; n < 30 && !up; n++) { await s.ticks(1); up = ((await s.readout()).panels || []).some((x) => /pick which/i.test(x)); }
  if (!up) return;
  for (let i = 0; i < best; i++) { await s.padTap('PadDown'); await s.ticks(2); }
  await s.padTap('PadA');
  await s.ticks(40);
}
// follows a drill's goals as its cues say, by the pad: walks the way the drill faces (or into its wet strip when the
// goal is the wet ground), runs by L3 when the cue says run, slow by a light stick when it says slowly
async function doDrill(s, drill, MAP, limitS = 45) {
  const t0 = s.step; let running = false;
  const wet = (drill.wet_zones || [])[0];
  const setRun = async (on) => { if (on !== running) { if (on) await s.padDown('PadLS'); else await s.padUp('PadLS'); running = on; } };
  while (s.step - t0 < limitS * 60) {
    const st = await s.state(); if (!st.lab || st.lab.done) break;
    const g = (drill.goals || [])[st.lab.goal]; if (!g) break;
    const cue = (g.cue || '').toLowerCase();
    if (g.kind === 'walk' || g.kind === 'inside_walk' || g.kind === 'step') {
      const shown = ((await s.readout()).panels || []).join(' ').toLowerCase();
      await setRun(g.gait === 'gait_run' || /\brun\b/.test(shown));
      let bearing = drill.start.ang;
      // a goal on another surface (the cobbles, the road): walk to the nearest of it
      if (g.surface && !/wet/.test(g.surface) && MAP && surfaceAt(MAP, st.tom.x, st.tom.y) !== g.surface) {
        const to = nearestSurface(MAP, st.tom.x, st.tom.y, g.surface);
        if (to) bearing = Math.atan2(to.x + (to.x - st.tom.x) * 0.1 - st.tom.x, to.y + (to.y - st.tom.y) * 0.1 - st.tom.y);
      } else if (wet && /wet/.test(String(g.surface || '') + cue)) { const cx = (wet.x0 + wet.x1) / 2, cy = (wet.y0 + wet.y1) / 2; if (st.tom.x < wet.x0 || st.tom.x > wet.x1 || st.tom.y < wet.y0 || st.tom.y > wet.y1) bearing = Math.atan2(cx - st.tom.x, cy - st.tom.y); }
      else if (wet && /dry/.test(cue) && st.tom.x >= wet.x0 - 1 && st.tom.x <= wet.x1 && st.tom.y >= wet.y0 && st.tom.y <= wet.y1) bearing = drill.start.ang + PI;
      await walkDir(s, bearing, g.gait === 'gait_slow_walk' || /slow/.test(cue) ? 0.35 : 1);
    } else if (g.kind === 'turn') { await setRun(false); await s.stick('L', g.dir > 0 ? 0.8 : -0.8, 0.6); }
    // in a room the camera stands still: a player turns by pushing the stick the way the cue says, all the way
    else if (g.kind === 'inside_turn') { await setRun(false); await s.stick('L', (g.dir || (/right/.test(cue) ? 1 : -1)) > 0 ? 1 : -1, 0); }
    // a choice under one prompt ("... opens the pick: choose the stair door"): open the pick with the button the cue
    // names, step down to the line that best matches what the cue says to choose, and give it (Cross)
    else if (g.kind === 'in_room') { await setRun(false); await s.stick('L', 0, 0); await pickAsCue(s, cue); }
    else if (g.kind === 'enter' || g.kind === 'leave') { await setRun(false); await walkDir(s, drill.start.ang, 0.6); await s.ticks(10); await s.stick('L', 0, 0); await s.padTap('PadA'); }
    else if (g.kind === 'camera_away') await s.stick('L', 1, 0);
    else if (g.kind === 'recentred') { await s.stick('L', 0, 0); await s.padTap('PadRS'); }
    else await walkDir(s, drill.start.ang, 0.5);
    await s.ticks(15);
  }
  await setRun(false);
  await s.releaseAll(); await s.ticks(10);
  return (await s.state()).lab;
}
export function walkScripts({ MAP, LABS, quick = false }) {
  setResets(LABS);
  const S = [];
  S.push({ name: 'walk-pad-check', device: 'pad', run: async (s) => {
    await enterWalkLab(s, 'pad');
    s.label = 'the pad button check';
    await s.keyframe('the pad check page');
    const dead = [];
    for (const [c, name] of Object.entries(PAD_NAME)) {
      if (['PadB', 'PadStart'].includes(c)) { /* these light their own glyphs on this page */ }
      await s.padDown(c); await s.ticks(3);
      const lit = await s.page.evaluate((i) => { const el = document.querySelector(`[data-pad-button="${i}"]`); return el ? el.getAttribute('aria-pressed') === 'true' || el.classList.contains('on') || el.classList.contains('lit') : null; }, ['PadA', 'PadB', 'PadX', 'PadY', 'PadLB', 'PadRB', 'PadLT', 'PadRT', 'PadBack', 'PadStart', 'PadLS', 'PadRS', 'PadUp', 'PadDown', 'PadLeft', 'PadRight'].indexOf(c));
      await s.padUp(c); await s.ticks(3);
      if (lit === false) dead.push(name);
    }
    if (dead.length) await fail(s, 'pad-check-dead', `on the pad check page these buttons never lit their glyph: ${dead.join(', ')}`);
  } });
  LABS.drills.forEach((d, i) => {
    S.push({ name: `walk-drill-${d.file}`, device: 'pad', run: async (s, ctx) => {
      if (!(await enterDrill(s, i, 'pad'))) return;
      s.label = `${d.name}: done properly`;
      await s.keyframe(`${d.name} at its start`);
      const lab = await doDrill(s, d, MAP, quick ? 35 : 45);
      await s.keyframe(`${d.name} after doing it properly`);
      if (lab && !lab.done) await fail(s, 'drill-not-done', `${d.name}: followed every cue on the pad for ${quick ? 35 : 45} s and the drill never said complete (stuck at goal ${lab.goal + 1}: "${(d.goals[lab.goal] || {}).cue || ''}")`);
      s.label = `${d.name}: camera all round`;
      await cameraCheck(s, `on foot in ${d.name}`, { device: 'pad', seconds: 3, full: true });
      await cameraCheck(s, `on foot in ${d.name}`, { device: 'mouse' });
      s.label = `${d.name}: done badly (backwards, spinning, reset mid-way)`;
      await reset(s, 'pad');
      await s.stick('L', 0, -1); await s.stick('R', 1, 0); await s.seconds(2.5); await s.releaseAll();
      await reset(s, 'pad');
      const st = await s.state();
      const off = Math.hypot(st.tom.x - d.start.x, st.tom.y - d.start.y);
      if (st.tom.space === 'street' && (!d.start.space || d.start.space === 'street') && off > 0.8) await fail(s, 'reset-wrong', `${d.name}: Reset (${resetName('walk')}) left Frank ${off.toFixed(1)} m from the drill's start`);
      // the edges near this drill's start (street drills only)
      if (d.start.space && d.start.space !== 'street') return;
      const T = walkTargets(MAP, d.start, ctx.scanFor(d.start), { per: quick ? 1 : 2 }).slice(0, quick ? 4 : 99);
      for (const t of T) {
        s.label = `${d.name}: ${t.name} (${t.kind})`;
        await reset(s, 'pad');
        const best = await walkTo(s, t, { run: t.kind === 'wall' || t.kind === 'corner', maxS: 14 });
        if (best > 3) { s.notes.push(`${d.name}: could not reach ${t.name} (best ${best.toFixed(1)} m)`); continue; }
        // push on into it for a second, then walk away (this must move)
        const st2 = await s.state(); await walkDir(s, Math.atan2(t.x - st2.tom.x, t.y - st2.tom.y) || 0); await s.seconds(1.2);
        await s.keyframe(`${t.name}`);
        if (t.kind === 'door') { await s.stick('L', 0, 0); await s.padTap('PadA'); await s.seconds(1.5); await s.keyframe(`after Cross at ${t.name}`); const in2 = await s.state(); if (in2.tom.space !== 'street') { await s.padTap('PadA'); await s.seconds(1.5); } }
        await s.expectMoves(true, 'the left stick, walking away');
        const st3 = await s.state(); await walkDir(s, Math.atan2(st3.tom.x - t.x, st3.tom.y - t.y)); await s.seconds(1.5);
        await s.expectMoves(false); await s.releaseAll();
      }
    } });
  });
  return S;
}
// for the owner's list (owner.mjs): put the player in a camera state, and get out at a kind of place
export async function cameraState(s, state, fn) {
  const st = await s.state();
  if (state === 'foot') { if (st.tom.inCar) { const r = await getOut(s, 'keyboard'); if (!r.out) return s.notes.push('could not get out for an on-foot camera check'); } return fn('on foot', false); }
  if (!st.tom.inCar) await getIn(s, 'keyboard');
  if (state === 'cab-driving') { await gas(s, true, 'pad'); await s.seconds(1.5); await s.stick('L', 0.4, 0); await fn('in the cab while driving', true); await s.releaseAll(); return stopCab(s, 'pad'); }
  return fn('in the cab at rest', true);
}
export async function getOutAt(s, device, where, ctx) {
  const st = await s.state(); if (!st.tom.inCar) await getIn(s, 'keyboard');
  if (where !== 'flat') {
    const t = ctx.targets.find((x) => (where === 'slope' ? x.kind === 'slope' || x.kind === 'rise' : x.kind === 'building'));
    if (!t) return s.notes.push(`no ${where} found near the yard for a get-out check`);
    await driveTo(s, t, { device: 'keyboard', speed: where === 'wall' ? 4 : 7, within: where === 'wall' ? 1 : 2.5, maxS: 30 }); await stopCab(s, 'keyboard');
  }
  await outAndIn(s, device, `on ${where === 'flat' ? 'flat ground' : where === 'wall' ? 'ground against a wall' : 'a slope'}`);
}
export { driveTargets, cameraCheck, getOut, getIn, walkTo, walkDir, reset, fail, gas, brake, stopCab, waitControl, menu, GLYPH, PAD_NAME };
