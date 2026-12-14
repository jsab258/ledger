// Part B of round three, headless: on foot and the car door, traffic that reacts, damage stages, the police chase.
// Every check is a scripted scene in the same simulation the page runs. Writes round3/partb.json: the measured
// numbers, the lines the page shows in its notes, and the part B section of the changelog.
//   node test/partb.mjs            all checks and the chase statistics
//   node test/partb.mjs quick      the checks only
import fs from 'fs';
import { Sim, Autopilot, STEP } from '../src/sim.js';
import { Police, ESCAPE_S, CAUGHT_S, SPEEDING_MPH, SIGHT_M, REACH_M, FOOT_M, HELD_M, HELD_S } from '../src/police.js';
import { Walker, T_IN, T_OUT } from '../src/walker.js';
import { stageOf, STAGE_NAME, WRECK_POINTS } from '../src/damage.js';
import { signalState, signalGroup, SIGNAL_NODE } from '../src/signals.js';
import { defaultParams } from '../src/params.js';
import { env } from '../src/world.js';
import { lanes, NODES, PARKED, polyAt, GIVE_UP_S, ROUND } from '../src/traffic.js';
import { MPH, clamp, angDiff } from '../src/util.js';
const quick = process.argv.includes('quick');
let fails = 0; const ok = (name, cond, extra = '') => { if (!cond) fails++; console.log((cond ? 'ok   ' : 'FAIL ') + name + (extra ? '  ' + extra : '')); };
const out = { enter: {}, traffic: {}, damage: [], chase: {}, counts: {}, lines: [] };
const HOLD = { steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true };      // parked on the handbrake (a held brake pedal would select reverse after a moment)
// a world: the town, the walker, and the police car if asked for
function world(wet = 0, police = false, nAI = 8) { env.wet = wet; const sim = new Sim(defaultParams(), nAI), W = new Walker(sim); sim.walker = W; const P = police ? new Police(sim) : null; sim.car.auto = true; sim.car.assists = 1; return { sim, W, P, car: sim.car }; }
// one step of everything, the way the page does it: police, the player's car or their feet, the world
function tick(w, inp, walk, camYaw = 0) { if (w.P) w.P.update(STEP); if (w.W.state === 'drive') w.sim.drive(inp || HOLD, STEP); else w.sim.park(); w.W.step(STEP, walk || null, camYaw); w.sim.step(STEP); w.sim.impacts.length = 0; if (w.P) w.P.F.impacts.length = 0; }
const until = (w, cond, max, inp, walk) => { let t = 0; while (t < max && !cond()) { tick(w, inp, walk); t += STEP; } return t; };

// ---- B1: on foot, getting in and out ---------------------------------------------------------------------------
{
  const w = world(0), { W, car } = w; for (let i = 0; i < 60; i++) tick(w);
  ok('in the car and stopped, the button starts getting out', W.press() === null && W.state === 'out');
  const tOut = until(w, () => W.state === 'foot', 5);
  ok('getting out: open, step out, close', W.last.what === 'out' && Math.abs(tOut - (T_OUT.open + T_OUT.out + T_OUT.close)) < 0.05 && W.door[0] === 0, tOut.toFixed(2) + ' s; the walker stands ' + Math.hypot(W.x - w.sim.proxy.box.x, W.z - w.sim.proxy.box.z).toFixed(2) + ' m from the middle of the car, on its right');
  out.enter.exit_s = tOut;
  const side = (W.x - w.sim.proxy.box.x) * w.sim.proxy.box.ux + (W.z - w.sim.proxy.box.z) * w.sim.proxy.box.uz;
  ok('the driver gets out on the right (right-hand drive)', side < -1);
  // straight back in from where they stand
  ok('beside the driver\'s door the button starts getting in', W.press() === null && W.state === 'in' && W.how === 'driver door');
  const tIn = until(w, () => W.state === 'drive', 6);
  ok('getting in at the door takes about 1.5 to 2.5 seconds', tIn >= 1.5 && tIn <= 2.5 && W.last.what === 'in', tIn.toFixed(2) + ' s: reach, open ' + T_IN.open + ', sit ' + T_IN.sit + ', close ' + T_IN.close);
  out.enter.at_door_s = tIn;
  // from two steps away
  W.press(); until(w, () => W.state === 'foot', 5);
  until(w, () => false, 0.7, null, { stick: false, fwd: 1, turn: 0, run: false });             // a couple of steps away from the car (the walker faces away after getting out)
  const away = Math.hypot(W.x - W.doorPoint(-1, [0, 0])[0], W.z - W.doorPoint(-1, [0, 0])[1]);
  W.press(); const tIn2 = until(w, () => W.state === 'drive', 6);
  ok('from a couple of steps away it is still inside 2.5 seconds', tIn2 <= 2.5 && tIn2 > tIn, tIn2.toFixed(2) + ' s from ' + away.toFixed(1) + ' m');
  out.enter.from_steps_s = tIn2; out.enter.from_steps_m = away;
  // too far: nothing happens
  W.press(); until(w, () => W.state === 'foot', 5); until(w, () => false, 3, null, { stick: false, fwd: 1, turn: 0, run: false });
  ok('too far from the car the button does nothing', typeof W.press() === 'string' && W.state === 'foot', 'walked ' + Math.hypot(W.x - w.sim.proxy.box.x, W.z - w.sim.proxy.box.z).toFixed(1) + ' m off at ' + W.speed.toFixed(1) + ' m/s');
  // walk back with the stick and get in again; then cancel one by moving away
  W.placeBeside(-1, 0.9); W.press(); until(w, () => W.phase === 'open' && W.t > 0.2, 3);
  until(w, () => W.state === 'foot', 2, null, { stick: false, fwd: -1, turn: 0, run: false });
  const ajar = W.door[0]; for (let i = 0; i < 80; i++) tick(w);
  ok('getting in is called off by moving away, and the door shuts again', W.state === 'foot' && W.last.what === 'cancel' && ajar > 0 && W.door[0] === 0, 'called off ' + W.last.secs.toFixed(2) + ' s in, with the door ' + Math.round(ajar * 100) + '% open');
  // the car does not roll away while its driver is out
  ok('the car stays put while the driver is on foot', Math.hypot(car.vel[0], car.vel[2]) < 0.05);
  // the wrong side: slide across (default)
  W.placeBeside(1, 0.55); W.press({ round: false }); const tSlide = until(w, () => W.state === 'drive', 8);
  ok('from the passenger side: in through that door and across to the wheel', W.last.how === 'slide across' && tSlide > 1.5 && tSlide < 3, tSlide.toFixed(2) + ' s');
  out.enter.slide_across_s = tSlide;
  // the wrong side: walk round (setting)
  W.press(); until(w, () => W.state === 'foot', 5); W.placeBeside(1, 0.55); W.press({ round: true }); const tRound = until(w, () => W.state === 'drive', 15);
  ok('or, as a setting, walk round to the driver\'s door', W.last.how === 'walk round' && tRound > tSlide && tRound < 9, tRound.toFixed(2) + ' s');
  out.enter.walk_round_s = tRound;
  // not while moving
  const inp = { steer: 0, throttle: 0.6, brake: 0, handbrake: 0, direct: true }; until(w, () => car.speed > 4, 6, inp);
  ok('getting out is refused while the car is moving', typeof W.press() === 'string' && W.state === 'drive');
}

// ---- B2: traffic that reacts -----------------------------------------------------------------------------------
{
  // a person steps out in front of a car: it stops, waits, and sounds its horn after about three seconds
  const w = world(0), { W, sim } = w, T = sim.traffic; W.placeBeside(-1, 0.6);
  let a = null; const t = [0, 0];
  until(w, () => { a = T.ai.find((q) => q.state === 'drive' && q.seg.kind === 'lane' && q.v > 7 && q.seg.len - q.s > 45 && q.s > 5 && !q.seg.zones); return !!a; }, 60);
  T.ahead(a, 24, t); W.x = t[0] + a.latx * -3.2; W.z = t[1] + a.latz * -3.2; W.state = 'foot'; W.heading = Math.atan2(a.latx, a.latz);        // on the kerb side, facing across the road
  const v0 = a.v; let horn = -1, stopAt = -1, minGap = 1e9, touched = false, tt = 0, stepped = -1;
  // wait until the car is about 16 m off, then step out into its lane and stand there
  for (; tt < 20; tt += STEP) {
    const gapNow = (W.x - a.b.x) * a.fx + (W.z - a.b.z) * a.fz - a.b.hl;
    if (stepped < 0 && gapNow < 16) stepped = tt;
    const inLane = Math.abs((W.x - t[0]) * a.latx + (W.z - t[1]) * a.latz) < 0.25;
    tick(w, null, stepped >= 0 && !inLane ? { stick: false, fwd: 1, turn: 0, run: false } : null);
    const gap = (W.x - a.b.x) * a.fx + (W.z - a.b.z) * a.fz - a.b.hl; if (gap < minGap) minGap = gap; if (gap < 0.3) touched = true;
    if (stopAt < 0 && stepped >= 0 && a.v < 0.2) stopAt = tt;
    for (const e of sim.events) if (e.type === 'horn' && horn < 0 && stopAt >= 0) horn = tt;
    if (horn >= 0 && tt > horn + 1) break;
  }
  ok('a car stops for a person who steps out', stopAt >= 0 && !touched && minGap > 1 && a.state === 'drive', `from ${(v0 * MPH).toFixed(0)} mph, the person stepped out ${(stopAt - stepped).toFixed(1)} s before it stopped; it stopped ${minGap.toFixed(1)} m short`);
  ok('and sounds its horn after about 3 seconds', horn >= 0 && horn - stopAt > 2.5 && horn - stopAt < 3.8, horn >= 0 ? (horn - stopAt).toFixed(2) + ' s after stopping' : 'no horn');
  out.traffic.person = { from_mph: v0 * MPH, stop_gap_m: minGap, horn_after_s: horn - stopAt };
  // the person walks on: the car drives off again
  const back = until(w, () => a.v > 2, 12, null, { stick: false, fwd: 1, turn: 0, run: true });
  ok('when the person has gone it drives on', a.v > 2 && back < 8, back.toFixed(1) + ' s after the person moved off');
}
{
  // cut up: the player pulls out right in front of a moving car
  const w = world(0), { sim, car } = w, T = sim.traffic; let a = null; const t = [0, 0];
  until(w, () => { a = T.ai.find((q) => q.state === 'drive' && q.seg.kind === 'lane' && q.v > 8 && q.seg.len - q.s > 50 && q.s > 5 && !q.seg.zones); return !!a; }, 60);
  T.ahead(a, 9.5, t); car.reset(t[0], t[1], Math.atan2(a.fx, a.fz), 3.2); sim.proxy.sync();           // the player appears 9.5 m ahead doing 7 mph
  let horn = false, cut = false, hit = 0, minV = a.v; const v0 = a.v, slow = { steer: 0, throttle: 0.12, brake: 0, handbrake: 0, direct: true };
  for (let tt = 0; tt < 4; tt += STEP) { tick(w, slow); for (const e of sim.events) { if (e.type === 'horn') horn = true; if (e.type === 'cutup') cut = true; if (e.type === 'hit') hit = Math.max(hit, e.mph); } if (a.v < minV) minV = a.v; }
  ok('cut up by the player, a driver brakes hard and sounds the horn', cut && horn && minV < v0 - 3 && hit < 5, `from ${(v0 * MPH).toFixed(0)} mph down to ${(minV * MPH).toFixed(0)} mph` + (hit > 0 ? ', touching at ' + hit.toFixed(1) + ' mph' : ', no contact'));
  out.traffic.cutup = { from_mph: v0 * MPH, down_to_mph: minV * MPH, contact: hit };
}
{
  // a slow crash coming: the player stopped half in the lane, close ahead. Braking alone is not enough, so it swerves a little.
  const w = world(0), { sim, car } = w, T = sim.traffic; let a = null; const t = [0, 0];
  until(w, () => { a = T.ai.find((q) => q.state === 'drive' && q.seg.kind === 'lane' && q.v > 8 && q.seg.len - q.s > 50 && q.s > 5 && !q.seg.zones); return !!a; }, 60);
  T.ahead(a, 11, t); car.reset(t[0] - a.latx * 1.5, t[1] - a.latz * 1.5, Math.atan2(a.fx, a.fz), 0); sim.proxy.sync();   // stopped by the kerb with its side in the lane, 7 m ahead
  let swerve = false, maxOff = 0, st = -1, mph = 0; const v0 = a.v;
  for (let tt = 0; tt < 4; tt += STEP) { tick(w); for (const e of sim.events) { if (e.type === 'swerve') swerve = true; if (e.type === 'hit' && e.car === sim.player) { st = Math.max(st, e.st); mph = Math.max(mph, e.mph); } } if (Math.abs(a.off) > maxOff) maxOff = Math.abs(a.off); }
  ok('a driver swerves a little to avoid a slow crash', swerve && maxOff > 0.4 && st <= 0, `moved ${maxOff.toFixed(2)} m aside from ${(v0 * MPH).toFixed(0)} mph; ` + (st < 0 ? 'no contact' : 'touched at ' + mph.toFixed(1) + ' mph'));
  out.traffic.swerve = { aside_m: maxOff, contact_mph: st < 0 ? 0 : mph };
}
{
  // hit traffic goes to full physics, then drives on or stays for good, by the damage
  const scene = (mph) => {
    const w = world(0), { sim, car } = w, T = sim.traffic; let a = null;
    // a car waiting at a junction or at the lights, with nobody close behind it
    until(w, () => { a = T.ai.find((q) => q.state === 'drive' && q.seg.kind === 'lane' && q.hold && q.v < 0.05 && q.seg.len - q.s < 3 && !T.bodies.some((o) => o !== q.b && Math.hypot(o.x - (q.b.x - q.fx * 6), o.z - (q.b.z - q.fz * 6)) < 5)); return !!a; }, 120);
    // the player rolls into its tail at the wanted speed
    const gap0 = a.b.hl + 1.98 + 0.9; car.reset(a.b.x - a.fx * gap0, a.b.z - a.fz * gap0, Math.atan2(a.fx, a.fz), mph / MPH); sim.proxy.sync();
    const drive = { steer: 0, throttle: 0, brake: 0, handbrake: 0, direct: true }; let woke = false, hit = null, full = 0;
    until(w, () => { const e0 = mph / MPH - car.speed; drive.throttle = Math.max(0, Math.min(1, 0.2 + e0 * 0.8)); for (const e of sim.events) if (e.type === 'hit' && e.car === sim.player && !hit) hit = e; if (a.state === 'full') woke = true; return !!hit; }, 4, drive);
    let tt = 0, movedOn = -1; const brake = { steer: 0, throttle: 0, brake: 1, handbrake: 0, direct: true }; let backed = false;
    for (; tt < 22; tt += STEP) {
      // the player backs out of the way after a moment, so the other driver has room to go
      if (tt > 1 && !backed) { car.reset(a.b.x - a.fx * 14, a.b.z - a.fz * 14 , Math.atan2(a.fx, a.fz), 0); sim.proxy.sync(); backed = true; }
      tick(w, brake); if (a.state === 'full') { woke = true; full += STEP; } if (movedOn < 0 && a.state === 'drive' && a.v > 1) { movedOn = tt; break; } }
    return { mph: hit ? hit.mph : 0, kind: hit ? hit.kind : '', st: hit ? a.dmg.worst : -1, woke, full, movedOn, forGood: a.forGood, hazard: a.hazard, state: a.state };
  };
  const bump = scene(3), dent = scene(9), crumple = scene(22);
  ok('a car that is hit goes on to full physics', bump.woke && dent.woke && crumple.woke, `on full physics for ${bump.full.toFixed(1)}, ${dent.full.toFixed(1)} and ${crumple.full.toFixed(1)} s after hits at ${bump.mph.toFixed(0)}, ${dent.mph.toFixed(0)} and ${crumple.mph.toFixed(0)} mph`);
  out.traffic.hit = { bump_mph: bump.mph, bump_on_s: bump.movedOn, dent_mph: dent.mph, dent_on_s: dent.movedOn, crumple_mph: crumple.mph, full_physics_s: [bump.full, dent.full, crumple.full] };
  ok('bumped or dented, it stops, then drives on', bump.movedOn > 0 && dent.movedOn > 0 && dent.movedOn > bump.movedOn, `drives on ${bump.movedOn.toFixed(1)} s after a ${bump.mph.toFixed(0)} mph bump, ${dent.movedOn.toFixed(1)} s after a ${dent.mph.toFixed(0)} mph dent`);
  ok('crumpled, it stays where it stopped with its hazard lights on', crumple.forGood && crumple.movedOn < 0 && crumple.hazard && crumple.state === 'crashed', `hit at ${crumple.mph.toFixed(0)} mph`);
}

// ---- B3: damage stages --------------------------------------------------------------------------------------
// The stage of a hit is decided by the closing speed (how fast the car and what it hits come together), not by
// the road speed: a scrape along a wall at 30 mph closes at a few mph and is a bump.
// Scene 1: the player's car is run square into the tail of the first parked car on Back Street at a set speed.
// "Speed lost" is read 0.15 s after the first touch, before the driver could do anything about it.
const PK = PARKED[0];
function crash(mph, wet = 0) {
  const w = world(wet), { sim, car } = w, v = mph / MPH, d0 = 2.0 + 1.98 + Math.max(1.2, v * 0.5);
  car.reset(PK[0] - d0, PK[1], PK[2], v); sim.proxy.sync();
  const drive = { steer: 0, throttle: 0, brake: 0, handbrake: 0, direct: true }; let hit = null, prev = v;
  until(w, () => { for (const e of sim.events) if (e.type === 'hit' && e.car === sim.player && !hit) hit = e; if (hit) return true; prev = car.speed; drive.throttle = Math.max(0, Math.min(1, 0.15 + (v - car.speed) * 0.8)); return false; }, 5, drive);
  drive.throttle = 0; for (let i = 0; i < 18; i++) tick(w, drive);            // 0.15 s on
  const after = Math.max(0, car.speed);
  return { w, mph: hit ? hit.mph : 0, st: hit ? hit.st : -1, before: prev * MPH, after: after * MPH, lost: prev > 0 ? 1 - after / prev : 0, dmg: sim.player.dmg };
}
// Scene 2: a glancing hit on the long wall on the north side of Fore Street, at a set road speed and angle.
function scrape(mph, deg) {
  const w = world(0, false, 0), { sim, car } = w, v = mph / MPH;
  car.reset(-31, -5.6 + 0.82 + 0.5, Math.PI / 2 + deg * Math.PI / 180, v); sim.proxy.sync();
  const drive = { steer: 0, throttle: 0.3, brake: 0, handbrake: 0, direct: true }; let hit = null, prev = v; const sp = () => Math.hypot(car.vel[0], car.vel[2]);
  until(w, () => { for (const e of sim.events) if (e.type === 'hit' && e.car === sim.player && !hit) hit = e; if (hit) return true; prev = sp(); return false; }, 3, drive);
  for (let i = 0; i < 36; i++) tick(w, drive);                                 // 0.3 s on, still sliding along the wall
  return { mph: hit ? hit.mph : 0, st: hit ? hit.st : -1, kind: hit ? hit.kind : '', before: prev * MPH, after: sp() * MPH, lost: 1 - sp() / prev, dmg: sim.player.dmg };
}
{
  const aims = [3, 10, 22, 40], rows = aims.map((m) => crash(m));
  for (let i = 0; i < 4; i++) { const r = rows[i]; out.damage.push({ scene: 'square into a parked car', aimed_mph: aims[i], closing_mph: r.mph, stage: r.st, stage_name: STAGE_NAME[r.st] || 'none', speed_before_mph: r.before, speed_after_mph: r.after, speed_lost_pct: r.lost * 100, pull_deg: Math.abs(r.dmg.pull) * 57.2958, power_pct: r.dmg.power * 100, drives: !r.dmg.dead }); }
  const s0 = scrape(30, 5.7), s1 = scrape(30, 19.5);
  for (const [r, deg] of [[s0, 5.7], [s1, 19.5]]) out.damage.push({ scene: 'glancing along a wall at ' + deg + ' degrees', aimed_mph: 30, closing_mph: r.mph, stage: r.st, stage_name: STAGE_NAME[r.st] || 'none', speed_before_mph: r.before, speed_after_mph: r.after, speed_lost_pct: r.lost * 100, pull_deg: Math.abs(r.dmg.pull) * 57.2958, power_pct: r.dmg.power * 100, drives: !r.dmg.dead });
  ok('under 5 mph: no damage', rows[0].st === 0 && rows[0].dmg.points === 0 && rows[0].dmg.pull === 0 && rows[0].dmg.power === 1, `${rows[0].mph.toFixed(1)} mph square into a parked car: ${STAGE_NAME[0]}`);
  ok('under 5 mph: little speed lost (a scrape along a wall at 30 mph)', s0.st === 0 && s0.kind === 'wall' && s0.dmg.points === 0 && s0.lost < 0.08, `closing at ${s0.mph.toFixed(1)} mph: ${STAGE_NAME[0]}, ${s0.before.toFixed(1)} mph before, ${s0.after.toFixed(1)} mph after (${(s0.lost * 100).toFixed(1)}% lost)`);
  ok('5 to 15 mph: dents, and about 30 to 60% of the speed lost', rows[1].st === 1 && rows[1].dmg.points === 1 && !rows[1].dmg.dead && rows[1].lost >= 0.3 && rows[1].lost <= 0.6, `${rows[1].mph.toFixed(1)} mph square into a parked car: ${STAGE_NAME[1]}, ${rows[1].before.toFixed(1)} mph before, ${rows[1].after.toFixed(1)} mph after (${(rows[1].lost * 100).toFixed(0)}% lost)`);
  ok('a glancing dent costs less than a square one', s1.st === 1 && s1.lost > 0.05 && s1.lost < rows[1].lost, `30 mph into a wall at 19.5 degrees closes at ${s1.mph.toFixed(1)} mph: ${STAGE_NAME[1]}, ${(s1.lost * 100).toFixed(0)}% lost`);
  ok('15 to 30 mph: panels crumple and the steering pulls to one side', rows[2].st === 2 && Math.abs(rows[2].dmg.pull) > 0.005 && !rows[2].dmg.dead && rows[2].w.car.steerBias === rows[2].dmg.pull, `${rows[2].mph.toFixed(1)} mph: ${STAGE_NAME[2]}, steering pulls ${(Math.abs(rows[2].dmg.pull) * 57.3).toFixed(1)} degrees at the wheels, engine at ${(rows[2].dmg.power * 100).toFixed(0)}%, ${(rows[2].lost * 100).toFixed(0)}% of the speed lost`);
  // felt in the handling: hands off at 30 mph the crumpled car drifts off its line
  { const w = rows[2].w, { sim, car } = w; car.reset(-40, -1.65, Math.PI / 2, 13.4); sim.proxy.sync(); const z0 = car.pos[2], go = { steer: 0, throttle: 0.3, brake: 0, handbrake: 0, direct: true }; for (let i = 0; i < 240; i++) tick(w, go);
    ok('and the pull is felt: hands off, the car drifts off its line', Math.abs(car.pos[2] - z0) > 0.5, Math.abs(car.pos[2] - z0).toFixed(1) + ' m off line after 2 s at 30 mph'); out.damage[2].drift_m_in_2s = Math.abs(car.pos[2] - z0); }
  ok('over about 35 mph: the car will not drive on', rows[3].st === 3 && rows[3].dmg.dead && rows[3].dmg.power === 0, `${rows[3].mph.toFixed(1)} mph: ${STAGE_NAME[3]}`);
  { const w = rows[3].w, { sim, car } = w; car.reset(-40, -1.65, Math.PI / 2, 0); sim.proxy.sync(); const go = { steer: 0, throttle: 1, brake: 0, handbrake: 0, direct: true }; for (let i = 0; i < 480; i++) tick(w, go);
    ok('full throttle for four seconds moves a wrecked car nowhere', Math.abs(car.speed) < 0.5, (car.speed * MPH).toFixed(1) + ' mph'); }
  // enough smaller hits end it too; one repair mends everything
  { const w = world(0), D = w.sim.player.dmg; let n = 0; while (!D.dead && n < 20) { D.hit(10, 0.5, 1.5); n++; } const dents = n; D.reset(); n = 0; while (!D.dead && n < 20) { D.hit(22, 0.5, 1.5); n++; }
    ok('enough smaller hits end it too', dents === WRECK_POINTS && n === 3, `${dents} dents, or ${n} crumples`); out.counts.dents_to_wreck = dents; out.counts.crumples_to_wreck = n;
    D.reset(); ok('a repair mends it', !D.dead && D.points === 0 && D.pull === 0 && D.power === 1); }
  ok('the stage boundaries are 5, 15 and 35 mph', stageOf(4.9) === 0 && stageOf(5) === 1 && stageOf(14.9) === 1 && stageOf(15) === 2 && stageOf(34.9) === 2 && stageOf(35) === 3);
}

// ---- B4: the police chase -------------------------------------------------------------------------------------
// one chase: the player's car driven by the demo driver at a given pace (or standing still), the police started
// by its test button after 8 s. what(w, t): something the scene does on the way.
function chase({ wet = 0, pace = 0, corner = 0, seed = 1, max = 200, what = null }) {
  const w = world(wet, true), { sim, P, car } = w; let ap = null;
  if (pace) { ap = new Autopilot(sim, pace); ap.r = seed * 7919; ap.urgent = true; ap.cornerPace = corner || pace; ap.begin(); }
  let t = 0, seen = 0, lastSeen = 0, nudgeMph = 0, policeTop = 0, playerTop = 0, rescues = 0, steps = 0; const dists = [];
  for (; t < max + 8; t += STEP) {
    if (Math.abs(t - 8) < STEP / 2) P.test();
    if (what) what(w, t - 8);
    if (ap && w.W.state === 'drive' && !sim.player.dmg.dead) { const inp = ap.update(STEP); tick(w, inp); if (ap.stuck > 3.5) { sim.recover(); ap.begin(); rescues++; } } else tick(w);
    for (const e of sim.events) if (e.type === 'hit' && e.car === P.F && e.other === sim.player) nudgeMph = Math.max(nudgeMph, e.mph);
    if (P.state === 'chase') { steps++; if (P.sees) { seen += STEP; lastSeen = P.chaseT; if (steps % 12 === 0) dists.push(P.dist); } policeTop = Math.max(policeTop, P.F.veh.speed); playerTop = Math.max(playerTop, car.speed); }
    if (P.result) break;
  }
  dists.sort((a, b) => a - b);
  return { result: P.result ? P.result.result : 'still going', secs: P.result ? P.result.secs : max, seen, lastSeen, nudges: P.nudges, nudgeMph, medianGap: dists.length ? dists[dists.length >> 1] : 0, policeTop: policeTop * MPH, playerTop: playerTop * MPH,
    playerPoints: sim.player.dmg.points, playerDead: sim.player.dmg.dead, policePoints: P.F.dmg.points, rescues, why: P.why, w };
}
const slim = (c) => { const o = { ...c }; delete o.w; return o; };
{
  const c = chase({ wet: 0, pace: 0 });
  ok('a scripted chase that is caught: the player stays where they are', c.result === 'caught' && c.secs > CAUGHT_S && c.secs < 30 && c.why === 'test button', `caught ${c.secs.toFixed(1)} s after the chase began (the police car drives up, then ${CAUGHT_S} s stopped within reach)`);
  out.chase.caught_script = slim(c);
  const e = chase({ wet: 0, pace: 1.75, corner: 1.6, seed: 2 });
  ok('a scripted chase that is escaped: the demo driver at full pace', e.result === 'escaped' && e.secs < 120 && Math.abs(e.secs - e.lastSeen - ESCAPE_S) < 0.1, `escaped after ${e.secs.toFixed(1)} s: in sight for ${e.seen.toFixed(0)} s, last seen at ${e.lastSeen.toFixed(1)} s, then ${ESCAPE_S} s out of sight`);
  out.chase.escaped_script = slim(e);
  // the same car, the same settings: nothing the player's car cannot do
  const P = e.w.P, sim = e.w.sim;
  ok('the police car is the player\'s car: same model, same settings, same power', P.F.veh.constructor === sim.car.constructor && P.F.veh.p === sim.car.p && P.F.veh.powerScale <= 1 && P.F.veh.auto && P.F.veh.assists === 1, `fastest in that chase: police ${e.policeTop.toFixed(0)} mph, player ${e.playerTop.toFixed(0)} mph`);
  // caught the other way: the car will not drive on. The police car still has to reach it.
  let gapAtWreck = 0, mphAtWreck = 0;
  const d = chase({ wet: 0, pace: 1.5, corner: 1.4, seed: 3, what: (w, t) => { if (Math.abs(t - 4) < STEP / 2) { w.sim.player.dmg.hit(40, 0, 1.9); gapAtWreck = w.P.dist; mphAtWreck = w.car.speed * MPH; } } });
  ok('a wrecked car is caught where it stops', d.result === 'caught' && d.playerDead && d.secs > 4.5 && d.secs < 4 + gapAtWreck / 6 + 4, `wrecked 4.0 s into the chase at ${mphAtWreck.toFixed(0)} mph with the police car ${gapAtWreck.toFixed(0)} m behind; caught at ${d.secs.toFixed(1)} s`);
  out.chase.wrecked_script = { wrecked_at_s: 4, gap_m: gapAtWreck, caught_at_s: d.secs };
  // getting out and standing there does not shake it off either
  const f = chase({ wet: 0, pace: 0, what: (w, t) => { if (Math.abs(t - 0.5) < STEP / 2) w.W.press(); } });
  ok('on foot beside the car, the player is caught as well', f.result === 'caught' && f.w.W.state === 'foot', `caught ${f.secs.toFixed(1)} s after the chase began`);
}
{
  // what starts a chase: reckless driving where the police car can see it
  const near = (w, back = 26) => { const { sim, P } = w, q = sim.proxy.box, v = P.F.veh; v.reset(q.x - q.vx * back, q.z - q.vz * back, Math.atan2(q.vx, q.vz), 0); P.F.proxy.sync(); P.F.mirror(); P.auto.begin(); P.cool = 0; };
  // 1. hitting a car
  { const w = world(0, true), { sim, P, car } = w; car.reset(PK[0] - 14, PK[1], PK[2], 5); sim.proxy.sync(); near(w, 22); const go = { steer: 0, throttle: 0.25, brake: 0, handbrake: 0, direct: true };
    const t = until(w, () => P.state === 'chase', 6, go); ok('hitting a car in its sight starts a chase', P.state === 'chase' && P.why === 'hit a car' && P.lights, 'after ' + t.toFixed(1) + ' s'); }
  // 2. the same crash with the police car streets away: nothing
  { const w = world(0, true), { sim, P, car } = w; car.reset(PK[0] - 14, PK[1], PK[2], 5); sim.proxy.sync(); const go = { steer: 0, throttle: 0.25, brake: 0, handbrake: 0, direct: true }; until(w, () => false, 5, go);
    ok('the same crash out of its sight starts nothing', P.state === 'patrol' && sim.player.dmg.points > 0 && !P.sees, 'police car ' + P.dist.toFixed(0) + ' m away behind buildings'); }
  // 3. running the red light
  { const w = world(0, true, 0), { sim, P, car } = w, N = NODES[SIGNAL_NODE];
    until(w, () => signalState(sim.time, signalGroup('E')) === 'red' && signalState(sim.time + 6, signalGroup('E')) === 'red', 40);
    car.reset(N[0] - 1.65, N[1] + 30, Math.PI, 11); sim.proxy.sync(); near(w, 24); const go = { steer: 0, throttle: 0.4, brake: 0, handbrake: 0, direct: true }; let red = false;
    const t = until(w, () => { for (const e of sim.events) if (e.type === 'redlight') red = true; return P.state === 'chase'; }, 6, go);
    ok('running the red light in its sight starts a chase', red && P.state === 'chase' && P.why === 'ran a red light', 'after ' + t.toFixed(1) + ' s'); }
  // 4. going through on green is no offence
  { const w = world(0, true, 0), { sim, P, car } = w, N = NODES[SIGNAL_NODE];
    until(w, () => signalState(sim.time, signalGroup('E')) === 'green' && signalState(sim.time + 5, signalGroup('E')) === 'green', 40);
    car.reset(N[0] - 1.65, N[1] + 30, Math.PI, 11); sim.proxy.sync(); near(w, 24); const go = { steer: 0, throttle: 0.3, brake: 0, handbrake: 0, direct: true }; until(w, () => false, 5, go);
    ok('going through on green starts nothing', P.state === 'patrol'); }
  // 5. speeding past it
  { const w = world(0, true, 0), { sim, P, car } = w; car.reset(-58, -1.65, Math.PI / 2, 24); sim.proxy.sync(); const v = P.F.veh; v.reset(-10, 1.65, -Math.PI / 2, 0); P.F.proxy.sync(); P.F.mirror(); P.auto.begin(); P.cool = 0;
    const go = { steer: 0, throttle: 0.8, brake: 0, handbrake: 0, direct: true }; const d0 = Math.hypot(car.pos[0] + 10, car.pos[2] - 1.65), t = until(w, () => P.state === 'chase', 5, go);
    ok('speeding past it starts a chase', P.state === 'chase' && P.why === 'speeding past' && t > 0.2 && P.dist < 31, `at ${(car.speed * MPH).toFixed(0)} mph (it reacts above ${SPEEDING_MPH} mph, within 30 m): from ${d0.toFixed(0)} m away the chase began at ${P.dist.toFixed(0)} m`); }
  // the same pass at a legal speed
  { const w = world(0, true, 0), { sim, P, car } = w; car.reset(-58, -1.65, Math.PI / 2, 12); sim.proxy.sync(); const v = P.F.veh; v.reset(-10, 1.65, -Math.PI / 2, 0); P.F.proxy.sync(); P.F.mirror(); P.auto.begin(); P.cool = 0;
    const go = { steer: 0, throttle: 0.2, brake: 0, handbrake: 0, direct: true }; let top = 0; until(w, () => { top = Math.max(top, car.speed); return false; }, 3.5, go);
    ok('driving past it at town speed starts nothing', P.state === 'patrol' && top * MPH < SPEEDING_MPH, `passed at ${(top * MPH).toFixed(0)} mph`); }
  // a light nudge: the player holds a steady 20 mph west along Back Street with the police car behind
  { const w = world(0, true, 0), { sim, P, car } = w, Z = -58.35, H = -Math.PI / 2; car.reset(40, Z, H, 9); sim.proxy.sync(); const v = P.F.veh; v.reset(54, Z, H, 9); v.auto = true; v.assists = 1; P.F.proxy.sync(); P.F.mirror(); P.auto.begin('IH'); P.cool = 0; P.test();
    const go = { steer: 0, throttle: 0, brake: 0, handbrake: 0, direct: true }; let touch = 0, at = -1, vBefore = 0, vAfter = 0, tt = 0, yawMax = 0;
    for (; tt < 12; tt += STEP) { go.throttle = clamp(0.12 + (9 - car.speed) * 0.6, 0, 1); go.steer = clamp((Z - car.pos[2]) * 0.15 + angDiff(H, car.heading) * 1.2, -0.3, 0.3);
      const before = car.speed; tick(w, go);
      for (const e of sim.events) if (e.type === 'hit' && e.car === sim.player && e.other === P.F && at < 0) { touch = e.mph; at = tt; vBefore = before; }
      if (at >= 0) yawMax = Math.max(yawMax, Math.abs(car.yawRate)); if (at >= 0 && tt > at + 0.5) { vAfter = car.speed; break; } }
    ok('with the player holding a steady speed, the police car closes up and gives a light nudge', at > 0 && touch > 0.5 && touch < 5 && P.nudges === 1 && sim.player.dmg.points === 0 && P.F.dmg.points === 0 && yawMax < 0.25, `touched at ${touch.toFixed(1)} mph after ${at.toFixed(1)} s (under the 5 mph that dents); the player went from ${(vBefore * MPH).toFixed(1)} to ${(vAfter * MPH).toFixed(1)} mph and stayed straight`);
    out.chase.nudge_script = { after_s: at, closing_mph: touch, player_before_mph: vBefore * MPH, player_after_mph: vAfter * MPH }; }
  // 6. traffic pulls in for the police car with its lights on, and the police car goes past
  { const w = world(0, true), { sim, P, car } = w, T = sim.traffic; car.reset(33, -181.7, Math.PI / 2, 0); sim.proxy.sync(); let a = null;      // the player waits round the corner at the bottom of Hill Road
    until(w, () => { a = T.ai.find((q) => q.state === 'drive' && q.seg.id === 'HJ' && q.v > 6 && q.s > 26 && q.s < 45 && !T.ai.some((o) => o !== q && o.seg && (o.seg.id === 'HJ' || o.seg.id === 'JH'))) || null; return !!a; }, 200);
    const v = P.F.veh; v.reset(a.b.x - a.fx * 24, a.b.z - a.fz * 24, Math.atan2(a.fx, a.fz), 8); v.auto = true; v.assists = 1; P.F.proxy.sync(); P.F.mirror(); P.auto.begin(a.seg.id); P.cool = 0; P.start('test button');
    let off = 0, minV = a.v, hit = false, passed = -1, on = -1; const v0 = a.v;
    for (let tt = 0; tt < 12 && on < 0; tt += STEP) { tick(w); if (a.off < off) off = a.off; if (a.v < minV) minV = a.v; for (const e of sim.events) if (e.type === 'hit' && e.car === P.F) hit = true;
      const q = P.F.proxy.box, rel = (q.x - a.b.x) * a.fx + (q.z - a.b.z) * a.fz; if (passed < 0 && rel > 5) passed = tt; if (passed >= 0 && a.v > 2 && !a.aside) on = tt; }
    ok('traffic pulls in to the kerb and stops for a police car with its lights on', off < -0.4 && minV < 0.5, `moved ${(-off).toFixed(2)} m toward the kerb and slowed from ${(v0 * MPH).toFixed(0)} mph to a stop`);
    ok('the police car goes past it without touching, and it then drives on', passed > 0 && passed < 8 && !hit && on > passed, `police car past after ${passed.toFixed(1)} s; the driver moves off again ${(on - passed).toFixed(1)} s later`);
    out.traffic.aside = { toward_kerb_m: -off, from_mph: v0 * MPH, police_past_s: passed, drives_on_after_s: on - passed }; }
}

// ---- awkward corners: a car left in the road, a player on foot, a player who doubles back -------------------------
{
  const east = (car, Z, H = Math.PI / 2) => clamp((car.pos[2] - Z) * 0.15 + angDiff(H, car.heading) * 1.2, -0.3, 0.3);
  // 1. The player drives past the police car the other way and carries on: it turns round in the road and comes after them.
  { const w = world(0, true, 0), { sim, P, car } = w; car.reset(12, 58.35, Math.PI / 2, 13); sim.proxy.sync();
    const v = P.F.veh; v.reset(36, 61.65, -Math.PI / 2, 6); v.auto = true; v.assists = 1; P.F.proxy.sync(); P.F.mirror(); P.auto.begin('CB'); P.cool = 0; P.start('test button');
    const go = { steer: 0, throttle: 0, brake: 0, handbrake: 0, direct: true }; let t = 0, began = -1, done = -1, hit = 0;
    for (; t < 40 && !P.result; t += STEP) {
      const on = car.pos[0] < 40; go.steer = east(car, 58.35); go.throttle = on ? clamp(0.12 + (13 - car.speed) * 0.6, 0, 1) : 0; go.brake = on ? 0 : car.speed > 0.3 ? 0.6 : 0; go.handbrake = !on && car.speed < 0.3 ? 1 : 0;
      tick(w, go); if (began < 0 && P.turn) began = t; if (began >= 0 && done < 0 && P.turns > 0) done = t;
      for (const e of sim.events) if (e.type === 'hit' && e.car === P.F && e.mph > hit) hit = e.mph; }
    ok('passed the other way, the police car turns round in the road and comes after the player', P.turns === 1 && began > 0 && done > began && P.result && P.result.result === 'caught' && hit < 5 && P.F.dmg.points === 0,
      `began the turn ${began.toFixed(1)} s after the chase began, away again ${(done - began).toFixed(1)} s later (forward, back, forward); the player stopped ${(car.pos[0] - 12).toFixed(0)} m up the road and was caught at ${P.result ? P.result.secs.toFixed(1) : '?'} s`);
    out.chase.turn_script = { turn_began_s: began, turn_took_s: done - began, caught_at_s: P.result ? P.result.secs : null }; }
  // 2. Held up: the player stops on the quay, further from the road than the police car can reach by the lanes.
  { const w = world(0, true, 0), { sim, P, car } = w; car.reset(40, 72, 0, 0); sim.proxy.sync(); for (let i = 0; i < 60; i++) tick(w);
    P.cool = 0; P.test(); let t = 0, atStop = -1; for (; t < 60 && !P.result; t += STEP) { tick(w); if (atStop < 0 && P.held > 0.5) atStop = t; }
    ok('a player stopped off the road in plain sight is caught once the police car has stood as near as the road goes', !!P.result && P.result.result === 'caught' && P.dist > REACH_M && P.dist < HELD_M && P.near < CAUGHT_S && Math.abs(P.F.veh.speed) < 0.5,
      `the police car stopped ${P.dist.toFixed(0)} m away ${atStop.toFixed(1)} s into the chase (within reach is ${REACH_M} m) and it counted as caught ${HELD_S} s later, at ${P.result ? P.result.secs.toFixed(1) : '?'} s`);
    out.chase.held_script = { stopped_at_m: P.dist, caught_at_s: P.result ? P.result.secs : null }; }
  // 3. On foot from the start, on the pavement beside their own car left in the lane: the police car comes by the road,
  //    stops beside them and never drives at them.
  { const w = world(0, true, 0), { sim, P, car, W } = w; car.reset(-1.65, 30, Math.PI, 0); sim.proxy.sync(); W.placeBeside(1, 2.6); for (let i = 0; i < 60; i++) tick(w);
    P.cool = 0; P.test(); let t = 0, nearest = 1e9; const x0 = W.x, z0 = W.z;
    for (; t < 60 && !P.result; t += STEP) { tick(w); const q = P.F.proxy.box, dx = W.x - q.x, dz = W.z - q.z, gap = Math.max(Math.abs(dx * q.ux + dz * q.uz) - q.hu, Math.abs(dx * q.vx + dz * q.vz) - q.hv); if (gap < nearest) nearest = gap; }
    ok('on foot on the pavement the player is caught too, and the police car never drives at them', !!P.result && P.result.result === 'caught' && nearest > 0.8 && Math.hypot(W.x - x0, W.z - z0) < 0.05 && sim.player.dmg.points === 0,
      `caught at ${P.result ? P.result.secs.toFixed(1) : '?'} s with the police car stopped ${P.dist.toFixed(1)} m from them; its bodywork never came nearer than ${nearest.toFixed(1)} m`);
    out.chase.foot_script = { caught_at_s: P.result ? P.result.secs : null, nearest_m: nearest }; }
  // 4. A person standing in the road stops the police car on patrol, as they stop any driver.
  { const w = world(0, true, 0), { sim, P, car, W } = w; car.reset(40, 70, 0, 0); sim.proxy.sync(); W.placeBeside(1, 2.6); W.x = 1.65; W.z = -20; for (let i = 0; i < 5; i++) tick(w);
    const v = P.F.veh; v.reset(1.65, -50, 0, 0); v.auto = true; v.assists = 1; P.F.proxy.sync(); P.F.mirror(); P.auto.begin('HE'); P.cool = 0;
    let top = 0, nearest = 1e9; for (let t = 0; t < 14; t += STEP) { tick(w); top = Math.max(top, v.speed); nearest = Math.min(nearest, Math.hypot(W.x - P.F.proxy.box.x, W.z - P.F.proxy.box.z) - 1.98); }
    ok('a person standing in the road stops the police car on patrol', top > 5 && Math.abs(v.speed) < 0.2 && nearest > 1 && nearest < 9 && Math.hypot(W.x - 1.65, W.z + 20) < 0.05, `from ${(top * MPH).toFixed(0)} mph to a stop ${nearest.toFixed(1)} m short of them`);
    out.traffic.police_person = { from_mph: top * MPH, stop_gap_m: nearest }; }
  // 5. Backing off works with the lane driver at the wheel (it once fought the reverse gear and the car never moved).
  { const w = world(0, true, 0), { sim, P, car } = w; car.reset(40, 70, 0, 0); sim.proxy.sync(); const v = P.F.veh; v.reset(1.65, -40, 0, 0); v.auto = true; v.assists = 1; P.F.proxy.sync(); P.F.mirror(); P.auto.begin('HE'); P.cool = 0;
    for (let t = 0; t < 1; t += STEP) tick(w); v.reset(1.65, -40, 0, 0); P.F.proxy.sync(); P.F.mirror(); P.back = 1.6; P.backSteer = 0; const z0 = v.pos[2]; let low = z0; for (let t = 0; t < 2.2; t += STEP) { tick(w); low = Math.min(low, v.pos[2]); }
    ok('on patrol the police car can back off', z0 - low > 0.5 && z0 - low < 4, `${(z0 - low).toFixed(1)} m back in 1.6 s`); out.chase.back_m = z0 - low; }
  // 6. The player's car left standing in a lane with the player out of it: drivers stop well back, wait for a gap in
  //    what is coming the other way, and go round it; so does the police car on patrol. Nobody touches it.
  { const w = world(0, true), { sim, P, car, W } = w, T = sim.traffic; car.reset(-1.65, 30, Math.PI, 0); sim.proxy.sync(); W.placeBeside(1, 2.6);
    for (let i = 0; i < 240; i++) tick(w); const x0 = car.pos[0], z0 = car.pos[2];                  // let it settle on its handbrake first
    const seen = T.ai.map(() => 0), still = T.ai.map(() => 0); let round = 0, first = -1, firstP = -1, worst = 0, stoodOff = 1e9, t = 0, horns = 0;
    for (; t < 600 && !(round >= 3 && P.passes >= 1); t += STEP) {
      tick(w); for (const e of sim.events) if (e.type === 'horn' && Math.hypot(e.x - x0, e.z - z0) < 30) horns++;
      T.ai.forEach((a, k) => { if (a.state !== 'drive') { seen[k] = 0; still[k] = 0; return; }
        if (a.v < 0.2) { still[k] += STEP; worst = Math.max(worst, still[k]); } else still[k] = 0;
        if (a.seg.id !== 'BE') { seen[k] = 0; return; }
        if (seen[k] === 0 && a.b.z > 36) seen[k] = 1; if (seen[k] === 1 && a.v < 0.1 && a.b.z > 34 && !a.pass) stoodOff = Math.min(stoodOff, a.b.z - z0 - 3.96);
        if (seen[k] === 1 && a.pass) seen[k] = 2; if (seen[k] === 2 && a.b.z < 23) { seen[k] = 0; round++; if (first < 0) first = t; } });
      if (firstP < 0 && P.passes > 0) firstP = t; }
    const moved = Math.hypot(car.pos[0] - x0, car.pos[2] - z0);
    ok('traffic goes round the player\'s car left in the lane, without touching it', round >= 3 && moved < 0.05 && sim.player.dmg.points === 0 && worst < 45 && stoodOff > 4 && horns === 0,
      `${round} drivers went round it in ${t.toFixed(0)} s (the first after ${first.toFixed(0)} s); they stop ${stoodOff.toFixed(1)} m back from it to wait; the longest anyone stood still was ${worst.toFixed(0)} s; nobody sounds a horn at an empty car`);
    ok('and so does the police car on patrol', P.passes >= 1 && P.F.dmg.points === 0 && P.moved === 0 && T.gaveUp === 0, `first went round it ${firstP.toFixed(0)} s in`);
    out.traffic.round_car = { drivers: round, in_s: t, first_s: first, stand_off_m: stoodOff, longest_wait_s: worst, police_first_s: firstP }; }
  // 6b. Getting out of a right-hand-drive car on the left of the road puts the player in the road. While they stand
  //     there nobody pulls out past them; once they are on the pavement the next driver goes round.
  { const w = world(0, false), { sim, car, W } = w, T = sim.traffic; car.reset(-1.65, 30, Math.PI, 0); sim.proxy.sync(); for (let i = 0; i < 240; i++) tick(w);
    W.press(); until(w, () => W.state === 'foot', 5); const inRoad = W.x - car.pos[0];
    let pulled = 0, queued = 0, t = 0; for (; t < 150; t += STEP) { tick(w); for (const a of T.ai) { if (a.pass) pulled++; } }
    queued = T.ai.filter((a) => a.seg.id === 'BE' && a.b.z > 34 && a.v < 0.1).length;
    W.placeBeside(1, 2.6); let t2 = 0, went = false; for (; t2 < 200 && !went; t2 += STEP) { tick(w); went = T.ai.some((a) => a.pass && a.seg.id === 'BE' && a.b.z < car.pos[2] - 1); }
    ok('nobody pulls out past the player standing in the road beside their door; once they step onto the pavement the next driver goes round', inRoad > 1 && pulled === 0 && queued >= 1 && went && sim.player.dmg.points === 0,
      `the driver's door is on the road side: the player stands ${inRoad.toFixed(1)} m out from the middle of the car; ${queued} waited behind for 150 s; ${t2.toFixed(0)} s after the player reached the pavement a driver was past the car`);
    out.traffic.door_side = { stands_out_m: inRoad, waited: queued, then_round_after_s: t2 }; }
  // 7. Where parked cars narrow the road there is no room to go round: drivers queue. Unseen, they give up after a
  //    while and are put down elsewhere in town; while the player is watching they stay where they are.
  { const run = (watched) => { const w = world(0, false), { sim, car, W } = w, T = sim.traffic, pt = [0, 0]; polyAt(lanes.HI, 26, pt); car.reset(pt[0], pt[1], Math.PI / 2, 0); sim.proxy.sync(); W.placeBeside(1, 4.2); sim.visible = () => watched;
      let first = -1, went = 0, worst = 0, queue = 0; const still = T.ai.map(() => 0);
      for (let t = 0; t < 240; t += STEP) { tick(w); if (first < 0 && T.gaveUp > 0) first = t; let q = 0;
        T.ai.forEach((a, k) => { if (a.pass) went++; if (a.state === 'drive' && a.v < 0.2) { still[k] += STEP; worst = Math.max(worst, still[k]); if (a.seg.id === 'HI' || a.seg.id === 'GHI' || a.seg.id === 'JHI' || a.seg.id === 'EHI') q++; } else still[k] = 0; }); queue = Math.max(queue, q); }
      return { first, went, worst, gaveUp: T.gaveUp, queue, moved: Math.hypot(car.pos[0] - pt[0], car.pos[2] - pt[1]), points: sim.player.dmg.points }; };
    const u = run(false), s2 = run(true);
    ok('beside parked cars nobody goes round it; unseen, a driver who has waited long enough gives up and is put down elsewhere', u.went === 0 && u.gaveUp >= 1 && u.first > GIVE_UP_S && u.worst <= GIVE_UP_S * 1.5 + 1 && u.moved < 0.5 && u.points === 0,
      `the first gave up ${u.first.toFixed(0)} s in, ${u.gaveUp} in 240 s; nobody stood still for more than ${u.worst.toFixed(0)} s (a driver gives up after ${GIVE_UP_S} s if the player's car is more than 45 m off, ${GIVE_UP_S * 1.5} s if it is nearer)`);
    ok('while the player is watching, they wait', s2.went === 0 && s2.gaveUp === 0 && s2.worst > GIVE_UP_S * 1.5 && s2.moved < 0.5 && s2.points === 0, `nobody gave up in 240 s; up to ${s2.queue} cars queued, the longest wait ${s2.worst.toFixed(0)} s`);
    out.traffic.give_up = { unseen_first_s: u.first, unseen_count_240s: u.gaveUp, unseen_longest_s: u.worst, watched_longest_s: s2.worst, watched_queue: s2.queue, give_up_s: GIVE_UP_S }; }
}

// ---- counts, and what a step costs -------------------------------------------------------------------------------
{
  const w = world(1, true), { sim, P } = w, T = sim.traffic;
  out.counts.traffic_cars = T.ai.length; out.counts.parked_cars = T.parked.length; out.counts.crates = T.crates.length; out.counts.people = T.peds.length; out.counts.police_cars = 1;
  out.counts.full_physics_spares = sim.spare + sim.pool.length; out.counts.full_physics_max = 2 + sim.spare + sim.pool.length; out.counts.steps_per_second = Math.round(1 / STEP);
  const ap = new Autopilot(sim, 1.5); ap.urgent = true; ap.cornerPace = 1.4; ap.begin();
  const run = (secs) => { const t0 = performance.now(); for (let t = 0; t < secs; t += STEP) { const inp = ap.update(STEP); tick(w, inp); if (ap.stuck > 3.5) { sim.recover(); ap.begin(); } } return (performance.now() - t0) / secs; };
  run(5); const quiet = run(30); P.test(); const hot = run(30);
  out.counts.sim_ms_per_second_quiet = quiet; out.counts.sim_ms_per_second_chase = hot; out.counts.sim_pct_of_frame_chase = hot / 1000 * 100;
  ok('the whole simulation is a small part of a 60 fps frame (in Node, one core)', hot < 250, `${quiet.toFixed(0)} ms of work per second of play on patrol, ${hot.toFixed(0)} ms in a chase: ${(hot / 60).toFixed(2)} ms of a 16.7 ms frame`);
}

// ---- how chases go: the demo driver stands in for a player, at three levels of pace, in three weathers --------------
if (!quick) {
  const LEVELS = [['steady', 1.3, 1.2], ['brisk', 1.5, 1.4], ['flat out', 1.75, 1.6]], WET = ['dry', 'damp', 'wet'], SEEDS = 6, MAX = 180;
  const med = (a) => { if (!a.length) return 0; const s = a.slice().sort((x, y) => x - y); return s.length % 2 ? s[s.length >> 1] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2; };
  const rows = [], all = [];
  for (const [name, pace, corner] of LEVELS) for (let wet = 0; wet < 3; wet++) {
    const runs = []; for (let seed = 1; seed <= SEEDS; seed++) runs.push(slim(chase({ wet, pace, corner, seed, max: MAX })));
    const esc = runs.filter((r) => r.result === 'escaped'), cau = runs.filter((r) => r.result === 'caught'), on = runs.filter((r) => r.result === 'still going');
    rows.push({ driver: name, pace, corner_pace: corner, weather: WET[wet], chases: runs.length, escaped: esc.length, caught: cau.length, still_going: on.length, median_s: med(runs.map((r) => r.secs)), median_escape_s: med(esc.map((r) => r.secs)), median_caught_s: med(cau.map((r) => r.secs)),
      median_gap_m: med(runs.map((r) => r.medianGap)), nudges: runs.reduce((a, r) => a + r.nudges, 0), hardest_nudge_mph: Math.max(0, ...runs.map((r) => r.nudgeMph)), wrecked: runs.filter((r) => r.playerDead).length, police_top_mph: Math.max(...runs.map((r) => r.policeTop)), player_top_mph: Math.max(...runs.map((r) => r.playerTop)) });
    all.push(...runs.map((r) => ({ driver: name, weather: WET[wet], ...r })));
    const R = rows[rows.length - 1]; console.log(`     ${name.padEnd(9)} ${WET[wet].padEnd(5)} escaped ${R.escaped}/${R.chases}, caught ${R.caught}, still going ${R.still_going}; median ${R.median_s.toFixed(0)} s; gap in sight ${R.median_gap_m.toFixed(0)} m; nudges ${R.nudges} (hardest ${R.hardest_nudge_mph.toFixed(1)} mph); wrecked ${R.wrecked}`);
  }
  out.chase.table = rows; out.chase.max_s = MAX; out.chase.runs = all.length;
  const n = all.length, esc = all.filter((r) => r.result === 'escaped'), cau = all.filter((r) => r.result === 'caught');
  out.chase.escape_rate_pct = esc.length / n * 100; out.chase.caught_pct = cau.length / n * 100; out.chase.median_s = med(all.map((r) => r.secs)); out.chase.median_escape_s = med(esc.map((r) => r.secs)); out.chase.median_caught_s = med(cau.map((r) => r.secs));
  out.chase.hardest_nudge_mph = Math.max(0, ...all.map((r) => r.nudgeMph)); out.chase.nudges = all.reduce((a, r) => a + r.nudges, 0);
  out.chase.police_wrecked = all.filter((r) => r.policePoints >= WRECK_POINTS).length; out.chase.player_wrecked = all.filter((r) => r.playerDead).length;
  ok('across all the chases the police car never touches the player hard enough to dent', out.chase.hardest_nudge_mph < 5, `${out.chase.nudges} nudges in ${n} chases, the hardest at ${out.chase.hardest_nudge_mph.toFixed(1)} mph`);
  ok('some chases are escaped and some are caught', esc.length > 0 && cau.length > 0, `${esc.length} escaped, ${cau.length} caught, ${n - esc.length - cau.length} still going after ${MAX} s`);
}

// ---- write the numbers, the lines for the page's notes, and the part B section of the changelog ----------------
if (!quick && !fails) {
  const E = out.enter, T = out.traffic, C = out.chase, N = out.counts, D = out.damage, f1 = (v) => v.toFixed(1), f2 = (v) => v.toFixed(2), f0 = (v) => v.toFixed(0);
  const sq = D.filter((d) => d.scene.startsWith('square')), gl = D.filter((d) => d.scene.startsWith('glancing'));
  const lvl = (name) => C.table.filter((r) => r.driver === name), sum = (rows, k) => rows.reduce((a, r) => a + r[k], 0);
  const levelLine = (name, label) => { const r = lvl(name), n = sum(r, 'chases'); return `${label}: ${sum(r, 'escaped')} of ${n} escaped, ${sum(r, 'caught')} caught, ${sum(r, 'still_going')} still going after ${C.max_s} s`; };
  const dryFast = C.table.find((r) => r.driver === 'flat out' && r.weather === 'dry');
  out.lines = [
    `On foot: getting out takes ${f2(E.exit_s)} s (open, step out, close). Getting in at the driver's door takes ${f2(E.at_door_s)} s, or ${f2(E.from_steps_s)} s from ${f1(E.from_steps_m)} m away. From the passenger side the default is to get in there and slide across, ${f2(E.slide_across_s)} s; the other choice, in Settings, walks round to the driver's door, ${f2(E.walk_round_s)} s. Moving away calls getting in off until the moment of sitting down.`,
    `Traffic: ${N.traffic_cars} cars driving, ${N.parked_cars} parked, ${N.people} people, one police car. A driver stopped ${f1(T.person.stop_gap_m)} m short of a person who stepped out in front of it at ${f0(T.person.from_mph)} mph and sounded the horn ${f1(T.person.horn_after_s)} s after stopping. Cut up, a driver braked from ${f0(T.cutup.from_mph)} to ${f0(T.cutup.down_to_mph)} mph and sounded the horn. To avoid a slow crash one moved ${f1(T.swerve.aside_m)} m aside. For the police car with its lights on a driver pulled ${f1(T.aside.toward_kerb_m)} m in to the kerb and stopped; the police car was past in ${f1(T.aside.police_past_s)} s.`,
    `A car left standing in a lane with the player out of it: on an open street drivers stop about ${f0(T.round_car.stand_off_m)} m back, wait for a gap in what is coming the other way and go round it (${T.round_car.drivers} did in ${f0(T.round_car.in_s)} s, nobody waited more than ${f0(T.round_car.longest_wait_s)} s, nobody touched it), and so does the police car on patrol. Nobody pulls out while the player is standing in the road beside the driver's door. Beside parked cars, or on the approach to the zebra crossing, nobody goes round: they queue. A driver who has not moved for ${T.give_up.give_up_s} s (${f0(T.give_up.give_up_s * 1.5)} s near the player's car) with nobody watching gives up and is put down elsewhere in town; watched, they wait (${f0(T.give_up.watched_longest_s)} s and counting in the test).`,
    `Hit traffic goes on to full physics (up to ${N.full_physics_spares} cars at once, beside the player's and the police car), then drives on after about ${f0(T.hit.bump_on_s)} s if bumped, ${f0(T.hit.dent_on_s)} s if dented, or stays where it stopped with hazard lights and smoke if crumpled.`,
    `Damage by closing speed, square into a parked car: ${sq.map((d) => `${f0(d.closing_mph)} mph ${d.stage_name}${d.stage === 1 ? ' (' + f0(d.speed_lost_pct) + '% of the speed lost)' : d.stage === 2 ? ' (steering pulls ' + f1(d.pull_deg) + ' degrees, engine at ' + f0(d.power_pct) + '%)' : ''}`).join('; ')}. A scrape along a wall at 30 mph that closes at ${f0(gl[0].closing_mph)} mph does no damage and costs ${f1(gl[0].speed_lost_pct)}% of the speed. ${N.dents_to_wreck} dents or ${N.crumples_to_wreck} crumples also end it. R repairs.`,
    `Police chase, scripted: a player who stays put is caught ${f1(C.caught_script.secs)} s after the chase begins; the demo driver flat out on a dry road was out of sight after ${f1(C.escaped_script.lastSeen)} s and had escaped at ${f1(C.escaped_script.secs)} s. Holding a steady 20 mph, the player was nudged at ${f1(C.nudge_script.closing_mph)} mph after ${f1(C.nudge_script.after_s)} s. Passed the other way, the police car turned round in the road (a three-point turn, ${f1(C.turn_script.turn_took_s)} s) and caught the player at ${f1(C.turn_script.caught_at_s)} s. A player stopped off the road ${f0(C.held_script.stopped_at_m)} m from where the police car could get to was caught ${HELD_S} s after it stopped there. On foot on the pavement the player was caught at ${f1(C.foot_script.caught_at_s)} s; the police car's bodywork never came nearer than ${f1(C.foot_script.nearest_m)} m.`,
    `Police chase, ${C.runs} chases with the demo driver standing in for a player (${C.max_s} s limit): ${f0(C.escape_rate_pct)}% escaped, ${f0(C.caught_pct)}% caught, the rest still going. ${levelLine('steady', 'Steady driver')}. ${levelLine('brisk', 'Brisk')}. ${levelLine('flat out', 'Flat out')}. Flat out on a dry road: ${dryFast.escaped} of ${dryFast.chases} escaped, typically after ${f0(dryFast.median_escape_s)} s. Typical time to be caught: ${f0(C.median_caught_s)} s. ${C.nudges} nudges in all, the hardest at ${f1(C.hardest_nudge_mph)} mph.`,
    `Cost: the whole simulation (120 steps a second) took ${f0(N.sim_ms_per_second_chase)} ms of each second in a chase on the build machine, about ${f2(N.sim_ms_per_second_chase / 60)} ms of a 16.7 ms frame. Frame time on a real PC is still to be measured with "Measure frame time" in Settings.`,
  ];
  const tab = ['| Driver | Road | Chases | Escaped | Caught | Still going | Typical length, s | Gap while in sight, m | Nudges |', '|---|---|---|---|---|---|---|---|---|'].concat(C.table.map((r) => `| ${r.driver} | ${r.weather} | ${r.chases} | ${r.escaped} | ${r.caught} | ${r.still_going} | ${f0(r.median_s)} | ${f0(r.median_gap_m)} | ${r.nudges} |`));
  const dtab = ['| Scene | Closing speed, mph | Stage | Speed before, mph | 0.15 s after (0.3 s for the wall), mph | Lost |', '|---|---|---|---|---|---|'].concat(D.map((d) => `| ${d.scene} | ${f1(d.closing_mph)} | ${d.stage_name} | ${f1(d.speed_before_mph)} | ${f1(d.speed_after_mph)} | ${f0(d.speed_lost_pct)}% |`));
  out.markdown = [
    '### On foot, getting in and out', '',
    `- Getting out: ${f2(E.exit_s)} s (open ${T_OUT.open}, step out ${T_OUT.out}, close ${T_OUT.close}).`,
    `- Getting in at the driver's door: ${f2(E.at_door_s)} s (the last step to the door, then open ${T_IN.open}, sit ${T_IN.sit}, close ${T_IN.close}). From ${f1(E.from_steps_m)} m away: ${f2(E.from_steps_s)} s. The target was 1.5 to 2.5 s.`,
    `- From the wrong side. Both were built; the default is slide across: in through the passenger door and over to the wheel, ${f2(E.slide_across_s)} s. The setting "Walk round" goes round the nearer end of the car to the driver's door on foot, ${f2(E.walk_round_s)} s.`,
    '- Getting in is called off by moving away, until the moment of sitting down; a door left ajar swings shut. Getting out is refused while the car is moving. With no room to open the driver\'s door the player gets out through the other one.', '',
    '### Traffic that reacts', '',
    `- Counts: ${N.traffic_cars} cars driving, ${N.parked_cars} parked, ${N.people} people on the pavements, ${N.crates} loose crates, one police car. Up to ${N.full_physics_max} cars on the full physics model at once (the player's, the police car and ${N.full_physics_spares} that have just been hit); everything else runs on rails.`,
    `- A person stepping out: the driver stopped ${f1(T.person.stop_gap_m)} m short from ${f0(T.person.from_mph)} mph and sounded the horn ${f2(T.person.horn_after_s)} s after stopping, then drove on once the person had gone.`,
    `- Cut up by the player: braked from ${f0(T.cutup.from_mph)} to ${f0(T.cutup.down_to_mph)} mph and sounded the horn${T.cutup.contact > 0 ? ', touching at ' + f1(T.cutup.contact) + ' mph' : ', no contact'}.`,
    `- A slow crash coming: moved ${f1(T.swerve.aside_m)} m aside${T.swerve.contact_mph > 0 ? ', touching at ' + f1(T.swerve.contact_mph) + ' mph' : ' and missed'}.`,
    `- The police car with its lights on: pulled ${f2(T.aside.toward_kerb_m)} m in to the kerb and stopped from ${f0(T.aside.from_mph)} mph; the police car passed without touching after ${f1(T.aside.police_past_s)} s and the driver moved off ${f1(T.aside.drives_on_after_s)} s later.`,
    `- Hit by the player: the car goes on to full physics, then drives on after ${f1(T.hit.bump_on_s)} s (a ${f0(T.hit.bump_mph)} mph bump) or ${f1(T.hit.dent_on_s)} s (a ${f0(T.hit.dent_mph)} mph dent), or stays for good with hazard lights and smoke (crumpled at ${f0(T.hit.crumple_mph)} mph).`,
    '- Traffic lights (one set, at the crossroads of Back Street and Hill Road) so that there is a red light to run. Traffic obeys them.',
    `- The player's car left standing in a lane, with the player out of it, is treated as one more parked car. On an open street a driver stops about ${f0(T.round_car.stand_off_m)} m back (a car cannot move sideways without moving forward), waits until nothing is coming the other way for 60 m and nobody is about to turn in, and goes round ${ROUND} m out from the lane's line. In the test ${T.round_car.drivers} drivers went round it in ${f0(T.round_car.in_s)} s, the first after ${f0(T.round_car.first_s)} s; nobody waited more than ${f0(T.round_car.longest_wait_s)} s and nobody touched it or sounded a horn at it. The police car on patrol does the same (first after ${f0(T.round_car.police_first_s)} s). Wrecks and cars shoved into the road are gone round the same way.`,
    `- Getting out of a right-hand-drive car on the left of the road puts the player in the road, ${f1(T.door_side.stands_out_m)} m out from the middle of the car. While they stand there nobody pulls out past them (${T.door_side.waited} drivers waited behind for 150 s in the test); ${f0(T.door_side.then_round_after_s)} s after they reached the pavement the first driver was past the car.`,
    `- Where there is no room, nobody goes round: beside parked cars (they already narrow the road to one line) and on the approach to the zebra crossing. Drivers queue behind the car. Nobody waits for ever: a driver who has not moved for ${T.give_up.give_up_s} s with nobody there to see it (${f0(T.give_up.give_up_s * 1.5)} s within 45 m of the player's car) gives up and is put down elsewhere in town, the way a crashed car is. In the test the first gave up after ${f0(T.give_up.unseen_first_s)} s and ${T.give_up.unseen_count_240s} did in 240 s. While the player is watching they stay: ${T.give_up.watched_queue} cars queued and the longest wait was ${f0(T.give_up.watched_longest_s)} s when the test ended.`,
    `- A person standing in the road stops the police car as well: on patrol it braked from ${f0(T.police_person.from_mph)} mph and stood ${f1(T.police_person.stop_gap_m)} m short.`, '',
    '### Damage stages', '',
    'The stage is decided by the closing speed at first touch (how fast the car and what it hits come together), not the road speed.', '', ...dtab, '',
    `- Crumpled: the steering pulls ${f1(sq[2].pull_deg)} degrees at the wheels toward the damaged side (hands off at 30 mph the car is ${f1(sq[2].drift_m_in_2s)} m off line after 2 s) and a hit on the nose leaves the engine at ${f0(sq[2].power_pct)}%.`,
    `- Will not drive on: from about 35 mph in one hit, or ${N.dents_to_wreck} dents, or ${N.crumples_to_wreck} crumples, or a mix (a dent is 1 point, a crumple 3, the end is at 8).`,
    '- The body shows it: dents sized by the closing speed, lamps break near a dent, a crumple hangs the bumper at that end and cracks the glass, smoke from the bonnet. R repairs.', '',
    '### Police chase', '',
    `- Starts from the test button (Y, or the menu), or from reckless driving where the police car can see it: hitting a car at 5 mph or more, running the red light, or passing within 30 m at more than ${SPEEDING_MPH} mph. It sees up to ${SIGHT_M} m where no building is in the way.`,
    '- The police car is the player\'s car with the same settings, automatic gearbox and mild aids. It follows the path the player drove, corners at about half the grip the car has, and plans its speed so that it can stop when the player does.',
    `- Caught: stopped within ${REACH_M} m of it for ${CAUGHT_S} s, or the car will not drive on and it arrives. Scripted, standing still: caught after ${f1(C.caught_script.secs)} s. Wrecked ${f0(C.wrecked_script.gap_m)} m ahead of it: caught at ${f1(C.wrecked_script.caught_at_s)} s.`,
    `- Caught, the other ways. Held up: the police car has stopped with the player in plain sight within ${HELD_M} m (a kerb, traffic or a car left in the way between them) and the player is not moving either; after ${HELD_S} s that counts. Scripted, the player stopped on the quay ${f0(C.held_script.stopped_at_m)} m from where the road goes: caught at ${f1(C.held_script.caught_at_s)} s. On foot: within ${FOOT_M} m of the police car for ${CAUGHT_S} s. It comes by the road, draws level with a person on the pavement and stops; it never drives at them (scripted: caught at ${f1(C.foot_script.caught_at_s)} s, its bodywork never nearer than ${f1(C.foot_script.nearest_m)} m).`,
    `- Doubling back does not shake it off: when the player comes past the other way it turns round in the road, a three-point turn at walking pace, where the road is clear of junctions and parked cars. Scripted: the turn began ${f1(C.turn_script.turn_began_s)} s into the chase, took ${f1(C.turn_script.turn_took_s)} s, and the player, who had stopped 40 m up the road, was caught at ${f1(C.turn_script.caught_at_s)} s. Where it cannot turn it goes round the block.`,
    '- In traffic it does not barge. It waits for anyone already crossing a junction, passes drivers who have pulled in for it on the crown of the road, slows to walking pace if its own corner would clip one, and goes out onto the other side of the road only when nothing is coming there.',
    `- Escape: out of its sight for ${ESCAPE_S} s. Out of sight it drives to where it last saw the player and on the way they were going, inside an area that shrinks as the ${ESCAPE_S} s run out. Scripted, flat out on a dry road: last seen at ${f1(C.escaped_script.lastSeen)} s, escaped at ${f1(C.escaped_script.secs)} s.`,
    `- The nudge: on a straight, behind a player holding a steady speed, it closes up and touches at walking pace. Scripted at 20 mph: touched at ${f1(C.nudge_script.closing_mph)} mph after ${f1(C.nudge_script.after_s)} s; the player went from ${f1(C.nudge_script.player_before_mph)} to ${f1(C.nudge_script.player_after_mph)} mph and stayed straight.`,
    `- ${C.runs} chases with the demo driver standing in for a player, at three levels of pace on three roads, ${C.max_s} s limit: ${f0(C.escape_rate_pct)}% escaped, ${f0(C.caught_pct)}% caught, the rest were still going. Typical time to escape ${f0(C.median_escape_s)} s, to be caught ${f0(C.median_caught_s)} s. ${C.nudges} nudges, the hardest at ${f1(C.hardest_nudge_mph)} mph (dents start at 5).`, '', ...tab, '',
    'The demo driver never stops of its own accord and never doubles back, so "caught" here means held up by traffic with the police car behind, and "still going" means the police car stayed on its tail to the time limit. A person will do better and worse than this in ways the table cannot show.', '',
    '### Cost', '',
    `- The simulation alone, in Node on the build machine: ${f0(N.sim_ms_per_second_quiet)} ms of work per second of play with the police car on patrol, ${f0(N.sim_ms_per_second_chase)} ms in a chase. That is ${f2(N.sim_ms_per_second_chase / 60)} ms of a 16.7 ms frame.`,
    '- Drawing adds one police car, one figure on foot, two doors and four light poles to the round two picture. The frame time on a real PC is not measured here: "Measure frame time" in Settings does it, and its second lap now runs with the police car chasing.',
  ].join('\n');
  fs.mkdirSync('round3', { recursive: true });
  fs.writeFileSync('round3/partb.json', JSON.stringify(out, (k, v) => (typeof v === 'number' && !Number.isInteger(v) ? Number(v.toFixed(3)) : v), 1) + '\n');
  console.log('wrote round3/partb.json');
}
console.log(fails ? fails + ' FAILED' : 'all checks passed');
process.exit(fails ? 1 : 0);
