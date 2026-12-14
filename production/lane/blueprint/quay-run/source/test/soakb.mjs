// Traffic with the police car among it for a long time: on patrol, and called to a chase once a minute against a
// player who stays where they are. Does anyone sit still too long (a jam), does the police car wedge itself, does it
// wreck itself?
//   node test/soakb.mjs [seconds]
// Four places to leave the player's car:
//   quay    off the lanes, with the player in it
//   lane    in a traffic lane on Market Street (an open street), the player on the pavement beside it
//   narrow  in a lane on Back Street where parked cars narrow the road, the player on the pavement
//   zebra   in a lane on Fore Street just past the zebra crossing, the player on the pavement
// On the quay and on the open street nothing may jam: nobody still for 45 s, nobody giving up. In the other two
// there is no room to go round the car, so drivers queue behind it; there the rule that nobody waits for ever has
// to hold (a driver gives up after 60 to 90 s unseen and is put down elsewhere), for the police car as well.
import { Sim, STEP } from '../src/sim.js';
import { Police } from '../src/police.js';
import { Walker } from '../src/walker.js';
import { defaultParams } from '../src/params.js';
import { env } from '../src/world.js';
import { lanes, polyAt, GIVE_UP_S } from '../src/traffic.js';
const SECS = Number(process.argv[2] || 900); let bad = 0;
const NAME = { quay: 'car and player on the quay', lane: 'car left in a lane on an open street, player on the pavement', narrow: 'car left in a lane beside parked cars, player on the pavement', zebra: 'car left in a lane just past the zebra crossing, player on the pavement' };
for (const [wet, where] of [[1, 'quay'], [0, 'lane'], [2, 'quay'], [1, 'lane'], [0, 'narrow'], [0, 'zebra']]) {
  env.wet = wet; const sim = new Sim(defaultParams()), car = sim.car, W = new Walker(sim); sim.walker = W; const P = new Police(sim), pt = [0, 0];
  if (where === 'quay') car.reset(40, 70, 0, 0);
  else if (where === 'lane') car.reset(-1.65, 30, Math.PI, 0);
  else if (where === 'narrow') { polyAt(lanes.HI, 26, pt); car.reset(pt[0], pt[1], Math.PI / 2, 0); }
  else car.reset(-30, -1.65, Math.PI / 2, 0);
  sim.proxy.sync(); if (where !== 'quay') W.placeBeside(1, where === 'narrow' ? 4.2 : 2.6);
  const none = { steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true }, still = sim.traffic.ai.map(() => 0);
  let lastRes = null, jams = 0, worst = 0, chases = 0, caught = 0, polStill = 0, polWorst = 0, hits = 0, full = 0, t0 = Date.now(), aside = 0;
  for (let i = 0; i < SECS / STEP; i++) {
    const t = i * STEP;
    if (i % (60 * 120) === 30 * 120 && P.state === 'patrol') { if (P.test()) chases++; }
    P.update(STEP); sim.drive(none, STEP); W.step(STEP, null, 0); sim.step(STEP);
    for (const e of sim.events) if (e.type === 'hit' && e.car === P.F && e.mph >= 5) { hits++; if (hits <= 8) console.log(`   wet ${wet} ${where} t=${t.toFixed(0)} police car hit ${e.kind} at ${e.mph.toFixed(0)} mph (${P.state})`); }
    if (P.result && P.result !== lastRes) { lastRes = P.result; if (P.result.result === 'caught') caught++; }
    sim.traffic.ai.forEach((a, k) => { if (a.aside) aside++; if (a.state === 'full') full++; if (a.state !== 'drive') { still[k] = 0; return; } if (a.v < 0.2) { still[k] += STEP; if (still[k] > worst) worst = still[k]; if (Math.abs(still[k] - 45) < STEP / 2) { jams++; if (where === 'quay' || where === 'lane') console.log(`   wet ${wet} ${where} t=${t.toFixed(0)} ai${k} has not moved for 45 s at ${a.b.x.toFixed(0)},${a.b.z.toFixed(0)} seg ${a.seg.id || a.seg.node} hold ${a.hold} aside ${a.aside} police ${P.state} ${P.dist.toFixed(0)} m`); } } else still[k] = 0; });
    if (P.state !== 'done' && Math.abs(P.F.veh.speed) < 0.2 && !(P.state === 'chase' && P.dist < 12)) { polStill += STEP; if (polStill > polWorst) polWorst = polStill; } else polStill = 0;
  }
  const strict = where === 'quay' || where === 'lane', limit = GIVE_UP_S * 1.5 + 10;
  console.log(`wet ${wet}, ${NAME[where]}: ${SECS} s in ${Date.now() - t0} ms; chases ${chases}, caught ${caught}; 45 s stops in traffic: ${jams} (longest stop ${worst.toFixed(0)} s); drivers who gave up and were put down elsewhere: ${sim.traffic.gaveUp}, the police car ${P.moved} times; times the police car went round the player's car on patrol: ${P.passes}; police car's longest standstill outside a chase's end ${polWorst.toFixed(0)} s; police car hits at 5 mph or more: ${hits}, its damage points ${P.F.dmg.points}; traffic-steps pulled in ${(aside * STEP).toFixed(0)} s, on full physics ${(full * STEP).toFixed(0)} s`);
  if (strict ? jams || sim.traffic.gaveUp || P.moved || polWorst > 40 : worst > limit || polWorst > limit) bad++;
  if (P.F.dmg.dead || sim.player.dmg.points) bad++;
}
process.exit(bad ? 1 : 0);
