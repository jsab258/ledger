// LEDGER, the whole game: the system "feel". Teaching without a tutorial and the first hour's lead (DESIGN 15, 17;
// parts 6.5, 7.1, 7.12, 6.1.4, 8.4.1, 7.10): every hint fires the first time it can mean something or when the
// player hesitates, each once, never two within twelve seconds; Ron or Pauline nudge after a minute of standing
// about; sounds are shown in words for players who cannot hear them (an assist, off by default); assists change
// only their own thing. The camera and turn faults measured on 20 Nov are mended in player.js from tune/feel.js.
import { fill, onPad } from '../controls.js';
import { register, X, tell, hourNow, dayNow, here, P_ } from './core.js';
import { G } from '../state.js';
import { sub, soundWord } from './out.js';
import { RULES } from '../rules.js';
import { num } from './data.js';
// numbers from data/tune.json (A3: numbers only in data files, each with its src)
const N_HOUR_NOW = num('code.feel.hour_now');
const N_LAST_HINT_PLAYED = num('code.feel.last_hint_played');
const N_MAX_ARG_0 = num('code.feel.max_arg_0');
const N_NUDGES = num('code.feel.nudges');
const N_SUB_ARG_3_3 = num('code.feel.sub_arg_3_3');
const N_SUB_ARG_3_6 = num('code.feel.sub_arg_3_6');
const N_SUB_ARG_3_7 = num('code.feel.sub_arg_3_7');
const N_SUB_ARG_3_8 = num('code.feel.sub_arg_3_8');
const N_Z = num('code.feel.z');

const T = RULES.game.feel;
const S = { lastHintPlayed: -N_LAST_HINT_PLAYED, idle: 0, about: 0 };

// A first hint: once, only if hints are on, never two within twelve seconds (ER-FIRST-03).
export function hint(id, text) {
  const x = X('feel');
  if (x.hints[id] || G.settings.hints === false || G.played - S.lastHintPlayed < T.hintsNotTwoWithinRealSeconds + 1) return false;
  x.hints[id] = Math.round(G.played);
  S.lastHintPlayed = G.played;
  sub(text, '', 'over', N_SUB_ARG_3_7);
  return true;
}
// Sound shown (A6, 8.4.1): a short word when he makes a loud noise or the street goes quiet. What he hears, never what anybody knows.
export function soundShown(word) {
  if (!G.settings.soundShown) return false;
  // C2b (8.4.1; SND-26): the word stands at the screen's edge (an element marked data-door="soundshown")
  soundWord(word, N_SUB_ARG_3_3);
  return true;
}
// The assists (A6): each changes only its own thing, all off by default.
export const ASSISTS = { seeingOutline: 'eyes', slowerFights: 'slowFights', drivingHelp: 'driveHelp', longerWalks: 'longWalks', hintsAgain: 'hintsAgain', soundShown: 'soundShown' };
const assistOn = (name) => !!G.settings[ASSISTS[name]]; // the test hook's reading

register({
  id: 'feel',
  fresh: () => ({ hints: {}, nudges: 0, firstFareSaid: false }),
  loaded(x) {
    // a new game or a loaded one starts its own count: nothing of the game before it holds a hint back
    S.idle = 0;
    S.about = 0;
    S.sinceStart = 0;
    S.lastHintPlayed = Math.max(-N_MAX_ARG_0, ...Object.values(x.hints || {}).map((v) => +v || 0));
  },
  step(dt) {
    if (G.paused || G.story.phase !== 'play') return;
    const t = G.tom,
      x = X('feel');
    // a hint only on hesitation: standing still four seconds, with nothing open, the first time
    S.idle = t.still > T.hintAfterStandingStillRealSeconds && !t.inCar ? S.idle + dt : 0;
    // the hands-on run's fault: a newcomer who never stood still was never told the keys. The first hint comes a few
    // seconds after he has control, whatever he is doing; the rest still wait for a pause.
    S.sinceStart = (S.sinceStart || 0) + dt;
    if (S.idle > 0 && !x.hints.move && (x.hints.way || dayNow() > 0 || G.tom.space !== 'street' || G.tom.z <= N_Z)) hint('move', fill('Walk: {key.move}. Look about: {key.look}. Run: {key.run}. The Ledger: {key.ledger}.'));
    else if (S.idle > 0 && !x.hints.keys && x.hints.move) hint('keys', fill('Use what is in front of him: {key.use}. His watch: {key.watch}. Street manners, and more beside: {key.pick}. The paper map: {key.map}. ' + (onPad() ? 'How things stand: the pause menu, {key.pause}.' : 'How things stand: {key.reading}.')));
    // Ron or Pauline nudge after a minute of standing about (DESIGN 15, teaching)
    S.about = t.still > 1 && !t.inCar && G.story.objective ? S.about + dt : 0;
    if (S.about > T.nudgeAfterStandingAboutRealSeconds) {
      S.about = 0;
      const P = [P_('ron'), P_('pauline'), P_('sheila')].find((Q) => Q && here(Q, RULES.game.ledgerx.remarkWithinMetres * 2));
      if (P && x.nudges < N_NUDGES) {
        x.nudges++;
        sub(G.story.objective, P.def.name, '', N_SUB_ARG_3_6);
      }
    }
    // the first verbs, each named the first time it can mean something
    if (t.inCar && !x.hints.car) hint('car', fill('Drive: {key.car_accelerate} and {key.car_brake}. Steer: {key.car_steer}. Handbrake: {key.car_handbrake}. Horn: {key.car_horn}. Look behind: {key.car_rear}. Pauline says the way again: {key.car_way}.'));
    if (!t.inCar && t.light < RULES.game.foot.stillInDoorwayLightAtMost && hourNow() > N_HOUR_NOW && !x.hints.dark) hint('dark', fill('In the dark, standing still is the hiding. Walk slowly, softer underfoot: {key.slow_walk}. Sit or lean, like a man with a reason to be there: {key.sit}.'));
    if (G.x.crime.pockets.length && !x.hints.pockets) hint('pockets', 'Two things under the coat is all it hides. The rest goes in the locked drawer at the office.');
    // the first hour: once Sheila has shown him round, Pauline has a fare and no car (DESIGN 15, minute 2:30)
    if (G.story.flags.tour && !x.firstFareSaid && dayNow() === 0 && !G.story.fare) {
      x.firstFareSaid = true;
      sub('"I have Father Walsh wanting the priest\'s house and no car in. Car two is on the rank, love, if you can drive."', 'Pauline, at the radio', '', N_SUB_ARG_3_8);
      G.story.fareCool = 0;
      if (!/Darren|Ron|bag|landing/.test(G.story.objective || '')) G.story.objective = 'Car two is on the rank outside. Father Walsh wants the priest\'s house, by the chapel.';
    }
  },
  hook: {
    x: () => X('feel'),
    hint,
    soundShown,
    assists: () => Object.fromEntries(Object.keys(ASSISTS).map((k) => [k, assistOn(k)])),
    bands: () => ({ fightCameraMetres: T.fightCameraMetres, cabCameraBackMetres: T.cabCameraBackMetres, cabCameraUpMetres: T.cabCameraUpMetres, cabViewAcrossAtRestDegrees: T.cabViewAcrossAtRestDegrees, cabViewAcrossAt30MphDegrees: T.cabViewAcrossAt30MphDegrees }),
  },
});
