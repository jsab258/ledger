// Builds: TP-02.2 (layer 2: a pure rule piece; every function is called by game code and every field it returns is read; A2).
// RULE PIECE: the law (DESIGN 8, A12, A13, A22, A36, A37). Pure. Unreal ports it and passes test/cases/law.json.
// A pressure he can read and answer, never the end of the game. The real town code decides who goes to the police
// over the week's damage; this piece holds what the design adds around it.
import { TUNE as T } from '../tune/law.js';
import { num } from '../data.js';
// numbers from data/tune.json (A3: numbers only in data files, each with its src)
const N_GAME_MINUTES_PER_DAY = num('clock.game_minutes_per_day');
const N_GAME_MINUTES_PER_HOUR = num('clock.game_minutes_per_hour');
const N_REDUCE_ARG_1 = num('code.pieces.law.reduce_arg_1');
const N_RUNG = num('code.pieces.law.rung');
const N_STAGE = num('code.pieces.law.stage');
const N_WANTS = num('code.pieces.law.wants');

// ER-POL-01: no arrest without a named statement or an officer who saw it; never twice for one deed.
function mayArrest(deed) {
  if (deed.takenFor) return { may: false };
  if (deed.officerSaw) return { may: true };
  if ((deed.statements || []).some((s) => s.namesHim && s.signed)) return { may: true };
  return { may: false };
}
// What an arrest costs: game hours by the offence, a caution or a charge; never the game.
function custody(offence, s = {}) {
  const key = offence === 'damage' && s.ownedUp ? 'damageOwnedUp' : offence;
  const hours = T.custodyGameHours[key] ?? T.custodyGameHours.damage;
  const ends = offence === 'damage' && (s.ownedUp || s.first) ? 'cautioned' : offence === 'killing' ? 'charged, bail' : 'charged';
  return { gameHours: hours, ends, coatKept: !!s.woreCoat, solicitor: 'the duty solicitor, free', gameOver: false, joinsEllisCase: ends !== 'cautioned' };
}
// DS Ellis's four stages. No stage is skipped unseen (ER-POL-05): the file moves one stage at a time and each
// stage's sign must have been shown before the next can begin. file: { stage, signShown, signShownT }
function ellis(file, ev, t) {
  const f = Object.assign({ stage: 0, signShown: true, signShownT: null }, file);
  if (ev.what === 'sign shown') return Object.assign(f, { signShown: true, signShownT: t });
  const wants = ev.what === 'talk' ? 1 : ev.what === 'detective crime reported' || ev.what === 'body' ? 2 : ev.what === 'witnessed killing' || ev.what === 'charge' ? N_WANTS : f.stage;
  if (wants > f.stage && f.signShown) return Object.assign(f, { stage: f.stage + 1, signShown: false, signShownT: null, sign: T.stageSigns[f.stage + 1], owed: wants > f.stage + 1 ? wants : null });
  if (wants > f.stage) return Object.assign(f, { owed: wants }); // waits for the sign before the next step
  return f;
}
// May an arrest land from a manhunt? Only an hour after its sign showed.
const manhuntArrest = (file, t) => file.stage === N_STAGE && file.signShown && file.signShownT != null && t - file.signShownT >= T.manhuntSignShowsGameHoursBeforeArrest * N_GAME_MINUTES_PER_HOUR;
// The constable's challenge: what he has cause for, and the three answers (stand, run, a word).
function challenge(s) {
  const cause = s.carryingAtNight || s.running || s.bloodied || s.trespassing || s.weaponShown;
  if (!cause) return { challenges: false };
  return { challenges: true };
}
function answerChallenge(answer, s) {
  if (answer === 'stand and be searched') return { result: 'searched', finds: (s.carried || []).slice(), keeps: (s.carried || []).filter((c) => c.unlawful).map((c) => c.id) };
  if (answer === 'run') return { result: 'a chase', finds: [], keeps: [] };
  // a word: talked round if he has no real cause; a note to a bought man; to an honest one it is a crime he saw
  if (s.noteOffered) return s.officerBought ? { result: 'he looks away', finds: [], keeps: [] } : { result: 'a crime he saw: bribery', finds: [], keeps: [] };
  return s.weakCause ? { result: 'talked round', finds: [], keeps: [] } : { result: 'searched', finds: (s.carried || []).slice(), keeps: (s.carried || []).filter((c) => c.unlawful).map((c) => c.id) };
}
// Traffic stops (A12): only on a reckless act an officer saw; ordinary fast driving is never stopped.
function stop(s) {
  const reckless = s.hit || s.onPavement || (s.redLightAtSpeed && true) || s.speed > T.speedLimitMetresPerSecond * T.recklessFarOverSpeedShare;
  if (!reckless || !s.inOfficersSight) return { stops: false };
  return { stops: true };
}
// The office searched (A13): never without the sign the evening before; what is stored there counts.
function officeSearch(s, t) {
  if (s.stage < 2) return { may: false };
  if (s.done) return { may: false };
  if (s.noticeT == null) return { may: false };
  if (t - s.noticeT < T.officeSearchNoticeGameHours * N_GAME_MINUTES_PER_HOUR) return { may: false };
  return { may: true, finds: (s.stored || []).filter((x) => x.unlawful).map((x) => x.id) };
}
// A street on edge (A37): three seen deeds on one street within two game days.
function onEdge(deeds, street, t) {
  const recent = deeds.filter((d) => d.street === street && d.seen && t - d.t <= T.edgeWithinGameDays * N_GAME_MINUTES_PER_DAY);
  const last = deeds.filter((d) => d.street === street && d.seen).reduce((m, d) => Math.max(m, d.t), -N_REDUCE_ARG_1);
  const burst = deeds.filter((d) => d.street === street && d.seen && last - d.t <= T.edgeWithinGameDays * N_GAME_MINUTES_PER_DAY).length >= T.edgeDeeds;
  const edge = recent.length >= T.edgeDeeds || (burst && t - last <= T.edgeEasesAfterGameDays * N_GAME_MINUTES_PER_DAY);
  return { onEdge: edge, beatVisitsTimes: edge ? T.edgeBeatVisitsTimes : 1 };
}
// Police after a deed (A36).
const afterDeed = (deed) => (!deed.reported ? { officer: false } : { officer: true, withinGameMinutes: T.officerAtTheSpotWithinGameMinutes, tape: !!deed.body, torchAtNight: true, ellisNextMorning: !!deed.body, watchedUntilHour: T.spotWatchedUntilHour });
// Cars and people (DESIGN 5): a hit hurts by speed and never kills; then the choice, at once.
function carHit(speed, aimed) {
  if (speed < T.carForgivenBelowMetresPerSecond) return { hurt: 'a mouthful', dies: false, rung: null, choiceWithinSeconds: null };
  const hurt = speed >= T.carHurtAtMetresPerSecond.badly ? 'badly' : speed >= T.carHurtAtMetresPerSecond['broken leg'] ? 'broken leg' : 'bruise';
  return { hurt, dies: false, rung: aimed ? N_RUNG : null, hospitalDays: T.hospitalDaysByHurt[hurt], choiceWithinSeconds: 2, choices: ['stop and help', 'drive off'] };
}
function afterHit(choice) {
  if (choice === 'stop and help') return { firmFaresShare: 1 };
  return { firmFaresShare: T.hitAndRunFareShare, forGameDays: T.hitAndRunCostsFirmGameDays };
}
const ambulance = (calledT) => ({ arrivesT: calledT + T.ambulanceArrivesGameMinutes });
export const PIECE = { name: 'law', fns: { mayArrest, custody, ellis, manhuntArrest, challenge, answerChallenge, stop, officeSearch, onEdge, afterDeed, carHit, afterHit, ambulance } };
