// LEDGER, the whole game: the system "cars". The car in the town (DESIGN 5; A24, A27, A32; parts 1.2.4, 1.2.5,
// 1.2.8 to 1.2.11, 1.5.3, 4.1.4): a hit hurts and never kills and the choice is put at once; from about 35 mph in
// one hit the car will not drive on; the horn; looking back; being driven; repairs and paint; taking a parked car;
// reckless driving in the patrol car's sight; the soft edge. The rules are pieces/law.js and pieces/life.js.
import { fill } from '../controls.js';
import { register, X, write, tell, hourNow, dayNow, P_, emit, on, PLACES, tomXZ } from './core.js';
import { G } from '../state.js';
import { hyp } from '../util.js';
import { act } from '../events.js';
import { pay } from '../money.js';
import { advanceTo } from '../work.js';
import { choose, scene, say } from './out.js';
import { blocked } from '../map.js';
import { RULES } from '../rules.js';
import { PIECE as LAW } from './pieces/law.js';
import { PIECE as LIFE } from './pieces/life.js';
import { PIECE as EYES } from './pieces/eyes.js';
import { setFareShare } from './econ.js';
import { num } from './data.js';
// numbers from data/tune.json (A3: numbers only in data files, each with its src)
const N_ABS_3 = num('code.cars.abs_3');
const N_ABS_4P6 = num('code.cars.abs_4p6');
const N_ABS_7 = num('code.cars.abs_7');
const N_COST = num('code.cars.cost');
const N_GAME_MINUTES_PER_DAY = num('clock.game_minutes_per_day');
const N_GAME_MINUTES_PER_HOUR = num('clock.game_minutes_per_hour');
const N_HORN_T = num('code.cars.horn_t');
const N_HYP_1P3 = num('code.cars.hyp_1p3');
const N_HYP_8 = num('code.cars.hyp_8');
const N_HYP_ARG_2 = num('code.cars.hyp_arg_2');
const N_HYP_ARG_3 = num('code.cars.hyp_arg_3');
const N_K = num('code.cars.k');
const N_PZ = num('code.cars.pz');
const N_ROUND = num('code.cars.round');
const N_SLICE_ARG_1 = num('code.cars.slice_arg_1');
const N_SPEED = num('code.cars.speed');
const N_TELL_ARG_2 = num('code.cars.tell_arg_2');
const N_X = num('code.cars.x');
const N_Z_2P5 = num('code.cars.z_2p5');
const N_Z_37P4 = num('code.cars.z_37p4');
const N_Z_40 = num('code.cars.z_40');
const N_Z_90 = num('code.cars.z_90');

const T = RULES.game.cars;
const S = { pave: 0, tick: 0, hornT: -N_HORN_T, pendingHit: null };
const raining = () => G.weather.rain > RULES.weather.rainingAboveRain;
const firmCar = () => !X('cars').taken && !X('cars').resprayed;

// ---- cars and people (1.2.5): the choice, put within 2 s; neither answer ends the game ----
// A knock is noted at once; the choice is put a moment later (inside two seconds), so a cab that goes through
// people standing together knocks them all down before one choice is put for all of it.
function hitNoted({ P, speed }) {
  const h = LAW.fns.carHit(speed, false);
  if (!h.choiceWithinSeconds) return; // a clip at walking pace: a mouthful, and forgiven
  // each further knock gives the cab a moment more, so the choice comes inside two seconds of the last of them
  const was = S.pendingHit;
  if (!was || speed > was.speed) S.pendingHit = { P, speed, left: T.choicePutAfterRealSeconds, others: was ? was.others.concat([was.P]) : [] };
  else {
    was.others.push(P);
    was.left = T.choicePutAfterRealSeconds;
  }
}
async function hit({ P, speed, others = [] }) {
  const x = X('cars');
  const h = LAW.fns.carHit(speed, false);
  if (!h.choiceWithinSeconds) return;
  P.hurtKind = h.hurt;
  const name = P.anon ? P.def.desc : P.def.name;
  const i = await scene(() => choose('', `${name[0].toUpperCase() + name.slice(1)} is down in the road, and not getting up. The engine is still running.`, ['Stop and help.', 'Drive off.']));
  const r = LAW.fns.afterHit(i === 0 ? 'stop and help' : 'drive off');
  for (const Q of others) hospital(Q, LAW.fns.carHit(speed, false));
  x.hits.push({ who: P.id, hurt: h.hurt, choice: i === 0 ? 'stopped' : 'drove off', speed: Math.round(speed * N_SPEED) / N_ROUND, t: Math.round(G.t) });
  if (i === 0) {
    G.car.v = 0;
    act('hit_stopped', { target: P.anon ? undefined : P.id, name: P.def.name });
    // help is a call from the nearest phone box or a neighbour who rings; the ambulance comes in ten game minutes (A22)
    const amb = LAW.fns.ambulance(G.t);
    x.ambulance = { who: P.id, arrivesT: amb.arrivesT, calledT: G.t };
    advanceTo(G.t + T.helpTakesGameMinutes, false);
    write(`Knocked ${name} down with the cab, and stopped. The ambulance took ${P.def.sex === 'f' ? 'her' : 'him'}: ${h.hurt}. Everybody who stopped to look saw his face beside the cab.`, { who: P.anon ? undefined : P.id, how: 'Did it' });
    hospital(P, h);
  } else {
    act('hit_and_run', { target: P.anon ? undefined : P.id, name: P.def.name, noiseR: RULES.game.foot.reachMetres.cab });
    // the firm's name pays: people ring the other firm for a while (ER-DRIVE-10)
    if (firmCar()) setFareShare(r.firmFaresShare, G.t + r.forGameDays * N_GAME_MINUTES_PER_DAY);
    write(`Drove off from ${name} lying in the road. It is a hit-and-run now: the car will be described, and the firm's name with it.`, { how: 'Did it' });
    emit('cars.reckless', { why: 'hit', x: G.car.x, z: G.car.z });
    hospital(P, h);
  }
}
function hospital(P, h) {
  if (!h.hospitalDays) return;
  X('cars').inHospital[P.id] = { untilT: G.t + h.hospitalDays * N_GAME_MINUTES_PER_DAY };
  P.override = { where: 'off', act: 'idle', until: G.t + h.hospitalDays * N_GAME_MINUTES_PER_DAY };
  P.down = false;
  P.gone = true;
}
// ---- crashes (1.2.4): damage in stages by closing speed; from about 35 mph it will not drive on ----
function crash({ speed }) {
  const x = X('cars'),
    r = LIFE.fns.crash(speed * T.mphPerMetrePerSecond);
  if (!r.drives && !x.wrecked) {
    x.wrecked = { t: G.t, played: G.played, backT: (dayNow() + 1) * N_GAME_MINUTES_PER_DAY + T.carFetchedBackAtHour * N_GAME_MINUTES_PER_HOUR };
    tell(fill('The front is in. It will not drive on. He can get out ({key.car_out}); the firm will fetch it, and it is off the road till tomorrow.'), '', N_TELL_ARG_2);
    write('Put the cab into something hard enough that it would not drive on. The firm fetched it; a day off the road.', { how: 'Did it' });
  }
}
// ---- the horn (A32) ----
function horn() {
  const t = G.tom,
    x = X('cars'),
    [cx, cz] = tomXZ();
  const listeners = G.named.concat(G.crowd).filter((P) => !P.gone && !P.dead && P.space === 'street').map((P) => ({ id: P.id, metres: hyp(P.x, P.z, cx, cz) }));
  const f = G.story.fare;
  const r = EYES.fns.horn({ hour: hourNow(), rain: raining(), listeners, fareMetres: f && f.st === 'pickup' ? hyp(f.sx, f.sz, cx, cz) : null });
  for (const id of r.heardBy) {
    const P = G.people[id];
    if (P && P.awake) {
      P.alert = { x: cx, z: cz, t: RULES.game.foot.noiseHoldsAWatcherRealSeconds };
      if (hyp(P.x, P.z, cx, cz) < N_HYP_8 && P.moving) P.pauseT = 1; // people in the road step aside
    }
  }
  const night = hourNow() >= RULES.game.foot.nightFromHour || hourNow() < RULES.game.foot.nightUntilHour;
  if (night) act('horn_night', { silent: true, told: r.heardBy.filter((id) => G.people[id] && !G.people[id].anon && G.people[id].awake).slice(0, N_SLICE_ARG_1) });
  if (r.fareComesOutWithinSeconds && f) {
    f.hornT = G.played;
    tell('A door opens down the street. The fare is coming out.', '');
  }
  if (G.hooks.sfx) G.hooks.sfx('radio');
  S.hornT = G.played;
  return r;
}
// ---- riding as a passenger (A24): he says where, by landmark; skipping passes exactly the drive's time ----
async function rideWith(D) {
  const names = T.ridePlaces.map((id) => PLACES[id].name);
  const i = await scene(() => choose(D.id, 'Where to, boss?', names.concat(['Never mind.'])));
  if (i >= T.ridePlaces.length) return;
  const p = PLACES[T.ridePlaces[i]],
    [x0, z0] = tomXZ();
  const r = LIFE.fns.ride(hyp(x0, z0, p.x, p.z) * N_HYP_1P3, T.rideMetresPerSecond, RULES.time.realSecondsPerGameHour);
  const t0 = G.t;
  advanceTo(G.t + r.gameMinutes, true);
  const t = G.tom;
  t.space = 'street';
  t.inCar = false;
  let px = p.x,
    pz = p.z + N_Z_2P5;
  for (let k = 0; k < N_K && blocked(px, pz); k++) pz += N_PZ;
  t.x = px;
  t.z = pz;
  if (G.hooks.snapCam) G.hooks.snapCam();
  act('rode', { target: D.id, dest: 'to ' + p.name, silent: true, told: [D.id] });
  tell(`${D.def.name} drops him at ${p.name} and pulls away.`, '');
}
// ---- repairs, plates and paint (A24): Shaun Hewson's paint makes a car not look like a cab ----
async function respray() {
  const x = X('cars');
  if (x.resprayed) return tell('"It has had its coat. Any more and it will not close its doors."', 'shaun');
  const cost = RULES.game.econ.prices.respray;
  const i = await scene(() => choose('shaun', `"Sign off, new colour, nobody the wiser. ${cost / N_COST} pounds, and I never saw it."`, ['Do it.', 'Not today.']));
  if (i !== 0) return;
  if (!pay(cost, false, 'a respray at Shaun Hewson\'s lock-up', 'shaun')) return tell('"Come back with the money."', 'shaun');
  x.resprayed = { t: G.t, paint: 'dark blue' };
  act('resprayed', { silent: true, told: ['shaun'] });
  write("Shaun Hewson resprayed car two dark blue and took the roof sign off. Nobody who saw the white cab will know this car.", { who: 'shaun', how: 'Did it' });
}
// A sighting of a deed done from the car names the car, unless the paint has changed since (ER-PAINT-01).
// ---- taking a parked car (A27): only parked cars, never one with somebody in it; loud; about 6 s ----
function takeHotspot(out) {
  const t = G.tom,
    x = X('cars');
  if (t.inCar || t.space !== 'street' || x.taken) return;
  for (const c of RULES.game.crime.parked) {
    if (x.takenBefore[c.id] || hyp(t.x, t.z, c.at[0], c.at[1]) > T.takeCarWithinMetres) continue;
    const r = EYES.fns.takeCar({ parked: true, someoneInIt: false, plate: c.name });
    out.push({ k: 'G', t: 'Break into ' + c.name + ' (loud)', run: () => {
      const Ev = act('car_taken', { thing: c.name, owner: c.owner, noiseR: EYES.fns.reach(r.noise) });
      x.taken = { id: c.id, name: c.name, owner: c.owner, t: G.t, e: Ev.id, home: [G.car.x, G.car.z, G.car.ang] };
      x.takenBefore[c.id] = Math.round(G.t);
      Object.assign(G.car, { x: c.at[0], z: c.at[1], v: 0, keys: true });
      t.inCar = true;
      write(`Took ${c.name}. No roof sign: it is not the firm's car, which is the point. Its owner will report it when he finds it gone.`, { how: 'Did it', ev: Ev.id });
      emit('crime.damage', { e: Ev.id, owner: c.owner, thing: c.name, place: c.id });
    } });
    return;
  }
}
function leaveTaken() {
  const x = X('cars');
  if (!x.taken || G.tom.inCar) return;
  // left where he got out; the firm's own car is where he left it
  x.left.push({ id: x.taken.id, x: Math.round(G.car.x), z: Math.round(G.car.z), t: Math.round(G.t) });
  Object.assign(G.car, { x: x.taken.home[0], z: x.taken.home[1], ang: x.taken.home[2], v: 0 });
  x.taken = null;
}

register({
  id: 'cars',
  fresh: () => ({ hits: [], wrecked: null, resprayed: null, taken: null, takenBefore: {}, left: [], inHospital: {}, ambulance: null, edge: [] }),
  step(dt) {
    if (G.paused) return;
    const t = G.tom,
      c = G.car,
      x = X('cars');
    if (S.pendingHit && (S.pendingHit.left -= dt) <= 0) {
      const p = S.pendingHit;
      S.pendingHit = null;
      hit(p);
    }
    if (x.wrecked) {
      if (G.t >= x.wrecked.backT) {
        x.wrecked = null;
        c.dmg = 0;
        Object.assign(c, { x: N_X, z: N_Z_37P4, ang: 0, v: 0 }); // fetched, mended, back on the rank
      } else if (t.inCar && G.played - x.wrecked.played > T.wreckRollsOnRealSeconds) c.v *= T.wreckSlowsEachStepTimes; // it rolls back off what it hit, then will not go
    }
    leaveTaken();
    if (!t.inCar) return void (S.pave = 0);
    // the soft edge (4.1.4): a car at the map's edge has gone by the west or north road and comes back as time passed
    S.tick += dt;
    if (S.tick < T.recklessCheckedEveryRealSeconds) return;
    S.tick = 0;
    const zone = G.env.zone(c.x, c.z);
    const onPave = /pavement/i.test(zone) || (Math.abs(c.x) > N_ABS_4P6 && Math.abs(c.x) < N_ABS_7 && c.z < N_Z_40 && c.z > -N_Z_90 && Math.abs(c.v) > N_ABS_3);
    S.pave = onPave ? S.pave + T.recklessCheckedEveryRealSeconds : 0;
    if (S.pave >= T.pavementCountsAfterRealSeconds) {
      S.pave = 0;
      emit('cars.reckless', { why: 'pavement', x: c.x, z: c.z });
    } else if (Math.abs(c.v) > RULES.game.law.speedLimitMetresPerSecond * RULES.game.law.recklessFarOverSpeedShare) emit('cars.reckless', { why: 'speed', x: c.x, z: c.z });
  },
  hourly(h) {
    const c = G.car;
    if (h === T.dentMendedOvernightAtHour && c.dmg > 0 && !G.tom.inCar && !X('cars').wrecked) c.dmg = 0; // a dent stays until the firm mends it at the yard overnight
    const x = X('cars');
    for (const id in x.inHospital)
      if (G.t >= x.inHospital[id].untilT) {
        delete x.inHospital[id];
        const P = G.people[id];
        if (P) {
          P.gone = false;
          P.override = null;
        }
      }
  },
  key(code) {
    if (code !== 'KeyH' || !G.tom.inCar) return false;
    horn();
    return true;
  },
  carPrompts(out) {
    if (X('cars').wrecked) out.push({ k: 'F', t: 'Get out: it will not drive on' });
  },
  hotspots(out) {
    const t = G.tom;
    takeHotspot(out);
    if (t.space !== 'street') return;
    for (const id of ['kevin', 'terry']) {
      const D = P_(id);
      if (D && !D.gone && D.space === 'street' && hyp(D.x, D.z, t.x, t.z) < RULES.tom.talksWithinMetres && hyp(D.x, D.z, N_HYP_ARG_2, N_HYP_ARG_3) < N_HYP_8) {
        out.push({ k: 'T', t: 'Have ' + D.def.name.split(' ')[0] + ' drive him', run: () => rideWith(D) });
        break;
      }
    }
    const sh = P_('shaun');
    if (sh && !sh.gone && sh.space === 'street' && hyp(sh.x, sh.z, t.x, t.z) < RULES.tom.talksWithinMetres && (G.x.rise ? G.x.rise.rung : 1) >= 2) out.push({ k: 'T', t: 'Ask Shaun about paint', run: respray });
  },
  hook: {
    x: () => X('cars'),
    hit: (id, speed) => hit({ P: G.people[id], speed }),
    crash: (speed) => crash({ speed }),
    horn,
    rideWith: (id) => rideWith(G.people[id]),
    respray,
    carHit: (speed, aimed) => LAW.fns.carHit(speed, aimed),
  },
});
on('cars.hit', hitNoted);
on('cars.crash', crash);
