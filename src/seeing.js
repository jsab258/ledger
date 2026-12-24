// LEDGER. Seeing: who can see Tom, how well, and what they make of him. Light, facing, distance and noise.
import { clamp, hyp, angDiff, smooth } from './util.js';
import { G, day, hour, tally, drivenCar } from './state.js';
import { KINDS } from './kinds.js';
import { NONE, mkEvent, logLine, link, remember } from './events.js';
import { ledgerSelf, ledgerSeen } from './ledger.js';
import { RULES } from './rules.js';
import { PIECE as FOLK, RUNGS } from './game/pieces/folk.js';
import { num } from './game/data.js';
const LAD = RULES.ladder;
// The ladder of what one person catches of a man, how a sound carries and how sure it leaves them: the one set of rules
// (pieces/folk.js, 2.2.2 to 2.2.4 and 2.3.2). This file only works out what each watcher's eyes and ears are given.
const F = FOLK.fns,
  FOOT = RULES.game.foot,
  MINUTES_PER_HOUR = num('clock.game_minutes_per_hour');
export const A_NOISE = RUNGS.indexOf('a noise'),
  A_SHAPE = RUNGS.indexOf('a shape'),
  A_MARK = RUNGS.indexOf('a mark'),
  A_FACE = RUNGS.indexOf('a face'),
  KNOWN = RUNGS.indexOf('known');

const TIME = RULES.time,
  SEE = RULES.seeing,
  NOISE = RULES.noise,
  WATCH = RULES.watching,
  NOTICE = RULES.noticing;

// ---------- time of day ----------
export function nightF(h = hour()) {
  if (h >= TIME.dayFullHour && h < TIME.duskStartsHour) return 0;
  if (h >= TIME.nightFullHour || h < TIME.dawnStartsHour) return 1;
  return h >= TIME.duskStartsHour
    ? smooth(TIME.duskStartsHour, TIME.nightFullHour, h)
    : 1 - smooth(TIME.dawnStartsHour, TIME.dayFullHour, h);
}

export const smallHours = (h = hour()) => h >= TIME.smallHoursFromHour || h < TIME.smallHoursUntilHour;

// ---------- the readable rules ----------
// The light on him sets how far he is seen (day 1, a lamp about 0.7, an unlit street 0.25, a doorway 0.12); rain, and
// mist at night, take a share of it.
const clearness = (L) =>
  clamp(L, 0, 1) *
  (1 - SEE.rainCutsRangeByShare * G.weather.rain) *
  (1 - SEE.mistAtNightCutsRangeByShare * G.weather.mist * nightF());
// As far as anybody can make out a shape in that light.
const seenFrom = (T) => Math.max(FOOT.shapeAtMetres * clearness(T.light), T.lights ? SEE.headlampsSeenFromMetres : 0);

// A sound carries twice as far in the small hours, and rain cuts it (2.2.4). base: its metres by day in the dry.
export const hourNoise = (h = hour()) => F.carried(1, h * MINUTES_PER_HOUR);
export const noiseRadius = (base) => F.carried(base, hour() * MINUTES_PER_HOUR, G.weather.rain);

export function tomTarget() {
  const t = G.tom;
  const sx = t.inCar ? drivenCar().x : t.x, // the car he drives (B3: the cab or a parked car he took)
    sz = t.inCar ? drivenCar().z : t.z;
  const L = G.env.lightOn(sx, sz, t.space); // on the ladder's scale (light.js)
  let base = t.inCar
    ? NOISE.cabIdlingMetres +
      NOISE.cabAddedAtSpeedMetres * Math.min(1, Math.abs(drivenCar().v) / NOISE.cabFullNoiseAtMetresPerSecond)
    : t.v < NOISE.stillBelowMetresPerSecond
      ? NOISE.standingMetres
      : t.run
        ? NOISE.runningMetres
        : NOISE.walkingMetres;
  base = Math.max(base, t.noiseP);
  t.light = L;
  t.noiseR = noiseRadius(base);
  const T = {
    x: sx,
    z: sz,
    space: t.space,
    light: L,
    noiseR: t.noiseR,
    coat: t.coat,
    inCar: t.inCar,
    lights: t.inCar && drivenCar().lights,
  };
  if (G.hooks.target) G.hooks.target(T); // the whole game: a torch lights him, a slow walk quietens him (game/foot.js)
  t.noiseR = T.noiseR;
  return T;
}

// Where a person's eyes are. Someone at home sees only from their window, if they have one on the street.
export function eye(P) {
  if (P.space === 'home')
    return P.atWindow && P.win
      ? {
          x: P.win.x,
          z: P.win.z,
          ang: P.win.ang,
          fov: SEE.windowViewHalfAngleRadians,
          space: 'street',
          win: true,
        }
      : null;
  return { x: P.x, z: P.z, ang: P.ang, fov: SEE.viewHalfAngleRadians, space: P.space };
}

export function sense(P, T) {
  if (P.dead || P.gone || P.down) return NONE;
  if (!P.awake) {
    // asleep: only noise can reach them, at their window
    if (!P.win || T.space !== 'street') return NONE;
    const d = hyp(P.win.x, P.win.z, T.x, T.z);
    return { see: false, hear: F.hears({ reach: T.noiseR, metres: d, indoors: true, asleep: true }), c: 0, d, asleep: true, rung: 0 };
  }
  const e = eye(P);
  if (!e || e.space !== T.space) return NONE;
  const d = hyp(e.x, e.z, T.x, T.z);
  const hear = F.hears({ reach: T.noiseR, metres: d, indoors: !!e.win });
  const range = seenFrom(T);
  let rung = 0,
    c = 0;
  if (d <= range) {
    const dir = Math.atan2(T.x - e.x, T.z - e.z);
    const off = Math.abs(angDiff(e.ang, dir));
    const close = d < SEE.closeByMetres && off < SEE.closeByViewHalfAngleRadians;
    if ((off < e.fov || close) && G.env.los(e.x, e.z, T.x, T.z)) {
      // how he shows himself to this watcher: a turned back, a scarf, stood still in shadow, people about him (game/foot.js; A1)
      const how = G.hooks.seen ? G.hooks.seen(P, T, e) : {};
      rung = F.caught({ metres: d, light: clearness(how.still ? Math.min(T.light, FOOT.light.doorway) : T.light), knows: knowsWho(P), turned: how.turned, still: how.still, plain: !(T.coat || T.inCar || T.marked), faceTimes: faceTimes(T, d) });
      if (T.lights) rung = Math.max(rung, A_MARK); // a cab with its lamps lit: the car, whatever the man in it looked like
      c = rung >= A_SHAPE ? clamp(1 - d / range, SEE.leastClarity, 1) * (how.crowd ? FOOT.amongPeopleClarityTimes : 1) : 0;
    }
  }
  return { see: rung >= A_SHAPE, hear, c, d, rung };
}

// Does he hold that it was Frank? The name stands as long as the rule lets it (pieces/folk.js named: for good, unless he
// has been talked out of it).
export const attached = (m) => (m.who === 'tom' || m.who === 'owner') && F.named({ by: 'frank', sure: m.sure, rung: m.rung, shaken: m.shaken }) === 'frank';

export function knowsWho(P) {
  return !!P.mind.inh || P.mind.fam > SEE.knowsHimAboveFamiliarity;
}

// How much of the reach of a face, and of knowing him, is left: the coat at night buys doubt about the face (2.2.5), a
// cab's glass more; a face with bruises on it is placed from further off.
function faceTimes(T, d) {
  let k = 1;
  if (T.coat && nightF() > SEE.coatHidesWhenNightAbove) k *= SEE.coatAtNightFaceTimes;
  if (T.inCar) k *= d < SEE.inCabCloseMetres && T.light > SEE.inCabLitAboveLight ? SEE.inCabCloseAndLitFaceTimes : SEE.inCabOtherwiseFaceTimes;
  if (T.marked) k *= FOOT.markedFaceTimes;
  return k;
}

// Who a watcher takes him for: himself only at the last rung; the coat or the cab when that is what was caught.
export const identify = (rung, T) => (rung >= KNOWN ? 'tom' : T.inCar ? 'cab' : T.coat && rung >= A_MARK ? 'coat' : 'man');

export function perceivers() {
  return G.named.concat(G.crowd);
}

// Tom only learns he was seen if the watcher was in front of him, in view and lit. This is all his Ledger gets.
export function tomNotices(P) {
  const t = G.tom,
    e = eye(P);
  if (!e || e.space !== t.space) return false;
  const tx = t.inCar ? drivenCar().x : t.x,
    tz = t.inCar ? drivenCar().z : t.z;
  const d = hyp(e.x, e.z, tx, tz);
  if (d > NOTICE.furthestMetres) return false;
  const facing = Math.abs(angDiff(G.env.camYaw(), Math.atan2(e.x - tx, e.z - tz)));
  if (d > NOTICE.mustFaceBeyondMetres && facing > NOTICE.facingHalfAngleRadians) return false;
  if (e.win && !P.winLit && d > NOTICE.darkWindowHidesBeyondMetres) return false; // a dark window keeps its secret
  const dark = G.env.lightAt(e.x, e.z, e.space) < NOTICE.darkBelowLight;
  if (d > NOTICE.darkFigureHidesBeyondMetres && dark && !e.win) return false;
  return G.env.los(tx, tz, e.x, e.z);
}

export function witness(P, E, s, T, fixedWho) {
  const rung = s.rung || (fixedWho === 'tom' ? KNOWN : A_SHAPE);
  const who = fixedWho || identify(rung, T);
  const k = KINDS[E.kind];
  const sure = F.sureOf(rung);
  const firstSight = !P.mind.by[E.id];
  tally('sightings');
  const r = remember(P, E, {
    src: 'saw',
    who,
    sure,
    heat: clamp(k.sev + SEE.heatAddedToSeverity, 0, 1),
    rung,
  });
  if (!E.wit.includes(P.id)) E.wit.push(P.id);
  const gain = attached(r) ? SEE.familiarityPerWitnessedActIfKnown : SEE.familiarityPerWitnessedAct;
  P.mind.fam = clamp(P.mind.fam + gain * s.c, 0, 1);
  // the cab is cover: a minicab out late is seen and remembered, but nobody looks twice at it (the one-shot, part 1)
  if (E.kind !== 'cab_night' && E.kind !== 'cab')
    P.mind.look = Math.max(
      P.mind.look || 0,
      WATCH.lookAfterWitnessRealSeconds + WATCH.lookAddedPerSeverityRealSeconds * k.sev,
    );
  // Said with the body: a pause in the walk, or a step back. Once for one act: an act that goes on (being out
  // at night) is seen again and again, and must not hold a walker on the spot. G.played is real seconds.
  const rested = !(P.bodyAt > G.played - WATCH.pauseAgainAfterRealSeconds);
  if (firstSight && rested && !P.fight && !P.lad && s.d < WATCH.bodyReactsWithinMetres) {
    if (P.moving) {
      P.pauseT = WATCH.pauseInWalkRealSeconds + WATCH.pauseAddedPerSeverityRealSeconds * k.sev;
      P.bodyAt = G.played;
    } else if (
      (P.def.nerve == null ? LAD.nerveAssumed : P.def.nerve) < WATCH.stepBackIfNerveBelow &&
      (nightF() > WATCH.stepBackWhenNightAbove || k.crime) &&
      !P.keeper &&
      !P.chat
    ) {
      P.backT = WATCH.stepBackRealSeconds;
      P.bodyAt = G.played;
    }
  }
  if (tomNotices(P)) ledgerSeen(E, P, 'saw');
  if (G.hooks.sighted) G.hooks.sighted(P, E, r); // the game's real town is told (game/town.js)
  return r;
}

// Passive sightings: being somewhere, at some hour, looking some way.
export function sightingKind() {
  const t = G.tom,
    h = hour(),
    n = nightF(h);
  if (t.space !== 'street') return null;
  if (t.inCar) return smallHours(h) || t.carry === 'bag' ? 'cab_night' : 'cab_drive';
  if (t.carry === 'bag') return 'parcel';
  if (smallHours(h)) return 'night_out';
  if (t.coat && n < SEE.coatByDayWhenNightBelow) return 'coat_day';
  if (t.run && n > SEE.runningAtNightWhenNightAbove && t.v > SEE.runningFasterThanMetresPerSecond)
    return 'ran';
  return null;
}

function sightEvent(kind) {
  const key =
    kind + ':' + day() + ':' + Math.floor(hour() / SEE.sameSightingLastsGameHours) + ':' + G.tom.zone;
  let id = G.sightIdx[key];
  if (id && G.ev[id]) return G.ev[id];
  const E = mkEvent(kind, {});
  G.sightIdx[key] = E.id;
  if (!KINDS[kind].noself) ledgerSelf(E);
  return E;
}

export function perceiveTick(dt) {
  const T = tomTarget(),
    kind = sightingKind(),
    watch = [];
  const t = G.tom;
  t.noiseP = Math.max(0, t.noiseP - dt * NOISE.burstFadesMetresPerRealSecond);
  for (const P of perceivers()) {
    const m = P.mind,
      s = sense(P, T);
    if (m.look > 0) m.look -= dt;
    if (s.asleep) {
      if (s.hear && T.noiseR > NOISE.wakesASleeperAboveMetres) P.wake = 1;
      continue;
    }
    if (!s.see) {
      m.attn = Math.max(0, m.attn - dt * SEE.attentionFadesPerRealSecond);
      if (s.hear && !P.anon && T.noiseR > NOISE.remarkedInSmallHoursAboveMetres && smallHours()) {
        P.alert = { x: T.x, z: T.z, t: NOISE.alertLastsRealSeconds };
        if (!m.heardT || G.t - m.heardT > NOISE.sameNoiseRemarkedEveryGameMinutes) {
          m.heardT = G.t;
          const E = sightEvent('noise');
          tally('heard');
          remember(P, E, { src: 'heard', who: 'man', sure: F.sureOf(A_NOISE), heat: NOISE.heardHeat, rung: A_NOISE });
        }
      }
      continue;
    }
    const who = identify(s.rung, T),
      noticed = tomNotices(P);
    watch.push({ P, c: s.c, who, noticed });
    G.stats.seenTicks++;
    m.attn +=
      dt *
      (SEE.attentionPerRealSecond + SEE.attentionPerRealSecondPerClarity * s.c) *
      (kind ? SEE.attentionFasterWhenRemarkableTimes : 1);
    if (m.attn < 1) continue;
    m.attn = 0;
    if (kind) {
      const E = sightEvent(kind),
        had = m.by[E.id];
      const r = witness(P, E, s, T);
      if (!had && attached(r)) logLine(`${P.def.name} saw: ${KINDS[kind].truth(E)}`, 'saw');
    } else if ((m.seenCool || 0) < G.t) {
      m.seenCool = G.t + SEE.plainSightingEveryGameMinutes;
      const known = who === 'tom' || who === 'owner';
      if (s.d < WATCH.looksOnlyWithinMetres)
        m.look = Math.max(
          m.look || 0,
          known ? WATCH.lookAtKnownManRealSeconds : WATCH.lookAtStrangerRealSeconds,
        ); // the head turns to him
      if (known) {
        m.fam = clamp(
          m.fam +
            SEE.familiarityPerPlainSightingIfKnown +
            SEE.familiarityPerPlainSightingIfKnownPerClarity * s.c,
          0,
          1,
        );
        m.last = { z: t.zone, t: G.t };
      } else
        m.fam = clamp(
          m.fam + SEE.familiarityPerPlainSighting + SEE.familiarityPerPlainSightingPerClarity * s.c,
          0,
          SEE.strangerFamiliarityStopsAt,
        );
      link(P);
    }
  }
  G.watch = watch;
}
