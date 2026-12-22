// Builds: 1.3.1 1.3.2 1.3.3 1.3.4 1.3.7 CS-00 CS-01 CS-02 CS-03 CS-05 CS-08 CS-13 CS-26 CS-31 CS-35 RT2-11 5.2.2 5.2.8 5.5.6
// verb:strike verb:guard verb:grab (B4: the fight core: a blow at any time with no fight mode, at the height held at the
// press; the guard held, the slip; nobody hit through a wall; every blow's harm by the one body rule, src/body.js, for
// every man and Frank, with what each part of the body does; a man down struck by the same rule; the grab from the front
// and the takedown from behind; the four sound layers, and the melee drills' record on the stepped clock); L5 8.11.3
// (the fight in the save: fightState, restoreFight). CS-35 light (the collar grab), RT2-11 light (no finishing choice).
// The street's way: an escalation ladder Tom can stop on at any rung. Most of it ends before a blow.
// stare, square up, threaten, shove, strike, weapon out, weapon used, kill.
import { fillHTML, onDevice } from './controls.js';
import { G } from './state.js';
import { hyp, clamp, chance, rnd, angDiff, pick } from './util.js';
import { act, logLine } from './events.js';
import { menaceTo } from './gossip.js';
import { meet } from './ledger.js';
import { blocked, PROPS } from './map.js';
import { blocked as mapBlocked, blockedInRoom, roomExists } from './game/mapwalk.js';
import { bodyRule, isEdge } from './body.js';
import { drawnWallDepth, drawnThingDepth } from './qr/world.js';
import { sub, bubble, show, $, tomName, promptText } from './ui.js';
import { S } from './render/sync.js';
import { RULES } from './rules.js';
import { num as tuneNum } from './game/data.js';
import { playRow } from './audio.js';
import { STEP_SECONDS, seedNow } from './game/time.js';
import { fightKindOf } from './game/spine.js';
import { packFight, unpackFight } from './fight_save.js';
import FIGHT_TEXT from '../data/fight.json' with { type: 'text' };
const LAD = RULES.ladder;
// a fight number: data/fight.json's row (B-240), else data/tune.json's
const FIGHT_ROWS = new Map(JSON.parse(FIGHT_TEXT).numbers.map((r) => [r.key, r.value]));
const num = (key) => (FIGHT_ROWS.has(key) ? FIGHT_ROWS.get(key) : tuneNum(key));
export const fightNum = num;
// B4: the timings from data/tune.json's fight rows (1.3.1, 1.3.2, CS-13), each with its source there
const JAB_S = num('fight.jab_lands_s'),
  HEAVY_S = num('fight.heavy_lands_s'),
  HS_JAB = num('fight.hitstop_jab_s'),
  HS_HEAVY = num('fight.hitstop_heavy_s'),
  HS_SWING = num('fight.hitstop_swing_s'),
  PICK_UP_M = num('fight.pick_up_within_m'),
  SLIP_S = num('fight.slip_lasts_s'),
  PAIN_AFTER_S = num('fight.pain_cry_after_s'),
  BEHIND_REACH_M = num('fight.behind_reach_m'),
  CHOKE_S = { small: num('fight.choke_out_small_s'), middling: num('fight.choke_out_middling_s'), big: num('fight.choke_out_big_s') },
  RELEASED_OUT_S = num('fight.choke_released_out_s'),
  GETUP_S = num('fight.down_to_standing_s'),
  BEHIND_RAD = num('fight.behind_from_radians'),
  SLIP_M = num('fight.slip_moves_m'),
  KICK_S = num('fight.kick_lands_s'),
  CLOSE = { from: num('fight.close_from_m'), to: num('fight.close_to_m'), speed: (num('fight.close_from_m') - num('fight.close_to_m')) / num('fight.close_takes_s') },
  COUNTER = { within: num('fight.counter_within_s'), windUp: num('fight.counter_wind_up_times') },
  HIS_HIGH = num('fight.his_high_share'),
  WIND = { jab: num('fight.wind_jab'), heavy: num('fight.wind_heavy'), kick: num('fight.wind_kick'), grab: num('fight.wind_grab'), back: num('fight.wind_back_per_s'), guarding: num('fight.wind_back_guarding_times'), force: num('fight.wind_lost_per_force'), blocked: num('fight.wind_lost_blocked_per_force'), emptied: num('fight.wind_emptied_below') },
  GUARD_FREE_S = num('fight.guard_free_within_s'),
  JOLT = { m: num('fight.blocked_heavy_moves_m'), s: num('fight.blocked_heavy_shows_s') },
  SLOWER = num('fight.slower_fights_wind_up_times'),
  HOLD_S = { fresh: num('fight.hold_fresh_s'), emptied: num('fight.hold_emptied_s'), pin: num('fight.hold_pin_press_s'), stands: num('fight.hold_stands_m') },
  SURFACE_OUT_S = num('fight.surface_out_s'),
  CLOSE_IN_S = num('fight.close_in_s'),
  GRAB_S = num('fight.grab_takes_s'),
  WALL_STEP_M = num('fight.wall_look_step_m'),
  WALL_RAD_M = num('fight.wall_look_radius_m'),
  SIDE_RAD = num('fight.side_struck_beyond_radians');
// 1.3.7, CS-05, CS-31: the one body rule, with data/fight.json's numbers (B-257)
const BODY = bodyRule(num);
// CS-13: the size of a man by his fight kind (data/people fight_kind; cast.json fighter_kinds), else by his build
const SIZE_OF_KIND = { big_man: 'big', wiry: 'small' };
const fighterKind = (P) => P.def.fight_kind || fightKindOf(P.def.name);
const sizeOf = (P) => SIZE_OF_KIND[fighterKind(P)] || (fighterKind(P) ? 'middling' : (P.def.look && P.def.look.b >= num('fight.size_big_build_from') ? 'big' : P.def.look && P.def.look.b < num('fight.size_small_build_below') ? 'small' : 'middling'));
// CS-04: a man's capacity by his fighter kind; one with no kind by his size (a big man, a wiry one, else as a brawler)
const kindOf = (P) => (P === G.tom ? 'frank' : fighterKind(P) || { big: 'big_man', small: 'wiry' }[sizeOf(P)] || 'brawler');
// Every blow of a fight goes through the one body rule, whoever strikes and whoever is struck, Frank among them. It is
// the only thing here that hurts anybody: P.hurt and P.body are its answer, with no count beside them.
export function harm(P, blow) {
  return BODY.strike(P, Object.assign({ kind: kindOf(P), now: G.t, seed: seedNow(), who: P === G.tom ? 'player' : P.id }, blow));
}
// what his body shows (CS-31), for the drawing: null while nothing has hurt him
export const bodyShows = (P) => BODY.shows(P, G.t, windOf(P));
export const cannotRun = (P) => BODY.legOut(P, G.t);
export const handFor = (P) => BODY.handFor(P, G.t); // the hand he holds or carries a thing in, or null (CS-31)
// a man's breath in the fight (CS-04), Frank's own F.stam; one in no fight has all of his
function windOf(P) {
  if (P === G.tom) return clamp(F.stam, 0, 1);
  const f = F.foes.find((x) => x.P === P);
  return f ? (f.wind ?? 1) : 1;
}
// Which side of a man a blow meets (5.2.2): the side the striker stands on, or, square to his front or back, the side of
// the fist (or foot) that threw it. A bearing runs clockwise on the map, so an angle above 0 is to his right.
function sideStruck(P, by, fist) {
  const off = angDiff(P.ang || 0, Math.atan2(by.x - P.x, by.z - P.z)),
    a = Math.abs(off);
  if (a > SIDE_RAD && a < Math.PI - SIDE_RAD) return off > 0 ? 'R' : 'L';
  return a < Math.PI / 2 ? (fist === 'R' ? 'L' : 'R') : fist;
}
// The walls where Frank stands: the map's street and rooms, or the prototype's own places. The street's are the map's
// buildings and things and the yards' walls as they are drawn, the same that stop his feet (player.js solidFor, B-224).
const solidAt = (x, z, rad) => {
  const at = G.tom.space,
    r = rad ?? LAD.foeBodyRadiusMetres;
  return at === 'street' ? mapBlocked(x, z, r, !!(G.lab && G.lab.fight)) || drawnWallDepth(x, z, r) > 0 || drawnThingDepth(x, z, r) > 0 : roomExists(at) ? blockedInRoom(at, x, z, r) : blocked(x, z, rad);
};
// 1.3.3: nobody is hit, or taken hold of, through a wall: the line between the two men is read along its length
function wallBetween(a, b, solid = solidAt) {
  const d = hyp(a.x, a.z, b.x, b.z),
    n = Math.ceil(d / WALL_STEP_M);
  for (let i = 1; i < n; i++) if (solid(a.x + ((b.x - a.x) * i) / n, a.z + ((b.z - a.z) * i) / n, WALL_RAD_M)) return true;
  return false;
}
const walledOff = (P) => wallBetween(G.tom, P);
// a yard's wall between them, over a man's head (kit.yard.wall_m): he is not seen past it, so nothing is offered of him
export const overWall = (P) => G.tom.space === 'street' && wallBetween(G.tom, P, (x, z, r) => drawnWallDepth(x, z, r) > 0);
// 1.3.2, the same for every man: wind comes back at 0.12 a second, twice that with his hands up, and not in the middle
// of a blow
const breathes = (wind, dt, guarding) => Math.min(1, wind + WIND.back * (guarding ? WIND.guarding : 1) * dt);
const MID_BLOW = new Set(['windup', 'heavyUp', 'strike', 'recover', 'reach', 'grab']);
// Frank's breath, fight or none
function staminaStep(dt) {
  const was0 = F.stam;
  if (!MID_BLOW.has(F.st)) F.stam = breathes(Math.max(0, F.stam), dt, F.st === 'block');
  if (was0 < 1 && F.stam >= 1) tl('stamina', { actor: 'player', value: 1 });
  G.tom.puff = Math.max(G.tom.puff || 0, 1 - F.stam);
}
// sounds due a moment after their cause (the pain cry after a contact), counted on the fight's own clock
const DUE = [];
function soundLater(id, after) {
  DUE.push({ id, at: F.clock + after });
}
function soundsDue() {
  for (let i = DUE.length - 1; i >= 0; i--)
    if (DUE[i].at <= F.clock) {
      playRow(DUE[i].id);
      DUE.splice(i, 1);
    }
}
// a man is unaware of Frank when he is in no fight, not down, and Frank is behind him (CS-13 "from behind")
export function unaware(P) {
  if (!P || P.fight || P.down || P.dead || P.held) return false;
  if (F.on && F.foes.some((f) => f.P === P)) return false;
  const t = G.tom;
  return Math.abs(angDiff(P.ang || 0, Math.atan2(t.x - P.x, t.z - P.z))) > BEHIND_RAD;
}
// B4: the Fight ring's scene start: nobody held, no fight on, and the record kept from here
export function fightLabStart() {
  restoreFight(null);
  F.guardHeld = false;
  F.tele = [];
}

const freshFight = () => ({
  on: false,
  T: null,
  rung: 0,
  foes: [],
  st: 'idle',
  t: 0,
  stam: 1,
  cool: 0,
  demand: null,
  struck: false,
  usedW: false,
  open: 0,
  stop: 0, // hit-stop left: both men held for a moment on contact (round 3)
  clock: 0, // real seconds since the fight began, for the drills' record
  lastFoeStart: -Infinity,
  tele: null, // set to [] to record the melee drills' events (tools/lane/melee_drills.py's format)
  watch: [],
  dropped: [], // things knocked or let fall out of a hand, lying in the street (CS-08, CS-31)
});
export const F = freshFight();
// The man whose shoulders and hands must be read (1.3.2): the nearest one standing in the fight, the one fronted up to,
// or in the Fight ring its man, once he faces Frank. The camera comes round for him (player.js stepCamera; B-260).
export function facedMan() {
  const t = G.tom,
    up = F.on ? F.foes.filter((f) => f.st !== 'down' && f.st !== 'flee').map((f) => f.P) : [],
    all = up.length ? up : F.on ? (F.foes.length ? F.foes.map((f) => f.P) : [F.T]) : G.lab && G.lab.fight ? G.named.filter((P) => P.ring) : [];
  let best = null;
  for (const P of all) if (P && !P.gone && !unaware(P) && !walledOff(P) && (!best || hyp(P.x, P.z, t.x, t.z) < hyp(best.x, best.z, t.x, t.z))) best = P;
  return best;
}
// The melee drills' record: one event a moment, in the format tools/lane/melee_drills.py scores.
// a man's attack is over whenever he is no longer winding up or striking, for whatever reason (struck, fled, down)
function attackEnds() {
  for (const f of F.foes)
    if (f.att && f.st !== 'windup' && f.st !== 'strike') {
      f.att = false;
      tl('attack_end', { actor: who(f.P) });
    }
}
function tl(ev, o) {
  if (F.tele) F.tele.push(Object.assign({ t: F.clock, ev }, o || {}));
}
const who = (P) => P.id || P.def.name;
const SHOUT = ['Come here!', 'Have that!', 'Go on, then!', 'You asked for it!'];
const WATCH = ['Fight!', "Leave him, he's had enough!", "Somebody fetch the police!", 'Go on, lad!', 'Oi! Pack it in!'];
// People near a fight stop to look; the timid back off; some call it out. Their faces only: what they make of
// it stays the town's own business (the witness rules are not touched).
function watchers() {
  const t = G.tom;
  for (const P of G.named.concat(G.crowd)) {
    if (P.gone || P.dead || P.down || P.inCar || P.space !== t.space || P === F.T) continue;
    if (F.foes.find((f) => f.P === P) || F.watch.includes(P)) continue;
    if (hyp(P.x, P.z, t.x, t.z) > LAD.watchersWithinMetres) continue;
    if (P.moving || P.react || P.state === 'sit' || P.state === 'queueSit') continue; // walking, seated or already showing something: left be
    F.watch.push(P);
    P.react = (P.def.nerve ?? LAD.nerveAssumed) < LAD.watcherBacksOffBelowNerve ? 'cower' : 'stare';
    P.watchReact = P.react;
    P.reactT = LAD.watchersLookRealSeconds;
    if (chance(LAD.watcherShoutChance)) bubble(P, pick(WATCH));
  }
}
const RUNGS = ['', 'Stare', 'Square up', 'Threaten', 'Shove', 'Strike', 'Weapon out'];
const KIND = ['', 'stare', 'squareup', 'threat', 'shove'];
const YIELD = [
  [],
  ['Looks away.'],
  ['All right. All right.', 'No need for that.'],
  ["Don't. I'm saying nothing, me.", "All right! You've made your point."],
  ['Get off! All right!'],
];
const STAND = [
  [],
  ['What you looking at?', 'Seen enough?'],
  ['Come on, then.', "You don't want to do that."],
  ["You'll have to do better than that.", "I've been threatened by better."],
  ["Right. You've done it now."],
];
// round 4: what a man says when he will not be shown up in front of folk, or when he is put against a wall
const FACE = [
  "Not in front of this lot, you don't.",
  "Everybody's looking, son. I'm not crawling to you.",
  "In the street? With them watching? Go on, then.",
];
// round 5: a debtor with someone bigger behind him (Lee: Cammack's lads have offered him easier money, his card) stands
const BACKED = ["Cammack's lot said I'd not be on my own. So go on.", "I've got friends now. Bigger than Mickey's lot ever were."];
const CORNER = ["You've got me against a wall. Big mistake.", 'Nowhere to go, have I? Right.'];
// round 4: improvised things break (melee sheet C12); a wheel brace or a cargo hook, like a pipe, does not
const BREAKS = {
  chair: LAD.chairBreaksAfterBlows,
  brick: LAD.brickBreaksAfterBlows,
  'dustbin lid': LAD.dustbinLidBreaksAfterBlows,
};
const SINGLE = { chair: 1, 'dustbin lid': 1 };
// A thing taken up outside a fight (the G prompt), in a hand that can hold it (CS-31): remembered so that it can break
// later. What he had in that hand goes down where he stands, a thing on the ground like any other (law 2).
export const canHold = () => !!handFor(G.tom);
export function takeUp(p) {
  const t = G.tom;
  if (p.carry) t.carry = p.carry;
  else {
    if (t.weapon && t.weapon !== p.hand) layDown(t, { hand: t.weapon });
    t.weapon = p.hand;
    F.wProp = p;
    p.wHits = 0;
  }
  takenUp(p);
}
// a dropped thing taken up again is no longer on the ground
function takenUp(p) {
  if (p.t !== DROPPED) return;
  PROPS.splice(PROPS.indexOf(p), 1);
  F.dropped = F.dropped.filter((d) => d.x !== p.x || d.z !== p.z);
}
const BROKEN = { chair: 'The chair goes to pieces.', brick: 'The brick crumbles in his hand.', 'dustbin lid': 'The lid buckles and he drops it.' };
// round 4: the things on the street a man can snatch up (for the drills)
export const handProps = () => PROPS.filter((p) => p.hand);
// round 4: folk near enough to see a man backed down: each one makes backing down cost him more
export function faceOf(P, al) {
  let n = 0;
  for (const Q of G.named.concat(G.crowd)) {
    if (Q === P || Q.gone || Q.dead || Q.down || Q.inCar || Q.space !== P.space || Q.space === 'home') continue;
    if (al && al.includes(Q)) continue;
    if (hyp(Q.x, Q.z, P.x, P.z) > LAD.faceWatchersWithinMetres) continue;
    n++;
  }
  return Math.min(LAD.faceNerveAtMost, n * LAD.faceNervePerWatcher);
}
// Tom will not lay hands on women, on anyone of sixty or over, or on the priest. The ladder stops at a threat for them.
const soft = (P) =>
  P.def.sex === 'f' ||
  P.def.frail ||
  (P.def.age || LAD.ageAssumedYears) >= LAD.handsOffFromAgeYears ||
  P.id === 'walsh';

// Round 6 (the gate, ER-INPUT-02): the prompt names the person ahead and in view. Of the people in reach and
// within about 30 degrees of his facing, it is the one most nearly straight ahead; distance only settles a near
// tie, and a named or marked person wins over a stranger about as far off his facing. A choice once made is held a
// moment (targetHeldRealSeconds) unless another is clearly better, so the prompt does not flicker between two.
const freshHeld = () => ({ P: null, cand: null, since: 0, x: 0, z: 0, ang: 0 });
const HELD = freshHeld();
export function target() {
  const t = G.tom;
  const score = (P) => {
    if (P.gone || P.dead || P.down || P.inCar || P.space !== t.space || P.space === 'home') return null;
    const d = hyp(P.x, P.z, t.x, t.z);
    if (d > LAD.targetWithinMetres) return null;
    const off = Math.abs(angDiff(t.ang, Math.atan2(P.x - t.x, P.z - t.z)));
    if (off > LAD.targetWithinFacingRadians) return null;
    // someone with their back to him counts as a little further off than someone facing him: of two people on
    // one spot, it is the one looking at him
    const away = Math.abs(angDiff(P.ang || 0, Math.atan2(t.x - P.x, t.z - P.z))) / Math.PI;
    return (
      off +
      d * LAD.targetMetreCountsAsRadians +
      away * LAD.targetBackTurnedCountsAsRadians -
      (P.anon && !P.mark ? 0 : LAD.targetNamedPreferredByRadians)
    );
  };
  let best = null,
    bs = Infinity;
  for (const P of G.named.concat(G.crowd)) {
    const sc = score(P);
    if (sc === null || sc > bs) continue; // on a dead tie the later one, as before round 6
    bs = sc;
    best = P;
  }
  // put somewhere else at a stroke (a door, a test): a new place, a new choice, nothing held
  const jumped =
    hyp(t.x, t.z, HELD.x, HELD.z) > LAD.targetHeldWithinMetres ||
    Math.abs(angDiff(t.ang, HELD.ang)) > LAD.targetHeldWithinRadians;
  HELD.x = t.x;
  HELD.z = t.z;
  HELD.ang = t.ang;
  const hs = HELD.P && HELD.P !== best && !jumped ? score(HELD.P) : null;
  if (best && hs !== null && hs - bs < LAD.targetHeldUnlessBetterByRadians) {
    // the one in hand is still about as good: it stays until the other has been better for a moment
    if (HELD.cand !== best) {
      HELD.cand = best;
      HELD.since = G.played;
    }
    if (G.played - HELD.since < LAD.targetHeldRealSeconds) return HELD.P;
  }
  HELD.P = best;
  HELD.cand = null;
  return best;
}
function allies(P) {
  const out = [];
  for (const Q of G.crowd.concat(G.named)) {
    if (Q === P || Q.gone || Q.down || Q.dead || Q.space !== P.space) continue;
    if (hyp(Q.x, Q.z, P.x, P.z) > LAD.alliesWithinMetres) continue;
    if ((P.lad && Q.lad) || (P.id === 'dennis' && Q.yardLad) || (Q.id === 'dennis' && P.yardLad)) out.push(Q);
  }
  return out;
}
export function frontUp(P, demand) {
  if (F.on && F.T === P) return;
  if (F.on) end();
  F.on = true;
  F.T = P;
  F.rung = 0;
  F.proxy = false;
  F.settled = false;
  F.foes = [];
  F.demand = demand || (G.hooks.demandFor ? G.hooks.demandFor(P) : null);
  F.struck = false;
  F.usedW = false;
  F.face = 0;
  F.standWhy = '';
  F.wHits = 0;
  // round 4: the name Tom carries as he steps up. Each rung's own pressure already prices that rung, so the
  // stare, threat and shove of this one fronting-up are not counted a second time as his name grows mid-ladder
  // (they were: a threat and a shove added 0.24, and no debtor ever stood).
  F.menace0 = menaceTo(P);
  P.hold = true;
  P.route = null;
  P.moving = false;
  meet(P);
  climb();
}
function mood(P, m) {
  P.react = m;
  P.reactT = LAD.moodShowsRealSeconds;
}
export function climb() {
  if (!F.on) return;
  if (F.hold) letGo(); // his hands come off the man's collar for the next rung
  const P = F.T,
    t = G.tom,
    m = P.mind,
    d = P.def;
  if (F.rung >= LAD.strikeRung) {
    if (F.rung === LAD.strikeRung && t.weapon && !t.armed) drawWeapon();
    return;
  }
  const next = F.rung + 1;
  if (next >= LAD.shoveRung && walledOff(P)) {
    if (G.hooks.sfx) G.hooks.sfx('tick'); // 1.3.3: no hand is laid on him through a wall: Frank must come round it
    return;
  }
  if (next >= LAD.shoveRung && soft(P)) {
    const al = allies(P).filter((q) => !soft(q));
    if (!al.length) {
      sub('No. Not ' + (d.sex === 'f' ? 'her' : 'him') + '. Not with your hands.', '', 'over', 3);
      return;
    }
    F.rung = LAD.strikeRung;
    G.stats.fights++;
    sub("Right. You've done it now.", tomName(al[0]));
    F.proxy = true;
    startFight(al[0], true);
    ladderUI();
    return; // his minder steps in; the old man is never touched
  }
  F.rung = next;
  G.stats.fights += next === LAD.strikeRung ? 1 : 0;
  P.ang = Math.atan2(t.x - P.x, t.z - P.z);
  if (next === LAD.strikeRung) {
    startFight(P, true);
    ladderUI();
    return;
  }
  S.tomAnim.mode = ['stand', 'stare', 'square', 'point', 'shove'][next];
  F.animT = next === LAD.shoveRung ? LAD.shoveAnimRealSeconds : 0;
  act(KIND[next], { target: P.id, noiseR: next >= LAD.threatRung ? LAD.threatNoiseCarriesMetres : 0 });
  if (next >= LAD.threatRung && G.hooks.sfx) G.hooks.sfx('shout');
  if (d.police && next >= LAD.shoveRung) {
    G.story.flags.assaultPolice = 1;
    sub('That is assault on a police officer.', tomName(P), 'face');
    if (G.hooks.arrestNow) G.hooks.arrestNow(P);
    end();
    return;
  }
  const al = allies(P),
    pressure =
      [0, LAD.pressureOfStare, LAD.pressureOfSquareUp, LAD.pressureOfThreat, LAD.pressureOfShove][next] +
      F.menace0 +
      (t.armed ? LAD.pressureAddedWhenArmed : 0) -
      Math.max(0, al.length - (G.hooks.sideMen ? G.hooks.sideMen() : 0)) * LAD.pressureLostPerAlly - // a man at his side takes one of theirs out of the odds (A16)
      t.hurt * LAD.pressureLostPerHurt;
  let cornered = false;
  if (next === LAD.shoveRung) {
    const dx = P.x - t.x,
      dz = P.z - t.z,
      l = Math.hypot(dx, dz) || 1;
    const nx = P.x + (dx / l) * LAD.shovePushesMetres,
      nz = P.z + (dz / l) * LAD.shovePushesMetres;
    if (!solidAt(nx, nz)) {
      P.x = nx;
      P.z = nz;
    } else {
      // shoved back into a wall: it shows; round 4: with nowhere to go he is likelier to come off it swinging
      cornered = true;
      sub('Back into the wall.', '', 'over', LAD.wallLineRealSeconds);
      if (G.hooks.sfx) G.hooks.sfx('thud');
      if (G.hooks.shake) G.hooks.shake(LAD.wallSlamShake);
    }
  }
  const backed = d.backed ? LAD.backedNerveAdded : 0,
    nerve0 = (d.nerve ?? LAD.nerveAssumed) + (P.lad ? LAD.ladsNerveAdded : 0) + backed,
    face = faceOf(P, al),
    corner = cornered ? LAD.corneredNerveAdded : 0;
  F.face = face;
  F.last = { rung: next, pressure, nerve: nerve0, face, corner, backed, allies: al.length, menace: F.menace0 };
  if (pressure > nerve0 + face + corner) {
    m.fear = clamp(m.fear + LAD.fearAddedPerRungWhenYielding * next, 0, 1);
    m.regard = clamp(m.regard - LAD.regardLostPerRungWhenYielding * next, -1, 1);
    mood(P, next >= LAD.threatRung ? 'cower' : 'stand');
    const line = pick(YIELD[next]);
    if (next > 1) sub(line, tomName(P));
    else bubble(P, line);
    F.yielded = true;
    F.standWhy = '';
    if (F.demand && next >= 2 && G.hooks.yielded) G.hooks.yielded(P, F.demand, next);
  } else {
    F.yielded = false;
    mood(P, next >= 2 ? 'square' : 'stare');
    // round 4: say why he stands when the corner or the watchers tipped it, so the player can read it
    const why =
      pressure > nerve0 + face
        ? 'corner'
        : pressure > nerve0 && next >= 2
          ? 'face'
          : backed && pressure > nerve0 - backed && next >= 2
            ? 'backed'
            : '';
    F.standWhy = why;
    sub(
      pick(why === 'corner' ? CORNER : why === 'face' ? FACE : why === 'backed' ? BACKED : STAND[next]),
      tomName(P),
    );
    if (why) tl('stands', { actor: who(P), why });
    if (
      next === LAD.shoveRung ||
      (next === LAD.threatRung &&
        (d.nerve ?? LAD.nerveAssumed) > LAD.fightsBackAtThreatAboveNerve &&
        (P.lad || P.yardLad) &&
        chance(LAD.fightsBackAtThreatChance))
    ) {
      startFight(P, false);
    }
  }
  ladderUI();
}
export function backDown() {
  if (!F.on) return;
  if (F.foes.some((f) => f.st !== 'down' && f.st !== 'flee') && F.rung >= LAD.strikeRung) {
    sub('You step off. They may not let you.', '', 'over', 2.5);
    F.rung = LAD.shoveRung;
  }
  end(F.foes.some((f) => f.st !== 'down' && f.st !== 'flee'));
}
function drawWeapon() {
  const t = G.tom;
  if (!t.weapon) return;
  t.armed = true;
  F.rung = LAD.weaponOutRung;
  act('weapon_out', { target: F.T.id, weapon: t.weapon, noiseR: LAD.weaponOutNoiseCarriesMetres });
  for (const f of F.foes) {
    if (f.st === 'down') continue;
    if (
      LAD.weaponOutPressure + menaceTo(f.P) >
      (f.P.def.nerve ?? LAD.nerveAssumed) + LAD.weaponOutNerveMargin
    ) {
      f.st = 'flee';
      flee(f.P);
      sub("He's got a " + t.weapon + '!', tomName(f.P));
    }
  }
  ladderUI();
}
function flee(P) {
  P.fight = null;
  P.hold = false;
  P.hurry = LAD.fleeHurryTimes;
  P.override = {
    where: P.def.sched ? 'home' : 'off',
    act: 'sleep',
    until: G.t + LAD.fleeStaysAwayGameMinutes,
  };
  P.goalKey = '';
  P.mind.fear = clamp(P.mind.fear + LAD.fleeFearAdded, 0, 1);
}
function startFight(P, tomFirst) {
  F.rung = Math.max(F.rung, LAD.strikeRung);
  S.tomAnim.mode = 'guard';
  F.st = 'idle';
  F.t = 0;
  F.stop = 0;
  F.lastFoeStart = -Infinity;
  const add = (Q) => {
    if (F.foes.find((f) => f.P === Q) || soft(Q)) return;
    Q.hold = true;
    Q.route = null;
    Q.moving = false;
    Q.fight = { mode: 'guard' };
    F.foes.push({
      P: Q,
      st: 'guard',
      t: rnd(LAD.foeFirstMoveAfterRealSecondsAtLeast, LAD.foeFirstMoveAfterRealSecondsAtMost),
      cd: rnd(LAD.foeFirstSwingAfterRealSecondsAtLeast, LAD.foeFirstSwingAfterRealSecondsAtMost),
    });
  };
  add(P);
  for (const Q of allies(P)) add(Q);
  if (F.T && F.T !== P) for (const Q of allies(F.T)) add(Q);
  if (!tomFirst) {
    act('set_on', {
      target: P.id,
      noiseR: LAD.setOnNoiseCarriesMetres,
      name: F.foes.length > 1 ? P.def.name + ' and ' + (F.foes.length - 1) + ' more' : P.def.name,
    });
  }
  if (G.hooks.sfx) G.hooks.sfx('thud');
  watchers();
}
// Others can start on Tom (Cammack's lads, late on).
export function setOn(list) {
  if (F.on) return;
  F.wHits = 0;
  F.on = true;
  F.settled = false;
  F.proxy = false;
  F.T = list[0];
  F.rung = LAD.shoveRung;
  F.demand = null;
  F.struck = false;
  F.usedW = false;
  F.foes = [];
  startFight(list[0], false);
  for (const Q of list.slice(1)) {
    Q.hold = true;
    Q.route = null;
    Q.fight = { mode: 'guard' };
    if (!F.foes.find((f) => f.P === Q))
      F.foes.push({
        P: Q,
        st: 'guard',
        t: rnd(LAD.ladsFirstMoveAfterRealSecondsAtLeast, LAD.ladsFirstMoveAfterRealSecondsAtMost),
        cd: rnd(1, 2),
      });
  }
  ladderUI();
}
export function input(kind, dir) {
  const t = G.tom;
  if (t.inCar || (G.lab && !G.lab.fight)) return; // the other labs do not step the fight: a blow begun there would never end
  // B4f (Finish 6; CS-01: a blow at any time): fronting up, the heavy's button strikes first, with no more rungs; a man
  // he would lay no hand on, or one behind a wall, is refused as the ladder's own rungs refuse him (climb)
  if (F.on && F.rung < LAD.strikeRung && (kind === 'heavy' || kind === 'kick')) {
    if (F.hold) letGo();
    if (soft(F.T) || walledOff(F.T)) {
      const was = F.rung;
      F.rung = LAD.threatRung;
      climb();
      if (F.rung === LAD.threatRung) F.rung = was; // refused: he stands on the rung he was on
      return;
    }
    F.rung = LAD.strikeRung;
    G.stats.fights++;
    F.T.ang = Math.atan2(t.x - F.T.x, t.z - F.T.z);
    startFight(F.T, true);
    ladderUI();
  }
  if (kind === 'light' || kind === 'heavy' || kind === 'kick') {
    // CS-31: with that arm out of use there is no heavy blow, and with both there is no blow of the hands at all
    const lame = { L: BODY.armOut(t, 'L', G.t), R: BODY.armOut(t, 'R', G.t) },
      action = kind === 'kick' ? 'kick' : kind === 'heavy' && !lame.R ? 'heavy' : 'jab';
    // B4 (CS-01: there is no combat mode): every press is in the record at its own step, even one that meets nobody
    tl('input', { actor: 'player', action });
    // 1.3.1: with a man by the collar the heavy comes out as a knee, or with W held an elbow or the head
    const knee = !!(F.hold && F.hold.front && action === 'heavy');
    if ((F.hold && !knee) || (F.st !== 'idle' && F.st !== 'block')) return;
    if (F.stam < WIND.emptied || (action !== 'kick' && lame.L && lame.R)) {
      if (G.hooks.sfx) G.hooks.sfx('tick');
      return;
    }
    F.act = action;
    F.knee = knee && dir !== 'forward';
    F.heavy = action === 'heavy';
    // 1.3.1, CS-02: the move held at the press gives only the height: back the body, toward his weapon side (his right
    // hand, on Frank's left) the arm, else the head; a kick is to the legs, and a blade's low thrust too
    F.aim = action === 'kick' ? null : F.knee ? 'torso' : dir === 'back' ? (F.heavy && t.armed && isEdge(t.weapon) ? 'leg' : 'torso') : dir === 'left' ? 'arm' : null;
    // 1.3.2: a blow begun within 0.45 s of a block or a slip is a counter, quicker and harder, guarding or not; outside
    // it the guard held while striking pulls the blow to a third of its force (1.3.1)
    F.counter = F.clock <= (F.counterBy ?? -Infinity);
    F.pulled = F.guardHeld && !F.counter;
    F.st = F.heavy ? 'heavyUp' : 'windup';
    F.t = (F.heavy ? HEAVY_S : action === 'kick' ? KICK_S : JAB_S) * (F.counter ? COUNTER.windUp : 1); // 1.3.1: the blow reaches him this long after it starts
    F.stam -= WIND[action]; // 1.3.1: "every action costs wind"
    tl('hit_start', { actor: 'player', action, weapon: t.armed ? t.weapon : 'fists' });
    // CS-00, CS-03: whether he gets his hands up in time is his own choice, by his skill, made as he sees the blow start
    // and shown before it lands; nothing is rolled when it meets him. A low kick goes under raised hands, and a counter
    // is too quick for them.
    const seen = F.on && F.rung >= LAD.strikeRung && struckAhead(F.foes.filter((f) => f.st === 'guard').map((f) => f.P)),
      sf = seen && F.foes.find((f) => f.P === seen);
    if (sf && action !== 'kick' && !F.counter && !(BODY.armOut(seen, 'L', G.t) && BODY.armOut(seen, 'R', G.t)) && chance(F.heavy ? LAD.guardStopsHeavyChance : LAD.guardStopsLightChance)) {
      sf.covers = true;
      sf.t = Math.max(sf.t, F.t + STEP_SECONDS);
      seen.fight = { mode: 'block' };
    }
    soundLater('blow_whoosh', 0); // 5.5.6: the whoosh from the blow's start, made in the step the blow starts moving in
    tl('stamina', { actor: 'player', value: F.stam });
    if (F.stam < WIND.emptied) tl('stamina_empty', { actor: 'player' }); // too tired to swing counts as empty
  } else if (kind === 'dodge') {
    tl('input', { actor: 'player', action: 'dodge' });
    if (F.cool > 0 || F.hold || (F.st !== 'idle' && F.st !== 'block')) return;
    // 1.3.2: the guard and a direction slips a blow: a short step that way (back with no direction)
    const a = t.ang + ({ left: -Math.PI / 2, right: Math.PI / 2, forward: 0 }[dir] ?? Math.PI), // a bearing runs clockwise
      bx = t.x + Math.sin(a) * SLIP_M,
      bz = t.z + Math.cos(a) * SLIP_M;
    if (!solidAt(bx, bz)) {
      t.x = bx;
      t.z = bz;
    }
    F.st = 'dodge';
    F.t = SLIP_S;
    tl('dodge_start', { actor: 'player' });
    tl('invuln_start', { actor: 'player' });
    soundLater('blow_whoosh', 0); // the slip heard, in its first step: the air of the blow he slips (a fight row, 5.5.6)
    F.cool = LAD.dodgeCoolDownRealSeconds;
  }
}
// The man F would take hold of from behind (CS-13): unaware, within 1 m, in front of Frank and with no wall between.
export function behindMan() {
  const t = G.tom;
  if (t.inCar || F.hold || F.on || (F.st !== 'idle' && F.st !== 'block')) return null;
  let best = null,
    bd = Infinity;
  for (const P of G.named.concat(G.crowd)) {
    if (P.gone || P.dead || P.down || P.inCar || P.space !== t.space) continue;
    const d = hyp(P.x, P.z, t.x, t.z);
    if (d > BEHIND_REACH_M || d >= bd) continue;
    if (Math.abs(angDiff(t.ang, Math.atan2(P.x - t.x, P.z - t.z))) > LAD.targetWithinFacingRadians) continue;
    if (!unaware(P) || wallBetween(t, P)) continue;
    best = P;
    bd = d;
  }
  return best;
}
// The man F would take by the collar from the front (CS-08): the one Frank is fronting up to or fighting, within 1 m of
// arm's reach, in front of him and with no wall between.
const ARM_M = BEHIND_REACH_M + LAD.foeBodyRadiusMetres; // a metre, to his body
function frontMan(reach = ARM_M) {
  const t = G.tom;
  if (t.inCar || F.hold || !F.on || (F.st !== 'idle' && F.st !== 'block' && F.st !== 'reach')) return null;
  let best = null,
    bd = Infinity;
  for (const P of F.rung < LAD.strikeRung ? [F.T] : F.foes.filter((f) => f.st !== 'down' && f.st !== 'flee').map((f) => f.P)) {
    const d = hyp(P.x, P.z, t.x, t.z);
    if (P.down || P.space !== t.space || d > reach || d >= bd) continue;
    if (Math.abs(angDiff(t.ang, Math.atan2(P.x - t.x, P.z - t.z))) > LAD.tomHitsWithinFacingRadians || wallBetween(t, P)) continue;
    best = P;
    bd = d;
  }
  return best;
}
// B4 (verb:grab, CS-08, CS-13): F within reach of an unaware man from behind takes hold of him; from the hold, F and a
// direction chokes him; F alone lets go. In a front-up or a fight F takes the man in front by the collar, and F with a
// direction shoves him off (forward), throws him down (back), goes for his weapon arm (left, his right hand) or pins him
// to a wall behind him (right). Anywhere else F fronts up, as before (returns false).
export function takeHold(dir) {
  const t = G.tom;
  if (t.inCar) return false;
  const h = F.hold;
  if (h && h.front) {
    tl('input', { actor: 'player', action: 'grab' });
    if (!dir) letGo();
    else fromHold(h, dir);
    return true;
  }
  if (h) {
    tl('input', { actor: 'player', action: dir && !h.choke ? 'choke' : 'grab' });
    if (dir && !h.choke) {
      h.choke = true;
      h.steps = 0;
      h.outSteps = Math.round(CHOKE_S[sizeOf(h.P)] / STEP_SECONDS); // CS-13 revision 1: out by his build, never at once
    } else if (!dir) letGo();
    return true;
  }
  const front = F.st === 'reach' ? null : frontMan(F.rung >= LAD.strikeRung ? CLOSE.from : ARM_M);
  if (front) {
    tl('input', { actor: 'player', action: 'grab' });
    if (soft(front)) return true; // not with his hands (climb says so)
    F.stam -= WIND.grab;
    if (hyp(front.x, front.z, G.tom.x, G.tom.z) <= ARM_M) collar(front);
    else {
      // in blows he reaches in for him, closing as he does with a blow (1.3.3), and may come up short
      F.st = 'reach';
      F.t = GRAB_S;
    }
    return true;
  }
  const best = behindMan();
  if (!best) return false;
  tl('input', { actor: 'player', action: 'grab' });
  F.hold = { P: best, choke: false, steps: 0, out: false, koT: null };
  best.held = true;
  best.hold = true;
  best.moving = false;
  best.route = null;
  if (F.st === 'block') F.st = 'idle';
  act('shove', { target: best.anon ? undefined : best.id, name: best.def.name, noiseR: LAD.threatNoiseCarriesMetres }); // laid hands on (rung 4)
  return true;
}
// his hand at a man's collar: held, or slipped
function collar(front) {
  const f = F.foes.find((x) => x.P === front);
  // CS-08: a grab works unless the man slips it: hands up, facing him, neither winded nor hurt, and not caught swinging
  if (f && f.st === 'guard' && !loosened(front, f)) {
    F.st = 'recover';
    F.t = LAD.lightMissRecoverRealSeconds;
    return;
  }
  F.hold = { P: front, front: true, left: breaksIn(front), pinned: false, loose: loosened(front, f) };
  front.held = true;
  front.moving = false;
  front.fight = { mode: 'held' };
  if (f) f.st = 'held';
  if (F.st !== 'idle') F.st = 'idle';
  // CS-35: a hand on his collar is the shove's rung (rung 4), the talk going on with him held
  if (F.rung < LAD.shoveRung) F.rung = LAD.shoveRung;
  act('shove', { target: front.anon ? undefined : front.id, name: front.def.name, noiseR: LAD.threatNoiseCarriesMetres });
  ladderUI();
}
// CS-08 revision 1: his grip and his moment: winded, hurt, his arm hurt, or caught just as he swings
const loosened = (P, f) =>
  windOf(P) < num('fight.disarm_wind_below') || (P.hurt || 0) >= num('fight.disarm_hurt_from') || BODY.armOut(P, 'R', G.t) || (!!f && (f.st === 'windup' || f.st === 'strike' || f.st === 'stagger'));
// CS-08: every hold has a way out: a fresh man breaks loose in about 1 s, an emptied or beaten one in 3
const breaksIn = (P) => HOLD_S.fresh + (HOLD_S.emptied - HOLD_S.fresh) * clamp(1 - Math.min(windOf(P), 1 - (P.hurt || 0)), 0, 1);
const wallBehind = (P) => {
  const a = Math.atan2(P.x - G.tom.x, P.z - G.tom.z);
  return [LAD.blowKnocksBackMetres, LAD.wallBehindWithinMetres].some((m) => solidAt(P.x + Math.sin(a) * m, P.z + Math.cos(a) * m));
};
// What Frank does with the man he holds by the collar (CS-08)
function fromHold(h, dir) {
  const P = h.P,
    t = G.tom,
    a = Math.atan2(P.x - t.x, P.z - t.z);
  if (dir === 'left') {
    // the weapon arm: what he holds comes free by the grip and the moment, and lies on the ground for anyone to take
    if (!P.weapon) return; // nothing in it: he keeps hold of the arm
    if (h.loose || loosened(P, null)) dropWeapon(P);
    else {
      const f = F.foes.find((x) => x.P === P);
      if (f) f.wind = Math.max(0, (f.wind ?? 1) - num('fight.disarm_struggle_his_wind'));
      F.stam = Math.max(0, F.stam - num('fight.disarm_struggle_own_wind'));
    }
    return;
  }
  if (dir === 'right' && wallBehind(P)) {
    h.pinned = true; // pinned to the wall: about 2 s a press
    h.left = HOLD_S.pin;
    return;
  }
  const wall = dir !== 'back' && wallBehind(P);
  letGo();
  tl('hit_contact', { actor: 'player', target: who(P), action: dir === 'back' ? 'throw' : 'shove', weapon: 'fists' });
  playRow(wall ? 'hit_heavy' : 'hit_light');
  soundLater('pain_cry', PAIN_AFTER_S);
  if (dir === 'back') {
    // thrown down past Frank's hip: on the ground, by the rule's own time
    const b = harm(P, { act: 'throw', weapon: 'fists', zone: 'torso', side: 'L', wind: F.stam, hisWind: windOf(P) });
    return manDown(P, b);
  }
  // shoved off: a step back, or into the wall behind him, which is what hurts (CS-07, force 2.0)
  const nx = P.x + Math.sin(a) * LAD.shovePushesMetres,
    nz = P.z + Math.cos(a) * LAD.shovePushesMetres;
  if (!wall && !solidAt(nx, nz)) {
    P.x = nx;
    P.z = nz;
  }
  const f = F.foes.find((x) => x.P === P);
  if (wall) {
    const b = harm(P, { act: 'surface', weapon: 'fists', zone: 'torso', side: 'R', wind: F.stam, hisWind: windOf(P) });
    tl('fall_hazard', { actor: who(P), surface: 'wall' });
    sub('Into the wall.', '', 'over', LAD.wallLineRealSeconds);
    if (G.hooks.shake) G.hooks.shake(LAD.wallSlamShake);
    if (b.down || b.beaten) return manDown(P, b);
  }
  if (f) reels(f, { part: 'torso', side: 'L' }, wall ? SURFACE_OUT_S : LAD.lightStaggerRealSeconds, wall);
}
// CS-08: a man pinned to a wall can be talked to ("a pin opens live talk", verb:grab): the use key opens the same talk as
// anywhere (player.js talkTo). The town stands still while they talk, as it does in every talk, so when it closes he is
// still held for what was left of the press.
export const pinnedMan = () => (F.hold && F.hold.front && F.hold.pinned && !F.hold.P.down ? F.hold.P : null);
// CS-31, CS-08: what a hand can no longer hold falls, a real thing on the ground that anyone may pick up. Frank's weapon
// is in his hand only when it is out.
function dropWeapon(P) {
  const w = P.weapon;
  if (!w || (P === G.tom && !P.armed)) return;
  P.weapon = null;
  if (P === G.tom) {
    P.armed = false;
    F.wProp = null;
    if (F.rung === LAD.weaponOutRung) F.rung = LAD.strikeRung;
  }
  layDown(P, { hand: w });
  tl('weapon_break', { actor: P === G.tom ? 'player' : who(P), weapon: w });
}
// and so does what Frank carries (the holdall, his suitcase, a box): it lies there until he takes it up again. The
// envelope is under his coat, in no hand.
function dropCarried() {
  const t = G.tom;
  if (!t.carry || t.carry === 'envelope') return;
  layDown(t, { carry: t.carry });
  t.carry = null;
}
const DROPPED = 'dropped';
const onGround = (d) => PROPS.push({ t: DROPPED, x: d.x, z: d.z, r: 0, hand: d.hand, carry: d.carry, space: d.space });
// it falls by his weapon hand, a body's half width to his right (a bearing runs clockwise), or at his feet if a wall is there
function layDown(P, what) {
  const a = (P.ang || 0) + Math.PI / 2,
    x = P.x + Math.sin(a) * LAD.foeBodyRadiusMetres,
    z = P.z + Math.cos(a) * LAD.foeBodyRadiusMetres,
    clear = !solidAt(x, z, WALL_RAD_M),
    d = Object.assign({ x: clear ? x : P.x, z: clear ? z : P.z, space: G.tom.space }, what);
  F.dropped.push(d); // drawn from here (render/sync.js)
  onGround(d);
}
function pickUpDropped() {
  for (let i = PROPS.length - 1; i >= 0; i--) if (PROPS[i].t === DROPPED) PROPS.splice(i, 1);
}
function holdStep(dt) {
  const h = F.hold;
  if (h && h.front) {
    // held by the collar from the front, at arm's length: he works loose, and comes back at Frank if it had come to blows
    const t = G.tom,
      d = hyp(h.P.x, h.P.z, t.x, t.z),
      m = Math.min(d - HOLD_S.stands, CLOSE.speed * dt);
    S.tomAnim.mode = 'hold';
    if (m > 0 && !solidAt(t.x + ((h.P.x - t.x) / d) * m, t.z + ((h.P.z - t.z) / d) * m)) {
      t.x += ((h.P.x - t.x) / d) * m;
      t.z += ((h.P.z - t.z) / d) * m;
    }
    if ((h.left -= dt) <= 0 || h.P.down || hyp(h.P.x, h.P.z, G.tom.x, G.tom.z) > LAD.tomReachMetres) letGo();
    return;
  }
  if (!h || !h.choke || h.out) return;
  h.steps++;
  if (h.steps >= h.outSteps) {
    h.out = true;
    h.koT = F.clock;
    h.P.down = true;
    h.P.out = true;
    tl('ko', { actor: who(h.P), cause: 'choke' });
    playRow('body_fall');
  }
}
function letGo() {
  const h = F.hold;
  if (!h) return;
  const P = h.P;
  P.held = false;
  if (h.front) {
    const f = F.foes.find((x) => x.P === P);
    P.fight = f && !P.down ? { mode: 'guard' } : null;
    if (f && f.st === 'held') {
      f.st = 'guard';
      f.t = rnd(LAD.foeGuardAfterStaggerRealSecondsAtLeast, LAD.foeGuardAfterStaggerRealSecondsAtMost);
    }
    F.hold = null;
    S.tomAnim.mode = F.rung < LAD.strikeRung ? 'square' : 'guard';
    return;
  }
  if (h.out) P.upAt = h.koT + RELEASED_OUT_S; // CS-13: released at once he is out 10 to 60 s
  else P.hold = false;
  F.hold = null;
  F.st = 'idle';
}
// men put down here (from behind, by the choke) get up on the fight's clock (fight.down_to_standing_s)
function downStep() {
  for (const P of G.named.concat(G.crowd)) {
    if (P.upAt == null || !P.down || P.dead) continue;
    if (!P.rising && F.clock >= P.upAt) {
      P.rising = F.clock + GETUP_S;
      tl('getup_start', { actor: who(P) });
    } else if (P.rising && F.clock >= P.rising) {
      P.rising = 0;
      P.down = false;
      P.out = false;
      P.upAt = null;
      tl('getup', { actor: who(P) });
      const f = F.on && F.foes.find((x) => x.P === P);
      if (f) {
        // up again and still in it (CS-04), a little slower to swing
        f.st = 'guard';
        f.t = rnd(LAD.foeGuardAfterStaggerRealSecondsAtLeast, LAD.foeGuardAfterStaggerRealSecondsAtMost);
        P.fight = { mode: 'guard' };
        if (gives(f)) runsOff(f);
      } else if (P.sore) goesHomeSore(P);
    }
  }
}
// the guard is held (verb:guard): it comes up as soon as his hands are free and stays while held
function guardStep() {
  if (F.guardHeld && F.st === 'idle' && !F.hold) {
    F.st = 'block';
    tl('guard_up', { actor: 'player' });
  } else if (!F.guardHeld && F.st === 'block') F.st = 'idle';
}
// B4f (Finish 6): fronting up, his hands and feet are his own as they are in blows: the guard held shows, a slip is
// stepped through to its end, and with the guard let go he stands as his rung has him
const RUNG_STANCE = ['stand', 'stare', 'square', 'point', 'square'];
function frontBody(dt) {
  F.cool -= dt;
  if (F.st === 'dodge' && (F.t -= dt) <= 0) {
    tl('dodge_end', { actor: 'player' });
    tl('invuln_end', { actor: 'player' });
    F.st = 'idle';
  }
  guardStep();
  if (F.hold || F.animT > 0) return;
  if (F.st === 'block') S.tomAnim.mode = 'block';
  else if (S.tomAnim.mode === 'block') S.tomAnim.mode = RUNG_STANCE[F.rung];
}
// B4f (Finish 6): what a fight's controls do now, each on the control the verb book gives it, for the prompts on screen
export function fightPrompts() {
  const p = (row, id) => ({ k: '', row, t: promptText('prompt_tpl.fight_' + id) });
  if (F.hold) return [p('key.grab', 'let_go'), p('key.fight_heavy', 'knee')];
  if (F.rung < LAD.strikeRung)
    return [p('key.strike', 'rung_' + Math.max(2, F.rung + 1)), p('key.fight_heavy', 'first'), p('key.fight_guard', 'guard'), p('key.fight_slip', 'slip'), p('key.grab', 'collar'), p('key.fight_back_off', 'away')];
  const out = [p('key.strike', 'strike'), p('key.fight_heavy', 'heavy'), p('key.fight_guard', 'guard'), p('key.fight_slip', 'slip'), p('key.grab', 'grab'), p('key.fight_back_off', 'break_off')];
  if (G.tom.weapon && !G.tom.armed) out.push(p('key.weapon_draw', 'draw'));
  return out;
}
// The man a blow of Frank's reaches (1.3.3): in reach, in front of him and with no wall between. One standing comes
// before one on the ground; a man who is down is struck only when nobody standing is there to be (RT2-11).
function struckAhead(among, reach = LAD.tomReachMetres) {
  const t = G.tom;
  let best = null,
    bd = Infinity,
    down = null,
    dd = Infinity;
  for (const P of among || G.named.concat(G.crowd)) {
    if (P.gone || P.dead || P.inCar || P.space !== t.space) continue;
    const d = hyp(P.x, P.z, t.x, t.z);
    if (d > reach || d >= (P.down ? dd : bd)) continue;
    if (Math.abs(angDiff(t.ang, Math.atan2(P.x - t.x, P.z - t.z))) > LAD.tomHitsWithinFacingRadians) continue;
    if (wallBetween(t, P)) continue;
    if (P.down) {
      down = P;
      dd = d;
    } else {
      best = P;
      bd = d;
    }
  }
  return best || down;
}
// 1.3.3: in the wind-up Frank slides in to about 1 m of the man he faces, from at most 2.0 m, never through a wall
function closesIn(dt, among) {
  const t = G.tom,
    P = struckAhead(among, CLOSE.from);
  if (!P || soft(P)) return;
  const d = hyp(P.x, P.z, t.x, t.z),
    m = Math.min(d - CLOSE.to, CLOSE.speed * dt);
  if (m <= 0) return;
  const nx = t.x + ((P.x - t.x) / d) * m,
    nz = t.z + ((P.z - t.z) / d) * m;
  if (!solidAt(nx, nz)) {
    t.x = nx;
    t.z = nz;
  }
}
const hitStopS = () => (G.tom.armed && F.act !== 'kick' ? HS_SWING : F.act === 'jab' ? HS_JAB : HS_HEAVY); // 1.3.1: the hit-stop by the blow, a swing of a thing in his hand its own
// a blow's contact: the record, the impact and the pain cry after it (5.5.6)
function contactSounds(action, actor, target) {
  const armed = actor === 'player' && G.tom.armed && action !== 'kick';
  tl('hit_contact', { actor, target, action, weapon: armed ? G.tom.weapon : 'fists' });
  playRow(armed ? 'hit_weapon' : action === 'jab' ? 'hit_light' : 'hit_heavy');
  soundLater('pain_cry', PAIN_AFTER_S);
  // 1.3.1: the camera comes in a little on the contact, about 0.8 s, inside the fight's wider view (player.js stepCamera)
  if (!(F.closeIn > 0)) tl('close_in_start', { actor: 'camera' });
  F.closeIn = CLOSE_IN_S;
}
// Frank's blow on a man, by the body rule: what struck (his act and what is in his hand), at the height he held, with the
// breath he has, on the side it meets
function frankStrikes(P, more) {
  const t = G.tom,
    fist = F.act === 'jab' ? 'L' : 'R';
  return harm(
    P,
    Object.assign(
      {
        act: F.act === 'kick' && P.down ? 'boot' : F.act,
        weapon: t.armed && F.act !== 'kick' ? t.weapon : 'fists',
        zone: F.aim,
        side: F.aim === 'arm' ? 'R' : sideStruck(P, t, fist), // his weapon arm is his right
        wind: F.stam,
        hisWind: windOf(P),
        counter: F.counter,
        pulled: F.pulled,
        armHurt: F.act !== 'kick' && BODY.armOut(t, fist, G.t),
        onGround: !!P.down,
      },
      more,
    ),
  );
}
// Down he goes (CS-04, CS-05): on the ground 2 to 5 s and up again, unless he is out, or beaten
function manDown(P, b) {
  const f = F.foes.find((x) => x.P === P);
  P.down = true;
  P.rising = 0;
  P.moving = false;
  P.out = !!b.out;
  tl(b.out ? 'ko' : 'knockdown', b.out ? { actor: who(P), cause: 'blow' } : { actor: who(P) });
  playRow('body_fall'); // 5.5.6: every fall heard
  P.upAt = b.out ? F.clock + b.outS : b.beaten ? null : F.clock + b.downS;
  if (!f) {
    if (P.upAt == null) P.downT = G.t + LAD.downForGameMinutes;
    return;
  }
  f.st = 'down';
  P.fight = null;
  if (P.upAt != null && !b.out) return;
  sub(b.out ? "He's out." : "He's down.", '', 'over', 2);
  for (const g of F.foes)
    if (g !== f && g.st !== 'down' && g.st !== 'flee' && (g.P.def.nerve ?? LAD.nerveAssumed) < LAD.othersFleeBelowNerve && chance(LAD.othersFleeChance)) runsOff(g);
}
// RT2-11 (light): a blow at a man on the ground lands by the same rule, one level of harm at a time, the boot its own
// force. There is no finishing choice in stage 1 and nothing here can kill.
function hitOnGround(P) {
  F.stop = hitStopS();
  contactSounds(F.act, 'player', who(P));
  tl('hitstop_start', { actor: 'player' });
  const b = frankStrikes(P);
  F.rec = F.heavy ? LAD.heavyHitRecoverRealSeconds : LAD.lightHitRecoverRealSeconds;
  if (b.out && !P.out) manDown(P, b);
  else if (P.upAt != null && !P.out) {
    P.rising = 0;
    P.upAt = b.beaten && F.on ? null : F.clock + BODY.downFor(P);
  }
  act('strike', { target: P.anon ? undefined : P.id, name: P.def.name, noiseR: LAD.strikeNoiseCarriesMetres, down: true });
  if (P.mind) P.mind.fear = clamp(P.mind.fear + LAD.fearAddedPerBlow, 0, 1);
}
function missed() {
  F.rec = F.heavy ? LAD.heavyMissRecoverRealSeconds : LAD.lightMissRecoverRealSeconds;
  F.open = F.rec; // a miss leaves you open
  tl('miss', { actor: 'player' });
}
// Frank's blow reaches its end with no fight on: a miss, a man on the ground, a man floored from behind, or a man struck
// who answers by his own temper (the town's rule, startFight)
function landFree() {
  F.st = 'strike';
  F.t = LAD.strikeRealSeconds;
  const P = struckAhead();
  if (!P) return missed();
  if (soft(P)) {
    missed();
    sub('No. Not ' + (P.def.sex === 'f' ? 'her' : 'him') + '. Not with your hands.', '', 'over', LAD.grabLineRealSeconds);
    return;
  }
  if (P.down) return hitOnGround(P);
  if (unaware(P)) {
    // CS-13 revision 1: a fist from behind floors an unaware man, never puts him out (1.3.7: fists never kill alone); a
    // weapon he did not see puts him out
    F.stop = hitStopS();
    contactSounds(F.act, 'player', who(P));
    tl('hitstop_start', { actor: 'player' });
    const b = frankStrikes(P, { unseen: true, takedown: true });
    act('strike', { target: P.anon ? undefined : P.id, name: P.def.name, noiseR: LAD.strikeNoiseCarriesMetres });
    F.rec = F.heavy ? LAD.heavyHitRecoverRealSeconds : LAD.lightHitRecoverRealSeconds;
    if (b.down || b.out) return manDown(P, b);
  }
  // a blow at a man is the ladder's strike rung however it came (1.3.4): the fight is on
  const already = !!(P.body && unaware(P));
  F.on = true;
  F.T = P;
  F.rung = LAD.strikeRung;
  F.foes = [];
  F.struck = already;
  F.usedW = false;
  F.demand = null;
  F.settled = false;
  F.proxy = false;
  F.face = 0;
  F.menace0 = menaceTo(P);
  P.hold = true;
  P.route = null;
  P.moving = false;
  meet(P);
  G.stats.fights++;
  startFight(P, true);
  const f = F.foes.find((x) => x.P === P);
  if (f && !already) resolveBlow(f, true);
  ladderUI();
}
// Frank's blow meets the man: stopped on his guard (a block, which lands on his forearm) or landing (1.3.1, 1.3.2)
function resolveBlow(near, hit) {
  const t = G.tom;
  if (F.hold && F.hold.front) letGo(); // the knee lands and his hands come off
  // stopped only by hands he had raised to it, seen before it lands (input above; CS-00)
  const covered = hit && near.st === 'guard' && near.covers;
  if (near) near.covers = false;
  if (hit && !covered) {
    F.stop = hitStopS();
    contactSounds(F.act, 'player', who(near.P));
    tl('hitstop_start', { actor: 'player' });
    takesBlow(near, frankStrikes(near.P));
    F.rec = F.heavy ? LAD.heavyHitRecoverRealSeconds : LAD.lightHitRecoverRealSeconds;
    if (t.armed && F.act !== 'kick' && BREAKS[t.weapon]) {
      // the blows are counted on the thing itself, so a chair carried from one fight to the next keeps its count
      const w = F.wProp && F.wProp.hand === t.weapon ? F.wProp : F;
      w.wHits = (w.wHits || 0) + 1;
      if (w.wHits >= BREAKS[t.weapon]) breakWeapon();
    }
  } else if (hit) {
    F.rec = F.heavy ? LAD.heavyMissRecoverRealSeconds : LAD.lightMissRecoverRealSeconds;
    F.open = F.rec;
    const b = frankStrikes(near.P, { letsThrough: LAD.blockLetsThroughShare });
    tl('block', { actor: 'player', target: who(near.P) }); // the man's guard stopped Frank's blow
    playRow('hit_light'); // the block heard: his fist meets Frank's on the guard
    near.P.fight = { mode: 'guard' };
    blowDeeds(near.P);
    if (b.broke) armGone(near.P, b);
  } else missed();
}
// Frank on the ground (CS-04, CS-05): down 2 to 5 s, or out, then up; he never dies
function groundStep(dt) {
  S.tomAnim.mode = F.st;
  F.t -= dt;
  if (F.t > 0) return;
  if (F.st === 'down') {
    F.st = 'rise';
    F.t = GETUP_S;
    tl('getup_start', { actor: 'player' });
  } else {
    F.st = 'idle';
    tl('getup', { actor: 'player' });
    guardStep();
  }
}
// Frank's own body when no fight is on: the blow, the slip and the guard (CS-01: no fight mode)
function freeStep(dt) {
  staminaStep(dt);
  F.cool -= dt;
  if (F.st === 'down' || F.st === 'rise') return groundStep(dt);
  guardStep();
  S.tomAnim.kick = F.act === 'kick';
  if (F.st === 'windup' || F.st === 'heavyUp') {
    S.tomAnim.mode = F.heavy ? 'heavy' : 'windup';
    closesIn(dt);
    F.t -= dt;
    if (F.t <= 0) {
      landFree();
      if (F.on) return;
    }
  } else if (F.st === 'strike') {
    F.t -= dt;
    if (F.t <= 0) {
      F.st = 'recover';
      F.t = F.rec;
    }
  } else if (F.st === 'recover' || F.st === 'dodge' || F.st === 'stagger') {
    F.t -= dt;
    if (F.t <= 0) {
      tl(F.st === 'recover' ? 'recovery_end' : F.st === 'dodge' ? 'dodge_end' : 'stagger_end', { actor: 'player' });
      if (F.st === 'dodge') tl('invuln_end', { actor: 'player' });
      F.st = 'idle';
      guardStep();
    }
  }
  S.tomAnim.mode = F.st === 'strike' ? 'strike' : F.st === 'block' ? 'block' : F.st === 'windup' ? 'windup' : F.st === 'heavyUp' ? 'heavy' : F.hold ? 'hold' : G.tom.sit ? S.tomAnim.mode : 'stand';
}
// round 4: snatch up whatever is to hand mid-fight (G): it takes a moment, and he is open while he does it
export function grab() {
  if (!F.on || F.rung < LAD.strikeRung) return false;
  if (F.st !== 'idle' && F.st !== 'block') return false;
  const t = G.tom;
  let best = null,
    bd = Infinity;
  for (const p of PROPS) {
    if (!p.hand || p.broken || p.hand === (t.armed ? t.weapon : null)) continue;
    const d = hyp(t.x, t.z, p.x, p.z) - p.r;
    if (d < PICK_UP_M && d < bd) {
      bd = d;
      best = p;
    }
  }
  if (!best) {
    sub('Nothing to hand here.', '', 'over', LAD.grabLineRealSeconds);
    return false;
  }
  if (!canHold()) return false; // with both arms out of use he takes nothing up (CS-31)
  F.st = 'grab';
  F.t = LAD.grabRealSeconds;
  F.grabbing = best;
  tl('input', { actor: 'player', action: 'grab' });
  tl('grab_start', { actor: 'player', weapon: best.hand });
  return true;
}
function breakWeapon() {
  const t = G.tom,
    w = t.weapon;
  if (F.wProp && SINGLE[F.wProp.hand]) F.wProp.broken = true; // a skip or a scrap heap has more where that came from
  F.wProp = null;
  t.weapon = null;
  t.armed = false;
  F.rung = LAD.strikeRung;
  F.wHits = 0;
  tl('weapon_break', { actor: 'player', weapon: w });
  sub(BROKEN[w] || 'It breaks.', '', 'over', LAD.grabLineRealSeconds);
  if (G.hooks.sfx) G.hooks.sfx('thud');
  ladderUI();
}
export function block(on) {
  if (G.tom.inCar) return;
  if (on && !F.guardHeld) {
    tl('input', { actor: 'player', action: 'block' });
    F.guardAt = F.clock;
  }
  F.guardHeld = !!on;
  guardStep();
}
// A struck man reels by the side he was hit (5.2.2): what the drawing shows is where the blow met him
function reels(f, b, seconds, heavy) {
  f.st = 'stagger';
  f.t = seconds;
  f.P.fight = { mode: 'stagger', reel: { part: b.part, side: b.side, heavy: !!heavy } };
  tl('stagger_start', { actor: who(f.P), severity: heavy ? 'heavy' : 'light' });
}
// 1.3.2: a blocked heavy blow staggers Frank a little: a short step back, shown in him, his guard still up and his hands
// his own
function jolted(from, b) {
  const t = G.tom,
    d = hyp(from.x, from.z, t.x, t.z) || 1,
    nx = t.x + ((t.x - from.x) / d) * JOLT.m,
    nz = t.z + ((t.z - from.z) / d) * JOLT.m;
  if (!solidAt(nx, nz)) {
    t.x = nx;
    t.z = nz;
  }
  F.jolt = JOLT.s;
  S.tomAnim.reel = { part: b.part, side: b.side, heavy: false };
}
// CS-31: an arm out of use drops what that hand holds: the right, or the left if the right was gone already (handFor)
function armGone(P, b) {
  if (b.part !== 'armR' && !(b.part === 'armL' && BODY.armOut(P, 'R', G.t))) return;
  dropWeapon(P);
  if (P === G.tom) dropCarried();
}
// He is out of it: a man who can run runs; one whose leg is gone, or with no hand to raise, gives in where he stands
const gives = (f) => BODY.legOut(f.P, G.t) || (BODY.armOut(f.P, 'L', G.t) && BODY.armOut(f.P, 'R', G.t));
function runsOff(f) {
  const P = f.P;
  f.st = 'flee';
  if (!BODY.legOut(P, G.t)) return flee(P);
  P.fight = null;
  P.moving = false;
  mood(P, 'cower');
}
// The rungs a blow of Frank's writes, each once a fight (1.3.4): the strike (rung 5) and, with a thing in his hand, the
// weapon used (rung 7). Rung 5 is a blow that lands (his ladder, combat-design.md: "Lands a committed blow"), and one
// stopped on a man's guard lands too, on his forearms (1.3.1 revision 1, CS-02, CS-05), in sight of the same people: so
// both write it. A blow that meets nobody lands nowhere and writes nothing (B-269).
function blowDeeds(P) {
  const t = G.tom;
  if (!F.struck) {
    F.struck = true;
    act('strike', {
      target: P.anon ? undefined : P.id,
      name: P.def.name,
      noiseR: LAD.strikeNoiseCarriesMetres,
    });
  }
  if (t.armed && F.act !== 'kick' && !F.usedW) {
    F.usedW = true;
    act('weapon_used', { target: P.id, weapon: t.weapon, noiseR: LAD.weaponUsedNoiseCarriesMetres });
  }
}
// What Frank's blow, b by the body rule, does to a man in the fight
function takesBlow(f, b) {
  const P = f.P,
    t = G.tom,
    heavy = F.act !== 'jab';
  // knocked back: into a wall if one is close behind him, and a heavy blow puts him into it (CS-07, force 2.0)
  const kx = P.x - t.x,
    kz = P.z - t.z,
    kl = Math.hypot(kx, kz) || 1,
    wall = wallBehind(P);
  if (wall && heavy && !b.down) {
    const w = harm(P, { act: 'surface', weapon: 'fists', zone: 'torso', side: b.side === 'L' ? 'R' : 'L', wind: F.stam, hisWind: windOf(P) });
    b.beaten = w.beaten;
    if (w.down) Object.assign(b, { down: true, downS: w.downS });
  }
  f.wind = Math.max(0, (f.wind ?? 1) - WIND.force * b.force);
  if (heavy || wall || f.st !== 'windup')
    reels(f, b, wall ? LAD.wallSlamStaggerRealSeconds : heavy ? LAD.heavyStaggerRealSeconds : LAD.lightStaggerRealSeconds, heavy || wall); // a light one does not stop a man already swinging
  if (wall) {
    tl('fall_hazard', { actor: who(P), surface: 'wall' });
    sub('Into the wall.', '', 'over', LAD.wallLineRealSeconds);
    if (G.hooks.sfx) G.hooks.sfx('thud');
    if (G.hooks.shake) G.hooks.shake(LAD.wallSlamShake);
  } else if (heavy && G.hooks.shake) G.hooks.shake(LAD.hitShakeHeavy);
  blowDeeds(P);
  P.mind.fear = clamp(P.mind.fear + LAD.fearAddedPerBlow, 0, 1);
  P.mind.regard = clamp(P.mind.regard - LAD.regardLostPerBlow, -1, 1);
  if (G.hooks.blood && (t.armed || heavy)) G.hooks.blood(P.x, P.z);
  const nx = P.x + (kx / kl) * LAD.blowKnocksBackMetres,
    nz = P.z + (kz / kl) * LAD.blowKnocksBackMetres;
  if (!solidAt(nx, nz)) {
    P.x = nx;
    P.z = nz;
  }
  if (b.broke) armGone(P, b);
  if (b.down || b.out || b.beaten) return manDown(P, b);
  if (!f.hitOnce) {
    f.hitOnce = 1;
    if ((P.def.nerve ?? LAD.nerveAssumed) < LAD.fleesWhenHitBelowNerve && chance(LAD.fleesWhenHitChance)) {
      runsOff(f);
      sub('All right! All right!', tomName(P));
      return;
    }
  }
  if (gives(f)) runsOff(f);
}
// A man put down by somebody at Tom's side: down like any other, never counted as Tom's own blow.
function sideDown(f, b) {
  manDown(f.P, b);
}
// RT2-11, light in stage 1: there is no finishing choice (its 2 s hold and second ask are stage 2's), so a strike held at
// a man who is down is the heavy blow it is anywhere (hitOnGround), and nothing in the fight kills (7.1).
export const finishOpen = () => false;
export function step(dt) {
  const t = G.tom;
  F.clock += dt; // B4: the record's clock runs every logic step, fight or none (one zero point a scene)
  soundsDue();
  if (F.closeIn > 0 && (F.closeIn -= dt) <= 0) tl('close_in_end', { actor: 'camera' });
  if (F.stop > 0) {
    // hit-stop: both men held on the blow
    F.stop -= dt;
    if (F.stop <= 0) tl('hitstop_end', { actor: 'player' });
    return;
  }
  holdStep(dt);
  downStep();
  if (!F.on) {
    freeStep(dt);
    return;
  }
  for (const P of G.named.concat(G.crowd))
    if (P.reactT) {
      P.reactT -= dt;
      if (P.reactT <= 0) {
        P.reactT = 0;
        P.react = null;
      }
    }
  const T = F.T,
    dT = hyp(T.x, T.z, t.x, t.z);
  attackEnds();
  if (F.rung < LAD.strikeRung) {
    if (F.animT > 0) {
      F.animT -= dt;
      if (F.animT <= 0 && !F.hold) S.tomAnim.mode = 'square';
    }
    frontBody(dt);
    if (dT > LAD.ladderEndsBeyondMetres || T.gone) end();
    return;
  }
  staminaStep(dt);
  F.cool -= dt;
  F.open = Math.max(0, F.open - dt);
  const live = F.foes.filter((f) => f.st !== 'down' && f.st !== 'flee');
  // face the nearest standing foe
  let near = null,
    nd = 1e9;
  for (const f of live) {
    const d = hyp(f.P.x, f.P.z, t.x, t.z);
    if (d < nd) {
      nd = d;
      near = f;
    }
  }
  const onFeet = F.st !== 'down' && F.st !== 'rise';
  if (near && nd < LAD.turnsToFoeWithinMetres && F.st !== 'dodge' && onFeet)
    t.ang += clamp(
      angDiff(t.ang, Math.atan2(near.P.x - t.x, near.P.z - t.z)),
      -LAD.tomTurnsRadiansPerRealSecond * dt,
      LAD.tomTurnsRadiansPerRealSecond * dt,
    );
  // Tom's swing
  guardStep();
  if (F.st === 'windup' || F.st === 'heavyUp') {
    S.tomAnim.mode = F.heavy ? 'heavy' : 'windup';
    closesIn(dt, F.foes.filter((f) => f.st !== 'flee').map((f) => f.P));
    F.t -= dt;
    if (F.t <= 0) {
      F.st = 'strike';
      F.t = LAD.strikeRealSeconds;
      S.tomAnim.mode = 'strike';
      // 1.3.3: the man he faces is the man hit, nobody through a wall; with nobody standing before him, a man on the
      // ground there (RT2-11), and never one gone still while another still stands (X-28)
      const P = struckAhead(live.map((f) => f.P)) || struckAhead(F.foes.filter((f) => f.st === 'down' && (!live.length || !BODY.goneStill(f.P))).map((f) => f.P)),
        f = P && F.foes.find((x) => x.P === P);
      if (P && P.down) hitOnGround(P);
      else resolveBlow(f, !!f);
    }
  } else if (F.st === 'grab') {
    S.tomAnim.mode = 'guard';
    F.t -= dt;
    if (F.t <= 0) {
      const p = F.grabbing;
      F.grabbing = null;
      F.st = 'idle';
      if (p) {
        if (t.weapon && t.weapon !== p.hand) {
          sub('He lets the ' + t.weapon + ' fall.', '', 'over', LAD.grabLineRealSeconds);
          layDown(t, { hand: t.weapon });
        }
        p.wHits = 0;
        takenUp(p);
        t.weapon = p.hand;
        t.armed = false;
        F.wProp = p;
        F.wHits = 0;
        tl('grab_end', { actor: 'player', weapon: p.hand });
        drawWeapon();
        sub('A ' + p.hand + ', snatched up.', '', 'over', LAD.grabLineRealSeconds);
      }
    }
  } else if (F.st === 'strike') {
    F.t -= dt;
    if (F.t <= 0) {
      F.st = 'recover';
      F.t = F.rec;
      S.tomAnim.mode = 'guard';
    }
  } else if (F.st === 'recover' || F.st === 'dodge' || F.st === 'stagger') {
    F.t -= dt;
    if (F.st === 'stagger') S.tomAnim.mode = 'stagger';
    if (F.t <= 0) {
      tl(F.st === 'recover' ? 'recovery_end' : F.st === 'dodge' ? 'dodge_end' : 'stagger_end', { actor: 'player' });
      if (F.st === 'dodge') tl('invuln_end', { actor: 'player' });
      F.st = 'idle';
      S.tomAnim.mode = 'guard';
      guardStep();
    }
  } else if (F.st === 'reach') {
    S.tomAnim.mode = 'hold';
    closesIn(dt, live.map((f) => f.P));
    F.t -= dt;
    const P = frontMan();
    if (P) collar(P);
    else if (F.t <= 0) {
      F.st = 'recover';
      F.t = LAD.lightMissRecoverRealSeconds;
    }
  } else if (!onFeet) groundStep(dt);
  else if (F.st === 'block') S.tomAnim.mode = (F.jolt = Math.max(0, (F.jolt || 0) - dt)) > 0 ? 'stagger' : 'block';
  else S.tomAnim.mode = F.hold ? 'hold' : 'guard';
  S.tomAnim.kick = F.act === 'kick' || !!F.knee;
  // them
  let k = 0,
    out = 0; // Frank put out by a blow: for how long
  for (const f of live) {
    const P = f.P;
    if (f.st === 'flee' || f.st === 'down' || !P.fight) continue;
    // the one-shot (A16, part 1.7.4): a man at Tom's side takes the second man; that man fights him, not Tom
    if (G.hooks.sideFight && G.hooks.sideFight(f, live, dt, sideDown)) continue;
    const d = hyp(P.x, P.z, t.x, t.z),
      a = Math.atan2(t.x - P.x, t.z - P.z);
    P.ang += clamp(
      angDiff(P.ang, a),
      -LAD.foeTurnsRadiansPerRealSecond * dt,
      LAD.foeTurnsRadiansPerRealSecond * dt,
    );
    f.t -= dt;
    k++;
    if (f.st === 'held') continue; // in Frank's hand (CS-08)
    if (f.covers && F.st !== 'windup' && F.st !== 'heavyUp') {
      // the blow he raised his hands to never came
      f.covers = false;
      if (P.fight.mode === 'block') P.fight.mode = 'guard';
    }
    if (!MID_BLOW.has(f.st)) f.wind = breathes(f.wind ?? 1, dt, f.covers); // his breath back, by the same rule
    if (f.st === 'stagger') {
      if (f.t <= 0) {
        tl('stagger_end', { actor: who(P) });
        f.st = 'guard';
        f.t = rnd(LAD.foeGuardAfterStaggerRealSecondsAtLeast, LAD.foeGuardAfterStaggerRealSecondsAtMost);
        P.fight.mode = 'guard';
        if (
          (P.hurt || 0) > LAD.foeFleesAboveHurt &&
          (P.def.nerve ?? LAD.nerveAssumed) < LAD.foeFleesWhenHurtBelowNerve &&
          chance(LAD.foeFleesWhenHurtChance)
        )
          runsOff(f);
      }
      continue;
    }
    if (d > LAD.foeClosesBeyondMetres) {
      const sp = LAD.foeClosesMetresPerRealSecond * dt,
        off = k * LAD.foesSpreadRadians - LAD.foesSpreadRadians,
        tx = t.x + Math.sin(a + Math.PI + off) * LAD.foeStandsOffMetres,
        tz = t.z + Math.cos(a + Math.PI + off) * LAD.foeStandsOffMetres,
        l = Math.hypot(tx - P.x, tz - P.z) || 1;
      const ux = (tx - P.x) / l,
        uz = (tz - P.z) / l;
      for (const [vx, vz] of [
        [ux, uz],
        [ux * 0.5 - uz * 0.87, uz * 0.5 + ux * 0.87],
        [ux * 0.5 + uz * 0.87, uz * 0.5 - ux * 0.87],
        [-uz, ux],
        [uz, -ux],
      ]) {
        const nx = P.x + vx * sp,
          nz = P.z + vz * sp;
        if (!solidAt(nx, nz, LAD.foeBodyRadiusMetres)) {
          P.x = nx;
          P.z = nz;
          break;
        }
      }
      P.moving = true;
      P.v = LAD.foeClosesMetresPerRealSecond;
      if (f.st !== 'guard') {
        f.st = 'guard';
        P.fight.mode = 'guard';
      }
      continue;
    }
    P.moving = false;
    if (f.st === 'guard' && f.t <= 0 && !onFeet) {
      f.t = LAD.swingStartsApartRealSecondsAtLeast; // he waits for a man on the ground to get up
      continue;
    }
    if (f.st === 'stoop') {
      // CS-08: he has stooped for a thing on the ground, open while he does; it is his if nobody has had it first
      if (f.t > 0) continue;
      const q = PROPS.find((p) => p.t === DROPPED && p.hand && p.x === f.thing.x && p.z === f.thing.z);
      if (q) {
        takenUp(q);
        P.weapon = q.hand;
        tl('grab_end', { actor: who(P), weapon: q.hand });
      }
      f.thing = null;
      f.st = 'guard';
      f.t = rnd(LAD.foeGuardAfterStaggerRealSecondsAtLeast, LAD.foeGuardAfterStaggerRealSecondsAtMost);
      P.fight.mode = 'guard';
      continue;
    }
    if (f.st === 'guard' && f.t <= 0) {
      const q = !P.weapon && handFor(P) && F.dropped.find((p) => p.hand && p.space === P.space && hyp(p.x, p.z, P.x, P.z) < PICK_UP_M);
      if (q) {
        f.st = 'stoop';
        f.t = LAD.grabRealSeconds;
        f.thing = { x: q.x, z: q.z };
        P.fight = { mode: 'mend' }; // bent down to it, his hands off his guard
        tl('grab_start', { actor: who(P), weapon: q.hand });
        continue;
      }
      // attack tickets: at most two men swinging at once, their swings started a beat apart
      const swinging = live.filter((g) => g.st === 'windup' || g.st === 'strike').length;
      if (swinging >= LAD.attackersAtOnceAtMost || F.clock - F.lastFoeStart < LAD.swingStartsApartRealSecondsAtLeast) {
        f.t = LAD.swingStartsApartRealSecondsAtLeast - Math.max(0, F.clock - F.lastFoeStart) + dt;
        continue;
      }
      F.lastFoeStart = F.clock;
      f.st = 'windup';
      f.heavy = chance(LAD.foeHeavyChance) && !BODY.armOut(P, 'R', G.t); // CS-31: no heavy blow with that arm out of use
      f.low = !chance(HIS_HIGH); // CS-05: his line, high to the head or low to the body, shown as he winds up
      f.wind = Math.max(0, (f.wind ?? 1) - (f.heavy ? WIND.heavy : WIND.jab));
      f.t = (f.heavy ? LAD.foeHeavyWindUpRealSeconds : LAD.foeLightWindUpRealSeconds) * (G.settings.slowFights ? SLOWER : 1); // the slower-fights assist
      P.fight = { mode: f.heavy ? 'heavy' : 'windup', low: f.low };
      tl('attack_start', { actor: who(P) });
      f.att = true;
      tl('hit_start', { actor: who(P), action: f.heavy ? 'heavy' : 'jab', weapon: P.weapon || 'fists' });
      tl('telegraph_start', { actor: who(P), action: f.heavy ? 'heavy' : 'jab' });
      playRow('blow_whoosh'); // 5.5.6: the whoosh from his blow's start
      playRow('attack_shout'); // 5.5.6: his shout, at least 0.40 s before his blow lands (the wind-up's length)
      tl('sound', { actor: who(P), kind: 'shout' });
      if (f.heavy && chance(LAD.foeShoutsBeforeHeavyChance)) bubble(P, pick(SHOUT), LAD.shoutShowsRealSeconds);
    } // a readable wind-up, and with a heavy one often a shout
    else if (f.st === 'windup' && f.t <= 0) {
      f.st = 'strike';
      f.t = LAD.foeStrikeRealSeconds;
      P.fight.mode = 'strike';
      const reaches = d < LAD.foeReachMetres && onFeet && !wallBetween(P, t); // 1.3.3: nor is Frank hit through a wall
      if (reaches && F.st === 'dodge') F.counterBy = F.clock + COUNTER.within; // slipped: the opening for a counter (1.3.2)
      if (reaches && F.st !== 'dodge') {
        const facing = Math.abs(angDiff(t.ang, Math.atan2(P.x - t.x, P.z - t.z))) < LAD.blockWorksWithinFacingRadians,
          guarded = F.st === 'block' && facing,
          share = t.weapon === 'dustbin lid' && t.armed ? LAD.lidBlockLetsThroughShare : LAD.blockLetsThroughShare,
          fist = f.heavy ? 'R' : 'L',
          // the same rule as every man's (CS-05); on his guard the blow lands on his forearm
          b = harm(t, {
            act: f.heavy ? 'heavy' : 'jab',
            weapon: P.weapon || 'fists',
            zone: f.low ? 'torso' : 'head',
            side: sideStruck(t, P, fist),
            wind: f.wind,
            hisWind: F.stam,
            armHurt: BODY.armOut(P, fist, G.t),
            letsThrough: guarded ? share : null,
          });
        tl(guarded ? 'block' : 'hit_contact', { actor: who(P), target: 'player', action: f.heavy ? 'heavy' : 'jab' });
        if (guarded) {
          // 1.3.2: his wind drains by the weight of the blow, but not if he raised his guard in the last 0.15 s before it
          if (F.clock - (F.guardAt ?? -Infinity) > GUARD_FREE_S) F.stam = Math.max(0, F.stam - (WIND.blocked * b.force) / share);
          if (f.heavy) jolted(P, b);
          F.counterBy = F.clock + COUNTER.within;
          playRow('hit_light'); // the block heard: his fist on the guard
        } else {
          F.stam = Math.max(0, F.stam - WIND.force * b.force);
          S.tomAnim.reel = { part: b.part, side: b.side, heavy: f.heavy };
          playRow(f.heavy ? 'hit_heavy' : 'hit_light');
          soundLater('pain_cry', PAIN_AFTER_S);
          if (G.hooks.shake) G.hooks.shake(0.25);
          if (b.down || b.out) {
            // floored: a blow of his own that had started ends there
            if (F.st === 'windup' || F.st === 'heavyUp') tl('miss', { actor: 'player' });
            if (F.hold) letGo();
            tl(b.out ? 'ko' : 'knockdown', b.out ? { actor: 'player', cause: 'blow' } : { actor: 'player' });
            playRow('body_fall');
            F.st = 'down';
            F.t = b.downS;
            out = b.outS;
          } else if (!(F.heavy && (F.st === 'heavyUp' || F.st === 'strike'))) {
            // 1.3.1: the committed heavy cannot be cancelled, by his own guard or by a blow taken
            F.st = 'stagger';
            F.t = LAD.tomStaggerRealSeconds;
          }
        }
        if (b.broke) armGone(t, b);
        t.noiseP = LAD.beingHitNoiseCarriesMetres;
        if (out || b.beaten || F.st === 'down') break;
      }
    } else if (f.st === 'strike' && f.t <= 0) {
      f.st = 'guard';
      f.t =
        rnd(LAD.foeGuardAfterSwingRealSecondsAtLeast, LAD.foeGuardAfterSwingRealSecondsAtMost) +
        (live.length > 1 ? LAD.foeWaitsAddedWhenSeveralRealSeconds : 0);
      P.fight.mode = 'guard';
    }
  }
  if (t.hurt >= 1 || out) {
    if (!G.lab) act('beaten', { noiseR: LAD.beatenNoiseCarriesMetres }); // the ring's beating is no deed of the town's, and it has no street to name
    const foes = F.foes.map((f) => f.P);
    end(true);
    if (G.lab) {
      // in the Fight ring nothing counts in the town: he comes round where he lies, inside the minute (1.3.9)
      F.st = 'down';
      F.t = Math.min(out || BODY.downFor(t), num('fight.in_control_after_beating_s') - GETUP_S);
      S.tomAnim.mode = 'down';
      t.hurt = Math.min(t.hurt, LAD.hurtAfterGettingUp);
    } else if (G.hooks.beaten) G.hooks.beaten(foes);
    return;
  }
  // a man knocked down who will get up is still in it; one out, beaten or gone is not
  const upAgain = F.foes.some((f) => f.st === 'down' && f.P.upAt != null && !f.P.out);
  if (!live.length && !upAgain) {
    const any = F.foes.some((f) => f.st === 'down');
    if (F.demand && !F.settled && F.struck && G.hooks.yielded) {
      F.settled = true;
      if (!F.T.down) {
        F.T.mind.fear = clamp(F.T.mind.fear + LAD.yieldFearAddedAtBlows, 0, 1);
        F.T.react = 'cower';
        F.T.reactT = LAD.cowerShowsRealSeconds;
      }
      G.hooks.yielded(F.T, F.demand, LAD.strikeRung);
    }
    ladderUI(any && t.armed);
    if (!any || nd > LAD.armedStandoffWithinMetres || !t.armed) {
      F.endT = (F.endT || 0) + dt;
      if (F.endT > (any && t.armed ? LAD.armedStandoffEndsAfterRealSeconds : LAD.fightEndsAfterRealSeconds))
        end();
    }
  } else {
    // walked away from it: from whoever still stands, or with nobody standing from the man who is getting up
    const left = live.length ? nd : Math.min(...F.foes.filter((f) => f.st === 'down').map((f) => hyp(f.P.x, f.P.z, t.x, t.z)));
    if (left > LAD.walkedAwayBeyondMetres) end(true);
  }
}
export function end(hostile) {
  for (const f of F.foes) {
    const P = f.P;
    P.fight = null;
    P.hold = false;
    P.moving = false;
    if (P.held) P.held = false;
    if (P.down && !P.dead) {
      // one who will come round or get up by the fight's own clock does; one beaten lies there till his time
      if (P.upAt == null) P.downT = G.t + LAD.downForGameMinutes;
      else P.sore = true;
    } else if (!P.dead) {
      P.mind.fear = clamp(P.mind.fear + LAD.fearAddedAfterFight, 0, 1);
      if (!hostile || f.st === 'flee') {
        P.goalKey = '';
      }
    }
  }
  if (F.T && !F.T.down) {
    F.T.hold = false;
    F.T.goalKey = '';
  }
  for (const f of F.foes) if (f.att) f.st = 'over';
  attackEnds();
  for (const P of F.watch)
    if (P.react === P.watchReact) {
      P.react = null;
      P.reactT = 0;
    }
  F.watch = [];
  F.stop = 0;
  F.on = false;
  F.proxy = false;
  F.foes = [];
  F.rung = 0;
  F.endT = 0;
  F.st = 'idle';
  F.hold = null;
  F.grabbing = null;
  if (!G.tom.weapon || !F.wProp || F.wProp.hand !== G.tom.weapon) F.wProp = null; // still carried: keep it for the next fight
  G.tom.armed = false;
  S.tomAnim.mode = 'stand';
  show('ladder', false);
  if (G.hooks.fightOver) G.hooks.fightOver();
}
function goesHomeSore(P) {
  P.sore = false;
  P.hurry = BODY.legOut(P, G.t) ? 1 : LAD.hurryAfterGettingUpTimes;
  P.override = {
    where: P.def.sched ? 'home' : 'off',
    act: 'sleep',
    until: G.t + LAD.goesHomeAfterBeatingGameMinutes,
  };
  P.goalKey = '';
}
// People put down get up after a while and go home sore.
export function recover() {
  for (const P of G.named.concat(G.crowd)) {
    if (P.down && !P.dead && P.downT && G.t > P.downT) {
      P.down = false;
      P.downT = 0;
      P.hurt = Math.min(P.hurt, LAD.hurtAfterGettingUp); // what has mended mends in every part alike (src/body.js)
      goesHomeSore(P);
    }
    if (P.hurt > 0 && !P.down) P.hurt = Math.max(0, P.hurt - LAD.foeHurtHealsPerTick);
  }
}
// ---------- the fight in the save (L5, 8.11.3; an optional field of a version 5 save, B-256) ----------
// Saved whole, fight or none: the fight's clock runs with no fight on (a man floored from behind gets up by it), and so
// do Frank's breath and a blow of his in the air. With it go the sounds due, the man the prompt holds, Frank's stance
// and the wear on the street's things. The guard's button is his hand on the mouse now, as the move keys are: it is
// neither saved nor put back, and the next step takes his guard up or down by it.
const thingMark = (v) => (PROPS.includes(v) ? [v.t, v.x, v.z] : undefined),
  thingOf = ([t, x, z]) => PROPS.find((p) => p.t === t && p.x === x && p.z === z);
export function fightState() {
  const f = Object.assign({}, F);
  delete f.guardHeld;
  const worn = PROPS.filter((p) => p.broken || p.wHits).map((p) => ({ p, broken: !!p.broken, wHits: p.wHits || 0 }));
  return packFight({ f, due: DUE, held: HELD, stance: S.tomAnim.mode, worn }, thingMark);
}
// Puts the fight back as the save held it, once the people are the loaded ones (saved null: a new week, or a save that
// holds none): whatever fight ran on the world before is dropped, not ended, for ending it is an act on the world.
export function restoreFight(saved) {
  pickUpDropped();
  for (const d of (saved && saved.f && saved.f.dropped) || []) onGround(d);
  const people = new Map([...G.named, ...G.crowd].map((P) => [P.id, P])),
    got = saved ? unpackFight(saved, (id) => people.get(id), thingOf) : {},
    guardHeld = !!F.guardHeld;
  for (const k of Object.keys(F)) delete F[k];
  Object.assign(F, freshFight(), got.f, { guardHeld });
  F.foes = F.foes.filter((f) => f.P);
  F.watch = F.watch.filter((P) => P);
  if (F.hold && !F.hold.P) F.hold = null;
  if (F.on && !F.T) {
    // the man is no longer in the town's cast: there is no fight to go on with
    for (const f of F.foes) Object.assign(f.P, { fight: null, hold: false });
    Object.assign(F, { on: false, rung: 0, foes: [], st: 'idle' });
  }
  DUE.splice(0, DUE.length, ...(got.due || []));
  Object.assign(HELD, freshHeld(), got.held);
  for (const p of PROPS) if (p.broken || p.wHits) Object.assign(p, { broken: false, wHits: 0 });
  for (const w of got.worn || []) if (w.p) Object.assign(w.p, { broken: w.broken, wHits: w.wHits });
  if (!F.on) G.tom.armed = false; // a weapon is out only in a fight
  S.tomAnim.mode = got.stance || 'stand';
  if (F.on) ladderUI(finishOpen());
  else show('ladder', false);
}
let ladderFinish = false;
onDevice(() => {
  if (F.on) ladderUI(ladderFinish);
});
function ladderUI(canFinish) {
  ladderFinish = !!canFinish;
  const el = $('ladder');
  show('ladder', true);
  const t = G.tom;
  el.innerHTML =
    `<div class="h">${F.rung >= LAD.strikeRung ? 'IT HAS COME TO BLOWS' : 'FRONTING UP'}: ${tomName(F.T)}</div>` +
    RUNGS.slice(1)
      .map(
        (r, i) =>
          `<div class="r ${i + 1 === F.rung ? 'on' : i + 1 < F.rung ? 'done' : ''}">${i + 1}. ${r}${i === 5 ? (t.weapon ? ' (' + t.weapon + ')' : ' (none carried)') : ''}</div>`,
      )
      .join('') +
    // B3b: the controls are named from the one table (src/controls.js), for the device in hand
    `<div class="k">${
      F.rung < LAD.strikeRung
        ? fillHTML('{key.strike} step up. {key.fight_back_off} walk away.')
        : fillHTML(
            '{key.strike} hit, hold for a heavy one. {key.fight_heavy} heavy. {key.fight_guard} held: block. {key.fight_slip} step back. {key.grab} grab what is to hand. {key.fight_back_off} break off.' +
              (t.weapon && !t.armed ? ' {key.weapon_draw} weapon out.' : ''),
          ) + (canFinish ? '<br><b>' + fillHTML('{key.fight_finish} held: use it on a man who is down. This cannot be undone.') + '</b>' : '')
    }</div>`;
}
