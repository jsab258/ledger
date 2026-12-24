// LEDGER, the whole game: the system "law". The police as a pressure he can read and answer, never the end of the
// game (DESIGN 8; A12, A13, A36, A37; parts 2.6.1 to 2.6.10, 2.5.4). The real town code decides who goes to the
// police over the week's damage, DS Ellis's mornings and the arrest for it; the prototype's own rule still decides
// statements about violence (the gap is in ONE-SHOT-SIM-DIFFERENCES.md). This file adds what the design adds
// around them: the nightly beat and its challenge with three answers, the hours each offence costs, DS Ellis's
// four stages each with its sign, the office searched with notice, traffic stops, bought men, an officer at the
// spot after a reported deed, and a street on edge. The rules are pieces/law.js.
import { register, X, write, tell, hourNow, dayNow, here, P_, emit, on, tomXZ, freshLine, inView } from './core.js';
import { G } from '../state.js';
import { hyp, quid } from '../util.js';
import { act, logLine } from '../events.js';
import { pay } from '../money.js';
import { choose, scene, say, sub, after } from './out.js';
import { goToPoint, gameMinPerSec } from '../routines.js';
import { HIDING } from '../clock.js';
import { freeSpot } from '../map.js';
import { KINDS } from '../kinds.js';
import { sense, tomTarget, tomNotices, attached } from '../seeing.js';
import { meansToReport } from './people.js';
import { RULES } from '../rules.js';
import { PIECE as LAW } from './pieces/law.js';
import { PIECE as FOLK } from './pieces/folk.js';
import { PIECE as EYES } from './pieces/eyes.js';
import { carried, drop, stored } from './crime.js';
import { heldAsUnexplained } from './econ.js';
import { wantedFor, takenNow, offenceOf, graver } from './wanted.js';
import { sign } from './ledgerx.js';
import { num } from './data.js';
// numbers from data/tune.json (A3: numbers only in data files, each with its src)
const N_ANG = num('code.law.ang');
const N_BEAT_HEARD_WITHIN_METRES = num('code.law.beat_heard_within_metres');
const N_CAR_CHASE = num('code.law.car_chase');
const N_CHALLENGED_T = num('code.law.challenged_t');
const N_D_1P25 = num('code.law.d_1p25');
const N_D_3 = num('code.law.d_3');
const N_GAME_MINUTES_PER_DAY = num('clock.game_minutes_per_day');
const N_GAME_MINUTES_PER_HOUR = num('clock.game_minutes_per_hour');
const N_HOUR_NOW_17 = num('code.law.hour_now_17');
const N_HOUR_NOW_9 = num('code.law.hour_now_9');
const N_HURT = num('code.law.hurt');
const N_HYP = num('code.law.hyp');
const N_IN_VIEW_ARG_1_30 = num('code.law.in_view_arg_1_30');
const N_IN_VIEW_ARG_1_9 = num('code.law.in_view_arg_1_9');
const N_LENGTH_4000 = num('code.law.length_4000');
const N_LENGTH_60 = num('code.law.length_60');
const N_MAX_ARG_0 = num('code.law.max_arg_0');
const N_MAX_ARG_1 = num('code.law.max_arg_1');
const N_METRES_40 = num('code.law.metres_40');
const N_METRES_99 = num('code.law.metres_99');
const N_OWED = num('code.law.owed');
const N_REGARD = num('code.law.regard');
const N_SFX_SHOUT_ARG_1 = num('code.law.sfx_shout_arg_1');
const N_SPLICE_ARG_1 = num('code.law.splice_arg_1');
const N_STAGE = num('code.law.stage');
const N_STEP_T = num('code.law.step_t');
const N_STOPPED_T = num('code.law.stopped_t');
const N_SUB_THE_CONSTABLE_ARG_3 = num('code.law.sub_the_constable_arg_3');
const N_T = num('code.law.t');
const N_TELL_ARG_2 = num('code.law.tell_arg_2');
const N_UNSEEN = num('code.law.unseen');

const T = RULES.game.law;
const L = LAW.fns;
const F = FOLK.fns;
const S = { heard: 0, asking: false };
const night = (h = hourNow()) => h >= T.beatFromHour || h < T.beatUntilHour;

// ---- what an arrest costs (2.6.3, 2.6.4): hours by the offence, a caution or a charge, never the game ----
function custody(a, ran, E) {
  const x = X('law'),
    offence = offenceOf(a, E);
  // once DS Ellis has joined the street crimes to the fire (Act II's beat), nothing of his is small: no caution, and longer
  const c = L.custody(offence, { ownedUp: (a.owned && !x.oneCase) || (!ran && offence === 'damage' && !x.charges.length && !x.oneCase), first: !x.charges.length && !x.cautions && !x.oneCase, woreCoat: G.tom.coat });
  const hours = c.gameHours + (ran ? RULES.police.heldGameHoursAddedIfHeRan : 0) + (x.oneCase ? T.oneCaseAddsGameHours : 0);
  if (c.ends === 'cautioned') x.cautions++;
  else {
    x.charges.push({ offence, t: Math.round(G.t), e: E ? E.id : null });
    ellisEvent('charge');
  }
  for (const id of [E && E.id, ...(a.also || [])]) if (id) x.takenFor[id] = 1;
  // one table for every police search (2.6.2): what his known means do not explain is held against a receipt
  const cash = heldAsUnexplained();
  if (cash) write(`They kept ${quid(cash)} I could not account for, against a receipt.`, { how: 'Did it', kind: 'money' });
  emit('law.arrested', { offence, hours, ends: c.ends });
  return { hours, ends: c.ends === 'cautioned' ? 'A caution, and the door.' : c.ends === 'charged, bail' ? 'Charged, and bailed to come back.' : 'Charged. It is written down now, and it stays written.' };
}
// ---- DS Ellis's four stages (2.6.5): no stage skipped unseen, each with its sign ----
export function ellisEvent(what) {
  const x = X('law'),
    before = x.ellis.stage;
  x.ellis = L.ellis(x.ellis, { what }, G.t);
  if (x.ellis.stage !== before) logLine(`DS Ellis: ${T.stages[x.ellis.stage]} (${what})`, 'police');
  return x.ellis;
}
function ellisSigns() {
  const x = X('law'),
    f = x.ellis,
    t = G.tom;
  if (f.signShown) {
    if (f.owed && f.owed > f.stage) ellisEvent(f.owed === N_OWED ? 'witnessed killing' : f.owed === 2 ? 'body' : 'talk'); // the next step, now its sign was seen
    return;
  }
  if (G.paused || t.inCar) return;
  let shown = null;
  if (f.stage === 1) {
    // her name in the street's talk: somebody near him says it
    const P = G.named.find((Q) => here(Q, T.signHeardWithinMetres) && !Q.def.police && Q.mind.regard > -N_REGARD);
    if (P) {
      tell('"That detective has been asking about you. Ellis, her name is."', P.def.name);
      shown = 'DS Ellis has been asking the street about him. ' + P.def.name + ' said so.';
    }
  } else if (f.stage === 2 && t.space === 'mickeys') {
    tell('"Mr Nowak? DS Ellis would like a word, when it suits. And she will want to see round the office. Tomorrow."', 'PC Ibbotson');
    x.search.noticeT = G.t; // the sign the evening before any search (ER-SEARCHED-01)
    shown = 'An officer at the office door: DS Ellis is investigating, and the office is to be looked at tomorrow.';
  } else if (f.stage === N_STAGE && t.space === 'street') {
    tell('A police car at the kerb on Quay Street, the window down. "A man of about thirty, dark coat, from the cab office."', '');
    shown = 'A police car on Quay Street, and his description said aloud. They are looking for him.';
  }
  if (shown) {
    x.ellis = L.ellis(x.ellis, { what: 'sign shown' }, G.t);
    sign(f.stage === N_STAGE ? 'police' : 'ellis', shown);
  }
}
// ---- the nightly beat (2.6.1) and the challenge with three answers (2.6.2, A13) ----
// what is heard and said on the beat: a line of five words or more is used once a week (core.js freshLine)
const BEAT_HEARD = [
  'Measured footsteps on the wet. The constable is on his beat.',
  'A torch swings at the far end of the street. The beat constable.',
  'Boots, slow and even, a street away. The constable is about.',
  'A cough, and the scrape of a boot on the kerb. The constable, on his round.',
];
const BEAT_STOPS = [
  '"You there. Stand still a minute. What have you got on you?"',
  '"Hold on, sir. A moment of your time. Turn your pockets out for me."',
  '"Stop there, please. I will have a look at what you are carrying."',
  '"Late to be out, sir. Stand where you are and show me your hands."',
];
const BEAT_LETS_GO = [
  'Right. On your way, then. It is late to be about.',
  'Nothing on you. Get yourself home, sir.',
  'That will do. Mind how you go tonight.',
  'Very good, sir. I will know you again.',
];
function beatStep(dt) {
  const P = P_('pc'),
    t = G.tom,
    x = X('law'),
    st = G.story;
  const busy = (st.job && st.job.watch && st.job.watch.st !== 'over') || (st.arrest && st.arrest.st) || X('law').chase || x.spot;
  const visits = L.onEdge(x.deeds, 'Quay Street', G.t).beatVisitsTimes;
  const on_ = night() && !busy && !P.dead; // the one-shot: he walks Quay Street and the quay all night (on a street on edge he turns sooner: beatVisitsTimes)
  void visits;
  if (!on_) {
    // his round is over: he goes in (until 24 December 2026 the walk's own hold was left on, and he stood out all day)
    if (x.out && !busy && !S.asking && !P.dead) {
      Object.assign(P, { override: { where: 'off', act: 'idle' }, goalKey: '', hold: false, route: null });
      x.out = 0;
    }
    return void (x.beat = null);
  }
  if (!X('law').beat) {
    X('law').beat = { leg: 0, warned: false };
    x.out = 1;
    // he comes on at the top of his beat; a constable already out on the street walks from where he stands
    if (P.gone || P.space !== 'street') Object.assign(P, { x: T.beatEnds[0][0], z: T.beatEnds[0][1] });
    Object.assign(P, { override: null, gone: false, space: 'street', awake: true, route: null, hold: false });
    goToPoint(P, T.beatEnds[1][0], T.beatEnds[1][1], T.beatWalkMetresPerSecond);
  }
  const wg = x.watched.find((w) => w.untilT > G.t),
    ends = wg ? [T.beatEnds[0], [wg.x, wg.z]] : T.beatEnds; // on a watched night his round turns at the watched ground
  const to = ends[1 - X('law').beat.leg];
  if (hyp(P.x, P.z, to[0], to[1]) < 2 || !P.route) {
    X('law').beat.leg = hyp(P.x, P.z, to[0], to[1]) < 2 ? 1 - X('law').beat.leg : X('law').beat.leg;
    const nx = ends[1 - X('law').beat.leg];
    goToPoint(P, nx[0], nx[1], T.beatWalkMetresPerSecond);
  }
  if (t.space !== 'street' || t.inCar || G.paused || HIDING.depth) return; // nobody is stopped while his time is passed for him
  const d = hyp(P.x, P.z, t.x, t.z);
  // he is heard or seen before he can challenge (ER-POL-02)
  if (d < T.beatHeardWithinMetres && !X('law').beat.warned) {
    X('law').beat.warned = true;
    S.heard = G.played;
    tell(freshLine(BEAT_HEARD, 'The constable. His beat.'), '');
  }
  if (d > T.beatHeardWithinMetres * N_BEAT_HEARD_WITHIN_METRES) X('law').beat.warned = false;
  // his boots on the setts: in the mix at their distance, before he is near enough to challenge (2.6.1)
  S.stepT = (S.stepT || 0) - dt;
  if (d < T.beatHeardWithinMetres && P.moving && S.stepT <= 0) {
    S.stepT = N_STEP_T;
    if (G.hooks.heard) G.hooks.heard('steps', Math.max(N_MAX_ARG_0, N_MAX_ARG_1 * (1 - d / T.beatHeardWithinMetres)), 'the constable');
  }
  if (G.t - x.challengedT < T.challengeAgainAfterGameMinutes || G.played - S.heard < T.announcesBeforeChallengeRealSeconds) return;
  const s = sense(P, tomTarget());
  if (!s.see || d > T.challengeWithinMetres) return;
  const items = carried();
  const book = onHisBook().cause;
  const cause = { reported: book === 'named' || book === 'victim' || book === 'strong', carryingAtNight: !!t.carry || items.some((i) => i.unlawful) || items.length >= 2, running: t.run, bloodied: bloodied(), trespassing: false, weaponShown: !!t.armed };
  const c = L.challenge(cause);
  if (!c.challenges) return;
  x.challengedT = G.t;
  challenge(P, cause, items);
}
// WHAT HE HAS TO GO ON (pieces/folk.js cause): the strongest of the reported deeds still open on his book. He never says
// who told him. A deed Frank was taken for already is closed.
const bloodied = () => !!(G.x.crime && G.x.crime.bloody) || G.tom.hurt > N_HURT;
function onHisBook() {
  const x = X('law');
  let best = { cause: 'none', e: null };
  for (const r of x.reports) {
    if (x.takenFor[r.e]) continue;
    const cause = F.cause({ victim: r.victim, named: r.named, described: r.described, foundOnly: r.foundOnly, cut: bloodied() });
    if (CAUSES.indexOf(cause) > CAUSES.indexOf(best.cause)) best = { cause, e: r.e };
  }
  return best;
}
const CAUSES = ['none', 'weak', 'strong', 'named', 'victim'];
const ANSWERS = {
  pockets: 'Turn them out.',
  deny: 'I have been indoors.',
  blame: 'It was somebody else you want.',
  truth: 'It was me.',
  pay: 'A note, folded small.',
  refuse: 'No.',
  run: 'Run.',
};
// One stop, start to end: his question, one answer, what he does with it (pieces/folk.js officer), and once more when he
// asks for the pockets or the hand. The first answer of a man with nothing against him sends him home.
async function challenge(P, cause, items) {
  if (S.asking) return; // one stop at a time
  S.asking = true;
  try {
    await stopHim(P, cause, items);
  } finally {
    P.hold = false;
    S.asking = false;
  }
}
async function stopHim(P, cause, items) {
  const x = X('law'),
    t = G.tom;
  P.route = null;
  P.hold = true;
  P.ang = Math.atan2(t.x - P.x, t.z - P.z);
  // he calls out first, always: heard and shown before anything is put to him
  sub(cause.backAtTheSpot ? '"You. Stop there."' : '"You, there. Hold on a minute."', 'The constable', 'face', N_SUB_THE_CONSTABLE_ARG_3);
  if (G.hooks.sfx) G.hooks.sfx('shout', N_SFX_SHOUT_ARG_1);
  await new Promise((res) => after(T.callsOutBeforeHeActsRealSeconds, res));
  const book = onHisBook(),
    // what he sees for himself counts with what he was told: a weapon in the hand, blood on it, a thing that is not his
    his = CAUSES.indexOf(book.cause) >= CAUSES.indexOf('strong') || !(cause.weaponShown || cause.bloodied || items.some((i) => i.unlawful)) ? book.cause : 'strong';
  let asked = false,
    line = cause.backAtTheSpot ? '"Back for another look, are we? Stand there. What have you got on you?"' : his === 'named' || his === 'victim' ? '"I have been hoping to run into you. Where have you been tonight?"' : freshLine(BEAT_STOPS, '"You again. Pockets, please."');
  for (;;) {
    const can = asked ? ['pockets', 'refuse', 'run'] : ['pockets', 'run', 'deny'].concat(book.e ? ['blame', 'truth'] : [], G.money.clean + G.money.dirty >= T.noteToAConstablePence ? ['pay'] : []);
    const act_ = can[await scene(() => choose('pc', line, can.map((k) => ANSWERS[k])))],
      r = F.officer({ cause: his, act: act_, watchOn: items.some((i) => i.unlawful), cut: bloodied(), warned: x.warned, asked });
    x.challenges.push({ answer: act_, result: act_ === 'run' ? 'a chase' : r.does, writes: r.writes, t: Math.round(G.t) });
    if (act_ === 'run') {
      X('law').chase = { seconds: 0, unseen: 0, pause: T.constableStartsAfterRealSeconds }; // he was standing with his notebook out: Tom has the first step
      act('ran_police', { noiseR: RULES.police.runningNoiseMetres });
      if (G.hooks.happened) G.hooks.happened('ran'); // whoever could see him just then saw him run (game/back.js)
      tell('"Oi! Stop!" A whistle behind him.', 'PC Ibbotson');
      break;
    }
    if (!asked && (r.does === 'pockets' || r.does === 'hand')) {
      asked = true;
      line = r.does === 'hand' ? '"And what have you done to your hand? No, show me. And the pockets."' : '"Then you will not mind turning your pockets out for me."';
      continue;
    }
    if (r.does === 'takes') await takeHim(book, r, items);
    else if (r.does === 'warns') {
      x.warned = 1; // a note to an honest man is a crime he saw, and he says so once (2.6.8)
      act('bribe_try', { told: ['pc'], silent: true });
      await scene(() => say('pc', 'Put that away. I did not see it. If I see it again you are coming with me.'));
      write('Offered the constable money. He told me to put it away, once.', { how: 'Did it', kind: 'note' });
    } else if (r.does === 'notes') {
      await scene(() => say('pc', 'As you like. I will write that down, sir: ' + r.writes + '.'));
      write('The constable has it in his book: ' + r.writes + '.', { how: 'Did it', kind: 'note' });
      ellisEvent('talk');
    } else {
      act(act_ === 'pockets' ? 'searched_by' : 'talked_round', act_ === 'pockets' ? { told: ['pc'] } : { silent: true, told: ['pc'] });
      await scene(() => say('pc', act_ === 'pockets' ? freshLine(BEAT_LETS_GO, 'Go on, then.') : 'Aye, well. Get yourself home.'));
      if (act_ === 'pockets') write('Searched by the constable on Quay Street. He found nothing to keep.', { how: 'Did it', kind: 'note' });
    }
    break;
  }
}
// Over what he is taken: the deed on the book when it is that he was named for, owned up to or run down over; what was
// found on him by its own deed where it is known; a gun, a stolen thing or a second note for itself, and never for a
// deed nobody has put to him. The gravest of them leads, and the rest go in with it.
function whatFor(book, r, kept) {
  if (r.writes === 'offered money twice') return { e: null, offence: 'bribery', also: [] };
  const over = kept.filter((i) => i.e && G.ev[i.e]).map((i) => ({ e: i.e }));
  if (kept.some((i) => i.id === 'gun')) over.push({ e: null, offence: 'gun' });
  if (book.e && (r.owned || book.cause === 'named' || book.cause === 'victim' || (!over.length && r.writes !== 'found on him'))) over.unshift({ e: book.e });
  if (!over.length) return { e: null, offence: 'theft', also: [] };
  const lead = over.reduce((a, b) => (graver(b, a) > 0 ? b : a));
  return Object.assign({ also: over.filter((o) => o !== lead && o.e).map((o) => o.e) }, lead);
}
// To the station, now, on what he found or was told or heard from Frank's own mouth. What he should not have had is kept.
async function takeHim(book, r, items) {
  const kept = items.filter((i) => i.unlawful),
    over = whatFor(book, r, kept),
    e = over.e,
    E = e ? G.ev[e] : null;
  P_('pc').mark = null; // had he come for him over something else, this is the end of that too
  for (const i of kept) drop(i.id);
  if (kept.some((i) => i.id === 'bag') && G.story.job) {
    G.tom.carry = null;
    G.story.job.st = 'lost';
    G.story.job.carrying = false;
  }
  if (kept.length || r.writes === 'nothing on him') act('searched_by', { told: ['pc'] });
  write(`The constable is taking me in: ${r.writes}.` + (kept.length ? ` He kept ${kept.map((i) => i.name).join(' and ')}.` : ''), { how: 'Did it', kind: 'note', ev: e || undefined });
  await scene(() => say('pc', kept.length ? 'And what is this? No, do not tell me here. You can tell the sergeant.' : 'Then you had better come and say that to the sergeant.'));
  takenNow({ e, violent: !!E && KINDS[E.kind].crime >= RULES.police.violentFromCrimeLevel, offence: E ? undefined : over.offence, due: G.t, st: undefined, by: [], also: over.also || [], owned: !!r.owned });
}
function chaseStep(dt) {
  const c = X('law').chase;
  if (!c) return;
  const P = P_('pc'),
    t = G.tom,
    x = X('law');
  c.seconds += dt;
  const seeable = t.space === 'street' && !t.inCar,
    d = hyp(P.x, P.z, t.x, t.z),
    los = seeable && G.env.los(P.x, P.z, t.x, t.z);
  // where sight broke he does not know which way the man went: at that place he checks, a breath, before he runs on
  if (los && c.unseen > N_UNSEEN) c.pause = T.constableLooksAboutRealSeconds;
  c.unseen = los ? 0 : c.unseen + dt;
  if (los || c.lx === undefined) (c.lx = t.x), (c.lz = t.z); // the last place the constable saw him: all he knows
  if (c.pause > 0) {
    c.pause -= dt;
    P.route = null;
    P.moving = false;
    P.ang = Math.atan2(t.x - P.x, t.z - P.z);
  } else if (los && (!P.route || c.seconds % 1 < dt))
    // a big man in a greatcoat: he runs hard for a short while, and then he is blown and it shows in his pace
    goToPoint(P, t.x, t.z, c.seconds < T.constableBlownAfterRealSeconds ? T.constableRunsMetresPerSecond : T.constableBlownMetresPerSecond);
  const r = EYES.fns.chase({ metres: seeable ? d : N_METRES_99, unseenSeconds: c.unseen, seconds: c.seconds });
  if (r.st === 'on') return;
  X('law').chase = null;
  if (r.st === 'caught') {
    // searched as if he had stood (2.6.2): something on him, or a name on the book, is the station; nothing is a name taken
    const items = carried(),
      book = onHisBook(),
      r = F.officer({ cause: book.cause, act: 'run', caught: true, watchOn: items.some((i) => i.unlawful) });
    tell('A hand on his shoulder. "Nobody runs from me for nothing."', 'PC Ibbotson');
    if (r.does === 'takes') void takeHim(book, r, items).then(() => G.story.arrest && (G.story.arrest.ran = true));
    else {
      act('searched_by', { told: ['pc'] });
      write('Caught by the constable. Nothing on me. He has my name, and that I ran.', { how: 'Did it', kind: 'note' });
      ellisEvent('talk');
    }
  } else {
    // he walks to the last place he saw him and looks round for about a game hour: the law stays near (A3)
    x.watched.push({ x: Math.round(c.lx), z: Math.round(c.lz), untilT: G.t + RULES.game.foot.constableLooksRoundGameMinutes, why: 'the constable lost him here' });
    tell('No boots behind him now. He has lost him.', '');
    // and he does walk there: to the last place he saw him, to stand and look about for the hour
    if (!x.spot) x.spot = { x: Math.round(c.lx), z: Math.round(c.lz), e: null, st: 'going', arriveByT: G.t + N_T, staysUntilT: null, tape: false, torch: true, seen: true, speed: T.officerToTheSpotMetresPerSecond };
    P.route = null;
    write('Ran from the constable on Quay Street and lost him. He saw a man; whether he saw a face is another thing.', { how: 'Did it' });
    ellisEvent('talk');
  }
}
// ---- police after a deed (A36, part 2.6.10): once it is reported an officer walks to the spot and stands there a
// while, with a torch at night; a body brings tape, and DS Ellis the next morning; the spot is watched ground
// until morning, and going back there is the risk. Nothing on screen marks it: he reads the man, the torch, the tape.
function afterDeed(E, body) {
  const x = X('law');
  if (!E || x.watched.some((w) => w.e === E.id)) return;
  const r = L.afterDeed({ reported: true, body }),
    comes = F.comes({ calledMin: G.t % N_GAME_MINUTES_PER_DAY }) - (G.t % N_GAME_MINUTES_PER_DAY); // sooner when he is out on his beat (pieces/folk.js)
  if (!r.officer) return;
  const untilT = (dayNow() + (hourNow() >= r.watchedUntilHour ? 1 : 0)) * N_GAME_MINUTES_PER_DAY + r.watchedUntilHour * N_GAME_MINUTES_PER_HOUR;
  x.watched.push({ x: E.x, z: E.z, untilT, why: KINDS[E.kind].mine(E), tape: r.tape, e: E.id, tapeSeen: false });
  // one officer: a graver deed, or the first, has him
  if (!x.spot || (r.tape && !x.spot.tape)) x.spot = { x: E.x, z: E.z, e: E.id, st: 'sent', arriveByT: G.t + comes, staysUntilT: null, tape: r.tape, torch: r.torchAtNight, seen: false };
  if (r.ellisNextMorning) x.ellisDue = { t: (dayNow() + 1) * N_GAME_MINUTES_PER_DAY + T.ellisNextMorningAtHour * N_GAME_MINUTES_PER_HOUR, what: 'body' };
}
function spotStep() {
  const x = X('law'),
    sp = x.spot,
    P = P_('pc'),
    t = G.tom;
  if (!sp || !P || P.dead || X('law').chase || (G.story.arrest && G.story.arrest.st)) return;
  const d = hyp(P.x, P.z, sp.x, sp.z),
    tomFar = t.space !== 'street' || hyp(P.x, P.z, t.x, t.z) > N_HYP;
  if (sp.st === 'sent') {
    if (P.gone || P.space !== 'street') Object.assign(P, { override: null, gone: false, space: 'street', awake: true, x: RULES.police.arrivesAtXMetres, z: RULES.police.arrivesAtZMetres });
    P.override = null;
    P.route = null;
    // he is to be there inside the time the rule gives: a walk if that will do it, else at the double
    sp.speed = Math.min(T.constableRunsMetresPerSecond, Math.max(T.officerToTheSpotMetresPerSecond, (d * N_D_1P25) / Math.max(1, (sp.arriveByT - G.t) / gameMinPerSec())));
    goToPoint(P, sp.x, sp.z, sp.speed);
    sp.st = 'going';
    X('law').beat = null;
    // the log says so when he sets off, not when the deed is reported
    if (G.ev[sp.e]) logLine('An officer is sent to the spot: ' + KINDS[G.ev[sp.e].kind].truth(G.ev[sp.e]), 'police');
  } else if (sp.st === 'going') {
    if (!P.route && d > N_D_3) goToPoint(P, sp.x, sp.z, sp.speed || T.officerToTheSpotMetresPerSecond);
    if (d <= N_D_3 || (G.t >= sp.arriveByT && tomFar)) {
      // he is there inside the time the rule gives; nobody is put anywhere while he could be seen walking
      if (d > N_D_3) {
        const f = freeSpot(sp.x, sp.z) || [sp.x, sp.z];
        Object.assign(P, { x: f[0], z: f[1] });
      }
      Object.assign(P, { route: null, hold: true });
      sp.st = 'there';
      sp.staysUntilT = G.t + T.officerStaysAtTheSpotGameMinutes;
    }
  } else if (sp.st === 'there') {
    P.hold = true;
    // he looks about him the whole time he stands there, and round at any step close by
    P.ang = inView(P, N_IN_VIEW_ARG_1_9) ? Math.atan2(t.x - P.x, t.z - P.z) : P.ang + N_ANG;
    if (G.t >= sp.staysUntilT) {
      x.spot = null;
      P.hold = false;
      P.override = { where: 'off', act: 'idle' };
      P.goalKey = '';
      return;
    }
  }
  // what he can read of it: the man at the spot, the torch at night, the tape
  if (!sp.seen && sp.st !== 'sent' && (tomNotices(P) || inView(P, N_IN_VIEW_ARG_1_30)) && hyp(P.x, P.z, t.x, t.z) < T.beatHeardWithinMetres * N_BEAT_HEARD_WITHIN_METRES) {
    sp.seen = true;
    const where = sp.st === 'there' ? 'standing where it happened' : 'walking down to where it happened';
    tell(night() && sp.torch ? `A torch, going slowly over the ground. The constable is ${where}.` : `The constable is ${where}, his notebook out.`, '', N_TELL_ARG_2);
    write(`A constable at the spot (${x.watched.find((w) => w.e === sp.e)?.why.toLowerCase() || 'what was done'}). Somebody rang them. That ground is watched until morning.`, { key: 'spot' + sp.e, how: 'Saw it himself', ev: sp.e });
  }
}
// The watched ground: tape he can see, and an officer with cause if he comes back to it.
function watchedStep() {
  const x = X('law'),
    t = G.tom;
  if (t.space !== 'street' || G.paused || HIDING.depth || X('law').chase) return; // a man he is already running after is not called to again
  const [tx, tz] = tomXZ();
  const w = watchedNear(tx, tz);
  if (!w) return;
  if (w.tape && !w.tapeSeen && G.env.los(tx, tz, w.x, w.z)) {
    w.tapeSeen = true;
    tell('Blue and white tape across the way, tied off on a drainpipe. Nobody is getting through there today.', '', N_TELL_ARG_2);
    write('Police tape where it happened. A detective comes for that, in the morning.', { key: 'tape' + w.e, how: 'Saw it himself', ev: w.e });
  }
  const P = P_('pc');
  if (t.inCar || !P || P.gone || P.space !== 'street' || G.t - x.challengedT < T.backAtTheSpotCallAfterGameMinutes) return;
  const s = sense(P, tomTarget());
  if (!(s.see || inView(P, T.challengeWithinMetres)) || hyp(P.x, P.z, t.x, t.z) > T.challengeWithinMetres) return;
  const c = L.challenge({ trespassing: true }); // back at the spot is cause enough
  if (!c.challenges) return;
  x.challengedT = G.t;
  x.backAtTheSpot = (x.backAtTheSpot || 0) + 1;
  challenge(P, { trespassing: true, backAtTheSpot: true }, carried());
}
export const watchedNear = (x, z) => X('law').watched.find((w) => w.untilT > G.t && hyp(w.x, w.z, x, z) < T.watchedGroundWithinMetres) || null;
// ---- traffic police (A12): one patrol car on its loop; a stop only on a reckless act in its sight ----
function patrolAt() {
  const n = T.patrolLoop.length,
    f = ((G.played % T.patrolLoopRealSeconds) / T.patrolLoopRealSeconds) * n,
    a = T.patrolLoop[Math.floor(f) % n],
    b = T.patrolLoop[(Math.floor(f) + 1) % n],
    k = f - Math.floor(f);
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
}
export function patrolSees(x, z) {
  const [px, pz] = patrolAt();
  return hyp(px, pz, x, z) < T.patrolSeesWithinMetres && G.env.los(px, pz, x, z);
}
async function trafficStop(why) {
  const x = X('law');
  if (X('law').carChase || G.t - x.stoppedT < N_CAR_CHASE) return;
  x.stoppedT = G.t;
  const i = await scene(() => choose('', 'A blue light in the mirror, and two tones of the horn. The patrol car wants him to pull over.', ['Pull over.', 'Put his foot down.']));
  if (i === 0) {
    G.car.v = 0;
    act('stopped_car', {});
    const bought = x.bought.harker && x.bought.harker.paid;
    await scene(() => say('PC Harker', bought ? 'Mr Nowak. Mind how you go. I never saw you.' : `${why === 'hit' ? 'You have knocked somebody down.' : 'That is no way to drive a hire car.'} I have your plate. Consider yourself cautioned.`));
    write('Pulled over by the patrol car. A caution, and the plate written down.', { how: 'Did it' });
    x.stops.push({ why, result: 'cautioned', t: Math.round(G.t) });
  } else {
    act('drove_off_police', {});
    X('law').carChase = { seconds: 0, unseen: 0, slow: 0, trail: [tomXZ()] };
    x.stops.push({ why, result: 'a chase', t: Math.round(G.t) });
  }
}
function carChaseStep(dt) {
  const c = X('law').carChase;
  if (!c) return;
  const [tx, tz] = tomXZ();
  c.seconds += dt;
  c.trail.push([tx, tz]);
  // the patrol car follows his trail a little way behind: break its line of sight and it loses him
  let back = c.trail[0],
    acc = 0;
  for (let i = c.trail.length - 1; i > 0 && acc < T.carChaseFollowsMetresBehind; i--) {
    acc += hyp(c.trail[i][0], c.trail[i][1], c.trail[i - 1][0], c.trail[i - 1][1]);
    back = c.trail[i - 1];
  }
  if (c.trail.length > N_LENGTH_4000) c.trail.splice(0, N_SPLICE_ARG_1);
  const los = G.env.los(back[0], back[1], tx, tz);
  c.unseen = los ? 0 : c.unseen + dt;
  c.slow = !G.tom.inCar || Math.abs(G.car.v) < T.carChaseCaughtBelowMetresPerSecond ? c.slow + dt : 0; // stopped, or out of the cab beside it
  let st = EYES.fns.chase({ metres: los ? T.carChaseFollowsMetresBehind : N_METRES_40, unseenSeconds: c.unseen, seconds: c.seconds, fromBehind: false }).st;
  if (c.slow >= T.carChaseCaughtAfterRealSeconds && los) st = 'caught';
  if (st === 'on') return;
  X('law').carChase = null;
  if (st === 'caught') {
    G.car.v = 0;
    takenNow({ e: null, violent: false, offence: 'damage', due: G.t, by: [], ran: true });
    tell('The patrol car is across his bonnet. Out you get.', '');
  } else {
    tell('The blue light is gone from the mirror. They have the plate, all the same.', '');
    write('Would not stop for the patrol car, and lost it. They have the cab now, if not the driver.', { how: 'Did it' });
    ellisEvent('talk');
  }
}
// ---- bought men (A13): two named officers, each with a price and a limit ----
export function buy(id) {
  const x = X('law'),
    m = T.bought[id];
  if (!m || (x.bought[id] && x.bought[id].paid)) return false;
  if (!pay(m.pricePence, false, 'paid ' + m.name, m.name)) return false;
  x.bought[id] = { paid: true, used: 0 };
  act('paid_officer', { name: m.name, silent: true });
  write(`${m.name} took ${quid(m.pricePence)}. He ${m.limit}, and nothing more.`, { how: 'Did it' });
  return true;
}
// ---- the office searched (A13): once, with notice the evening before ----
function officeSearchStep() {
  const x = X('law');
  const r = L.officeSearch({ stage: x.ellis.stage, noticeT: x.search.noticeT, done: x.search.done, stored: stored() }, G.t);
  if (!r.may || hourNow() < N_HOUR_NOW_9 || hourNow() > N_HOUR_NOW_17) return;
  x.search.done = true;
  x.search.found = r.finds;
  act('office_searched', { silent: true, told: ['sheila', 'pauline'] });
  for (const id of r.finds) {
    const i = G.x.crime.stored.findIndex((s) => s.id === id);
    if (i >= 0) G.x.crime.stored.splice(i, 1);
  }
  if (r.finds.length) {
    x.charges.push({ offence: 'what was in the office drawer', t: Math.round(G.t), e: null });
    ellisEvent('charge');
  }
  write(r.finds.length ? `DS Ellis searched the office and took ${r.finds.join(' and ')} out of the drawer. It goes on her file.` : 'DS Ellis searched the office and found nothing to take.', { how: 'Sheila says', who: 'sheila' });
  tell(r.finds.length ? '"They went through every drawer. They took what was in the locked one."' : '"They went through every drawer. They found nothing, and they did not like that."', 'sheila');
}

register({
  id: 'law',
  fresh: () => ({ beat: null, chase: null, carChase: null, reports: [], warned: 0, out: 0, ellis: { stage: 0, signShown: true, signShownT: null, owed: null }, charges: [], cautions: 0, takenFor: {}, watched: [], spot: null, ellisDue: null, deeds: [], edge: false, bought: {}, search: { noticeT: null, done: false, found: [] }, challengedT: -N_CHALLENGED_T, challenges: [], stops: [], stoppedT: -N_STOPPED_T, manhuntArrest: false, oneCase: false }),
  whileAway: ['step'],
  loaded(x) {
    G.hooks.custody = custody;
    S.asking = false;
    x.chase = x.chase || null; // and so does a chase
    x.carChase = x.carChase || null;
    x.reports = x.reports || [];
    x.out = x.out ?? 1; // a week saved before this was kept: he goes in when his round is over
    x.beat = x.beat || null; // his round goes on where the save left it (until 24 December 2026 a load began it again)
  },
  step(dt) {
    if (G.paused) return;
    spotStep();
    watchedStep();
    beatStep(dt);
    chaseStep(dt);
    carChaseStep(dt);
  },
  minute() {
    const x = X('law');
    ellisSigns();
    x.watched = x.watched.filter((w) => w.untilT > G.t);
    if (x.ellisDue && G.t >= x.ellisDue.t) {
      ellisEvent(x.ellisDue.what); // a body: DS Ellis the next morning (A36)
      x.ellisDue = null;
    }
    const was = x.edge;
    x.edge = L.onEdge(x.deeds, 'Quay Street', G.t).onEdge;
    if (x.edge && !was) {
      tell('Quay Street has changed. Doors are locked that stood open, and somebody is at every other window.', '');
      write('Quay Street is on edge: three things seen in two days. Doors locked early, windows watched, the constable round twice as often.', { key: 'edge' + dayNow(), how: 'Saw it himself' });
    }
    // a manhunt: its sign shows at least a game hour before an arrest can land (ER-POL-05)
    if (L.manhuntArrest(x.ellis, G.t) && !G.story.arrest && !x.manhuntArrest) {
      x.manhuntArrest = true;
      G.story.arrest = { e: null, violent: true, offence: x.charges.some((c) => c.offence === 'killing') ? 'killing' : 'wounding', due: G.t, by: [] };
    }
  },
  hourly() {
    officeSearchStep();
  },
  hook: {
    x: () => X('law'),
    ellis: () => X('law').ellis,
    ellisEvent,
    custody: (offence, o) => L.custody(offence, o),
    buy,
    patrolAt,
    patrolSees,
    trafficStop,
    watchedNear,
    beat: () => X('law').beat,
    chase: () => X('law').chase,
    carChase: () => X('law').carChase,
    challenge: (cause) => challenge(P_('pc'), cause || { carryingAtNight: true }, carried()),
  },
});
// a deed on his book: what each report gave him of it, for what he makes of Frank when they meet
function onTheBook(r) {
  const x = X('law');
  x.reports.push(Object.assign({ t: Math.round(G.t) }, r));
  if (x.reports.length > N_LENGTH_60) x.reports.shift();
}
// he came on it himself, on his round (game/traces.js): nobody rang
on('traces.byTheLaw', ({ e }) => {
  onTheBook({ e, foundOnly: true });
  afterDeed(G.ev[e], G.ev[e].kind === 'kill');
});
// every seen crime counts toward a street on edge; a reported one brings an officer to its spot
on('act.crime', (E) => {
  X('law').deeds.push({ street: /Quay Street/.test(E.zone) ? 'Quay Street' : E.zone, seen: (E.wit || []).length > 0 || (E.party || []).length > 0, t: G.t, e: E.id });
  if (X('law').deeds.length > N_LENGTH_60) X('law').deeds.shift();
});
// a deed is reported when a walk to the phone box ends: an officer to the spot; a killing somebody saw moves DS Ellis
on('walks.told', ({ who, e, aftermath }) => {
  const E = G.ev[e];
  if (!E) return;
  const m = (G.people[who] && G.people[who].mind.by[e]) || {},
    named = !aftermath && !m.guess && (m.who === 'tom' || m.who === 'owner');
  onTheBook({ e, named, described: !aftermath, foundOnly: !!aftermath, victim: named && E.target === who });
  afterDeed(E, E.kind === 'kill');
  if (E.kind === 'kill' && !aftermath) ellisEvent('witnessed killing');
  if (E.kind === 'holdup') ellisEvent('detective crime reported');
});
// the real town's hour says DS Ellis comes, or that he is taken (game/town.js)
on('town.ellis', (h) => ellisEvent(h.ellis === 'talk' ? 'talk' : 'detective crime reported'));
on('town.taken', (h) => {
  const x = X('law');
  if (!G.story.arrest) {
    // the real town's ten o'clock: he is taken for the damage. The prototype plays the scene; the hours are the offence's.
    const d = (G.x.town.deeds.find((q) => q.deed) || {}).e;
    if (!(d && x.takenFor[d]) && d && (G.ev[d].stmt || []).length) G.story.arrest = { e: d || null, violent: false, offence: 'damage', due: G.t, by: G.x.town.went.map((w) => w.who), town: h.taken };
  }
});
on('crime.holdup', ({ e, keeper }) => {
  const E = G.ev[e];
  // somebody by name behind the counter goes to the phone box or does not, as with any deed (game/walks.js); a keeper with
  // no name of his own is asked the same question here, and rings from the shop
  if (!keeper.anon || !meansToReport(keeper, E)) return;
  const named = attached(keeper.mind.by[e] || {});
  onTheBook({ e, named, described: true, victim: false });
  afterDeed(E, false);
  ellisEvent('detective crime reported');
  // a robbery with a witness at face distance: a statement next morning, twelve hours if he is taken for it
  if (named) wantedFor({ e, violent: true, due: (dayNow() + 1) * N_GAME_MINUTES_PER_DAY + T.robberyStatementNextDayAtHour * N_GAME_MINUTES_PER_HOUR, by: [] });
});
on('cars.reckless', ({ why, x, z }) => {
  if (L.stop({ hit: why === 'hit', onPavement: why === 'pavement', speed: Math.abs(G.car.v), inOfficersSight: patrolSees(x, z) }).stops) trafficStop(why);
});
// Act II: DS Ellis joins the street crimes to the fire. From then every arrest is part of one case.
on('acts.beat', ({ id }) => {
  if (id !== 'oneCase') return;
  X('law').oneCase = true;
  sign('ellis', 'DS Ellis has the fire and the street crimes in one file now. Nothing of his will be treated as small again.');
});
