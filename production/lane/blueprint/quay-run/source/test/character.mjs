// The character the car should keep while it is tuned to the numbers: gentle understeer at the limit (the front
// lets go first), a small tuck of the nose when the driver lifts off mid-corner, and nothing that snaps or spins
// without warning. These are not targets from the sheet; they are checks on the way the numbers were reached.
//   node test/character.mjs [noaids] [key=value ...]
import { mk, run, cruise, DT } from './lib.mjs';
import { MPH, RAD, G, DEG } from '../src/util.js';

// Returns { usMid, usLimit, limitG, limitSlip, tuck, liftSlip, liftSpin, wetTuck, wetLiftSlip, wetLiftSpin, lcSlip, lcSettle, lcWetSlip, powerPush }.
export function character(over = {}, aids = 1) {
  const o = {}, car = (wet) => { const v = mk(wet, over); v.assists = aids; v.auto = true; return v; };
  // 1. slow ramp of the steering at 50 mph on a dry road: who slides first, front or rear?
  {
    const v = car(0); v.reset(0, 0, 0, 50 / MPH); const st = {}; let usMid = null, n = 0, usL = 0, gL = 0, bL = 0;
    run(v, 30, (t) => {
      cruise(v, 50 / MPH, st); v.ctl.steer = Math.min(0.5, Math.max(0, (t - 2) / 24) * 0.5);
      const ay = v.speed * v.yawRate / G, aF = (Math.abs(v.wheels[0].slipAngle) + Math.abs(v.wheels[1].slipAngle)) / 2, aR = (Math.abs(v.wheels[2].slipAngle) + Math.abs(v.wheels[3].slipAngle)) / 2;
      if (usMid === null && ay >= 0.6) usMid = (aF - aR) * RAD;
      if (t > 26) { usL += (aF - aR) * RAD; gL += ay; bL += Math.abs(v.bodySlip) * RAD; n++; }
    });
    o.usMid = usMid; o.usLimit = usL / n; o.limitG = gL / n; o.limitSlip = bL / n;
  }
  // 2. lift off mid-corner at about three quarters of the grip: does the nose tuck in, and how far does the tail move?
  for (const [wet, mph, key] of [[0, 45, ''], [1, 40, 'wet']]) {
    const v = car(wet); v.reset(0, 0, 0, mph / MPH); const st = {}; let steer = 0, k0 = 0, kMax = 0, slip = 0, spin = false; const want = (wet ? 0.5 : 0.68);
    run(v, 14, (t) => {
      const sp = Math.max(v.speed, 1), ay = sp * v.yawRate / G, curv = v.yawRate / sp;
      if (t < 9) { cruise(v, mph / MPH, st); steer = Math.min(0.5, Math.max(0, steer + (want - ay) * DT * 0.12)); v.ctl.steer = steer; if (t > 8) k0 = curv; }
      else { v.ctl.throttle = 0; v.ctl.brake = 0; v.ctl.steer = steer; if (t < 11) kMax = Math.max(kMax, curv); slip = Math.max(slip, Math.abs(v.bodySlip) * RAD); if (Math.abs(v.bodySlip) > 50 * DEG) spin = true; }
    });
    o[key ? 'wetTuck' : 'tuck'] = k0 > 0 ? kMax / k0 - 1 : null; o[key ? 'wetLiftSlip' : 'liftSlip'] = slip; o[key ? 'wetLiftSpin' : 'liftSpin'] = spin;
  }
  // 3. flooring it mid-corner: a front-driven car should push its nose wide, not swap ends
  {
    const v = car(0); v.reset(0, 0, 0, 35 / MPH); const st = {}; let steer = 0, k0 = 0, kMin = 1e9, slip = 0;
    run(v, 13, (t) => {
      const sp = Math.max(v.speed, 1), ay = sp * v.yawRate / G, curv = v.yawRate / sp;
      if (t < 9) { cruise(v, 35 / MPH, st); steer = Math.min(0.6, Math.max(0, steer + (0.6 - ay) * DT * 0.12)); v.ctl.steer = steer; if (t > 8) k0 = curv; }
      else { v.ctl.throttle = 1; v.ctl.steer = steer; if (t < 11) kMin = Math.min(kMin, curv); slip = Math.max(slip, Math.abs(v.bodySlip) * RAD); }
    });
    o.powerPush = k0 > 0 ? 1 - kMin / k0 : null; o.powerSlip = slip;
  }
  // 4. a hard lane change on the keys at 60 mph (the hand-driving help is in the loop, as for a player)
  for (const [wet, key] of [[0, 'lc'], [1, 'lcWet']]) {
    const v = car(wet); v.reset(0, 0, 0, 60 / MPH); const st = {}, p = v.p; let s = 0, slip = 0, settle = 0;
    run(v, 9, (t) => {
      cruise(v, 60 / MPH, st);
      const kd = t >= 0.5 && t < 1.1 ? 1 : t >= 1.1 && t < 2.0 ? -1 : t >= 2.0 && t < 2.4 ? 1 : 0;
      if (kd !== 0 && s * kd >= 0) s = Math.min(1, Math.max(-1, s + kd * p.keySteerIn * DT)); else { const d = p.keySteerOut * DT; s = Math.abs(s) <= d ? 0 : s - Math.sign(s) * d; }
      v.ctl.steer = v.handSteer(s, false, DT);
      slip = Math.max(slip, Math.abs(v.bodySlip) * RAD);
      if (t > 2.4 && (Math.abs(v.yawRate) > 0.05 || Math.abs(v.bodySlip) > 0.02)) settle = t - 2.4;
    });
    o[key + 'Slip'] = slip; o[key + 'Settle'] = settle;
  }
  return o;
}
// What the character checks ask for. Returns a list of the ones that fail.
export function characterFaults(c) {
  const f = [];
  if (!(c.usLimit > 1)) f.push('front does not let go first at the limit (front minus rear slip ' + (c.usLimit == null ? 'none' : c.usLimit.toFixed(1)) + ' deg)');
  if (!(c.limitSlip < 7)) f.push('tail out at the steady limit (' + c.limitSlip.toFixed(1) + ' deg)');
  if (!(c.tuck > 0.02 && c.tuck < 0.6)) f.push('lift-off tuck ' + (c.tuck * 100).toFixed(0) + '% (wanted a little: 2 to 60%)');
  if (c.liftSpin || c.wetLiftSpin) f.push('lift-off spins the car');
  if (!(c.liftSlip < 14)) f.push('lift-off swings the tail ' + c.liftSlip.toFixed(1) + ' deg');
  if (!(c.powerPush > 0)) f.push('power-on does not push the nose wide');
  if (!(c.lcSlip < 30)) f.push('60 mph lane change on the keys swings the tail ' + c.lcSlip.toFixed(0) + ' deg');
  return f;
}
if (process.argv[1].endsWith('character.mjs')) {
  const over = {}; let aids = 1;
  for (const a of process.argv.slice(2)) { if (a === 'noaids') aids = 0; else if (a.includes('=')) { const [k, v] = a.split('='); over[k] = Number(v); } }
  const c = character(over, aids), f1 = (v, n = 1) => (v == null ? 'none' : Number(v).toFixed(n));
  console.log('driver aids: ' + (aids ? 'mild' : 'none'));
  console.log(`understeer at 0.6 g: front slips ${f1(c.usMid, 2)} deg more than the rear; at the limit ${f1(c.usLimit, 1)} deg more, ${f1(c.limitG, 2)} g, body slip ${f1(c.limitSlip)} deg`);
  console.log(`lift-off mid-corner, dry: path tightens ${f1(c.tuck * 100, 0)}%, tail swings ${f1(c.liftSlip)} deg${c.liftSpin ? ', SPIN' : ''}; wet: ${f1(c.wetTuck * 100, 0)}%, ${f1(c.wetLiftSlip)} deg${c.wetLiftSpin ? ', SPIN' : ''}`);
  console.log(`power-on mid-corner: path opens ${f1(c.powerPush * 100, 0)}%, body slip ${f1(c.powerSlip)} deg`);
  console.log(`60 mph lane change on the keys: tail swings ${f1(c.lcSlip, 0)} deg dry (settled ${f1(c.lcSettle)} s after), ${f1(c.lcWetSlip, 0)} deg wet (${f1(c.lcWetSettle)} s)`);
  const f = characterFaults(c); console.log(f.length ? 'FAULTS: ' + f.join('; ') : 'character checks pass');
}
